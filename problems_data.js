/* ==========================================================================
   AGGREGATE CURRICULUM REGISTRY — 4 CẤP ĐỘ × 8 DẠNG × 4 ĐỀ = 128 ĐỀ CÓ LỜI GIẢI
   Mỗi dạng gồm: Đề 1 (Bài Mẫu 3 Cách Giải) • Đề 2 (Biến Đổi Thực Chiến) •
   Đề 3 (Giải Toán Trẻ 2024–2026) • Đề 4 (Thử Thách Khó Hơn Cuối Dạng)
   kèm Mô Hình Đồ Họa Tương Tác Riêng Cho Từng Đề!
   ========================================================================== */

window.LEVEL_METADATA = {
  6: {
    grade: 6,
    title: 'Cấp Độ Lớp 6 — Số Học, Đẳng Tích, Không Gian 3D ⇄ 2D, Cân Tam Phân & Hệ Cơ Số b (12 Dạng • 48 Đề)',
    sub: 'Đa nguồn AMC 8, MATHCOUNTS Sprint, IKMC Kangaroo, SASMO, APMOPS Singapore, Bebras Quốc tế & Australian AMC',
    color: '#10b981'
  },
  7: {
    grade: 7,
    title: 'Cấp Độ Lớp 7 — Tổ Hợp, Bất Biến, Không Gian 3D ⇄ 2D, Đa Giác Pick & Chia Kẹo Euler (12 Dạng • 48 Đề)',
    sub: 'Đa nguồn AMC 8/10, MATHCOUNTS Target, CEMC Waterloo Gauss (Canada), UKMT JMC (Anh), BmMT Berkeley & BIMC',
    color: '#3b82f6'
  },
  8: {
    grade: 8,
    title: 'Cấp Độ Lớp 8 — Đồng Dư, SFFT, Logic SAT, Origami, Đồ Thị & Kỳ Vọng Tuyến Tính (12 Dạng • 48 Đề)',
    sub: 'Đa nguồn AMC 10, MATHCOUNTS National, HMMT Harvard–MIT, CMIMC Carnegie Mellon, BMT Berkeley, UKMT IMC & USACO',
    color: '#8b5cf6'
  },
  9: {
    grade: 9,
    title: 'Cấp Độ Lớp 9 — Viète, Đường Tròn, Đa Thức Phụ, Quy Hoạch Động, Sophie Germain & ARML Relay (12 Dạng • 48 Đề)',
    sub: 'AIME, ARML Team Relay, JBMO, SMO Junior, Waterloo CCC & Tuyển sinh Chuyên KHTN, Sư Phạm, PTNK, Hà Nội 2024–2026',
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
  const exam4Map = window.EXAM4_CHALLENGES || {};
  const twistMap = window.VARIANT_TWIST_NOTES || {};
  const pedMap = window.PEDAGOGY_UPGRADE_128 || {};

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
      return merged;
    })
    .sort((a, b) => a.id - b.id);
})();
