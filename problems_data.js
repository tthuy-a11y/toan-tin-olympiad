/* ==========================================================================
   AGGREGATE CURRICULUM REGISTRY — 4 CẤP ĐỘ × 8 DẠNG × 3 ĐỀ = 96 ĐỀ CÓ LỜI GIẢI
   Tích hợp Bộ Đề Các Giải Toán Trẻ Gần Đây (2024 – 2026): AMC 8/10, MATHCOUNTS,
   IKMC Kangaroo, SASMO, MOEMS & Tuyển sinh Chuyên Toán – Tin Việt Nam
   ========================================================================== */

window.LEVEL_METADATA = {
  6: {
    grade: 6,
    title: 'Cấp Độ Lớp 6 — Tư Duy Số Học, Quy Luật, Đẳng Tích & Tổ Hợp Xếp Chồng (8 Dạng • 24 Đề)',
    sub: 'Cập nhật đề mới nhất: 2024–2026 AMC 8, IKMC Kangaroo Benjamin, SASMO, MOEMS-M & HSG Lớp 6',
    color: '#10b981'
  },
  7: {
    grade: 7,
    title: 'Cấp Độ Lớp 7 — Tổ Hợp, Bù Trừ Tự Đồng Dạng, Không Gian 3D & Bất Biến (8 Dạng • 24 Đề)',
    sub: 'Cập nhật đề mới nhất: 2024–2026 AMC 8 Câu 15–25, MATHCOUNTS Chapter/State, Kangaroo Cadet & SASMO 7',
    color: '#3b82f6'
  },
  8: {
    grade: 8,
    title: 'Cấp Độ Lớp 8 — Đồng Dư, Nghiệm Nguyên, Mass Points, Cực Trị & Trò Chơi (8 Dạng • 24 Đề)',
    sub: 'Cập nhật đề mới nhất: 2024–2026 AMC 8/10A/10B, MATHCOUNTS Target/State, Kangaroo Junior & HSG Lớp 8',
    color: '#8b5cf6'
  },
  9: {
    grade: 9,
    title: 'Cấp Độ Lớp 9 — Đa Thức Viète, Đường Tròn Bất Biến, Đệ Quy & Tổ Hợp Chuyên (8 Dạng • 24 Đề)',
    sub: 'Cập nhật đề mới nhất: Thi vào 10 Chuyên Toán – Tin Hà Nội & Tỉnh thành 2024–2026, 2025 AMC 10A/10B & AIME',
    color: '#f59e0b'
  }
};

(function () {
  const raw = [].concat(
    window.DATA_GRADE_6 || [],
    window.DATA_GRADE_7 || [],
    window.DATA_GRADE_8 || [],
    window.DATA_GRADE_9 || [],
    window.NEW_ARCHETYPES_2024_2026 || []
  );
  const enrichMap = Object.assign({}, window.ENRICH_G6_G7 || {}, window.ENRICH_G8_G9 || {});
  const exam3Map = window.EXAM3_RECENT_2024_2026 || {};

  window.PROBLEMS_DATA = raw
    .map(item => {
      const extra = enrichMap[item.id] || {};
      const merged = Object.assign({}, item, extra);
      if (!merged.exam3 && exam3Map[item.id]) {
        merged.exam3 = exam3Map[item.id];
      }
      return merged;
    })
    .sort((a, b) => a.id - b.id);
})();
