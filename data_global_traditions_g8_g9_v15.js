/* ==========================================================================
   V15 — GLOBAL OLYMPIAD TRADITIONS EXPANSION (GRADES 8 & 9: 313..316, 413..416)
   + CANONICAL 6-DOMAIN × 5-TRADITION CURRICULUM TAXONOMY FOR ALL 64 ARCHETYPES (256 EXAMS)
   + WORLD OLYMPIAD & TEXTBOOK LIBRARY FOR AGES 11–15 (GRADES 6–9)
   ========================================================================== */

(function () {
  const { frac, binom } = window.MATH_HELPERS;

  window.GLOBAL_TRADITIONS_G8_G9_V15 = [
    // ========================================================================
    // 313 (LỚP 8): NGUYÊN LÝ CỰC HẠN & ĐỊNH LÝ "VUA GIẢI ĐẤU" (NGA & BAMO-8)
    // ========================================================================
    {
      id: 313,
      grade: 8,
      code: 'Lớp 8 • Dạng 13',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'ru_eu',
      contestYear: 2025,
      shortTitle: 'Nguyên Lý Cực Hạn & 3 Vị Vua Giải Đấu',
      title: 'Lớp 8 – Nguyên Lý Cực Hạn (Tournament of Towns, BAMO-8 & KöMaL): Định Lý Landau–Maurer Về "Vị Vua" Giải Đấu',
      topic: 'Nguyên lý Cực hạn & Đồ thị giải đấu (Nga / BAMO-8)',
      exam: 'Tournament of Towns Junior, BAMO-8 & KöMaL Hungary',
      vizId: 'g8_extremalking',
      vizTitle: 'Đồ Thị Giải Đấu Có Hướng (Tournament Digraph): Chọn Đỉnh Bậc Ra Cực Đại Tìm Đủ ≥ 3 Vị Vua!',
      vizGuideHtml: 'Nhấp vào cạnh có hướng giữa hai đấu thủ bất kỳ để đảo ngược thắng/thua: hễ không có ai toàn thắng cả giải, hệ thống luôn tìm thấy ít nhất <b>3 Vị Vua</b> phát sáng vàng!',
      statementHtml: `
        <p><b>[Kinh điển Tournament of Towns (Nga) &amp; BAMO-8 (Mỹ) — Định lý Landau–Maurer]:</b><br/>
        Trong một giải cờ vua thi đấu vòng tròn 1 lượt gồm <b><code>10</code> kỳ thủ</b> (hai người bất kỳ đấu với nhau đúng 1 ván và <b>không có ván hòa</b> — luôn phân định 1 người thắng, 1 người thua), một kỳ thủ <code>V</code> được gọi là <b>"Vị Vua"</b> của giải nếu với mọi kỳ thủ <code>X</code> khác: hoặc <code>V</code> thắng trực tiếp <code>X</code>, hoặc tồn tại kỳ thủ trung gian <code>Y</code> sao cho <b><code>V</code> thắng <code>Y</code> và <code>Y</code> thắng <code>X</code></b> (đường đi có hướng độ dài <code>≤ 2</code>).</p>
        <p><b>Câu hỏi:</b> Biết rằng trong giải đấu năm nay <b>không có kỳ thủ nào toàn thắng cả 9 ván</b>. Hỏi trong giải chắc chắn có mặt <b>ít nhất bao nhiêu Vị Vua</b>?</p>
      `,
      answerPlaceholder: 'Nhập số lượng Vị Vua ít nhất chắc chắn tồn tại...',
      acceptedAnswers: ['3', '3 vi vua', '3 vị vua', '3 nguoi', '3 người'],
      hints: [
        'Bước 1 (Định lý Landau — Luôn có ít nhất 1 Vị Vua): Dùng <b>Nguyên lý Cực hạn</b>, hãy chọn kỳ thủ <code>K₁</code> là người có <b>số trận thắng nhiều nhất</b> toàn giải! Vì sao nếu có người <code>X</code> mà <code>K₁</code> không thắng trực tiếp cũng không thắng gián tiếp qua 2 bước, thì <code>X</code> sẽ có nhiều trận thắng hơn cả <code>K₁</code>?',
        'Bước 2 (Tìm Vị Vua thứ hai <code>K₂</code>): Vì không ai toàn thắng cả 9 ván nên tập hợp <code>S₁</code> gồm những người <b>đã thắng <code>K₁</code></b> là khác rỗng! Hãy chọn <code>K₂ ∈ S₁</code> là người có nhiều trận thắng nhất <i>tính riêng trong nội bộ <code>S₁</code></i> — kiểm tra xem <code>K₂</code> có thống trị được cả <code>S₁</code>, cả <code>K₁</code>, lẫn mọi người mà <code>K₁</code> đã thắng không!',
        'Bước 3 (Vì sao không bao giờ chỉ có đúng 2 Vị Vua?): Bản thân <code>K₂</code> cũng không toàn thắng 9 ván, nên tập <code>S₂</code> gồm những người thắng <code>K₂</code> cũng khác rỗng (và không chứa <code>K₁</code> vì <code>K₂</code> đã thắng <code>K₁</code>!). Áp dụng lại y hệt Bước 2 trên <code>S₂</code> sẽ xuất hiện Vị Vua thứ ba <code>K₃</code>! Hãy kiểm tra vòng <code>A → B → C → A</code> cùng thắng 7 người còn lại để chốt dấu bằng <code>3</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Chọn <code>K₁</code> có số trận thắng lớn nhất toàn giải; xét tập <code>S₁ ≠ ∅</code> thắng <code>K₁</code> để trích ra <code>K₂</code>, rồi xét tập <code>S₂ ≠ ∅</code> thắng <code>K₂</code> để trích ra <code>K₃</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Sức mạnh của Nguyên lý Cực hạn (Extremal Principle):</b> Thay vì tìm mò trong 10 đỉnh với <span class="m-inline">2⁴⁵</span> cách phân kết quả thắng thua, ta gọi thẳng phần tử <b>cực đại</b> (người có nhiều trận thắng nhất <code>k</code>). Mọi giả thiết phản chứng lập tức tạo ra người có <code>≥ k + 1</code> trận thắng (mâu thuẫn ngay!).</li>
          <li><b>Bất ngờ "Không tồn tại giải đấu 2 Vua" (Maurer 1980):</b> Một giải đấu hoặc có đúng <code>1</code> Vua (khi người đó toàn thắng tất cả!), hoặc nhảy thẳng lên <b><code>≥ 3</code> Vua</b> (tuyệt đối không thể có đúng 2 Vua!).</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai cái bẫy lớn: Trả lời vội "1 Vị Vua" (quên giả thiết không ai toàn thắng) hoặc đoán "2 Vị Vua"!</div>Nếu dừng ngay sau Định lý Landau sẽ đáp nhầm là <code>1</code>; còn nếu tưởng 2 người đồng hạng nhất thay nhau làm Vua sẽ đáp nhầm là <code>2</code>! Giữa hai Vị Vua <code>K₁</code> và <code>K₂</code> phải có 1 người thua người kia (giả sử <code>K₂ → K₁</code>), và người đánh bại <code>K₂</code> lại sinh ra Vị Vua thứ ba <code>K₃</code> khác cả hai!`,
      mindsetHtml: `<p><b>Ứng dụng trong Xếp hạng Thuật toán &amp; Mạng xã hội:</b> Đồ thị giải đấu (Tournament Graph) là mô hình toán học cốt lõi của bầu cử đa phương án (Nghịch lý vòng tròn Condorcet <code>A &gt; B &gt; C &gt; A</code>), xếp hạng thể thao Elo và xếp hạng đối kháng AI (AlphaStar / OpenAI Five)!</p>`,
      finalAnswerHtml: `Đáp số: <b>Ít nhất 3 Vị Vua</b> (Chặn dưới <code>≥ 3</code> theo Nguyên lý Cực hạn lặp 3 tầng; đạt đúng <code>3</code> khi <code>A → B → C → A</code> và cả ba cùng thắng 7 kỳ thủ còn lại).`,
      solutions: [
        {
          tab: 'Cách 1: Nguyên lý Cực hạn 3 tầng + Cấu hình ★',
          title: 'Chứng minh hai chiều đầy đủ: Chặn dưới ≥ 3 Vị Vua và Dựng giải đấu đạt đúng 3 Vị Vua',
          bodyHtml: `
            <p><b>Bước 1 (Bổ đề Cực hạn Landau — Kỳ thủ nhiều trận thắng nhất luôn là Vua):</b> Trong một giải đấu con bất kỳ, gọi <code>K</code> là người có số trận thắng nhiều nhất (<code>d</code> trận). Giả sử phản chứng tồn tại người <code>X ≠ K</code> không thể đi tới từ <code>K</code> trong <code>≤ 2</code> bước: khi đó <code>X</code> phải thắng trực tiếp <code>K</code> (<code>1</code> trận), đồng thời với mọi người <code>Y</code> trong số <code>d</code> người bị <code>K</code> đánh bại, <code>X</code> cũng phải thắng tất cả <code>Y</code> (nếu <code>Y</code> thắng <code>X</code> thì <code>K → Y → X</code> dài 2 bước, mâu thuẫn!). Vậy <code>X</code> thắng ít nhất <span class="m-inline">d + 1</span> trận, trái với tính cực đại của <code>d</code>! Do đó <code>K</code> chắc chắn là Vua của giải đấu con đó.</p>
            <p><b>Bước 2 (Trích xuất 3 Vị Vua phân biệt <code>K₁, K₂, K₃</code>):</b><br/>
            • Chọn <b><code>K₁</code></b> có số trận thắng lớn nhất toàn giải ⇒ <code>K₁</code> là <b>Vua #1</b>.<br/>
            • Vì không ai thắng cả 9 ván nên tập <span class="m-inline">S₁</span> gồm những người thắng <code>K₁</code> là khác rỗng. Chọn <b><code>K₂ ∈ S₁</code></b> có nhiều trận thắng nhất <i>tính riêng trong nội bộ <span class="m-inline">S₁</span></i>: theo Bổ đề Bước 1, <code>K₂</code> đi tới mọi người trong <span class="m-inline">S₁</span> qua <code>≤ 2</code> bước; <code>K₂</code> thắng trực tiếp <code>K₁</code> (<code>1</code> bước); và với mọi <span class="m-inline">Z ∉ S₁ ∪ {K₁}</span> thì <code>K₁</code> thắng <code>Z</code> nên <code>K₂ → K₁ → Z</code> (<code>2</code> bước)! Vậy <code>K₂</code> là <b>Vua #2</b> của toàn giải (với <code>K₂ → K₁</code>).<br/>
            • Tiếp tục: vì <code>K₂</code> cũng không thắng cả 9 ván, tập <span class="m-inline">S₂</span> gồm những người thắng <code>K₂</code> là khác rỗng — và chú ý <b><span class="m-inline">K₁ ∉ S₂</span></b> (do <code>K₂</code> đã thắng <code>K₁</code>!). Chọn <b><code>K₃ ∈ S₂</code></b> có nhiều trận thắng nhất trong nội bộ <span class="m-inline">S₂</span>: lập luận y hệt trên cho <code>K₃</code> là <b>Vua #3</b> của toàn giải (và <span class="m-inline">K₃ ∈ S₂ ⇒ K₃ ≠ K₂, K₃ ≠ K₁</span>)! Vậy luôn có <b>ít nhất <code>3</code> Vị Vua</b>.</p>
            <p><b>Bước 3 (Chỉ ra cấu hình thực tế đạt đúng <code>3</code> Vị Vua):</b> Chia 10 kỳ thủ thành nhóm đầu <code>{A, B, C}</code> thắng vòng tròn <code>A → B → C → A</code>, và cho cả <code>A, B, C</code> đều thắng toàn bộ 7 kỳ thủ còn lại <code>D₁..D₇</code> (nội bộ <code>D₁..D₇</code> thắng theo thứ tự <code>D₁ → D₂ → ··· → D₇</code>). Khi đó <code>A, B, C</code> đều là Vua, còn không một <code>Dᵢ</code> nào có cạnh đi vào tập <code>{A, B, C}</code> nên không <code>Dᵢ</code> nào tới được <code>A, B, C</code> ⇒ Có <b>đúng 3 Vị Vua</b>!</p>
          `
        },
        {
          tab: 'Cách 2: Phản chứng Trực tiếp Kịch bản 1 hoặc 2 Vua',
          title: 'Giải thích trực quan vì sao tập các Vị Vua không bao giờ có kích thước 1 hoặc 2',
          bodyHtml: `
            <p>Gọi <span class="m-inline">𝒱</span> là tập hợp tất cả các Vị Vua của giải (đã biết <span class="m-inline">|𝒱| ≥ 1</span> nhờ đỉnh có số trận thắng lớn nhất):<br/>
            • <b>Không thể <span class="m-inline">|𝒱| = 1</span>:</b> Nếu chỉ có duy nhất 1 Vua <code>K₁</code>, vì <code>K₁</code> không thắng cả 9 người nên tập <span class="m-inline">S₁</span> thắng <code>K₁</code> khác rỗng; người thắng nhiều nhất trong <span class="m-inline">S₁</span> cũng là Vua (mâu thuẫn <span class="m-inline">|𝒱| = 1</span>!).<br/>
            • <b>Không thể <span class="m-inline">|𝒱| = 2</span>:</b> Giả sử chỉ có đúng 2 Vua là <span class="m-inline">𝒱 = {K₁, K₂}</span>. Giữa hai người này không hòa nên phải có một chiều thắng, không mất tổng quát giả sử <code>K₂</code> thắng <code>K₁</code>. Vì <code>K₂</code> không toàn thắng cả 9 trận, tập <span class="m-inline">S₂</span> gồm những người thắng <code>K₂</code> là khác rỗng và không chứa <code>K₁</code> (cũng không chứa <code>K₂</code>). Chọn người nhiều trận thắng nhất trong <span class="m-inline">S₂</span> ta được một Vị Vua nằm ngoài <span class="m-inline">{K₁, K₂}</span> — mâu thuẫn! Vậy <span class="m-inline">|𝒱| ≥ <b>3</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Quy nạp theo số kỳ thủ n ≥ 3',
          title: 'Khảo sát cơ sở n = 3 (vòng 3 đỉnh duy nhất không ai toàn thắng) nâng lên n = 10',
          bodyHtml: `
            <p>Tại cơ sở nhỏ nhất <code>n = 3</code> kỳ thủ mà không ai thắng cả 2 ván: mỗi người phải thắng đúng 1 ván và thua 1 ván, tạo thành chu trình <code>A → B → C → A</code> có đúng <b><code>3</code> Vị Vua</b>. Khi thêm lần lượt các kỳ thủ thứ <code>4, 5, ..., 10</code> sao cho cả 3 người <code>A, B, C</code> đều thắng mọi kỳ thủ mới (mỗi người thắng tối đa 8/9 ván &lt; 9), tập Vị Vua vẫn giữ nguyên ở mức cực tiểu <b>3 Vị Vua</b>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (BAMO-8 & Fomin Extremal Principle): 2025 Học Sinh Bắn Bóng Nước Vào Bạn Đứng Gần Mình Nhất!',
        exam: 'BAMO-8 (Mỹ) & Fomin Mathematical Circles',
        twistSummary: 'Xét cặp học sinh có khoảng cách NHỎ NHẤT toàn sân: hai em chắc chắn bắn lẫn nhau, cho phép rút bỏ 2 người để hạ bậc quy nạp từ 2025 lẻ về 1 người khô ráo!',
        statementHtml: `
          <p><b>[Bài toán Cực hạn kinh điển của Nga &amp; BAMO-8]:</b><br/>
          Trên một sân cỏ rộng có <b><code>2025</code> học sinh</b> đứng ở các vị trí khác nhau sao cho khoảng cách giữa tất cả các cặp học sinh đều <b>đôi một khác nhau</b>. Đúng tiếng còi hiệu, mỗi học sinh ném 1 quả bóng nước vào đúng <b>1 người bạn đứng gần mình nhất</b>.</p>
          <p><b>Câu hỏi:</b> Chắc chắn có <b>ít nhất bao nhiêu học sinh</b> không bị bất kỳ quả bóng nước nào ném trúng?</p>
        `,
        answerPlaceholder: 'Nhập số học sinh ít nhất không bị ướt...',
        acceptedAnswers: ['1', '1 hoc sinh', '1 học sinh', '1 ban', '1 bạn'],
        thinkingHtml: `
          <ol>
            <li><b>Động cơ gọi cặp khoảng cách cực tiểu <span class="m-inline">d<sub>min</sub></span>:</b> Toàn sân có hữu hạn <span class="m-inline">C(2025, 2)</span> khoảng cách đôi một phân biệt, nên tồn tại <b>duy nhất một cặp <code>(A, B)</code> gần nhau nhất toàn sân</b>! Đối với <code>A</code> thì <code>B</code> gần nhất, và đối với <code>B</code> thì <code>A</code> cũng gần nhất ⇒ <code>A</code> và <code>B</code> bắt buộc ném bóng vào nhau!</li>
            <li><b>Phân nhánh Dirichlet hoặc Thu giảm Quy nạp số lẻ <code>N → N − 2</code>:</b> Nếu có thêm người thứ 3 ném vào <code>A</code> hoặc <code>B</code> thì có <code>≥ 3</code> quả bóng dồn vào 2 người (theo Dirichlet ắt có người khô ráo!); nếu không ai khác ném vào <code>{A, B}</code> thì xóa <code>{A, B}</code> khỏi sân còn bài toán y hệt cho <code>2023</code> người!</li>
          </ol>
        `,
        hints: [
          'Thử với <code>N = 3</code> bạn <code>A, B, C</code> có 3 khoảng cách phân biệt (giả sử <code>AB</code> nhỏ nhất): khi đó <code>A</code> ném <code>B</code>, <code>B</code> ném <code>A</code>, còn <code>C</code> cũng phải ném vào <code>A</code> hoặc <code>B</code> ⇒ Chính bạn <code>C</code> không bị ai ném trúng (<code>1</code> bạn khô ráo)!',
          'Với <code>N = 2025</code> (số lẻ!): xét cặp <code>(A, B)</code> có khoảng cách <b>nhỏ nhất toàn sân</b> — vì nhỏ nhất nên <code>A ↔ B</code> ném lẫn nhau! Xét 2 khả năng: (TH1) Có ít nhất 1 người khác ngoài <code>A, B</code> cũng ném vào <code>A</code> hoặc <code>B</code>; (TH2) Không một ai khác ném vào <code>A</code> hay <code>B</code>!',
          'Ở TH1: có <code>2025</code> quả bóng mà riêng cặp <code>{A, B}</code> đã hứng <code>≥ 3</code> quả, nên <code>2023</code> người còn lại chỉ hứng tối đa <code>2022</code> quả ⇒ Ít nhất <code>1</code> người khô! Ở TH2: bỏ <code>A, B</code> ra khỏi sân thì <code>2023</code> người còn lại vẫn ném nội bộ với nhau (hạ quy nạp <code>2025 → 2023 → ··· → 3 → 1</code>)! Đừng quên chỉ ra cấu hình trên trục số đạt đúng <code>1</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh quy nạp với mọi số lẻ <code>N = 2k + 1</code> luôn có ít nhất <code>1</code> người khô ráo):</b><br/>
          • <i>Cơ sở <code>N = 1</code> (hoặc <code>N = 3</code>):</i> Với <code>N = 3</code>, cặp gần nhất <code>(A, B)</code> ném lẫn nhau, người thứ ba <code>C</code> ném vào <code>A</code> hoặc <code>B</code> nên chính <code>C</code> không bị ai ném trúng (đúng!).<br/>
          • <i>Bước quy nạp (từ <code>N − 2</code> lên <code>N</code> lẻ ≥ 3):</i> Vì các khoảng cách đôi một khác nhau, gọi <code>(A, B)</code> là cặp có khoảng cách <b>nhỏ nhất toàn sân</b>. Khi đó người gần <code>A</code> nhất là <code>B</code> và người gần <code>B</code> nhất cũng là <code>A</code>, nên <code>A</code> và <code>B</code> ném bóng vào nhau. Xét 2 trường hợp:<br/>
          &nbsp;&nbsp;– <b>TH1:</b> Có ít nhất một học sinh <code>C ∉ {A, B}</code> cũng ném bóng vào <code>A</code> hoặc <code>B</code>. Khi đó hai người <code>{A, B}</code> nhận tổng cộng <code>≥ 3</code> quả bóng, suy ra <span class="m-inline">N − 2</span> học sinh còn lại chỉ nhận tối đa <span class="m-inline">N − 3</span> quả bóng ⇒ Theo Nguyên lý Dirichlet, có ít nhất <code>1</code> học sinh không nhận quả bóng nào!<br/>
          &nbsp;&nbsp;– <b>TH2:</b> Không có ai ngoài <code>{A, B}</code> ném vào <code>A</code> hay <code>B</code>. Khi đó với mỗi người trong <span class="m-inline">N − 2</span> người còn lại, người gần họ nhất vốn đã nằm trong nhóm <span class="m-inline">N − 2</span> người đó! Bỏ cặp <code>{A, B}</code> ra, nhóm <span class="m-inline">N − 2</span> người (vẫn là số lẻ!) giữ nguyên mục tiêu ném, nên theo giả thiết quy nạp có ít nhất <code>1</code> học sinh khô ráo!</p>
          <p><b>Bước 2 (Xây dựng cấu hình tường minh đạt đúng <code>1</code> học sinh khô ráo):</b> Đặt 2025 học sinh dọc trục số tại các tọa độ <span class="m-inline">x₁ = 0, x₂ = 1, x₃ = 3, x₄ = 6, ..., xₖ = ${frac('k(k − 1)','2')}</span> (<span class="m-inline">k = 1..2025</span>). Khi đó các khoảng cách kề tăng nghiêm ngặt <span class="m-inline">x<sub>k+1</sub> − xₖ = k</span> (<code>1 &lt; 2 &lt; 3 &lt; ··· &lt; 2024</code>; mọi khoảng cách không kề đều là tổng các số nguyên dương phân biệt liên tiếp có thể chỉnh nhẹ lũy thừa <span class="m-inline">xₖ = 2ᵏ</span> để 100% mọi cặp <span class="m-inline">|2ⁱ − 2ʲ|</span> đôi một khác nhau tuyệt đối!). Với <span class="m-inline">xₖ = 2ᵏ</span> (<code>k = 1..2025</code>): hai số <code>2ⁱ − 2ʲ</code> đôi một khác nhau hoàn toàn; <code>x₁ = 2</code> và <code>x₂ = 4</code> ném lẫn nhau, còn mọi <span class="m-inline">xₖ</span> (<code>k ≥ 3</code>) có khoảng cách tới trái là <span class="m-inline">2ᵏ − 2<sup>k−1</sup> = 2<sup>k−1</sup></span> nhỏ hơn tới phải là <span class="m-inline">2<sup>k+1</sup> − 2ᵏ = 2ᵏ</span> nên luôn ném sang trái trúng <span class="m-inline">x<sub>k−1</sub></span>! Kết quả: cả 2024 người từ <code>x₁..x₂₀₂₄</code> đều bị ướt, chỉ <b>duy nhất 1 người cuối <code>x₂₀₂₅</code></b> khô ráo! Đáp số: <b>1 học sinh</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Lý Thuyết Đồ Thị Hàm Ánh Xạ — Chứng Minh Không Có Chu Trình Độ Dài <code>≥ 3</code>!):</b><br/>
          • Vẽ đồ thị có hướng gồm <code>2025</code> đỉnh, mỗi đỉnh có đúng 1 mũi tên đi ra chỉ tới người gần nhất (<span class="m-inline">u → v</span>). Nếu cả 2025 người đều bị ướt (mỗi đỉnh nhận <code>≥ 1</code> mũi tên vào, mà tổng số mũi tên là 2025), thì mỗi đỉnh nhận đúng 1 mũi tên vào ⇒ Đồ thị phải phân rã thành các <b>chu trình khép kín rời nhau</b>.<br/>
          • Giả sử tồn tại một chu trình độ dài <span class="m-inline">m ≥ 3</span>: <span class="m-inline">P₁ → P₂ → P₃ → ··· → Pₘ → P₁</span>. Vì <span class="m-inline">P₂</span> gần <span class="m-inline">P₁</span> hơn <span class="m-inline">Pₘ</span> nên <span class="m-inline">P₁P₂ &lt; PₘP₁</span>; vì <span class="m-inline">P₃</span> gần <span class="m-inline">P₂</span> hơn <span class="m-inline">P₁</span> nên <span class="m-inline">P₂P₃ &lt; P₁P₂</span>; ... lặp hết vòng suy ra <span class="m-inline">PₘP₁ &lt; ··· &lt; P₂P₃ &lt; P₁P₂ &lt; PₘP₁</span> (vô lý!).<br/>
          • Vậy mọi chu trình chỉ có thể có độ dài <b><code>m = 2</code></b> (từng đôi một ném nhau)! Nhưng <code>2025</code> là số lẻ nên không thể chia hết thành các cặp đôi 2 đỉnh ⇒ Chắc chắn không thể tất cả cùng ướt ⇒ Có ít nhất <b>1 học sinh</b> khô ráo (và cấu hình <span class="m-inline">xₖ = 2ᵏ</span> đạt đúng 1)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chọn cấu hình xₖ = k(k−1)/2 chưa kiểm tra hai khoảng cách không kề bằng nhau!</div>Cực kỳ tinh tế: nếu đặt <span class="m-inline">xₖ = k(k−1)/2</span> (<code>0, 1, 3, 6, 10</code>) thì <span class="m-inline">x₃ − x₁ = 3 − 0 = 3</span> bị <b>trùng</b> với <span class="m-inline">x₄ − x₃ = 6 − 3 = 3</span> (vi phạm giả thiết mọi khoảng cách đôi một khác nhau)! Ngược lại, dùng lũy thừa cơ số 2 là <b><span class="m-inline">xₖ = 2ᵏ</span></b> thì <span class="m-inline">2ᵃ − 2ᵇ = 2ᵇ(2<sup>a−b</sup> − 1)</span> xác định duy nhất cả <code>b</code> lẫn <code>a − b</code> nên 100% khoảng cách đôi một phân biệt!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>1 học sinh</b> (Mọi chu trình trong đồ thị người gần nhất đều có độ dài 2; vì 2025 lẻ nên ít nhất 1 người khô ráo, đạt được tại <span class="m-inline">xₖ = 2ᵏ</span>).`
      },
      exam3: {
        title: 'Đề 3 (KöMaL Hungary & Tournament of Towns): Thuật Toán Gỡ Chéo 6 Đoạn Thẳng Đỏ – Xanh Bằng Đơn Biến Tổng Độ Dài',
        exam: 'KöMaL Hungary & Tournament of Towns',
        isRecent2026: true,
        contestRegion: 'ru_eu',
        contestYear: 2024,
        twistSummary: 'Mỗi bước gỡ 1 cặp cắt nhau có thể vô tình sinh ra nhiều giao điểm mới với các đoạn khác! Chỉ có Đơn biến Tổng Độ Dài (giảm nghiêm ngặt nhờ BĐT Tam giác) mới chứng minh được quá trình dừng ở 0 giao điểm!',
        statementHtml: `
          <p>Trên mặt phẳng cho <b><code>6</code> điểm Đỏ</b> và <b><code>6</code> điểm Xanh</b> sao cho không có 3 điểm nào trong 12 điểm đó thẳng hàng. Ban đầu ta nối chúng thành <code>6</code> đoạn thẳng rời đỉnh (mỗi đoạn nối 1 điểm Đỏ với 1 điểm Xanh). Cứ mỗi khi phát hiện hai đoạn thẳng nào đó (chẳng hạn <span class="m-inline">R₁B₁</span> và <span class="m-inline">R₂B₂</span>) <b>cắt nhau</b>, ta xóa hai đoạn đó đi và nối chéo lại thành <span class="m-inline">R₁B₂</span> và <span class="m-inline">R₂B₁</span>.</p>
          <p><b>Câu hỏi:</b> Chứng minh rằng dù chọn thứ tự gỡ chéo thế nào, quá trình trên luôn bắt buộc dừng lại sau hữu hạn bước; và khi quá trình dừng lại, trên mặt phẳng còn lại <b>bao nhiêu cặp đoạn thẳng cắt nhau</b>?</p>
        `,
        answerPlaceholder: 'Nhập số cặp đoạn thẳng cắt nhau còn lại khi dừng...',
        acceptedAnswers: ['0', '0 cap', '0 cặp', '0 giao diem'],
        thinkingHtml: `
          <ol>
            <li><b>Vì sao đếm "Số giao điểm" lại THẤT BẠI hoàn toàn?</b> Khi gỡ chéo 1 cặp <span class="m-inline">R₁B₁, R₂B₂</span>, hai đoạn mới <span class="m-inline">R₁B₂, R₂B₁</span> có thể cắt ngang 4 đoạn thẳng còn lại làm <b>số giao điểm TĂNG LÊN</b>!</li>
            <li><b>Đơn biến Hình học thiên tài — Tổng Độ Dài 6 Đoạn Thẳng:</b> Nhìn tứ giác lồi <span class="m-inline">R₁B₂R₂B₁</span> có hai đường chéo cắt nhau tại <code>X</code>: tổng hai đường chéo <span class="m-inline">R₁B₁ + R₂B₂</span> luôn <b>lớn hẳn</b> hơn tổng hai cạnh đối <span class="m-inline">R₁B₂ + R₂B₁</span>!</li>
          </ol>
        `,
        hints: [
          'Cẩn thận: đừng nói "mỗi bước số giao điểm giảm đi 1" vì hai đoạn thẳng mới nối lại có thể đâm xuyên qua các đoạn khác làm tổng số giao điểm tăng vọt!',
          'Hãy xét hai đoạn <span class="m-inline">R₁B₁</span> và <span class="m-inline">R₂B₂</span> cắt nhau tại điểm <code>X</code> (do không có 3 điểm thẳng hàng nên <code>X</code> nằm hẳn bên trong cả hai đoạn). Áp dụng Bất đẳng thức Tam giác cho <code>△XR₁B₂</code> và <code>△XR₂B₁</code> để so sánh <span class="m-inline">R₁B₂ + R₂B₁</span> với <span class="m-inline">R₁B₁ + R₂B₂</span>!',
          'Tổng độ dài của cả 6 đoạn thẳng giảm nghiêm ngặt sau mỗi bước, nên không bao giờ lặp lại cùng một cách ghép cặp! Mà với 6 điểm Đỏ và 6 điểm Xanh chỉ có hữu hạn <code>6! = 720</code> cách ghép cặp ⇒ Quá trình bắt buộc dừng, và chỉ dừng khi không còn cặp nào cắt nhau!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh Đơn biến Tổng Độ Dài <code>L</code> giảm nghiêm ngặt sau mỗi bước):</b> Gọi <code>L</code> là tổng độ dài của cả 6 đoạn thẳng hiện tại. Giả sử ở một bước, hai đoạn <span class="m-inline">R₁B₁</span> và <span class="m-inline">R₂B₂</span> cắt nhau tại điểm <code>X</code> (vì không có 3 điểm nào thẳng hàng nên <code>X</code> không trùng với các đầu mút và ba điểm trong mỗi tam giác con không thẳng hàng). Áp dụng Bất đẳng thức Tam giác nghiêm ngặt cho <code>△XR₁B₂</code> và <code>△XR₂B₁</code>:</p>
          <div class="math-block">R₁B₂ &lt; R₁X + XB₂ &nbsp;&nbsp; và &nbsp;&nbsp; R₂B₁ &lt; R₂X + XB₁</div>
          <p>Cộng vế theo vế hai bất đẳng thức trên (chú ý <span class="m-inline">R₁X + XB₁ = R₁B₁</span> và <span class="m-inline">R₂X + XB₂ = R₂B₂</span>):</p>
          <div class="math-block">R₁B₂ + R₂B₁ &lt; (R₁X + XB₁) + (R₂X + XB₂) = R₁B₁ + R₂B₂</div>
          <p>Bốn đoạn thẳng kia giữ nguyên, nên tổng độ dài toàn hệ <span class="m-inline">L<sub>mới</sub> &lt; L<sub>cũ</sub></span> (<b>giảm nghiêm ngặt</b> sau mỗi bước gỡ chéo!).</p>
          <p><b>Bước 2 (Kết luận hữu hạn dừng tại <code>0</code> giao điểm):</b> Giữa 6 điểm Đỏ và 6 điểm Xanh chỉ có tất cả <span class="m-inline">6! = 720</span> trạng thái ghép cặp 1–1. Vì tổng độ dài <code>L</code> giảm nghiêm ngặt nên không có trạng thái nào xuất hiện lại lần thứ hai ⇒ Sau tối đa <code>719</code> bước, thuật toán bắt buộc phải dừng lại! Mà chừng nào còn ít nhất 1 cặp cắt nhau thì vẫn còn thực hiện được bước gỡ chéo tiếp theo, nên tại trạng thái dừng số cặp đoạn thẳng cắt nhau chắc chắn bằng <b><code>0</code></b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Nguyên Lý Cực Hạn Trực Tiếp — Xét Cấu Hình Có Tổng Độ Dài Nhỏ Nhất Trong <code>720</code> Cách Ghép):</b><br/>
          • Nếu đề chỉ hỏi <i>"Có tồn tại cách nối 6 cặp Đỏ – Xanh không cắt nhau hay không?"</i>: trong hữu hạn <code>6! = 720</code> cách ghép cặp, chỉ việc lấy thẳng <b>cách ghép có tổng độ dài <code>L</code> nhỏ nhất</b>! Cách ghép cực tiểu đó chắc chắn có <b><code>0</code> giao điểm</b> (vì nếu còn 1 cặp cắt nhau, gỡ chéo cặp đó sẽ tạo ra cách ghép có tổng độ dài nhỏ hơn nữa — mâu thuẫn tính nhỏ nhất!).<br/>
          • Khi bài toán hỏi sâu hơn về <i>thuật toán gỡ chéo bất kỳ</i> như đề này, chính hàm mục tiêu <code>L</code> đóng vai trò hàm thế năng (Lyapunov / Monovariant) dẫn mọi trạng thái ban đầu hội tụ chắc chắn về trạng thái <b>0 giao điểm</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy kinh điển nhất Olympic Tổ hợp: Lập luận sai "Mỗi lần gỡ 1 nút chéo thì số giao điểm giảm đi 1"!</div>Đây là lỗi bị chấm <b>0 điểm</b> nhiều nhất trong các kỳ thi Tournament of Towns / HSG Quốc gia! Có những cấu hình mà một bước gỡ chéo làm số giao điểm tăng từ <code>1</code> lên <code>3</code>! Đại lượng giảm đơn điệu thực sự là <b>Tổng độ dài Euclid</b> (một đại lượng thực liên tục trên tập hữu hạn <code>n!</code> cấu hình!).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>0 cặp cắt nhau</b> (Đơn biến tổng độ dài giảm nghiêm ngặt trên tập hữu hạn <code>6! = 720</code> cách ghép ⇒ dừng sau hữu hạn bước tại <code>0</code> giao điểm).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — BAMO-8 & Olympic Nga): Chia 30 Học Sinh (Mỗi Em Quen ≤ 3 Người) Vào 2 Phòng Sao Cho Cùng Phòng Quen ≤ 1!',
        exam: 'BAMO-8 & Olympic Toán Nga Khối 8',
        twistSummary: 'Đơn biến Đồ thị hai phòng (Max-Cut Local Search): Mỗi khi chuyển 1 học sinh có ≥ 2 bạn cùng phòng sang phòng bên kia, tổng số cặp bạn cùng phòng giảm ít nhất 1 đơn vị!',
        statementHtml: `
          <p>Trong một trại hè Toán – Tin có <b><code>30</code> học sinh</b>, mỗi em quen biết với tối đa <b><code>3</code> học sinh khác</b> trong trại (quan hệ quen biết là hai chiều, và trong trại có ít nhất hai bạn quen nhau). Ban tổ chức xếp 30 học sinh vào <b>2 phòng lớn A và B</b> theo quy trình điều chỉnh sau: chừng nào còn tìm thấy một học sinh đang ở chung phòng với <b>từ <code>2</code> người quen của mình trở lên</b>, ban tổ chức chuyển học sinh đó sang phòng bên kia.</p>
          <p><b>Câu hỏi:</b> Khi quy trình điều chuyển kết thúc (không còn ai có từ 2 người quen trở lên ở cùng phòng), số người quen tối đa mà một học sinh có thể có ở <b>cùng phòng với mình</b> là bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập số người quen tối đa ở cùng phòng khi dừng...',
        acceptedAnswers: ['1', '1 nguoi', '1 người', '1 ban', '1 bạn'],
        thinkingHtml: `
          <ol>
            <li><b>Phải chứng minh quy trình KHÔNG BAO GIỜ LẶP VÒNG VÔ TẬN:</b> Nếu không chứng minh quy trình dừng sau hữu hạn bước, ta chưa có quyền nói về "khi quy trình kết thúc"!</li>
            <li><b>Đơn biến "Số cạnh nội bộ" <span class="m-inline">E<sub>chung</sub></span>:</b> Học sinh <code>u</code> có tổng cộng <code>≤ 3</code> người quen. Nếu <code>u</code> đang có <code>a ≥ 2</code> người quen ở phòng hiện tại thì ở phòng bên kia <code>u</code> chỉ có <span class="m-inline">b ≤ 3 − a ≤ 1</span> người quen! Khi chuyển <code>u</code> sang phòng kia, ta phá vỡ <code>a ≥ 2</code> cặp cùng phòng cũ và chỉ tạo thêm <code>b ≤ 1</code> cặp cùng phòng mới ⇒ <span class="m-inline">ΔE<sub>chung</sub> = b − a ≤ 1 − 2 = −1</span>!</li>
          </ol>
        `,
        hints: [
          'Điều mấu chốt của bài toán này là chứng minh thuật toán chuyển phòng <b>chắc chắn dừng lại</b> chứ không chuyển qua chuyển lại mãi mãi! Hãy theo dõi đại lượng <code>E_chung</code> = tổng số cặp bạn quen nhau đang ở CÙNG một phòng!',
          'Giả sử học sinh <code>u</code> được chọn để chuyển phòng: <code>u</code> đang có <code>a ≥ 2</code> người quen ở phòng cũ. Vì tổng số người quen của <code>u</code> không quá <code>3</code>, ở phòng bên kia <code>u</code> có tối đa bao nhiêu người quen <code>b</code>?',
          'Ở phòng bên kia <code>u</code> chỉ có <code>b ≤ 3 − 2 = 1</code> người quen! Vậy khi <code>u</code> chuyển sang phòng kia, <code>E_chung</code> mất đi <code>a ≥ 2</code> cặp cũ và chỉ tăng thêm <code>b ≤ 1</code> cặp mới ⇒ <code>E_chung</code> giảm ít nhất <code>1</code> đơn vị mỗi lượt! Khi dừng lại, mọi người đều có <code>≤ 1</code> bạn cùng phòng (và chỉ ra 1 đồ thị bậc 3 buộc phải có <code>1</code> bạn cùng phòng)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh thuật toán chắc chắn dừng sau hữu hạn bước bằng Đơn biến <code>E<sub>chung</sub></code>):</b> Gọi <span class="m-inline">E<sub>chung</sub></span> là tổng số cặp học sinh quen nhau hiện đang xếp ở <b>cùng một phòng</b> (trong phòng A hoặc trong phòng B). Tổng số cặp quen nhau toàn trại không quá <span class="m-inline">(30 × 3) / 2 = 45</span> nên <span class="m-inline">0 ≤ E<sub>chung</sub> ≤ 45</span>.</p>
          <p>Xét một lượt điều chuyển học sinh <code>u</code> (tổng số người quen của <code>u</code> là <span class="m-inline">d(u) ≤ 3</span>): theo luật chuyển, <code>u</code> đang có <span class="m-inline">a ≥ 2</span> người quen ở phòng hiện tại, nên ở phòng bên kia <code>u</code> chỉ có <span class="m-inline">b = d(u) − a ≤ 3 − 2 = 1</span> người quen. Khi chuyển <code>u</code> sang phòng bên kia (các học sinh khác giữ nguyên vị trí): <code>a</code> cặp cùng phòng với <code>u</code> ở phòng cũ biến mất, thay bằng <code>b</code> cặp cùng phòng với <code>u</code> ở phòng mới:</p>
          <div class="math-block">ΔE<sub>chung</sub> = b − a ≤ 1 − 2 = −1</div>
          <p>Vì <span class="m-inline">E<sub>chung</sub></span> là số nguyên không âm và giảm ít nhất <code>1</code> sau mỗi lượt, sau tối đa <code>45</code> lượt điều chuyển quy trình <b>bắt buộc phải dừng lại</b>!</p>
          <p><b>Bước 2 (Xác định giá trị lớn nhất bằng <code>1</code> tại trạng thái dừng):</b> Khi quy trình dừng, không còn học sinh nào có <code>≥ 2</code> người quen cùng phòng, nên mọi học sinh chỉ có tối đa <b><code>1</code></b> người quen cùng phòng. Hơn nữa mức <code>1</code> hoàn toàn xảy ra (ví dụ có 4 bạn đôi một quen nhau tạo đồ thị <span class="m-inline">K₄</span> bậc 3: theo Dirichlet chia 4 bạn vào 2 phòng luôn có ít nhất 2 bạn chung phòng, và khi chia 2–2 thì mỗi bạn trong <span class="m-inline">K₄</span> có đúng <b><code>1</code></b> người quen cùng phòng!). Đáp số: <b>1 người quen</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Nguyên Lý Cực Hạn Toàn Cục — Chọn Cách Chia 2 Phòng Có Nhiều Cặp Khác Phòng Nhất / Max-Cut!):</b><br/>
          • Trong tất cả <span class="m-inline">2³⁰</span> cách phân chia 30 học sinh vào hai phòng A và B, xét cách chia làm <b>cực đại hóa số cặp bạn quen nhau ở KHÁC phòng</b> (tương đương cực tiểu hóa <span class="m-inline">E<sub>chung</sub></span>).<br/>
          • Tại cấu hình cực đại đó, không một học sinh nào có thể có <code>≥ 2</code> người quen cùng phòng (vì nếu chuyển em đó sang phòng kia, số cặp quen khác phòng sẽ tăng thêm <span class="m-inline">a − b ≥ 2 − 1 = +1</span>, trái với tính cực đại!). Thuật toán đổi chỗ cục bộ của đề bài chính là thuật toán leo đồi (Local Search) đảm bảo hội tụ về điểm dừng bậc trong <code>≤ 1</code> chỉ sau <code>≤ |E|</code> bước!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tưởng có thể chia thành 0 người quen cùng phòng (Đồ thị 2 phía)!</div>Không phải đồ thị bậc <code>≤ 3</code> nào cũng chia được thành 2 phòng sao cho <code>0</code> người quen cùng phòng! Ngay cả một nhóm 3 bạn đôi một quen nhau (tam giác <span class="m-inline">K₃</span>, mỗi người chỉ quen 2 bạn &lt; 3!) khi chia vào 2 phòng theo Dirichlet cũng bắt buộc để lại 1 cặp quen nhau ở chung phòng (bậc cùng phòng bằng <code>1</code>)!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>1 người quen</b> (Đơn biến số cặp quen cùng phòng giảm <code>ΔE ≤ −1</code> mỗi bước nên dừng sau <code>≤ 45</code> bước tại ngưỡng tối đa <code>1</code>).`
      }
    },

    // ========================================================================
    // 314 (LỚP 8): CÔNG THỨC ĐA DIỆN & ĐỒ THỊ PHẲNG EULER V − E + F = 2
    // ========================================================================
    {
      id: 314,
      grade: 8,
      code: 'Lớp 8 • Dạng 14',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      shortTitle: 'Định Lý Euler V−E+F=2 & Chuỗi Moser 31',
      title: 'Lớp 8 – Định Lý Đa Diện & Đồ Thị Phẳng Euler (V − E + F = 2): Quả Bóng Đá C₆₀ & Cú Lừa Quy Luật Chuỗi Moser 1–2–4–8–16–31',
      topic: 'Định lý Euler V − E + F = 2 & Đồ thị phẳng',
      exam: 'BAMO-8, HMMT Power Round, AMC 10/AIME & OMJ Ba Lan',
      vizId: 'g8_eulerplanar',
      vizTitle: 'Mô Hình Quả Bóng Đá C₆₀ & Đồ Thị Phẳng Euler: V − E + F = 2 Khóa Cứng 12 Ngũ Giác Đen + 20 Lục Giác Trắng!',
      vizGuideHtml: 'Chuyển đổi giữa sơ đồ trải phẳng Schlegel của khối cầu bóng đá và đồ thị dây cung Moser để kiểm chứng trực tiếp đồng hồ bất biến <b>V − E + F = 2</b> ở mọi bước!',
      statementHtml: `
        <p><b>[Bài toán Đa diện kinh điển của BAMO-8, Kvantik &amp; Giải Nobel Hóa học Phân tử <code>C₆₀</code>]:</b><br/>
        Một quả bóng đá tiêu chuẩn (khối đa diện lồi khép kín) được khâu từ các miếng da <b>Ngũ giác đều màu Đen</b> và các miếng da <b>Lục giác đều màu Trắng</b> theo đúng 3 quy tắc đối xứng:</p>
        <ol>
          <li>Tại mỗi <b>đỉnh khâu</b> của quả bóng có đúng <b><code>3</code> miếng da</b> gặp nhau;</li>
          <li>Mỗi miếng Ngũ giác Đen được bao quanh dọc 5 cạnh bởi <b><code>5</code> miếng Lục giác Trắng</b> (không có hai miếng Đen nào chung cạnh);</li>
          <li>Mỗi miếng Lục giác Trắng kề cạnh xen kẽ với <b><code>3</code> miếng Đen và <code>3</code> miếng Trắng</b>.</li>
        </ol>
        <p><b>Câu hỏi:</b> Áp dụng công thức đa diện Euler <b><span class="m-inline">V − E + F = 2</span></b> (Đỉnh − Cạnh + Mặt = 2), hãy tính xem trên quả bóng có chính xác <b>bao nhiêu miếng da Lục giác màu Trắng</b>!</p>
      `,
      answerPlaceholder: 'Nhập số miếng da Lục giác màu Trắng...',
      acceptedAnswers: ['20', '20 mieng', '20 miếng', '20 luc giac'],
      hints: [
        'Gọi <code>p</code> là số miếng Ngũ giác Đen và <code>h</code> là số miếng Lục giác Trắng ⇒ Tổng số mặt là <code>F = p + h</code>. Hãy đếm tổng số cạnh <code>E</code> và tổng số đỉnh <code>V</code> theo <code>p</code> và <code>h</code>!',
        'Tổng số cạnh của tất cả các mặt rời nhau là <code>5p + 6h</code>: vì mỗi cạnh khâu là cạnh chung của đúng <code>2</code> mặt nên <code>2E = 5p + 6h</code>; và vì mỗi đỉnh là nơi gặp nhau của đúng <code>3</code> góc mặt nên <code>3V = 5p + 6h</code>!',
        'Thay <code>V = (5p + 6h)/3</code>, <code>E = (5p + 6h)/2</code> và <code>F = p + h</code> vào <code>V − E + F = 2</code>: ẩn <code>h</code> tự triệt tiêu sạch sẽ, khóa cứng <code>p = 12</code> miếng Đen! Sau đó đếm số đường chỉ khâu nối (Đen – Trắng) từ hai phía: <code>5p = 3h</code> để tìm ngay <code>h</code>!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đếm hai cách cho <code>3V = 2E = 5p + 6h</code>; thay vào <code>V − E + F = 2</code> rút ra ngay <code>p = 12</code> ngũ giác Đen, rồi dùng <code>3h = 5p</code> tìm <code>h</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Kỳ tích Topo của Công thức Euler <span class="m-inline">V − E + F = 2</span>:</b> Chỉ riêng điều kiện "ghép từ ngũ giác và lục giác, mỗi đỉnh gặp 3 mặt" đã ép <b>mọi</b> khối đa diện lồi như vậy (dù to hay nhỏ, từ quả bóng đá 60 đỉnh tới lồng phân tử Nano Carbon 600 đỉnh!) <b>luôn phải có đúng <code>12</code> mặt ngũ giác</b>!</li>
          <li><b>Đếm bằng hai cách trên đường khâu (Đen – Trắng):</b> Để khóa nốt số lục giác <code>h</code>, dùng quy tắc (2) &amp; (3): mỗi miếng Đen có <code>5</code> cạnh chạm Trắng, mỗi miếng Trắng có <code>3</code> cạnh chạm Đen ⇒ <span class="m-inline">5p = 3h</span>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy quên chia 2 khi đếm Cạnh (2E = 5p + 6h) hoặc quên chia 3 khi đếm Đỉnh (3V = 5p + 6h)!</div>Một miếng ngũ giác có 5 đỉnh và 5 cạnh, nhưng khi khâu thành khối cầu kín: <b>mỗi đường chỉ khâu thuộc 2 miếng da</b> (phải chia 2!) và <b>mỗi nút ngã ba thuộc 3 miếng da</b> (phải chia 3!).`,
      mindsetHtml: `<p><b>Từ Sân cỏ World Cup tới Giải Nobel Hóa học 1996:</b> Khối 20 mặt cụt (Truncated Icosahedron: <code>12</code> ngũ giác + <code>20</code> lục giác = <code>32</code> mặt, <code>90</code> cạnh, <code>60</code> đỉnh) chính là cấu trúc của phân tử Carbon <b>Buckminsterfullerene <code>C₆₀</code></b> giúp Kroto, Curl và Smalley giành giải Nobel Hóa học!</p>`,
      finalAnswerHtml: `Đáp số: <b>20 miếng Lục giác Trắng</b> (Kèm <code>12</code> miếng Ngũ giác Đen → Tổng <code>F = 32</code> mặt, <code>E = 90</code> cạnh, <code>V = 60</code> đỉnh: <code>60 − 90 + 32 = 2</code> ✓).`,
      solutions: [
        {
          tab: 'Cách 1: Công thức Euler + Đếm hai cách ★',
          title: 'Chứng minh bất biến 12 Ngũ giác Đen rồi suy ra 20 Lục giác Trắng',
          bodyHtml: `
            <p><b>Bước 1 (Biểu diễn số Đỉnh <code>V</code> và số Cạnh <code>E</code> theo <code>p</code> Đen và <code>h</code> Trắng):</b> Tổng số mặt là <span class="m-inline">F = p + h</span>. Khi tách rời các miếng da, tổng số cạnh (cũng là tổng số góc đỉnh) của chúng là <span class="m-inline">5p + 6h</span>:<br/>
            • Mỗi cạnh trên quả bóng là đường khâu chung của đúng <code>2</code> miếng da ⇒ <span class="m-inline">2E = 5p + 6h ⇒ E = ${frac('5p + 6h','2')}</span>.<br/>
            • Mỗi đỉnh trên quả bóng là điểm tụ của đúng <code>3</code> miếng da ⇒ <span class="m-inline">3V = 5p + 6h ⇒ V = ${frac('5p + 6h','3')}</span>.</p>
            <p><b>Bước 2 (Thay vào định lý Euler <code>V − E + F = 2</code> tìm <code>p</code>):</b></p>
            <div class="math-block">${frac('5p + 6h','3')} − ${frac('5p + 6h','2')} + (p + h) = 2 &nbsp;⇔&nbsp; −${frac('5p + 6h','6')} + ${frac('6p + 6h','6')} = 2 &nbsp;⇔&nbsp; ${frac('p','6')} = 2 &nbsp;⇒&nbsp; p = 12</div>
            <p><i>(Ấn tượng: ẩn <code>h</code> tự triệt tiêu hoàn toàn — quả bóng bắt buộc có đúng <code>12</code> miếng Ngũ giác Đen!).</i></p>
            <p><b>Bước 3 (Đếm cặp cạnh kề Đen – Trắng tìm <code>h</code>):</b> Gọi <code>M</code> là tổng số đường khâu ngăn cách giữa một miếng Đen và một miếng Trắng. Đếm từ phía miếng Đen (mỗi miếng có 5 cạnh đều kề Trắng): <span class="m-inline">M = 5p = 5 × 12 = 60</span>. Đếm từ phía miếng Trắng (mỗi miếng có đúng 3 cạnh kề Đen): <span class="m-inline">M = 3h</span>. Vậy <span class="m-inline">3h = 60 ⇒ h = <b>20 miếng Trắng</b></span>!</p>
          `
        },
        {
          tab: 'Cách 2: Biến đổi từ Khối 20 mặt đều (Icosahedron)',
          title: 'Chặt 12 đỉnh của Khối nhị thập diện đều (20 mặt tam giác, 12 đỉnh bậc 5)',
          bodyHtml: `
            <p>Quả bóng đá chính là <b>Khối 20 mặt đều bị chặt góc (Truncated Icosahedron)</b>! Xét khối 20 mặt đều gốc gồm toàn các mặt tam giác đều, mỗi đỉnh có 5 mặt tam giác chụm lại:<br/>
            • Khối gốc có <code>20</code> mặt tam giác ⇒ <span class="m-inline">2E₀ = 3 × 20 = 60 ⇒ E₀ = 30</span> cạnh; <span class="m-inline">5V₀ = 60 ⇒ V₀ = 12</span> đỉnh (kiểm tra: <code>12 − 30 + 20 = 2</code> ✓).<br/>
            • Khi cắt phẳng 1/3 cạnh tại mỗi đỉnh trong <code>12</code> đỉnh bậc 5: mỗi đỉnh cũ nở ra thành <b>1 mặt Ngũ giác Đen</b> (có <code>12</code> mặt Đen), còn mỗi mặt trong <code>20</code> mặt tam giác đều cũ bị cắt 3 góc biến thành <b>1 mặt Lục giác đều Trắng</b> ⇒ Có đúng <b>20 miếng Trắng</b>!</p>
          `
        },
        {
          tab: 'Cách 3: Thay p = 3h/5 trước rồi giải 1 ẩn',
          title: 'Lập tỉ lệ p : h = 3 : 5 ngay từ đầu để rút toàn bộ V, E, F theo h',
          bodyHtml: `
            <p>Từ đẳng thức đếm đường khâu Đen – Trắng <span class="m-inline">5p = 3h ⇒ p = ${frac('3','5')}h</span>. Khi đó <span class="m-inline">5p + 6h = 3h + 6h = 9h</span>, suy ra:</p>
            <div class="math-block">V = ${frac('9h','3')} = 3h, &nbsp;&nbsp; E = ${frac('9h','2')}, &nbsp;&nbsp; F = ${frac('3','5')}h + h = ${frac('8','5')}h</div>
            <p>Thay vào <span class="m-inline">V − E + F = 2</span>: <span class="m-inline">3h − ${frac('9','2')}h + ${frac('8','5')}h = 2 ⇔ (${frac('30 − 45 + 16','10')})h = 2 ⇔ ${frac('1','10')}h = 2 ⇒ h = <b>20</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (HMMT Power Round & Chuyên Tin Đồ Thị): Số Tuyến Đường Tối Đa Không Giao Nhau Giữa 12 Trạm (E ≤ 3V − 6)',
        exam: 'HMMT Power Round & Lý Thuyết Đồ Thị Phẳng',
        twistSummary: 'Chứng minh bất đẳng thức cốt lõi nhất của Đồ thị phẳng đơn E ≤ 3V − 6 từ công thức Euler V − E + F = 2 và xây dựng mạng tam giác hóa đạt dấu bằng 30!',
        statementHtml: `
          <p>Trên một vùng đồng bằng phẳng có <b><code>12</code> trạm nghiên cứu</b>. Người ta muốn xây dựng các tuyến cáp nối trực tiếp giữa một số cặp trạm sao cho: giữa hai trạm bất kỳ có tối đa 1 tuyến cáp, và <b>không có hai tuyến cáp nào cắt nhau</b> ở ngoài các trạm (tạo thành một <i>đồ thị phẳng đơn</i>).</p>
          <p><b>Câu hỏi:</b> Có thể xây dựng <b>tối đa bao nhiêu tuyến cáp</b> thỏa mãn điều kiện trên?</p>
        `,
        answerPlaceholder: 'Nhập số tuyến cáp tối đa không cắt nhau...',
        acceptedAnswers: ['30', '30 tuyen', '30 tuyến', '30 canh', '30 cạnh'],
        thinkingHtml: `
          <ol>
            <li><b>Tại sao công thức <span class="m-inline">V − E + F = 2</span> lại chặn được số cạnh <code>E</code>?</b> Trên đồ thị phẳng đơn có <span class="m-inline">V ≥ 3</span>, mỗi miền phẳng (kể cả miền vô hạn bao ngoài cùng!) đều phải được khép kín bởi <b>ít nhất <code>3</code> cạnh</b> (không có khuyên 1 cạnh hay cặp cạnh song song 2 cạnh!).</li>
            <li><b>Đếm cặp (Mặt, Cạnh biên):</b> Tổng số cạnh biên của <code>F</code> miền là <span class="m-inline">≥ 3F</span>, mà mỗi cạnh chỉ làm ranh giới cho tối đa <code>2</code> miền ⇒ <span class="m-inline">2E ≥ 3F ⇔ F ≤ 2E/3</span>! Thay vào Euler ra ngay <span class="m-inline">E ≤ 3V − 6</span>, đạt dấu bằng khi <b>mọi miền đều là tam giác</b>!</li>
          </ol>
        `,
        hints: [
          'Giả sử mạng cáp phẳng nối thông cả 12 trạm (<code>V = 12</code>) có <code>E</code> tuyến cáp chia mặt phẳng thành <code>F</code> miền (tính cả 1 miền vô hạn bên ngoài). Theo định lý Euler: <code>12 − E + F = 2 ⇒ F = E − 10</code>!',
          'Vì giữa hai trạm chỉ có tối đa 1 tuyến cáp, đường biên của MỌI miền phẳng đều phải gồm ít nhất <b>3 tuyến cáp</b> (một tam giác hoặc đa giác ≥ 3 cạnh)! Cộng số cạnh biên của tất cả <code>F</code> miền lại và nhớ mỗi cạnh nằm giữa tối đa 2 miền thì <code>3F</code> và <code>2E</code> bên nào lớn hơn?',
          'Ta luôn có <code>3F ≤ 2E</code>! Thay <code>F = E − 10</code> vào <code>3(E − 10) ≤ 2E</code> tìm ngay chặn trên của <code>E</code>, rồi chỉ ra cách nối tam giác lồng nhau đạt đúng dấu bằng!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh bất đẳng thức <span class="m-inline">E ≤ 3V − 6</span> cho mọi đồ thị phẳng đơn <code>V ≥ 3</code>):</b> Để số cạnh <code>E</code> đạt cực đại, đồ thị chắc chắn phải liên thông (nếu còn rời thành 2 thành phần thì luôn nối thêm được 1 cạnh không cắt cạnh nào!). Gọi <code>F</code> là số miền mặt phẳng tạo thành (tính cả 1 miền vô hạn bao ngoài). Vì đồ thị đơn không có cạnh bội, mỗi miền trong <code>F</code> miền đều có biên chứa ít nhất <code>3</code> cạnh. Mặt khác mỗi cạnh thuộc biên của tối đa <code>2</code> miền, nên đếm cặp <i>(Cạnh, Miền kề)</i> ta có:</p>
          <div class="math-block">3F ≤ 2E &nbsp;⇔&nbsp; F ≤ ${frac('2','3')}E</div>
          <p>Thay vào công thức Euler <span class="m-inline">2 = V − E + F ≤ V − E + ${frac('2','3')}E = V − ${frac('1','3')}E</span>, nhân 3 chuyển vế thu được <span class="m-inline">E ≤ 3V − 6</span>. Với <code>V = 12</code> trạm: <span class="m-inline">E ≤ 3 × 12 − 6 = <b>30 tuyến cáp</b></span>.</p>
          <p><b>Bước 2 (Chỉ ra cấu hình tường minh đạt đúng <code>30</code> tuyến cáp):</b> Đặt 3 trạm đầu làm tam giác lớn bao ngoài (<code>3</code> cạnh). Lần lượt đặt từng trạm trong <code>9</code> trạm còn lại vào bên trong một tam giác hiện có và nối nó với cả <b><code>3</code> đỉnh</b> của tam giác chứa nó! Mỗi trạm đặt thêm không cắt cạnh nào và sinh thêm đúng <code>3</code> cạnh mới ⇒ Tổng số tuyến cáp là <span class="m-inline">3 + 9 × 3 = <b>30 tuyến cáp</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy Nạp Bóc Đỉnh Trong Lưới Tam Giác Hóa Phẳng — Không Cần Nhớ Công Thức Euler!):</b><br/>
          • Để số cạnh lớn nhất trên mặt phẳng, mọi miền đa giác có <code>≥ 4</code> cạnh (kể cả biên ngoài) đều có thể kẻ thêm đường chéo chia nhỏ cho tới khi <b>mọi miền (cả miền ngoài) đều là tam giác</b>.<br/>
          • Xuất phát từ 1 tam giác cơ sở <code>V = 3</code> có <span class="m-inline">E₃ = 3</span> cạnh (và 1 miền tam giác trong). Mỗi khi đính thêm 1 đỉnh mới thứ <code>k</code> (<code>k = 4..12</code>) vào lòng một tam giác và nối tới 3 đỉnh góc của tam giác đó, số đỉnh tăng <code>+1</code> và số cạnh luôn tăng đúng <code>+3</code>!<br/>
          • Vậy với <code>V = 12</code> đỉnh, số cạnh của lưới tam giác hóa phẳng là <span class="m-inline">E₁₂ = 3 + (12 − 3) × 3 = 3 + 27 = <b>30 tuyến cáp</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên đếm "Miền vô hạn bên ngoài" trong công thức Euler V − E + F = 2!</div>Trong công thức <span class="m-inline">V − E + F = 2</span> trên mặt phẳng, chữ <b><code>F</code> BẮT BUỘC tính cả 1 miền vô hạn bao bọc bên ngoài đồ thị</b> (ví dụ 1 hình tam giác có <code>V = 3, E = 3</code> chia mặt phẳng thành 1 miền trong + 1 miền ngoài ⇒ <code>F = 2</code> để <code>3 − 3 + 2 = 2</code>!). Với <code>V = 12, E = 30</code> thì có <code>20</code> miền tam giác (19 tam giác hữu hạn + 1 biên tam giác ngoài cùng)!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>30 tuyến cáp</b> (<span class="m-inline">E<sub>max</sub> = 3V − 6 = 3(12) − 6 = 30</span>, tạo đúng <code>2V − 4 = 20</code> mặt tam giác).`
      },
      exam3: {
        title: 'Đề 3 (AMC 10/AIME & OMJ Ba Lan — Cú Lừa Lịch Sử Chuỗi Moser): 6 Điểm Trên Đường Tròn Chia Hình Tròn Thành 31 Miền (Không Phải 32!)',
        exam: 'AMC 10 / AIME, OMJ Ba Lan & Leo Moser (1950)',
        isRecent2026: true,
        contestRegion: 'ru_eu',
        contestYear: 2025,
        twistSummary: 'Bài học nhận thức luận nổi tiếng nhất Toán học phổ thông: Với n = 1, 2, 3, 4, 5 điểm số miền lần lượt là 1, 2, 4, 8, 16 — nhưng tại n = 6 công thức Euler chứng minh đáp số là 31 chứ KHÔNG PHẢI 32!',
        statementHtml: `
          <p><b>[Bài toán Chia hình tròn của Leo Moser — Kinh điển AMC 10/12, OMJ Ba Lan &amp; Vòng tròn Nga]:</b><br/>
          Trên đường tròn lấy <b><code>6</code> điểm</b> ở vị trí tổng quát sao cho khi kẻ tất cả các dây cung nối từng cặp điểm, <b>không có 3 dây cung nào đồng quy</b> tại một điểm nằm bên trong hình tròn.</p>
          <p><b>Câu hỏi:</b> Các dây cung đó chia phần bên trong hình tròn thành tất cả <b>bao nhiêu miền rời nhau</b>?</p>
        `,
        answerPlaceholder: 'Nhập tổng số miền bên trong hình tròn khi n = 6...',
        acceptedAnswers: ['31', '31 mien', '31 miền'],
        thinkingHtml: `
          <ol>
            <li><b>Cảnh giác tối đa trước "Cạm bẫy đoán quy luật":</b> Thử <code>n = 1 → 1</code> miền; <code>n = 2 → 2</code> miền; <code>n = 3 → 4</code> miền; <code>n = 4 → 8</code> miền; <code>n = 5 → 16</code> miền! Tới 95% người giải không chứng minh sẽ viết ngay <code>n = 6 → 32</code> miền và <b>SAI HOÀN TOÀN</b>!</li>
            <li><b>Dùng Định lý Đồ thị phẳng Euler <span class="m-inline">V − E + F = 2</span> không thể sai sót:</b> Đếm chính xác số giao điểm trong lòng đường tròn (<span class="m-inline">C(6, 4) = 15</span> giao điểm, vì cứ 4 điểm trên vòng tròn tạo thành 1 tứ giác lồi có đúng 1 giao điểm hai đường chéo!) và đếm tổng bậc các đỉnh để tìm <code>E</code>!</li>
          </ol>
        `,
        hints: [
          'Đừng đoán <code>2⁵ = 32</code>! Hãy biến hình vẽ thành một <b>đồ thị phẳng</b>: các Đỉnh <code>V</code> gồm <code>6</code> điểm trên đường tròn cộng với tất cả các <b>giao điểm nằm bên trong đường tròn</b>. Cứ chọn 4 điểm bất kỳ trên đường tròn thì tứ giác lồi đó đóng góp mấy giao điểm đường chéo ở bên trong?',
          'Cứ 4 điểm trên đường tròn tạo duy nhất 1 giao điểm bên trong ⇒ Có <span class="m-inline">C(6, 4) = 15</span> đỉnh trong, vậy tổng số đỉnh là <code>V = 6 + 15 = 21</code> đỉnh! Bây giờ dùng Bổ đề Bắt tay tính số cạnh <code>E</code> (gồm cả các đoạn dây cung bị cắt nhỏ VÀ 6 cung tròn bao biên): mỗi đỉnh trong có bậc <code>4</code>, còn mỗi đỉnh trên đường tròn nối với 5 dây cung + 2 cung tròn biên nên có bậc <code>7</code>!',
          'Tổng bậc <code>2E = 15 × 4 + 6 × 7 = 60 + 42 = 102 ⇒ E = 51</code> cạnh! Thay <code>V = 21, E = 51</code> vào <code>V − E + F_tất_cả = 2</code> rồi nhớ trừ đi <code>1</code> miền vô hạn nằm BÊN NGOÀI đường tròn!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Đếm tổng số đỉnh <code>V</code> của đồ thị phẳng):</b> Mỗi giao điểm nằm bên trong đường tròn là giao của 2 dây cung có 4 đầu mút phân biệt trên đường tròn; ngược lại, cứ mỗi tập <code>4</code> điểm bất kỳ chọn từ <code>6</code> điểm trên đường tròn tạo thành một tứ giác lồi có duy nhất <code>1</code> giao điểm của hai đường chéo ở bên trong (do không có 3 dây đồng quy nên các giao điểm này đôi một phân biệt). Vậy số đỉnh nội bộ là <span class="m-inline">${binom(6,4)} = 15</span>, cộng <code>6</code> đỉnh trên đường tròn được:</p>
          <div class="math-block">V = 6 + 15 = 21  đỉnh</div>
          <p><b>Bước 2 (Đếm tổng số cạnh <code>E</code> bằng Tổng bậc các đỉnh):</b> Các cạnh của đồ thị phẳng gồm các đoạn thẳng nhỏ trên các dây cung và <code>6</code> cung tròn nhỏ nối tiếp trên biên:<br/>
          • Mỗi đỉnh trong <code>15</code> đỉnh nội bộ là giao của 2 đoạn dây cung xuyên qua nhau nên có bậc bằng <b><code>4</code></b>.<br/>
          • Mỗi đỉnh trong <code>6</code> đỉnh trên đường tròn có <code>5</code> dây cung tỏa sang 5 đỉnh kia cộng với <code>2</code> cung tròn biên hai bên nên có bậc bằng <b><code>5 + 2 = 7</code></b>.<br/>
          Theo Bổ đề Bắt tay: <span class="m-inline">2E = 15 × 4 + 6 × 7 = 60 + 42 = 102 ⇒ E = 51</span> cạnh.</p>
          <p><b>Bước 3 (Áp dụng công thức Euler <code>V − E + F = 2</code>):</b> Tổng số miền trên toàn mặt phẳng là <span class="m-inline">F = 2 − V + E = 2 − 21 + 51 = 32</span> miền. Trừ đi <code>1</code> miền vô hạn nằm bên ngoài hình tròn, số miền bên trong hình tròn là: <span class="m-inline">32 − 1 = <b>31 miền</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm Gia Số Khi Vẽ Từng Dây Cung — Giải Thích Trực Tiếp Công Thức <span class="m-inline">1 + C(n, 2) + C(n, 4)</span>!):</b><br/>
          • Ban đầu chưa kẻ dây nào, hình tròn có <b><code>1</code></b> miền nguyên vẹn.<br/>
          • Ta lần lượt đặt từng dây cung trong tổng số <span class="m-inline">${binom(6,2)} = 15</span> dây cung vào hình tròn: giả sử dây cung mới cắt các dây đã vẽ trước đó tại <code>k</code> giao điểm bên trong, thì <code>k</code> giao điểm này chia dây cung mới thành <span class="m-inline">k + 1</span> đoạn nhỏ, và <b>mỗi đoạn nhỏ xẻ đôi đúng 1 miền cũ làm tăng thêm <code>+1</code> miền mới</b>!<br/>
          • Cộng trên cả 15 dây cung: mỗi dây tự đóng góp <code>+1</code> miền (tổng <span class="m-inline">+${binom(6,2)}</span>), và mỗi giao điểm nội bộ giữa hai dây đóng góp thêm <code>+1</code> miền nữa (tổng <span class="m-inline">+${binom(6,4)}</span>)!<br/>
          • Vậy công thức tổng quát cho mọi <code>n</code> là <span class="m-inline">R(n) = 1 + ${binom('n','2')} + ${binom('n','4')}</span>! Giải thích trọn vẹn "cú lừa": vì theo Nhị thức Newton <span class="m-inline">2<sup>n−1</sup> = ${binom('n−1',0)} + ${binom('n−1',1)} + ${binom('n−1',2)} + ${binom('n−1',3)} + ${binom('n−1',4)} + ···</span> còn <span class="m-inline">1 + ${binom('n',2)} + ${binom('n',4)} = ${binom('n−1',0)} + ${binom('n−1',1)} + ${binom('n−1',2)} + ${binom('n−1',3)}</span> (khớp 4 số hạng đầu khi <code>n ≤ 5</code> vì <span class="m-inline">${binom('n−1',4)} = 0</span>, nhưng tới <code>n = 6</code> bị hụt đúng <span class="m-inline">${binom(5,4)} = 1</span> đơn vị nên ra <span class="m-inline">32 − 1 = <b>31</b></span>)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bài học Vàng suốt đời làm Toán: 5 trường hợp đầu đúng (1, 2, 4, 8, 16) CHƯA PHẢI LÀ CHỨNG MINH!</div>Chuỗi Moser <code>1, 2, 4, 8, 16, 31, 57, 99...</code> là ví dụ kinh điển nhất thế giới được mọi giáo sư Toán dùng để nhắc học sinh Olympic: quy nạp thực nghiệm chỉ giúp <i>đặt giả thuyết</i>, còn chỉ có <b>lập luận cấu trúc chặt chẽ</b> mới bảo vệ bạn khỏi bẫy <code>32</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>31 miền</b> (<span class="m-inline">1 + C(6, 2) + C(6, 4) = 1 + 15 + 15 = 31</span>, nhỏ hơn <code>2⁵ = 32</code> đúng 1 miền!).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — BAMO-8): Khối Lập Phương Cụt Chặt Phẳng 8 Đỉnh — Tính Tổng V + E + F & Kiểm Chứng Euler',
        exam: 'BAMO-8 & Hình Học Không Gian Đa Diện',
        twistSummary: 'Theo dõi phép biến đổi địa phương tại từng đỉnh bậc 3 khi chặt góc khối lập phương: 1 đỉnh cũ nở thành 3 đỉnh mới, 3 cạnh mới và 1 mặt tam giác mới!',
        statementHtml: `
          <p>Cho một khối lập phương đặc (có <code>8</code> đỉnh, <code>12</code> cạnh và <code>6</code> mặt vuông). Người ta dùng cưa phẳng cắt vát đi một mẩu chóp nhỏ tại <b>cả <code>8</code> đỉnh</b> của khối lập phương sao cho các nhát cắt ở các đỉnh khác nhau hoàn toàn rời nhau (không chạm tới trung điểm các cạnh), thu được một khối đa diện lồi mới gọi là <i>Khối lập phương cụt</i>.</p>
          <p><b>Câu hỏi:</b> Gọi <code>V, E, F</code> lần lượt là số đỉnh, số cạnh và số mặt của khối đa diện mới sau khi cắt xong cả 8 góc. Tính tổng <b><code>V + E + F</code></b>!</p>
        `,
        answerPlaceholder: 'Nhập giá trị của tổng V + E + F...',
        acceptedAnswers: ['74'],
        thinkingHtml: `
          <ol>
            <li><b>Phân tích biến thiên địa phương của 1 nhát cắt góc đỉnh bậc 3:</b> Tại mỗi đỉnh của khối lập phương có <code>3</code> cạnh chụm vào. Khi cưa vát góc đó: mất đi <code>1</code> đỉnh cũ nhưng sinh ra <code>3</code> đỉnh mới trên 3 cạnh (<span class="m-inline">ΔV = −1 + 3 = +2</span>); 12 cạnh cũ bị gọt ngắn hai đầu nhưng vẫn còn nguyên 12 đoạn giữa, cộng thêm <code>3</code> cạnh của vết cắt tam giác (<span class="m-inline">ΔE = +3</span>); và xuất hiện thêm <code>1</code> mặt tam giác mới (<span class="m-inline">ΔF = +1</span>)!</li>
            <li><b>Kiểm tra chéo ngay bằng <span class="m-inline">ΔV − ΔE + ΔF</span>:</b> <span class="m-inline">(+2) − (+3) + (+1) = 0</span> — bảo toàn định lý Euler <span class="m-inline">V − E + F = 2</span> tuyệt đối!</li>
          </ol>
        `,
        hints: [
          'Khối lập phương ban đầu có <code>V₀ = 8</code> đỉnh, <code>E₀ = 12</code> cạnh và <code>F₀ = 6</code> mặt. Vì các nhát cắt ở 8 góc hoàn toàn rời nhau (không chạm tới trung điểm cạnh), 12 cạnh cũ chỉ bị ngắn đi chứ không biến mất!',
          'Xét tác động tại MỖI đỉnh trong 8 đỉnh bị cắt: 1 đỉnh cũ biến mất và thay bằng 1 mặt tam giác mới có <b>3 đỉnh mới</b> và <b>3 cạnh mới</b>! Vậy sau khi cắt đủ 8 góc, số mặt mới là <code>F = 6 + 8 = 14</code> mặt (6 mặt bát giác + 8 mặt tam giác)!',
          'Tính tiếp <code>V = 8 × 3 = 24</code> đỉnh và <code>E = 12 + 8 × 3 = 36</code> cạnh! Hãy kiểm tra nhanh <code>V − E + F = 24 − 36 + 14 = 2</code> để chắc chắn không đếm sót trước khi cộng <code>V + E + F</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Đếm số Mặt <code>F</code>, số Đỉnh <code>V</code> và số Cạnh <code>E</code> sau 8 nhát cắt rời nhau):</b><br/>
          • <b>Số mặt <code>F</code>:</b> <code>6</code> mặt vuông ban đầu bị cắt 4 góc biến thành <code>6</code> mặt hình bát giác, cộng thêm <code>8</code> mặt hình tam giác mới sinh ra tại 8 vết cắt ⇒ <span class="m-inline">F = 6 + 8 = 14</span> mặt.<br/>
          • <b>Số đỉnh <code>V</code>:</b> Cả <code>8</code> đỉnh cũ đều bị cắt bỏ; mỗi vết cắt trên 3 cạnh xuất phát từ đỉnh đó tạo ra đúng <code>3</code> đỉnh mới đôi một phân biệt (do các vết cắt không chạm nhau trên cạnh) ⇒ <span class="m-inline">V = 8 × 3 = 24</span> đỉnh.<br/>
          • <b>Số cạnh <code>E</code>:</b> Mỗi cạnh trong <code>12</code> cạnh gốc bị cắt bớt 2 đầu nhưng vẫn còn lại 1 đoạn cạnh ở giữa (<code>12</code> cạnh), cộng với <code>3</code> cạnh biên mới quanh mỗi mặt tam giác ở 8 góc (<code>8 × 3 = 24</code> cạnh) ⇒ <span class="m-inline">E = 12 + 24 = 36</span> cạnh.</p>
          <p><b>Bước 2 (Kiểm chứng bằng Định lý Euler &amp; tính tổng):</b> Kiểm tra <span class="m-inline">V − E + F = 24 − 36 + 14 = 2</span> (khớp tuyệt đối!). Vậy tổng cần tìm là:</p>
          <div class="math-block">V + E + F = 24 + 36 + 14 = <b>74</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm Bậc Đồ Thị Đa Diện — Mọi Đỉnh Của Khối Lập Phương Cụt Đều Vẫn Có Bậc 3!):</b><br/>
          • Khối mới gồm <code>6</code> mặt bát giác (<code>6 × 8 = 48</code> cạnh rời) và <code>8</code> mặt tam giác (<code>8 × 3 = 24</code> cạnh rời), tổng số cạnh của các mặt rời nhau là <span class="m-inline">48 + 24 = 72</span>.<br/>
          • Mỗi cạnh của khối đa diện là giao của đúng <code>2</code> mặt nên <span class="m-inline">E = 72 ÷ 2 = 36</span> cạnh.<br/>
          • Tại mỗi đỉnh mới, có đúng <code>2</code> mặt bát giác và <code>1</code> mặt tam giác gặp nhau (bậc của mọi đỉnh đều bằng <code>3</code>) nên <span class="m-inline">V = 72 ÷ 3 = 24</span> đỉnh! Cộng với <span class="m-inline">F = 6 + 8 = 14</span> mặt thu được <span class="m-inline">24 + 36 + 14 = <b>74</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Phân biệt "Cắt vát chưa chạm trung điểm" (V+E+F = 74) với "Cắt đúng qua trung điểm cạnh" (Cuboctahedron)!</div>Đề bài nêu rõ các nhát cắt nhỏ <b>không chạm nhau trên cạnh</b> nên 12 cạnh cũ vẫn còn đoạn giữa (<code>V=24, E=36, F=14</code>). Nếu cưa sâu tới đúng <b>trung điểm</b> các cạnh, hai đỉnh mới trên cùng một cạnh chập làm một và 12 đoạn cạnh giữa co về 0 (tạo khối <i>Cuboctahedron</i> có <code>V=12, E=24, F=14</code> — vẫn thỏa <code>12 − 24 + 14 = 2</code>!).`,
        finalAnswerHtml: `Đáp số Đề 4: <b>74</b> (<code>V = 24</code> đỉnh, <code>E = 36</code> cạnh, <code>F = 14</code> mặt ⇒ <code>24 + 36 + 14 = 74</code>).`
      }
    },

    // ========================================================================
    // 315 (LỚP 8): THUẬT TOÁN EUCLID, BẤT BIẾN ƯCLN & PHÂN SỐ TỐI GIẢN (IMO #1)
    // ========================================================================
    {
      id: 315,
      grade: 8,
      code: 'Lớp 8 • Dạng 15',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'asia',
      contestYear: 2025,
      shortTitle: 'Thuật Toán Euclid & IMO 1959 Câu 1',
      title: 'Lớp 8 – Thuật Toán Euclid & Bất Biến ƯCLN (IMO 1959 Câu 1, JJMO & Toán Học Tuổi Trẻ): Khử Ẩn Tìm Phân Số Tối Giản',
      topic: 'Thuật toán Euclid & Bất biến ƯCLN',
      exam: 'IMO 1959 Problem 1, JJMO Nhật Bản & Toán Học Tuổi Trẻ',
      vizId: 'g8_euclidgcd',
      vizTitle: 'Lát Hình Vuông Euclid & Bất Biến ƯCLN(a, b) = ƯCLN(a − kb, b): Khử Sạch Biến n Về Hằng Số!',
      vizGuideHtml: 'Kéo thay đổi <code>n</code> hoặc kích thước hình chữ nhật để xem các bước gọt hình vuông Euclid luôn thu về cùng ước chung lớn nhất bằng <b>1</b>!',
      statementHtml: `
        <p><b>[Bài toán Mở màn Lịch sử Olympic Toán Quốc tế — IMO Lần Thứ Nhất năm 1959, Bài số 1]:</b><br/>
        Với số tự nhiên <span class="m-inline">n = 2026</span> (và tổng quát cho mọi số tự nhiên <code>n</code> bất kỳ), xét hai số nguyên dương <span class="m-inline">A = 21n + 4</span> và <span class="m-inline">B = 14n + 3</span>.</p>
        <p><b>Câu hỏi:</b> Tìm ước chung lớn nhất <b><code>ƯCLN(21n + 4, 14n + 3)</code></b>! <i>(Từ đó suy ra phân số <span class="m-inline">${frac('21n + 4','14n + 3')}</span> luôn tối giản với mọi <code>n ∈ ℕ</code>).</i></p>
      `,
      answerPlaceholder: 'Nhập giá trị ƯCLN(21n + 4, 14n + 3)...',
      acceptedAnswers: ['1'],
      hints: [
        'Đừng thay <code>n = 2026</code> vào nhân ra số lớn rồi mới chia! Gọi <code>d = ƯCLN(21n + 4, 14n + 3)</code>. Mục tiêu tối thượng là nhân hai biểu thức với các hằng số thích hợp rồi trừ nhau để <b>triệt tiêu sạch chữ <code>n</code></b>!',
        'Hệ số của <code>n</code> là <code>21</code> và <code>14</code> có <code>BCNN(21, 14) = 42</code>! Hãy nhân biểu thức thứ nhất với <code>2</code> (được <code>42n + 8</code>) và nhân biểu thức thứ hai với <code>3</code> (được <code>42n + 9</code>)!',
        'Vì <code>d</code> chia hết cả <code>21n + 4</code> lẫn <code>14n + 3</code> nên <code>d</code> phải là ước dương của hiệu <code>3(14n + 3) − 2(21n + 4)</code> — hiệu đó bằng đúng bao nhiêu?'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Gọi <code>d = ƯCLN(21n + 4, 14n + 3)</code> ⇒ <code>d</code> chia hết hiệu khử <code>n</code> là <code>3(14n + 3) − 2(21n + 4) = 1</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Động cơ khử ẩn bằng Tổ hợp Tuyến tính (Bézout):</b> Mọi ước chung <code>d</code> của <code>A</code> và <code>B</code> đều là ước của <span class="m-inline">x·A − y·B</span> với mọi số nguyên <code>x, y</code>. Để triệt tiêu <span class="m-inline">21n</span> và <span class="m-inline">14n</span>, chọn <span class="m-inline">x = 2, y = 3</span> đưa cả hai về <span class="m-inline">42n</span>!</li>
          <li><b>Khi nào tổ hợp tuyến tính chưa ra <code>1</code> mà ra hằng số <code>C &gt; 1</code>?</b> Lưu ý cực kỳ quan trọng của tự luận Lớp 8–9: nếu <span class="m-inline">x·A − y·B = C</span> (ví dụ <code>C = 17</code> ở Đề 2!), ta mới chỉ kết luận được <b><code>d</code> là ước của <code>C</code></b> (chứ chưa chắc <code>d = C</code>!), còn khi <code>C = ±1</code> thì ước dương duy nhất của <code>1</code> là <code>1</code> nên chốt ngay <code>d = 1</code>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy nhân chéo khử n trong trường hợp tổng quát: Từ d | (xA − yB) = k kết luận vội d = k!</div>Ở bài IMO 1959 này hiệu bằng <code>1</code> nên <code>d | 1 ⇒ d = 1</code> đúng 100%. Nhưng nếu gặp <code>ƯCLN(3n + 2, 5n + 1)</code>: lấy <code>3(5n+1) − 5(3n+2) = −7</code> chỉ suy ra <code>d ∈ {1, 7}</code> (tùy vào <code>n mod 7</code> mà <code>d = 1</code> hay <code>d = 7</code>!), còn muốn giữ dấu bằng <code>ƯCLN(A, B) = ƯCLN(A − kB, B)</code> thì hệ số của số bị khử phải bằng <code>1</code> như Thuật toán Euclid ở Cách 2!`,
      mindsetHtml: `<p><b>Vẻ đẹp bất hủ của Bài toán số 1 IMO 1959 (Romania):</b> Hội đồng Olympic Toán Quốc tế đầu tiên đã chọn một bài toán chỉ dài đúng 3 dòng lời giải nhưng chứa trọn linh hồn của Số học và Khoa học Máy tính — <b>Thuật toán Euclid</b> (thuật toán cổ xưa nhất nhân loại từ năm 300 TCN vẫn đang chạy hàng tỷ lần mỗi giây trong mã hóa Internet HTTPS/RSA ngày nay!).</p>`,
      finalAnswerHtml: `Đáp số: <b>1</b> (Vì <span class="m-inline">3(14n + 3) − 2(21n + 4) = 1</span> nên hai số nguyên tố cùng nhau với mọi <span class="m-inline">n ∈ ℕ</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Khử tuyến tính Bézout 2 dòng ★',
          title: 'Nhân 3 và 2 để triệt tiêu 42n, đưa thẳng về hằng số 1',
          bodyHtml: `
            <p>Gọi <span class="m-inline">d = ƯCLN(21n + 4, 14n + 3)</span> (<span class="m-inline">d ∈ ℤ⁺</span>). Vì <span class="m-inline">(21n + 4) ⋮ d</span> và <span class="m-inline">(14n + 3) ⋮ d</span> nên <code>d</code> cũng chia hết cho hiệu của các bội nguyên của chúng:</p>
            <div class="math-block">3(14n + 3) − 2(21n + 4) = (42n + 9) − (42n + 8) = 1 &nbsp;⋮&nbsp; d</div>
            <p>Số nguyên dương duy nhất là ước của <code>1</code> chỉ có <span class="m-inline">d = <b>1</b></span>! Vậy <span class="m-inline">ƯCLN(21n + 4, 14n + 3) = <b>1</b></span> với mọi số tự nhiên <code>n</code> (kể cả <code>n = 2026</code>).</p>
          `
        },
        {
          tab: 'Cách 2: Thuật toán Euclid bảo toàn dấu bằng',
          title: 'Áp dụng liên tiếp ƯCLN(a, b) = ƯCLN(b, a − b) không cần đoán hệ số nhân',
          bodyHtml: `
            <p>Sử dụng tính chất bảo toàn hai chiều <span class="m-inline">ƯCLN(a, b) = ƯCLN(b, a − q·b)</span> với mọi số nguyên <code>q</code>:</p>
            <div class="math-block">ƯCLN(21n + 4, 14n + 3) = ƯCLN(14n + 3, (21n + 4) − (14n + 3)) = ƯCLN(14n + 3, 7n + 1)</div>
            <p>Tiếp tục lấy <span class="m-inline">14n + 3</span> trừ đi <span class="m-inline">2(7n + 1)</span>:</p>
            <div class="math-block">ƯCLN(14n + 3, 7n + 1) = ƯCLN(7n + 1, (14n + 3) − 2(7n + 1)) = ƯCLN(7n + 1, 1) = <b>1</b></div>
          `
        },
        {
          tab: 'Cách 3: Mở rộng Phân số liên tục (Continued Fraction)',
          title: 'Biểu diễn phân số thành liên phân số [1; 2, 7n + 1] đều có tử số bằng 1',
          bodyHtml: `
            <p>Chia tử cho mẫu từng nấc: <span class="m-inline">${frac('21n + 4','14n + 3')} = 1 + ${frac('7n + 1','14n + 3')} = 1 + ${frac('1','2 + ' + frac('1','7n + 1'))}</span>. Vì bước rút gọn từ trong ra ngoài luôn biến phân số tối giản <span class="m-inline">${frac('p','q')}</span> thành phân số tối giản <span class="m-inline">k + ${frac('q','p')} = ${frac('kp + q','p')}</span>, nên phân số ban đầu luôn tối giản tuyệt đối (<code>ƯCLN = <b>1</b></code>)!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (JJMO Nhật Bản & Toán Học Tuổi Trẻ): Giá Trị Lớn Nhất Của ƯCLN(n² + 4, (n + 1)² + 4) Khi n Thay Đổi',
        exam: 'JJMO Nhật Bản & Toán Học Tuổi Trẻ THCS',
        twistSummary: 'Khử bậc hai n² ra ước tuyến tính lẻ (2n + 1), rồi khử tiếp n ra số nguyên tố 17 — và bắt buộc chỉ rõ giá trị n = 8 để chứng minh mức 17 thực sự đạt được!',
        statementHtml: `
          <p>Xét dãy số <span class="m-inline">aₙ = n² + 4</span> với <code>n</code> là số nguyên dương. Gọi <span class="m-inline">dₙ = ƯCLN(n² + 4, (n + 1)² + 4)</span> là ước chung lớn nhất của hai số hạng liên tiếp trong dãy.</p>
          <p><b>Câu hỏi:</b> Khi <code>n</code> chạy khắp tập số nguyên dương, giá trị <b>lớn nhất có thể</b> của <span class="m-inline">dₙ</span> bằng bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập giá trị lớn nhất của ƯCLN(n² + 4, (n + 1)² + 4)...',
        acceptedAnswers: ['17'],
        thinkingHtml: `
          <ol>
            <li><b>Bước khử 1 (Từ bậc hai xuống bậc nhất):</b> Lấy số sau trừ số trước khử sạch <span class="m-inline">n²</span>: <span class="m-inline">((n + 1)² + 4) − (n² + 4) = 2n + 1</span>! Vậy <span class="m-inline">dₙ = ƯCLN(n² + 4, 2n + 1)</span>.</li>
            <li><b>Bước khử 2 (Từ bậc nhất xuống hằng số &amp; chỉ ra dấu bằng):</b> Vì <span class="m-inline">2n + 1</span> luôn là số lẻ (<span class="m-inline">ƯCLN(4, dₙ) = 1</span>), ta nhân <span class="m-inline">n² + 4</span> với <code>4</code> để tạo <span class="m-inline">4n² + 16 = (2n − 1)(2n + 1) + 17</span> ⇒ <span class="m-inline">dₙ | 17</span>! Cuối cùng giải <span class="m-inline">2n + 1 = 17 ⇒ n = 8</span> để khóa chiều đạt dấu bằng!</li>
          </ol>
        `,
        hints: [
          'Lấy hiệu hai số hạng: <code>((n + 1)² + 4) − (n² + 4) = 2n + 1</code>! Theo thuật toán Euclid, <code>dₙ = ƯCLN(n² + 4, 2n + 1)</code> (đặc biệt suy ra <code>dₙ</code> luôn là SỐ LẺ!).',
          'Muốn khử tiếp <code>n²</code> bằng bội của <code>(2n + 1)</code>: hãy nhân <code>n² + 4</code> với <code>4</code> thành <code>4n² + 16</code> rồi trừ đi hằng đẳng thức hiệu hai bình phương <code>(2n + 1)(2n − 1) = 4n² − 1</code>!',
          'Hiệu <code>(4n² + 16) − (4n² − 1) = 17</code> chia hết cho <code>dₙ</code> ⇒ <code>dₙ ≤ 17</code>! Để chắc chắn đáp số là <code>17</code> (chứ không phải 1), hãy thay thử <code>2n + 1 = 17 ⇔ n = 8</code> kiểm tra xem <code>8² + 4</code> và <code>9² + 4</code> có cùng chia hết cho 17 không!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh <code>dₙ</code> luôn là ước của <code>17</code>):</b> Theo tính chất thuật toán Euclid, trừ biểu thức thứ hai cho biểu thức thứ nhất:</p>
          <div class="math-block">dₙ = ƯCLN(n² + 4, (n + 1)² + 4) = ƯCLN(n² + 4, 2n + 1)</div>
          <p>Vì <span class="m-inline">dₙ | (n² + 4)</span> và <span class="m-inline">dₙ | (2n + 1)</span> nên <span class="m-inline">dₙ</span> chia hết cho tổ hợp nguyên:</p>
          <div class="math-block">4(n² + 4) − (2n − 1)(2n + 1) = (4n² + 16) − (4n² − 1) = 17 &nbsp;⋮&nbsp; dₙ</div>
          <p>Vì <code>17</code> là số nguyên tố nên <span class="m-inline">dₙ ∈ {1, 17}</span>, suy ra <span class="m-inline">dₙ ≤ 17</span> với mọi <span class="m-inline">n ∈ ℤ⁺</span>.</p>
          <p><b>Bước 2 (Chỉ ra giá trị <code>n</code> nguyên dương đạt dấu bằng <code>dₙ = 17</code>):</b> Chọn <code>n</code> sao cho <span class="m-inline">2n + 1 = 17 ⇔ n = 8</span>. Khi đó:<br/>
          • <span class="m-inline">8² + 4 = 68 = 4 × 17</span>;<br/>
          • <span class="m-inline">9² + 4 = 85 = 5 × 17</span>.<br/>
          Ta có <span class="m-inline">d₈ = ƯCLN(68, 85) = 17</span>! Vậy giá trị lớn nhất của <span class="m-inline">dₙ</span> chính xác bằng <b>17</b> (đạt tại mọi <span class="m-inline">n = 17k + 8</span>).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phép Chia Đa Thức Có Dư Trong Vành Đồng Dư <code>mod d</code> — Giải Thích Vì Sao Chọn <code>4(n² + 4)</code>):</b><br/>
          • Gọi <code>d = dₙ</code>. Từ <span class="m-inline">2n + 1 ≡ 0 (mod d)</span> ta có <span class="m-inline">2n ≡ −1 (mod d)</span>. Bình phương hai vế được <span class="m-inline">4n² ≡ (−1)² = 1 (mod d)</span>.<br/>
          • Mặt khác từ <span class="m-inline">n² + 4 ≡ 0 (mod d)</span> nhân 4 vào hai vế được <span class="m-inline">4n² + 16 ≡ 0 (mod d)</span>. Thay <span class="m-inline">4n² ≡ 1</span> vào thu được ngay <span class="m-inline">1 + 16 = 17 ≡ 0 (mod d) ⇒ d | 17</span>!<br/>
          • Ngược lại với <code>d = 17</code> (nguyên tố lẻ, <code>ƯCLN(4, 17) = 1</code>), mọi bước biến đổi trên đều đảo ngược được hai chiều (<code>⇔</code>): <span class="m-inline">2n ≡ −1 ≡ 16 (mod 17) ⇔ n ≡ 8 (mod 17)</span> luôn làm cả hai số chia hết cho <b>17</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên kiểm tra ƯCLN(4, 17) = 1 khi nhân thêm hệ số 4!</div>Ví dụ nếu bạn xét <code>ƯCLN(n² + 1, 2n)</code> mà nhân <code>4(n² + 1) − (2n)² = 4</code> rồi vội kết luận giá trị lớn nhất bằng <code>4</code> là <b>SAI</b>! (Vì <code>n² + 1</code> chia 4 chỉ dư 1 hoặc 2, không bao giờ chia hết cho 4 nên cực đại chỉ là <code>2</code>!). Chính bước chỉ ra nghiệm cụ thể <code>n = 8 ⇒ ƯCLN(68, 85) = 17</code> bảo vệ bạn 100% khỏi bẫy hệ số ngoại lai!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>17</b> (Đạt được tại <code>n = 8</code> với <code>ƯCLN(68, 85) = 17</code>, và tổng quát tại <code>n = 17k + 8</code>).`
      },
      exam3: {
        title: 'Đề 3 (OMJ Ba Lan & AMC 10/AIME): Định Lý Vàng ƯCLN Của Hai Số Dạng Mersenne ƯCLN(2³⁰ − 1, 2¹⁸ − 1)',
        exam: 'OMJ Ba Lan, AMC 10/AIME & Chuyên Toán – Tin',
        isRecent2026: true,
        contestRegion: 'ru_eu',
        contestYear: 2025,
        twistSummary: 'Thuật toán Euclid diễn ra ngay trên SỐ MŨ: ƯCLN(2ᵃ − 1, 2ᵇ − 1) = 2<sup>ƯCLN(a, b)</sup> − 1 — nhìn dưới hệ nhị phân chính là ƯCLN của hai chuỗi gồm toàn chữ số 1!',
        statementHtml: `
          <p>Xét hai số nguyên dương rất lớn có dạng lũy thừa của 2 trừ 1: <span class="m-inline">A = 2³⁰ − 1</span> (bằng <code>1,073,741,823</code>) và <span class="m-inline">B = 2¹⁸ − 1</span> (bằng <code>262,143</code>).</p>
          <p><b>Câu hỏi:</b> Không phân tích thủ công hai số lớn trên, hãy dùng Thuật toán Euclid để tìm chính xác <b><code>ƯCLN(2³⁰ − 1, 2¹⁸ − 1)</code></b>!</p>
        `,
        answerPlaceholder: 'Nhập giá trị thập phân của ƯCLN(2³⁰ − 1, 2¹⁸ − 1)...',
        acceptedAnswers: ['63'],
        thinkingHtml: `
          <ol>
            <li><b>Góc nhìn Hệ nhị phân tuyệt đẹp:</b> Trong hệ cơ số 2, số <span class="m-inline">2³⁰ − 1</span> là chuỗi gồm <b><code>30</code> chữ số <code>1</code> liên tiếp</b> (<code>111...1₂</code>), còn <span class="m-inline">2¹⁸ − 1</span> là chuỗi gồm <b><code>18</code> chữ số <code>1</code> liên tiếp</b>! Khi đặt phép chia chuỗi 30 chữ số 1 cho chuỗi 18 chữ số 1, phần dư chính là chuỗi <code>30 − 18 = 12</code> chữ số 1 (<span class="m-inline">2¹² − 1</span>)!</li>
            <li><b>Bổ đề bước nhảy Euclid trên mũ:</b> Với <span class="m-inline">a ≥ b</span>, ta luôn có đẳng thức <span class="m-inline">(2ᵃ − 1) − 2<sup>a−b</sup>(2ᵇ − 1) = 2<sup>a−b</sup> − 1</span>!</li>
          </ol>
        `,
        hints: [
          'Để thực hiện một bước chia Euclid của <code>2³⁰ − 1</code> cho <code>2¹⁸ − 1</code>, hãy nhân <code>2¹⁸ − 1</code> với <code>2¹²</code> để khử <code>2³⁰</code>: hiệu <code>(2³⁰ − 1) − 2¹²(2¹⁸ − 1)</code> bằng bao nhiêu?',
          '<code>(2³⁰ − 1) − (2³⁰ − 2¹²) = 2¹² − 1</code>! Vậy <code>ƯCLN(2³⁰ − 1, 2¹⁸ − 1) = ƯCLN(2¹⁸ − 1, 2¹² − 1)</code>!',
          'Thực hiện thêm 2 nhịp Euclid tương tự trên số mũ <code>(18, 12) → (12, 6) → (6, 0)</code> để thu về một lũy thừa rất nhỏ tính nhẩm được ngay!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh Bổ đề giảm số mũ <span class="m-inline">ƯCLN(2ᵃ − 1, 2ᵇ − 1) = ƯCLN(2ᵇ − 1, 2<sup>a−b</sup> − 1)</span> với <code>a &gt; b</code>):</b> Ta có hằng đẳng thức:</p>
          <div class="math-block">2ᵃ − 1 = 2<sup>a−b</sup>(2ᵇ − 1) + (2<sup>a−b</sup> − 1)</div>
          <p>Theo tính chất thuật toán Euclid <span class="m-inline">ƯCLN(X, Y) = ƯCLN(Y, X − qY)</span> (với <span class="m-inline">q = 2<sup>a−b</sup> ∈ ℤ</span>), ta suy ra ngay <span class="m-inline">ƯCLN(2ᵃ − 1, 2ᵇ − 1) = ƯCLN(2ᵇ − 1, 2<sup>a−b</sup> − 1)</span>.</p>
          <p><b>Bước 2 (Thực hiện 3 bước Euclid từ cặp mũ <code>(30, 18)</code> về <code>6</code>):</b></p>
          <div class="math-block">ƯCLN(2³⁰ − 1, 2¹⁸ − 1) = ƯCLN(2¹⁸ − 1, 2¹² − 1) = ƯCLN(2¹² − 1, 2⁶ − 1)</div>
          <p>Vì <span class="m-inline">2¹² − 1 = (2⁶ − 1)(2⁶ + 1)</span> chia hết cho <span class="m-inline">2⁶ − 1</span> nên ước chung lớn nhất đúng bằng <span class="m-inline">2⁶ − 1 = 64 − 1 = <b>63</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phân Tích Nhân Tử Đặt <span class="m-inline">u = 2⁶ = 64</span> — Kiểm Chứng Trực Tiếp Không Dùng Bổ Đề Tổng Quát!):</b><br/>
          • Vì <span class="m-inline">ƯCLN(30, 18) = 6</span>, đặt <span class="m-inline">u = 2⁶ = 64</span>. Khi đó:<br/>
          &nbsp;&nbsp;– <span class="m-inline">A = u⁵ − 1 = (u − 1)(u⁴ + u³ + u² + u + 1) = 63 · M</span>;<br/>
          &nbsp;&nbsp;– <span class="m-inline">B = u³ − 1 = (u − 1)(u² + u + 1) = 63 · N</span>.<br/>
          • Ta chỉ cần kiểm tra <code>M</code> và <code>N</code> nguyên tố cùng nhau: lấy <span class="m-inline">M − u²·N = (u⁴+u³+u²+u+1) − (u⁴+u³+u²) = u + 1</span>, rồi lấy <span class="m-inline">N − u(u + 1) = (u² + u + 1) − (u² + u) = 1</span> ⇒ <span class="m-inline">ƯCLN(M, N) = 1</span>! Vậy <span class="m-inline">ƯCLN(A, B) = 63 × 1 = <b>63</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy áp dụng nhầm công thức 2<sup>ƯCLN</sup> + 1 cho dấu cộng (2ᵃ + 1, 2ᵇ + 1)!</div>Định lý <span class="m-inline">ƯCLN(2ᵃ − 1, 2ᵇ − 1) = 2<sup>ƯCLN(a,b)</sup> − 1</span> <b>luôn đúng 100% cho dấu trừ</b> với mọi <code>a, b ≥ 1</code>! Nhưng với dấu cộng <span class="m-inline">(2ᵃ + 1, 2ᵇ + 1)</span>: ví dụ <code>a = 4, b = 2</code> thì <code>ƯCLN(17, 5) = 1</code> chứ không phải <code>2² + 1 = 5</code> (vì <code>u² + 1</code> không chia hết cho <code>u + 1</code> khi thương số mũ là số chẵn!).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>63</b> (<span class="m-inline">2<sup>ƯCLN(30, 18)</sup> − 1 = 2⁶ − 1 = 63</span>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Toán Học Tuổi Trẻ & ZIO): Cắt Lát Tham Lam Hình Chữ Nhật Vàng Fibonacci 89 × 55 Thành Bao Nhiêu Hình Vuông?',
        exam: 'Toán Học Tuổi Trẻ, Bebras & ZIO Ấn Độ',
        twistSummary: 'Bản chất Hình học của Thuật toán Euclid: Số hình vuông cắt ra bằng đúng TỔNG CÁC THƯƠNG của chuỗi phép chia Euclid — và cặp số Fibonacci liên tiếp chính là kịch bản trường hợp xấu nhất của Euclid (Định lý Lamé)!',
        statementHtml: `
          <p>Một tấm kính hình chữ nhật có chiều dài <b><code>89 cm</code></b> và chiều rộng <b><code>55 cm</code></b>. Người thợ cắt kính theo quy tắc <b>Tham lam Hình vuông</b>: ở mỗi bước, từ mảnh hình chữ nhật còn lại (kích thước <code>a × b</code> với <code>a &gt; b</code>), người thợ luôn cắt rời ra một (hoặc các) <b>hình vuông lớn nhất có thể</b> có cạnh bằng cạnh ngắn hơn <code>b</code>, cho tới khi phần còn lại cũng là một hình vuông thì dừng.</p>
          <p><b>Câu hỏi:</b> Sau khi kết thúc, tấm kính ban đầu được chia thành tổng cộng <b>bao nhiêu mảnh hình vuông</b>?</p>
        `,
        answerPlaceholder: 'Nhập tổng số mảnh hình vuông thu được...',
        acceptedAnswers: ['10', '10 manh', '10 mảnh', '10 hinh vuong'],
        thinkingHtml: `
          <ol>
            <li><b>Song ánh Hình học ⇄ Phép chia có dư Euclid:</b> Khi hình chữ nhật <code>a × b</code> được chia theo phép chia <span class="m-inline">a = q·b + r</span> (<span class="m-inline">0 ≤ r &lt; b</span>), ta cắt ra được đúng <b><code>q</code> mảnh hình vuông</b> cạnh <code>b</code>, và phần thừa còn lại là hình chữ nhật <code>b × r</code> (nếu <code>r = 0</code> thì tạo thẳng <code>q</code> hình vuông cuối cùng và dừng!).</li>
            <li><b>Nhận diện cặp Fibonacci liên tiếp <code>(89, 55)</code>:</b> <code>89</code> và <code>55</code> là hai số Fibonacci liên tiếp (<span class="m-inline">F₁₁ = 89, F₁₀ = 55</span>) nên mỗi bước trừ <span class="m-inline">Fₖ − F<sub>k−1</sub> = F<sub>k−2</sub></span> đều có thương <code>q = 1</code> cho tới tận <code>2 × 1</code> ở cuối (gồm <code>2</code> ô <code>1 × 1</code>)!</li>
          </ol>
        `,
        hints: [
          'Nhận ra ngay <code>89</code> và <code>55</code> là hai số Fibonacci! Nhát cắt 1 trên <code>89 × 55</code> lấy ra <code>1</code> hình vuông <code>55 × 55</code>, để lại hình chữ nhật <code>55 × (89 − 55) = 55 × 34</code>!',
          'Tiếp tục lùi dọc dãy Fibonacci: <code>55×34 → 34×21 → 21×13 → 13×8 → 8×5 → 5×3 → 3×2 → 2×1</code>! Mỗi bước chuyển này sinh ra mấy hình vuông?',
          'Cẩn thận ở mảnh cuối cùng <code>2 × 1</code>: một hình chữ nhật <code>2 × 1</code> cắt làm đôi tạo ra <b><code>2</code> mảnh hình vuông</b> kích thước <code>1 × 1</code> (chứ không phải 1 mảnh)! Cộng tất cả các mảnh lại!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Theo dõi chuỗi phép chia Euclid — Tổng số hình vuông bằng tổng các thương số):</b> Với hình chữ nhật <code>a × b</code> (<span class="m-inline">a = q·b + r, 0 ≤ r &lt; b</span>), ta cắt được <code>q</code> hình vuông cạnh <code>b</code> và còn dư hình chữ nhật <code>b × r</code>. Liệt kê liên tiếp dọc dãy Fibonacci từ <code>(89, 55)</code>:</p>
          <ul>
            <li><code>89 × 55</code>: cắt <b><code>1</code></b> vuông <code>55×55</code> → còn <code>55 × 34</code>;</li>
            <li><code>55 × 34</code>: cắt <b><code>1</code></b> vuông <code>34×34</code> → còn <code>34 × 21</code>;</li>
            <li><code>34 × 21</code>: cắt <b><code>1</code></b> vuông <code>21×21</code> → còn <code>21 × 13</code>;</li>
            <li><code>21 × 13</code>: cắt <b><code>1</code></b> vuông <code>13×13</code> → còn <code>13 × 8</code>;</li>
            <li><code>13 × 8</code>: cắt <b><code>1</code></b> vuông <code>8×8</code> → còn <code>8 × 5</code>;</li>
            <li><code>8 × 5</code>: cắt <b><code>1</code></b> vuông <code>5×5</code> → còn <code>5 × 3</code>;</li>
            <li><code>5 × 3</code>: cắt <b><code>1</code></b> vuông <code>3×3</code> → còn <code>3 × 2</code>;</li>
            <li><code>3 × 2</code>: cắt <b><code>1</code></b> vuông <code>2×2</code> → còn <code>2 × 1</code>;</li>
            <li><code>2 × 1</code> (<span class="m-inline">2 = 2 × 1 + 0</span>): chia thành <b><code>2</code></b> hình vuông <code>1×1</code> và dừng!</li>
          </ul>
          <p><b>Bước 2:</b> Tổng số mảnh hình vuông thu được là <span class="m-inline">8 × 1 + 2 = <b>10 mảnh hình vuông</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Quy Nạp Tổng Quát Cho Hình Chữ Nhật Fibonacci <span class="m-inline">F<sub>k+1</sub> × Fₖ</span> &amp; Kiểm Chứng Bảo Toàn Diện Tích!):</b><br/>
          • Đánh số chuẩn dãy Fibonacci <span class="m-inline">F₁ = 1, F₂ = 1, F₃ = 2, F₄ = 3, F₅ = 5, F₆ = 8, F₇ = 13, F₈ = 21, F₉ = 34, F₁₀ = 55, F₁₁ = 89</span>. Vì <span class="m-inline">F₁² + F₂² + ··· + Fₖ² = Fₖ · F<sub>k+1</sub></span> (hằng đẳng thức xoắn ốc vàng Fibonacci!), hình chữ nhật <span class="m-inline">F<sub>k+1</sub> × Fₖ</span> luôn phân rã khít không kẽ hở thành đúng <b><code>k</code> hình vuông</b> có cạnh lần lượt là <span class="m-inline">F₁, F₂, ..., Fₖ</span>!<br/>
          • Với <span class="m-inline">89 × 55 = F₁₁ × F₁₀</span> (<code>k = 10</code>), có chính xác <b><code>k = 10</code> hình vuông</b> (kiểm tra tổng diện tích: <span class="m-inline">1² + 1² + 2² + 3² + 5² + 8² + 13² + 21² + 34² + 55² = 1 + 1 + 4 + 9 + 25 + 64 + 169 + 441 + 1156 + 3025 = 4895 = 89 × 55</span> ✓)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đếm thiếu 1 hình vuông ở bước cuối cùng 2 × 1 (đáp nhầm 9 thay vì 10)!</div>Khi cắt một mảnh <code>2 × 1</code> bằng 1 nhát cắt ở giữa, bạn thu được <b><code>2</code> mảnh hình vuông <code>1 × 1</code></b> (bước cuối có 1 nhát cắt nhưng tạo ra 2 hình vuông!). Đối chiếu với chỉ số <span class="m-inline">55 = F₁₀</span> (gồm cả <span class="m-inline">F₁ = 1</span> và <span class="m-inline">F₂ = 1</span>!) giúp không bao giờ đếm hụt!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>10 mảnh hình vuông</b> (Các cạnh <code>55, 34, 21, 13, 8, 5, 3, 2, 1, 1</code> cm; khớp <span class="m-inline">∑<sub>i=1</sub>¹⁰ Fᵢ² = F₁₀F₁₁ = 4895</span>).`
      }
    },

    // ========================================================================
    // 316 (LỚP 8): CÂY TÌM KIẾM NHỊ PHÂN BST & OTOMAT HỮU HẠN DFA (ACSL MỸ)
    // ========================================================================
    {
      id: 316,
      grade: 8,
      code: 'Lớp 8 • Dạng 16',
      stars: 4,
      isRecent2026: true,
      contestRegion: 'cs_intl',
      contestYear: 2025,
      shortTitle: 'Cây Tìm Kiếm BST & Máy Otomat DFA (ACSL)',
      title: 'Lớp 8 – Khoa Học Máy Tính Trên Giấy (ACSL Intermediate & OUCC): Cây Tìm Kiếm Nhị Phân BST & Máy Trạng Thái Hữu Hạn DFA',
      topic: 'Cây nhị phân BST & Máy trạng thái DFA (ACSL)',
      exam: 'ACSL Intermediate (Mỹ), OUCC Oxford & ZIO Ấn Độ',
      vizId: 'g8_bstdffsm',
      vizTitle: 'Mô Phỏng Dựng Cây Tìm Kiếm Nhị Phân BST Từng Nút & Đồ Thị Otomat Hữu Hạn DFA',
      vizGuideHtml: 'Bấm qua từng bước để xem từng số trong <code>[40, 20, 60, 10, 30, 25, 35]</code> tự rẽ Trái (<code>&lt;</code>) / Phải (<code>&gt;</code>) rơi xuống vị trí lá của cây <code>BST</code> và cộng dồn độ sâu!',
      statementHtml: `
        <p><b>[Chuyên đề Data Structures — Kỳ thi Khoa học Máy tính Mỹ ACSL Intermediate Division]:</b><br/>
        Một <b>Cây Tìm Kiếm Nhị Phân (Binary Search Tree – <code>BST</code>)</b> khởi đầu rỗng được xây dựng bằng cách chèn lần lượt từ trái sang phải dãy <b>7 số nguyên phân biệt</b>: <b><code>40, 20, 60, 10, 30, 25, 35</code></b>.<br/>
        <i>Quy tắc chèn chuẩn:</i> Số đầu tiên (<code>40</code>) trở thành <b>Nút Gốc</b> (có độ sâu <code>depth = 0</code>). Mỗi số mới tiếp theo bắt đầu so sánh từ Gốc: nếu nhỏ hơn nút hiện tại thì đi xuống nhánh con bên <b>Trái</b>, nếu lớn hơn nút hiện tại thì đi xuống nhánh con bên <b>Phải</b>, cho tới khi gặp vị trí con còn trống thì gắn vào đó (độ sâu bằng số cạnh đi từ Gốc xuống nút đó).</p>
        <p><b>Câu hỏi:</b> Sau khi chèn xong cả 7 số, <b>tổng độ sâu của tất cả <code>7</code> nút</b> trên cây (còn gọi là <i>Độ dài đường đi trong – Internal Path Length</i>) bằng bao nhiêu?</p>
      `,
      answerPlaceholder: 'Nhập tổng độ sâu của tất cả 7 nút (gốc có độ sâu 0)...',
      acceptedAnswers: ['12'],
      hints: [
        'Hãy vẽ cây từng tầng bắt đầu từ Gốc <code>40</code> (độ sâu <code>0</code>): <code>20 &lt; 40</code> gắn làm con Trái của 40 (độ sâu <code>1</code>); <code>60 &gt; 40</code> gắn làm con Phải của 40 (độ sâu <code>1</code>)!',
        'Chèn tiếp <code>10</code> và <code>30</code>: cả hai đều <code>&lt; 40</code> nên rẽ sang nhánh Trái gặp nút <code>20</code>! Vì <code>10 &lt; 20</code> và <code>30 &gt; 20</code> nên <code>10</code> làm con Trái của 20 (độ sâu <code>2</code>), còn <code>30</code> làm con Phải của 20 (độ sâu <code>2</code>)!',
        'Chèn hai số cuối <code>25</code> và <code>35</code>: cả hai đều <code>&lt; 40</code> (rẽ Trái qua <code>20</code>), rồi đều <code>&gt; 20</code> (rẽ Phải qua <code>30</code>), sau đó tách làm hai con của <code>30</code> ở độ sâu mấy? Cộng độ sâu cả 7 nút lại!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Gốc <code>40</code> (sâu <code>0</code>) → tầng 1 có <code>20, 60</code> (sâu <code>1</code>) → dưới <code>20</code> có <code>10, 30</code> (sâu <code>2</code>) → dưới <code>30</code> có <code>25, 35</code> (sâu <code>3</code>)!',
      thinkingHtml: `
        <ol>
          <li><b>Vẽ cây chuẩn xác không nhầm nhánh:</b> Mỗi nút <code>u</code> vừa chèn vào sẽ chia miền giá trị cho toàn bộ các số đến sau: ví dụ mọi số nằm trong khoảng <code>(20, 40)</code> đến sau <code>20</code> và <code>30</code> đều bắt buộc đi qua <code>40 → 20 → 30</code>!</li>
          <li><b>Song ánh tuyệt đẹp với Thuật toán Sắp xếp nhanh Quicksort:</b> Tổng độ sâu của mọi nút trong cây <code>BST</code> chính bằng <b>tổng số phép so sánh</b> đã thực hiện trong suốt quá trình chèn 7 phần tử — cũng chính bằng tổng kích thước các cây con trừ 1: <span class="m-inline">∑ (|T<sub>u</sub>| − 1)</span>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai bẫy kinh điển của đề ACSL Data Structures: Gán nhầm độ sâu của Gốc bằng 1, hoặc tự ý "cân bằng lại" cây!</div>1) Trong chuẩn ACSL &amp; Khoa học Máy tính quốc tế, <b>độ sâu (depth) đếm số cạnh từ gốc</b> nên Gốc có <code>depth = 0</code>! (Nếu đề nào tính theo <i>mức/level bắt đầu từ 1</i> thì đề sẽ ghi rõ; nếu gán Gốc = 1 tổng sẽ vọt thêm +7 thành 19!).<br/>2) Cây <code>BST</code> cơ bản <b>không tự xoay cân bằng</b> — thứ tự chèn quyết định cứng hình dáng cây (cây bài này lệch về nhánh <code>20 → 30</code> cao 3 tầng, không phải cây hoàn hảo 2 tầng!).`,
      mindsetHtml: `<p><b>Vì sao thứ tự dữ liệu đầu vào lại sống còn trong Khoa học Máy tính?</b> Cùng 7 con số đó, nếu chèn theo thứ tự đã sắp xếp <code>10, 20, 25, 30, 35, 40, 60</code> thì cây suy biến thành dây thẳng có tổng độ sâu tới <code>0+1+2+3+4+5+6 = 21</code>; còn chèn cân bằng <code>30, 20, 40, 10, 25, 35, 60</code> chỉ có tổng độ sâu <code>0 + 2×1 + 4×2 = 10</code>! Đó là lý do các cấu trúc cây tự cân bằng <i>AVL / Red-Black Tree</i> ra đời!</p>`,
      finalAnswerHtml: `Đáp số: <b>12</b> (<span class="m-inline">0 + (1 + 1) + (2 + 2) + (3 + 3) = 12</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Dựng cây BST tuần tự từng khóa ★',
          title: 'Xác định đường đi từ Gốc và độ sâu của từng nút trong 7 nút',
          bodyHtml: `
            <p>Thực hiện chèn lần lượt 7 khóa vào cây <code>BST</code> và ghi nhận độ sâu (số cạnh từ gốc <code>40</code>):</p>
            <ul>
              <li>Chèn <b><code>40</code></b>: làm Nút Gốc → độ sâu <b><code>0</code></b>.</li>
              <li>Chèn <b><code>20</code></b> (<code>20 &lt; 40</code> → con Trái của 40) và <b><code>60</code></b> (<code>60 &gt; 40</code> → con Phải của 40) → hai nút ở độ sâu <b><code>1</code></b>.</li>
              <li>Chèn <b><code>10</code></b> (<code>40 →L 20 →L 10</code>) và <b><code>30</code></b> (<code>40 →L 20 →R 30</code>) → hai nút ở độ sâu <b><code>2</code></b>.</li>
              <li>Chèn <b><code>25</code></b> (<code>40 →L 20 →R 30 →L 25</code>) và <b><code>35</code></b> (<code>40 →L 20 →R 30 →R 35</code>) → hai nút ở độ sâu <b><code>3</code></b>.</li>
            </ul>
            <div class="math-block">Tổng độ sâu = 0 + (1 + 1) + (2 + 2) + (3 + 3) = 0 + 2 + 4 + 6 = <b>12</b></div>
          `
        },
        {
          tab: 'Cách 2: Đếm bằng Hai cách theo Kích thước Cây con',
          title: 'Song ánh với Quicksort: Mỗi nút tổ tiên u đóng góp +1 độ sâu cho mọi hậu duệ của nó!',
          bodyHtml: `
            <p>Độ sâu của một nút <code>v</code> bằng số lượng tổ tiên thực sự của <code>v</code>. Đổi chiều đếm từ hậu duệ sang tổ tiên: tổng độ sâu của toàn cây bằng tổng số hậu duệ thực sự của từng nút <code>u</code> (chính là số phần tử đứng sau <code>u</code> trong mảng bị rơi vào khoảng giá trị của nhánh <code>u</code>!):</p>
            <ul>
              <li>Gốc <code>40</code> là tổ tiên của tất cả <b><code>6</code></b> số đứng sau nó.</li>
              <li>Nút <code>20</code> nhận toàn bộ các số trong <code>(−∞, 40)</code> đứng sau nó là <code>{10, 30, 25, 35}</code> → <b><code>4</code></b> hậu duệ (còn <code>60</code> có <code>0</code> hậu duệ).</li>
              <li>Nút <code>30</code> nhận các số trong <code>(20, 40)</code> đứng sau nó là <code>{25, 35}</code> → <b><code>2</code></b> hậu duệ (còn <code>10, 25, 35</code> là lá có <code>0</code> hậu duệ).</li>
            </ul>
            <p>Cộng lại không cần vẽ hình: <span class="m-inline">6 + 4 + 2 = <b>12</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Chi phí Tìm kiếm Trung bình trên Bảng Băm/Cây',
          title: 'Kiểm chứng tổng số phép so sánh khi chèn từng phần tử vào cây',
          bodyHtml: `
            <p>Khi chèn một phần tử mới rơi xuống độ sâu <code>d</code>, thuật toán đã phải thực hiện đúng <code>d</code> phép so sánh với <code>d</code> nút trên đường đi từ Gốc xuống cha của nó: chèn <code>40</code> tốn <code>0</code> phép so sánh; <code>20</code> tốn <code>1</code>; <code>60</code> tốn <code>1</code>; <code>10</code> tốn <code>2</code>; <code>30</code> tốn <code>2</code>; <code>25</code> tốn <code>3</code>; <code>35</code> tốn <code>3</code>. Cộng tổng số phép so sánh của cả quá trình dựng cây: <span class="m-inline">0 + 1 + 1 + 2 + 2 + 3 + 3 = <b>12</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (ACSL Intermediate & Chuyên Tin): Khôi Phục Duyệt Hậu Tự (Postorder) Từ Duyệt Tiền Tự & Trung Tự',
        exam: 'ACSL Intermediate & Đề Thi Chuyên Tin',
        twistSummary: 'Định lý tái dựng Cây nhị phân kinh điển: Phần tử đầu của Tiền tự luôn là GỐC, dùng gốc đó bổ đôi dãy Trung tự thành Cây con Trái và Cây con Phải một cách đệ quy!',
        statementHtml: `
          <p>Một cây nhị phân gồm <code>6</code> nút mang nhãn từ <code>1</code> đến <code>6</code> có kết quả của hai phép duyệt cây như sau:</p>
          <ul>
            <li><b>Duyệt Tiền thứ tự (Preorder: <code>Gốc → Trái → Phải</code>):</b> <code>1, &nbsp; 2, &nbsp; 4, &nbsp; 5, &nbsp; 3, &nbsp; 6</code></li>
            <li><b>Duyệt Trung thứ tự (Inorder: <code>Trái → Gốc → Phải</code>):</b> <code>4, &nbsp; 2, &nbsp; 5, &nbsp; 1, &nbsp; 6, &nbsp; 3</code></li>
          </ul>
          <p><b>Câu hỏi:</b> Hãy viết liền nhau 6 chữ số (không dấu phẩy, không khoảng trắng) biểu diễn thứ tự các nút khi duyệt cây này theo <b>Hậu thứ tự (Postorder: <code>Trái → Phải → Gốc</code>)</b>!</p>
        `,
        answerPlaceholder: 'Nhập chuỗi 6 chữ số Hậu thứ tự (ví dụ 452631)...',
        acceptedAnswers: ['452631', '4, 5, 2, 6, 3, 1', '4 5 2 6 3 1'],
        thinkingHtml: `
          <ol>
            <li><b>Phối hợp vai trò của hai dãy duyệt:</b> Dãy <b>Preorder</b> luôn tiết lộ ngay <b>Nút Gốc đứng đầu tiên</b>; còn dãy <b>Inorder</b> lấy chính Nút Gốc đó làm vách ngăn tách sạch những nút thuộc <b>Nhánh Trái</b> (đứng bên trái gốc) và những nút thuộc <b>Nhánh Phải</b> (đứng bên phải gốc)!</li>
            <li><b>Trong Hậu thứ tự (Postorder):</b> Nút Gốc tổng <code>1</code> chắc chắn phải chuyển xuống <b>đứng cuối cùng</b>!</li>
          </ol>
        `,
        hints: [
          'Nhìn phần tử đầu tiên của Preorder (<code>1, 2, 4, 5, 3, 6</code>): nút <b><code>1</code></b> chính là Gốc của cả cây! Tìm vị trí số <code>1</code> trong Inorder (<code>4, 2, 5, [1], 6, 3</code>) để tách Nhánh Trái và Nhánh Phải!',
          'Nhánh Trái của <code>1</code> gồm 3 nút <code>{4, 2, 5}</code> (có Preorder con là <code>2, 4, 5</code> và Inorder con là <code>4, 2, 5</code> ⇒ Gốc con là <code>2</code>, lá Trái <code>4</code>, lá Phải <code>5</code>)! Nhánh Phải của <code>1</code> gồm 2 nút <code>{6, 3}</code> (có Preorder con là <code>3, 6</code> và Inorder con là <code>6, 3</code> ⇒ Gốc con là <code>3</code> và <code>6</code> là con Trái của <code>3</code>)!',
          'Bây giờ đọc theo đúng luật Hậu thứ tự <b>(Trái → Phải → Gốc)</b> tại từng cây con từ dưới lên gốc <code>1</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Khôi phục đệ quy cấu trúc cây nhị phân duy nhất):</b><br/>
          • Phần tử đầu tiên của Preorder là <b><code>1</code></b> ⇒ <code>1</code> là <b>Gốc toàn cây</b>. Đối chiếu vào Inorder <code>[4, 2, 5] — 1 — [6, 3]</code>:<br/>
          &nbsp;&nbsp;1) <b>Cây con Trái của 1</b> gồm 3 nút có Preorder là <code>(2, 4, 5)</code> và Inorder là <code>(4, 2, 5)</code> ⇒ Gốc nhánh trái là <b><code>2</code></b>, con Trái của 2 là <b><code>4</code></b>, con Phải của 2 là <b><code>5</code></b>.<br/>
          &nbsp;&nbsp;2) <b>Cây con Phải của 1</b> gồm 2 nút có Preorder là <code>(3, 6)</code> và Inorder là <code>(6, 3)</code> ⇒ Gốc nhánh phải là <b><code>3</code></b>; vì <code>6</code> đứng bên trái <code>3</code> trong Inorder nên <b><code>6</code> là con Trái của <code>3</code></b> (con Phải của 3 rỗng).</p>
          <p><b>Bước 2 (Xuất dãy Hậu thứ tự <code>Trái → Phải → Gốc</code>):</b><br/>
          • Hậu tự của cây con Trái (gốc 2): <code>4 → 5 → 2</code>.<br/>
          • Hậu tự của cây con Phải (gốc 3, con trái 6, con phải rỗng): <code>6 → 3</code>.<br/>
          • Đặt Gốc toàn cây <code>1</code> ở cuối cùng: ghép lại thu được chuỗi <b><code>452631</code></b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Mô Phỏng Ngăn Xếp Lịch Sử Vào/Ra Của Đệ Quy DFS — Không Cần Vẽ Hình Cây!):</b><br/>
          • Một phép duyệt sâu <code>DFS</code> đi qua mỗi nút 3 thời điểm: <i>lúc mới vào nút</i> ghi vào <b>Preorder</b>, <i>lúc quay lại từ con trái trước khi sang con phải</i> ghi vào <b>Inorder</b>, và <i>lúc rút hoàn toàn khỏi nút</i> ghi vào <b>Postorder</b>!<br/>
          • Đẩy Preorder vào Stack và đối chiếu Inorder <code>4, 2, 5, 1, 6, 3</code>: Push <code>1, 2, 4</code> → gặp <code>4</code> khớp đầu Inorder và không có con phải (vì đỉnh tiếp của Inorder là cha <code>2</code>!) nên <b>xuất Postorder <code>4</code></b>; từ <code>2</code> sang con phải Push <code>5</code> → không có con phải nên <b>xuất <code>5</code></b> rồi rút xong nhánh <code>2</code> <b>xuất <code>2</code></b>; qua Inorder <code>1</code> sang phải Push <code>3, 6</code> → rút <code>6</code> <b>xuất <code>6</code></b>, rút <code>3</code> <b>xuất <code>3</code></b>, cuối cùng rút gốc <code>1</code> <b>xuất <code>1</code></b> ⇒ Chuỗi xuất ra: <b><code>452631</code></b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Hai lưu ý quan trọng: Nút 6 là con TRÁI của 3 (dù Hậu tự vẫn là 6→3!), và tại sao Preorder + Postorder KHÔNG xác định duy nhất cây?</div>1) Trong Hậu tự <code>Trái → Phải → Gốc</code>, dù <code>6</code> là con Trái hay con Phải duy nhất của <code>3</code> thì con vẫn luôn được duyệt trước cha <code>3</code> (<code>6 → 3</code>)!<br/>2) Chính vì lý do đó, biết <code>Preorder + Inorder</code> (hoặc <code>Postorder + Inorder</code>) luôn xác định <b>duy nhất 100%</b> cây nhị phân, còn nếu chỉ biết <code>Preorder + Postorder</code> mà thiếu <code>Inorder</code> thì khi gặp nút chỉ có 1 con ta không phân biệt được đó là con Trái hay con Phải!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>452631</b> (Nhánh trái <code>4–5–2</code>, nhánh phải <code>6–3</code>, gốc cuối <code>1</code>).`
      },
      exam3: {
        title: 'Đề 3 (ACSL Finite State Automata — FSA): Máy Otomat Hữu Hạn 3 Trạng Thái Kiểm Tra Số Nhị Phân Chia Hết Cho 3',
        exam: 'ACSL Intermediate (FSA) & Lý Thuyết Otomat',
        isRecent2026: true,
        contestRegion: 'cs_intl',
        contestYear: 2025,
        twistSummary: 'Giao thoa kỳ diệu giữa Lý thuyết Máy trạng thái hữu hạn (ACSL FSA) và Đồng dư Số học: Đọc thêm 1 bit b vào đuôi chính là phép biến đổi số dư r ↦ (2r + b) mod 3!',
        statementHtml: `
          <p><b>[Chuyên đề Finite State Automata — ACSL Intermediate]:</b><br/>
          Một <b>Máy Trạng Thái Hữu Hạn Đơn Định (<code>DFA</code>)</b> gồm 3 trạng thái <code>{S₀, S₁, S₂}</code>, xuất phát tại trạng thái <b><code>S₀</code></b>. Máy đọc lần lượt từng bit <code>b ∈ {0, 1}</code> của một xâu nhị phân từ trái sang phải; nếu đang ở trạng thái <span class="m-inline">S<sub>r</sub></span> (<span class="m-inline">r ∈ {0, 1, 2}</span>) và đọc bit <code>b</code>, máy chuyển sang trạng thái mới <span class="m-inline">S<sub>(2r + b) mod 3</sub></span> (cụ thể: từ <code>S₀</code> đọc <code>0→S₀, 1→S₁</code>; từ <code>S₁</code> đọc <code>0→S₂, 1→S₀</code>; từ <code>S₂</code> đọc <code>0→S₁, 1→S₂</code>).</p>
          <p><b>Câu hỏi:</b> Khi đưa xâu nhị phân 7-bit <b><code>1101001</code></b> vào máy, sau khi đọc xong bit cuối cùng máy dừng lại ở trạng thái <span class="m-inline">Sₖ</span> với chỉ số <b><code>k</code></b> bằng bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập chỉ số trạng thái cuối k (0, 1 hoặc 2)...',
        acceptedAnswers: ['0', 's0', 'S0', 'S₀'],
        thinkingHtml: `
          <ol>
            <li><b>Cách 1 — Chạy trực tiếp 7 mũi tên trên sơ đồ Otomat:</b> Viết dãy 7 bước chuyển từ <code>S₀</code> theo từng bit của <code>1-1-0-1-0-0-1</code>.</li>
            <li><b>Cách 2 — Hiểu bản chất Toán học của bộ nhớ 3 trạng thái:</b> Khi gắn thêm bit <code>b</code> vào bên phải một số nhị phân có giá trị <code>N</code>, giá trị số mới là <span class="m-inline">2N + b</span>! Do đó chỉ số trạng thái <code>r</code> ở mọi thời điểm chính là <b>số dư của tiền tố nhị phân đã đọc khi chia cho <code>3</code></b>!</li>
          </ol>
        `,
        hints: [
          'Cách 1 (Vết chuyển trạng thái trực tiếp): Xuất phát ở <code>S₀</code> → đọc <code>1</code> sang <code>S₁</code> → đọc <code>1</code> sang <code>S<sub>(2×1+1) mod 3</sub> = S₀</code> → đọc <code>0</code> ở lại <code>S₀</code>! Hãy đi nốt 4 bit cuối <code>1, 0, 0, 1</code>!',
          'Cách 2 (Bản chất Số học kiểm chứng độc lập): Ghép thêm bit <code>b</code> vào đuôi số nhị phân <code>N</code> biến giá trị thành <code>2N + b</code>, nên trạng thái <code>S_r</code> chính là số dư của cả số nhị phân đó khi chia cho <code>3</code>!',
          'Đổi <code>1101001₂</code> sang thập phân (<code>64 + 32 + 8 + 1 = 105</code>) hoặc dùng dấu hiệu chia hết cho 3 trong hệ nhị phân (tổng đan dấu các bit do <code>2 ≡ −1 mod 3</code>) để kiểm tra chéo!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Lần vết chuyển trạng thái trực tiếp của máy <code>DFA</code> qua 7 bit <code>1101001</code>):</b> Xuất phát từ trạng thái khởi đầu <code>S₀</code>:</p>
          <div class="math-block">S₀ —(1)→ S₁ —(1)→ S₀ —(0)→ S₀ —(1)→ S₁ —(0)→ S₂ —(0)→ S₁ —(1)→ <b>S₀</b></div>
          <p>Vậy sau khi đọc hết xâu <code>1101001</code>, máy dừng chính xác tại trạng thái <span class="m-inline">S₀</span>, tức chỉ số <b><code>k = 0</code></b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Bất Biến Đồng Dư <span class="m-inline">N mod 3</span> &amp; Dấu Hiệu Đan Dấu Hệ Nhị Phân — Không Sợ Đi Nhầm Mũi Tên!):</b><br/>
          • Bằng quy nạp theo chiều dài tiền tố: nếu chuỗi bit đã đọc biểu diễn số tự nhiên <code>N</code> với <span class="m-inline">N ≡ r (mod 3)</span>, thì khi đọc thêm bit <code>b</code> vào bên phải, chuỗi mới biểu diễn số <span class="m-inline">2N + b ≡ 2r + b (mod 3)</span>! Vậy chỉ số trạng thái cuối <code>k</code> luôn bằng đúng <b>số dư của <code>1101001₂</code> khi chia cho 3</b>!<br/>
          • Tính theo thập phân: <span class="m-inline">1101001₂ = 64 + 32 + 8 + 1 = 105 = 3 × 35 ≡ 0 (mod 3)</span>!<br/>
          • Hoặc dùng dấu hiệu chia 3 cực nhanh trên nhị phân (vì <span class="m-inline">2ᵐ ≡ (−1)ᵐ (mod 3)</span>, giống dấu hiệu chia hết cho 11 ở hệ thập phân!): lấy <i>(tổng các bit ở vị trí chẵn tính từ hàng đơn vị <code>2⁰, 2², 2⁴, 2⁶</code>) trừ (tổng các bit ở vị trí lẻ <code>2¹, 2³, 2⁵</code>)</i>: <span class="m-inline">(1 + 0 + 0 + 1) − (0 + 1 + 1) = 2 − 2 = 0 ≡ 0 (mod 3)</span> ⇒ <b><code>k = 0</code></b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc nhầm bit từ phải sang trái khi chạy máy Otomat DFA!</div>Theo chuẩn ACSL, máy <code>DFA</code> luôn đọc luồng ký tự <b>từ trái sang phải</b> (từ bit trọng số lớn nhất <code>MSB</code> xuống <code>LSB</code>). Nếu đọc ngược từ phải sang trái, trạng thái cuối sẽ ra <code>1001011₂ = 75 ≡ 0 (mod 3)</code> (vô tình bằng 0 vì xâu này chia hết cho 3, nhưng với xâu <code>100₂ = 4 ≡ 1</code> đọc ngược thành <code>001₂ = 1</code> còn <code>110₂ = 6 ≡ 0</code> đọc ngược thành <code>011₂ = 3 ≡ 0</code>, riêng <code>010? 1000₂ = 8 ≡ 2</code> đọc ngược <code>0001₂ = 1</code> sẽ sai ngay!).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>k = 0</b> (Trạng thái <code>S₀</code>, vì <code>1101001₂ = 105</code> chia hết cho <code>3</code>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — ACSL FSA & ZIO): Đếm Số Xâu Nhị Phân 6-Bit Bị Máy Otomat Đưa Vào Trạng Thái Bẫy TỪ CHỐI!',
        exam: 'ACSL Intermediate (FSA) & ZIO Ấn Độ',
        twistSummary: 'Kết hợp Máy trạng thái hữu hạn có "Hố đen Trạng thái Bẫy C" với Quy hoạch động đếm trên đồ thị Otomat: Trong 64 xâu 6-bit, có 21 xâu thoát và đúng 43 xâu rơi vào bẫy!',
        statementHtml: `
          <p>Một máy kiểm duyệt tín hiệu <code>DFA</code> có 3 trạng thái <code>{A, B, C}</code> (xuất phát tại <b><code>A</code></b>; tập trạng thái hợp lệ là <code>{A, B}</code>; riêng <b><code>C</code></b> là <i>trạng thái bẫy từ chối</i>) với bảng luật chuyển khi đọc từng bit <code>0</code> hoặc <code>1</code>:</p>
          <ul>
            <li>Tại <b><code>A</code></b>: đọc <code>0 → A</code>; &nbsp; đọc <code>1 → B</code>.</li>
            <li>Tại <b><code>B</code></b>: đọc <code>0 → A</code>; &nbsp; đọc <code>1 → C</code>.</li>
            <li>Tại <b><code>C</code></b>: đọc <code>0 → C</code>; &nbsp; đọc <code>1 → C</code> (đã rơi vào <code>C</code> thì bị khóa vĩnh viễn ở <code>C</code>!).</li>
          </ul>
          <p><b>Câu hỏi:</b> Trong tất cả <span class="m-inline">2⁶ = 64</span> xâu nhị phân có độ dài <b><code>6</code> bit</b>, có <b>bao nhiêu xâu bị máy TỪ CHỐI</b> (tức kết thúc ở trạng thái bẫy <code>C</code> sau 6 bước)?</p>
        `,
        answerPlaceholder: 'Nhập số xâu 6-bit kết thúc ở trạng thái bẫy C...',
        acceptedAnswers: ['43', '43 xau', '43 xâu'],
        thinkingHtml: `
          <ol>
            <li><b>Giải mã "Ngôn ngữ chính quy" mà chiếc máy <code>DFA</code> này đang nhận diện:</b> Trạng thái <code>A</code> nghĩa là <i>"chưa phạm lỗi và bit vừa đọc không phải 1"</i>; trạng thái <code>B</code> nghĩa là <i>"chưa phạm lỗi và bit vừa đọc là 1"</i>; và chỉ khi từ <code>B</code> lại đọc tiếp thêm một bit <code>1</code> nữa thì máy mới rơi xuống hố bẫy <code>C</code>! Vậy máy rơi vào <code>C</code> khi và chỉ khi xâu <b>chứa ít nhất một cặp <code>"11"</code> liên tiếp</b>!</li>
            <li><b>Đếm trên bảng Quy hoạch động 3 cột <code>(aₙ, bₙ, cₙ)</code> hoặc đếm Phần bù Fibonacci:</b> Tổng số xâu 6-bit là <span class="m-inline">2⁶ = 64</span>, trừ đi số xâu hợp lệ không có <code>"11"</code>!</li>
          </ol>
        `,
        hints: [
          'Cách 1 (Quy hoạch động trực tiếp trên 3 trạng thái của máy DFA): Gọi <code>(aₖ, bₖ, cₖ)</code> là số xâu độ dài <code>k</code> dừng ở <code>A, B, C</code>. Tại <code>k = 0</code>: <code>(1, 0, 0)</code>; nhìn mũi tên đi vào từng trạng thái: <code>aₖ = a<sub>k−1</sub> + b<sub>k−1</sub></code>, <code>bₖ = a<sub>k−1</sub></code>, và <code>cₖ = b<sub>k−1</sub> + 2·c<sub>k−1</sub></code>!',
          'Tính bảng <code>(aₖ, bₖ, cₖ)</code> từ <code>k = 1</code> đến <code>6</code>: <code>k=1:(1,1,0) → k=2:(2,1,1) → k=3:(3,2,3) → k=4:(5,3,8) → k=5:(8,5,19) → k=6:?</code> (nhớ kiểm tra tổng mỗi dòng luôn bằng <code>2ᵏ</code>!).',
          'Cách 2 (Giải mã ý nghĩa máy DFA): Máy chỉ nhảy vào bẫy <code>C</code> khi gặp hai bit <code>1</code> đứng sát nhau (<code>"11"</code>)! Vậy số xâu KHÔNG vào <code>C</code> là dãy Fibonacci <code>2, 3, 5, 8, 13, 21</code> — lấy tổng <code>64</code> trừ đi <code>21</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Quy hoạch động theo bậc đường đi trên sơ đồ trạng thái <code>DFA</code>):</b> Gọi <span class="m-inline">(aₖ, bₖ, cₖ)</span> lần lượt là số xâu nhị phân độ dài <code>k</code> đưa máy từ <code>A</code> tới trạng thái <code>A, B, C</code>. Theo các mũi tên đi vào từng đỉnh:</p>
          <div class="math-block">aₖ = a<sub>k−1</sub> + b<sub>k−1</sub>, &nbsp;&nbsp;&nbsp; bₖ = a<sub>k−1</sub>, &nbsp;&nbsp;&nbsp; cₖ = b<sub>k−1</sub> + 2·c<sub>k−1</sub></div>
          <p><b>Bước 2 (Tính tuần tự từ <code>k = 0</code> đến <code>k = 6</code>):</b></p>
          <ul>
            <li><code>k = 0</code>: <code>(1, 0, 0)</code> (tổng = 1)</li>
            <li><code>k = 1</code>: <code>(1, 1, 0)</code> (tổng = 2)</li>
            <li><code>k = 2</code>: <code>(2, 1, 1)</code> (tổng = 4 — xâu duy nhất vào C là <code>11</code>)</li>
            <li><code>k = 3</code>: <code>(3, 2, 3)</code> (tổng = 8)</li>
            <li><code>k = 4</code>: <code>(5, 3, 8)</code> (tổng = 16)</li>
            <li><code>k = 5</code>: <code>(8, 5, 19)</code> (tổng = 32)</li>
            <li><code>k = 6</code>: <span class="m-inline">a₆ = 8 + 5 = 13</span>, <span class="m-inline">b₆ = 8</span>, <span class="m-inline">c₆ = 5 + 2 × 19 = <b>43</b></span> (kiểm tra tổng: <code>13 + 8 + 43 = 64 = 2⁶</code> ✓).</li>
          </ul>
          <p>Vậy có đúng <b>43 xâu</b> bị máy từ chối.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phiên Dịch Ngôn Ngữ Của Otomat &amp; Đếm Phần Bù Chuỗi Fibonacci):</b><br/>
          • Quan sát sơ đồ máy: <code>B</code> ghi nhớ rằng <i>bit ngay trước là <code>1</code></i>, và cạnh duy nhất dẫn vào hố bẫy <code>C</code> là đọc thêm bit <code>1</code> khi đang đứng ở <code>B</code> (tức xuất hiện cặp <b><code>"11"</code></b>!). Một khi đã vào <code>C</code>, mọi bit tiếp theo đều giữ máy ở <code>C</code>.<br/>
          • Vậy một xâu 6-bit <b>thoát khỏi <code>C</code></b> (dừng ở <code>A</code> hoặc <code>B</code>) khi và chỉ khi xâu đó <b>không chứa hai số <code>1</code> liên tiếp</b>! Số xâu <code>k</code>-bit không chứa <code>11</code> tuân theo dãy Fibonacci <span class="m-inline">Fₖ = F<sub>k−1</sub> + F<sub>k−2</sub></span> với <span class="m-inline">F₁ = 2, F₂ = 3 ⇒ F₃ = 5, F₄ = 8, F₅ = 13, F₆ = 21</span>.<br/>
          • Dùng nguyên lý Phần bù trên không gian <span class="m-inline">2⁶ = 64</span> xâu: số xâu bị từ chối là <span class="m-inline">64 − 21 = <b>43 xâu</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy đọc ngược câu hỏi (trả lời số xâu ĐƯỢC CHẤP NHẬN 21 thay vì số xâu BỊ TỪ CHỐI 43)!</div>Trong cả đề ACSL lẫn đề Chuyên Tin, người ra đề rất hay hỏi số xâu rơi vào <b>trạng thái TỪ CHỐI (REJECTED)</b> thay vì trạng thái chấp nhận! Luôn gạch chân từ khóa cuối câu hỏi và kiểm tra tổng <code>Chấp nhận + Từ chối = 21 + 43 = 64 = 2⁶</code>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>43 xâu</b> (Trong <code>64</code> xâu 6-bit có <code>21</code> xâu không chứa <code>11</code> được chấp nhận và <code>64 − 21 = 43</code> xâu chứa <code>11</code> bị từ chối).`
      }
    },

    // ========================================================================
    // 413 (LỚP 9): PHƯƠNG TRÌNH NGHIỆM NGUYÊN ĐỀ CHUYÊN LAM SƠN & PHAN BỘI CHÂU
    // ========================================================================
    {
      id: 413,
      grade: 9,
      code: 'Lớp 9 • Dạng 13',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'vn',
      contestYear: 2025,
      shortTitle: 'Nghiệm Nguyên Chuyên Lam Sơn & Phan Bội Châu',
      title: 'Lớp 9 – Tinh Hoa Số Học Tuyển Sinh Chuyên Tỉnh Trọng Điểm (Lam Sơn, Phan Bội Châu, Lê Hồng Phong 2024–2025): Chặn Δ & Nhân Tử Đồng Bậc',
      topic: 'Phương trình nghiệm nguyên Chuyên (Δ & Kẹp bậc 3)',
      exam: 'Chuyên Lam Sơn (Thanh Hóa) & Chuyên Phan Bội Châu (Nghệ An) 2024–2025',
      vizId: 'g9_vnchuyendioph',
      vizTitle: 'Đường Elip Nghiêng 5(x² + xy + y²) = 7(x + 2y) (Đề Chuyên Lam Sơn 2024–2025) — Khóa Khung Biệt Thức Δ ≥ 0!',
      vizGuideHtml: 'Quan sát đường elip thực bao đóng hữu hạn các điểm lưới nguyên: chỉ có đúng 3 điểm lưới trên cả mặt phẳng <code>(0,0), (−1,3), (1,2)</code> nằm đúng trên đường cong, và duy nhất <b>(1, 2)</b> ở góc phần tư nguyên dương!',
      statementHtml: `
        <p><b>[Đề thi chính thức vào Lớp 10 Chuyên Toán THPT Chuyên Lam Sơn – Thanh Hóa năm học 2024 – 2025]:</b><br/>
        Tìm tất cả các cặp <b>số nguyên dương</b> <code>(x, y)</code> thỏa mãn phương trình:</p>
        <div class="math-block">5(x² + xy + y²) = 7(x + 2y)</div>
        <p><b>Câu hỏi:</b> Tính tổng <b><code>x + y</code></b> của cặp nghiệm nguyên dương tìm được!</p>
      `,
      answerPlaceholder: 'Nhập giá trị x + y của nghiệm nguyên dương...',
      acceptedAnswers: ['3'],
      hints: [
        'Bậc hai dạng <span class="m-inline">x² + xy + y²</span> luôn là một hình elip khép kín (không vươn ra vô tận như hypebol!), nên các nghiệm nguyên bị chặn chặt trong một miền rất nhỏ! Hãy viết lại phương trình thành <b>tam thức bậc hai theo ẩn <code>x</code></b> (coi <code>y</code> là tham số): <span class="m-inline">5x² + (5y − 7)x + (5y² − 14y) = 0</span>!',
        'Để tồn tại số thực <code>x</code> (chưa cần nguyên!), biệt thức <span class="m-inline">Δₓ = (5y − 7)² − 4·5·(5y² − 14y)</span> bắt buộc phải <code>≥ 0</code>! Hãy thu gọn <span class="m-inline">Δₓ</span> — hệ số của <span class="m-inline">y²</span> là <code>25 − 100 = −75 &lt; 0</code> sẽ chặn ngay <code>y</code> nguyên dương chỉ còn vài giá trị nhỏ!',
        'Ta có <span class="m-inline">Δₓ = −75y² + 210y + 49 ≥ 0</span>: với <code>y ≥ 4</code> thì <span class="m-inline">Δₓ ≤ −1200 + 840 + 49 = −311 &lt; 0</span>! Vậy chỉ cần thử <code>y ∈ {1, 2, 3}</code> xem giá trị nào làm <span class="m-inline">Δₓ</span> là số chính phương và cho <code>x</code> nguyên dương!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Đưa về bậc hai theo <code>x</code>: <code>5x² + (5y − 7)x + (5y² − 14y) = 0</code> có <span class="m-inline">Δₓ = −75y² + 210y + 49 ≥ 0</span> ép <code>y ∈ {1, 2, 3}</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Nhận diện "Dạng toàn phương xác định dương" <span class="m-inline">x² + xy + y²</span>:</b> Khác với <span class="m-inline">x² − y²</span> có thể phân tích nhân tử và vươn ra vô hạn, biểu thức <span class="m-inline">x² + xy + y² = (x + y/2)² + 3y²/4</span> lớn lên theo bình phương ở mọi hướng, nên bậc hai ở vế trái sẽ <b>đè bẹp</b> bậc nhất <span class="m-inline">7(x + 2y)</span> ở vế phải ngay khi <code>x</code> hoặc <code>y</code> vượt quá 3!</li>
          <li><b>Công cụ chuẩn hóa không cần mò mẫm:</b> Đưa về phương trình bậc hai một ẩn rồi ép <span class="m-inline">Δ ≥ 0</span> VÀ <span class="m-inline">Δ</span> phải là <b>số chính phương</b>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy lớn tại y = 3: Δₓ = 4 = 2² chính phương thật, nhưng cho x = −1 (âm) và x = −3/5 (không nguyên)!</div>Nhiều thí sinh thấy tại <code>y = 3</code> có <span class="m-inline">Δₓ = 4 = 2²</span> quá đẹp liền vội kết luận có 2 nghiệm mà quên thay lại công thức nghiệm <span class="m-inline">x = (−(5y − 7) ± √Δ) / 10</span>! Với <code>y = 3</code> thì <span class="m-inline">x = (−8 ± 2)/10 ∈ {−1, −3/5}</span> đều bị loại vì đề yêu cầu <b>số nguyên dương</b>!`,
      mindsetHtml: `<p><b>Đặc trưng Số học Trường Chuyên Lam Sơn &amp; Phan Bội Châu:</b> Các hội đồng ra đề Bắc Trung Bộ đặc biệt yêu thích những phương trình Diophantine không đối xứng bề ngoài nhưng ẩn chứa cấu trúc <i>dạng toàn phương dương</i> hoặc <i>nhân tử đồng bậc</i> cực kỳ sắc sảo, kiểm tra đồng thời kỹ năng biến đổi đại số và kỷ luật thử điều kiện biên!</p>`,
      finalAnswerHtml: `Đáp số: <b>x + y = 3</b> (Nghiệm nguyên dương duy nhất là <code>(x, y) = (1, 2)</code>: <code>5(1 + 2 + 4) = 35 = 7(1 + 4)</code> ✓).`,
      solutions: [
        {
          tab: 'Cách 1: Điều kiện Biệt thức Δₓ ≥ 0 & Chính phương ★',
          title: 'Xem y là tham số trong phương trình bậc hai ẩn x để chặn y ∈ {1, 2, 3}',
          bodyHtml: `
            <p><b>Bước 1 (Viết phương trình bậc hai theo <code>x</code> và tính biệt thức <span class="m-inline">Δₓ</span>):</b> Khai triển và sắp xếp theo lũy thừa giảm dần của <code>x</code>:</p>
            <div class="math-block">5x² + (5y − 7)x + (5y² − 14y) = 0</div>
            <p>Để phương trình có nghiệm thực <code>x</code>, điều kiện cần là biệt thức <span class="m-inline">Δₓ ≥ 0</span>:</p>
            <div class="math-block">Δₓ = (5y − 7)² − 20(5y² − 14y) = 25y² − 70y + 49 − 100y² + 280y = −75y² + 210y + 49 ≥ 0</div>
            <p><b>Bước 2 (Chặn miền nguyên dương của <code>y</code>):</b> Với mọi <span class="m-inline">y ≥ 4</span>, ta có <span class="m-inline">−75y² + 210y + 49 = −15y(5y − 14) + 49 ≤ −15(4)(6) + 49 = −311 &lt; 0</span> (vô nghiệm!). Kết hợp <span class="m-inline">y ∈ ℤ⁺</span> suy ra chỉ có thể <span class="m-inline">y ∈ {1, 2, 3}</span>. Hơn nữa muốn <code>x</code> hữu tỉ thì <span class="m-inline">Δₓ</span> phải là số chính phương:</p>
            <ul>
              <li><code>y = 1</code>: <span class="m-inline">Δₓ = −75 + 210 + 49 = 184</span> (không chính phương → loại).</li>
              <li><code>y = 2</code>: <span class="m-inline">Δₓ = −300 + 420 + 49 = 169 = 13²</span> ⇒ <span class="m-inline">x = ${frac('−(10 − 7) ± 13','10')} = ${frac('−3 ± 13','10')}</span>, cho nghiệm nguyên dương duy nhất <b><code>x = 1</code></b> (nghiệm kia <code>−8/5</code> loại).</li>
              <li><code>y = 3</code>: <span class="m-inline">Δₓ = −675 + 630 + 49 = 4 = 2²</span> ⇒ <span class="m-inline">x = ${frac('−(15 − 7) ± 2','10')} = ${frac('−8 ± 2','10')} ∈ {−1, −${frac('3','5')}}</span> (không nguyên dương → loại!).</li>
            </ul>
            <p><b>Bước 3 (Thử lại):</b> Với <code>(x, y) = (1, 2)</code> có <span class="m-inline">5(1 + 2 + 4) = 35 = 7(1 + 4)</span> ✓. Vậy nghiệm nguyên dương duy nhất là <code>(1, 2)</code>, tổng <span class="m-inline">x + y = 1 + 2 = <b>3</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Nhân 20 Ghép Tổng Hai Bình Phương = 196',
          title: 'Biến đổi tương đương thành (10x + 5y − 7)² + 3(5y − 7)² = 196 không cần công thức nghiệm',
          bodyHtml: `
            <p>Nhân cả hai vế của phương trình với <code>20</code> để hoàn thành bình phương hai tầng:</p>
            <div class="math-block">100x² + 20(5y − 7)x + 100y² − 280y = 0 &nbsp;⇔&nbsp; [10x + (5y − 7)]² − (5y − 7)² + 100y² − 280y = 0</div>
            <p>Thu gọn phần còn lại theo <code>5y − 7</code>: chú ý <span class="m-inline">100y² − 280y = 4(25y² − 70y) = 4[(5y − 7)² − 49] = 4(5y − 7)² − 196</span>! Thay vào đẳng thức trên ta thu được dạng chuẩn tuyệt đẹp:</p>
            <div class="math-block">(10x + 5y − 7)² + 3(5y − 7)² = 196</div>
            <p>Vì <span class="m-inline">3(5y − 7)² ≤ 196 ⇒ (5y − 7)² ≤ 65 ⇒ |5y − 7| ≤ 8</span>. Với <span class="m-inline">y ∈ ℤ⁺</span> thì <span class="m-inline">5y − 7 ∈ {−2, 3, 8}</span>:<br/>
            • <code>y = 1</code> (<span class="m-inline">5y−7 = −2</span>): <span class="m-inline">196 − 12 = 184</span> (không chính phương).<br/>
            • <code>y = 2</code> (<span class="m-inline">5y−7 = 3</span>): <span class="m-inline">196 − 27 = 169 = 13² ⇒ 10x + 3 = ±13 ⇒ x = 1</span> (nhận <code>(1, 2)</code>!).<br/>
            • <code>y = 3</code> (<span class="m-inline">5y−7 = 8</span>): <span class="m-inline">196 − 192 = 4 = 2² ⇒ 10x + 8 = ±2</span> (không có <code>x ∈ ℤ⁺</code>).<br/>
            Chốt <span class="m-inline">x + y = 1 + 2 = <b>3</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Bất đẳng thức Đánh giá 2xy ≤ x² + y²',
          title: 'Dùng Cauchy đánh giá trực tiếp trên miền x, y ≥ 1 để co hẹp tổng x + y',
          bodyHtml: `
            <p>Với <span class="m-inline">x, y ≥ 1</span>, ta có <span class="m-inline">x² + xy + y² = ${frac('3','4')}(x + y)² + ${frac('1','4')}(x − y)²</span> và <span class="m-inline">7(x + 2y) ≤ 14(x + y)</span>. Nếu viết theo <code>x</code>: <span class="m-inline">Δᵧ = (5x − 14)² − 20(5x² − 7x) = −75x² + 196 ≥ 0 ⇒ x² ≤ ${frac('196','75')} &lt; 3</span>!!</p>
            <p><b>Nhìn xem việc đổi vai trò tính <span class="m-inline">Δᵧ</span> lợi hại tới mức nào:</b> Các hạng tử bậc nhất của <code>x</code> là <span class="m-inline">−140x + 140x = 0</span> tự triệt tiêu sạch sẽ, cho thẳng <span class="m-inline">75x² ≤ 196 ⇒ x = 1</span> chỉ trong 1 dòng duy nhất (vì <span class="m-inline">x ∈ ℤ⁺</span> và <span class="m-inline">75 × 2² = 300 &gt; 196</span>)! Thay <code>x = 1</code> vào phương trình gốc: <span class="m-inline">5(1 + y + y²) = 7(1 + 2y) ⇔ 5y² − 9y − 2 = 0 ⇔ (y − 2)(5y + 1) = 0 ⇒ y = 2</span> ⇒ <span class="m-inline">x + y = <b>3</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (Mở Rộng Định Lượng Ý b Chuyên Lam Sơn 2024–2025): Tìm Ước Dương d Của 3n² Để n² + d Là Số Chính Phương (n = 12)',
        exam: 'Đề Chuyên Toán Lam Sơn – Thanh Hóa 2024–2025 (Ý b Mở Rộng)',
        twistSummary: 'Trong đề gốc Lam Sơn 2024–2025, với d | 2n² thì n² + d KHÔNG BAO GIỜ chính phương (vì k² < k² + 2k < (k+1)²); nâng lên d | 3n² sẽ lọt qua khe kẹp đúng 1 nghiệm duy nhất!',
        statementHtml: `
          <p><b>[Phát triển trực tiếp từ Câu Số học Ý b — Đề Chuyên Lam Sơn Thanh Hóa 2024–2025]:</b><br/>
          Trong đề thi Chuyên Lam Sơn 2024–2025, học sinh đã chứng minh được rằng nếu <code>d</code> là ước dương của <span class="m-inline">2n²</span> thì <span class="m-inline">n² + d</span> không bao giờ là số chính phương. Bây giờ xét <span class="m-inline">n = 12</span> và <code>d</code> là một <b>ước nguyên dương của <span class="m-inline">3n² = 432</span></b> sao cho tổng <span class="m-inline">n² + d = 144 + d</span> <b>LÀ</b> một số chính phương.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị nguyên dương duy nhất của ước số <b><code>d</code></b> thỏa mãn điều kiện trên!</p>
        `,
        answerPlaceholder: 'Nhập giá trị duy nhất của ước số d...',
        acceptedAnswers: ['432'],
        thinkingHtml: `
          <ol>
            <li><b>Kỹ thuật Nhân thương số <span class="m-inline">k²</span> biến phân số thành bình phương nguyên (Chuẩn Lam Sơn):</b> Vì <code>d</code> là ước dương của <span class="m-inline">3n²</span>, đặt <span class="m-inline">3n² = k · d</span> (<span class="m-inline">k ∈ ℤ⁺</span>) và <span class="m-inline">n² + d = m²</span> (<span class="m-inline">m ∈ ℤ⁺</span>). Thay <span class="m-inline">d = 3n² / k</span> vào rồi nhân hai vế với <span class="m-inline">k²</span>: <span class="m-inline">n²(k² + 3k) = (km)²</span>!</li>
            <li><b>Đưa về bài toán một biến <code>k</code> không phụ thuộc vào <code>n</code>:</b> Chia hai vế cho <span class="m-inline">n² &gt; 0</span> thấy <span class="m-inline">k² + 3k</span> phải là một số chính phương <span class="m-inline">t²</span>! Nhân 4 hoàn thành bình phương <span class="m-inline">(2k + 3)² − (2t)² = 9</span> giải ra duy nhất <code>k = 1</code>!</li>
          </ol>
        `,
        hints: [
          'Đừng liệt kê cả 20 ước số của <code>432</code> để cộng thử với <code>144</code>! Hãy đặt thương số nguyên dương <code>k = 3n² / d</code> (tức <code>3n² = k·d</code>, với <code>k ≥ 1</code>) và giả sử <code>n² + d = m²</code>!',
          'Nhân cả hai vế của <code>n² + d = m²</code> với <code>k²</code> (và thay <code>k·d = 3n²</code>): ta được <code>k²n² + k(kd) = k²m² ⇔ n²(k² + 3k) = (km)²</code>! Vì <code>(km)²</code> và <code>n²</code> đều là số chính phương khác 0 nên thương của chúng là <b><code>k² + 3k</code> cũng bắt buộc phải là số chính phương <code>t²</code></b>!',
          'Giải <code>k² + 3k = t²</code> với <code>k, t ∈ ℤ⁺</code>: nhân 4 hai vế được <code>4k² + 12k = 4t² ⇔ (2k + 3)² − (2t)² = 9 ⇔ (2k + 3 − 2t)(2k + 3 + 2t) = 9</code> (hoặc kẹp thẳng: với <code>k ≥ 2</code> thì <code>(k+1)² &lt; k² + 3k &lt; (k+2)²</code>!) ⇒ Tìm duy nhất <code>k</code> rồi suy ra <code>d = 432 / k</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Đổi về thương số nguyên dương <code>k = 3n² / d</code> cho mọi <code>n ∈ ℤ⁺</code>):</b> Vì <code>d</code> là ước dương của <span class="m-inline">3n²</span> nên tồn tại số nguyên dương <span class="m-inline">k ≥ 1</span> sao cho <span class="m-inline">3n² = k · d</span>. Giả sử <span class="m-inline">n² + d = m²</span> (<span class="m-inline">m ∈ ℤ⁺</span>). Nhân cả hai vế với <span class="m-inline">k²</span> và thế <span class="m-inline">kd = 3n²</span>:</p>
          <div class="math-block">k²n² + k(kd) = (km)² &nbsp;⇔&nbsp; k²n² + 3kn² = (km)² &nbsp;⇔&nbsp; n²(k² + 3k) = (km)²</div>
          <p>Vì <span class="m-inline">n ≥ 1</span> nên <span class="m-inline">km</span> chia hết cho <code>n</code>: đặt <span class="m-inline">t = ${frac('km','n')} ∈ ℤ⁺</span>, suy ra <span class="m-inline">k² + 3k = t²</span>.</p>
          <p><b>Bước 2 (Kẹp giữa hai bình phương liên tiếp hoặc phân tích nhân tử tìm <code>k</code>):</b><br/>
          • Với mọi <span class="m-inline">k ≥ 2</span>, ta có: <span class="m-inline">(k + 1)² = k² + 2k + 1 &lt; k² + 3k &lt; k² + 4k + 4 = (k + 2)²</span>! Vì <span class="m-inline">k² + 3k</span> bị kẹp nghiêm ngặt giữa hai số chính phương liên tiếp <span class="m-inline">(k + 1)²</span> và <span class="m-inline">(k + 2)²</span> nên không thể là số chính phương khi <span class="m-inline">k ≥ 2</span>!<br/>
          • Vậy chỉ có thể <b><code>k = 1</code></b> (kiểm tra: <span class="m-inline">1² + 3(1) = 4 = 2²</span> ✓!).<br/>
          <i>(So sánh với đề gốc Lam Sơn <code>d | 2n²</code>: khi đó <span class="m-inline">k² + 2k</span> bị kẹp <span class="m-inline">k² &lt; k² + 2k &lt; (k + 1)²</span> đúng với MỌI <code>k ≥ 1</code> nên vô nghiệm hoàn toàn!).</i></p>
          <p><b>Bước 3 (Thay <code>k = 1</code> với <code>n = 12</code>):</b> <span class="m-inline">d = ${frac('3n²','1')} = 3 × 12² = <b>432</b></span> (thử lại: <span class="m-inline">144 + 432 = 576 = 24²</span> ✓).</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Nhân 4 Đưa Về Hiệu Hai Bình Phương <code>(2k + 3)² − (2t)² = 9</code>):</b><br/>
          • Từ <span class="m-inline">k² + 3k = t²</span> (<span class="m-inline">k, t ∈ ℤ⁺</span>), nhân 4 vào hai vế rồi cộng 9:<br/>
          <span class="m-inline">4k² + 12k + 9 = 4t² + 9 ⇔ (2k + 3 − 2t)(2k + 3 + 2t) = 9</span>.<br/>
          • Vì <span class="m-inline">k, t ≥ 1</span> nên <span class="m-inline">2k + 3 + 2t ≥ 7</span> và hai ước dương của 9 thỏa <span class="m-inline">0 &lt; 2k + 3 − 2t &lt; 2k + 3 + 2t</span> ⇒ Chỉ có trường hợp duy nhất <span class="m-inline">2k + 3 − 2t = 1</span> và <span class="m-inline">2k + 3 + 2t = 9</span>.<br/>
          • Cộng hai phương trình được <span class="m-inline">2(2k + 3) = 10 ⇒ 2k + 3 = 5 ⇒ k = 1</span> ⇒ <span class="m-inline">d = 3n² = 3 × 144 = <b>432</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Sai lầm hay gặp trong phòng thi Chuyên: Từ n²(k² + 3k) = (km)² quên giải thích vì sao k² + 3k là số chính phương nguyên!</div>Để lập luận đạt điểm tối đa tự luận Lớp 9: từ <span class="m-inline">k² + 3k = (km / n)²</span>, vì vế trái <span class="m-inline">k² + 3k</span> là <b>số nguyên</b> nên số hữu tỉ <span class="m-inline">km / n</span> có bình phương là số nguyên ⇒ bản thân <span class="m-inline">t = km / n</span> bắt buộc phải là số nguyên (nếu phân số tối giản có mẫu <code>q &gt; 1</code> thì bình phương của nó có mẫu <code>q² &gt; 1</code> không thể nguyên)!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>d = 432</b> (Chỉ duy nhất thương số <code>k = 1 ⇒ d = 3n² = 432</code> cho <code>144 + 432 = 576 = 24²</code>).`
      },
      exam3: {
        title: 'Đề 3 (Đề Chính Thức Vào 10 Chuyên Phan Bội Châu – Nghệ An 2024–2025): Phương Trình Bậc Ba x³ = 4y³ + x²y + y + 1',
        exam: 'Đề Chuyên Toán Phan Bội Châu – Nghệ An 2024–2025',
        isRecent2026: true,
        contestRegion: 'vn',
        contestYear: 2025,
        twistSummary: 'Phân tích cụm đồng bậc bậc ba x³ − x²y − 4y³ = (x − 2y)(x² + xy + 2y²) = y + 1: Nhân tử bậc hai xác định dương ≥ 7y²/4 đè bẹp vế phải bậc nhất y + 1!',
        statementHtml: `
          <p><b>[Đề thi chính thức vào Lớp 10 Chuyên Toán THPT Chuyên Phan Bội Châu – Nghệ An 2024 – 2025]:</b><br/>
          Tìm tất cả các cặp <b>số nguyên</b> <code>(x, y)</code> (bao gồm cả số nguyên âm, số 0 và số nguyên dương) thỏa mãn phương trình:</p>
          <div class="math-block">x³ = 4y³ + x²y + y + 1</div>
          <p><b>Câu hỏi:</b> Phương trình trên có tất cả <b>bao nhiêu cặp nghiệm nguyên <code>(x, y)</code></b>?</p>
        `,
        answerPlaceholder: 'Nhập số lượng cặp nghiệm nguyên (x, y)...',
        acceptedAnswers: ['2', '2 cap', '2 cặp', '2 nghiem', '2 nghiệm'],
        thinkingHtml: `
          <ol>
            <li><b>Động cơ gom các hạng tử Đồng bậc Bậc 3 sang một vế:</b> Chuyển hết các hạng tử bậc 3 sang vế trái được <span class="m-inline">x³ − x²y − 4y³ = y + 1</span>! Để xem đa thức đồng bậc <span class="m-inline">P(t) = t³ − t² − 4</span> (với <span class="m-inline">t = x/y</span>) có nhân tử đẹp không, thử nghiệm nguyên ước của 4 là <span class="m-inline">t = 2</span>: <span class="m-inline">2³ − 2² − 4 = 8 − 4 − 4 = 0</span>!</li>
            <li><b>Sức mạnh hủy diệt của nhân tử bậc hai xác định dương:</b> Tách ra <span class="m-inline">(x − 2y)(x² + xy + 2y²) = y + 1</span>. Khi <span class="m-inline">y ≠ −1</span> thì <span class="m-inline">|x − 2y| ≥ 1</span>, trong khi <span class="m-inline">x² + xy + 2y² = (x + y/2)² + 7y²/4 ≥ 7y²/4</span> lớn hơn hẳn <span class="m-inline">|y + 1|</span> ngay khi <span class="m-inline">|y| ≥ 2</span>!</li>
          </ol>
        `,
        hints: [
          'Chuyển hai hạng tử bậc ba sang vế trái: <span class="m-inline">x³ − x²y − 4y³ = y + 1</span>. Hãy phân tích vế trái thành nhân tử (nhận thấy khi thay <code>x = 2y</code> thì <code>8y³ − 4y³ − 4y³ = 0</code> nên vế trái chắc chắn chia hết cho <code>(x − 2y)</code>)!',
          'Ta được <span class="m-inline">(x − 2y)(x² + xy + 2y²) = y + 1</span>! Xét riêng trường hợp vế phải bằng <code>0</code> (tức <code>y = −1</code>) trước để tìm được 1 nghiệm!',
          'Khi <code>y ≠ −1</code> thì <code>y + 1 ≠ 0</code> nên số nguyên <code>x − 2y ≠ 0 ⇒ |x − 2y| ≥ 1</code>! Suy ra <span class="m-inline">|y + 1| ≥ x² + xy + 2y² = (x + y/2)² + 7y²/4 ≥ 7y²/4</span>, hay <span class="m-inline">7y² ≤ 4|y + 1|</span> — chỉ có <code>y ∈ {0, 1}</code> thỏa mãn bất đẳng thức này!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Phân tích nhân tử phần đồng bậc bậc ba):</b> Chuyển vế và tách nhân tử <span class="m-inline">(x − 2y)</span>:</p>
          <div class="math-block">x³ − x²y − 4y³ = y + 1 &nbsp;⇔&nbsp; (x − 2y)(x² + xy + 2y²) = y + 1 &nbsp;&nbsp; (*)</div>
          <p><b>Bước 2 (Xét trường hợp <span class="m-inline">y + 1 = 0 ⇔ y = −1</span>):</b> Thay <code>y = −1</code> vào <code>(*)</code> được <span class="m-inline">(x + 2)(x² − x + 2) = 0</span>. Vì <span class="m-inline">x² − x + 2 = (x − ½)² + ${frac('7','4')} &gt; 0</span> với mọi <code>x</code> nên chỉ có <b><code>x = −2</code></b> ⇒ Thu được nghiệm nguyên thứ nhất <b><code>(−2, −1)</code></b>.</p>
          <p><b>Bước 3 (Đánh giá chặn <code>y</code> khi <span class="m-inline">y ≠ −1</span>):</b> Khi <span class="m-inline">y ≠ −1</span> thì <span class="m-inline">y + 1 ≠ 0</span>, kéo theo thừa số nguyên <span class="m-inline">x − 2y ≠ 0 ⇒ |x − 2y| ≥ 1</span>. Mặt khác <span class="m-inline">x² + xy + 2y² = (x + ${frac('y','2')})² + ${frac('7','4')}y² ≥ ${frac('7','4')}y²</span>. Lấy giá trị tuyệt đối hai vế của <code>(*)</code>:</p>
          <div class="math-block">|y + 1| = |x − 2y| · (x² + xy + 2y²) ≥ 1 · ${frac('7','4')}y² &nbsp;⇔&nbsp; 7y² ≤ 4|y + 1|</div>
          <ul>
            <li>Nếu <span class="m-inline">y ≥ 2</span>: <span class="m-inline">7y² − 4y − 4 = y(7y − 4) − 4 ≥ 2(10) − 4 = 16 &gt; 0</span> (vô nghiệm).</li>
            <li>Nếu <span class="m-inline">y ≤ −2</span>: <span class="m-inline">|y + 1| = −y − 1</span>, mà <span class="m-inline">7y² + 4y + 4 = 6y² + (y + 2)² ≥ 24 &gt; 0</span> (vô nghiệm).</li>
          </ul>
          <p>Do đó chỉ còn hai giá trị nguyên <span class="m-inline">y ∈ {0, 1}</span>:<br/>
          • Với <b><code>y = 0</code></b>: <code>(*)</code> trở thành <span class="m-inline">x³ = 1 ⇔ x = 1</span> ⇒ Thu được nghiệm nguyên thứ hai <b><code>(1, 0)</code></b>.<br/>
          • Với <b><code>y = 1</code></b>: <code>(*)</code> trở thành <span class="m-inline">(x − 2)(x² + x + 2) = 2</span>. Vì <span class="m-inline">x² + x + 2 = (x + ½)² + ${frac('7','4')} ≥ 2</span> (với <span class="m-inline">x ∈ ℤ</span>) và <span class="m-inline">2 &gt; 0</span> nên chỉ có thể <span class="m-inline">x − 2 = 1, x² + x + 2 = 2</span> (mâu thuẫn vì <code>x = 3 ⇒ 9 + 3 + 2 = 14 ≠ 2</code>!).<br/>
          <i>(Thử lại: <code>(1, 0) → 1 = 0 + 0 + 0 + 1</code> ✓; <code>(−2, −1) → −8 = −4 − 4 − 1 + 1</code> ✓).</i> Vậy phương trình có đúng <b>2 cặp nghiệm nguyên</b>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đặt Độ Lệch Tuyến Tính <code>d = x − 2y ∈ ℤ</code> Rồi Xét Biệt Thức Bậc Hai Theo <code>y</code>):</b><br/>
          • Đặt <span class="m-inline">x = 2y + d</span> (<span class="m-inline">d ∈ ℤ</span>), phương trình <span class="m-inline">(x − 2y)(x² + xy + 2y²) = y + 1</span> trở thành:<br/>
          <span class="m-inline">d · [(2y + d)² + y(2y + d) + 2y²] = y + 1 ⇔ 8d·y² + (5d² − 1)y + (d³ − 1) = 0</span>.<br/>
          • Nếu <code>d = 0</code>: <span class="m-inline">−y − 1 = 0 ⇒ y = −1 ⇒ x = −2</span> (nghiệm <code>(−2, −1)</code>).<br/>
          • Nếu <code>d = 1</code>: <span class="m-inline">8y² + 4y = 0 ⇔ 4y(2y + 1) = 0</span>, với <span class="m-inline">y ∈ ℤ</span> cho <code>y = 0 ⇒ x = 1</code> (nghiệm <code>(1, 0)</code>).<br/>
          • Nếu <span class="m-inline">d ≥ 2</span> hoặc <span class="m-inline">d ≤ −1</span>: tính biệt thức theo <code>y</code> là <span class="m-inline">Δᵧ = (5d² − 1)² − 32d(d³ − 1) = −7d⁴ − 10d² + 32d + 1</span>:<br/>
          &nbsp;&nbsp;– Với <span class="m-inline">d ≤ −1</span>: <span class="m-inline">32d ≤ −32</span> nên <span class="m-inline">Δᵧ ≤ −7 − 10 − 32 + 1 = −48 &lt; 0</span>!<br/>
          &nbsp;&nbsp;– Với <span class="m-inline">d = 2</span>: <span class="m-inline">Δᵧ = −112 − 40 + 64 + 1 = −87 &lt; 0</span>; và với <span class="m-inline">d ≥ 3</span> thì <span class="m-inline">7d⁴ ≥ 189d &gt; 32d + 1 ⇒ Δᵧ &lt; 0</span>!<br/>
          Khóa chặt toàn mặt phẳng chỉ có đúng <b>2 cặp nghiệm nguyên</b>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên xét trường hợp y + 1 = 0 trước khi dùng |x − 2y| ≥ 1 (làm sót mất nghiệm âm (−2, −1))!</div>Bất đẳng thức <span class="m-inline">|x − 2y| ≥ 1</span> chỉ đúng khi tích <b>khác <code>0</code></b>! Nếu không tách riêng trường hợp <span class="m-inline">y + 1 = 0 ⇔ y = −1</span> lên đầu tiên, bạn sẽ bỏ sót nghiệm <code>(−2, −1)</code> và trả lời thiếu chỉ còn 1 nghiệm!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>2 cặp nghiệm nguyên</b> — gồm <code>(1, 0)</code> và <code>(−2, −1)</code>.`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Chuyên Lê Hồng Phong & Trần Phú): Nguyên Lý Kẹp Giữa Hai Lập Phương x³ + 2x² + 3x + 2 = y³ Trên Toàn Tập ℤ',
        exam: 'Đề Chuyên Lê Hồng Phong & Chuyên Trần Phú',
        twistSummary: 'Khác với bình phương, hàm lập phương t³ đơn điệu tăng trên TOÀN TRỤC SỐ THỰC (cả âm lẫn dương!) nên phép kẹp x³ < y³ < (x + 1)³ khóa sạch cả hai đầu x ≥ 2 và x ≤ −2!',
        statementHtml: `
          <p>Tìm tất cả các cặp <b>số nguyên</b> <code>(x, y) ∈ ℤ²</code> (kể cả số nguyên âm và số 0) thỏa mãn phương trình:</p>
          <div class="math-block">x³ + 2x² + 3x + 2 = y³</div>
          <p><b>Câu hỏi:</b> Tính <b>tổng tất cả các giá trị của <code>y</code></b> trong các cặp nghiệm nguyên <code>(x, y)</code> tìm được!</p>
        `,
        answerPlaceholder: 'Nhập tổng các giá trị của y trong các nghiệm nguyên...',
        acceptedAnswers: ['2'],
        thinkingHtml: `
          <ol>
            <li><b>Vì sao Kẹp Lập Phương còn mạnh hơn cả Kẹp Bình Phương trên tập <code>ℤ</code>?</b> Hàm <span class="m-inline">f(t) = t³</span> đồng biến nghiêm ngặt trên toàn bộ <span class="m-inline">ℝ</span> (kể cả miền số âm!), nên nếu <span class="m-inline">x³ &lt; y³ &lt; (x + 1)³</span> với <code>x, y ∈ ℤ</code> thì suy ra ngay <span class="m-inline">x &lt; y &lt; x + 1</span> (vô nghiệm nguyên mà không cần xét dấu của <code>x</code>!).</li>
            <li><b>Kiểm tra dấu của hai hiệu với <span class="m-inline">x³</span> và <span class="m-inline">(x + 1)³</span>:</b><br/>
            • <span class="m-inline">y³ − x³ = 2x² + 3x + 2 = 2(x + 3/4)² + 7/8 &gt; 0</span> với <b>mọi số thực <code>x</code></b>!<br/>
            • <span class="m-inline">(x + 1)³ − y³ = (x³ + 3x² + 3x + 1) − (x³ + 2x² + 3x + 2) = x² − 1 &gt; 0</span> với mọi <span class="m-inline">|x| ≥ 2</span>!</li>
          </ol>
        `,
        hints: [
          'So sánh <span class="m-inline">y³ = x³ + 2x² + 3x + 2</span> với lập phương <span class="m-inline">x³</span>: hiệu <span class="m-inline">2x² + 3x + 2 = 2(x + 3/4)² + 7/8</span> luôn DƯƠNG với mọi số thực <code>x</code> (kể cả <code>x</code> âm!) ⇒ Luôn có <span class="m-inline">y³ &gt; x³</span>!',
          'Bây giờ so sánh <span class="m-inline">y³</span> với lập phương liền kề ngay trên <span class="m-inline">(x + 1)³ = x³ + 3x² + 3x + 1</span>: hiệu <span class="m-inline">(x + 1)³ − y³</span> rút gọn siêu đẹp thành biểu thức bậc hai nào?',
          'Hiệu <span class="m-inline">(x + 1)³ − y³ = x² − 1</span>! Với mọi <code>x ≥ 2</code> hoặc <code>x ≤ −2</code> thì <code>x² − 1 &gt; 0</code> nên <code>x³ &lt; y³ &lt; (x + 1)³</code> (vô nghiệm!). Chỉ cần thử đúng 3 giá trị <code>x ∈ {−1, 0, 1}</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập bất đẳng thức kẹp từ hai phía với <span class="m-inline">x³</span> và <span class="m-inline">(x + 1)³</span>):</b><br/>
          • <i>Chặn dưới (đúng với mọi <span class="m-inline">x ∈ ℝ</span>):</i> Xét hiệu <span class="m-inline">y³ − x³ = 2x² + 3x + 2 = 2(x + ${frac('3','4')})² + ${frac('7','8')} &gt; 0</span> ⇒ Luôn có <b><span class="m-inline">y³ &gt; x³</span></b>.<br/>
          • <i>So sánh với <span class="m-inline">(x + 1)³ = x³ + 3x² + 3x + 1</span>:</i> Xét hiệu:</p>
          <div class="math-block">(x + 1)³ − y³ = (x³ + 3x² + 3x + 1) − (x³ + 2x² + 3x + 2) = x² − 1</div>
          <p><b>Bước 2 (Loại mọi <span class="m-inline">|x| ≥ 2</span> và thử hữu hạn <span class="m-inline">x ∈ {−1, 0, 1}</span>):</b><br/>
          • Với mọi số nguyên <code>x</code> thỏa <span class="m-inline">|x| ≥ 2</span> (tức <span class="m-inline">x ≥ 2</span> hoặc <span class="m-inline">x ≤ −2</span>): ta có <span class="m-inline">x² − 1 ≥ 3 &gt; 0 ⇒ y³ &lt; (x + 1)³</span>. Kết hợp với <span class="m-inline">x³ &lt; y³</span> được <span class="m-inline">x³ &lt; y³ &lt; (x + 1)³ ⇔ x &lt; y &lt; x + 1</span> (không tồn tại số nguyên <code>y</code> nằm giữa hai số nguyên liên tiếp!).<br/>
          • Kiểm tra 3 giá trị còn lại <span class="m-inline">x ∈ {−1, 0, 1}</span>:<br/>
          &nbsp;&nbsp;– <code>x = −1</code>: <span class="m-inline">y³ = −1 + 2 − 3 + 2 = 0 ⇒ y = 0</span> (nhận cặp <b><code>(−1, 0)</code></b>!).<br/>
          &nbsp;&nbsp;– <code>x = 0</code>: <span class="m-inline">y³ = 2</span> (không có <code>y ∈ ℤ</code>, loại).<br/>
          &nbsp;&nbsp;– <code>x = 1</code>: <span class="m-inline">y³ = 1 + 2 + 3 + 2 = 8 = 2³ ⇒ y = 2</span> (nhận cặp <b><code>(1, 2)</code></b>!).<br/>
          Vậy có 2 cặp nghiệm nguyên <code>(−1, 0)</code> và <code>(1, 2)</code>; tổng các giá trị của <code>y</code> là <span class="m-inline">0 + 2 = <b>2</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Nhận Diện Nghiệm Tại Chỗ Chạm Biên <code>x² − 1 = 0</code> Không Cần Thử Mò!):</b><br/>
          • Từ đẳng thức <span class="m-inline">(x + 1)³ − y³ = x² − 1</span>: vì với mọi <span class="m-inline">x ∈ ℤ</span> ta đã chứng minh <span class="m-inline">y &gt; x</span>, mà <code>x, y</code> đều là số nguyên nên bắt buộc <span class="m-inline">y ≥ x + 1 ⇒ y³ ≥ (x + 1)³ ⇒ (x + 1)³ − y³ ≤ 0</span>!<br/>
          • Thay <span class="m-inline">(x + 1)³ − y³ = x² − 1</span> vào được ngay bất phương trình siêu gọn: <span class="m-inline">x² − 1 ≤ 0 ⇔ x² ≤ 1 ⇔ x ∈ {−1, 0, 1}</span>!<br/>
          • Đặc biệt dấu bằng <span class="m-inline">y = x + 1</span> xảy ra chính xác khi và chỉ khi <span class="m-inline">x² − 1 = 0 ⇔ x = ±1</span> (cho thẳng hai nghiệm <code>(−1, 0)</code> và <code>(1, 2)</code>), còn tại <code>x = 0</code> thì <span class="m-inline">y³ = 2</span> vô nghiệm! Tổng các giá trị <code>y</code> là <span class="m-inline">0 + 2 = <b>2</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy hỏi "Tổng các giá trị của x" vs "Tổng các giá trị của y"!</div>Nếu đề hỏi tổng các giá trị của <code>x</code>: <code>(−1) + 1 = 0</code> (nếu học sinh quên xét số âm <code>x = −1</code> sẽ ra nhầm <code>1</code>!). Ở đây đề hỏi tổng các giá trị của <b><code>y</code></b> là <code>0 + 2 = 2</code>, nhưng trong bài thi tự luận nếu bỏ sót cặp nghiệm âm <code>(−1, 0)</code> vẫn bị trừ mất nửa điểm phần liệt kê tập nghiệm!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>2</b> (Hai nghiệm nguyên trên <code>ℤ²</code> là <code>(−1, 0)</code> và <code>(1, 2)</code> ⇒ Tổng các giá trị của <code>y</code> là <code>0 + 2 = 2</code>).`
      }
    },

    // ========================================================================
    // 414 (LỚP 9): CHUỖI KHÁM PHÁ TỰ LUẬN ĐA TẦNG (WATERLOO FRYER & USAMTS)
    // ========================================================================
    {
      id: 414,
      grade: 9,
      code: 'Lớp 9 • Dạng 14',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'us',
      contestYear: 2025,
      shortTitle: 'Định Lý Zeckendorf & Dãy Sylvester (Fryer / USAMTS)',
      title: 'Lớp 9 – Chuỗi Khám Phá Tự Luận Nhiều Tầng (Waterloo Fryer & USAMTS): Biểu Diễn Zeckendorf Fibonacci, Đường Chéo Lưới & Dãy Sylvester',
      topic: 'Khám phá tự luận đa tầng (Waterloo Fryer & USAMTS)',
      exam: 'CEMC Waterloo Fryer Lớp 9 (Canada) & USAMTS (Mỹ)',
      vizId: 'g9_fryerzeck',
      vizTitle: 'Thang Trọng Số Fibonacci Zeckendorf: Phân Tích Duy Nhất N = 100 Thành Tổng Các Số Fibonacci Không Liền Kề!',
      vizGuideHtml: 'Kéo thanh chọn số tự nhiên <code>N</code> từ <code>1</code> đến <code>143</code> để xem thuật toán tham lam tự động bật sáng các ô Fibonacci không bao giờ đứng kề nhau!',
      statementHtml: `
        <p><b>[Bài toán Tự luận dẫn dắt chuẩn CEMC Waterloo Fryer Lớp 9 &amp; USAMTS]:</b><br/>
        Đặt dãy số Fibonacci chuẩn không trùng số 1 đầu là: <span class="m-inline">F₁ = 1, F₂ = 2, F₃ = 3, F₄ = 5, F₅ = 8, F₆ = 13, F₇ = 21, F₈ = 34, F₉ = 55, F₁₀ = 89, F₁₁ = 144, ...</span> (với <span class="m-inline">Fₖ = F<sub>k−1</sub> + F<sub>k−2</sub></span>).<br/>
        <b>Định lý Zeckendorf (1972)</b> khẳng định: <i>Mọi số nguyên dương <code>N</code> đều biểu diễn được một cách <b>duy nhất</b> thành tổng của các số Fibonacci phân biệt <b>không có hai số hạng nào đứng liền kề nhau</b> trong dãy</i> (tức nếu <span class="m-inline">N = F<sub>i₁</sub> + F<sub>i₂</sub> + ··· + F<sub>iₘ</sub></span> với <span class="m-inline">i₁ &gt; i₂ &gt; ··· &gt; iₘ ≥ 1</span> thì mọi khoảng cách chỉ số đều thỏa <span class="m-inline">iⱼ − i<sub>j+1</sub> ≥ 2</span>).</p>
        <p><b>Câu hỏi:</b> Tìm biểu diễn Zeckendorf duy nhất của số <b><code>N = 100</code></b>, rồi tính <b>tổng các chỉ số <code>i₁ + i₂ + ··· + iₘ</code></b> xuất hiện trong biểu diễn đó!</p>
      `,
      answerPlaceholder: 'Nhập tổng các chỉ số i trong biểu diễn Zeckendorf của 100...',
      acceptedAnswers: ['18'],
      hints: [
        'Ý (a) — Vì sao trong biểu diễn Zeckendorf của <code>N = 100</code> bắt buộc phải có mặt số Fibonacci lớn nhất không vượt quá 100 là <b><code>F₁₀ = 89</code></b>? Hãy chứng minh tổng của các số Fibonacci không liền kề đều <code>≤ F₉ = 55</code> lớn nhất chỉ bằng bao nhiêu!',
        'Tổng lớn nhất của các số Fibonacci không kề nhau từ <code>F₉</code> trở xuống là <code>F₉ + F₇ + F₅ + F₃ + F₁ = 55 + 21 + 8 + 3 + 1 = 88 &lt; 89</code>! Chính vì tổng đó không vươn tới được <code>89</code> (huống chi <code>100</code>!), nên bắt buộc <b><code>i₁ = 10</code></b> (<code>F₁₀ = 89</code>) và phần dư là <code>100 − 89 = 11</code>!',
        'Lặp lại thuật toán Tham lam cho phần dư <code>11</code>: số Fibonacci lớn nhất <code>≤ 11</code> là <code>F₅ = 8</code>, còn lại <code>11 − 8 = 3 = F₃</code>! Kiểm tra các chỉ số tìm được có cách nhau <code>≥ 2</code> không rồi cộng các chỉ số lại!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Thuật toán tham lam chọn số Fibonacci lớn nhất <code>≤ N</code>: <code>100 = 89 (F₁₀) + 8 (F₅) + 3 (F₃)</code> — chứng minh tính duy nhất nhờ <code>F₉ + F₇ + F₅ + F₃ + F₁ = 88 &lt; 89</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Không chỉ "làm theo tham lam" mà phải hiểu VÌ SAO biểu diễn là DUY NHẤT:</b> Bổ đề nền tảng của Zeckendorf là: tổng của bất kỳ tập con các số Fibonacci <b>không kề nhau</b> nào lấy từ <span class="m-inline">{F₁, F₂, ..., F<sub>k−1</sub>}</span> luôn <b>nhỏ hơn nghiêm ngặt <span class="m-inline">Fₖ</span></b> (tối đa chỉ đạt <span class="m-inline">Fₖ − 1</span>)!</li>
          <li><b>Chứng minh Bổ đề chỉ bằng 1 dòng khử dây chuyền:</b> Ví dụ <span class="m-inline">F₉ + F₇ + F₅ + F₃ + F₁ = (F₁₀ − F₈) + (F₈ − F₆) + (F₆ − F₄) + (F₄ − F₂) + 1 = F₁₀ − 2 + 1 = F₁₀ − 1 = 88 &lt; 89</span>! Vì mọi tập con không chứa <span class="m-inline">F₁₀</span> từ <span class="m-inline">{F₁..F₉}</span> chỉ có tổng tối đa <code>88 &lt; 100</code>, biểu diễn của <code>100</code> <b>bắt buộc</b> phải chứa <span class="m-inline">F₁₀ = 89</span>!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai lỗi phổ biến: Đánh lệch chỉ số F₁ = 1, F₂ = 1 (làm F₁, F₂ trùng nhau!), hoặc tách 11 = 5 + 3 + 2 + 1 (dính số kề nhau)!</div>1) Đề bài đã quy ước rõ <b>dãy Zeckendorf chuẩn</b> bỏ số 1 lặp: <code>F₁ = 1, F₂ = 2, F₃ = 3, F₄ = 5, F₅ = 8, ..., F₁₀ = 89</code> (vì nếu giữ hai số 1 thì <code>2 = F₃ = F₁ + F₂</code> làm mất tính duy nhất!).<br/>2) Nếu tách không tham lam <code>100 = 55 + 34 + 8 + 3</code> thì <code>55 (F₉)</code> và <code>34 (F₈)</code> đứng liền kề nhau (vi phạm luật cấm kề, và <code>F₉ + F₈</code> gộp ngay thành <code>F₁₀ = 89</code>!).`,
      mindsetHtml: `<p><b>Hệ Đếm Fibonacci (Fibonaccimal Base) trong Nén Dữ Liệu Máy Tính:</b> Biểu diễn Zeckendorf biến mỗi số tự nhiên thành một chuỗi nhị phân không bao giờ chứa <code>"11"</code>! Chính vì cấm <code>"11"</code>, các kỹ sư dùng cặp bit <code>"11"</code> làm dấu kết thúc từ mã trong <b>Mã nén dữ liệu vạn năng Fibonacci Coding</b> (chống nhiễu tốt hơn cả mã Huffman khi truyền luồng bit dài)!</p>`,
      finalAnswerHtml: `Đáp số: <b>18</b> (Biểu diễn duy nhất <span class="m-inline">100 = 89 + 8 + 3 = F₁₀ + F₅ + F₃</span> ⇒ Tổng chỉ số <span class="m-inline">10 + 5 + 3 = 18</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Tham lam + Chứng minh Tính Duy Nhất ★',
          title: 'Dẫn xuất biểu diễn 100 = F₁₀ + F₅ + F₃ và chứng minh không thể có cách viết thứ hai',
          bodyHtml: `
            <p><b>Bước 1 (Chứng minh Bổ đề Chặn trên của tổng không kề):</b> Bằng tổng khử dây chuyền từ <span class="m-inline">F<sub>2m−1</sub> = F<sub>2m</sub> − F<sub>2m−2</sub></span> (và tương tự cho chỉ số chẵn), tổng lớn nhất của một tập các số Fibonacci không liền kề lấy từ <span class="m-inline">{F₁, ..., F<sub>k−1</sub>}</span> luôn đạt được khi lấy từ <span class="m-inline">F<sub>k−1</sub></span> nhảy lùi cách 2 đơn vị và luôn bằng <span class="m-inline">Fₖ − 1 &lt; Fₖ</span> (cụ thể với <code>k = 10</code>: <span class="m-inline">F₉ + F₇ + F₅ + F₃ + F₁ = 55 + 21 + 8 + 3 + 1 = 88 &lt; 89 = F₁₀</span>).</p>
            <p><b>Bước 2 (Xác định duy nhất từng số hạng cho <code>N = 100</code>):</b><br/>
            • Vì <span class="m-inline">F₁₀ = 89 ≤ 100 &lt; 144 = F₁₁</span>, biểu diễn không thể dùng <span class="m-inline">Fₖ</span> với <span class="m-inline">k ≥ 11</span>; đồng thời nếu không dùng <span class="m-inline">F₁₀</span> thì tổng tối đa từ <span class="m-inline">{F₁..F₉}</span> chỉ là <span class="m-inline">88 &lt; 100</span>! Vậy số hạng đầu tiên <b>bắt buộc là <span class="m-inline">F₁₀ = 89</span></b> (và cấm dùng <span class="m-inline">F₉</span>), còn lại <span class="m-inline">100 − 89 = 11</span>.<br/>
            • Xét phần dư <code>11</code>: vì <span class="m-inline">F₅ = 8 ≤ 11 &lt; 13 = F₆</span> (tổng không kề tối đa từ <span class="m-inline">{F₁..F₄}</span> là <span class="m-inline">F₄ + F₂ = 5 + 2 = 7 &lt; 11</span>), số hạng thứ hai <b>bắt buộc là <span class="m-inline">F₅ = 8</span></b>, còn lại <span class="m-inline">11 − 8 = 3</span>.<br/>
            • Số <code>3</code> chính là <b><span class="m-inline">F₃ = 3</span></b> (tổng không kề từ <span class="m-inline">{F₁, F₂}</span> chỉ là <code>2 &lt; 3</code>).</p>
            <p><b>Bước 3:</b> Kiểm tra khoảng cách chỉ số <span class="m-inline">10 − 5 = 5 ≥ 2</span> và <span class="m-inline">5 − 3 = 2 ≥ 2</span> (hợp lệ!). Tổng các chỉ số là <span class="m-inline">10 + 5 + 3 = <b>18</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Luật Gộp "Carry" Hệ Đếm Fibonacci',
          title: 'Xuất phát từ bất kỳ tổng Fibonacci nào và khử mọi cặp liền kề Fₖ + Fₖ₊₁ → Fₖ₊₂',
          bodyHtml: `
            <p>Giả sử ban đầu bạn tách <code>100</code> thành tổng các số Fibonacci tùy ý (ví dụ tách thành hai nửa <code>50 + 50 = (34+13+3) + (34+13+3)</code>, hoặc <code>55 + 34 + 5 + 3 + 2 + 1</code>), ta dùng hai phép biến đổi bảo toàn tổng giống phép "nhớ" trong phép cộng:<br/>
            • <i>Luật gộp kề:</i> Hễ thấy hai số liền kề <span class="m-inline">Fₖ + F<sub>k+1</sub></span> thì thay bằng <span class="m-inline">F<sub>k+2</sub></span>.<br/>
            • Áp dụng cho <code>55 + 34 + 5 + 3 + 2 + 1</code>: gộp <code>1 + 2 = 3</code> → thành <code>55 + 34 + 5 + (3 + 3)</code>; tách một số <code>3 = 2 + 1</code> rồi gộp <code>5 + 3 = 8</code>, còn <code>2 + 1 = 3</code> → thành <code>55 + 34 + 8 + 3</code>; cuối cùng gộp <code>55 + 34 = 89</code> → dừng ở trạng thái chuẩn duy nhất <b><code>89 + 8 + 3 = F₁₀ + F₅ + F₃</code></b> ⇒ Tổng chỉ số <span class="m-inline">10 + 5 + 3 = <b>18</b></span>!</p>
          `
        },
        {
          tab: 'Cách 3: Đổi sang Chuỗi Mã Nhị Phân Zeckendorf',
          title: 'Viết 100 ở hệ cơ số Fibonacci 10 bit không chứa "11"',
          bodyHtml: `
            <p>Đặt bảng trọng số 10 cột từ <span class="m-inline">F₁₀</span> xuống <span class="m-inline">F₁</span>: <code>[89, 55, 34, 21, 13, 8, 5, 3, 2, 1]</code>. Bật bit <code>1</code> tại các trọng số được chọn: <span class="m-inline">100 = (1000010100)<sub>Fib</sub></span> — các bit <code>1</code> nằm ở vị trí thứ <code>10, 5, 3</code> (đếm từ phải qua trái), không có cặp <code>11</code> nào, cho tổng vị trí <span class="m-inline">10 + 5 + 3 = <b>18</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (CEMC Waterloo Fryer & AIME): Đường Chéo Hình Chữ Nhật 24 × 18 Đi Xuyên Qua Bao Nhiêu Ô Vuông Đơn Vị?',
        exam: 'CEMC Waterloo Fryer (Canada) & AIME',
        twistSummary: 'Dẫn xuất công thức kinh điển m + n − ƯCLN(m, n): Tách lưới 24 × 18 thành ƯCLN(24, 18) = 6 khối nguyên tố cùng nhau 4 × 3 nối đuôi nhau!',
        statementHtml: `
          <p>Một sàn nhà hình chữ nhật kích thước <b><code>24 m × 18 m</code></b> được lát khít bởi <span class="m-inline">24 × 18 = 432</span> viên gạch hình vuông đơn vị <code>1 m × 1 m</code>. Người ta căng một sợi dây chỉ thật mảnh nối thẳng từ đỉnh góc dưới-trái <code>(0, 0)</code> tới đỉnh góc trên-phải <code>(24, 18)</code>.</p>
          <p><b>Câu hỏi:</b> Sợi dây chỉ đi xuyên qua <b>phần bên trong</b> của tất cả <b>bao nhiêu viên gạch vuông <code>1 × 1</code></b>? <i>(Lưu ý: Nếu sợi dây chỉ chạm đúng vào một đỉnh góc của viên gạch mà không đi vào phần diện tích bên trong viên gạch đó thì không tính viên gạch đó!).</i></p>
        `,
        answerPlaceholder: 'Nhập số viên gạch 1×1 có phần trong bị sợi dây đi qua...',
        acceptedAnswers: ['36', '36 vien', '36 viên', '36 o', '36 ô'],
        thinkingHtml: `
          <ol>
            <li><b>Ý (a) — Giải trước cho hình chữ nhật nguyên tố cùng nhau <code>p × q</code> (với <code>ƯCLN(p, q) = 1</code>, ví dụ <code>4 × 3</code>):</b> Vì <code>ƯCLN(4, 3) = 1</code> nên từ <code>(0,0)</code> tới <code>(4,3)</code> sợi dây <b>không đi qua bất kỳ đỉnh nút lưới nào ở giữa</b>! Nó xuất phát bên trong <code>1</code> ô đầu tiên, và cứ mỗi lần cắt qua 1 vạch lưới dọc (có <code>4 − 1 = 3</code> vạch) hoặc 1 vạch lưới ngang (có <code>3 − 1 = 2</code> vạch) thì nó bước sang đúng <b><code>1</code> ô mới</b> ⇒ Đi qua <span class="m-inline">1 + (4 − 1) + (3 − 1) = 4 + 3 − 1 = 6</span> ô!</li>
            <li><b>Ý (b) — Nhân lên với <code>d = ƯCLN(24, 18) = 6</code>:</b> Đường chéo của <code>24 × 18</code> đi qua đúng các nút lưới <code>(4,3), (8,6), (12,9), (16,12), (20,15), (24,18)</code> — tức đi xuyên qua chuỗi <code>6</code> khối con <code>4 × 3</code> nối tiếp nhau ở góc!</li>
          </ol>
        `,
        hints: [
          'Nhận xét tỉ số <code>24 : 18</code> rút gọn cho <code>d = ƯCLN(24, 18) = 6</code> thành <code>4 : 3</code>! Vậy đoạn thẳng từ <code>(0, 0)</code> tới <code>(24, 18)</code> đi xuyên qua các đỉnh nút lưới nào trên đường đi?',
          'Nó đi qua các nút lưới <code>(0,0) → (4,3) → (8,6) → (12,9) → (16,12) → (20,15) → (24,18)</code>, chia bài toán thành đúng <b><code>6</code> hình chữ nhật con kích thước <code>4 × 3</code></b> giống hệt nhau nối đỉnh!',
          'Trong một khối <code>4 × 3</code> (với <code>ƯCLN(4, 3) = 1</code>), sợi dây không chạm nút lưới nào bên trong; nó bắt đầu ở <code>1</code> viên gạch, cắt qua <code>3</code> đường kẻ dọc và <code>2</code> đường kẻ ngang ở những thời điểm khác nhau (mỗi lần cắt bước vào 1 viên mới) ⇒ Mỗi khối <code>4 × 3</code> có <code>1 + 3 + 2 = 6</code> viên! Nhân 6 khối lên!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chia nhỏ theo ước chung lớn nhất <span class="m-inline">d = ƯCLN(24, 18) = 6</span>):</b> Sợi dây nối từ <code>(0, 0)</code> đến <code>(24, 18)</code> nằm trên đường thẳng <span class="m-inline">y = ${frac('18','24')}x = ${frac('3','4')}x</span>. Một nút lưới nguyên <code>(x, y)</code> với <span class="m-inline">0 &lt; x &lt; 24</span> nằm trên dây khi và chỉ khi <span class="m-inline">3x = 4y ⇔ x ⋮ 4</span> (do <code>ƯCLN(3, 4) = 1</code>), tức tại 5 nút lưới nội bộ: <code>(4,3), (8,6), (12,9), (16,12), (20,15)</code>. Như vậy hành trình của sợi dây phân rã thành đúng <b><code>6</code> chặng đường chéo</b> qua 6 hình chữ nhật con <code>4 × 3</code> rời nhau.</p>
          <p><b>Bước 2 (Đếm số viên gạch bị xuyên qua trong một khối nguyên tố cùng nhau <code>4 × 3</code>):</b> Trong khối <code>[0, 4] × [0, 3]</code>, sợi dây không đi qua bất kỳ nút lưới nội bộ nào, nên các giao điểm của nó với <code>4 − 1 = 3</code> đường lưới dọc (<code>x = 1, 2, 3</code>) và <code>3 − 1 = 2</code> đường lưới ngang (<code>y = 1, 2</code>) là <b><code>3 + 2 = 5</code> điểm hoàn toàn phân biệt</b>. Xuất phát trong <code>1</code> viên gạch đầu tiên tại góc <code>(0,0)</code>, cứ mỗi lần vượt qua một trong 5 điểm cắt vạch lưới đó sợi dây lại tiến vào phần trong của đúng <code>1</code> viên gạch mới ⇒ Trong mỗi khối <code>4 × 3</code>, sợi dây xuyên qua <span class="m-inline">1 + 3 + 2 = 6</span> viên gạch.</p>
          <p><b>Bước 3:</b> Qua cả <code>6</code> khối con <code>4 × 3</code>, tổng số viên gạch bị xuyên qua là <span class="m-inline">6 × 6 = <b>36 viên gạch</b></span> (khớp công thức tổng quát <span class="m-inline">m + n − ƯCLN(m, n) = 24 + 18 − 6 = 36</span>)!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm Trực Tiếp Bằng Bao Hàm – Loại Trừ Trên Toàn Lưới <code>24 × 18</code>):</b><br/>
          • Trên cả chặng từ <code>(0, 0)</code> đến <code>(24, 18)</code>: sợi dây bắt đầu ở <code>1</code> viên gạch đầu tiên.<br/>
          • Nó cắt qua tất cả <span class="m-inline">24 − 1 = 23</span> vạch kẻ dọc nội bộ (<span class="m-inline">x = 1..23</span>) và <span class="m-inline">18 − 1 = 17</span> vạch kẻ ngang nội bộ (<span class="m-inline">y = 1..17</span>).<br/>
          • Nếu không có vạch dọc và vạch ngang nào bị cắt trùng cùng một lúc thì mỗi lần cắt bước sang 1 viên mới. Tuy nhiên, tại đúng <span class="m-inline">ƯCLN(24, 18) − 1 = 6 − 1 = 5</span> nút lưới nội bộ <code>(4,3)..(20,15)</code>, sợi dây vượt qua <b>đồng thời 1 vạch dọc và 1 vạch ngang</b> chỉ để bước chéo vào <b>1</b> viên mới (bị đếm đôi ở tổng <code>23 + 17</code>)!<br/>
          • Trừ đi 5 lần đếm trùng: <span class="m-inline">1 + (23 + 17 − 5) = 1 + 35 = <b>36 viên gạch</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên trừ ƯCLN(m, n) (áp dụng nhầm m + n − 1 = 24 + 18 − 1 = 41)!</div>Công thức <code>m + n − 1</code> chỉ đúng khi <code>m</code> và <code>n</code> <b>nguyên tố cùng nhau</b> (<code>ƯCLN(m, n) = 1</code>)! Hễ <code>d = ƯCLN(m, n) &gt; 1</code>, sợi dây chui lọt qua <code>d − 1</code> ngã tư giao điểm lưới khiến nó tiết kiệm được <code>d − 1</code> viên gạch (<code>m + n − d</code>)!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>36 viên gạch</b> (<span class="m-inline">24 + 18 − ƯCLN(24, 18) = 42 − 6 = 36</span>).`
      },
      exam3: {
        title: 'Đề 3 (USAMTS & Waterloo Fryer — Dãy Phân Số Ai Cập Sylvester): Tính Mẫu Số Của 1/2 + 1/3 + 1/7 + 1/43 = (M − 1)/M',
        exam: 'USAMTS (Mỹ) & CEMC Waterloo Fryer',
        isRecent2026: true,
        contestRegion: 'us',
        contestYear: 2025,
        twistSummary: 'Dãy Sylvester u<sub>k+1</sub> = uₖ(uₖ − 1) + 1 cho phép khử dây chuyền 1/uₖ = 1/(uₖ − 1) − 1/(u<sub>k+1</sub> − 1), tạo ra tổng 4 phân số đơn vị tiệm cận sát số 1 nhất có thể (1805/1806)!',
        statementHtml: `
          <p><b>[Dãy Sylvester nổi tiếng trong USAMTS, Putnam-for-Teens &amp; Waterloo Fryer]:</b><br/>
          Xét dãy số nguyên dương tăng cực nhanh của James Joseph Sylvester xác định bởi <span class="m-inline">u₁ = 2</span> và với mọi <span class="m-inline">k ≥ 1</span>:</p>
          <div class="math-block">u<sub>k+1</sub> = uₖ² − uₖ + 1 &nbsp;&nbsp; (cho  u₁ = 2, &nbsp; u₂ = 3, &nbsp; u₃ = 7, &nbsp; u₄ = 43, &nbsp; u₅ = 1807, ...)</div>
          <p>Biết rằng tổng nghịch đảo của 4 số hạng đầu tiên viết dưới dạng phân số tối giản có tử số kém mẫu số đúng <code>1</code> đơn vị: <span class="m-inline">${frac('1','2')} + ${frac('1','3')} + ${frac('1','7')} + ${frac('1','43')} = ${frac('M − 1','M')}</span>.</p>
          <p><b>Câu hỏi:</b> Tìm giá trị của mẫu số <b><code>M</code></b>!</p>
        `,
        answerPlaceholder: 'Nhập giá trị mẫu số M...',
        acceptedAnswers: ['1806'],
        thinkingHtml: `
          <ol>
            <li><b>Phát hiện cấu trúc tích ẩn trong công thức truy hồi:</b> Chuyển <code>1</code> sang vế trái của <span class="m-inline">u<sub>k+1</sub> = uₖ² − uₖ + 1</span> được ngay <span class="m-inline">u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</span>!</li>
            <li><b>Biến <span class="m-inline">1/uₖ</span> thành hiệu hai phân số khử dây chuyền:</b> Từ <span class="m-inline">${frac('1','uₖ − 1')} − ${frac('1','uₖ')} = ${frac('1','uₖ(uₖ − 1)')} = ${frac('1','u<sub>k+1</sub> − 1')}</span>, chuyển vế rút ra <span class="m-inline">${frac('1','uₖ')} = ${frac('1','uₖ − 1')} − ${frac('1','u<sub>k+1</sub> − 1')}</span>!</li>
          </ol>
        `,
        hints: [
          'Nhìn công thức <span class="m-inline">u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</span> (kiểm tra: <code>3 − 1 = 2×1</code>; <code>7 − 1 = 3×2 = 6</code>; <code>43 − 1 = 7×6 = 42</code>; <code>u₅ − 1 = 43×42 = 1806</code>)!',
          'Từ <code>1 / [uₖ(uₖ − 1)] = 1 / (uₖ − 1) − 1 / uₖ</code>, chuyển vế ta thu được công thức khử dây chuyền thần kỳ cho từng phân số <code>1 / uₖ</code>: <span class="m-inline">1 / uₖ = 1 / (uₖ − 1) − 1 / (u<sub>k+1</sub> − 1)</span>!',
          'Cộng công thức đó từ <code>k = 1</code> đến <code>k = 4</code>: mọi số hạng giữa tự triệt tiêu, chỉ còn lại <code>1 / (u₁ − 1) − 1 / (u₅ − 1)</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập đồng nhất thức khử dây chuyền từ hệ thức truy hồi):</b> Từ <span class="m-inline">u<sub>k+1</sub> = uₖ² − uₖ + 1</span> ta có <span class="m-inline">u<sub>k+1</sub> − 1 = uₖ(uₖ − 1)</span> (với mọi <code>k ≥ 1</code> đều có <span class="m-inline">uₖ ≥ 2</span> nên các mẫu số khác 0). Xét hiệu:</p>
          <div class="math-block">${frac('1','uₖ − 1')} − ${frac('1','u<sub>k+1</sub> − 1')} = ${frac('1','uₖ − 1')} − ${frac('1','uₖ(uₖ − 1)')} = ${frac('uₖ − 1','uₖ(uₖ − 1)')} = ${frac('1','uₖ')}</div>
          <p><b>Bước 2 (Khử dây chuyền từ <code>k = 1</code> đến <code>k = 4</code>):</b> Tính <span class="m-inline">u₅ − 1 = u₄(u₄ − 1) = 43 × 42 = 1806</span>. Cộng vế theo vế cho <code>k = 1, 2, 3, 4</code>:</p>
          <div class="math-block">${frac('1','2')} + ${frac('1','3')} + ${frac('1','7')} + ${frac('1','43')} = (${frac('1','1')} − ${frac('1','2')}) + (${frac('1','2')} − ${frac('1','6')}) + (${frac('1','6')} − ${frac('1','42')}) + (${frac('1','42')} − ${frac('1','1806')}) = 1 − ${frac('1','1806')} = ${frac('1805','1806')}</div>
          <p>Vì <span class="m-inline">ƯCLN(1805, 1806) = 1</span> nên phân số đã tối giản ⇒ <span class="m-inline">M = <b>1806</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Cộng Thuần Túy Theo "Phần Còn Thiếu Tới 1" — Giải Thích Vì Sao Dãy Sylvester Tham Lam Cực Đại!):</b><br/>
          • Theo dõi phần bù so với <code>1</code> sau từng số hạng:<br/>
          &nbsp;&nbsp;– Sau <span class="m-inline">${frac('1','2')}</span>: còn thiếu <span class="m-inline">1 − ${frac('1','2')} = ${frac('1','2')}</span>.<br/>
          &nbsp;&nbsp;– Trừ tiếp <span class="m-inline">${frac('1','3')}</span>: còn thiếu <span class="m-inline">${frac('1','2')} − ${frac('1','3')} = ${frac('1','2 × 3')} = ${frac('1','6')}</span>.<br/>
          &nbsp;&nbsp;– Trừ tiếp <span class="m-inline">${frac('1','7')}</span>: còn thiếu <span class="m-inline">${frac('1','6')} − ${frac('1','7')} = ${frac('1','6 × 7')} = ${frac('1','42')}</span>.<br/>
          &nbsp;&nbsp;– Trừ tiếp <span class="m-inline">${frac('1','43')}</span>: còn thiếu <span class="m-inline">${frac('1','42')} − ${frac('1','43')} = ${frac('1','42 × 43')} = ${frac('1','1806')}</span>!<br/>
          • Vậy tổng 4 phân số bằng <span class="m-inline">1 − ${frac('1','1806')} = ${frac('1805','1806')}</span> ⇒ <span class="m-inline">M = <b>1806</b></span>! <i>(Định lý Curtiss chứng minh rằng trong MỌI tổng gồm 4 phân số Ai Cập có giá trị nhỏ hơn 1, tổng <span class="m-inline">1/2 + 1/3 + 1/7 + 1/43 = 1805/1806</span> chính là tổng đạt giá trị <b>lớn nhất tuyệt đối</b>!).</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm M = u₅ = 1807 thay vì u₅ − 1 = 1806!</div>Chú ý <span class="m-inline">u₅ = 43 × 42 + 1 = 1807</span>, còn mẫu số chung của 4 số hạng đầu là <span class="m-inline">2 × 3 × 7 × 43 = 42 × 43 = u₅ − 1 = <b>1806</b></span>! (Số <code>1807 = 13 × 139</code> sẽ xuất hiện ở mẫu của tổng 5 số hạng đầu!).`,
        finalAnswerHtml: `Đáp số Đề 3: <b>M = 1806</b> (<span class="m-inline">1 − 1/(2×3×7×43) = 1805/1806</span>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Waterloo Fryer & Putnam-for-Teens): Tính Tổng Ước Lẻ Lớn Nhất f(1) + f(2) + ··· + f(64)',
        exam: 'CEMC Waterloo Fryer, USAMTS & Tuyển Sinh Chuyên',
        twistSummary: 'Tách chẵn – lẻ đệ quy S(2n) = n² + S(n): Nửa các số lẻ giữ nguyên tổng chính phương n², còn nửa các số chẵn rút gọn thừa số 2 biến về chính bài toán một nửa cỡ S(n)!',
        statementHtml: `
          <p>Với mỗi số nguyên dương <code>k</code>, ký hiệu <b><code>f(k)</code></b> là <b>ước nguyên dương lẻ lớn nhất</b> của <code>k</code> (ví dụ: <code>f(1) = 1</code>, <code>f(12) = 3</code> vì <code>12 = 4 × 3</code>, <code>f(15) = 15</code>, <code>f(32) = 1</code>).</p>
          <p><b>Câu hỏi:</b> Tính giá trị của tổng gồm 64 số hạng sau:</p>
          <div class="math-block">S(64) = f(1) + f(2) + f(3) + f(4) + ··· + f(64)</div>
        `,
        answerPlaceholder: 'Nhập giá trị của tổng S(64)...',
        acceptedAnswers: ['1366'],
        thinkingHtml: `
          <ol>
            <li><b>Nhận diện tính chất bất biến khi nhân/chia cho 2 của hàm <code>f(k)</code>:</b> Nếu <code>k</code> là <b>số lẻ</b> thì ước lẻ lớn nhất của nó là chính nó: <span class="m-inline">f(k) = k</span>! Còn nếu <code>k = 2j</code> là <b>số chẵn</b>, việc nhân thêm thừa số 2 không sinh ra ước lẻ nào mới nên <span class="m-inline">f(2j) = f(j)</span>!</li>
            <li><b>Lập hệ thức truy hồi Chia để trị (Divide &amp; Conquer) <span class="m-inline">S(2n) = n² + S(n)</span>:</b> Chia <code>64</code> số thành <code>32</code> số lẻ (tổng là <span class="m-inline">1 + 3 + ··· + 63 = 32²</span>) và <code>32</code> số chẵn (tổng là <span class="m-inline">f(2) + f(4) + ··· + f(64) = f(1) + f(2) + ··· + f(32) = S(32)</span>)!</li>
          </ol>
        `,
        hints: [
          'Nhận xét hai quy tắc vàng của hàm ước lẻ lớn nhất <code>f(k)</code>: (1) Với mọi số lẻ <code>k</code> thì <code>f(k) = k</code>; (2) Với mọi số chẵn <code>2j</code> thì <code>f(2j) = f(j)</code>!',
          'Tách tổng <code>S(64)</code> thành tổng ở <code>32</code> số lẻ <code>(f(1) + f(3) + ··· + f(63) = 1 + 3 + ··· + 63 = 32² = 1024)</code> cộng với tổng ở <code>32</code> số chẵn <code>(f(2) + f(4) + ··· + f(64) = S(32))</code>!',
          'Áp dụng công thức <code>S(2n) = n² + S(n)</code> liên tiếp 6 tầng từ <code>64 → 32 → 16 → 8 → 4 → 2 → 1</code> (cẩn thận ở đáy cơ sở: <code>S(1) = f(1) = 1</code>, đừng quên số <code>+1</code> cuối cùng đó)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Thiết lập hệ thức truy hồi chia đôi <span class="m-inline">S(2n) = n² + S(n)</span>):</b> Với mọi số nguyên dương <code>n</code>, tập <span class="m-inline">{1, 2, ..., 2n}</span> gồm <code>n</code> số lẻ <span class="m-inline">1, 3, ..., 2n − 1</span> và <code>n</code> số chẵn <span class="m-inline">2·1, 2·2, ..., 2·n</span>:<br/>
          • Với mỗi số lẻ <span class="m-inline">2i − 1</span>: ước lẻ lớn nhất của nó là chính nó, nên tổng nhóm lẻ bằng <span class="m-inline">1 + 3 + 5 + ··· + (2n − 1) = n²</span>.<br/>
          • Với mỗi số chẵn <span class="m-inline">2j</span>: mọi ước lẻ của <span class="m-inline">2j</span> đều là ước lẻ của <code>j</code> và ngược lại, nên <span class="m-inline">f(2j) = f(j)</span> ⇒ Tổng nhóm chẵn là <span class="m-inline">∑<sub>j=1</sub>ⁿ f(2j) = ∑<sub>j=1</sub>ⁿ f(j) = S(n)</span>.<br/>
          Do đó ta luôn có <span class="m-inline">S(2n) = n² + S(n)</span>.</p>
          <p><b>Bước 2 (Triển khai từ <code>S(64)</code> xuống cơ sở <code>S(1) = f(1) = 1</code>):</b></p>
          <div class="math-block">S(64) = 32² + S(32) = 32² + 16² + 8² + 4² + 2² + 1² + S(1)</div>
          <div class="math-block">S(64) = 1024 + 256 + 64 + 16 + 4 + 1 + 1 = <b>1366</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phân Lớp Tập <code>{1..64}</code> Theo Bậc Lũy Thừa Của 2 &amp; Công Thức Đóng <span class="m-inline">(4ᵐ + 2)/3</span>):</b><br/>
          • Mọi số <span class="m-inline">k ∈ {1, ..., 64}</span> viết duy nhất thành <span class="m-inline">k = 2ᵃ · m</span> với <code>m</code> lẻ (khi đó <span class="m-inline">f(k) = m</span>!):<br/>
          &nbsp;&nbsp;– <code>a = 0</code> (<code>m ∈ {1,3,...,63}</code> — 32 số lẻ): tổng = <span class="m-inline">32² = 1024</span>.<br/>
          &nbsp;&nbsp;– <code>a = 1</code> (<code>2m ≤ 64 ⇔ m ∈ {1,3,...,31}</code> — 16 số lẻ): tổng = <span class="m-inline">16² = 256</span>.<br/>
          &nbsp;&nbsp;– <code>a = 2, 3, 4, 5</code>: lần lượt cho <span class="m-inline">8² = 64</span>, <span class="m-inline">4² = 16</span>, <span class="m-inline">2² = 4</span>, <span class="m-inline">1² = 1</span>.<br/>
          &nbsp;&nbsp;– <code>a = 6</code> (<span class="m-inline">k = 2⁶ · 1 = 64</span>): cho thêm <span class="m-inline">m = 1</span>!<br/>
          • Cộng cấp số nhân công bội 4: <span class="m-inline">S(2⁶) = (1 + 4 + 16 + 64 + 256 + 1024) + 1 = ${frac('4⁶ − 1','4 − 1')} + 1 = ${frac('4095','3')} + 1 = 1365 + 1 = <b>1366</b></span> (công thức tổng quát <span class="m-inline">S(2ᵐ) = ${frac('4ᵐ + 2','3')}</span>)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy chết người ở đáy đệ quy: Quên S(1) = 1 ở cuối dãy bình phương (tính 1024+256+64+16+4+1 = 1365)!</div>Khi tách <code>S(2) = 1² + S(1)</code>: số hạng <code>1²</code> là của số lẻ <code>f(1) = 1</code>, còn <code>S(1) = f(1) = 1</code> là đến từ số chẵn <code>f(2) = 1</code> (của lũy thừa thuần <code>64 = 2⁶</code>)! Quên <code>+ S(1)</code> sẽ hụt đúng 1 đơn vị thành <code>1365</code>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>1366</b> (<span class="m-inline">32² + 16² + 8² + 4² + 2² + 1² + 1 = (4⁶ + 2)/3 = 1366</span>).`
      }
    },

    // ========================================================================
    // 415 (LỚP 9): TỨ GIÁC NỘI TIẾP, ĐỊNH LÝ PTOLEMY & TÂM ĐẲNG PHƯƠNG (JJMO & JBMO)
    // ========================================================================
    {
      id: 415,
      grade: 9,
      code: 'Lớp 9 • Dạng 15',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'asia',
      contestYear: 2025,
      shortTitle: 'Tứ Giác Nội Tiếp Ptolemy & Tâm Đẳng Phương',
      title: 'Lớp 9 – Hình Học Đường Tròn Đỉnh Cao (JJMO Nhật Bản, JBMO Balkan & Chuyên Toán): Định Lý Ptolemy, Dây Vuông Góc Archimedes & Tứ Giác Điều Hòa',
      topic: 'Tứ giác nội tiếp Ptolemy & Tâm đẳng phương',
      exam: 'JJMO Chung Kết (Nhật Bản), JBMO Balkan & Chuyên Toán',
      vizId: 'g9_ptolemycircle',
      vizTitle: 'Tam Giác Đều Nội Tiếp Đường Tròn (Định Lý Pompeiu–Ptolemy): Kéo Điểm M Trên Cung BC Luôn Bảo Toàn MA = MB + MC!',
      vizGuideHtml: 'Kéo trượt điểm <code>M</code> dọc cung nhỏ <code>BC</code> hoặc bật phép xoay <code>60°</code> dựng tam giác đều phụ <code>△MBD</code> nối thẳng <code>MA = AD + DM = MC + MB</code>!',
      statementHtml: `
        <p><b>[Định lý Pompeiu–Ptolemy — Kinh điển JBMO Balkan, JJMO Nhật Bản &amp; Thi vào 10 Chuyên Toán]:</b><br/>
        Cho tam giác đều <code>ABC</code> nội tiếp trong đường tròn <code>(O)</code>. Lấy điểm <code>M</code> nằm trên cung nhỏ <code>BC</code> (không trùng với <code>B</code> và <code>C</code>). Biết độ dài hai dây cung nối từ <code>M</code> tới hai đỉnh gần là <b><code>MB = 5 cm</code></b> và <b><code>MC = 8 cm</code></b>.</p>
        <p><b>Câu hỏi:</b> Tính độ dài đoạn thẳng <b><code>MA</code></b> (theo <code>cm</code>)!</p>
      `,
      answerPlaceholder: 'Nhập độ dài đoạn MA (theo cm)...',
      acceptedAnswers: ['13', '13 cm', '13cm'],
      hints: [
        'Cách 1 (Không cần dùng Định lý Ptolemy, thuần Hình học Lớp 9!): Trên đoạn thẳng dài <code>MA</code>, hãy lấy điểm <code>D</code> sao cho <code>MD = MB = 5 cm</code>. Vì góc nội tiếp <code>∠BMA</code> và <code>∠BCA</code> cùng chắn cung <code>AB</code> nên <code>∠BMD = ∠BCA = 60°</code> ⇒ Tam giác <code>△MBD</code> là tam giác gì?',
        '<code>△MBD</code> cân có góc <code>60°</code> nên là <b>tam giác đều</b> (<code>BD = MB = MD = 5 cm</code> và <code>∠MBD = 60°</code>)! Hãy so sánh hai tam giác <code>△ABD</code> và <code>△CBM</code> (chú ý <code>∠ABC = ∠DBM = 60°</code> cùng bớt góc giữa <code>∠DBC</code> cho <code>∠ABD = ∠CBM</code>)!',
        'Hai tam giác <code>△ABD = △CBM (c.g.c)</code> suy ra ngay <code>AD = MC = 8 cm</code> ⇒ <code>MA = AD + DM = 8 + 5</code>! (Và đối chiếu với Định lý Ptolemy trên tứ giác nội tiếp <code>ABMC</code>: <code>MA · BC = MB · AC + MC · AB</code> rút gọn sạch cạnh tam giác đều <code>a</code>!).'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Lấy <code>D</code> trên <code>MA</code> sao cho <code>MD = MB = 5</code> tạo tam giác đều <code>△MBD</code>, chứng minh <code>△ABD = △CBM (c.g.c)</code> suy ra <code>AD = MC = 8 ⇒ MA = MB + MC</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Hai vũ khí song hành của Hình học Đường tròn Lớp 9:</b><br/>
          • <i>Định lý Ptolemy</i> (<span class="m-inline">AC·BD = AB·CD + AD·BC</span> cho tứ giác nội tiếp): cho kết quả trong 1 dòng, nhưng trong kỳ thi vào 10 Chuyên ở Việt Nam thường phải chứng minh lại bổ đề Ptolemy nếu dùng!<br/>
          • <i>Phép dựng Tam giác đều phụ (Phép quay <code>60°</code> quanh đỉnh <code>B</code>):</i> tự chứa 100% kiến thức SGK Lớp 9 (góc nội tiếp + hai tam giác bằng nhau <code>c.g.c</code>), đạt điểm tuyệt đối trong mọi hội đồng chấm thi!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Bẫy thiếu điều kiện tồn tại hình nếu đề tự cho thêm bán kính R tùy ý, hoặc lấy nhầm M trên cung lớn!</div>1) Hệ thức <span class="m-inline">MA = MB + MC</span> đúng khi <code>M</code> nằm trên <b>cung nhỏ <code>BC</code></b> (không chứa <code>A</code>); nếu <code>M</code> nhảy sang cung <code>AB</code> thì đỉnh đối diện là <code>C</code> nên <span class="m-inline">MC = MA + MB</span>!<br/>2) Với <code>MB = 5, MC = 8</code> và <span class="m-inline">∠BMC = 180° − ∠BAC = 120°</span>, cạnh tam giác đều đã được xác định duy nhất <span class="m-inline">BC² = 5² + 8² − 2·5·8·cos 120° = 25 + 64 + 40 = 129 ⇒ BC = √129</span> (hoàn toàn tồn tại hình thực tế!).`,
      mindsetHtml: `<p><b>Định lý Bất đẳng thức Pompeiu (1936):</b> Mở rộng ra khi điểm <code>M</code> <i>không</i> nằm trên đường tròn ngoại tiếp <code>(O)</code> của tam giác đều <code>ABC</code>, phép quay <code>60°</code> biến <code>MA, MB, MC</code> thành 3 cạnh của một tam giác (<code>△MDC</code>), chứng minh được 3 đoạn <code>MA, MB, MC</code> luôn lập thành 3 cạnh tam giác và suy biến thẳng hàng <code>MA = MB + MC</code> khi và chỉ khi <code>M</code> rơi đúng lên cung tròn <code>(O)</code>!</p>`,
      finalAnswerHtml: `Đáp số: <b>MA = 13 cm</b> (<span class="m-inline">MA = MB + MC = 5 + 8 = 13 cm</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Dựng tam giác đều phụ (Chuẩn tự luận VN) ★',
          title: 'Lấy D trên MA với MD = MB — Tự chứa 100% kiến thức SGK Lớp 9 không cần viện dẫn Ptolemy',
          bodyHtml: `
            <p><b>Bước 1 (Dựng tam giác đều phụ <code>△MBD</code>):</b> Vì <code>M</code> thuộc cung nhỏ <code>BC</code> của <code>(O)</code> nên góc nội tiếp <span class="m-inline">∠BMA = ∠BCA = 60°</span> (cùng chắn cung nhỏ <code>AB</code>). Trên <b>tia</b> <code>MA</code> lấy điểm <code>D</code> sao cho <span class="m-inline">MD = MB = 5 cm</span>. Khi đó <code>△MBD</code> cân tại <code>M</code> có <span class="m-inline">∠BMD = 60°</span> nên <b><code>△MBD</code> là tam giác đều</b> ⇒ <span class="m-inline">BD = MB = 5 cm</span> và <span class="m-inline">∠MBD = 60°</span>.</p>
            <p><b>Bước 2 (Chứng minh <code>△ABD = △CBM</code> và kiểm tra <code>D</code> nằm trên đoạn <code>MA</code>):</b> Vì <code>M</code> nằm trên cung nhỏ <code>BC</code> nên tia <code>BM</code> có tia <code>BC</code> nằm một bên và tia <code>BA</code> nằm bên kia với <span class="m-inline">∠ABM = ∠ABC + ∠CBM = 60° + ∠CBM &gt; 60° = ∠DBM</span>, do đó tia <code>BD</code> nằm giữa hai tia <code>BM</code> và <code>BA</code>, cho <span class="m-inline">∠ABD = ∠ABM − 60° = ∠CBM</span>. Xét <code>△ABD</code> và <code>△CBM</code> có <code>AB = CB</code>, <span class="m-inline">∠ABD = ∠CBM</span>, <code>BD = BM</code> ⇒ <b><code>△ABD = △CBM (c.g.c)</code></b>!</p>
            <p><b>Bước 3:</b> Từ <code>△ABD = △CBM</code> suy ra <span class="m-inline">AD = MC = 8 cm</span> và <span class="m-inline">∠ADB = ∠CMB = 180° − ∠BAC = 120°</span>. Vì <span class="m-inline">∠MDB + ∠ADB = 60° + 120° = 180°</span> nên hai tia <code>DM</code> và <code>DA</code> đối nhau — tức điểm <code>D</code> nằm giữa <code>M</code> và <code>A</code>! Vậy <span class="m-inline">MA = MD + DA = 5 + 8 = <b>13 cm</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Định lý Ptolemy 1 dòng (JBMO / AIME)',
          title: 'Áp dụng đẳng thức đường chéo tứ giác nội tiếp ABMC: MA·BC = MB·AC + MC·AB',
          bodyHtml: `
            <p>Vì <code>M</code> nằm trên cung nhỏ <code>BC</code> nên 4 điểm <code>A, B, M, C</code> nằm trên đường tròn <code>(O)</code> theo đúng thứ tự vòng tròn tạo thành tứ giác lồi nội tiếp <code>ABMC</code> có hai đường chéo là <code>MA</code> và <code>BC</code>. Áp dụng <b>Định lý Ptolemy</b>:</p>
            <div class="math-block">MA · BC = MB · AC + MC · AB</div>
            <p>Do <code>△ABC</code> là tam giác đều cạnh <span class="m-inline">a &gt; 0</span> (<span class="m-inline">AB = BC = AC = a</span>), chia cả hai vế cho <span class="m-inline">a</span> ta thu được ngay:</p>
            <div class="math-block">MA = MB + MC = 5 + 8 = <b>13 cm</b></div>
          `
        },
        {
          tab: 'Cách 3: Định lý Cosin trong △BMC và △AMC',
          title: 'Chứng minh đại số hoàn toàn bằng góc nội tiếp 120° và 60°',
          bodyHtml: `
            <p>Gọi cạnh tam giác đều là <code>a</code>. Trong <code>△BMC</code> có <span class="m-inline">∠BMC = 120°</span> (<span class="m-inline">cos 120° = −½</span>): <span class="m-inline">a² = 5² + 8² − 2(5)(8)(−½) = 25 + 64 + 40 = 129</span>.<br/>
            Trong <code>△AMC</code> có <span class="m-inline">∠AMC = ∠ABC = 60°</span> (<span class="m-inline">cos 60° = +½</span>), đặt <span class="m-inline">MA = x &gt; 0</span>: <span class="m-inline">a² = x² + 8² − 2·x·8·(½) = x² − 8x + 64</span>.<br/>
            Cho hai vế bằng <code>129</code>: <span class="m-inline">x² − 8x − 65 = 0 ⇔ (x − 13)(x + 5) = 0</span>. Vì <code>x &gt; 0</code> nên duy nhất <span class="m-inline">x = MA = <b>13 cm</b></span>!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (JJMO Chung Kết & Bổ Đề Archimedes): Hai Dây Cung Vuông Góc PA=3, PB=8, PC=4 — Tính 4R²!',
        exam: 'JJMO Chung Kết (Nhật Bản) & Đề Chuyên KHTN',
        twistSummary: 'Khám phá Bổ đề Archimedes tuyệt đẹp cho mọi cặp dây cung vuông góc trong đường tròn: PA² + PB² + PC² + PD² luôn bất biến bằng đúng bình phương đường kính 4R²!',
        statementHtml: `
          <p><b>[Bài toán Bổ đề Archimedes — Kinh điển JJMO Nhật Bản &amp; Tuyển sinh Chuyên KHTN]:</b><br/>
          Trong đường tròn <code>(O, R)</code>, hai dây cung <code>AB</code> và <code>CD</code> cắt và <b>vuông góc với nhau</b> tại điểm <code>P</code> nằm bên trong đường tròn. Biết độ dài ba đoạn thẳng là <b><code>PA = 3 cm</code></b>, <b><code>PB = 8 cm</code></b> và <b><code>PC = 4 cm</code></b>.</p>
          <p><b>Câu hỏi:</b> Tính giá trị của biểu thức bình phương đường kính <b><code>4R²</code></b> (theo <code>cm²</code>)!</p>
        `,
        answerPlaceholder: 'Nhập giá trị của 4R²...',
        acceptedAnswers: ['125', '125 cm2', '125 cm²'],
        thinkingHtml: `
          <ol>
            <li><b>Bước khởi động bắt buộc — Phương tích hai dây cắt nhau tìm <code>PD</code>:</b> Từ <span class="m-inline">△PAC ~ △PDB</span> suy ra <span class="m-inline">PA · PB = PC · PD ⇒ 3 × 8 = 4 × PD ⇒ PD = 6 cm</span>!</li>
            <li><b>Hạ hai đường vuông góc từ tâm <code>O</code> xuống hai trung điểm dây cung <code>M, N</code>:</b> Vì <code>OM ⊥ AB</code>, <code>ON ⊥ CD</code> và <code>AB ⊥ CD</code> nên <code>OMPN</code> là <b>hình chữ nhật</b> ⇒ Khoảng cách từ tâm <code>O</code> tới dây <code>AB</code> đúng bằng độ lệch từ <code>P</code> tới trung điểm dây <code>CD</code> (<span class="m-inline">OM = PN</span>)!</li>
          </ol>
        `,
        hints: [
          'Trước hết hãy dùng hệ thức hai dây cắt nhau tại <code>P</code> (<code>△PAC ~ △PDB</code>): <code>PA × PB = PC × PD ⇒ 3 × 8 = 4 × PD</code> để tìm ngay <code>PD = 6 cm</code>! Khi đó tổng độ dài hai dây là <code>AB = 3 + 8 = 11 cm</code> và <code>CD = 4 + 6 = 10 cm</code>.',
          'Gọi <code>M</code> là trung điểm dây <code>AB</code> (<code>AM = 5.5 cm</code>) và <code>N</code> là trung điểm dây <code>CD</code> (<code>CN = 5 cm</code>). Hạ <code>OM ⊥ AB</code> và <code>ON ⊥ CD</code>: tứ giác <code>OMPN</code> có 3 góc vuông nên là <b>hình chữ nhật</b>!',
          'Trong hình chữ nhật <code>OMPN</code>: <code>OM = PN = CN − PC = 5 − 4 = 1 cm</code>! Áp dụng Pythagore trong tam giác vuông <code>△OMA</code>: <code>R² = OA² = OM² + AM² = 1² + 5.5²</code> rồi nhân 4!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính đoạn thứ tư <code>PD</code> bằng Phương tích hai dây cắt nhau):</b> Xét <code>△PAC</code> và <code>△PDB</code> có <span class="m-inline">∠APC = ∠DPB = 90°</span> và <span class="m-inline">∠CAP = ∠BDP</span> (hai góc nội tiếp cùng chắn cung <code>BC</code>) ⇒ <code>△PAC ~ △PDB (g.g)</code>:</p>
          <div class="math-block">PA · PB = PC · PD &nbsp;⇒&nbsp; 3 × 8 = 4 · PD &nbsp;⇒&nbsp; PD = 6 cm</div>
          <p>Suy ra độ dài hai dây cung là <span class="m-inline">AB = 3 + 8 = 11 cm</span> và <span class="m-inline">CD = 4 + 6 = 10 cm</span>.</p>
          <p><b>Bước 2 (Dựng hình chữ nhật trung điểm <code>OMPN</code> tìm <code>4R²</code>):</b> Gọi <code>M, N</code> lần lượt là trung điểm của <code>AB</code> và <code>CD</code> (<span class="m-inline">AM = ${frac('11','2')} = 5.5 cm</span>; <span class="m-inline">CN = ${frac('10','2')} = 5 cm</span>). Vì hai dây không đi qua tâm (do <span class="m-inline">PM, PN</span> sẽ thấy ngay khác 0), ta có <span class="m-inline">OM ⊥ AB</span> và <span class="m-inline">ON ⊥ CD</span>; kết hợp <span class="m-inline">AB ⊥ CD</span> tại <code>P</code> suy ra tứ giác <code>OMPN</code> là hình chữ nhật ⇒ <span class="m-inline">OM = PN = CN − PC = 5 − 4 = 1 cm</span>.</p>
          <p>Áp dụng Định lý Pythagore trong tam giác vuông <code>△OMA</code>:</p>
          <div class="math-block">R² = OA² = OM² + AM² = 1² + (${frac('11','2')})² = 1 + ${frac('121','4')} = ${frac('125','4')} &nbsp;⇒&nbsp; 4R² = <b>125</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Kẻ Đường Kính <code>AK = 2R</code> Chứng Minh Hình Học Bổ Đề Archimedes <span class="m-inline">4R² = PA² + PB² + PC² + PD²</span>!):</b><br/>
          • Kẻ đường kính <code>AK = 2R</code> của đường tròn <code>(O)</code>. Khi đó góc nội tiếp chắn nửa đường tròn <span class="m-inline">∠ABK = 90°</span> (tức <code>BK ⊥ AB</code>); mà <code>CD ⊥ AB</code> nên hai dây cung <b><code>BK ∥ CD</code></b>!<br/>
          • Hai dây song song <code>BK</code> và <code>CD</code> chắn hai cung bằng nhau trên đường tròn nên hai dây chéo bằng nhau: <b><code>CK = BD</code></b>! Mặt khác <span class="m-inline">∠ACK = 90°</span>, áp dụng Pythagore cho <code>△ACK</code>, <code>△PAC</code> và <code>△PBD</code>:<br/>
          <span class="m-inline">4R² = AK² = AC² + CK² = AC² + BD² = (PA² + PC²) + (PB² + PD²) = 3² + 4² + 8² + 6² = <b>125</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy lấy nhầm OM = PM = 2.5 thay vì OM = PN = 1!</div>Trong hình chữ nhật <code>OMPN</code>: đoạn <code>OM</code> vuông góc với <code>AB</code> nên phải bằng cạnh đối diện <b><code>PN</code> trên dây <code>CD</code></b> (<code>= 5 − 4 = 1</code>), chứ không phải <code>PM</code> trên dây <code>AB</code> (<code>= 5.5 − 3 = 2.5 = ON</code>)! (Nếu kiểm tra trên dây <code>CD</code> cũng ra khớp <span class="m-inline">R² = ON² + CN² = 2.5² + 5² = 6.25 + 25 = 31.25 = 125/4</span>!).`,
        finalAnswerHtml: `Đáp số Đề 2: <b>4R² = 125</b> (Theo Bổ đề Archimedes <span class="m-inline">4R² = 3² + 8² + 4² + 6² = 125</span>, tức <span class="m-inline">R = 5√5 / 2 cm</span>).`
      },
      exam3: {
        title: 'Đề 3 (OMJ Ba Lan & Đề Chuyên Hình Học): Định Lý Tâm Đẳng Phương Của Ba Đường Tròn Đôi Một Cắt Nhau',
        exam: 'OMJ Ba Lan & Tuyển Sinh Chuyên Toán',
        isRecent2026: true,
        contestRegion: 'ru_eu',
        contestYear: 2025,
        twistSummary: 'Chứng minh tự chứa Định lý Đồng quy 3 Trục Đẳng Phương chỉ bằng hiệu Phương tích: Ba dây cung chung AB, CD, EF luôn đồng quy tại P và bảo toàn PA·PB = PC·PD = PE·PF!',
        statementHtml: `
          <p>Trên mặt phẳng cho ba đường tròn <code>(O₁), (O₂), (O₃)</code> đôi một cắt nhau (tâm không thẳng hàng): <code>(O₁)</code> cắt <code>(O₂)</code> tại <code>A, B</code>; <code>(O₂)</code> cắt <code>(O₃)</code> tại <code>C, D</code>; và <code>(O₃)</code> cắt <code>(O₁)</code> tại <code>E, F</code>. Giả sử hai đường thẳng chứa dây chung <code>AB</code> và <code>CD</code> cắt nhau tại điểm <code>P</code> nằm ngoài cả ba đường tròn, biết <b><code>PA = 4 cm</code></b>, <b><code>PB = 9 cm</code></b> và <b><code>PE = 3 cm</code></b>.</p>
          <p><b>Câu hỏi:</b> Chứng minh đường thẳng <code>EF</code> cũng đi qua <code>P</code> và tính độ dài đoạn thẳng <b><code>PF</code></b> (theo <code>cm</code>)!</p>
        `,
        answerPlaceholder: 'Nhập độ dài đoạn PF (theo cm)...',
        acceptedAnswers: ['12', '12 cm', '12cm'],
        thinkingHtml: `
          <ol>
            <li><b>Vì sao 3 dây cung chung <code>AB, CD, EF</code> bắt buộc đồng quy tại <code>P</code>?</b> Xét phương tích từ điểm <code>P = AB ∩ CD</code>:<br/>
            • Trong đường tròn <code>(O₂)</code> (chứa cả <code>A, B</code> lẫn <code>C, D</code>!): hai cát tuyến <code>PAB</code> và <code>PCD</code> cho <span class="m-inline">PA · PB = PC · PD = 4 × 9 = 36</span>!<br/>
            • Nối tia <code>PE</code> cắt <code>(O₁)</code> tại điểm thứ hai <code>F₁</code> và cắt <code>(O₃)</code> tại điểm thứ hai <code>F₃</code>: trong <code>(O₁)</code> có <span class="m-inline">PE · PF₁ = PA · PB = 36</span>; trong <code>(O₃)</code> có <span class="m-inline">PE · PF₃ = PC · PD = 36</span> ⇒ <span class="m-inline">PF₁ = PF₃ = 12</span> trên cùng tia <code>PE</code> ⇒ <span class="m-inline">F₁ ≡ F₃ ≡ F</span>!</li>
          </ol>
        `,
        hints: [
          'Nhìn đường tròn <code>(O₂)</code> đi qua cả 4 điểm <code>A, B, C, D</code>: hai cát tuyến từ <code>P</code> là <code>PAB</code> và <code>PCD</code> cho <code>PC × PD = PA × PB = 4 × 9 = 36</code>!',
          'Để chứng minh <code>P, E, F</code> thẳng hàng mà không được ngộ nhận trước: kẻ tia <code>PE</code> cắt đường tròn <code>(O₁)</code> tại điểm thứ hai là <code>F\'</code>. Trong <code>(O₁)</code> (chứa <code>A, B, E, F\'</code>), tích <code>PE × PF\'</code> bằng bao nhiêu?',
          '<code>PE × PF\' = PA × PB = 36 ⇒ PF\' = 12 cm</code>! Làm y hệt trên đường tròn <code>(O₃)</code> (chứa <code>C, D, E</code>): tia <code>PE</code> cắt <code>(O₃)</code> tại <code>F\'\'</code> cũng có <code>PE × PF\'\' = PC × PD = 36 ⇒ PF\'\' = 12 cm = PF\'</code> ⇒ <code>F\'</code> và <code>F\'\'</code> trùng khít giao điểm thứ hai <code>F</code> của <code>(O₁)</code> và <code>(O₃)</code>!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Tính tích phương tích chung qua đường tròn cầu nối <code>(O₂)</code>):</b> Bốn điểm <code>A, B, C, D</code> cùng thuộc đường tròn <code>(O₂)</code> và <code>P</code> nằm ngoài <code>(O₂)</code>. Xét <code>△PAC ~ △PDB (g.g)</code> (góc <code>∠P</code> chung và <span class="m-inline">∠PCA = ∠PBD</span> do tứ giác <code>ABDC</code> nội tiếp), ta có:</p>
          <div class="math-block">PC · PD = PA · PB = 4 × 9 = 36</div>
          <p><b>Bước 2 (Chứng minh <code>P, E, F</code> thẳng hàng bằng phương pháp Điểm Trùng &amp; tính <code>PF</code>):</b> Kẻ tia <code>PE</code> (với <code>P</code> nằm ngoài <code>(O₁)</code> và <code>(O₃)</code>):<br/>
          • Gọi <span class="m-inline">F₁</span> là giao điểm thứ hai của tia <code>PE</code> với đường tròn <code>(O₁)</code>. Vì <code>A, B, E, F₁ ∈ (O₁)</code> nên <span class="m-inline">PE · PF₁ = PA · PB = 36 ⇒ PF₁ = ${frac('36','3')} = 12 cm</span>.<br/>
          • Gọi <span class="m-inline">F₃</span> là giao điểm thứ hai của chính tia <code>PE</code> đó với đường tròn <code>(O₃)</code>. Vì <code>C, D, E, F₃ ∈ (O₃)</code> nên <span class="m-inline">PE · PF₃ = PC · PD = 36 ⇒ PF₃ = ${frac('36','3')} = 12 cm</span>.<br/>
          Trên cùng tia <code>PE</code> có <span class="m-inline">PF₁ = PF₃ = 12 cm &gt; 3 cm = PE</span> nên <span class="m-inline">F₁ ≡ F₃</span> (khác <code>E</code>) là điểm chung thứ hai của <code>(O₁)</code> và <code>(O₃)</code> — tức là <span class="m-inline">F₁ ≡ F₃ ≡ F</span>! Vậy <code>EF</code> đi qua <code>P</code> và <b><code>PF = 12 cm</code></b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Hiệu Bình Phương Khoảng Cách Tới Tâm — Công Thức Đại Số Trục Đẳng Phương <span class="m-inline">PO₁² − R₁²</span>):</b><br/>
          • Với đường tròn <code>(O, R)</code> và điểm <code>P</code> nằm ngoài, kẻ cát tuyến bất kỳ <code>PXY</code> và gọi <code>M</code> là trung điểm <code>XY</code> (<span class="m-inline">OM ⊥ XY</span>): <span class="m-inline">PX · PY = (PM − MX)(PM + MX) = PM² − MX² = (PO² − OM²) − (R² − OM²) = PO² − R²</span> (chỉ phụ thuộc vào <code>P</code> và đường tròn!).<br/>
          • Vì <code>P ∈ AB</code> nên <span class="m-inline">PO₁² − R₁² = PO₂² − R₂² = PA · PB = 36</span>; vì <code>P ∈ CD</code> nên <span class="m-inline">PO₂² − R₂² = PO₃² − R₃² = 36</span>.<br/>
          • Bắc cầu suy ra <span class="m-inline">PO₁² − R₁² = PO₃² − R₃² = 36</span> ⇒ <code>P</code> thuộc trục đẳng phương <code>EF</code> của <code>(O₁), (O₃)</code> và <span class="m-inline">PE · PF = 36 ⇒ PF = <b>12 cm</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Lỗi ngộ nhận trong tự luận Hình học Lớp 9: Viết luôn "PE · PF = PA · PB" khi CHƯA chứng minh P, E, F thẳng hàng!</div>Nếu chưa chứng minh <code>P, E, F</code> thẳng hàng thì <code>PEF</code> chưa phải là một cát tuyến nên không được phép áp dụng hệ thức cát tuyến! Kỹ thuật <b>"Kẻ tia <code>PE</code> cắt hai đường tròn tại <code>F₁, F₃</code> rồi chứng minh <code>PF₁ = PF₃ ⇒ F₁ ≡ F₃ ≡ F</code>"</b> ở Bước 2 là khuôn mẫu vàng 10/10 điểm trong mọi kỳ thi Chuyên!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>PF = 12 cm</b> (<span class="m-inline">PA · PB = PC · PD = PE · PF = 36 ⇒ PF = 36 / 3 = 12 cm</span>).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Câu Cuối Hình Học Chuyên Toán & JJMO Final): Tứ Giác Nội Tiếp CHOD & Phân Giác Dây Tiếp Điểm AB!',
        exam: 'Câu Cuối Chuyên Toán KHTN / Hà Nội & JJMO Final',
        twistSummary: 'Mô hình "Kinh thánh" xuất hiện dày đặc nhất ở câu cuối Hình học vào 10 Chuyên: MC·MD = MA² = MH·MO ⇒ Tứ giác CHOD nội tiếp ⇒ Dây tiếp điểm AB chính là tia phân giác trong của góc ∠CHD!',
        statementHtml: `
          <p><b>[Bài toán Tứ giác CHOD kinh điển của Câu hình cuối Tuyển sinh Lớp 10 Chuyên Toán]:</b><br/>
          Từ điểm <code>M</code> nằm ngoài đường tròn <code>(O, R = 9 cm)</code> với <b><code>MO = 15 cm</code></b>, kẻ hai tiếp tuyến <code>MA, MB</code> tới đường tròn (<code>A, B</code> là hai tiếp điểm) và kẻ một cát tuyến không đi qua tâm <code>O</code> cắt <code>(O)</code> tại <code>C</code> và <code>D</code> (<code>C</code> nằm giữa <code>M</code> và <code>D</code>) sao cho <b><code>MC = 8 cm</code></b>. Gọi <code>H</code> là giao điểm của đoạn nối tâm <code>MO</code> với dây tiếp điểm <code>AB</code>.</p>
          <p><b>Câu hỏi:</b> Tính tỉ số hai đoạn thẳng <b><span class="m-inline">${frac('HC','HD')}</span></b> (nhập dưới dạng phân số tối giản <code>a/b</code>)!</p>
        `,
        answerPlaceholder: 'Nhập tỉ số tối giản HC/HD (ví dụ 4/9)...',
        acceptedAnswers: ['4/9'],
        thinkingHtml: `
          <ol>
            <li><b>Chuỗi 3 mắt xích "Thần thánh" của Câu Hình Cuối Chuyên Toán:</b><br/>
            • <i>Mắt xích 1 (Phương tích tiếp tuyến – cát tuyến):</i> <span class="m-inline">MC · MD = MA² = MO² − R² = 15² − 9² = 144 ⇒ MD = 144 / 8 = 18 cm</span>.<br/>
            • <i>Mắt xích 2 (Hệ thức lượng trong <code>△MAO</code> vuông tại <code>A</code> có đường cao <code>AH ⊥ MO</code>):</i> <span class="m-inline">MH · MO = MA²</span>! Bắc cầu được <span class="m-inline">MC · MD = MH · MO ⇒ △MCH ~ △MOD (c.g.c)</span> ⇒ <b>Tứ giác <code>CHOD</code> nội tiếp</b>!<br/>
            • <i>Mắt xích 3 (Góc nội tiếp + Tam giác cân <code>△OCD</code> biến <code>HB</code> thành phân giác!):</i> <span class="m-inline">∠MHC = ∠MDO = ∠OCD = ∠OHD</span>! Vì <code>HM ⊥ HB</code> nên hai góc phụ với hai góc bằng nhau <span class="m-inline">∠MHC = ∠OHD</span> chính là <span class="m-inline">∠BHC = ∠BHD</span> ⇒ <b><code>HB</code> là phân giác trong của <code>∠CHD</code></b> (và <code>HM</code> là phân giác ngoài!) ⇒ Theo định lý đường phân giác: <span class="m-inline">HC / HD = MC / MD</span>!</li>
          </ol>
        `,
        hints: [
          'Bước 1: Trong tam giác vuông <code>△MAO</code> (<code>∠MAO = 90°</code>, <code>OA = 9, MO = 15</code>), tính được ngay tiếp tuyến <span class="m-inline">MA² = 15² − 9² = 144</span> (<code>MA = 12</code>). Từ phương tích cát tuyến <code>MC · MD = MA² = 144</code> với <code>MC = 8</code>, tìm được <code>MD = 18 cm</code>! (Kiểm tra tồn tại cát tuyến không qua tâm: <code>MO − R = 6 &lt; MC = 8 &lt; 12 = MA</code> ✓!).',
          'Bước 2: Vì <code>MA = MB</code> và <code>OA = OB</code> nên <code>MO ⊥ AB</code> tại <code>H</code>. Hệ thức lượng trong <code>△MAO</code> vuông tại <code>A</code> cho <code>MH · MO = MA²</code>! Kết hợp Bước 1 suy ra <code>MC · MD = MH · MO ⇒ △MCH ~ △MOD (c.g.c)</code> ⇒ Tứ giác <b><code>CHOD</code> nội tiếp</b>!',
          'Bước 3: Từ <code>△MCH ~ △MOD</code> và <code>△OCD</code> cân tại <code>O</code>: <code>∠MHC = ∠MDO = ∠OCD = ∠OHD</code> (góc nội tiếp cùng chắn cung <code>OC</code> của đường tròn ngoại tiếp <code>CHOD</code>)! Vì <code>HB ⊥ MO</code> tại <code>H</code> nên <code>HB</code> là tia phân giác trong và <code>HM</code> là tia phân giác ngoài của <code>△HCD</code> (hoặc dùng thẳng tỉ số đồng dạng hai tam giác <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC</code> để rút <code>HC / HD</code>)!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Kiểm tra điều kiện tồn tại hình &amp; tính <code>MA, MD</code>):</b> Trong <code>△MAO</code> vuông tại <code>A</code> (<span class="m-inline">OA = 9, MO = 15</span>), theo Pythagore có <span class="m-inline">MA² = 15² − 9² = 144 ⇒ MA = 12 cm</span>. Vì <span class="m-inline">MO − R = 6 &lt; MC = 8 &lt; 12 = MA</span> nên cát tuyến <code>MCD</code> hoàn toàn tồn tại và không đi qua tâm <code>O</code>. Từ <code>△MAC ~ △MDA (g.g)</code> có:</p>
          <div class="math-block">MC · MD = MA² = 144 &nbsp;⇒&nbsp; MD = ${frac('144','8')} = 18 cm</div>
          <p><b>Bước 2 (Chứng minh <code>△MCH ~ △MOD</code> và <code>△MDH ~ △MOC</code>):</b> Do <code>MA = MB</code> và <code>OA = OB</code> nên <code>MO</code> là trung trực của <code>AB</code> ⇒ <span class="m-inline">AH ⊥ MO</span> tại <code>H</code>. Hệ thức lượng trong <code>△MAO</code> vuông tại <code>A</code> cho <span class="m-inline">MH · MO = MA²</span>. Bắc cầu với Bước 1 thu được:</p>
          <div class="math-block">MC · MD = MH · MO &nbsp;⇔&nbsp; ${frac('MC','MO')} = ${frac('MH','MD')}</div>
          <p>Kết hợp góc <code>∠CMO</code> chung suy ra <b><code>△MCH ~ △MOD (c.g.c)</code></b>! Viết lại chính đẳng thức tích đó dưới dạng <span class="m-inline">${frac('MD','MO')} = ${frac('MH','MC')}</span> kèm góc <code>∠DMO</code> chung, ta có đồng thời <b><code>△MDH ~ △MOC (c.g.c)</code></b>!</p>
          <p><b>Bước 3 (Rút tỉ số <code>HC / HD</code> trong 2 dòng siêu gọn nhờ <code>OC = OD = R</code>!):</b><br/>
          • Từ <code>△MCH ~ △MOD</code>: <span class="m-inline">${frac('HC','OD')} = ${frac('MC','MO')} ⇒ HC = ${frac('MC · R','MO')}</span>.<br/>
          • Từ <code>△MDH ~ △MOC</code>: <span class="m-inline">${frac('HD','OC')} = ${frac('MD','MO')} ⇒ HD = ${frac('MD · R','MO')}</span>.<br/>
          Chia vế theo vế (triệt tiêu sạch <code>R</code> và <code>MO</code>!): <span class="m-inline">${frac('HC','HD')} = ${frac('MC','MD')} = ${frac('8','18')} = <b>${frac('4','9')}</b></span>!</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Tứ Giác Nội Tiếp <code>CHOD</code> &amp; Định Lý Đường Phân Giác Ngoài — Bổ Đề Kinh Điển Chuyên Toán!):</b><br/>
          • Từ <code>△MCH ~ △MOD</code> suy ra <span class="m-inline">∠MHC = ∠MDO</span>, chứng tỏ tứ giác <b><code>CHOD</code> nội tiếp</b>.<br/>
          • Trong đường tròn ngoại tiếp tứ giác <code>CHOD</code>, hai góc nội tiếp cùng chắn cung <code>OC</code> bằng nhau: <span class="m-inline">∠OHD = ∠OCD</span>. Mà <code>△OCD</code> cân tại <code>O</code> (<code>OC = OD = R</code>) nên <span class="m-inline">∠OCD = ∠ODC = ∠MDO</span>. Bắc cầu thu được <span class="m-inline">∠MHC = ∠OHD</span>!<br/>
          • Gọi <code>I = AB ∩ CD</code>: vì <span class="m-inline">HI ⊥ MO</span> tại <code>H</code> nên <span class="m-inline">∠IHC = 90° − ∠MHC = 90° − ∠OHD = ∠IHD</span> ⇒ <b><code>HI</code> là tia phân giác trong</b> và <b><code>HM</code> là tia phân giác ngoài</b> tại đỉnh <code>H</code> của <code>△HCD</code>!<br/>
          • Áp dụng Định lý đường phân giác ngoài <code>HM</code> của <code>△HCD</code>: <span class="m-inline">${frac('HC','HD')} = ${frac('MC','MD')} = ${frac('8','18')} = <b>${frac('4','9')}</b></span>!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy nhầm tỉ số đồng dạng HC / OD = MH / MD cho ra căn thức thay vì cặp đôi đồng dạng kép!</div>Nhìn Bước 3 của Cách 1: rất nhiều thí sinh chỉ xét 1 cặp <code>△MCH ~ △MOD</code> rồi hì hục tính riêng <code>HC</code> theo định lý Cosin! Bí quyết 10 giây là viết đảo lại cùng đẳng thức <code>MC·MD = MH·MO</code> để lấy <b>cặp đồng dạng kép</b> (<code>△MCH ~ △MOD</code> VÀ <code>△MDH ~ △MOC</code>): vì <code>OD = OC = R</code>, chia hai tỉ số khử sạch <code>R / MO</code> ra thẳng <span class="m-inline">HC / HD = MC / MD</span>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>4/9</b> (<span class="m-inline">HC / HD = MC / MD = 8 / 18 = 4/9</span>; đồng thời <span class="m-inline">IC / ID = HC / HD = 4/9</span> tạo hàng điểm điều hòa <code>(M, I; C, D) = −1</code>!).`
      }
    },

    // ========================================================================
    // 416 (LỚP 9): POWER ROUND — MÃ SỬA LỖI VŨ TRỤ HAMMING(7,4) & ĐÓNG GÓI CẦU
    // ========================================================================
    {
      id: 416,
      grade: 9,
      code: 'Lớp 9 • Dạng 16',
      stars: 5,
      isRecent2026: true,
      contestRegion: 'cs_intl',
      contestYear: 2026,
      shortTitle: 'Power Round: Mã Vũ Trụ Hamming(7, 4)',
      title: 'Lớp 9 – Power Round Toán – Tin (HMMT / BMT / ARML & ZIO): Mã Tự Sửa Lỗi Tàu Vũ Trụ Hamming(7, 4) & Bẫy Đóng Gói Cầu',
      topic: 'Power Round: Mã sửa lỗi Hamming(7,4) & Thông tin',
      exam: 'HMMT / BMT / ARML Power Round (Mỹ) & ZIO Ấn Độ',
      vizId: 'g9_hammingcode',
      vizTitle: '3 Vòng Tròn Venn Mã Hamming(7, 4): Nhấp Lật Bất Kỳ Bit Nào Để Xem Syndrome Nhị Phân Tự Động Bắt Trúng Vị Trí Lỗi!',
      vizGuideHtml: 'Nhấp vào bất kỳ ô nào trong 7 bit <code>b₁..b₇</code> để giả lập tia vũ trụ bắn lật bit: 3 vòng kiểm tra chẵn lẻ <code>(s₄, s₂, s₁)</code> sẽ tự động ghép thành đúng địa chỉ thập phân của bit bị hỏng!',
      statementHtml: `
        <p><b>[Chuyên đề Power Round Toán – Tin nổi tiếng nhất tại HMMT (Harvard–MIT) &amp; BMT (Berkeley)]:</b><br/>
        Tàu thám hiểm Sao Hỏa truyền một số tự nhiên 4-bit dữ liệu <span class="m-inline">D = (d₁d₂d₃d₄)₂</span> về Trái Đất bằng khung mã tự sửa lỗi <b><code>Hamming(7, 4)</code></b> gồm 7 bit <span class="m-inline">(b₁, b₂, b₃, b₄, b₅, b₆, b₇)</span>:</p>
        <ul>
          <li>4 bit dữ liệu đặt ở các vị trí không phải lũy thừa của 2: <span class="m-inline">b₃ = d₁, &nbsp; b₅ = d₂, &nbsp; b₆ = d₃, &nbsp; b₇ = d₄</span>.</li>
          <li>3 bit kiểm tra chẵn đặt ở vị trí <code>1, 2, 4</code> sao cho cả 3 nhóm tổng đều là <b>số chẵn</b>:<br/>
          &nbsp;&nbsp;• Nhóm 1 (địa chỉ có bit 1): <span class="m-inline">b₁ + b₃ + b₅ + b₇ ≡ 0 (mod 2)</span>;<br/>
          &nbsp;&nbsp;• Nhóm 2 (địa chỉ có bit 2): <span class="m-inline">b₂ + b₃ + b₆ + b₇ ≡ 0 (mod 2)</span>;<br/>
          &nbsp;&nbsp;• Nhóm 4 (địa chỉ có bit 4): <span class="m-inline">b₄ + b₅ + b₆ + b₇ ≡ 0 (mod 2)</span>.</li>
        </ul>
        <p>Do nhiễu tia vũ trụ, <b>tối đa 1 bit</b> trong khung 7 bit bị đảo ngược (<code>0 ↔ 1</code>), và trạm mặt đất thu được chuỗi 7 bit: <b><code>1 0 1 0 0 0 1</code></b> (theo thứ tự từ <code>b₁</code> đến <code>b₇</code>).</p>
        <p><b>Câu hỏi:</b> Hãy xác định và sửa lại bit bị lỗi, sau đó tính <b>giá trị thập phân</b> của số dữ liệu 4-bit gốc <span class="m-inline">D = (b₃b₅b₆b₇)₂</span> mà tàu đã gửi!</p>
      `,
      answerPlaceholder: 'Nhập giá trị thập phân của 4 bit dữ liệu gốc sau khi sửa lỗi...',
      acceptedAnswers: ['13'],
      hints: [
        'Gán chuỗi thu được vào 7 vị trí: <code>b₁=1, b₂=0, b₃=1, b₄=0, b₅=0, b₆=0, b₇=1</code>! Hãy tính số dư chia 2 (gọi là 3 bit Syndrome <code>s₁, s₂, s₄</code>) của cả 3 nhóm kiểm tra!',
        'Kiểm tra từng nhóm: Nhóm 1 (<code>b₁+b₃+b₅+b₇ = 1+1+0+1 = 3</code> lẻ ⇒ <code>s₁ = 1</code>); Nhóm 2 (<code>b₂+b₃+b₆+b₇ = 0+1+0+1 = 2</code> chẵn ⇒ <code>s₂ = 0</code>); Nhóm 4 (<code>b₄+b₅+b₆+b₇ = 0+0+0+1 = 1</code> lẻ ⇒ <code>s₄ = 1</code>)!',
        'Phép màu của Richard Hamming: bit bị hỏng nằm trong Nhóm 1 và Nhóm 4 nhưng KHÔNG nằm trong Nhóm 2 ⇒ Địa chỉ của bit bị hỏng chính là <code>4×s₄ + 2×s₂ + 1×s₁ = 4(1) + 2(0) + 1(1) = 5</code> (tức bit <code>b₅</code> bị lật)! Hãy lật lại <code>b₅</code> từ <code>0 → 1</code> rồi đổi 4 bit dữ liệu <code>(b₃, b₅, b₆, b₇)</code> sang thập phân!'
      ],
      hintHtml: '<b>Gợi ý Socratic:</b> Tính 3 bit kiểm tra <code>(s₄, s₂, s₁) = (1, 0, 1)₂ = 5</code> ⇒ Chính bit thứ <code>5</code> (<code>b₅</code>) bị lỗi! Lật <code>b₅: 0 → 1</code> rồi đọc <code>(b₃b₅b₆b₇)₂</code>!',
      thinkingHtml: `
        <ol>
          <li><b>Động cơ thiên tài của Richard Hamming (1950):</b> Tại sao Nhóm 1 kiểm tra các vị trí <code>{1, 3, 5, 7}</code>, Nhóm 2 kiểm tra <code>{2, 3, 6, 7}</code>, Nhóm 4 kiểm tra <code>{4, 5, 6, 7}</code>? Bởi vì viết chỉ số vị trí <code>j ∈ {1..7}</code> dưới dạng nhị phân 3-bit <span class="m-inline">(j₄ j₂ j₁)₂</span>: vị trí <code>j</code> có mặt trong Nhóm 1 khi <span class="m-inline">j₁ = 1</span>, trong Nhóm 2 khi <span class="m-inline">j₂ = 1</span>, trong Nhóm 4 khi <span class="m-inline">j₄ = 1</span>!</li>
          <li><b>Hệ quả:</b> Khi duy nhất bit <span class="m-inline">bⱼ</span> bị lật, nó chỉ làm sai đúng những nhóm có chứa <code>j</code>, khiến bộ ba báo lỗi <span class="m-inline">(s₄s₂s₁)₂</span> đánh vần ra trực tiếp con số <code>j</code> (và nếu không có lỗi nào thì <span class="m-inline">000₂ = 0</span>)!</li>
        </ol>
      `,
      trapHtml: `<div class="trap-title">⚠ Hai lỗi rất hay vấp: Quên lật sửa bit b₅ (đọc thẳng 1001₂ = 9!), hoặc ghép nhầm thứ tự Syndrome (s₁s₂s₄) thay vì (s₄s₂s₁)!</div>1) Nếu chưa sửa lỗi mà rút luôn <code>(b₃, b₅, b₆, b₇) = 1001₂ = 9</code> là đọc đúng vào bit vừa bị tia vũ trụ bắn hỏng!<br/>2) Nhóm 4 ứng với trọng số <code>4</code>, Nhóm 2 ứng với trọng số <code>2</code>, Nhóm 1 ứng với trọng số <code>1</code> nên địa chỉ vị trí lỗi phải là <span class="m-inline">S = 4s₄ + 2s₂ + s₁ = 4(1) + 2(0) + 1 = 5</span>!`,
      mindsetHtml: `<p><b>Từ Tàu Vũ Trụ Voyager tới Thanh RAM ECC trong Máy Chủ AI:</b> Mã Hamming chính là phát minh khai sinh ngành <i>Lý thuyết Mã hóa Sửa lỗi (Error-Correcting Codes)</i>, hiện đang bảo vệ từng byte bộ nhớ <code>ECC RAM</code> trên các siêu máy tính và vệ tinh GPS khỏi bức xạ vũ trụ!</p>`,
      finalAnswerHtml: `Đáp số: <b>13</b> (Bit lỗi tại vị trí <span class="m-inline">S = (101)₂ = 5</span> ⇒ Sửa <span class="m-inline">b₅: 0 → 1</span> khôi phục khung sạch <code>1010101</code> có dữ liệu <span class="m-inline">(b₃b₅b₆b₇)₂ = 1101₂ = 13</span>).`,
      solutions: [
        {
          tab: 'Cách 1: Giải mã Địa chỉ Syndrome Nhị phân ★',
          title: 'Tính 3 bit kiểm tra (s₄, s₂, s₁) chỉ đích danh bit lỗi #5 trong 10 giây',
          bodyHtml: `
            <p><b>Bước 1 (Tính 3 bit kiểm tra Syndrome trên chuỗi nhận được <code>b₁..b₇ = 1 0 1 0 0 0 1</code>):</b></p>
            <ul>
              <li><span class="m-inline">s₁ = (b₁ + b₃ + b₅ + b₇) mod 2 = (1 + 1 + 0 + 1) mod 2 = 1</span> (Nhóm 1 bị lẻ → báo lỗi!).</li>
              <li><span class="m-inline">s₂ = (b₂ + b₃ + b₆ + b₇) mod 2 = (0 + 1 + 0 + 1) mod 2 = 0</span> (Nhóm 2 vẫn chẵn → sạch!).</li>
              <li><span class="m-inline">s₄ = (b₄ + b₅ + b₆ + b₇) mod 2 = (0 + 0 + 0 + 1) mod 2 = 1</span> (Nhóm 4 bị lẻ → báo lỗi!).</li>
            </ul>
            <p><b>Bước 2 (Xác định vị trí bit lỗi &amp; sửa lỗi):</b> Vì có ít nhất một nhóm lẻ nên chắc chắn có đúng 1 bit bị lật tại vị trí <code>j</code>. Do <code>j</code> thuộc Nhóm 4 (<span class="m-inline">s₄ = 1</span>), không thuộc Nhóm 2 (<span class="m-inline">s₂ = 0</span>) và thuộc Nhóm 1 (<span class="m-inline">s₁ = 1</span>), biểu diễn nhị phân của <code>j</code> là <span class="m-inline">(101)₂</span>:</p>
            <div class="math-block">j = 4·s₄ + 2·s₂ + 1·s₁ = 4(1) + 2(0) + 1(1) = 5 &nbsp;⇒&nbsp; Bit  b₅  bị đảo!</div>
            <p>Đảo ngược <span class="m-inline">b₅</span> từ <code>0 → 1</code>, ta khôi phục từ mã gốc sạch 100% là <code>1 0 1 0 1 0 1</code> (kiểm tra lại cả 3 nhóm đều có tổng bằng 2 chẵn ✓).</p>
            <p><b>Bước 3 (Trích xuất 4 bit dữ liệu):</b> <span class="m-inline">D = (b₃b₅b₆b₇)₂ = 1101₂ = 8 + 4 + 0 + 1 = <b>13</b></span>.</p>
          `
        },
        {
          tab: 'Cách 2: Giao của 3 Vòng Tròn Sơ Đồ Venn',
          title: 'Phương pháp trực quan không cần công thức nhị phân: Lọc giao điểm trên 3 vòng tròn Venn!',
          bodyHtml: `
            <p>Vẽ 3 vòng tròn Venn ứng với Nhóm 1 <code>{1, 3, 5, 7}</code>, Nhóm 2 <code>{2, 3, 6, 7}</code> và Nhóm 4 <code>{4, 5, 6, 7}</code>:<br/>
            • Vì Nhóm 1 bị lỗi và Nhóm 4 bị lỗi, phần tử bị hỏng phải thuộc phần giao: <span class="m-inline">{1, 3, 5, 7} ∩ {4, 5, 6, 7} = {5, 7}</span>.<br/>
            • Mặt khác Nhóm 2 <b>không</b> bị lỗi, nên phần tử bị hỏng không thể thuộc <code>{2, 3, 6, 7}</code> (loại số <code>7</code>!).<br/>
            • Vậy duy nhất vị trí <b><code>#5</code> (<code>b₅</code>)</b> bị hỏng! Sửa <code>b₅ = 1</code> cho dữ liệu <code>(b₃, b₅, b₆, b₇) = (1, 1, 0, 1)₂ = <b>13</b></code>!</p>
          `
        },
        {
          tab: 'Cách 3: Khoảng cách Hamming cực tiểu tới Từ mã hợp lệ',
          title: 'Chứng minh tính duy nhất của việc sửa lỗi 1 bit nhờ khoảng cách d_min = 3',
          bodyHtml: `
            <p>Mọi hai từ mã hợp lệ khác nhau trong <code>Hamming(7, 4)</code> luôn khác nhau ở <b>ít nhất <code>3</code> vị trí bit</b> (vì một véc-tơ dữ liệu khác 0 có Syndrome bằng 0 không thể có trọng số 1 hay 2: hai cột địa chỉ 3-bit phân biệt cộng XOR không bao giờ bằng <code>000</code>!). Theo Bất đẳng thức Tam giác cho khoảng cách Hamming, không thể có hai từ mã hợp lệ cùng cách chuỗi thu được <code>1010001</code> một khoảng <code>≤ 1</code> bit! Do từ mã <code>1010101</code> (ứng với dữ liệu <code>1101₂ = <b>13</b></code>) thỏa cả 3 phương trình chẵn và chỉ khác <code>1010001</code> đúng 1 bit tại <code>b₅</code>, đó chắc chắn là từ mã duy nhất đã gửi!</p>
          `
        }
      ],
      exam2: {
        title: 'Đề 2 (HMMT / ARML Power Round): Bất Đẳng Thức Đóng Gói Cầu Hamming — Khung 15 Bit Chứa Tối Đa Mấy Bit Dữ Liệu Tự Sửa 1 Lỗi?',
        exam: 'HMMT / ARML Power Round (Sphere-Packing Bound)',
        twistSummary: 'Hình học trong không gian nhị phân 15 chiều {0, 1}¹⁵: Mỗi từ mã chiếm một "quả cầu bán kính 1" gồm 1 + 15 = 16 đỉnh rời nhau ⇒ Số bit dữ liệu tối đa là 15 − 4 = 11 (Mã hoàn hảo Hamming(15, 11))!',
        statementHtml: `
          <p>Các kỹ sư thiết kế một giao thức truyền tin gồm các từ mã nhị phân có tổng độ dài <b><code>n = 15</code> bit</b> để truyền đi <code>k</code> bit dữ liệu gốc (tức bộ mã gồm đúng <span class="m-inline">2ᵏ</span> từ mã phân biệt, mỗi từ mã ứng với một thông điệp <code>k</code>-bit), sao cho bộ mã luôn <b>tự phát hiện và sửa chính xác mọi lỗi đơn 1 bit</b> (hoặc không có lỗi).</p>
          <p><b>Câu hỏi:</b> Giá trị nguyên <b>lớn nhất có thể</b> của số bit dữ liệu <b><code>k</code></b> bằng bao nhiêu?</p>
        `,
        answerPlaceholder: 'Nhập số bit dữ liệu tối đa k (trong khung 15 bit)...',
        acceptedAnswers: ['11', '11 bit'],
        thinkingHtml: `
          <ol>
            <li><b>Đếm số trạng thái nhận được tương ứng với 1 từ mã ("Quả cầu Hamming bán kính 1"):</b> Một từ mã hợp lệ dài <code>15</code> bit có thể đến đích nguyên vẹn (<code>1</code> trạng thái) hoặc bị lật 1 trong 15 vị trí bit (<code>15</code> trạng thái) ⇒ Mỗi từ mã cần "độc quyền sở hữu" một quả cầu gồm <span class="m-inline">1 + 15 = 16</span> chuỗi 15-bit!</li>
            <li><b>Hai quả cầu không được giao nhau + Xây dựng mã đạt dấu bằng:</b> Để không bị nhầm lẫn khi giải mã, <span class="m-inline">2ᵏ</span> quả cầu (mỗi quả <code>16</code> chuỗi) phải đôi một rời nhau trong tổng không gian <span class="m-inline">2¹⁵</span> chuỗi ⇒ <span class="m-inline">2ᵏ × 16 ≤ 2¹⁵ ⇒ k ≤ 11</span>; sau đó chỉ rõ cách đặt <code>4</code> bit kiểm tra ở vị trí <code>1, 2, 4, 8</code> để chứng minh <code>k = 11</code> thực sự tồn tại!</li>
          </ol>
        `,
        hints: [
          'Tổng số chuỗi nhị phân độ dài 15 bit có thể thu được ở trạm nhận là <span class="m-inline">2¹⁵</span> chuỗi.',
          'Với mỗi từ mã hợp lệ đã gửi đi, có bao nhiêu kết quả thu được phải được giải mã về chính từ mã đó? Gồm <code>1</code> trường hợp không lỗi + <code>15</code> trường hợp lỗi đúng 1 bit ở vị trí <code>1..15</code> = <b><code>16</code> chuỗi</b>!',
          'Để sửa lỗi không nhập nhằng, các cụm <code>16</code> chuỗi của <span class="m-inline">2ᵏ</span> từ mã phải hoàn toàn rời nhau: <span class="m-inline">16 × 2ᵏ ≤ 2¹⁵ ⇔ 2<sup>k+4</sup> ≤ 2¹⁵ ⇒ k ≤ 11</span>! Kiểm tra xem đặt <code>4</code> bit chẵn lẻ ở các vị trí <code>1, 2, 4, 8</code> (mã <code>Hamming(15, 11)</code>) có đạt đúng <code>k = 11</code> không!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh chặn trên <code>k ≤ 11</code> bằng Bất đẳng thức Đóng gói Cầu Hamming):</b> Không gian tất cả các chuỗi nhị phân độ dài <code>15</code> có <span class="m-inline">2¹⁵</span> phần tử. Với mỗi từ mã <span class="m-inline">c</span> trong <span class="m-inline">2ᵏ</span> từ mã của bộ mã, xét "quả cầu đơn vị" <span class="m-inline">B(c, 1)</span> gồm chính <span class="m-inline">c</span> (0 lỗi) và <code>15</code> chuỗi khác <span class="m-inline">c</span> ở đúng 1 vị trí bit (1 lỗi) ⇒ Mỗi quả cầu chứa đúng <span class="m-inline">1 + 15 = 16 = 2⁴</span> chuỗi.</p>
          <p>Để bộ mã sửa được chắc chắn mọi lỗi 1 bit, không được có chuỗi nhận nào nằm chung trong hai quả cầu khác nhau (nếu <span class="m-inline">y ∈ B(c₁, 1) ∩ B(c₂, 1)</span> thì khi nhận <code>y</code> không thể phân biệt đã gửi <span class="m-inline">c₁</span> hay <span class="m-inline">c₂</span>!). Vậy <span class="m-inline">2ᵏ</span> quả cầu phải đôi một rời nhau:</p>
          <div class="math-block">2ᵏ × 16 ≤ 2¹⁵ &nbsp;⇔&nbsp; 2<sup>k+4</sup> ≤ 2¹⁵ &nbsp;⇒&nbsp; k + 4 ≤ 15 &nbsp;⇔&nbsp; k ≤ 11</div>
          <p><b>Bước 2 (Xây dựng tường minh mã hoàn hảo <code>Hamming(15, 11)</code> đạt dấu bằng <code>k = 11</code>):</b> Đặt <code>4</code> bit kiểm tra chẵn ở các vị trí lũy thừa của 2 là <code>b₁, b₂, b₄, b₈</code> và đặt <code>11</code> bit dữ liệu tự do vào <code>11</code> vị trí còn lại (<code>3, 5, 6, 7, 9, 10, 11, 12, 13, 14, 15</code>). Mỗi bit kiểm tra <span class="m-inline">b<sub>2ⁱ</sub></span> được tính duy nhất làm chẵn tổng các vị trí có bit thứ <code>i</code> bằng 1 trong biểu diễn nhị phân 4-bit (<code>0001₂..1111₂</code>). Khi có 1 bit thứ <code>j</code> (<code>1 ≤ j ≤ 15</code>) bị lỗi, 4 bit Syndrome <span class="m-inline">(s₈s₄s₂s₁)₂</span> cho ra chính xác địa chỉ <code>j</code> (còn <code>0000₂</code> là không lỗi)! Vậy <span class="m-inline">k<sub>max</sub> = <b>11</b></span>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Nguyên Lý Dirichlet Trên Số Trạng Thái Thông Tin Của <code>r = 15 − k</code> Bit Kiểm Tra!):</b><br/>
          • Gọi <span class="m-inline">r = 15 − k</span> là số bit dư thừa (bit kiểm tra) gắn thêm vào <code>k</code> bit dữ liệu. Khi bộ giải mã kiểm tra tính nhất quán giữa dữ liệu và <code>r</code> bit kiểm tra, nó thu được một mã chẩn đoán lỗi (Syndrome) dài <code>r</code> bit — chỉ có tối đa <span class="m-inline">2ʳ</span> giá trị chẩn đoán khác nhau!<br/>
          • Trong khi đó, có tất cả <b><code>1 + 15 = 16</code> kịch bản cần phân biệt tách bạch</b> (1 kịch bản "Không có bit nào lỗi" + 15 kịch bản "Bit thứ <code>j</code> bị lỗi" với <code>j = 1..15</code>).<br/>
          • Theo Nguyên lý Dirichlet, để 16 kịch bản không bị trùng mã chẩn đoán thì bắt buộc <span class="m-inline">2ʳ ≥ 16 ⇔ r ≥ 4 ⇔ k = 15 − r ≤ <b>11</b></span> (và đạt dấu bằng với 4 phương trình chẵn lẻ tuyến tính độc lập của mã Hamming)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy quên kịch bản "0 lỗi" (viết nhầm 2ʳ ≥ 15 thay vì 2ʳ ≥ 15 + 1 = 16)!</div>Với <code>n = 15</code> thì <code>⌈log₂ 15⌉ = 4</code> vẫn vô tình ra <code>r = 4</code>, nhưng nếu đề đổi thành <b><code>n = 16</code> bit</b>: viết nhầm <span class="m-inline">2ʳ ≥ 16 ⇒ r = 4</span> sẽ <b>SAI NGAY</b> vì cần phân biệt <code>16 + 1 = 17</code> kịch bản (bắt buộc <span class="m-inline">2ʳ ≥ 17 ⇒ r ≥ 5</span>)! Luôn nhớ cộng <code>+ 1</code> cho trạng thái không có lỗi!`,
        finalAnswerHtml: `Đáp số Đề 2: <b>k = 11 bit dữ liệu</b> (Mã hoàn hảo <code>Hamming(15, 11)</code> với 4 bit kiểm tra lát kín 100% không gian <span class="m-inline">16 × 2¹¹ = 2¹⁵</span>!).`
      },
      exam3: {
        title: 'Đề 3 (ZIO Ấn Độ & Bẫy Cận Đóng Gói Cầu): Trong 32 Xâu 5-Bit, Chọn Được Nhiều Nhất Mấy Xâu Đôi Một Khác Nhau ≥ 3 Bit?',
        exam: 'ZIO (Ấn Độ), HMMT Combinatorics & Plotkin Bound',
        isRecent2026: true,
        contestRegion: 'cs_intl',
        contestYear: 2025,
        twistSummary: 'Đòn phản biện sâu sắc nhất chuyên đề: Cận đóng gói cầu Hamming cho ⌊32 / (1 + 5)⌋ = 5 xâu, nhưng Đếm hai cách (Plotkin) + Bất biến Chẵn lẻ Tam giác chứng minh 5 xâu là BẤT KHẢ THI — cực đại thực sự là 4!',
        statementHtml: `
          <p><i>Khoảng cách Hamming</i> giữa hai xâu nhị phân cùng độ dài là số vị trí cột mà hai xâu đó có bit khác nhau (ví dụ <code>00111</code> và <code>11001</code> khác nhau ở các vị trí 1, 2, 3, 4 nên có khoảng cách bằng <code>4</code>).</p>
          <p><b>Câu hỏi:</b> Từ tập hợp <span class="m-inline">2⁵ = 32</span> xâu nhị phân độ dài <b><code>5</code> bit</b>, ta có thể chọn ra một tập con gồm <b>nhiều nhất bao nhiêu xâu</b> sao cho hai xâu bất kỳ trong tập con luôn có khoảng cách Hamming <b>từ <code>3</code> trở lên</b>?</p>
        `,
        answerPlaceholder: 'Nhập số lượng xâu 5-bit tối đa chọn được...',
        acceptedAnswers: ['4', '4 xau', '4 xâu'],
        thinkingHtml: `
          <ol>
            <li><b>Cảnh báo Cạm bẫy Cận Đóng gói Cầu <code>⌊32 / 6⌋ = 5</code>:</b> Mỗi quả cầu bán kính 1 ở 5-bit có <code>1 + 5 = 6</code> xâu; lấy <code>32 ÷ 6 = 5</code> dư 2 chỉ cho biết <code>M ≤ 5</code> — hoàn toàn <b>chưa chứng minh 5 quả cầu nhét vừa</b> mà không đụng nhau!</li>
            <li><b>Đếm bằng hai cách trên Bảng <code>5 × 5</code> (Kỹ thuật Plotkin) + Bất biến Chẵn lẻ Tam giác:</b> Giả sử chọn được <code>5</code> xâu (có <span class="m-inline">C(5,2) = 10</span> cặp xâu, tổng khoảng cách <code>≥ 10 × 3 = 30</code>). Trong mỗi cột 5 bit, số cặp khác bit là <i>(số bit 0) × (số bit 1) ≤ 2 × 3 = 6</i> ⇒ Tổng trên 5 cột <code>≤ 5 × 6 = 30</code>! Dấu bằng ép <b>mọi cặp đều phải có khoảng cách ĐÚNG BẰNG 3</b> — mâu thuẫn ngay với tính chẵn của <span class="m-inline">d(u,v) + d(v,w) + d(w,u) ≠ 9</span>!</li>
          </ol>
        `,
        hints: [
          'Cẩn thận: nếu bạn chỉ lấy <code>⌊2⁵ / (1 + 5)⌋ = ⌊32 / 6⌋ = 5</code> thì bạn vừa sập bẫy lớn nhất bài này! Hãy thử tìm 4 xâu trước (ví dụ xuất phát từ <code>00000</code>, các xâu kia phải có <code>≥ 3</code> bit 1 như <code>00111, 11001, 11110</code> — kiểm tra cả 6 cặp đều có khoảng cách <code>≥ 3</code> ✓!). Liệu có thể nhét thêm xâu thứ 5 không?',
          'Giả sử phản chứng chọn được <code>5</code> xâu xếp thành bảng 5 hàng × 5 cột. Tổng khoảng cách của cả <span class="m-inline">C(5, 2) = 10</span> cặp hàng ít nhất là <code>10 × 3 = 30</code>. Mặt khác đếm theo từng cột: một cột có <code>a</code> số 0 và <code>5 − a</code> số 1 chỉ tạo ra <code>a(5 − a) ≤ 2 × 3 = 6</code> cặp khác nhau ⇒ Cả 5 cột cộng lại tối đa là <code>5 × 6 = 30</code>!',
          'Để <code>30 ≤ Tổng ≤ 30</code>, MỌI cặp xâu bắt buộc phải có khoảng cách ĐÚNG BẰNG <code>3</code>! Nhưng xét 3 xâu bất kỳ <code>u, v, w</code>: ở mỗi cột, tổng số lần khác nhau vòng quanh <code>(u≠v) + (v≠w) + (w≠u)</code> luôn bằng <code>0</code> hoặc <code>2</code> (CHẴN!), sao cộng 5 cột lại ra <code>3 + 3 + 3 = 9</code> (LẺ) được?!'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh không thể chọn được <code>5</code> xâu bằng Đếm hai cách &amp; Chẵn lẻ):</b> Giả sử phản chứng tồn tại tập <code>C</code> gồm <code>5</code> xâu 5-bit có khoảng cách đôi một <span class="m-inline">d(u, v) ≥ 3</span>. Xếp 5 xâu thành bảng <code>5</code> hàng × <code>5</code> cột và tính tổng khoảng cách <code>T</code> của tất cả <span class="m-inline">${binom(5,2)} = 10</span> cặp hàng theo hai cách:</p>
          <ul>
            <li><b>Theo cặp hàng:</b> Mỗi cặp trong 10 cặp có <span class="m-inline">d(u, v) ≥ 3 ⇒ T ≥ 10 × 3 = 30</span>.</li>
            <li><b>Theo từng cột:</b> Nếu cột thứ <code>j</code> có <span class="m-inline">aⱼ</span> bit <code>0</code> và <span class="m-inline">5 − aⱼ</span> bit <code>1</code> (<span class="m-inline">0 ≤ aⱼ ≤ 5</span>), số cặp hàng khác bit ở cột <code>j</code> là <span class="m-inline">aⱼ(5 − aⱼ) ≤ 2 × 3 = 6</span> ⇒ Cộng cả 5 cột: <span class="m-inline">T ≤ 5 × 6 = 30</span>.</li>
          </ul>
          <p>Từ <span class="m-inline">30 ≤ T ≤ 30</span> suy ra dấu bằng phải xảy ra ở tất cả các cặp, nghĩa là <b>mọi cặp xâu đều có khoảng cách đúng bằng <code>3</code></b>! Tuy nhiên xét 3 xâu bất kỳ <span class="m-inline">u, v, w ∈ C</span>: tại mỗi cột <code>j</code>, ba bit <span class="m-inline">(uⱼ, vⱼ, wⱼ)</span> hoặc bằng nhau cả ba (đóng góp <code>0</code> cặp khác nhau), hoặc có hai bit giống nhau và một bit khác (đóng góp đúng <code>2</code> cặp khác nhau). Cộng trên 5 cột suy ra <span class="m-inline">d(u, v) + d(v, w) + d(w, u)</span> <b>luôn là một số CHẴN</b>, mâu thuẫn trực tiếp với <span class="m-inline">3 + 3 + 3 = 9</span> (số lẻ)! Vậy <span class="m-inline">|C| ≤ 4</span>.</p>
          <p><b>Bước 2 (Chỉ ra tập <code>4</code> xâu tường minh đạt dấu bằng):</b> Chọn 4 xâu:</p>
          <div class="math-block">C = { 00000, &nbsp; 00111, &nbsp; 11001, &nbsp; 11110 }</div>
          <p>Kiểm tra cả 6 cặp khoảng cách: <span class="m-inline">d(00000, 00111)=3</span>, <span class="m-inline">d(00000, 11001)=3</span>, <span class="m-inline">d(00000, 11110)=4</span>, <span class="m-inline">d(00111, 11001)=4</span>, <span class="m-inline">d(00111, 11110)=3</span>, <span class="m-inline">d(11001, 11110)=3</span> (đều <code>≥ 3</code> ✓!). Vậy số xâu tối đa là <b>4 xâu</b>.</p>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Phép Tịnh Tiến Đưa 1 Xâu Về <code>00000</code> &amp; Nguyên Lý Dirichlet Trên Số Bit 1!):</b><br/>
          • Phép <code>XOR</code> đồng loạt mọi xâu trong <code>C</code> với một xâu cố định bảo toàn 100% khoảng cách giữa mọi cặp, nên không mất tổng quát giả sử <b><code>c₁ = 00000 ∈ C</code></b>.<br/>
          • Khi đó mọi xâu còn lại trong <code>C</code> phải cách <code>00000</code> ít nhất 3 bit, tức có <b>trọng số (số bit 1) từ <code>3</code> trở lên</b>:<br/>
          &nbsp;&nbsp;– <i>Có tối đa 1 xâu có ≥ 4 bit 1:</i> vì hai xâu bất kỳ thuộc nhóm <code>{4 bit 1, 5 bit 1}</code> trên 5 vị trí chỉ khác nhau tối đa <code>2</code> vị trí (cùng lắm là hai xâu 4 bit 1 có số 0 ở hai chỗ khác nhau như <code>11110</code> và <code>11101</code> chỉ cách nhau <code>2 &lt; 3</code>!).<br/>
          &nbsp;&nbsp;– <i>Có tối đa 2 xâu có đúng 3 bit 1:</i> một xâu 3 bit 1 có đúng <code>2</code> bit 0; muốn hai xâu 3 bit 1 cách nhau <code>≥ 3</code> (tức cách nhau <code>4</code> bit, vì cùng chẵn lẻ trọng số!), hai cặp vị trí số 0 của chúng phải <b>hoàn toàn rời nhau</b>! Trên 5 cột chỉ nhét được tối đa <span class="m-inline">⌊5 / 2⌋ = 2</span> cặp vị trí số 0 rời nhau (ví dụ <code>{1,2}</code> và <code>{3,4}</code>)!<br/>
          • Cộng lại: <span class="m-inline">|C| ≤ 1 (xâu  00000) + 2 (xâu ba bit 1) + 1 (xâu ≥ bốn bit 1) = <b>4 xâu</b></span> (chứng minh ngắn kỷ lục và chỉ thẳng ra cấu hình <code>00000, 00111, 11001, 11110</code>)!</p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Vì sao bài này là "Thuốc thử vàng" phân biệt Học thuộc công thức với Tư duy Toán học sâu?</div>Ở Đề 2 (<code>n = 15 = 2⁴ − 1</code>), cận đóng gói cầu đạt dấu bằng hoàn hảo (Mã hoàn hảo rất hiếm!). Sang Đề 3 (<code>n = 5</code> không có dạng <code>2ʳ − 1</code>), các quả cầu bán kính 1 (kích thước 6) không thể lát khít không gian 32 đỉnh mà để lại các khe hở bắt buộc, khiến số quả cầu nhét được chỉ là <b><code>4</code></b> (<code>4 × 6 = 24 &lt; 32</code>) chứ không phải <code>⌊32/6⌋ = 5</code>!`,
        finalAnswerHtml: `Đáp số Đề 3: <b>4 xâu</b> (Đạt tại <code>{00000, 00111, 11001, 11110}</code>; chứng minh <code>5</code> xâu bất khả thi).`
      },
      exam4: {
        title: 'Đề 4 (Thử Thách Khó Hơn — Bebras & Olympic Tin Học): Lưới Kiểm Tra Chẵn Lẻ 2 Chiều 4×4 Có Bao Nhiêu Mẫu Lỗi 4-Bit Không Bị Phát Hiện?',
        exam: 'Bebras Quốc Tế, ACSL & Olympic Tin Học',
        twistSummary: 'Mã chẵn lẻ 2 chiều (2D Parity Product Code) bắt sống 100% mọi lỗi 1 bit, 2 bit, 3 bit — nhưng bị "mù" trước đúng những mẫu lỗi 4 bit nằm ở 4 đỉnh của một Hình Chữ Nhật!',
        statementHtml: `
          <p>Trong truyền ảnh vệ tinh, người ta xếp 9 bit dữ liệu vào khung <code>3 × 3</code> rồi gắn thêm 1 cột kiểm tra ở bên phải và 1 hàng kiểm tra ở dưới đáy tạo thành một <b>bảng nhị phân <code>4 × 4</code></b> (gồm <code>16</code> ô bit) sao cho <b>tổng các bit trên mỗi hàng (trong 4 hàng) và trên mỗi cột (trong 4 cột) đều là số CHẴN</b>.<br/>
          Khi nhận bảng <code>4 × 4</code>, máy thu chỉ kiểm tra xem cả 4 hàng và cả 4 cột có còn giữ tổng chẵn hay không. Một <i>mẫu lỗi</i> (tập hợp các ô bị đảo bit <code>0 ↔ 1</code> khác rỗng) được gọi là <b>"lọt lưới không bị phát hiện"</b> nếu sau khi các ô đó bị đảo bit, tất cả 4 hàng và 4 cột vẫn đều có tổng chẵn!</p>
          <p><b>Câu hỏi:</b> Một mẫu lỗi khác rỗng "lọt lưới" phải làm đảo ít nhất <code>4</code> ô bit. Hỏi trên bảng <code>4 × 4</code> có tất cả <b>bao nhiêu mẫu lỗi gồm đúng <code>4</code> ô bit</b> lọt lưới không bị phát hiện?</p>
        `,
        answerPlaceholder: 'Nhập số mẫu lỗi 4-bit lọt lưới trên bảng 4×4...',
        acceptedAnswers: ['36', '36 mau', '36 mẫu'],
        thinkingHtml: `
          <ol>
            <li><b>Đặc trưng Hình học của mẫu lỗi "lọt lưới":</b> Một ô bị đảo bit làm đổi tính chẵn lẻ của hàng và cột chứa nó. Muốn tất cả các hàng và các cột vẫn giữ nguyên tổng chẵn, <b>mỗi hàng và mỗi cột phải chứa một SỐ CHẴN (<code>0, 2</code> hoặc <code>4</code>) các ô bị đảo bit</b>!</li>
            <li><b>Với đúng <code>4</code> ô bị đảo bit:</b> Có ít nhất một hàng có ô bị đảo ⇒ Hàng đó phải có <code>2</code> hoặc <code>4</code> ô bị đảo. Nhưng nếu một hàng có cả <code>4</code> ô bị đảo thì mỗi cột trong 4 cột mới chỉ có <code>1</code> ô bị đảo (bị lẻ ở cả 4 cột — phát hiện ngay!). Vậy mọi hàng có lỗi phải có đúng <b><code>2</code> ô lỗi</b> (gồm <code>2</code> hàng như vậy), và hai hàng đó phải đặt 2 ô lỗi trên <b>cùng 2 cột</b> để mỗi cột cũng chẵn (<code>2</code> ô) ⇒ Bốn ô lỗi lập thành <b>4 góc của một Hình chữ nhật</b>!</li>
          </ol>
        `,
        hints: [
          'Một mẫu lỗi lọt lưới khi và chỉ khi trên MỖI hàng (trong 4 hàng) và trên MỖI cột (trong 4 cột), số lượng ô bị đảo bit đều là SỐ CHẴN (<code>0, 2</code> hoặc <code>4</code>)!',
          'Xét một mẫu lỗi gồm đúng <code>4</code> ô bị đảo: liệu có hàng nào chứa cả 4 ô lỗi được không? Nếu 1 hàng chứa cả 4 ô lỗi thì 4 cột mỗi cột chỉ chứa đúng <code>1</code> ô lỗi (lẻ ⇒ bị phát hiện ngay!). Vậy 4 ô lỗi bắt buộc phải chia vào <b><code>2</code> hàng</b>, mỗi hàng có đúng <b><code>2</code> ô lỗi</b>!',
          'Để tất cả các cột cũng chứa chẵn ô lỗi (0 hoặc 2), 2 ô lỗi ở hàng dưới bắt buộc phải nằm thẳng cột với 2 ô lỗi ở hàng trên — tức là 4 ô lỗi chính là giao của <b>2 hàng được chọn và 2 cột được chọn</b>! Có bao nhiêu cách chọn 2 hàng từ 4 hàng và 2 cột từ 4 cột?'
        ],
        solutionHtml: `
          <p><b>Bước 1 (Chứng minh điều kiện cần và đủ "4 góc hình chữ nhật"):</b> Khi đảo bit các ô thuộc tập <code>E</code> (<code>|E| = 4</code>), tổng của một hàng (hoặc một cột) giữ nguyên tính chẵn khi và chỉ khi hàng (hoặc cột) đó chứa một <b>số chẵn</b> phần tử của <code>E</code> (<code>0, 2</code> hoặc <code>4</code>).<br/>
          • Không thể có hàng nào chứa cả <code>4</code> ô của <code>E</code>: vì khi đó mỗi cột trong 4 cột sẽ chứa đúng <code>1</code> ô của <code>E</code> (lẻ → bị phát hiện!).<br/>
          • Do đó mỗi hàng chỉ chứa <code>0</code> hoặc <code>2</code> ô của <code>E</code>; vì tổng là <code>4</code> ô nên phải có đúng <b><code>2</code> hàng</b> mà mỗi hàng chứa <code>2</code> ô của <code>E</code>.<br/>
          • Xét 2 cột chứa 2 ô lỗi của hàng thứ nhất: để mỗi cột này có tổng số ô lỗi chẵn (<code>≥ 2</code>), cả 2 ô lỗi của hàng thứ hai <b>bắt buộc phải nằm trên đúng 2 cột đó</b>! Ngược lại, mọi bộ 4 ô nằm tại giao của 2 hàng phân biệt và 2 cột phân biệt luôn có đúng 2 ô trên mỗi hàng liên quan và 2 ô trên mỗi cột liên quan (lọt lưới 100%!).</p>
          <p><b>Bước 2 (Đếm số hình chữ nhật 4 góc trên lưới <code>4 × 4</code>):</b> Mỗi mẫu lỗi 4-bit lọt lưới tương ứng <code>1 – 1</code> với việc chọn <code>2</code> hàng bất kỳ trong <code>4</code> hàng và chọn <code>2</code> cột bất kỳ trong <code>4</code> cột:</p>
          <div class="math-block">${binom(4,2)} × ${binom(4,2)} = 6 × 6 = <b>36 mẫu lỗi</b></div>
        `,
        secondWayHtml: `
          <p><b>Cách 2 (Đếm Theo Hoán Vị Ghép Cặp Từ Hàng Trên Xuống Hàng Dưới):</b><br/>
          • Chọn cặp 2 hàng chứa lỗi trong 4 hàng: có <span class="m-inline">(4 × 3) ÷ 2 = 6</span> cách chọn cặp hàng <span class="m-inline">(r₁, r₂)</span> với <span class="m-inline">r₁ &lt; r₂</span>.<br/>
          • Trên hàng trên <span class="m-inline">r₁</span>, chọn 2 vị trí ô trong 4 ô để đặt lỗi: có <span class="m-inline">(4 × 3) ÷ 2 = 6</span> cách.<br/>
          • Trên hàng dưới <span class="m-inline">r₂</span>, để bù chẵn cho cả 2 cột vừa bị lẻ ở <span class="m-inline">r₁</span> mà không làm lẻ cột mới nào, chỉ có <b>duy nhất <code>1</code> cách</b> là đặt 2 ô lỗi thẳng ngay dưới 2 ô của <span class="m-inline">r₁</span>!<br/>
          • Theo quy tắc nhân: <span class="m-inline">6 × 6 × 1 = <b>36 mẫu lỗi</b></span>! <i>(Bonus: Trên cả bảng <code>4 × 4</code> cũng có thêm lỗi 6-bit dạng chu trình lục giác, 8-bit..., chứng tỏ toàn bộ không gian con các mẫu lỗi lọt lưới có chiều <span class="m-inline">(4−1)(4−1) = 9</span>, tức <span class="m-inline">2⁹ − 1 = 511</span> mẫu lỗi khác rỗng, trong đó bậc nhỏ nhất là 36 mẫu 4-bit này!).</i></p>
        `,
        altMethodAndTrapHtml: `<div class="trap-title">⚠ Bẫy tưởng chỉ có hình chữ nhật các ô KỀ CẠNH nhau (3 × 3 = 9 hình) mới lọt lưới!</div>Hai hàng và hai cột được chọn <b>không hề bắt buộc phải nằm sát cạnh nhau</b>! Ví dụ đảo 4 ô ở 4 góc ngoài cùng của bảng <code>(1,1), (1,4), (4,1), (4,4)</code> vẫn làm Hàng 1 có 2 lỗi, Hàng 4 có 2 lỗi, Cột 1 có 2 lỗi, Cột 4 có 2 lỗi — lọt lưới hoàn toàn! Vì vậy phải là <span class="m-inline">C(4,2) × C(4,2) = 36</span> chứ không phải <code>9</code>!`,
        finalAnswerHtml: `Đáp số Đề 4: <b>36 mẫu lỗi</b> (<span class="m-inline">C(4, 2) × C(4, 2) = 6 × 6 = 36</span> mẫu lỗi 4 góc hình chữ nhật).`
      }
    }
  ];

  // ==========================================================================
  // HỆ THỐNG PHÂN LOẠI CHƯƠNG TRÌNH CHUẨN QUỐC TẾ V15 (64 CHUYÊN ĐỀ = 256 ĐỀ)
  // 6 Trục Chuyên Môn × 5 Trường Phái Toàn Cầu × Thứ Tự Lộ Trình Sư Phạm 1..16 Mỗi Khối
  // ==========================================================================
  window.DOMAIN_CATALOG_V15 = [
    { key: 'num',  order: 1, icon: '①', short: 'Số học',            label: 'Trục 1: Số Học, Đồng Dư & Hệ Đếm' },
    { key: 'alg',  order: 2, icon: '②', short: 'Đại số & Cực trị',  label: 'Trục 2: Đại Số, Dãy Số, Tỉ Lệ & Cực Trị' },
    { key: 'geo',  order: 3, icon: '③', short: 'Hình học 2D/3D',    label: 'Trục 3: Hình Học Phẳng, Đường Tròn & Không Gian 3D' },
    { key: 'comb', order: 4, icon: '④', short: 'Tổ hợp & Bất biến', label: 'Trục 4: Tổ Hợp, Bất Biến Nga & Trò Chơi' },
    { key: 'prob', order: 5, icon: '⑤', short: 'Xác suất & TK',     label: 'Trục 5: Xác Suất, Thống Kê & Kỳ Vọng' },
    { key: 'cs',   order: 6, icon: '⑥', short: 'KHMT & Thuật toán', label: 'Trục 6: Khoa Học Máy Tính & Tư Duy Thuật Toán' }
  ];

  window.TRADITION_CATALOG_V15 = [
    { key: 'us',      flag: 'Mỹ',     short: 'Bắc Mỹ (AMC/MATHCOUNTS/Fryer)', label: 'Bắc Mỹ: AMC 8/10 • AIME • MATHCOUNTS • HMMT • ARML • BAMO-8 • USAMTS • Waterloo Fryer' },
    { key: 'ru_eu',   flag: 'Nga/Âu', short: 'Nga & Châu Âu (Math Circles)', label: 'Vòng Tròn Nga & Châu Âu: Moscow Festival • Fomin • Kvantik • Tournament of Towns • KöMaL • OMJ • JBMO • UKMT • Kangaroo' },
    { key: 'asia',    flag: 'Châu Á', short: 'Châu Á – TBD (JJMO/APMOPS)',   label: 'Châu Á – TBD: JJMO Nhật Bản • APMOPS & SMO Singapore • SASMO • PMWC • IWYMIC • AIMO Úc' },
    { key: 'cs_intl', flag: 'KHMT',   short: 'Tin Học (ACSL/Bebras/ZIO)',     label: 'Khoa Học Máy Tính Trẻ: ACSL Mỹ • Bebras • ZIO Ấn Độ • OUCC Oxford • Waterloo CCC • USACO • Power Round' },
    { key: 'vn',      flag: 'VN',     short: 'Chuyên & HSG Việt Nam',        label: 'Tinh Hoa Việt Nam: Lớp 6 Hà Nội – Amsterdam • Trần Đại Nghĩa • Toán Học Tuổi Trẻ • Vào 10 Chuyên KHTN / SP / Hà Nội / PTNK / Lam Sơn / Phan Bội Châu' }
  ];

  // Map every single archetype (101..116, 201..216, 301..316, 401..416) -> { domain, rank, traditions }
  window.CURRICULUM_TAXONOMY_V15 = {
    // ---- LỚP 6 (16 chuyên đề • 64 đề) ----
    101: { domain: 'num',  rank: 1,  traditions: ['us', 'vn'] },
    105: { domain: 'num',  rank: 2,  traditions: ['us', 'asia', 'vn'] },
    107: { domain: 'num',  rank: 3,  traditions: ['ru_eu', 'us', 'asia'] },
    112: { domain: 'num',  rank: 4,  traditions: ['us', 'cs_intl', 'ru_eu'] },
    102: { domain: 'alg',  rank: 5,  traditions: ['vn', 'us', 'asia'] },
    104: { domain: 'alg',  rank: 6,  traditions: ['us', 'ru_eu', 'vn'] },
    115: { domain: 'alg',  rank: 7,  traditions: ['vn', 'asia'] },
    106: { domain: 'geo',  rank: 8,  traditions: ['us', 'ru_eu', 'vn'] },
    114: { domain: 'geo',  rank: 9,  traditions: ['vn', 'asia'] },
    109: { domain: 'geo',  rank: 10, traditions: ['ru_eu', 'asia', 'us'] },
    110: { domain: 'geo',  rank: 11, traditions: ['ru_eu', 'cs_intl', 'us'] },
    103: { domain: 'comb', rank: 12, traditions: ['us'] },
    108: { domain: 'comb', rank: 13, traditions: ['us'] },
    113: { domain: 'comb', rank: 14, traditions: ['ru_eu'] },
    111: { domain: 'cs',   rank: 15, traditions: ['asia', 'cs_intl', 'ru_eu'] },
    116: { domain: 'cs',   rank: 16, traditions: ['cs_intl', 'us'] },

    // ---- LỚP 7 (16 chuyên đề • 64 đề) ----
    203: { domain: 'alg',  rank: 1,  traditions: ['us', 'vn'] },
    208: { domain: 'alg',  rank: 2,  traditions: ['us'] },
    215: { domain: 'alg',  rank: 3,  traditions: ['us', 'asia'] },
    207: { domain: 'geo',  rank: 4,  traditions: ['us', 'ru_eu'] },
    214: { domain: 'geo',  rank: 5,  traditions: ['asia', 'ru_eu'] },
    211: { domain: 'geo',  rank: 6,  traditions: ['us', 'asia', 'ru_eu', 'cs_intl'] },
    204: { domain: 'geo',  rank: 7,  traditions: ['us'] },
    205: { domain: 'geo',  rank: 8,  traditions: ['us'] },
    209: { domain: 'geo',  rank: 9,  traditions: ['us', 'vn'] },
    210: { domain: 'geo',  rank: 10, traditions: ['us', 'vn'] },
    201: { domain: 'comb', rank: 11, traditions: ['us', 'asia', 'vn'] },
    202: { domain: 'comb', rank: 12, traditions: ['us', 'cs_intl'] },
    212: { domain: 'comb', rank: 13, traditions: ['us', 'asia'] },
    206: { domain: 'comb', rank: 14, traditions: ['ru_eu', 'us', 'vn'] },
    213: { domain: 'comb', rank: 15, traditions: ['ru_eu'] },
    216: { domain: 'cs',   rank: 16, traditions: ['cs_intl', 'us'] },

    // ---- LỚP 8 (16 chuyên đề • 64 đề) ----
    301: { domain: 'num',  rank: 1,  traditions: ['us', 'vn', 'asia'] },
    315: { domain: 'num',  rank: 2,  traditions: ['ru_eu', 'asia', 'vn'] },
    302: { domain: 'num',  rank: 3,  traditions: ['us', 'vn'] },
    305: { domain: 'alg',  rank: 4,  traditions: ['vn', 'us'] },
    303: { domain: 'geo',  rank: 5,  traditions: ['us', 'vn'] },
    310: { domain: 'geo',  rank: 6,  traditions: ['ru_eu', 'us', 'asia'] },
    314: { domain: 'geo',  rank: 7,  traditions: ['us', 'ru_eu'] },
    307: { domain: 'comb', rank: 8,  traditions: ['us', 'cs_intl'] },
    308: { domain: 'comb', rank: 9,  traditions: ['us'] },
    306: { domain: 'comb', rank: 10, traditions: ['ru_eu', 'cs_intl', 'us'] },
    313: { domain: 'comb', rank: 11, traditions: ['ru_eu', 'us'] },
    304: { domain: 'prob', rank: 12, traditions: ['us', 'vn'] },
    312: { domain: 'prob', rank: 13, traditions: ['us'] },
    309: { domain: 'cs',   rank: 14, traditions: ['asia', 'ru_eu', 'us', 'cs_intl'] },
    311: { domain: 'cs',   rank: 15, traditions: ['asia', 'us', 'cs_intl', 'vn'] },
    316: { domain: 'cs',   rank: 16, traditions: ['cs_intl', 'us'] },

    // ---- LỚP 9 (16 chuyên đề • 64 đề) ----
    405: { domain: 'num',  rank: 1,  traditions: ['vn', 'us'] },
    409: { domain: 'num',  rank: 2,  traditions: ['vn', 'ru_eu', 'us'] },
    413: { domain: 'num',  rank: 3,  traditions: ['vn'] },
    401: { domain: 'alg',  rank: 4,  traditions: ['vn', 'us'] },
    410: { domain: 'alg',  rank: 5,  traditions: ['vn', 'us'] },
    412: { domain: 'alg',  rank: 6,  traditions: ['us', 'ru_eu', 'asia', 'vn'] },
    414: { domain: 'alg',  rank: 7,  traditions: ['us'] },
    402: { domain: 'geo',  rank: 8,  traditions: ['us', 'vn'] },
    407: { domain: 'geo',  rank: 9,  traditions: ['us', 'vn'] },
    404: { domain: 'geo',  rank: 10, traditions: ['vn', 'us'] },
    415: { domain: 'geo',  rank: 11, traditions: ['asia', 'ru_eu', 'vn'] },
    408: { domain: 'comb', rank: 12, traditions: ['vn'] },
    406: { domain: 'prob', rank: 13, traditions: ['us', 'cs_intl'] },
    403: { domain: 'cs',   rank: 14, traditions: ['us', 'cs_intl', 'vn'] },
    411: { domain: 'cs',   rank: 15, traditions: ['cs_intl', 'us', 'vn'] },
    416: { domain: 'cs',   rank: 16, traditions: ['cs_intl', 'us'] }
  };

  // Mở rộng Bản đồ Kỳ thi Toàn cầu (8 họ giải thi đấu lớn nhất lứa tuổi 11–15)
  window.US_INTL_CONTEST_GUIDE = [
    {
      region: 'Mỹ • Hệ Cá nhân Chuẩn hóa',
      ages: 'Lớp 6–10 (≤ 15.5 tuổi)',
      name: 'MAA AMC 8 → AMC 10A/B → AIME → USAJMO',
      format: 'AMC 8: 25 câu / 40 phút • AMC 10: 25 câu / 75 phút • AIME: 15 câu điền số 000..999 / 3 giờ • USAJMO: 6 bài chứng minh / 9 giờ',
      signature: 'Đếm phân hoạch, Xác suất hình học, Hệ cơ số, Đa thức, Tỉ số đường tròn & Cực trị tổ hợp.',
      sampleId: 108,
      sampleExam: 1
    },
    {
      region: 'Mỹ • THCS Toàn quốc',
      ages: 'Lớp 6–8 (11–14 tuổi)',
      name: 'MATHCOUNTS (Sprint • Target • Team • Countdown)',
      format: '4 vòng từ Trường → Chapter → State → National (vòng Countdown bấm chuông đối kháng trực tiếp)',
      signature: 'Tỉ lệ & Đòn bẩy nồng độ, Trải phẳng kiến bò 3D, Tia laser phòng gương, Kỳ vọng tuyến tính.',
      sampleId: 205,
      sampleExam: 1
    },
    {
      region: 'Bắc Mỹ • Tự luận Dẫn dắt & Power Round',
      ages: 'Lớp 7–10 (12–16 tuổi)',
      name: 'CEMC Waterloo Fryer • BAMO-8 • USAMTS • HMMT/ARML Power & Relay',
      format: 'Fryer: 4 bài tự luận dẫn dắt (a)→(b)→(c) • BAMO-8: 5 bài chứng minh 4 giờ cho ≤ Lớp 8 • Power Round: khám phá 1 lý thuyết mới',
      signature: 'Biểu diễn Zeckendorf Fibonacci, Dãy Sylvester, Mã vũ trụ Hamming(7,4), Tiếp sức ARML T₁→T₂→T₃.',
      sampleId: 416,
      sampleExam: 1
    },
    {
      region: 'Nga & Đông Âu • Vòng tròn Toán học',
      ages: 'Lớp 6–9 (11–15 tuổi)',
      name: 'Moscow Math Festival • Tournament of Towns • KöMaL • OMJ • JBMO',
      format: 'Tự luận 100% (5–7 bài / 4–5 giờ) hoặc giải vấn đáp từng bước tại Vòng tròn Toán học Moscow / St. Petersburg',
      signature: 'Bất biến chẵn lẻ, Thuật toán xóa bảng, Đơn biến trọng số, Nguyên lý cực hạn, Đồ thị phẳng Euler.',
      sampleId: 313,
      sampleExam: 1
    },
    {
      region: 'Châu Á – Thái Bình Dương',
      ages: 'Lớp 6–9 (11–15 tuổi)',
      name: 'JJMO Nhật Bản • APMOPS & SMO Singapore • PMWC/IWYMIC • AIMO Úc',
      format: 'JJMO: Sơ tuyển 12 câu / 3h + Chung kết 5 bài tự luận / 4h • APMOPS: 30 câu / 2h • AIMO: 8 câu + 2 bài Investigation',
      signature: 'Góc ẩn 45° trên lưới vuông, Cắt ghép cối xay gió, Tứ giác nội tiếp, Tổ hợp thanh thoát không tính cơ bắp.',
      sampleId: 214,
      sampleExam: 1
    },
    {
      region: 'Anh & Châu Âu Mở Rộng',
      ages: 'Lớp 6–10 (11–16 tuổi)',
      name: 'IKMC Kangaroo • UKMT JMC/IMC & JMO (Vương Quốc Anh)',
      format: 'Kangaroo: 24–30 câu phân tầng 3–4–5 điểm • UKMT IMC: 25 câu tư duy sâu → chọn top thi tự luận JMO/IMOK',
      signature: 'Gấp giấy Origami, Xoay khối 3D ⇄ 2D, Nút hiệp sĩ – kẻ nói dối, Số học cấu tạo chữ số.',
      sampleId: 310,
      sampleExam: 1
    },
    {
      region: 'Khoa Học Máy Tính & Thuật Toán Trẻ',
      ages: 'Lớp 6–9 (11–15 tuổi)',
      name: 'ACSL (Mỹ) • Bebras • ZIO (Ấn Độ) • OUCC (Oxford) • Waterloo CCC • USACO',
      format: 'ACSL: 4 vòng thi lý thuyết KHMT trên giấy + lập trình • ZIO: giải tay 3 bộ test thuật toán • CCC/USACO: code tối ưu',
      signature: 'Cổng logic Boole & Bitwise, Ngăn xếp Stack & Hậu tố RPN, Cây tìm kiếm BST, Máy trạng thái DFA, Quy hoạch động.',
      sampleId: 316,
      sampleExam: 1
    },
    {
      region: 'Việt Nam • Tuyển sinh Chuyên & HSG',
      ages: 'Lớp 6 (11 tuổi) & Lớp 9 (15 tuổi)',
      name: 'Lớp 6 Hà Nội – Amsterdam / Trần Đại Nghĩa • Vào 10 Chuyên KHTN / SP / Hà Nội / PTNK / Lam Sơn / Phan Bội Châu',
      format: 'Lớp 6 Ams: 45–60 phút điền đáp số + tự luận tỉ số • Vào 10 Chuyên: 150 phút tự luận chứng minh chặt chẽ 100%',
      signature: 'Tỉ số diện tích cánh bướm không dùng Thales, Phương trình nghiệm nguyên kẹp Δ / đồng bậc, Hình học tứ giác nội tiếp CHOD, Bất biến bảng ô vuông.',
      sampleId: 413,
      sampleExam: 1
    }
  ];

  // ==========================================================================
  // TỦ SÁCH & LỘ TRÌNH TÀI LIỆU TOÁN – TIN THIẾU NIÊN TOÀN CẦU (11–15 TUỔI)
  // ==========================================================================
  window.WORLD_OLYMPIAD_LIBRARY_V15 = [
    {
      id: 'lib_fomin',
      tradition: 'ru_eu',
      grades: [6, 7, 8, 9],
      badge: 'Nga • Kinh điển Số 1 Thế giới • Lớp 6–9',
      title: 'Mathematical Circles (Russian Experience)',
      authors: 'Dmitri Fomin, Sergey Genkin & Ilia Itenberg (AMS)',
      focus: 'Chẵn lẻ, Tổ hợp, Chia hết & Dư, Nguyên lý Dirichlet, Đồ thị, Bất đẳng thức hình học, Bất biến, Trò chơi & Quy nạp.',
      whyGreat: 'Cuốn sách gối đầu giường của mọi học sinh năng khiếu Toán 11–15 tuổi trên toàn cầu: dẫn dắt bằng đối thoại tự nhiên, không nhồi công thức, rèn phản xạ tìm bất biến và dựng phản ví dụ.',
      sampleIds: [113, 213, 306, 313]
    },
    {
      id: 'lib_dorichenko',
      tradition: 'ru_eu',
      grades: [6, 7],
      badge: 'Nga • Vòng tròn Moscow & Kvantik • Lớp 6–7',
      title: 'A Moscow Math Circle & Tuyển Tập Moscow Mathematical Festival (Математический праздник)',
      authors: 'Sergey Dorichenko (MSRI / AMS) & ĐH Lomonosov Moscow + Tạp chí Kvantik',
      focus: '30 tuần bài tập chọn lọc cho trẻ 11–13 tuổi: Cân đồng xu, Lật cốc, Cắt ghép lưới vuông, Suy luận hiệp sĩ – kẻ nói dối, Hình khối 3D.',
      whyGreat: 'Thiết kế riêng cho lứa tuổi đầu THCS: đề bài ngắn, giàu trí tưởng tượng, rèn thói quen không bao giờ kết luận khi chưa xét đủ hai chiều.',
      sampleIds: [111, 113, 206, 214]
    },
    {
      id: 'lib_tot_komal',
      tradition: 'ru_eu',
      grades: [8, 9],
      badge: 'Nga – Hungary – Ba Lan • Tự luận Đông Âu • Lớp 8–9',
      title: 'Tournament of Towns (Junior O/A-Level), KöMaL (Hungary) & OMJ (Ba Lan)',
      authors: 'Nikolai Konstantinov, Viện Toán học Nga, Hội Toán học János Bolyai & Olympic THCS Ba Lan',
      focus: 'Đơn biến thuật toán (Monovariants), Nguyên lý cực hạn, Đồ thị phẳng Euler V−E+F=2, Trục đẳng phương & Bất biến tổ hợp.',
      whyGreat: 'Cầu nối hoàn hảo từ Toán THCS lên Olympic THPT (IMO / Chuyên KHTN): mỗi bài là một khám phá tư duy thực sự.',
      sampleIds: [313, 314, 315, 415]
    },
    {
      id: 'lib_aops',
      tradition: 'us',
      grades: [6, 7, 8, 9],
      badge: 'Mỹ • Hệ thống Giáo trình Chuẩn • Lớp 6–9',
      title: 'Art of Problem Solving (AoPS): Prealgebra → Introduction Series (4 Tập)',
      authors: 'Richard Rusczyk, David Patrick & Mathew Crawford (AoPS)',
      focus: 'Prealgebra (Lớp 6) → Intro to Counting & Probability • Intro to Number Theory • Intro to Algebra • Intro to Geometry (Lớp 7–9).',
      whyGreat: 'Triết lý "Khám phá bài toán trước khi đọc định lý": bao phủ toàn bộ kiến thức nền từ AMC 8, MATHCOUNTS tới AMC 10 và AIME.',
      sampleIds: [101, 202, 302, 402]
    },
    {
      id: 'lib_fryer_bamo',
      tradition: 'us',
      grades: [7, 8, 9],
      badge: 'Canada & Mỹ • Tự luận Dẫn dắt • Lớp 7–9',
      title: 'CEMC Waterloo Fryer (Kho đề chính thức ĐH Waterloo), BAMO-8 & USAMTS',
      authors: 'Centre for Education in Mathematics & Computing (UWaterloo) & Berkeley Math Circle',
      focus: 'Bài toán 3–4 ý dẫn dắt (a)→(b)→(c)→(d), Chứng minh tự luận cho học sinh ≤ Lớp 8 (BAMO-8) và Power Round khám phá chủ đề mới.',
      whyGreat: 'Giúp học sinh quen thi trắc nghiệm nhanh chuyển mượt mà sang cách trình bày lời giải tự luận chặt chẽ, mạch lạc từng bước.',
      sampleIds: [215, 314, 414, 416]
    },
    {
      id: 'lib_jjmo_apmops',
      tradition: 'asia',
      grades: [6, 7, 8, 9],
      badge: 'Nhật Bản – Singapore – Úc • Lớp 6–9',
      title: 'Tuyển Tập JJMO (Nhật Bản), APMOPS / SMO Junior (Singapore) & AIMO (Úc)',
      authors: 'Mathematical Olympiad Foundation of Japan, Hwa Chong Institution & AMT Australia',
      focus: 'Hình học phẳng lưới vuông & gấp giấy Origami, Cắt ghép đẳng tích, Sơ đồ thanh Singapore, Tứ giác nội tiếp & Điều tra quy luật.',
      whyGreat: 'Đề JJMO và APMOPS nổi tiếng thanh lịch: lời giải thường chỉ cần một đường kẻ phụ hoặc một góc nhìn song ánh rất thẩm mỹ.',
      sampleIds: [110, 211, 214, 415]
    },
    {
      id: 'lib_acsl_zio',
      tradition: 'cs_intl',
      grades: [6, 7, 8, 9],
      badge: 'Quốc tế • Khoa Học Máy Tính Thiếu Niên • Lớp 6–9',
      title: 'ACSL Study Wiki (Junior & Intermediate), Bebras Tasks, ZIO (Ấn Độ) & USACO Guide',
      authors: 'American Computer Science League, International Bebras Committee & IARCS India',
      focus: 'Hệ đếm, Đại số Boole & Cổng logic, Ngăn xếp Stack & Biểu thức RPN, Cây nhị phân BST, Otomat DFA, Mã sửa lỗi Hamming, Tham lam & Quy hoạch động.',
      whyGreat: 'Học cốt lõi Khoa học Máy tính trực tiếp bằng tư duy toán học trên giấy và mô hình trực quan mà không bị rào cản cú pháp ngôn ngữ lập trình.',
      sampleIds: [116, 216, 316, 411]
    },
    {
      id: 'lib_vn_chuyen',
      tradition: 'vn',
      grades: [6, 7, 8, 9],
      badge: 'Việt Nam • Tủ Sách Vàng THCS • Lớp 6–9',
      title: 'Nâng Cao & Phát Triển Toán 6–9 • Tài Liệu Chuyên Toán THCS • Toán Học & Tuổi Trẻ',
      authors: 'Vũ Hữu Bình, Tôn Thân, Nguyễn Vũ Lương & Hội đồng Đề Chuyên Ams / KHTN / SP / PTNK / Lam Sơn / Phan Bội Châu',
      focus: 'Tỉ số diện tích Tiểu học–Lớp 6, Bất đẳng thức & Điểm rơi Cauchy/Bunyakovsky, Phương trình nghiệm nguyên, Hình học đường tròn & Tổ hợp bảng.',
      whyGreat: 'Rèn kỷ luật lập luận hai chiều (⇔), xét điều kiện tồn tại, điều kiện biên và kỹ năng trình bày tự luận chuẩn mực bậc nhất.',
      sampleIds: [114, 115, 404, 413]
    }
  ];
})();
