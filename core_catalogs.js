/* V28 — CORE MATH HELPERS, TAXONOMY CATALOGS, WORLD LIBRARY & CONTEST ATLAS */
window.MATH_HELPERS = {
  frac: (n, d) => `<span class="m-frac"><span class="num">${n}</span><span class="den">${d}</span></span>`,
  binom: (n, k) => `<span class="m-binom"><span class="m-binom-inner"><span>${n}</span><span>${k}</span></span></span>`
};

window.DOMAIN_CATALOG_V15 = [
  {
    "key": "num",
    "order": 1,
    "icon": "①",
    "short": "Số học",
    "label": "Trục 1: Số Học, Đồng Dư & Hệ Đếm"
  },
  {
    "key": "alg",
    "order": 2,
    "icon": "②",
    "short": "Đại số & Cực trị",
    "label": "Trục 2: Đại Số, Dãy Số, Tỉ Lệ & Cực Trị"
  },
  {
    "key": "geo",
    "order": 3,
    "icon": "③",
    "short": "Hình học 2D/3D",
    "label": "Trục 3: Hình Học Phẳng, Đường Tròn & Không Gian 3D"
  },
  {
    "key": "comb",
    "order": 4,
    "icon": "④",
    "short": "Tổ hợp & Bất biến",
    "label": "Trục 4: Tổ Hợp, Bất Biến Nga & Trò Chơi"
  },
  {
    "key": "prob",
    "order": 5,
    "icon": "⑤",
    "short": "Xác suất & TK",
    "label": "Trục 5: Xác Suất, Thống Kê & Kỳ Vọng"
  },
  {
    "key": "cs",
    "order": 6,
    "icon": "⑥",
    "short": "KHMT & Thuật toán",
    "label": "Trục 6: Khoa Học Máy Tính & Tư Duy Thuật Toán"
  }
];

window.TRADITION_CATALOG_V15 = [
  {
    "key": "us",
    "flag": "Mỹ",
    "short": "Bắc Mỹ (AMC/MATHCOUNTS/Fryer)",
    "label": "Bắc Mỹ: AMC 8/10 • AIME • MATHCOUNTS • HMMT • ARML • BAMO-8 • USAMTS • Waterloo Fryer"
  },
  {
    "key": "ru_eu",
    "flag": "Nga/Âu",
    "short": "Nga & Châu Âu (Math Circles)",
    "label": "Vòng Tròn Nga & Châu Âu: Moscow Festival • Fomin • Kvantik • Tournament of Towns • KöMaL • OMJ • JBMO • UKMT • Kangaroo"
  },
  {
    "key": "asia",
    "flag": "Châu Á",
    "short": "Châu Á – TBD (JJMO/APMOPS)",
    "label": "Châu Á – TBD: JJMO Nhật Bản • APMOPS & SMO Singapore • SASMO • PMWC • IWYMIC • AIMO Úc"
  },
  {
    "key": "cs_intl",
    "flag": "KHMT",
    "short": "Tin Học (ACSL/Bebras/ZIO)",
    "label": "Khoa Học Máy Tính Trẻ: ACSL Mỹ • Bebras • ZIO Ấn Độ • OUCC Oxford • Waterloo CCC • USACO • Power Round"
  },
  {
    "key": "vn",
    "flag": "VN",
    "short": "Chuyên & HSG Việt Nam",
    "label": "Tinh Hoa Việt Nam: Lớp 6 Hà Nội – Amsterdam • Trần Đại Nghĩa • Toán Học Tuổi Trẻ • Vào 10 Chuyên KHTN / SP / Hà Nội / PTNK / Lam Sơn / Phan Bội Châu"
  }
];

