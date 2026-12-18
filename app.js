/* ==========================================================================
   MAIN CONTROLLER V3 — CẤP ĐỘ → DẠNG TOÁN → BỘ ĐỀ → Ý TƯỞNG & BÀI GIẢI ĐẦY ĐỦ
   ========================================================================== */

(function () {
  const problems = window.PROBLEMS_DATA || [];
  const levels = window.LEVEL_METADATA || {};
  let currentId = null;       // Must start null so initial selectProblem always renders both problem & visualizer!
  let gradeFilter = '6';
  let subExam = 1;            // 1 = Đề 1 (Bài mẫu 3 cách giải), 2 = Đề 2 (Thực chiến nâng cao)
  let activeSolIdx = 'all';   // Default 'all' so ALL 3 detailed solutions are immediately visible!
  let showSolutions = true;   // Default ON ("tôi cần cả bài giải kèm theo")
  let hintOpen = false;
  let solvedSet = new Set();  // Stores keys like "101-1", "101-2"

  try {
    const saved = JSON.parse(localStorage.getItem('olympiad_solved_v3') || '[]');
    if (Array.isArray(saved)) solvedSet = new Set(saved);
    const theme = localStorage.getItem('olympiad_theme_v1');
    if (theme === 'light') document.documentElement.classList.add('light');
  } catch (_) {}

  function saveSolved() {
    try { localStorage.setItem('olympiad_solved_v3', JSON.stringify(Array.from(solvedSet))); } catch (_) {}
  }

  function isTypeSolved(id) {
    return solvedSet.has(`${id}-1`) || solvedSet.has(`${id}-2`);
  }

  function starsStr(n) {
    return '★'.repeat(n) + '☆'.repeat(Math.max(0, 5 - n));
  }

  function normalizeAns(s) {
    return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ').replace(',', '.');
  }

  function updateThemeBtn() {
    const isLight = document.documentElement.classList.contains('light');
    const btn = document.getElementById('btn-theme');
    if (btn) btn.textContent = isLight ? '🌙 Giao diện Tối' : '☀️ Giao diện Sáng';
  }

  window.toggleTheme = function () {
    document.documentElement.classList.toggle('light');
    const isLight = document.documentElement.classList.contains('light');
    try { localStorage.setItem('olympiad_theme_v1', isLight ? 'light' : 'dark'); } catch (_) {}
    updateThemeBtn();
  };

  function filteredProblems() {
    if (gradeFilter === 'all') return problems;
    const gNum = parseInt(gradeFilter, 10);
    return problems.filter(p => p.grade === gNum);
  }

  function countSolvedExamsInGrade(g) {
    let cnt = 0;
    problems.filter(p => p.grade === g).forEach(p => {
      if (solvedSet.has(`${p.id}-1`)) cnt++;
      if (solvedSet.has(`${p.id}-2`)) cnt++;
    });
    return cnt;
  }

  window.setGradeFilter = function (g) {
    gradeFilter = String(g);
    document.querySelectorAll('[data-gfilter]').forEach(btn => {
      btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
    });
    renderLevelBanner();
    const list = filteredProblems();
    if (list.length && !list.some(p => p.id === currentId)) {
      selectProblem(list[0].id);
    } else {
      renderStrip();
    }
  };

  function renderLevelBanner() {
    const banner = document.getElementById('level-banner');
    if (!banner) return;
    if (gradeFilter === 'all') {
      banner.innerHTML = `
        <div>
          <div style="font-size:16px;font-weight:800;">Toàn Bộ 4 Cấp Độ (Lớp 6 → Lớp 9) — 24 Dạng Toán • 48 Đề Kèm Bài Giải Chi Tiết</div>
          <div style="font-size:12.5px;color:var(--muted);">Mỗi dạng bài gồm 2 Đề (Đề mẫu 3 cách giải + Đề nâng cao thực chiến), phân tích ý tưởng, phát triển tư duy &amp; mô hình tương tác.</div>
        </div>
        <span class="badge badge-topic">48 Đề Toán • 96 Bài Giải Phân Tầng</span>
      `;
    } else {
      const g = parseInt(gradeFilter, 10);
      const meta = levels[g];
      const totalExamsG = problems.filter(p => p.grade === g).length * 2;
      const doneExamsG = countSolvedExamsInGrade(g);
      banner.innerHTML = `
        <div>
          <div style="font-size:16px;font-weight:800;">${meta ? meta.title : `Cấp Độ Lớp ${g}`}</div>
          <div style="font-size:12.5px;color:var(--muted);">${meta ? meta.sub : ''}</div>
        </div>
        <span class="badge badge-topic">Đã giải Lớp ${g}: ${doneExamsG} / ${totalExamsG} đề</span>
      `;
    }

    [6, 7, 8, 9].forEach(g => {
      const btn = document.querySelector(`[data-gfilter="${g}"]`);
      if (btn) {
        const totTypes = problems.filter(p => p.grade === g).length;
        btn.textContent = `Lớp ${g} (${totTypes} dạng • ${totTypes * 2} đề)`;
      }
    });
  }

  function renderStrip() {
    const strip = document.getElementById('problem-strip');
    const list = filteredProblems();
    strip.innerHTML = list.map(p => {
      const active = p.id === currentId;
      const d1 = solvedSet.has(`${p.id}-1`);
      const d2 = solvedSet.has(`${p.id}-2`);
      const checkMark = (d1 && d2) ? '✓✓' : (isTypeSolved(p.id) ? '✓' : '');
      const shortTopic = p.topic.replace(/^Dạng\s*\d+:\s*/i, '');
      return `
        <button class="prob-chip ${active ? 'active' : ''}" onclick="selectProblem(${p.id})">
          <div class="prob-chip-top">
            <span>${p.code} ${checkMark ? `<span class="solved-dot">${checkMark}</span>` : ''}</span>
            <span class="prob-chip-stars">${starsStr(p.stars)}</span>
          </div>
          <div class="prob-chip-title" title="${p.shortTitle}">${p.shortTitle}</div>
          <div style="font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;margin-top:2px;" title="${shortTopic}">
            ${shortTopic}
          </div>
        </button>
      `;
    }).join('');

    const totalExams = problems.length * 2;
    document.getElementById('progress-pill').textContent = `Đã giải: ${solvedSet.size} / ${totalExams} đề`;
    renderLevelBanner();
  }

  window.selectProblem = function (id, examNum) {
    const prob = problems.find(p => p.id === id);
    if (!prob) return;
    const changedProblem = (currentId !== id);
    currentId = id;
    subExam = examNum || 1;
    hintOpen = false;
    activeSolIdx = 'all'; // Show all 3 ways in full!

    if (gradeFilter !== 'all' && String(prob.grade) !== gradeFilter) {
      gradeFilter = String(prob.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
    }
    try {
      if (window.history && window.history.replaceState && location.protocol !== 'about:') {
        window.history.replaceState(null, '', `#bai-${id}`);
      }
    } catch (_) {
      // Safe fallback inside sandboxed srcdoc / file:// iframes
    }

    renderStrip();
    renderProblemContent(prob);
    const vizMountEl = document.getElementById('viz-mount');
    if (changedProblem || !vizMountEl || vizMountEl.children.length === 0) {
      window.mountVisualizer(prob.vizId, vizMountEl);
    }

    const vg = document.getElementById('viz-guide');
    if (vg) {
      if (prob.vizGuideHtml) {
        vg.classList.remove('hidden');
        vg.innerHTML = `🔬 <b>Hướng dẫn trực quan hóa đáp án:</b> ${prob.vizGuideHtml}`;
      } else {
        vg.classList.add('hidden');
      }
    }
  };

  window.switchSubExam = function (num) {
    subExam = num;
    hintOpen = false;
    const prob = problems.find(p => p.id === currentId);
    if (prob) renderProblemContent(prob);
  };

  window.toggleShowSolutions = function () {
    showSolutions = !showSolutions;
    const prob = problems.find(p => p.id === currentId);
    if (prob) renderProblemContent(prob);
  };

  function renderProblemContent(prob) {
    const e1Btn = document.getElementById('btn-exam-1');
    const e2Btn = document.getElementById('btn-exam-2');
    const d1Done = solvedSet.has(`${prob.id}-1`) ? ' ✓' : '';
    const d2Done = solvedSet.has(`${prob.id}-2`) ? ' ✓' : '';

    e1Btn.textContent = `📘 Đề 1: Bài Mẫu Cốt Lõi (3 Cách Giải)${d1Done}`;
    e1Btn.className = `exam-pill ${subExam === 1 ? 'active-e1' : ''}`;

    if (prob.exam2) {
      e2Btn.classList.remove('hidden');
      e2Btn.textContent = `🔥 Đề 2: Đề Thực Chiến Nâng Cao${d2Done}`;
      e2Btn.className = `exam-pill ${subExam === 2 ? 'active-e2' : ''}`;
    } else {
      e2Btn.classList.add('hidden');
    }

    const togBtn = document.getElementById('btn-toggle-sol');
    togBtn.textContent = showSolutions ? '🙈 Tạm ẩn lời giải (Chế độ tự làm)' : '👁 Hiện trọn bộ Ý tưởng & Bài giải';

    const isE2 = (subExam === 2 && prob.exam2);
    const activeExamLabel = isE2 ? prob.exam2.exam : prob.exam;

    document.getElementById('p-badges').innerHTML = `
      <span class="badge badge-grade">${prob.gradeLabel}</span>
      <span class="badge badge-topic">${prob.topic}</span>
      <span class="badge badge-exam">${activeExamLabel}</span>
      <span class="badge badge-diff">Độ khó: ${starsStr(isE2 ? Math.min(5, prob.stars + 1) : prob.stars)}</span>
    `;

    document.getElementById('p-title').textContent = isE2 ? prob.exam2.title : prob.title;
    document.getElementById('p-statement').innerHTML = isE2 ? prob.exam2.statementHtml : prob.statementHtml;

    const inp = document.getElementById('ans-input');
    inp.value = '';
    inp.placeholder = (isE2 ? prob.exam2.answerPlaceholder : prob.answerPlaceholder) || 'Nhập thử đáp số...';

    const fb = document.getElementById('ans-feedback');
    fb.className = 'feedback-msg hidden';
    fb.textContent = '';

    const hb = document.getElementById('hint-box');
    hb.classList.add('hidden');
    hb.innerHTML = prob.hintHtml;

    document.getElementById('viz-heading').textContent = prob.vizTitle;
    document.getElementById('viz-code-badge').textContent = `${prob.code} • Mô hình tương tác`;

    // Solutions & Thinking Section
    const fullWrap = document.getElementById('full-solution-wrap');
    if (!showSolutions) {
      fullWrap.classList.add('hidden');
    } else {
      fullWrap.classList.remove('hidden');
      const thinkEl = document.getElementById('thinking-box');
      const trapEl = document.getElementById('trap-box');
      const mindsetEl = document.getElementById('mindset-box');

      if (!isE2) {
        if (prob.thinkingHtml) {
          thinkEl.classList.remove('hidden');
          thinkEl.innerHTML = `<div class="thinking-title">🧭 Phân tích Ý tưởng &amp; Con đường tìm ra lời giải</div>${prob.thinkingHtml}`;
        } else {
          thinkEl.classList.add('hidden');
        }

        trapEl.classList.remove('hidden');
        trapEl.innerHTML = prob.trapHtml;

        renderE1Solutions(prob);
        const ansHtml = `<span>🎯 ${prob.finalAnswerHtml}</span>`;
        document.getElementById('top-final-ans').innerHTML = ansHtml;
        document.getElementById('final-ans').innerHTML = ansHtml;

        if (prob.mindsetHtml) {
          mindsetEl.classList.remove('hidden');
          mindsetEl.innerHTML = `
            <div class="mindset-title">🚀 Phát triển Tư duy, Tổng quát hóa &amp; Liên hệ Toán – Tin</div>
            ${prob.mindsetHtml}
            ${prob.exam2 ? `<div style="margin-top:10px;"><button class="btn btn-amber" onclick="switchSubExam(2)">🔥 Thử sức ngay Đề 2 Nâng Cao của dạng này →</button></div>` : ''}
          `;
        } else {
          mindsetEl.classList.add('hidden');
        }
      } else {
        // Render Đề 2 Full Detailed Solution
        thinkEl.classList.remove('hidden');
        thinkEl.innerHTML = `
          <div class="thinking-title">🧭 Kết nối Tư duy từ Đề 1 sang Đề 2 Thực chiến</div>
          <p style="margin:0;">Hãy áp dụng chính cấu trúc cốt lõi của <b>${prob.topic}</b> ở Đề 1, nhưng chú ý điều kiện biên và bẫy biến thể mới trong đề thi này!</p>
        `;
        trapEl.classList.add('hidden');
        document.getElementById('sol-tabs').innerHTML = '';
        document.getElementById('sol-body').innerHTML = `
          <div class="sol-card">
            <h4 class="sol-card-title">✦ Bài Giải Chi Tiết Đề 2 (Từng Bước)</h4>
            <div>${prob.exam2.solutionHtml}</div>
          </div>
        `;
        const ans2Html = `<span>🎯 ${prob.exam2.finalAnswerHtml}</span>`;
        document.getElementById('top-final-ans').innerHTML = ans2Html;
        document.getElementById('final-ans').innerHTML = ans2Html;
        mindsetEl.classList.remove('hidden');
        mindsetEl.innerHTML = `
          <div class="mindset-title">🔄 Đối chiếu lại với Đề 1</div>
          <p style="margin:0 0 8px;">Bạn có thể thử thay đổi tham số trên mô hình đồ họa tương tác bên phải hoặc quay lại Đề 1 để so sánh hai biến thể.</p>
          <button class="btn" onclick="switchSubExam(1)">← Quay lại Đề 1 (3 Cách Giải Mẫu)</button>
        `;
      }
    }

    // Bottom Prev/Next Navigation
    const idx = problems.findIndex(p => p.id === prob.id);
    const prevBtn = document.getElementById('btn-prev');
    const nextBtn = document.getElementById('btn-next');
    prevBtn.disabled = (idx <= 0);
    prevBtn.style.opacity = idx <= 0 ? '0.4' : '1';
    nextBtn.disabled = (idx >= problems.length - 1);
    nextBtn.style.opacity = idx >= problems.length - 1 ? '0.4' : '1';

    if (idx < problems.length - 1) {
      const nxt = problems[idx + 1];
      nextBtn.textContent = (nxt.grade !== prob.grade)
        ? `Sang Cấp Độ Lớp ${nxt.grade} (${nxt.code}) →`
        : `Dạng tiếp theo (${nxt.code}) →`;
    } else {
      nextBtn.textContent = 'Đã hoàn thành dạng cuối';
    }
  }

  function renderE1Solutions(prob) {
    const tabsEl = document.getElementById('sol-tabs');
    let tHtml = `
      <button class="sol-tab ${activeSolIdx === 'all' ? 'active' : ''}" onclick="setSolTab('all')">
        📖 Đầy đủ cả ${prob.solutions.length} cách giải
      </button>
    `;
    tHtml += prob.solutions.map((s, idx) => `
      <button class="sol-tab ${activeSolIdx === idx ? 'active' : ''}" onclick="setSolTab(${idx})">
        ${s.tab}
      </button>
    `).join('');
    tabsEl.innerHTML = tHtml;

    const list = activeSolIdx === 'all'
      ? prob.solutions.map((s, idx) => ({ s, idx }))
      : [{ s: prob.solutions[activeSolIdx], idx: activeSolIdx }];

    document.getElementById('sol-body').innerHTML = list.map(({ s, idx }) => `
      <div class="sol-card">
        <h4 class="sol-card-title">
          <span>✍️ ${s.tab}:</span>
          <span>${s.title}</span>
        </h4>
        <div>${s.bodyHtml}</div>
      </div>
    `).join('');
  }

  window.setSolTab = function (idx) {
    activeSolIdx = idx;
    const prob = problems.find(p => p.id === currentId);
    if (prob && subExam === 1) renderE1Solutions(prob);
  };

  window.toggleHint = function () {
    hintOpen = !hintOpen;
    document.getElementById('hint-box').classList.toggle('hidden', !hintOpen);
  };

  window.toggleCatalog = function () {
    const panel = document.getElementById('catalog-panel');
    const isHidden = panel.classList.contains('hidden');
    if (isHidden) {
      let rows = problems.map(p => `
        <tr style="border-bottom:1px solid var(--border);">
          <td style="padding:7px 9px;font-weight:700;white-space:nowrap;">${p.code}</td>
          <td style="padding:7px 9px;font-size:12.5px;color:var(--muted);">${p.topic.replace(/^Dạng\s*\d+:\s*/i, '')}</td>
          <td style="padding:7px 9px;">
            <button type="button" onclick="jumpFromCatalog(${p.id}, 1)" style="background:none;border:none;padding:0;cursor:pointer;text-align:left;color:var(--blue);font-weight:700;font-size:13px;">
              📘 Đề 1: ${p.shortTitle}
            </button>
            <div style="font-size:12px;color:var(--primary);margin-top:2px;">${p.finalAnswerHtml}</div>
          </td>
          <td style="padding:7px 9px;">
            ${p.exam2 ? `
              <button type="button" onclick="jumpFromCatalog(${p.id}, 2)" style="background:none;border:none;padding:0;cursor:pointer;text-align:left;color:var(--amber);font-weight:700;font-size:13px;">
                🔥 ${p.exam2.title}
              </button>
              <div style="font-size:12px;color:var(--primary);margin-top:2px;">${p.exam2.finalAnswerHtml}</div>
            ` : '—'}
          </td>
        </tr>
      `).join('');
      document.getElementById('catalog-body').innerHTML = `
        <table style="width:100%;border-collapse:collapse;font-size:13px;text-align:left;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);color:var(--muted);">
              <th style="padding:7px 9px;">Cấp độ</th>
              <th style="padding:7px 9px;">Chuyên đề</th>
              <th style="padding:7px 9px;">Đề 1 (Bài Mẫu 3 Cách Giải) &amp; Đáp Án</th>
              <th style="padding:7px 9px;">Đề 2 (Thực Chiến Nâng Cao) &amp; Đáp Án</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      `;
      panel.classList.remove('hidden');
    } else {
      panel.classList.add('hidden');
    }
  };

  window.jumpFromCatalog = function (id, examNum) {
    document.getElementById('catalog-panel').classList.add('hidden');
    selectProblem(id, examNum);
  };

  window.checkUserAnswer = function () {
    const prob = problems.find(p => p.id === currentId);
    if (!prob) return;
    const isE2 = (subExam === 2 && prob.exam2);
    const accepted = isE2 ? prob.exam2.acceptedAnswers : prob.acceptedAnswers;

    const raw = normalizeAns(document.getElementById('ans-input').value);
    const fb = document.getElementById('ans-feedback');
    if (!raw) {
      fb.className = 'feedback-msg';
      fb.style.background = 'var(--amber-soft)';
      fb.style.color = 'var(--amber)';
      fb.textContent = 'Hãy nhập đáp số của em vào ô trước khi bấm kiểm tra nhé!';
      return;
    }

    const ok = accepted.some(a => normalizeAns(a) === raw);
    fb.className = 'feedback-msg';
    if (ok) {
      solvedSet.add(`${prob.id}-${subExam}`);
      saveSolved();
      renderStrip();
      renderProblemContent(prob);
      const fbNew = document.getElementById('ans-feedback');
      fbNew.className = 'feedback-msg';
      fbNew.style.background = 'var(--primary-soft)';
      fbNew.style.color = 'var(--primary)';
      fbNew.textContent = '🎉 Chính xác tuyệt đối! Hãy đọc kỹ phần Phân tích ý tưởng, cả 3 cách giải và mục Phát triển tư duy bên dưới nhé!';
    } else {
      fb.style.background = 'var(--rose-soft)';
      fb.style.color = 'var(--rose)';
      fb.textContent = 'Chưa chính xác! Hãy thao tác thử trên mô hình bên phải hoặc xem phần Phân tích Ý tưởng & Bài giải chi tiết bên dưới.';
    }
  };

  window.navStep = function (delta) {
    const idx = problems.findIndex(p => p.id === currentId);
    const nextIdx = idx + delta;
    if (nextIdx >= 0 && nextIdx < problems.length) {
      const target = problems[nextIdx];
      if (gradeFilter !== 'all') gradeFilter = String(target.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(target.id, 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  function bootApp() {
    updateThemeBtn();
    const ansInp = document.getElementById('ans-input');
    if (ansInp) {
      ansInp.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') window.checkUserAnswer();
      });
    }

    const m = (location.hash || '').match(/#bai-(\d+)/);
    const hashId = m ? parseInt(m[1], 10) : null;
    const found = problems.find(p => p.id === hashId);
    if (found) {
      gradeFilter = String(found.grade);
      document.querySelectorAll('[data-gfilter]').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('data-gfilter') === gradeFilter);
      });
      selectProblem(found.id, 1);
    } else {
      setGradeFilter('6');
      const firstList = filteredProblems();
      if (firstList.length && currentId === null) {
        selectProblem(firstList[0].id, 1);
      }
    }
  }

  if (document.readyState === 'loading') {
    window.addEventListener('DOMContentLoaded', bootApp);
  } else {
    bootApp();
  }
})();
