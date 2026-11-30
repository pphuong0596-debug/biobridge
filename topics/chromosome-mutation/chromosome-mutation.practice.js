// ==========================================================================
// BIOBRIDGE — TOPIC 9: CHROMOSOME MUTATION (ĐỘT BIẾN NHIỄM SẮC THỂ)
// INTERACTIVE PRACTICE & GAMES ENGINE (Stage 6)
// 4 Core Activities + 2 Adaptive Review Activities:
// 1. structuralClassifier: Categorize 4 Types of Structural Mutations
// 2. aneuploidyCalculator: Calculate Numerical Formulas & Chromosome Counts
// 3. nondisjunctionPrediction: Meiosis I vs Meiosis II Gamete Ratios
// 4. clinicalAgriculturalMatcher: Match Syndromes & Agricultural Products
// 5. spotChromosomeError: Debunk Science Misconceptions
// 6. mistakeReview: Adaptive Flashcard Review
// Local-First Zero-Build Vanilla JS | SGK Sinh học 12 Compliant
// Fully Tri-Mode Compliant: IMMERSION (100% English), BRIDGE, SCAFFOLD
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'chromosome-mutation';

  function resolveLearningMode(candidate) {
    var valid = ['immersion', 'bridge', 'scaffold'];
    if (typeof candidate === 'string' && valid.indexOf(candidate.toLowerCase()) !== -1) {
      return candidate.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      var em = window.LearningModeEngine.getCurrentMode();
      if (em && valid.indexOf(em.toLowerCase()) !== -1) return em.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      var pm = window.PlatformPreferencesStore.getLearningMode();
      if (pm && valid.indexOf(pm.toLowerCase()) !== -1) return pm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m && valid.indexOf(m.toLowerCase()) !== -1) return m.toLowerCase();
    }
    return 'scaffold';
  }

  function rerenderPractice() {
    if (typeof window !== 'undefined' && window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
      window.BioBridgeViews.openPracticeActivity(sessionState.activeActivity, TOPIC_ID);
    }
  }

  var sessionState = {
    activeActivity: 'structuralClassifier',
    structuralClassifier: {
      answers: {}, // itemId -> 'deletion' | 'duplication' | 'inversion' | 'translocation'
      checked: false,
      score: 0
    },
    aneuploidyCalculator: {
      answers: {}, // qId -> optId
      checked: false,
      score: 0
    },
    nondisjunctionPrediction: {
      answers: {}, // qId -> optId
      checked: false,
      score: 0
    },
    clinicalMatcher: {
      answers: {}, // conditionId -> mutationId
      checked: false,
      score: 0
    },
    spotError: {
      answers: {}, // id -> boolean
      checked: false,
      score: 0
    },
    mistakeReview: {
      activeCard: 0,
      flipped: {},
      completed: false
    }
  };

  // Activity 1: Structural Classification Data
  var STRUCTURAL_ITEMS = [
    { id: 'item_1', nameEn: 'Loss of a terminal 5p arm segment carrying vital developmental genes', nameVi: 'Mất một đoạn cánh ngắn 5p mang các gene phát triển thanh quản', correct: 'deletion' },
    { id: 'item_2', nameEn: 'Section 16A is copied twice on the X chromosome, narrowing the eye in Drosophila', nameVi: 'Đoạn 16A được nhân 2 lần trên NST X làm mắt lồi thành mắt dẹt ở ruồi giấm', correct: 'duplication' },
    { id: 'item_3', nameEn: 'A central segment breaks at 2 loci, flips 180 degrees, and reinserts into the same chromosome', nameVi: 'Một đoạn đứt tại 2 điểm, quay ngược 180 độ rồi hàn gắn lại vào chính NST đó', correct: 'inversion' },
    { id: 'item_4', nameEn: 'Exchange of segments between non-homologous chromosomes 9 and 22 creating Philadelphia chromosome', nameVi: 'Trao đổi đoạn giữa hai NST không tương đồng số 9 và 22 tạo NST Philadelphia', correct: 'translocation' }
  ];

  // Activity 2: Aneuploidy Questions
  var ANEUPLOIDY_QUESTIONS = [
    {
      id: 'aq1',
      questionEn: 'In humans (2n = 46), how many chromosomes are present in a somatic cell of an individual with Down syndrome (Trisomy 21)?',
      questionVi: 'Ở người (2n = 46), tế bào sinh dưỡng của người mắc hội chứng Down (thể ba cặp 21) có bao nhiêu nhiễm sắc thể?',
      optionsEn: [
        { id: 'optA', text: '45 chromosomes (2n − 1)', correct: false },
        { id: 'optB', text: '47 chromosomes (2n + 1)', correct: true },
        { id: 'optC', text: '69 chromosomes (3n triploid)', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '45 nhiễm sắc thể (2n − 1)', correct: false },
        { id: 'optB', text: '47 nhiễm sắc thể (2n + 1)', correct: true },
        { id: 'optC', text: '69 nhiễm sắc thể (3n tam bội)', correct: false }
      ]
    },
    {
      id: 'aq2',
      questionEn: 'In humans (2n = 46), what is the chromosome count in an individual with Turner syndrome (Monosomy X)?',
      questionVi: 'Ở người (2n = 46), số lượng nhiễm sắc thể trong tế bào của người mắc hội chứng Turner (thể một XO) là bao nhiêu?',
      optionsEn: [
        { id: 'optA', text: '47 chromosomes (XXY)', correct: false },
        { id: 'optB', text: '46 chromosomes (XX)', correct: false },
        { id: 'optC', text: '45 chromosomes (45, XO = 2n − 1)', correct: true }
      ],
      optionsVi: [
        { id: 'optA', text: '47 nhiễm sắc thể (XXY)', correct: false },
        { id: 'optB', text: '46 nhiễm sắc thể (XX)', correct: false },
        { id: 'optC', text: '45 nhiễm sắc thể (45, XO = 2n − 1)', correct: true }
      ]
    },
    {
      id: 'aq3',
      questionEn: 'If a plant species has 2n = 24, how many chromosomes are found in an autotetraploid (4n) variety?',
      questionVi: 'Nếu một loài thực vật có 2n = 24, thì thể tự tứ bội (4n) của loài này có bao nhiêu nhiễm sắc thể?',
      optionsEn: [
        { id: 'optA', text: '48 chromosomes (2 × 24)', correct: true },
        { id: 'optB', text: '36 chromosomes (3n)', correct: false },
        { id: 'optC', text: '26 chromosomes (2n + 2)', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '48 nhiễm sắc thể (4n = 48)', correct: true },
        { id: 'optB', text: '36 nhiễm sắc thể (3n = 36)', correct: false },
        { id: 'optC', text: '26 nhiễm sắc thể (2n + 2)', correct: false }
      ]
    }
  ];

  // Activity 3: Nondisjunction Prediction
  var NONDISJUNCTION_QUESTIONS = [
    {
      id: 'nq1',
      questionEn: 'When nondisjunction occurs in Meiosis I for one homologous pair, what is the resulting gamete outcome?',
      questionVi: 'Khi hiện tượng không phân li xảy ra ở Giảm phân I đối với một cặp tương đồng, kết quả tạo giao tử là gì?',
      optionsEn: [
        { id: 'optA', text: '50% normal (n), 25% (n + 1), 25% (n − 1)', correct: false },
        { id: 'optB', text: '100% abnormal: 50% (n + 1) and 50% (n − 1)', correct: true },
        { id: 'optC', text: '100% diploid gametes (2n)', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '50% giao tử bình thường (n), 25% (n + 1), 25% (n − 1)', correct: false },
        { id: 'optB', text: '100% giao tử bất thường: 50% (n + 1) và 50% (n − 1)', correct: true },
        { id: 'optC', text: '100% giao tử lưỡng bội (2n)', correct: false }
      ]
    },
    {
      id: 'nq2',
      questionEn: 'When nondisjunction occurs in Meiosis II in one secondary meiocyte, what are the gamete proportions?',
      questionVi: 'Khi hiện tượng không phân li xảy ra ở Giảm phân II trong một tế bào con, tỉ lệ các giao tử tạo thành là bao nhiêu?',
      optionsEn: [
        { id: 'optA', text: '100% normal gametes (n)', correct: false },
        { id: 'optB', text: '50% normal (n), 25% (n + 1), and 25% (n − 1)', correct: true },
        { id: 'optC', text: '100% abnormal gametes', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '100% giao tử bình thường (n)', correct: false },
        { id: 'optB', text: '50% giao tử bình thường (n), 25% (n + 1) và 25% (n − 1)', correct: true },
        { id: 'optC', text: '100% giao tử bất thường', correct: false }
      ]
    }
  ];

  // Activity 4: Clinical Matcher Data
  var CLINICAL_ITEMS = [
    { id: 'c1', nameEn: 'Down Syndrome', nameVi: 'Hội chứng Down', correct: 'trisomy21', label: 'Trisomy 21 (2n + 1 = 47)' },
    { id: 'c2', nameEn: 'Turner Syndrome', nameVi: 'Hội chứng Turner', correct: 'monosomyX', label: 'Monosomy X (45, XO = 2n − 1)' },
    { id: 'c3', nameEn: 'Cri-du-chat Syndrome', nameVi: 'Hội chứng Tiếng mèo kêu', correct: 'deletion5p', label: 'Deletion 5p arm (Mất đoạn cánh ngắn NST 5)' },
    { id: 'c4', nameEn: 'Seedless Watermelon', nameVi: 'Dưa hấu không hạt', correct: 'triploid3n', label: 'Autotriploid (3n = 33 sterile)' }
  ];

  var ChromosomeMutationPractice = {
    renderPracticeWorkspace: function(preferredMode) {
      var act = sessionState.activeActivity;
      var mode = resolveLearningMode(preferredMode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var contentHtml = '';

      if (act === 'structuralClassifier') {
        contentHtml = this.renderStructuralClassifier(mode);
      } else if (act === 'aneuploidyCalculator' || act === 'aneuploidyNumbers') {
        contentHtml = this.renderAneuploidyCalculator(mode);
      } else if (act === 'nondisjunctionPrediction' || act === 'nondisjunctionOutcomes') {
        contentHtml = this.renderNondisjunctionPrediction(mode);
      } else if (act === 'clinicalMatcher' || act === 'polyploidBuilder') {
        contentHtml = this.renderClinicalMatcher(mode);
      } else if (act === 'spotChromosomeError' || act === 'spotError') {
        contentHtml = this.renderSpotChromosomeError(mode);
      } else {
        contentHtml = this.renderMistakeReview(mode);
      }

      var navBtns = [
        { id: 'structuralClassifier', labelEn: '1. Structural Classifier', labelVi: '1. Đột biến cấu trúc' },
        { id: 'aneuploidyNumbers', labelEn: '2. Aneuploidy Formulas', labelVi: '2. Công thức lệch bội' },
        { id: 'nondisjunctionOutcomes', labelEn: '3. Nondisjunction Outcomes', labelVi: '3. Không phân li' },
        { id: 'polyploidBuilder', labelEn: '4. Clinical & Polyploids', labelVi: '4. Hội chứng & Đa bội' },
        { id: 'spotChromosomeError', labelEn: '5. Spot the Error', labelVi: '5. Phát hiện lỗi sai' },
        { id: 'mistakeReview', labelEn: '6. Flashcard Review', labelVi: '6. Thẻ ôn tập' }
      ].map(function(tab) {
        var isActive = tab.id === act || (act === 'aneuploidyCalculator' && tab.id === 'aneuploidyNumbers') || (act === 'nondisjunctionPrediction' && tab.id === 'nondisjunctionOutcomes') || (act === 'clinicalMatcher' && tab.id === 'polyploidBuilder');
        var label = isImmersion ? tab.labelEn : (isBridge ? tab.labelVi : tab.labelEn);
        var activeStyle = 'background:linear-gradient(135deg, #EC4899, #DB2777); color:#FFF; font-weight:800; border:1px solid #DB2777; box-shadow:0 3px 10px rgba(219,39,119,0.3);';
        var idleStyle = 'background:var(--color-bg-subtle, #F8FAFC); color:var(--color-text-muted, #64748B); border:1px solid var(--color-border-card, #E2E8F0); font-weight:600;';
        return `
          <button type="button" class="prac-tab-btn" data-act="${tab.id}" onclick="BioBridgeChromosomeMutationPractice.switchActivity('${tab.id}')" style="padding:9px 15px; border-radius:24px; font-size:12.5px; cursor:pointer; transition:all 0.18s ease; ${isActive ? activeStyle : idleStyle}">
            ${label}
          </button>
        `;
      }).join('');

      var titleText = isImmersion ? 'Chromosome Mutation Practice & Challenges' : (isBridge ? 'Luyện tập & Thử thách Đột biến Nhiễm sắc thể' : 'Chromosome Mutation Practice & Challenges');
      var subtitleText = isImmersion
        ? 'Analyze structural chromosome rearrangements, aneuploidy formulas, and meiotic nondisjunction gamete outcomes'
        : (isBridge ? 'Vận dụng cơ chế đứt gãy, trao đổi đoạn và công thức phân li số lượng nhiễm sắc thể' : 'Analyze structural rearrangements and meiotic nondisjunction gamete outcomes');
      var backBtnText = isImmersion ? '← Back to Practice Hub' : (isBridge ? '← Về Practice Hub' : '← Back to Practice Hub');

      return `
        <div class="card practice-activity-container practice-activity-workspace" style="box-sizing:border-box; padding:24px; border-radius:18px; background:var(--color-bg-card, #FFFFFF); border:1.5px solid #F472B6; box-shadow:0 8px 30px rgba(236,72,153,0.08); margin-bottom:24px;">
          <!-- Top Header Bar -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:18px; border-bottom:1.5px solid var(--color-border-card, #E2E8F0); padding-bottom:16px;">
            <div>
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <span class="badge" style="font-size:11px; font-weight:800; color:#BE185D; text-transform:uppercase; background:#FCE7F3; border:1px solid #FBCFE8; padding:4px 10px; border-radius:12px;">
                  STAGE 6 · PRACTICE &amp; GAMES
                </span>
                <span style="font-size:12px; font-weight:700; color:#DB2777;">TOPIC 9 · CHROMOSOME MUTATIONS</span>
              </div>
              <h2 style="margin:2px 0 0 0; font-size:22px; color:var(--color-text-main, #1E293B); font-weight:800; letter-spacing:-0.02em;">
                ${titleText}
              </h2>
              <p style="margin:4px 0 0 0; font-size:13px; color:var(--color-text-muted, #64748B);">
                ${subtitleText}
              </p>
            </div>
            <button type="button" class="btn btn-secondary btn-back-hub btn-back-hub-inline" id="btn-practice-back-hub" style="padding:8px 18px; background:var(--color-bg-subtle, #F8FAFC); color:var(--color-text-main, #334155); border:1.5px solid var(--color-border-card, #CBD5E1); border-radius:24px; font-weight:700; font-size:13px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; box-shadow:0 2px 6px rgba(0,0,0,0.04);">
              ${backBtnText}
            </button>
          </div>

          <!-- Activity Tabs Bar -->
          <div style="display:flex; gap:8px; margin-bottom:22px; flex-wrap:wrap;">
            ${navBtns}
          </div>

          <!-- Active Activity Workspace Box -->
          <div style="background:var(--color-bg-subtle, #FAFAFA); border:1.5px solid var(--color-border-card, #E2E8F0); border-radius:14px; padding:22px;">
            ${contentHtml}
          </div>
        </div>
      `;
    },

    switchActivity: function(actId) {
      sessionState.activeActivity = actId;
      this.updateView();
    },

    updateView: function() {
      rerenderPractice();
    },

    // 1. Structural Classifier
    renderStructuralClassifier: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var state = sessionState.structuralClassifier;

      var cardsHtml = STRUCTURAL_ITEMS.map(function(item) {
        var ans = state.answers[item.id] || '';
        var isChecked = state.checked;
        var isCorrect = ans === item.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var subLabel = isImmersion ? '' : (isBridge ? `<p style="color:var(--color-text-muted, #64748B); font-size:12px; margin:0 0 10px 0;">${item.nameVi}</p>` : `<small style="display:block; color:var(--color-text-muted, #64748B); font-size:11.5px; margin:0 0 8px 0;">(${item.nameVi})</small>`);

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:16px; margin-bottom:12px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:var(--color-text-main, #0F172A); font-size:14px; display:block; margin-bottom:4px;">${item.nameEn}</strong>
            ${subLabel}
            <div style="display:flex; gap:8px; flex-wrap:wrap; margin-top:8px;">
              ${['deletion', 'duplication', 'inversion', 'translocation'].map(function(type) {
                var selected = ans === type;
                var bgBtn = selected ? '#EC4899' : 'var(--color-bg-subtle, #FAFAFA)';
                var textBtn = selected ? '#FFF' : 'var(--color-text-main, #334155)';
                var borderBtn = selected ? '1px solid #DB2777' : '1px solid var(--color-border-card, #CBD5E1)';
                return `
                  <button type="button" onclick="BioBridgeChromosomeMutationPractice.selectStructural('${item.id}', '${type}')" style="background:${bgBtn}; color:${textBtn}; border:${borderBtn}; padding:7px 14px; border-radius:6px; font-size:12px; font-weight:${selected ? '800' : '600'}; cursor:pointer; transition:all 0.15s ease;">
                    ${type.toUpperCase()}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 1: Structural Mutation Classifier' : (isBridge ? 'Thử thách 1: Phân loại 4 dạng Đột biến Cấu trúc NST' : 'Challenge 1: Structural Mutation Classifier');
      var hDesc = isImmersion
        ? 'Classify biological scenarios into 4 structural types: Deletion, Duplication, Inversion, and Translocation.'
        : (isBridge ? 'Phân loại các tình huống đột biến cấu trúc vào đúng 4 dạng: Mất đoạn (Deletion), Lặp đoạn (Duplication), Đảo đoạn (Inversion), Chuyển đoạn (Translocation).' : 'Classify biological scenarios into Deletion, Duplication, Inversion, and Translocation.');

      var checkBtnText = isImmersion ? 'CHECK ANSWERS →' : (isBridge ? 'KIỂM TRA ĐÁP ÁN →' : 'CHECK ANSWERS →');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#DB2777; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${cardsHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.checkStructural()" style="background:#EC4899; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(236,72,153,0.3);">
              ${checkBtnText}
            </button>
            ${state.checked ? `<span style="color:#065F46; font-size:13.5px; font-weight:800; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${state.score} / ${STRUCTURAL_ITEMS.length} Correct` : `Điểm số: ${state.score} / ${STRUCTURAL_ITEMS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectStructural: function(itemId, type) {
      sessionState.structuralClassifier.answers[itemId] = type;
      sessionState.structuralClassifier.checked = false;
      this.updateView();
    },

    checkStructural: function() {
      var state = sessionState.structuralClassifier;
      var score = 0;
      STRUCTURAL_ITEMS.forEach(function(item) {
        if (state.answers[item.id] === item.correct) score++;
      });
      state.score = score;
      state.checked = true;
      this.updateView();
    },

    // 2. Aneuploidy Calculator
    renderAneuploidyCalculator: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var state = sessionState.aneuploidyCalculator;

      var qHtml = ANEUPLOIDY_QUESTIONS.map(function(q, qIdx) {
        var userAns = state.answers[q.id];
        var isChecked = state.checked;

        var optHtml = q.optionsEn.map(function(opt, optIdx) {
          var viOpt = q.optionsVi[optIdx];
          var isSelected = userAns === opt.id;
          var border = isChecked ? (opt.correct ? '#10B981' : (isSelected ? '#EF4444' : 'var(--color-border-card, #CBD5E1)')) : (isSelected ? '#EC4899' : 'var(--color-border-card, #CBD5E1)');
          var bg = isSelected ? 'rgba(236, 72, 153, 0.08)' : 'var(--color-bg-subtle, #FAFAFA)';

          var optSub = (isImmersion || !viOpt) ? '' : `<small style="font-size:11.5px; color:var(--color-text-muted, #64748B); display:block; margin-top:2px;">${viOpt.text}</small>`;

          return `
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.selectAneuploidy('${q.id}', '${opt.id}')" style="display:flex; flex-direction:column; align-items:flex-start; width:100%; padding:10px 14px; margin-bottom:8px; background:${bg}; border:1.5px solid ${border}; border-radius:8px; cursor:pointer; text-align:left; color:var(--color-text-main, #1E293B); transition:all 0.15s ease;">
              <strong style="font-size:13px; color:var(--color-text-main, #0F172A);">${opt.text}</strong>
              ${optSub}
            </button>
          `;
        }).join('');

        var qViText = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 10px 0;">${q.questionVi}</p>`;

        return `
          <div style="background:var(--color-bg-card, #FFFFFF); border:1.5px solid var(--color-border-card, #E2E8F0); border-radius:12px; padding:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:var(--color-text-main, #0F172A); font-size:14px; display:block; margin-bottom:4px;">${qIdx + 1}. ${q.questionEn}</strong>
            ${qViText}
            ${optHtml}
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 2: Aneuploidy & Polyploidy Formula Calculator' : (isBridge ? 'Thử thách 2: Tính toán Công thức Lệch bội và Đa bội' : 'Challenge 2: Aneuploidy & Polyploidy Formula Calculator');
      var hDesc = isImmersion
        ? 'Compute chromosome counts and ploidy formulas for various numerical aberrations (2n ± 1, 2n ± 2, 3n, 4n).'
        : (isBridge ? 'Tính toán số lượng nhiễm sắc thể và công thức bộ nhiễm sắc thể cho các dạng lệch bội và đa bội.' : 'Calculate chromosome counts and formulas for numerical aberrations.');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#DB2777; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${qHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.checkAneuploidy()" style="background:#EC4899; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(236,72,153,0.3);">
              ${isImmersion ? 'CHECK FORMULAS →' : 'KIỂM TRA CÔNG THỨC →'}
            </button>
            ${state.checked ? `<span style="color:#065F46; font-size:13.5px; font-weight:800; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${state.score} / ${ANEUPLOIDY_QUESTIONS.length} Correct` : `Điểm số: ${state.score} / ${ANEUPLOIDY_QUESTIONS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectAneuploidy: function(qId, optId) {
      sessionState.aneuploidyCalculator.answers[qId] = optId;
      sessionState.aneuploidyCalculator.checked = false;
      this.updateView();
    },

    checkAneuploidy: function() {
      var state = sessionState.aneuploidyCalculator;
      var score = 0;
      ANEUPLOIDY_QUESTIONS.forEach(function(q) {
        var opt = q.optionsEn.find(function(o) { return o.id === state.answers[q.id]; });
        if (opt && opt.correct) score++;
      });
      state.score = score;
      state.checked = true;
      this.updateView();
    },

    // 3. Nondisjunction Prediction
    renderNondisjunctionPrediction: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var state = sessionState.nondisjunctionPrediction;

      var qHtml = NONDISJUNCTION_QUESTIONS.map(function(q, qIdx) {
        var userAns = state.answers[q.id];
        var isChecked = state.checked;

        var optHtml = q.optionsEn.map(function(opt, optIdx) {
          var viOpt = q.optionsVi[optIdx];
          var isSelected = userAns === opt.id;
          var border = isChecked ? (opt.correct ? '#10B981' : (isSelected ? '#EF4444' : 'var(--color-border-card, #CBD5E1)')) : (isSelected ? '#F59E0B' : 'var(--color-border-card, #CBD5E1)');
          var bg = isSelected ? 'rgba(245, 158, 11, 0.08)' : 'var(--color-bg-subtle, #FAFAFA)';

          var optSub = (isImmersion || !viOpt) ? '' : `<small style="font-size:11.5px; color:var(--color-text-muted, #64748B); display:block; margin-top:2px;">${viOpt.text}</small>`;

          return `
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.selectNondisjunction('${q.id}', '${opt.id}')" style="display:flex; flex-direction:column; align-items:flex-start; width:100%; padding:10px 14px; margin-bottom:8px; background:${bg}; border:1.5px solid ${border}; border-radius:8px; cursor:pointer; text-align:left; color:var(--color-text-main, #1E293B); transition:all 0.15s ease;">
              <strong style="font-size:13px; color:var(--color-text-main, #0F172A);">${opt.text}</strong>
              ${optSub}
            </button>
          `;
        }).join('');

        var qViText = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 10px 0;">${q.questionVi}</p>`;

        return `
          <div style="background:var(--color-bg-card, #FFFFFF); border:1.5px solid var(--color-border-card, #E2E8F0); border-radius:12px; padding:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:var(--color-text-main, #0F172A); font-size:14px; display:block; margin-bottom:4px;">${qIdx + 1}. ${q.questionEn}</strong>
            ${qViText}
            ${optHtml}
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 3: Nondisjunction Gamete Prediction' : (isBridge ? 'Thử thách 3: Dự đoán Tỉ lệ Giao tử do Không phân li' : 'Challenge 3: Nondisjunction Gamete Prediction');
      var hDesc = isImmersion
        ? 'Deduce the gamete ratios resulting from meiotic nondisjunction in Meiosis I vs Meiosis II.'
        : (isBridge ? 'Dự đoán tỉ lệ giao tử tạo thành do không phân li ở Giảm phân I so với Giảm phân II.' : 'Deduce gamete ratios from Meiosis I vs Meiosis II nondisjunction.');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${qHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.checkNondisjunction()" style="background:#D97706; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${isImmersion ? 'VERIFY PREDICTIONS →' : 'KIỂM TRA DỰ ĐOÁN →'}
            </button>
            ${state.checked ? `<span style="color:#065F46; font-size:13.5px; font-weight:800; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${state.score} / ${NONDISJUNCTION_QUESTIONS.length} Correct` : `Điểm số: ${state.score} / ${NONDISJUNCTION_QUESTIONS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectNondisjunction: function(qId, optId) {
      sessionState.nondisjunctionPrediction.answers[qId] = optId;
      sessionState.nondisjunctionPrediction.checked = false;
      this.updateView();
    },

    checkNondisjunction: function() {
      var state = sessionState.nondisjunctionPrediction;
      var score = 0;
      NONDISJUNCTION_QUESTIONS.forEach(function(q) {
        var opt = q.optionsEn.find(function(o) { return o.id === state.answers[q.id]; });
        if (opt && opt.correct) score++;
      });
      state.score = score;
      state.checked = true;
      this.updateView();
    },

    // 4. Clinical Matcher
    renderClinicalMatcher: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var state = sessionState.clinicalMatcher;

      var itemsHtml = CLINICAL_ITEMS.map(function(item) {
        var userAns = state.answers[item.id] || '';
        var isChecked = state.checked;
        var isCorrect = userAns === item.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var labelText = isImmersion ? item.nameEn : (isBridge ? `${item.nameEn} (${item.nameVi})` : `${item.nameEn} <small>(${item.nameVi})</small>`);

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:14px 18px; margin-bottom:12px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <div>
              <strong style="color:var(--color-text-main, #0F172A); font-size:14px;">${labelText}</strong>
            </div>
            <select onchange="BioBridgeChromosomeMutationPractice.selectClinical('${item.id}', this.value)" style="background:var(--color-bg-subtle, #FAFAFA); color:var(--color-text-main, #1E293B); border:1.5px solid var(--color-border-card, #CBD5E1); border-radius:8px; padding:8px 12px; font-size:13px; font-weight:600;">
              <option value="">${isImmersion ? '-- Choose Mutation --' : '-- Chọn dạng đột biến --'}</option>
              <option value="trisomy21" ${userAns === 'trisomy21' ? 'selected' : ''}>${isImmersion ? 'Trisomy 21 (2n + 1 = 47)' : 'Thể ba 21 (Trisomy 21: 2n + 1 = 47)'}</option>
              <option value="monosomyX" ${userAns === 'monosomyX' ? 'selected' : ''}>${isImmersion ? 'Monosomy X (45, XO = 2n − 1)' : 'Thể một X (Turner: 45, XO = 2n − 1)'}</option>
              <option value="deletion5p" ${userAns === 'deletion5p' ? 'selected' : ''}>${isImmersion ? 'Deletion 5p arm (Cri-du-chat)' : 'Mất đoạn cánh ngắn NST 5 (Tiếng mèo kêu)'}</option>
              <option value="triploid3n" ${userAns === 'triploid3n' ? 'selected' : ''}>${isImmersion ? 'Autotriploid (3n = 33 sterile)' : 'Tự tam bội (3n = 33 không hạt)'}</option>
            </select>
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 4: Clinical & Crop Syndrome Matcher' : (isBridge ? 'Thử thách 4: Ghép nối Hội chứng Bệnh & Ứng dụng Cây trồng' : 'Challenge 4: Clinical & Crop Syndrome Matcher');
      var hDesc = isImmersion
        ? 'Pair human genetic disorders and agricultural polyploid traits with their exact chromosomal aberrations.'
        : (isBridge ? 'Ghép nối các hội chứng bệnh ở người và đặc tính cây trồng với dạng đột biến nhiễm sắc thể tương ứng.' : 'Match human genetic disorders and crop traits with chromosomal aberrations.');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#10B981; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${itemsHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.checkClinical()" style="background:#10B981; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(16,185,129,0.3);">
              ${isImmersion ? 'VERIFY MATCHES →' : 'XÁC NHẬN GHÉP NỐI →'}
            </button>
            ${state.checked ? `<span style="color:#065F46; font-size:13.5px; font-weight:800; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${state.score} / ${CLINICAL_ITEMS.length} Correct` : `Điểm số: ${state.score} / ${CLINICAL_ITEMS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectClinical: function(itemId, value) {
      sessionState.clinicalMatcher.answers[itemId] = value;
      sessionState.clinicalMatcher.checked = false;
      this.updateView();
    },

    checkClinical: function() {
      var state = sessionState.clinicalMatcher;
      var score = 0;
      CLINICAL_ITEMS.forEach(function(item) {
        if (state.answers[item.id] === item.correct) score++;
      });
      state.score = score;
      state.checked = true;
      this.updateView();
    },

    // 5. Spot Chromosome Error
    renderSpotChromosomeError: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var state = sessionState.spotError;

      var statements = [
        { id: 's1', textEn: 'Crossing over between homologous chromosomes in prophase I is an example of translocation mutation.', textVi: 'Trao đổi chéo giữa các NST tương đồng ở kì đầu I là ví dụ của đột biến chuyển đoạn.', correct: false, explainEn: 'False: Crossing over between homologous chromosomes is normal genetic recombination, whereas translocation is an abnormal exchange between NON-homologous chromosomes.', explainVi: 'Sai: Trao đổi chéo tương đồng là tái tổ hợp bình thường; chuyển đoạn là trao đổi bất thường giữa hai NST KHÔNG tương đồng.' },
        { id: 's2', textEn: 'Individuals with Down syndrome possess 47 chromosomes in somatic cells due to trisomy of chromosome 21 (2n + 1).', textVi: 'Người mắc hội chứng Down có 47 nhiễm sắc thể trong tế bào sinh dưỡng do thể ba cặp 21 (2n + 1).', correct: true, explainEn: 'True: Down syndrome is the most prevalent viable human autosomal trisomy (2n + 1 = 47).', explainVi: 'Đúng: Hội chứng Down là dạng thể ba phổ biến nhất ở người (2n + 1 = 47).' },
        { id: 's3', textEn: 'Colchicine chemical promotes the formation of spindle fibers to accelerate chromosome separation.', textVi: 'Hóa chất colchicine kích thích hình thành thoi vô sắc để đẩy nhanh quá trình phân li nhiễm sắc thể.', correct: false, explainEn: 'False: Colchicine INHIBITS spindle fiber polymerization, preventing chromosomes from separating and thereby inducing polyploidy.', explainVi: 'Sai: Colchicine ỨC CHẾ sự hình thành thoi phân bào, ngăn cản NST phân li tạo thể đa bội.' }
      ];

      var itemsHtml = statements.map(function(stmt) {
        var ans = state.answers[stmt.id];
        var isChecked = state.checked;
        var isCorrect = ans === stmt.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var subVi = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 10px 0;">${stmt.textVi}</p>`;
        var expText = isImmersion ? stmt.explainEn : (isBridge ? `${stmt.explainEn} — ${stmt.explainVi}` : `${stmt.explainEn} (${stmt.explainVi})`);

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:16px; margin-bottom:14px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <p style="color:var(--color-text-main, #0F172A); font-size:14px; margin:0 0 6px 0; font-weight:700;">${stmt.textEn}</p>
            ${subVi}
            <div style="display:flex; gap:10px;">
              <button type="button" onclick="BioBridgeChromosomeMutationPractice.selectSpot('${stmt.id}', true)" style="background:${ans === true ? '#10B981' : 'var(--color-bg-subtle, #FAFAFA)'}; color:${ans === true ? '#FFF' : 'var(--color-text-main, #334155)'}; border:1px solid ${ans === true ? '#10B981' : 'var(--color-border-card, #CBD5E1)'}; padding:8px 16px; border-radius:6px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.15s ease;">
                ${isImmersion ? 'TRUE' : 'TRUE (ĐÚNG)'}
              </button>
              <button type="button" onclick="BioBridgeChromosomeMutationPractice.selectSpot('${stmt.id}', false)" style="background:${ans === false ? '#EF4444' : 'var(--color-bg-subtle, #FAFAFA)'}; color:${ans === false ? '#FFF' : 'var(--color-text-main, #334155)'}; border:1px solid ${ans === false ? '#EF4444' : 'var(--color-border-card, #CBD5E1)'}; padding:8px 16px; border-radius:6px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.15s ease;">
                ${isImmersion ? 'FALSE' : 'FALSE (SAI)'}
              </button>
            </div>
            ${isChecked ? `<div style="margin-top:10px; font-size:12.5px; color:${isCorrect ? '#065F46' : '#991B1B'}; font-weight:600; background:${isCorrect ? '#ECFDF5' : '#FEF2F2'}; padding:8px 12px; border-radius:6px; border:1px solid ${isCorrect ? '#A7F3D0' : '#FECACA'};">${expText}</div>` : ''}
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 5: Spot the Chromosome Error' : (isBridge ? 'Thử thách 5: Phát hiện Nhận định Sai về Đột biến NST' : 'Challenge 5: Spot the Chromosome Error');
      var hDesc = isImmersion
        ? 'Evaluate scientific claims to distinguish accurate biological facts from common misconceptions.'
        : (isBridge ? 'Phân tích các nhận định sinh học và phát hiện quan niệm sai về đột biến nhiễm sắc thể.' : 'Evaluate claims to distinguish accurate facts from misconceptions.');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#38BDF8; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${itemsHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.checkSpot()" style="background:#0284C7; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(2,132,199,0.3);">
              ${isImmersion ? 'EVALUATE CLAIMS →' : 'KIỂM TRA CÂU TRẢ LỜI →'}
            </button>
            ${state.checked ? `<span style="color:#065F46; font-size:13.5px; font-weight:800; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${state.score} / ${statements.length} Correct` : `Điểm số: ${state.score} / ${statements.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectSpot: function(id, val) {
      sessionState.spotError.answers[id] = val;
      sessionState.spotError.checked = false;
      this.updateView();
    },

    checkSpot: function() {
      var state = sessionState.spotError;
      var statements = [
        { id: 's1', correct: false },
        { id: 's2', correct: true },
        { id: 's3', correct: false }
      ];
      var score = 0;
      statements.forEach(function(s) {
        if (state.answers[s.id] === s.correct) score++;
      });
      state.score = score;
      state.checked = true;
      this.updateView();
    },

    // 6. Mistake Review Flashcards
    renderMistakeReview: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var cards = [
        { front: 'Structural mutation with 180° flip and no gene loss?', frontVi: 'Đột biến cấu trúc quay 180° và không mất gene?', back: 'Inversion (Đảo đoạn). Does not alter total gene content, but may alter gene expression order.', backVi: 'Đảo đoạn. Không làm thay đổi số lượng gene nhưng có thể thay đổi mức độ biểu hiện gene.' },
        { front: 'Nondisjunction in Meiosis I vs Meiosis II outcome?', frontVi: 'Hậu quả không phân li ở Giảm phân I so với Giảm phân II?', back: 'Meiosis I produces 100% abnormal gametes (two n+1, two n-1). Meiosis II produces 50% normal (n) and 50% abnormal (one n+1, one n-1).', backVi: 'Giảm phân I tạo 100% giao tử bất thường (2 n+1, 2 n-1). Giảm phân II tạo 50% bình thường (n) và 50% bất thường (1 n+1, 1 n-1).' },
        { front: 'Why are triploid (3n) seedless watermelons sterile?', frontVi: 'Vì sao dưa hấu tam bội (3n) không hạt và bất thụ?', back: 'Odd polyploids (3n) cannot form even homologous pairs during meiosis, leading to abortive meiotic division and seedlessness.', backVi: 'Bộ NST lẻ (3n) không bắt đôi tương đồng được trong giảm phân, làm rối loạn phân chia và không tạo hạt.' }
      ];
      var cIdx = sessionState.mistakeReview.activeCard || 0;
      var curCard = cards[cIdx] || cards[0];
      var isFlipped = !!sessionState.mistakeReview.flipped[cIdx];

      var hTitle = isImmersion ? 'Activity 6: Adaptive Concept Flashcards' : (isBridge ? 'Hoạt động 6: Thẻ Ghi nhớ Ôn tập Khái niệm Cốt lõi' : 'Activity 6: Adaptive Concept Flashcards');
      var hDesc = isImmersion
        ? `Card ${cIdx + 1} of ${cards.length}: Review breakage mechanisms, nondisjunction, and polyploidy.`
        : (isBridge ? `Thẻ ${cIdx + 1} / ${cards.length}: Củng cố kiến thức trọng tâm về cơ chế đứt gãy, công thức lệch bội và đa bội hóa.` : `Card ${cIdx + 1} of ${cards.length}: Review chromosomal mutation concepts.`);

      var tagPrompt = isFlipped
        ? (isImmersion ? 'SCIENTIFIC RESOLUTION ✓' : (isBridge ? 'ĐÁP ÁN KHOA HỌC ✓' : 'SCIENTIFIC RESOLUTION ✓'))
        : (isImmersion ? 'CORE QUESTION · CLICK TO FLIP ↻' : (isBridge ? 'CÂU HỎI (BẤM ĐỂ LẬT THẺ) ↻' : 'CORE QUESTION · CLICK TO FLIP ↻'));

      var primaryText = isFlipped ? curCard.back : curCard.front;
      var subText = isImmersion ? '' : (isBridge ? `<p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:10px 0 0 0;">${isFlipped ? curCard.backVi : curCard.frontVi}</p>` : `<small style="display:block; font-size:12px; opacity:0.8; margin-top:6px;">(${isFlipped ? curCard.backVi : curCard.frontVi})</small>`);

      return `
        <div style="text-align:center; max-width:580px; margin:0 auto;">
          <h3 style="margin:0 0 6px 0; color:#A855F7; font-size:17px; font-weight:800;">${hTitle}</h3>
          <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0 0 18px 0;">${hDesc}</p>
          <div onclick="BioBridgeChromosomeMutationPractice.flipCard(${cIdx})" style="background:${isFlipped ? '#FAF5FF' : 'var(--color-bg-card, #FFFFFF)'}; border:2px solid ${isFlipped ? '#A855F7' : 'var(--color-border-card, #CBD5E1)'}; border-radius:14px; padding:32px 20px; text-align:center; cursor:pointer; min-height:160px; display:flex; flex-direction:column; justify-content:center; align-items:center; box-shadow:0 4px 16px rgba(0,0,0,0.05); transition:all 0.2s ease;">
            <span style="font-size:11px; font-weight:800; color:#9333EA; text-transform:uppercase; margin-bottom:10px; background:rgba(168,85,247,0.12); padding:4px 12px; border-radius:12px;">${tagPrompt}</span>
            <strong style="font-size:15px; color:var(--color-text-main, #0F172A); line-height:1.55;">${primaryText}</strong>
            ${subText}
          </div>
          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:18px;">
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.prevCard(${cards.length})" style="background:var(--color-bg-subtle, #F8FAFC); color:var(--color-text-main, #334155); border:1px solid var(--color-border-card, #CBD5E1); padding:8px 16px; border-radius:8px; cursor:pointer; font-size:12.5px; font-weight:600;">${isImmersion ? '← Previous' : '← Thẻ trước'}</button>
            <span style="font-size:12px; color:var(--color-text-muted, #64748B); font-weight:700;">${isImmersion ? 'Card' : 'Thẻ'} ${cIdx + 1} / ${cards.length}</span>
            <button type="button" onclick="BioBridgeChromosomeMutationPractice.nextCard(${cards.length})" style="background:#A855F7; color:#FFF; border:none; padding:8px 16px; border-radius:8px; cursor:pointer; font-size:12.5px; font-weight:800; box-shadow:0 2px 8px rgba(168,85,247,0.3);">${isImmersion ? 'Next →' : 'Tiếp theo →'}</button>
          </div>
        </div>
      `;
    },

    flipCard: function(idx) {
      sessionState.mistakeReview.flipped[idx] = !sessionState.mistakeReview.flipped[idx];
      this.updateView();
    },

    prevCard: function(len) {
      if (sessionState.mistakeReview.activeCard > 0) {
        sessionState.mistakeReview.activeCard--;
        this.updateView();
      }
    },

    nextCard: function(len) {
      if (sessionState.mistakeReview.activeCard < len - 1) {
        sessionState.mistakeReview.activeCard++;
        this.updateView();
      }
    },

    sessionState: sessionState,
    renderActiveActivity: function(activityId, topicState) {
      if (activityId) {
        sessionState.activeActivity = activityId;
      }
      var mode = (topicState && topicState.learningMode) || resolveLearningMode();
      return this.renderPracticeWorkspace(mode);
    },

    attachPracticeEvents: function(activityId) {
      if (activityId) {
        sessionState.activeActivity = activityId;
      }
      var btnBack = document.querySelector('.btn-back-hub-inline, #btn-practice-back-hub, .btn-back-hub');
      if (btnBack) {
        btnBack.addEventListener('click', function() {
          if (typeof window !== 'undefined' && window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
            window.BioBridgeViews.openPracticeActivity(null, TOPIC_ID);
          }
        });
      }
      var tabs = document.querySelectorAll('.prac-tab-btn');
      tabs.forEach(function(tab) {
        tab.addEventListener('click', function() {
          var act = tab.getAttribute('data-act');
          if (act) {
            sessionState.activeActivity = act;
            rerenderPractice();
          }
        });
      });
    },
    attachEvents: function(activityId) { this.attachPracticeEvents(activityId); },
    getState: function() { return sessionState; }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeChromosomeMutationPractice = ChromosomeMutationPractice;
  }
})();