window.CURRICULUM_TAXONOMY_V15 = {
  "101": {
    "domain": "num",
    "rank": 1,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "102": {
    "domain": "alg",
    "rank": 5,
    "traditions": [
      "vn",
      "us",
      "asia"
    ]
  },
  "103": {
    "domain": "comb",
    "rank": 12,
    "traditions": [
      "us"
    ]
  },
  "104": {
    "domain": "alg",
    "rank": 6,
    "traditions": [
      "us",
      "ru_eu",
      "vn"
    ]
  },
  "105": {
    "domain": "num",
    "rank": 2,
    "traditions": [
      "us",
      "asia",
      "vn"
    ]
  },
  "106": {
    "domain": "geo",
    "rank": 8,
    "traditions": [
      "us",
      "ru_eu",
      "vn"
    ]
  },
  "107": {
    "domain": "num",
    "rank": 3,
    "traditions": [
      "ru_eu",
      "us",
      "asia"
    ]
  },
  "108": {
    "domain": "comb",
    "rank": 13,
    "traditions": [
      "us"
    ]
  },
  "109": {
    "domain": "geo",
    "rank": 10,
    "traditions": [
      "ru_eu",
      "asia",
      "us"
    ]
  },
  "110": {
    "domain": "geo",
    "rank": 11,
    "traditions": [
      "ru_eu",
      "cs_intl",
      "us"
    ]
  },
  "111": {
    "domain": "cs",
    "rank": 15,
    "traditions": [
      "asia",
      "cs_intl",
      "ru_eu"
    ]
  },
  "112": {
    "domain": "num",
    "rank": 4,
    "traditions": [
      "us",
      "cs_intl",
      "ru_eu"
    ]
  },
  "113": {
    "domain": "comb",
    "rank": 14,
    "traditions": [
      "ru_eu"
    ]
  },
  "114": {
    "domain": "geo",
    "rank": 9,
    "traditions": [
      "vn",
      "asia"
    ]
  },
  "115": {
    "domain": "alg",
    "rank": 7,
    "traditions": [
      "vn",
      "asia"
    ]
  },
  "116": {
    "domain": "cs",
    "rank": 16,
    "traditions": [
      "cs_intl",
      "us"
    ]
  },
  "201": {
    "domain": "comb",
    "rank": 11,
    "traditions": [
      "us",
      "asia",
      "vn"
    ]
  },
  "202": {
    "domain": "comb",
    "rank": 12,
    "traditions": [
      "us",
      "cs_intl"
    ]
  },
  "203": {
    "domain": "alg",
    "rank": 1,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "204": {
    "domain": "geo",
    "rank": 7,
    "traditions": [
      "us"
    ]
  },
  "205": {
    "domain": "geo",
    "rank": 8,
    "traditions": [
      "us"
    ]
  },
  "206": {
    "domain": "comb",
    "rank": 14,
    "traditions": [
      "ru_eu",
      "us",
      "vn"
    ]
  },
  "207": {
    "domain": "geo",
    "rank": 4,
    "traditions": [
      "us",
      "ru_eu"
    ]
  },
  "208": {
    "domain": "alg",
    "rank": 2,
    "traditions": [
      "us"
    ]
  },
  "209": {
    "domain": "geo",
    "rank": 9,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "210": {
    "domain": "geo",
    "rank": 10,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "211": {
    "domain": "geo",
    "rank": 6,
    "traditions": [
      "us",
      "asia",
      "ru_eu",
      "cs_intl"
    ]
  },
  "212": {
    "domain": "comb",
    "rank": 13,
    "traditions": [
      "us",
      "asia"
    ]
  },
  "213": {
    "domain": "comb",
    "rank": 15,
    "traditions": [
      "ru_eu"
    ]
  },
  "214": {
    "domain": "geo",
    "rank": 5,
    "traditions": [
      "asia",
      "ru_eu"
    ]
  },
  "215": {
    "domain": "alg",
    "rank": 3,
    "traditions": [
      "us",
      "asia"
    ]
  },
  "216": {
    "domain": "cs",
    "rank": 16,
    "traditions": [
      "cs_intl",
      "us"
    ]
  },
  "301": {
    "domain": "num",
    "rank": 1,
    "traditions": [
      "us",
      "vn",
      "asia"
    ]
  },
  "302": {
    "domain": "num",
    "rank": 3,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "303": {
    "domain": "geo",
    "rank": 5,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "304": {
    "domain": "prob",
    "rank": 12,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "305": {
    "domain": "alg",
    "rank": 4,
    "traditions": [
      "vn",
      "us"
    ]
  },
  "306": {
    "domain": "comb",
    "rank": 10,
    "traditions": [
      "ru_eu",
      "cs_intl",
      "us"
    ]
  },
  "307": {
    "domain": "comb",
    "rank": 8,
    "traditions": [
      "us",
      "cs_intl"
    ]
  },
  "308": {
    "domain": "comb",
    "rank": 9,
    "traditions": [
      "us"
    ]
  },
  "309": {
    "domain": "cs",
    "rank": 14,
    "traditions": [
      "asia",
      "ru_eu",
      "us",
      "cs_intl"
    ]
  },
  "310": {
    "domain": "geo",
    "rank": 6,
    "traditions": [
      "ru_eu",
      "us",
      "asia"
    ]
  },
  "311": {
    "domain": "cs",
    "rank": 15,
    "traditions": [
      "asia",
      "us",
      "cs_intl",
      "vn"
    ]
  },
  "312": {
    "domain": "prob",
    "rank": 13,
    "traditions": [
      "us"
    ]
  },
  "313": {
    "domain": "comb",
    "rank": 11,
    "traditions": [
      "ru_eu",
      "us"
    ]
  },
  "314": {
    "domain": "geo",
    "rank": 7,
    "traditions": [
      "us",
      "ru_eu"
    ]
  },
  "315": {
    "domain": "num",
    "rank": 2,
    "traditions": [
      "ru_eu",
      "asia",
      "vn"
    ]
  },
  "316": {
    "domain": "cs",
    "rank": 16,
    "traditions": [
      "cs_intl",
      "us"
    ]
  },
  "401": {
    "domain": "alg",
    "rank": 4,
    "traditions": [
      "vn",
      "us"
    ]
  },
  "402": {
    "domain": "geo",
    "rank": 8,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "403": {
    "domain": "cs",
    "rank": 14,
    "traditions": [
      "us",
      "cs_intl",
      "vn"
    ]
  },
  "404": {
    "domain": "geo",
    "rank": 10,
    "traditions": [
      "vn",
      "us"
    ]
  },
  "405": {
    "domain": "num",
    "rank": 1,
    "traditions": [
      "vn",
      "us"
    ]
  },
  "406": {
    "domain": "prob",
    "rank": 13,
    "traditions": [
      "us",
      "cs_intl"
    ]
  },
  "407": {
    "domain": "geo",
    "rank": 9,
    "traditions": [
      "us",
      "vn"
    ]
  },
  "408": {
    "domain": "comb",
    "rank": 12,
    "traditions": [
      "vn"
    ]
  },
  "409": {
    "domain": "num",
    "rank": 2,
    "traditions": [
      "vn",
      "ru_eu",
      "us"
    ]
  },
  "410": {
    "domain": "alg",
    "rank": 5,
    "traditions": [
      "vn",
      "us"
    ]
  },
  "411": {
    "domain": "cs",
    "rank": 15,
    "traditions": [
      "cs_intl",
      "us",
      "vn"
    ]
  },
  "412": {
    "domain": "alg",
    "rank": 6,
    "traditions": [
      "us",
      "ru_eu",
      "asia",
      "vn"
    ]
  },
  "413": {
    "domain": "num",
    "rank": 3,
    "traditions": [
      "vn"
    ]
  },
  "414": {
    "domain": "alg",
    "rank": 7,
    "traditions": [
      "us"
    ]
  },
  "415": {
    "domain": "geo",
    "rank": 11,
    "traditions": [
      "asia",
      "ru_eu",
      "vn"
    ]
  },
  "416": {
    "domain": "cs",
    "rank": 16,
    "traditions": [
      "cs_intl",
      "us"
    ]
  }
};

window.WORLD_OLYMPIAD_LIBRARY_V15 = [
  {
    "id": "lib_fomin",
    "tradition": "ru_eu",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Nga • Kinh điển Số 1 Thế giới • Lớp 6–9",
    "title": "Mathematical Circles (Russian Experience)",
    "authors": "Dmitri Fomin, Sergey Genkin & Ilia Itenberg (AMS)",
    "focus": "Chẵn lẻ, Tổ hợp, Chia hết & Dư, Nguyên lý Dirichlet, Đồ thị, Bất đẳng thức hình học, Bất biến, Trò chơi & Quy nạp.",
    "whyGreat": "Cuốn sách gối đầu giường của mọi học sinh năng khiếu Toán 11–15 tuổi trên toàn cầu: dẫn dắt bằng đối thoại tự nhiên, không nhồi công thức, rèn phản xạ tìm bất biến và dựng phản ví dụ.",
    "sampleIds": [
      113,
      213,
      306,
      313
    ]
  },
  {
    "id": "lib_dorichenko",
    "tradition": "ru_eu",
    "grades": [
      6,
      7
    ],
    "badge": "Nga • Vòng tròn Moscow & Kvantik • Lớp 6–7",
    "title": "A Moscow Math Circle & Tuyển Tập Moscow Mathematical Festival (Математический праздник)",
    "authors": "Sergey Dorichenko (MSRI / AMS) & ĐH Lomonosov Moscow + Tạp chí Kvantik",
    "focus": "30 tuần bài tập chọn lọc cho trẻ 11–13 tuổi: Cân đồng xu, Lật cốc, Cắt ghép lưới vuông, Suy luận hiệp sĩ – kẻ nói dối, Hình khối 3D.",
    "whyGreat": "Thiết kế riêng cho lứa tuổi đầu THCS: đề bài ngắn, giàu trí tưởng tượng, rèn thói quen không bao giờ kết luận khi chưa xét đủ hai chiều.",
    "sampleIds": [
      111,
      113,
      206,
      214
    ]
  },
  {
    "id": "lib_tot_komal",
    "tradition": "ru_eu",
    "grades": [
      8,
      9
    ],
    "badge": "Nga – Hungary – Ba Lan • Tự luận Đông Âu • Lớp 8–9",
    "title": "Tournament of Towns (Junior O/A-Level), KöMaL (Hungary) & OMJ (Ba Lan)",
    "authors": "Nikolai Konstantinov, Viện Toán học Nga, Hội Toán học János Bolyai & Olympic THCS Ba Lan",
    "focus": "Đơn biến thuật toán (Monovariants), Nguyên lý cực hạn, Đồ thị phẳng Euler V−E+F=2, Trục đẳng phương & Bất biến tổ hợp.",
    "whyGreat": "Cầu nối hoàn hảo từ Toán THCS lên Olympic THPT (IMO / Chuyên KHTN): mỗi bài là một khám phá tư duy thực sự.",
    "sampleIds": [
      313,
      314,
      315,
      415
    ]
  },
  {
    "id": "lib_aops",
    "tradition": "us",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Mỹ • Hệ thống Giáo trình Chuẩn • Lớp 6–9",
    "title": "Art of Problem Solving (AoPS): Prealgebra → Introduction Series (4 Tập)",
    "authors": "Richard Rusczyk, David Patrick & Mathew Crawford (AoPS)",
    "focus": "Prealgebra (Lớp 6) → Intro to Counting & Probability • Intro to Number Theory • Intro to Algebra • Intro to Geometry (Lớp 7–9).",
    "whyGreat": "Triết lý \"Khám phá bài toán trước khi đọc định lý\": bao phủ toàn bộ kiến thức nền từ AMC 8, MATHCOUNTS tới AMC 10 và AIME.",
    "sampleIds": [
      101,
      202,
      302,
      402
    ]
  },
  {
    "id": "lib_fryer_bamo",
    "tradition": "us",
    "grades": [
      7,
      8,
      9
    ],
    "badge": "Canada & Mỹ • Tự luận Dẫn dắt • Lớp 7–9",
    "title": "CEMC Waterloo Fryer (Kho đề chính thức ĐH Waterloo), BAMO-8 & USAMTS",
    "authors": "Centre for Education in Mathematics & Computing (UWaterloo) & Berkeley Math Circle",
    "focus": "Bài toán 3–4 ý dẫn dắt (a)→(b)→(c)→(d), Chứng minh tự luận cho học sinh ≤ Lớp 8 (BAMO-8) và Power Round khám phá chủ đề mới.",
    "whyGreat": "Giúp học sinh quen thi trắc nghiệm nhanh chuyển mượt mà sang cách trình bày lời giải tự luận chặt chẽ, mạch lạc từng bước.",
    "sampleIds": [
      215,
      314,
      414,
      416
    ]
  },
  {
    "id": "lib_jjmo_apmops",
    "tradition": "asia",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Nhật Bản – Singapore – Úc • Lớp 6–9",
    "title": "Tuyển Tập JJMO (Nhật Bản), APMOPS / SMO Junior (Singapore) & AIMO (Úc)",
    "authors": "Mathematical Olympiad Foundation of Japan, Hwa Chong Institution & AMT Australia",
    "focus": "Hình học phẳng lưới vuông & gấp giấy Origami, Cắt ghép đẳng tích, Sơ đồ thanh Singapore, Tứ giác nội tiếp & Điều tra quy luật.",
    "whyGreat": "Đề JJMO và APMOPS nổi tiếng thanh lịch: lời giải thường chỉ cần một đường kẻ phụ hoặc một góc nhìn song ánh rất thẩm mỹ.",
    "sampleIds": [
      110,
      211,
      214,
      415
    ]
  },
  {
    "id": "lib_acsl_zio",
    "tradition": "cs_intl",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Quốc tế • Khoa Học Máy Tính Thiếu Niên • Lớp 6–9",
    "title": "ACSL Study Wiki (Junior & Intermediate), Bebras Tasks, ZIO (Ấn Độ) & USACO Guide",
    "authors": "American Computer Science League, International Bebras Committee & IARCS India",
    "focus": "Hệ đếm, Đại số Boole & Cổng logic, Ngăn xếp Stack & Biểu thức RPN, Cây nhị phân BST, Otomat DFA, Mã sửa lỗi Hamming, Tham lam & Quy hoạch động.",
    "whyGreat": "Học cốt lõi Khoa học Máy tính trực tiếp bằng tư duy toán học trên giấy và mô hình trực quan mà không bị rào cản cú pháp ngôn ngữ lập trình.",
    "sampleIds": [
      116,
      216,
      316,
      411
    ]
  },
  {
    "id": "lib_vn_chuyen",
    "tradition": "vn",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Việt Nam • Tủ Sách Vàng THCS • Lớp 6–9",
    "title": "Tài Liệu Chuyên Toán THCS (4 Tập) & Tuyển Tập Toán Học Và Tuổi Trẻ",
    "authors": "Tôn Thân, Vũ Hữu Bình, Nguyễn Vũ Lương & Ban Biên tập Tạp chí Toán Học & Tuổi Trẻ",
    "focus": "Tỉ số diện tích Tiểu học–Lớp 6, Đồng dư nâng cao, Đa thức đối xứng, Tứ giác nội tiếp & Tổ hợp bất biến bảng ô vuông.",
    "whyGreat": "Rèn kỷ luật lập luận hai chiều (⇔), xét điều kiện tồn tại, điều kiện biên và kỹ năng trình bày tự luận chuẩn mực bậc nhất.",
    "sampleIds": [
      114,
      115,
      404,
      413
    ]
  },
  {
    "id": "lib_vn_vu_huu_binh",
    "tradition": "vn",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Việt Nam • Nền Tảng HSG Toàn Quốc • Lớp 6–9",
    "title": "Nâng Cao Và Phát Triển Toán 6–7–8–9 (8 Tập Đại Số & Hình Học)",
    "authors": "Vũ Hữu Bình (NXB Giáo Dục Việt Nam)",
    "focus": "Công việc chung & Vòi nước, Dãy tỉ số bằng nhau, Giá trị tuyệt đối, Đa thức Bézout, Định lý Thales – Phân giác – Menelaus & Hệ thức lượng.",
    "whyGreat": "Bộ sách kinh điển nhất của nhiều thế hệ học sinh giỏi Toán Việt Nam: phân bậc từ cơ bản đến chuyên sâu kèm nhận xét phương pháp và khai thác mở rộng sau mỗi bài giải.",
    "sampleIds": [
      119,
      218,
      219,
      320
    ]
  },
  {
    "id": "lib_vn_vao10_chuyen",
    "tradition": "vn",
    "grades": [
      8,
      9
    ],
    "badge": "Việt Nam • Luyện Thi Vào 10 Chuyên Toán • Lớp 8–9",
    "title": "Tuyển Tập Chuyên Đề Phương Trình Vô Tỉ, Bất Đẳng Thức & Đường Tròn Thi Vào 10 Chuyên",
    "authors": "Nguyễn Vũ Lương, Phan Huy Khải, Võ Quốc Bá Cẩn & Trần Nam Dũng (KHTN • ĐHSP • Hà Nội – Ams • PTNK)",
    "focus": "Phương trình vô tỉ liên hợp – đặt ẩn phụ, Hệ đối xứng & đẳng cấp, Viète & Tương giao Parabol, BĐT Cauchy–Schwarz / UCT, Đường tròn & Tổ hợp Dirichlet.",
    "whyGreat": "Tổng hợp trọn vẹn 5 câu trúc đề thi 150 phút vào Lớp 10 Chuyên Toán toàn quốc với kỹ thuật chọn điểm rơi và kiểm tra điều kiện xác định không mất điểm.",
    "sampleIds": [
      417,
      419,
      420,
      422
    ]
  },
  {
    "id": "lib_vn_chuyen_tin",
    "tradition": "cs_intl",
    "grades": [
      6,
      7,
      8,
      9
    ],
    "badge": "Việt Nam • Sách Gối Đầu Giường Chuyên Tin • Lớp 6–9",
    "title": "Tài Liệu Giáo Khoa Chuyên Tin (Quyển 1) & Giải Thuật Và Lập Trình",
    "authors": "Hồ Sĩ Đàm (Chủ biên), Lê Minh Hoàng, Đỗ Đức Đông & Nguyễn Thanh Hùng",
    "focus": "Độ phức tạp thuật toán, Tìm kiếm nhị phân, Mảng cộng dồn & Sàng nguyên tố, Đệ quy – Quay lui, Tham lam, Duyệt đồ thị BFS/DFS & Quy hoạch động cơ sở.",
    "whyGreat": "Cầu nối chuẩn mực đưa học sinh giỏi Toán THCS bước sang Thi vào 10 Chuyên Tin và Tin học Trẻ Bảng B bằng tư duy chứng minh tính đúng đắn của thuật toán.",
    "sampleIds": [
      122,
      222,
      322,
      423
    ]
  },
  {
    "id": "lib_cph_usaco",
    "tradition": "cs_intl",
    "grades": [
      7,
      8,
      9
    ],
    "badge": "Quốc tế • Thi Đấu Thuật Toán Hiện Đại • Lớp 7–9",
    "title": "Competitive Programmer's Handbook (CSES) & USACO Guide (Bronze → Silver)",
    "authors": "Antti Laaksonen (ĐH Helsinki) & Đội ngũ USACO / IOI Champions (Benjamin Qi, Nathan Wang)",
    "focus": "Prefix Sums 1D/2D, Two Pointers & Sliding Window O(N), Binary Search on the Answer, Đồ thị BFS ngắn nhất & Quy hoạch động cái túi (Knapsack DP).",
    "whyGreat": "Hệ thống hóa các mẫu thuật toán hiện đại nhất bằng sơ đồ trực quan giúp giảm độ phức tạp từ O(N²) xuống O(N) hoặc O(N log N).",
    "sampleIds": [
      222,
      322,
      323,
      423
    ]
  }
];

window.US_INTL_CONTEST_GUIDE = [
  {
    "region": "Mỹ • Hệ Cá nhân Chuẩn hóa",
    "ages": "Lớp 6–10 (≤ 15.5 tuổi)",
    "name": "MAA AMC 8 → AMC 10A/B → AIME → USAJMO",
    "format": "AMC 8: 25 câu / 40 phút • AMC 10: 25 câu / 75 phút • AIME: 15 câu điền số 000..999 / 3 giờ • USAJMO: 6 bài chứng minh / 9 giờ",
    "signature": "Đếm phân hoạch, Xác suất hình học, Hệ cơ số, Đa thức, Tỉ số đường tròn & Cực trị tổ hợp.",
    "sampleId": 108,
    "sampleExam": 1
  },
  {
    "region": "Mỹ • THCS Toàn quốc",
    "ages": "Lớp 6–8 (11–14 tuổi)",
    "name": "MATHCOUNTS (Sprint • Target • Team • Countdown)",
    "format": "4 vòng từ Trường → Chapter → State → National (vòng Countdown bấm chuông đối kháng trực tiếp)",
    "signature": "Tỉ lệ & Đòn bẩy nồng độ, Trải phẳng kiến bò 3D, Tia laser phòng gương, Kỳ vọng tuyến tính.",
    "sampleId": 205,
    "sampleExam": 1
  },
  {
    "region": "Bắc Mỹ • Tự luận Dẫn dắt & Power Round",
    "ages": "Lớp 7–10 (12–16 tuổi)",
    "name": "CEMC Waterloo Fryer • BAMO-8 • USAMTS • HMMT/ARML Power & Relay",
    "format": "Fryer: 4 bài tự luận dẫn dắt (a)→(b)→(c) • BAMO-8: 5 bài chứng minh 4 giờ cho ≤ Lớp 8 • Power Round: khám phá 1 lý thuyết mới",
    "signature": "Biểu diễn Zeckendorf Fibonacci, Dãy Sylvester, Mã vũ trụ Hamming(7,4), Tiếp sức ARML T₁→T₂→T₃.",
    "sampleId": 416,
    "sampleExam": 1
  },
  {
    "region": "Nga & Đông Âu • Vòng tròn Toán học",
    "ages": "Lớp 6–9 (11–15 tuổi)",
    "name": "Moscow Math Festival • Tournament of Towns • KöMaL • OMJ • JBMO",
    "format": "Tự luận 100% (5–7 bài / 4–5 giờ) hoặc giải vấn đáp từng bước tại Vòng tròn Toán học Moscow / St. Petersburg",
    "signature": "Bất biến chẵn lẻ, Thuật toán xóa bảng, Đơn biến trọng số, Nguyên lý cực hạn, Đồ thị phẳng Euler.",
    "sampleId": 313,
    "sampleExam": 1
  },
  {
    "region": "Châu Á – Thái Bình Dương",
    "ages": "Lớp 6–9 (11–15 tuổi)",
    "name": "JJMO Nhật Bản • APMOPS & SMO Singapore • PMWC/IWYMIC • AIMO Úc",
    "format": "JJMO: Sơ tuyển 12 câu / 3h + Chung kết 5 bài tự luận / 4h • APMOPS: 30 câu / 2h • AIMO: 8 câu + 2 bài Investigation",
    "signature": "Góc ẩn 45° trên lưới vuông, Cắt ghép cối xay gió, Tứ giác nội tiếp, Tổ hợp thanh thoát không tính cơ bắp.",
    "sampleId": 214,
    "sampleExam": 1
  },
  {
    "region": "Anh & Châu Âu Mở Rộng",
    "ages": "Lớp 6–10 (11–16 tuổi)",
    "name": "IKMC Kangaroo • UKMT JMC/IMC & JMO (Vương Quốc Anh)",
    "format": "Kangaroo: 24–30 câu phân tầng 3–4–5 điểm • UKMT IMC: 25 câu tư duy sâu → chọn top thi tự luận JMO/IMOK",
    "signature": "Gấp giấy Origami, Xoay khối 3D ⇄ 2D, Nút hiệp sĩ – kẻ nói dối, Số học cấu tạo chữ số.",
    "sampleId": 310,
    "sampleExam": 1
  },
  {
    "region": "Khoa Học Máy Tính & Thuật Toán Trẻ",
    "ages": "Lớp 6–9 (11–15 tuổi)",
    "name": "ACSL (Mỹ) • Bebras • ZIO (Ấn Độ) • OUCC (Oxford) • Waterloo CCC • USACO",
    "format": "ACSL: 4 vòng thi lý thuyết KHMT trên giấy + lập trình • ZIO: giải tay 3 bộ test thuật toán • CCC/USACO: code tối ưu",
    "signature": "Cổng logic Boole & Bitwise, Ngăn xếp Stack & Hậu tố RPN, Cây tìm kiếm BST, Máy trạng thái DFA, Quy hoạch động.",
    "sampleId": 316,
    "sampleExam": 1
  },
  {
    "region": "Việt Nam • Tuyển sinh Chuyên & HSG",
    "ages": "Lớp 6 (11 tuổi) & Lớp 9 (15 tuổi)",
    "name": "Lớp 6 Hà Nội – Amsterdam / Trần Đại Nghĩa • Vào 10 Chuyên KHTN / SP / Hà Nội / PTNK / Lam Sơn / Phan Bội Châu",
    "format": "Lớp 6 Ams: 45–60 phút điền đáp số + tự luận tỉ số • Vào 10 Chuyên: 150 phút tự luận chứng minh chặt chẽ 100%",
    "signature": "Tỉ số diện tích cánh bướm không dùng Thales, Phương trình nghiệm nguyên kẹp Δ / đồng bậc, Hình học tứ giác nội tiếp CHOD, Bất biến bảng ô vuông.",
    "sampleId": 413,
    "sampleExam": 1
  }
];
