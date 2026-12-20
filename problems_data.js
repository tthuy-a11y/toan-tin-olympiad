/* ==========================================================================
   AGGREGATE CURRICULUM REGISTRY V15 — 4 KHỐI LỚP × 16 CHUYÊN ĐỀ × 4 ĐỀ = 256 ĐỀ
   Tích hợp trọn vẹn 5 Truyền Thống Toán – Tin Thiếu Niên Thế Giới (11–15 tuổi)
   & Sắp xếp hệ thống theo 6 Trục Chuyên Môn × Lộ Trình Sư Phạm Lũy Tiến (01..16)
   ========================================================================== */

window.LEVEL_METADATA = {
  6: {
    grade: 6,
    title: 'Cấp Độ Lớp 6 — Số Học, Sơ Đồ Thanh, Đẳng Tích Hà Nội – Ams, Không Gian 3D, Bất Biến Nga & Cổng Logic Boole (16 Chuyên Đề • 64 Đề)',
    sub: '5 Trường phái: AMC 8 & MATHCOUNTS (Mỹ) • Vòng Tròn Nga & Kangaroo • APMOPS & SASMO (Châu Á) • ACSL & Bebras (KHMT) • Tuyển sinh Lớp 6 Hà Nội – Amsterdam & Trần Đại Nghĩa',
    color: '#10b981'
  },
  7: {
    grade: 7,
    title: 'Cấp Độ Lớp 7 — Tỉ Lệ Đòn Bẩy, Hình Lưới Vuông JJMO, Khối 3D ⇄ 2D, Định Lý Pick, Bất Biến Bảng Nga & Ngăn Xếp RPN (16 Chuyên Đề • 64 Đề)',
    sub: '5 Trường phái: AMC 8/10, MATHCOUNTS & Waterloo Gauss/Fryer • Fomin–Dorichenko Nga & UKMT • JJMO Nhật Bản & BIMC • ACSL Stack/RPN & OUCC • HSG Lớp 7 Việt Nam',
    color: '#3b82f6'
  },
  8: {
    grade: 8,
    title: 'Cấp Độ Lớp 8 — Đồng Dư & Euclid, SFFT, Đồ Thị Phẳng Euler, Origami, Nguyên Lý Cực Hạn Nga, Kỳ Vọng & Cây BST/DFA (16 Chuyên Đề • 64 Đề)',
    sub: '5 Trường phái: AMC 10, HMMT, CMIMC & BAMO-8 • Tournament of Towns, KöMaL & UKMT IMC • JJMO & SMO • ACSL Intermediate (BST/DFA), ZIO & USACO • HSG Lớp 8 Việt Nam',
    color: '#8b5cf6'
  },
  9: {
    grade: 9,
    title: 'Cấp Độ Lớp 9 — Nghiệm Nguyên Chuyên, Viète & Đa Thức, Zeckendorf Fryer, Đường Tròn Ptolemy–CHOD, Markov & Mã Hamming(7,4) (16 Chuyên Đề • 64 Đề)',
    sub: '5 Trường phái: AIME, ARML Relay, Waterloo Fryer & HMMT Power Round • JBMO & Đông Âu • JJMO & SMO Junior • Waterloo CCC & Mã Sửa Lỗi • Vào 10 Chuyên KHTN, SP, Hà Nội, PTNK, Lam Sơn, Phan Bội Châu',
    color: '#f59e0b'
  }
};

