/* ==========================================================================
   AGGREGATE CURRICULUM REGISTRY V28+ — DYNAMIC MULTI-GRADE REGISTRY
   Merges compiled base grades (G6–G9) + expansion modules (EXPANSION_GRADE_6..9),
   sorts by (Grade × 6 Domain Axes × Pedagogical Rank), and auto-numbers CĐ 01..N!
   ========================================================================== */

window.LEVEL_METADATA = {
  6: {
    grade: 6,
    baseTitle: 'Cấp Độ Lớp 6 — Số Học, Sơ Đồ Thanh, Công Việc & Đồng Hồ, Hình Phẳng & 3D, Xác Suất Thống Kê, Bất Biến Nga & Logic/Binary Search',
    sub: '5 Trường phái: AMC 8 & MATHCOUNTS (Mỹ) • Vòng Tròn Nga & Kangaroo • APMOPS & SASMO (Châu Á) • ACSL & Bebras (KHMT) • Tuyển sinh Lớp 6 Hà Nội – Amsterdam & Trần Đại Nghĩa',
    color: '#10b981'
  },
  7: {
    grade: 7,
    baseTitle: 'Cấp Độ Lớp 7 — Chia Hết & Giá Trị Tuyệt Đối, Tỉ Lệ Thức & Đòn Bẩy, Tam Giác & Khối 3D ⇄ 2D, Xác Suất Tổ Hợp, Bất Biến Nga & Prefix Sum/RPN',
    sub: '5 Trường phái: AMC 8/10, MATHCOUNTS & Waterloo Gauss/Fryer • Fomin–Dorichenko Nga & UKMT • JJMO Nhật Bản & BIMC • ACSL Stack/RPN & Tin học Trẻ • HSG Lớp 7 Việt Nam',
    color: '#3b82f6'
  },
  8: {
    grade: 8,
    baseTitle: 'Cấp Độ Lớp 8 — Đồng Dư & Euclid, Đa Thức Bézout, Tọa Độ Oxy, Đồng Dạng & Menelaus–Ceva, Đồ Thị Euler, Cực Hạn, Kỳ Vọng & Hai Con Trỏ/Binary Search',
    sub: '5 Trường phái: AMC 10, HMMT, CMIMC & BAMO-8 • Tournament of Towns, KöMaL & UKMT IMC • JJMO & SMO • ACSL Intermediate, USACO & Chuyên Tin • HSG Lớp 8 Việt Nam',
    color: '#8b5cf6'
  },
  9: {
    grade: 9,
    baseTitle: 'Cấp Độ Lớp 9 — Nghiệm Nguyên, PT Vô Tỉ & Hệ PT, Viète & Parabol, BĐT Cauchy–Schwarz/UCT, Đường Tròn Ptolemy–Lượng Giác, Tổ Hợp Chuyên, Markov & BFS/DP',
    sub: '5 Trường phái: AIME, ARML Relay, Waterloo Fryer & HMMT Power Round • JBMO & Đông Âu • JJMO & SMO Junior • USACO Silver, CCC & Mã Hamming • Vào 10 Chuyên KHTN, SP, Hà Nội, PTNK, Lam Sơn, PBC',
    color: '#f59e0b'
  }
};

(function () {
  const raw = [].concat(
    window.COMPILED_GRADE_6 || [],
    window.COMPILED_GRADE_7 || [],
    window.COMPILED_GRADE_8 || [],
    window.COMPILED_GRADE_9 || [],
    window.EXPANSION_GRADE_6 || [],
    window.EXPANSION_GRADE_7 || [],
    window.EXPANSION_GRADE_8 || [],
    window.EXPANSION_GRADE_9 || []
  );

  const taxMap = window.CURRICULUM_TAXONOMY_V15 || {};
  const domainList = window.DOMAIN_CATALOG_V15 || [];
  const domainByKey = {};
  domainList.forEach(d => { domainByKey[d.key] = d; });

  const normalized = raw.map(item => {
    const merged = Object.assign({}, item);
    if (!merged.gradeLabel) merged.gradeLabel = `Lớp ${merged.grade}`;
    const tax = taxMap[merged.id] || {};
    const domKey = merged.domain || tax.domain || 'comb';
    const dMeta = domainByKey[domKey] || { key: domKey, order: 9, icon: '📘', short: 'Chuyên đề', label: 'Chuyên đề Olympiad' };
    merged.domain = dMeta.key;
    merged.domainOrder = dMeta.order;
    merged.domainIcon = dMeta.icon;
    merged.domainShort = dMeta.short;
    merged.domainLabel = dMeta.label;
    merged.curriculumRank = typeof merged.curriculumRank === 'number'
      ? merged.curriculumRank
      : (tax.rank || 50);
    merged.traditions = Array.isArray(merged.traditions) && merged.traditions.length
      ? merged.traditions.slice()
      : (Array.isArray(tax.traditions) ? tax.traditions.slice() : ['us']);
    if (!merged.legacyCode) merged.legacyCode = merged.code;
    return merged;
  });

  normalized.sort((a, b) =>
    (a.grade - b.grade) ||
    (a.domainOrder - b.domainOrder) ||
    (a.curriculumRank - b.curriculumRank) ||
    (a.id - b.id)
  );

  // Monotonically number CĐ 01 .. CĐ N within each grade after sorting!
  const rankCounterByGrade = { 6: 0, 7: 0, 8: 0, 9: 0 };
  const examCounterByGrade = { 6: 0, 7: 0, 8: 0, 9: 0 };

  normalized.forEach(p => {
    const g = p.grade;
    rankCounterByGrade[g] = (rankCounterByGrade[g] || 0) + 1;
    const exCnt = 1 + (p.exam2 ? 1 : 0) + (p.exam3 ? 1 : 0) + (p.exam4 ? 1 : 0);
    examCounterByGrade[g] = (examCounterByGrade[g] || 0) + exCnt;
    p.code = `L${g} • CĐ ${String(rankCounterByGrade[g]).padStart(2, '0')}`;
  });

  [6, 7, 8, 9].forEach(g => {
    if (window.LEVEL_METADATA[g]) {
      const c = rankCounterByGrade[g] || 0;
      const e = examCounterByGrade[g] || 0;
      window.LEVEL_METADATA[g].title = `${window.LEVEL_METADATA[g].baseTitle} (${c} Chuyên Đề • ${e} Đề)`;
    }
  });

  window.PROBLEMS_DATA = normalized;
})();
