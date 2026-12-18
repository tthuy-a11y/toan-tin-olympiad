/* ==========================================================================
   AGGREGATE CURRICULUM REGISTRY — 4 CẤP ĐỘ × 6 DẠNG × 2 ĐỀ = 48 ĐỀ CÓ LỜI GIẢI
   ========================================================================== */

window.LEVEL_METADATA = {
  6: {
    grade: 6,
    title: 'Cấp Độ Lớp 6 — Tư Duy Số Học, Quy Luật & Đẳng Tích (6 Dạng • 12 Đề)',
    sub: 'Nền tảng tư duy Toán Mỹ & Chuyên: MOEMS Division M, AMC 8 Cơ bản–Nâng cao & HSG Lớp 6',
    color: '#10b981'
  },
  7: {
    grade: 7,
    title: 'Cấp Độ Lớp 7 — Tổ Hợp, Tỉ Lệ Đòn Bẩy, Không Gian 3D & Bất Biến (6 Dạng • 12 Đề)',
    sub: 'Nghệ thuật đổi góc nhìn & biến đổi mô hình: AMC 8 Câu 18–25, MATHCOUNTS Chapter/State & HSG Lớp 7',
    color: '#3b82f6'
  },
  8: {
    grade: 8,
    title: 'Cấp Độ Lớp 8 — Đồng Dư, Nghiệm Nguyên, Mass Points & Trò Chơi (6 Dạng • 12 Đề)',
    sub: 'Bản lề Olympic Toán – Tin: MATHCOUNTS National, AMC 10 Sớm & HSG Lớp 8',
    color: '#8b5cf6'
  },
  9: {
    grade: 9,
    title: 'Cấp Độ Lớp 9 — Đa Thức Viète, Đường Tròn Động, Đệ Quy & Markov (6 Dạng • 12 Đề)',
    sub: 'Đỉnh cao tuyển sinh Chuyên & Tuyển chọn Mỹ: Thi vào 10 Chuyên Toán – Tin, AMC 10 Câu 20–25 & AIME',
    color: '#f59e0b'
  }
};

(function () {
  const raw = [].concat(
    window.DATA_GRADE_6 || [],
    window.DATA_GRADE_7 || [],
    window.DATA_GRADE_8 || [],
    window.DATA_GRADE_9 || []
  );
  const enrichMap = Object.assign({}, window.ENRICH_G6_G7 || {}, window.ENRICH_G8_G9 || {});

  window.PROBLEMS_DATA = raw.map(item => {
    const extra = enrichMap[item.id] || {};
    return Object.assign({}, item, extra);
  });
})();