(function () {
  const raw = [].concat(
    window.DATA_GRADE_6 || [],
    window.DATA_GRADE_7 || [],
    window.DATA_GRADE_8 || [],
    window.DATA_GRADE_9 || [],
    window.NEW_ARCHETYPES_2024_2026 || [],
    window.GLOBAL_TRADITIONS_G6_G7_V15 || [],
    window.GLOBAL_TRADITIONS_G8_G9_V15 || []
  );
  const enrichMap = Object.assign({}, window.ENRICH_G6_G7 || {}, window.ENRICH_G8_G9 || {});
  const exam3Map = window.EXAM3_RECENT_2024_2026 || {};
  const exam4Map = window.EXAM4_CHALLENGES || {};
  const twistMap = window.VARIANT_TWIST_NOTES || {};
  const pedMap = window.PEDAGOGY_UPGRADE_128 || {};
  const taxMap = window.CURRICULUM_TAXONOMY_V15 || {};
  const domainList = window.DOMAIN_CATALOG_V15 || [];
  const domainByKey = {};
  domainList.forEach(d => { domainByKey[d.key] = d; });

  function applyPedUpgrade(target, ped) {
    if (!target || !ped) return;
    if (ped.title) target.title = ped.title;
    if (ped.statementHtml) target.statementHtml = ped.statementHtml;
    if (Array.isArray(ped.hints) && ped.hints.length > 0) {
      target.hints = ped.hints.slice();
      if (ped.hintHtml) {
        target.hintHtml = ped.hintHtml;
      } else if (!target.hintHtml) {
        target.hintHtml = `<b>Gợi ý Socratic:</b> ${ped.hints[0]}`;
      }
    } else if (ped.hintHtml) {
      target.hintHtml = ped.hintHtml;
    }
    if (ped.thinkingHtml) target.thinkingHtml = ped.thinkingHtml;
    if (ped.solutionHtml) target.solutionHtml = ped.solutionHtml;
    if (ped.secondWayHtml) target.secondWayHtml = ped.secondWayHtml;
    if (Array.isArray(ped.solutions)) {
      target.solutions = ped.solutions;
    } else if (ped.solPatches && Array.isArray(target.solutions)) {
      target.solutions = target.solutions.map((s, idx) =>
        ped.solPatches[idx] ? Object.assign({}, s, ped.solPatches[idx]) : s
      );
    }
    if (ped.trapHtml) target.trapHtml = ped.trapHtml;
    if (ped.altMethodAndTrapHtml) target.altMethodAndTrapHtml = ped.altMethodAndTrapHtml;
    if (ped.mindsetHtml) target.mindsetHtml = ped.mindsetHtml;
    if (ped.finalAnswerHtml) target.finalAnswerHtml = ped.finalAnswerHtml;
    if (Array.isArray(ped.acceptedAnswers) && ped.acceptedAnswers.length > 0) {
      const existing = Array.isArray(target.acceptedAnswers) ? target.acceptedAnswers : [];
      target.acceptedAnswers = Array.from(new Set(existing.concat(ped.acceptedAnswers)));
    }
  }

  window.PROBLEMS_DATA = raw
    .map(item => {
      const extra = enrichMap[item.id] || {};
      const merged = Object.assign({}, item, extra);
      if (!merged.gradeLabel) {
        merged.gradeLabel = `Lớp ${merged.grade}`;
      }
      if (!merged.exam3 && exam3Map[item.id]) {
        merged.exam3 = Object.assign({}, exam3Map[item.id]);
      } else if (merged.exam3) {
        merged.exam3 = Object.assign({}, merged.exam3);
      }
      if (merged.exam2) {
        merged.exam2 = Object.assign({}, merged.exam2);
      }
      if (!merged.exam4 && exam4Map[item.id]) {
        merged.exam4 = Object.assign({}, exam4Map[item.id]);
      }
      const tw = twistMap[item.id] || {};
      if (merged.exam2 && !merged.exam2.twistSummary && tw.e2) {
        merged.exam2.twistSummary = tw.e2;
      }
      if (merged.exam3 && !merged.exam3.twistSummary && tw.e3) {
        merged.exam3.twistSummary = tw.e3;
      }
      applyPedUpgrade(merged, pedMap[`${item.id}-1`]);
      if (merged.exam2) applyPedUpgrade(merged.exam2, pedMap[`${item.id}-2`]);
      if (merged.exam3) applyPedUpgrade(merged.exam3, pedMap[`${item.id}-3`]);
      if (merged.exam4) applyPedUpgrade(merged.exam4, pedMap[`${item.id}-4`]);

      // Attach v15 systematic curriculum taxonomy (6 domains x 5 traditions x rank 01..16)
      const tax = taxMap[merged.id] || { domain: 'comb', rank: 99, traditions: ['us'] };
      const dMeta = domainByKey[tax.domain] || { key: tax.domain, order: 9, icon: '📘', short: 'Chuyên đề', label: 'Chuyên đề Olympiad' };
      merged.domain = dMeta.key;
      merged.domainOrder = dMeta.order;
      merged.domainIcon = dMeta.icon;
      merged.domainShort = dMeta.short;
      merged.domainLabel = dMeta.label;
      merged.curriculumRank = tax.rank || 99;
      merged.traditions = Array.isArray(tax.traditions) ? tax.traditions.slice() : ['us'];
      merged.legacyCode = merged.code;
      if (tax.rank && tax.rank <= 16) {
        merged.code = `L${merged.grade} • CĐ ${String(tax.rank).padStart(2, '0')}`;
      }
      return merged;
    })
    .sort((a, b) =>
      (a.grade - b.grade) ||
      (a.domainOrder - b.domainOrder) ||
      (a.curriculumRank - b.curriculumRank) ||
      (a.id - b.id)
    );
})();
