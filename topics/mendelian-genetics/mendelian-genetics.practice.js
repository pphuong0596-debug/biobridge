// ==========================================================================
// BIOBRIDGE — TOPIC 10: MENDELIAN GENETICS (HỌC THUYẾT DI TRUYỀN CỦA MENDEL)
// INTERACTIVE PRACTICE & GAMES ENGINE (Stage 6)
// 6 Interactive Activities:
// 1. genotypeVsPhenotype: Classify Genotype vs Phenotype
// 2. monohybridCross: Monohybrid Punnett Calculator (3:1 & 1:2:1)
// 3. gameteBuilder: Gamete Formation Challenge (2ⁿ Product Rule)
// 4. testCrossDetective: Deduce Parent Genotypes (AA vs Aa)
// 5. dihybridProbability: Product Rule 9:3:3:1 Calculator
// 6. mistakeReview: Common Misconception Review Flashcards
// Local-First Zero-Build Vanilla JS | Constitutional Science Lock Compliant
// Fully Tri-Mode Compliant: IMMERSION (100% English), BRIDGE, SCAFFOLD
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'mendelian-genetics';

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
    activeActivity: 'genotypeVsPhenotype',
    genotypeVsPhenotype: {
      answers: {},
      checked: false,
      score: 0
    },
    monohybridCross: {
      answers: {},
      checked: false,
      score: 0
    },
    gameteBuilder: {
      answers: {},
      checked: false,
      score: 0
    },
    testCrossDetective: {
      answers: {},
      checked: false,
      score: 0
    },
    dihybridProbability: {
      answers: {},
      checked: false,
      score: 0
    },
    mistakeReview: {
      activeCard: 0,
      flipped: {},
      completed: false
    }
  };

  // Activity 1: Genotype vs Phenotype Items
  var GENOTYPE_PHENOTYPE_ITEMS = [
    { id: 'gp1', textEn: 'Allele pair "AA" for purple flower', textVi: 'Cặp allele "AA" quy định hoa tím', correct: 'genotype' },
    { id: 'gp2', textEn: 'Wrinkled green pea seed', textVi: 'Hạt đậu màu xanh và có vỏ nhăn', correct: 'phenotype' },
    { id: 'gp3', textEn: 'Heterozygous constitution "AaBb"', textVi: 'Trạng thái dị hợp hai cặp gene "AaBb"', correct: 'genotype' },
    { id: 'gp4', textEn: 'Tall plant height measuring 2 meters', textVi: 'Thân cây cao 2 mét có thể đo đếm được', correct: 'phenotype' },
    { id: 'gp5', textEn: 'Homozygous recessive code "aabb"', textVi: 'Tổ hợp mã đồng hợp lặn "aabb"', correct: 'genotype' },
    { id: 'gp6', textEn: 'White flower petals on pea blossom', textVi: 'Cánh hoa màu trắng quan sát được trên hoa đậu', correct: 'phenotype' }
  ];

  // Activity 2: Monohybrid Questions
  var MONOHYBRID_QUESTIONS = [
    {
      id: 'mq1',
      questionEn: 'In a monohybrid cross between two heterozygous plants (Aa × Aa), what fraction of the progeny will be homozygous recessive (aa)?',
      questionVi: 'Trong phép lai giữa hai cây dị hợp (Aa × Aa), tỉ lệ đời con có kiểu gene đồng hợp lặn (aa) là bao nhiêu?',
      optionsEn: [
        { id: 'optA', text: '1/2 (50%)', correct: false },
        { id: 'optB', text: '1/4 (25%)', correct: true },
        { id: 'optC', text: '3/4 (75%)', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '1/2 (50%)', correct: false },
        { id: 'optB', text: '1/4 (25%)', correct: true },
        { id: 'optC', text: '3/4 (75%)', correct: false }
      ]
    },
    {
      id: 'mq2',
      questionEn: 'What is the expected genotypic ratio in the F2 generation of a monohybrid cross under complete dominance?',
      questionVi: 'Tỉ lệ kiểu gene kỳ vọng ở thế hệ F2 của phép lai một cặp tính trạng trội hoàn toàn là gì?',
      optionsEn: [
        { id: 'optA', text: '3 dominant : 1 recessive', correct: false },
        { id: 'optB', text: '1 AA : 2 Aa : 1 aa', correct: true },
        { id: 'optC', text: '1 AA : 1 aa', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '3 trội : 1 lặn (đây là tỉ lệ kiểu hình)', correct: false },
        { id: 'optB', text: '1 AA : 2 Aa : 1 aa', correct: true },
        { id: 'optC', text: '1 AA : 1 aa', correct: false }
      ]
    }
  ];

  // Activity 3: Gamete Builder Questions
  var GAMETE_QUESTIONS = [
    {
      id: 'gq1',
      questionEn: 'How many different types of gametes can be generated by a plant with genotype AaBbCc (all gene pairs on separate chromosomes)?',
      questionVi: 'Một cây có kiểu gene AaBbCc (các cặp gene nằm trên các cặp NST khác nhau) có thể tạo ra tối đa bao nhiêu loại giao tử?',
      optionsEn: [
        { id: 'optA', text: '6 types (2 + 2 + 2)', correct: false },
        { id: 'optB', text: '8 types (2³ = 8)', correct: true },
        { id: 'optC', text: '16 types', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '6 loại (cộng nhầm 2+2+2)', correct: false },
        { id: 'optB', text: '8 loại (2³ = 8)', correct: true },
        { id: 'optC', text: '16 loại', correct: false }
      ]
    },
    {
      id: 'gq2',
      questionEn: 'What is the frequency of gamete [Ab] produced by an individual with genotype Aabb?',
      questionVi: 'Tỉ lệ giao tử [Ab] được tạo ra từ cơ thể có kiểu gene Aabb là bao nhiêu?',
      optionsEn: [
        { id: 'optA', text: '1/2 (50%)', correct: true },
        { id: 'optB', text: '1/4 (25%)', correct: false },
        { id: 'optC', text: '100%', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '1/2 (50%) vì cặp Aa cho 1/2 A và cặp bb cho 1 b: 1/2 × 1 = 1/2', correct: true },
        { id: 'optB', text: '1/4 (25%)', correct: false },
        { id: 'optC', text: '100%', correct: false }
      ]
    }
  ];

  // Activity 4: Test Cross Deduction
  var TEST_CROSS_ITEMS = [
    {
      id: 'tc1',
      scenarioEn: 'Test cross: Dominant Yellow pea × Green pea (aa) ➜ Progeny: 100% Yellow peas.',
      scenarioVi: 'Lai phân tích: Cây hạt vàng trội × Cây hạt xanh (aa) ➜ Đời con: 100% hạt vàng.',
      correct: 'AA',
      explainEn: '100% dominant progeny proves tested parent is homozygous AA.',
      explainVi: '100% đời con đồng tính trội chứng minh cây mẹ đồng hợp tử AA.'
    },
    {
      id: 'tc2',
      scenarioEn: 'Test cross: Dominant Purple flower × White flower (aa) ➜ Progeny: 48 Purple and 52 White.',
      scenarioVi: 'Lai phân tích: Cây hoa tím trội × Cây hoa trắng (aa) ➜ Đời con: 48 cây hoa tím và 52 cây hoa trắng (~1:1).',
      correct: 'Aa',
      explainEn: 'A 1:1 progeny ratio proves tested parent produced two gamete types in equal numbers (Aa).',
      explainVi: 'Tỉ lệ xấp xỉ 1:1 chứng minh cây mẹ dị hợp tử Aa.'
    }
  ];

  // Activity 5: Dihybrid Probability
  var PROBABILITY_QUESTIONS = [
    {
      id: 'pq1',
      questionEn: 'In a dihybrid cross AaBb × AaBb, what is the probability of obtaining an offspring with double recessive phenotype (green wrinkled, aabb)?',
      questionVi: 'Trong phép lai AaBb × AaBb, xác suất thu được một cá thể mang kiểu hình đồng hợp lặn cả hai tính trạng (xanh nhăn, aabb) là bao nhiêu?',
      optionsEn: [
        { id: 'optA', text: '1/16 (6.25%)', correct: true },
        { id: 'optB', text: '3/16 (18.75%)', correct: false },
        { id: 'optC', text: '9/16 (56.25%)', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '1/16 (6,25%) vì 1/4 aa × 1/4 bb = 1/16 aabb', correct: true },
        { id: 'optB', text: '3/16 (18,75%)', correct: false },
        { id: 'optC', text: '9/16 (56,25%)', correct: false }
      ]
    },
    {
      id: 'pq2',
      questionEn: 'In a dihybrid cross AaBb × AaBb, what proportion of the offspring are expected to be heterozygous for BOTH genes (AaBb)?',
      questionVi: 'Trong phép lai AaBb × AaBb, tỉ lệ đời con có kiểu gene dị hợp tử về CẢ HAI cặp gene (AaBb) là bao nhiêu?',
      optionsEn: [
        { id: 'optA', text: '1/16', correct: false },
        { id: 'optB', text: '4/16 = 1/4 (25%)', correct: true },
        { id: 'optC', text: '2/16 = 1/8', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: '1/16', correct: false },
        { id: 'optB', text: '4/16 = 1/4 (25%) vì 2/4 Aa × 2/4 Bb = 4/16 AaBb', correct: true },
        { id: 'optC', text: '2/16 = 1/8', correct: false }
      ]
    }
  ];

  // Activity 6: Common Misconceptions (Flashcards)
  var FLASHCARDS = [
    {
      front: 'Does dominant mean "more common" or "stronger in natural selection"?',
      frontVi: 'Trội có đồng nghĩa với việc "phổ biến hơn" hay "tiến hóa mạnh hơn" không?',
      back: 'NO. Dominance solely describes how alleles mask each other in heterozygotes. Many dominant alleles are extremely rare in populations.',
      backVi: 'KHÔNG. Trội chỉ mô tả tính chất biểu hiện kiểu hình lấn át ở thể dị hợp. Nhiều allele trội rất hiếm gặp trong quần thể tự nhiên.'
    },
    {
      front: 'Do alleles blend together or dilute in the F1 hybrid?',
      frontVi: 'Các allele có bị hòa lẫn hay làm loãng nhau trong cơ thể lai F1 không?',
      back: 'NO. Mendel proved alleles are discrete particles that remain 100% intact and segregate cleanly into gametes during anaphase I.',
      backVi: 'KHÔNG. Mendel đã chứng minh các allele là các hạt di truyền gián đoạn, giữ nguyên vẹn bản chất và phân li độc lập ở kì sau I.'
    },
    {
      front: 'Can independent assortment occur between genes on the SAME chromosome?',
      frontVi: 'Quy luật phân li độc lập có áp dụng cho các gene nằm trên CÙNG một nhiễm sắc thể không?',
      back: 'NO. Independent assortment strictly requires genes on DIFFERENT homologous chromosome pairs. Genes on the same chromosome are linked.',
      backVi: 'KHÔNG. Phân li độc lập bắt buộc các gene phải nằm trên các cặp NST KHÁC NHAU. Các gene trên cùng một NST sẽ di truyền liên kết.'
    }
  ];

  var MendelianGeneticsPractice = {
    sessionState: sessionState,
    renderPracticeWorkspace: function(preferredMode) {
      var mode = resolveLearningMode(preferredMode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var act = sessionState.activeActivity;
      var contentHtml = '';

      if (act === 'genotypeVsPhenotype') {
        contentHtml = this.renderGenotypeVsPhenotype(mode);
      } else if (act === 'monohybridCross') {
        contentHtml = this.renderMonohybridCross(mode);
      } else if (act === 'gameteBuilder') {
        contentHtml = this.renderGameteBuilder(mode);
      } else if (act === 'testCrossDetective') {
        contentHtml = this.renderTestCrossDetective(mode);
      } else if (act === 'dihybridProbability') {
        contentHtml = this.renderDihybridProbability(mode);
      } else {
        contentHtml = this.renderMistakeReview(mode);
      }

      var tabs = [
        { id: 'genotypeVsPhenotype', icon: '🏷️', labelEn: '1. Genotype vs Phenotype', labelVi: '1. Kiểu gene vs Kiểu hình' },
        { id: 'monohybridCross', icon: '🧮', labelEn: '2. Monohybrid Punnett', labelVi: '2. Lai 1 tính trạng' },
        { id: 'gameteBuilder', icon: '🧬', labelEn: '3. Gamete Builder', labelVi: '3. Tạo giao tử' },
        { id: 'testCrossDetective', icon: '🕵️', labelEn: '4. Test Cross Detective', labelVi: '4. Lai phân tích' },
        { id: 'dihybridProbability', icon: '📊', labelEn: '5. Dihybrid Probability', labelVi: '5. Xác suất lai 2 cặp' },
        { id: 'mistakeReview', icon: '💡', labelEn: '6. Flashcard Review', labelVi: '6. Thẻ ghi nhớ' }
      ];

      var tabsHtml = tabs.map(function(t) {
        var isCur = t.id === act;
        var label = isImmersion ? t.labelEn : (isBridge ? t.labelVi : t.labelEn);
        var activeStyle = 'background:linear-gradient(135deg, #F59E0B, #D97706); color:#FFFFFF; border:1px solid #D97706; box-shadow:0 3px 10px rgba(217,119,6,0.35); font-weight:800;';
        var idleStyle = 'background:var(--color-bg-subtle, #F8FAFC); color:var(--color-text-muted, #64748B); border:1px solid var(--color-border-card, #E2E8F0); font-weight:600;';
        return `
          <button type="button" class="prac-tab-btn" data-act="${t.id}" onclick="BioBridgeMendelianGeneticsPractice.switchActivity('${t.id}')" style="padding:9px 15px; border-radius:24px; font-size:12.5px; cursor:pointer; display:inline-flex; align-items:center; gap:6px; transition:all 0.18s ease; ${isCur ? activeStyle : idleStyle}">
            <span>${t.icon}</span>
            <span>${label}</span>
          </button>
        `;
      }).join('');

      var titleText = isImmersion ? 'Mendelian Genetics Practice & Challenges' : (isBridge ? 'Luyện tập & Thử thách Di truyền học Mendel' : 'Mendelian Genetics Practice & Challenges');
      var subtitleText = isImmersion
        ? 'Master alleles, segregation, independent assortment, and Punnett probabilities through interactive challenges'
        : (isBridge ? 'Củng cố quy luật phân li, phân li độc lập, phép lai phân tích và bài toán xác suất di truyền' : 'Master Mendelian segregation, independent assortment, and Punnett probabilities');
      var backBtnText = isImmersion ? '← Back to Practice Hub' : (isBridge ? '← Về Practice Hub' : '← Back to Practice Hub');

      return `
        <div id="mendelian-genetics-practice-root" class="card practice-activity-container practice-activity-workspace" style="box-sizing:border-box; padding:24px; border-radius:18px; background:var(--color-bg-card, #FFFFFF); border:1.5px solid #FCD34D; box-shadow:0 8px 30px rgba(217,119,6,0.08); margin-bottom:24px;">
          <!-- Top Header Bar -->
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; flex-wrap:wrap; gap:12px; border-bottom:1.5px solid var(--color-border-card, #E2E8F0); padding-bottom:16px;">
            <div>
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:4px;">
                <span class="badge" style="font-size:11px; font-weight:800; color:#B45309; text-transform:uppercase; background:#FEF3C7; border:1px solid #FDE68A; padding:4px 10px; border-radius:12px;">
                  STAGE 6 · PRACTICE &amp; GAMES
                </span>
                <span style="font-size:12px; font-weight:700; color:#D97706;">TOPIC 10 · MENDELIAN GENETICS</span>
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
            ${tabsHtml}
          </div>

          <!-- Active Activity Workspace Box -->
          <div style="background:var(--color-bg-subtle, #FAFAFA); border:1.5px solid var(--color-border-card, #E2E8F0); border-radius:14px; padding:22px; box-shadow:inset 0 1px 3px rgba(0,0,0,0.02);">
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

    // 1. Genotype vs Phenotype
    renderGenotypeVsPhenotype: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var st = sessionState.genotypeVsPhenotype;

      var cardsHtml = GENOTYPE_PHENOTYPE_ITEMS.map(function(item) {
        var ans = st.answers[item.id] || '';
        var isChecked = st.checked;
        var isCorrect = ans === item.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.06)' : 'rgba(239, 68, 68, 0.06)') : 'var(--color-bg-card, #FFFFFF)';

        var subLabel = isImmersion ? '' : (isBridge ? `<span style="font-size:12px; color:var(--color-text-muted, #64748B); display:block; margin-bottom:8px;">${item.textVi}</span>` : `<small style="font-size:11.5px; color:var(--color-text-muted, #64748B); display:block; margin-bottom:8px;">(${item.textVi})</small>`);

        var btnGenotypeText = isImmersion ? '🧬 GENOTYPE' : (isBridge ? '🧬 KIỂU GENE (Genotype)' : '🧬 GENOTYPE <small>(Kiểu gene)</small>');
        var btnPhenotypeText = isImmersion ? '🌸 PHENOTYPE' : (isBridge ? '🌸 KIỂU HÌNH (Phenotype)' : '🌸 PHENOTYPE <small>(Kiểu hình)</small>');

        var gActive = ans === 'genotype';
        var pActive = ans === 'phenotype';

        var gStyle = gActive ? 'background:#3B82F6; color:#FFF; border:1px solid #2563EB; font-weight:800; box-shadow:0 2px 6px rgba(59,130,246,0.3);' : 'background:var(--color-bg-card, #FFF); color:var(--color-text-main, #334155); border:1px solid var(--color-border-card, #CBD5E1); font-weight:600;';
        var pStyle = pActive ? 'background:#10B981; color:#FFF; border:1px solid #059669; font-weight:800; box-shadow:0 2px 6px rgba(16,185,129,0.3);' : 'background:var(--color-bg-card, #FFF); color:var(--color-text-main, #334155); border:1px solid var(--color-border-card, #CBD5E1); font-weight:600;';

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:16px; margin-bottom:12px; box-shadow:0 2px 8px rgba(0,0,0,0.03); transition:all 0.15s ease;">
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px;">
              <div style="flex:1; min-width:260px;">
                <strong style="font-size:14px; color:var(--color-text-main, #0F172A); display:block; margin-bottom:2px;">${item.textEn}</strong>
                ${subLabel}
              </div>
              <div style="display:flex; gap:10px;">
                <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectGP('${item.id}', 'genotype')" style="${gStyle} padding:8px 16px; border-radius:8px; font-size:12.5px; cursor:pointer; transition:all 0.15s ease;">
                  ${btnGenotypeText}
                </button>
                <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectGP('${item.id}', 'phenotype')" style="${pStyle} padding:8px 16px; border-radius:8px; font-size:12.5px; cursor:pointer; transition:all 0.15s ease;">
                  ${btnPhenotypeText}
                </button>
              </div>
            </div>
          </div>
        `;
      }).join('');

      var hTitle = isImmersion
        ? 'Challenge 1: Genotype vs Phenotype Classifier'
        : (isBridge ? 'Challenge 1: Genotype vs Phenotype Classifier<br><span style="font-size:14px; color:#D97706; font-weight:700;">Thử thách 1: Phân biệt Kiểu gene và Kiểu hình</span>' : 'Challenge 1: Genotype vs Phenotype Classifier');
      var hDesc = isImmersion
        ? 'Accurately classify internal genetic makeups (Genotypes) vs observable physical traits (Phenotypes).'
        : (isBridge ? 'Accurately classify internal genetic makeups (Genotypes) vs observable physical traits (Phenotypes).<br><span style="color:#059669; font-size:12.5px;">Phân biệt chính xác giữa tổ hợp mã di truyền bên trong (Genotype) và tính trạng quan sát được bên ngoài (Phenotype).</span>' : 'Accurately classify internal genetic makeups (Genotypes) vs observable traits (Phenotypes).<br><small style="color:var(--color-text-muted); font-size:12px;">(Phân biệt tổ hợp allele bên trong và tính trạng quan sát được bên ngoài)</small>');

      var checkBtnText = isImmersion ? 'CHECK ANSWERS →' : (isBridge ? 'KIỂM TRA ĐÁP ÁN (Check Answers) →' : 'CHECK ANSWERS →');
      var resetBtnText = isImmersion ? 'RESET' : (isBridge ? 'LÀM LẠI (Reset)' : 'RESET');

      var scoreFeedback = '';
      if (st.checked) {
        if (isImmersion) {
          scoreFeedback = `<div style="padding:10px 16px; border-radius:8px; font-size:13px; font-weight:700; background:#ECFDF5; color:#065F46; border:1px solid #A7F3D0;">Score: ${st.score} / ${GENOTYPE_PHENOTYPE_ITEMS.length} Correct. Allele combinations like "AA" and "AaBb" are genotypes; outward traits like "purple flower" and "wrinkled seed" are phenotypes.</div>`;
        } else if (isBridge) {
          scoreFeedback = `<div style="padding:10px 16px; border-radius:8px; font-size:13px; font-weight:700; background:#ECFDF5; color:#065F46; border:1px solid #A7F3D0;">Điểm số: ${st.score} / ${GENOTYPE_PHENOTYPE_ITEMS.length} chính xác. Kiểu gene là tổ hợp các allele bên trong (AA, AaBb); kiểu hình là tính trạng quan sát được (hoa tím, hạt nhăn).</div>`;
        } else {
          scoreFeedback = `<div style="padding:10px 16px; border-radius:8px; font-size:13px; font-weight:700; background:#ECFDF5; color:#065F46; border:1px solid #A7F3D0;">Score: ${st.score} / ${GENOTYPE_PHENOTYPE_ITEMS.length} Correct (Kiểu gene = tổ hợp allele, Kiểu hình = tính trạng).</div>`;
        }
      }

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${cardsHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.checkGP()" style="background:#D97706; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${checkBtnText}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.resetGP()" style="background:var(--color-bg-card, #FFF); color:var(--color-text-muted, #64748B); border:1px solid var(--color-border-card, #CBD5E1); padding:10px 16px; border-radius:8px; font-size:13px; cursor:pointer;">
              ${resetBtnText}
            </button>
            ${scoreFeedback}
          </div>
        </div>
      `;
    },

    selectGP: function(itemId, category) {
      sessionState.genotypeVsPhenotype.answers[itemId] = category;
      this.updateView();
    },

    checkGP: function() {
      var st = sessionState.genotypeVsPhenotype;
      var score = 0;
      GENOTYPE_PHENOTYPE_ITEMS.forEach(function(i) {
        if (st.answers[i.id] === i.correct) score++;
      });
      st.score = score;
      st.checked = true;
      this.updateView();
    },

    resetGP: function() {
      sessionState.genotypeVsPhenotype.answers = {};
      sessionState.genotypeVsPhenotype.checked = false;
      sessionState.genotypeVsPhenotype.score = 0;
      this.updateView();
    },

    // 2. Monohybrid Punnett
    renderMonohybridCross: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var st = sessionState.monohybridCross;

      var qHtml = MONOHYBRID_QUESTIONS.map(function(q, qIdx) {
        var ans = st.answers[q.id] || '';
        var isChecked = st.checked;
        var chosenOpt = q.optionsEn.find(function(o) { return o.id === ans; });
        var isCorrect = chosenOpt && chosenOpt.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var optButtons = q.optionsEn.map(function(o, idx) {
          var sel = ans === o.id;
          var viText = q.optionsVi[idx] ? q.optionsVi[idx].text : '';
          var labelHtml = isImmersion ? o.text : (isBridge ? `${o.text} <span style="font-size:12px; color:var(--color-text-muted, #64748B);">(${viText})</span>` : `${o.text} <small style="font-size:11.5px; opacity:0.8;">(${viText})</small>`);

          var optStyle = sel
            ? 'background:#FEF3C7; border:1.5px solid #D97706; color:#92400E; font-weight:700;'
            : 'background:var(--color-bg-subtle, #FAFAFA); border:1px solid var(--color-border-card, #CBD5E1); color:var(--color-text-main, #334155);';

          return `
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectMQ('${q.id}', '${o.id}')" style="${optStyle} display:block; width:100%; text-align:left; padding:11px 16px; margin-bottom:8px; border-radius:8px; font-size:13px; cursor:pointer; transition:all 0.15s ease;">
              <span style="display:inline-block; width:20px; font-weight:800; color:#D97706;">${o.id.replace('opt', '')}.</span>
              ${labelHtml}
            </button>
          `;
        }).join('');

        var qViText = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 12px 0;">${q.questionVi}</p>`;

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:var(--color-text-main, #0F172A); font-size:14.5px; display:block; margin-bottom:4px;">${qIdx + 1}. ${q.questionEn}</strong>
            ${qViText}
            <div style="margin-top:10px;">${optButtons}</div>
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 2: Monohybrid Punnett Calculator' : (isBridge ? 'Thử thách 2: Tính toán Phép lai một tính trạng (Monohybrid Cross)' : 'Challenge 2: Monohybrid Punnett Calculator');
      var hDesc = isImmersion
        ? 'Calculate expected genotypic (1:2:1) and phenotypic (3:1) ratios in monohybrid crosses under complete dominance.'
        : (isBridge ? 'Tính toán tỉ lệ kiểu gene 1:2:1 và kiểu hình 3:1 trong phép lai một cặp tính trạng trội hoàn toàn.' : 'Calculate expected genotypic (1:2:1) and phenotypic (3:1) ratios.');

      var checkBtnText = isImmersion ? 'CHECK CALCULATIONS →' : (isBridge ? 'KIỂM TRA KẾT QUẢ →' : 'CHECK ANSWERS →');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${qHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.checkMQ()" style="background:#D97706; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${checkBtnText}
            </button>
            ${st.checked ? `<span style="font-size:13.5px; font-weight:800; color:#065F46; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${st.score} / ${MONOHYBRID_QUESTIONS.length} Correct` : `Điểm số: ${st.score} / ${MONOHYBRID_QUESTIONS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectMQ: function(qId, optId) {
      sessionState.monohybridCross.answers[qId] = optId;
      this.updateView();
    },

    checkMQ: function() {
      var st = sessionState.monohybridCross;
      var score = 0;
      MONOHYBRID_QUESTIONS.forEach(function(q) {
        var chosen = q.optionsEn.find(function(o) { return o.id === st.answers[q.id]; });
        if (chosen && chosen.correct) score++;
      });
      st.score = score;
      st.checked = true;
      this.updateView();
    },

    // 3. Gamete Builder
    renderGameteBuilder: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var st = sessionState.gameteBuilder;

      var qHtml = GAMETE_QUESTIONS.map(function(q, qIdx) {
        var ans = st.answers[q.id] || '';
        var isChecked = st.checked;
        var chosenOpt = q.optionsEn.find(function(o) { return o.id === ans; });
        var isCorrect = chosenOpt && chosenOpt.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var optButtons = q.optionsEn.map(function(o, idx) {
          var sel = ans === o.id;
          var viText = q.optionsVi[idx] ? q.optionsVi[idx].text : '';
          var labelHtml = isImmersion ? o.text : (isBridge ? `${o.text} <span style="font-size:12px; color:var(--color-text-muted, #64748B);">(${viText})</span>` : `${o.text} <small style="font-size:11.5px; opacity:0.8;">(${viText})</small>`);

          var optStyle = sel
            ? 'background:#FEF3C7; border:1.5px solid #D97706; color:#92400E; font-weight:700;'
            : 'background:var(--color-bg-subtle, #FAFAFA); border:1px solid var(--color-border-card, #CBD5E1); color:var(--color-text-main, #334155);';

          return `
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectGQ('${q.id}', '${o.id}')" style="${optStyle} display:block; width:100%; text-align:left; padding:11px 16px; margin-bottom:8px; border-radius:8px; font-size:13px; cursor:pointer; transition:all 0.15s ease;">
              <span style="display:inline-block; width:20px; font-weight:800; color:#D97706;">${o.id.replace('opt', '')}.</span>
              ${labelHtml}
            </button>
          `;
        }).join('');

        var qViText = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 12px 0;">${q.questionVi}</p>`;

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:var(--color-text-main, #0F172A); font-size:14.5px; display:block; margin-bottom:4px;">${qIdx + 1}. ${q.questionEn}</strong>
            ${qViText}
            <div style="margin-top:10px;">${optButtons}</div>
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 3: Meiotic Gamete Builder' : (isBridge ? 'Thử thách 3: Xây dựng Giao tử trong Giảm phân (Gamete Builder)' : 'Challenge 3: Meiotic Gamete Builder');
      var hDesc = isImmersion
        ? 'Determine the number (2ⁿ rule) and probability of specific gamete types generated during meiosis.'
        : (isBridge ? 'Xác định số lượng (công thức 2ⁿ) và tỉ lệ từng loại giao tử tạo ra trong giảm phân.' : 'Determine unique gamete types and frequencies (2ⁿ formula).');

      var checkBtnText = isImmersion ? 'VERIFY GAMETES →' : (isBridge ? 'KIỂM TRA GIAO TỬ →' : 'VERIFY GAMETES →');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${qHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.checkGQ()" style="background:#D97706; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${checkBtnText}
            </button>
            ${st.checked ? `<span style="font-size:13.5px; font-weight:800; color:#065F46; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${st.score} / ${GAMETE_QUESTIONS.length} Correct` : `Điểm số: ${st.score} / ${GAMETE_QUESTIONS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectGQ: function(qId, optId) {
      sessionState.gameteBuilder.answers[qId] = optId;
      this.updateView();
    },

    checkGQ: function() {
      var st = sessionState.gameteBuilder;
      var score = 0;
      GAMETE_QUESTIONS.forEach(function(q) {
        var chosen = q.optionsEn.find(function(o) { return o.id === st.answers[q.id]; });
        if (chosen && chosen.correct) score++;
      });
      st.score = score;
      st.checked = true;
      this.updateView();
    },

    // 4. Test Cross Detective
    renderTestCrossDetective: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var st = sessionState.testCrossDetective;

      var itemsHtml = TEST_CROSS_ITEMS.map(function(item) {
        var ans = st.answers[item.id] || '';
        var isChecked = st.checked;
        var isCorrect = ans === item.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var scVi = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 12px 0;">${item.scenarioVi}</p>`;

        var btnAA = isImmersion ? 'Parent: AA (Homozygous)' : (isBridge ? 'Cây bố mẹ: AA (Đồng hợp)' : 'Parent: AA (Homozygous)');
        var btnAa = isImmersion ? 'Parent: Aa (Heterozygous)' : (isBridge ? 'Cây bố mẹ: Aa (Dị hợp)' : 'Parent: Aa (Heterozygous)');

        var expText = isImmersion ? item.explainEn : (isBridge ? `${item.explainEn} — ${item.explainVi}` : `${item.explainEn} (${item.explainVi})`);

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:#B45309; font-size:14.5px; display:block; margin-bottom:4px;">${item.scenarioEn}</strong>
            ${scVi}
            <div style="display:flex; gap:12px; margin-top:10px;">
              <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectTC('${item.id}', 'AA')" style="background:${ans === 'AA' ? '#D97706' : 'var(--color-bg-subtle, #FAFAFA)'}; color:${ans === 'AA' ? '#FFF' : 'var(--color-text-main, #334155)'}; border:1px solid ${ans === 'AA' ? '#D97706' : 'var(--color-border-card, #CBD5E1)'}; font-weight:800; padding:10px 18px; border-radius:8px; font-size:13px; cursor:pointer; transition:all 0.15s ease;">
                ${btnAA}
              </button>
              <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectTC('${item.id}', 'Aa')" style="background:${ans === 'Aa' ? '#D97706' : 'var(--color-bg-subtle, #FAFAFA)'}; color:${ans === 'Aa' ? '#FFF' : 'var(--color-text-main, #334155)'}; border:1px solid ${ans === 'Aa' ? '#D97706' : 'var(--color-border-card, #CBD5E1)'}; font-weight:800; padding:10px 18px; border-radius:8px; font-size:13px; cursor:pointer; transition:all 0.15s ease;">
                ${btnAa}
              </button>
            </div>
            ${isChecked ? `<div style="margin-top:12px; font-size:13px; font-weight:700; color:${isCorrect ? '#065F46' : '#991B1B'}; background:${isCorrect ? '#ECFDF5' : '#FEF2F2'}; padding:8px 12px; border-radius:6px; border:1px solid ${isCorrect ? '#A7F3D0' : '#FECACA'};">${expText}</div>` : ''}
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 4: Test Cross Detective' : (isBridge ? 'Thử thách 4: Thám tử Lai phân tích (Test Cross Detective)' : 'Challenge 4: Test Cross Detective');
      var hDesc = isImmersion
        ? 'Deduce the unknown parent genotype (AA vs Aa) from the phenotypic ratio of test cross offspring (with homozygous recessive aa).'
        : (isBridge ? 'Suy luận kiểu gene của cá thể trội (AA hay Aa) dựa trên tỉ lệ kiểu hình đời con của phép lai phân tích với (aa).' : 'Deduce parent genotype from test cross progeny ratios.');

      var checkBtnText = isImmersion ? 'VERIFY DEDUCTIONS →' : (isBridge ? 'XÁC NHẬN SUY LUẬN →' : 'CHECK DEDUCTIONS →');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${itemsHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.checkTC()" style="background:#D97706; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${checkBtnText}
            </button>
            ${st.checked ? `<span style="font-size:13.5px; font-weight:800; color:#065F46; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${st.score} / ${TEST_CROSS_ITEMS.length} Correct` : `Điểm số: ${st.score} / ${TEST_CROSS_ITEMS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectTC: function(itemId, genotype) {
      sessionState.testCrossDetective.answers[itemId] = genotype;
      this.updateView();
    },

    checkTC: function() {
      var st = sessionState.testCrossDetective;
      var score = 0;
      TEST_CROSS_ITEMS.forEach(function(item) {
        if (st.answers[item.id] === item.correct) score++;
      });
      st.score = score;
      st.checked = true;
      this.updateView();
    },

    // 5. Dihybrid Probability
    renderDihybridProbability: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var st = sessionState.dihybridProbability;

      var qHtml = PROBABILITY_QUESTIONS.map(function(q, qIdx) {
        var ans = st.answers[q.id] || '';
        var isChecked = st.checked;
        var chosenOpt = q.optionsEn.find(function(o) { return o.id === ans; });
        var isCorrect = chosenOpt && chosenOpt.correct;
        var border = isChecked ? (isCorrect ? '#10B981' : '#EF4444') : 'var(--color-border-card, #E2E8F0)';
        var bg = isChecked ? (isCorrect ? 'rgba(16, 185, 129, 0.05)' : 'rgba(239, 68, 68, 0.05)') : 'var(--color-bg-card, #FFFFFF)';

        var optButtons = q.optionsEn.map(function(o, idx) {
          var sel = ans === o.id;
          var viText = q.optionsVi[idx] ? q.optionsVi[idx].text : '';
          var labelHtml = isImmersion ? o.text : (isBridge ? `${o.text} <span style="font-size:12px; color:var(--color-text-muted, #64748B);">(${viText})</span>` : `${o.text} <small style="font-size:11.5px; opacity:0.8;">(${viText})</small>`);

          var optStyle = sel
            ? 'background:#FEF3C7; border:1.5px solid #D97706; color:#92400E; font-weight:700;'
            : 'background:var(--color-bg-subtle, #FAFAFA); border:1px solid var(--color-border-card, #CBD5E1); color:var(--color-text-main, #334155);';

          return `
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.selectPQ('${q.id}', '${o.id}')" style="${optStyle} display:block; width:100%; text-align:left; padding:11px 16px; margin-bottom:8px; border-radius:8px; font-size:13px; cursor:pointer; transition:all 0.15s ease;">
              <span style="display:inline-block; width:20px; font-weight:800; color:#D97706;">${o.id.replace('opt', '')}.</span>
              ${labelHtml}
            </button>
          `;
        }).join('');

        var qViText = isImmersion ? '' : `<p style="color:var(--color-text-muted, #64748B); font-size:12.5px; margin:0 0 12px 0;">${q.questionVi}</p>`;

        return `
          <div style="background:${bg}; border:1.5px solid ${border}; border-radius:12px; padding:18px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
            <strong style="color:var(--color-text-main, #0F172A); font-size:14.5px; display:block; margin-bottom:4px;">${qIdx + 1}. ${q.questionEn}</strong>
            ${qViText}
            <div style="margin-top:10px;">${optButtons}</div>
          </div>
        `;
      }).join('');

      var hTitle = isImmersion ? 'Challenge 5: Dihybrid Probability (Product Rule)' : (isBridge ? 'Thử thách 5: Xác suất Lai hai cặp tính trạng (Quy tắc nhân xác suất)' : 'Challenge 5: Dihybrid Probability');
      var hDesc = isImmersion
        ? 'Apply the product rule for independent events: P(A and B) = P(A) × P(B) to compute multi-hybrid cross probabilities.'
        : (isBridge ? 'Vận dụng quy tắc nhân xác suất cho các biến cố độc lập: P(A và B) = P(A) × P(B) để tính toán tỉ lệ đời con.' : 'Apply product rule P(A and B) = P(A) × P(B) to calculate offspring probabilities.');

      var checkBtnText = isImmersion ? 'CALCULATE PROBABILITIES →' : (isBridge ? 'KIỂM TRA XÁC SUẤT →' : 'CHECK PROBABILITIES →');

      return `
        <div>
          <div style="margin-bottom:16px;">
            <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
            <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0;">${hDesc}</p>
          </div>
          ${qHtml}
          <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.checkPQ()" style="background:#D97706; color:#FFF; font-weight:800; border:none; padding:10px 22px; border-radius:8px; font-size:13px; cursor:pointer; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${checkBtnText}
            </button>
            ${st.checked ? `<span style="font-size:13.5px; font-weight:800; color:#065F46; background:#ECFDF5; padding:8px 14px; border-radius:6px; border:1px solid #A7F3D0;">${isImmersion ? `Score: ${st.score} / ${PROBABILITY_QUESTIONS.length} Correct` : `Điểm số: ${st.score} / ${PROBABILITY_QUESTIONS.length} chính xác`}</span>` : ''}
          </div>
        </div>
      `;
    },

    selectPQ: function(qId, optId) {
      sessionState.dihybridProbability.answers[qId] = optId;
      this.updateView();
    },

    checkPQ: function() {
      var st = sessionState.dihybridProbability;
      var score = 0;
      PROBABILITY_QUESTIONS.forEach(function(q) {
        var chosen = q.optionsEn.find(function(o) { return o.id === st.answers[q.id]; });
        if (chosen && chosen.correct) score++;
      });
      st.score = score;
      st.checked = true;
      this.updateView();
    },

    // 6. Flashcard Review
    renderMistakeReview: function(mode) {
      mode = resolveLearningMode(mode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var curIdx = sessionState.mistakeReview.activeCard;
      var card = FLASHCARDS[curIdx] || FLASHCARDS[0];
      var isFlipped = !!sessionState.mistakeReview.flipped[curIdx];

      var hTitle = isImmersion ? 'Challenge 6: Adaptive Misconception Flashcards' : (isBridge ? 'Thử thách 6: Thẻ ghi nhớ Gỡ bỏ Ngộ nhận Di truyền học Mendel' : 'Challenge 6: Adaptive Concept Flashcards');
      var hDesc = isImmersion
        ? `Card ${curIdx + 1} of ${FLASHCARDS.length}: Review and debunk common misconceptions regarding dominance, blending, and chromosome linkage.`
        : (isBridge ? `Thẻ ${curIdx + 1} / ${FLASHCARDS.length}: Ôn tập và giải mã các ngộ nhận phổ biến về tính trội, di truyền hòa hợp và phân li độc lập.` : `Card ${curIdx + 1} of ${FLASHCARDS.length}: Review core Mendelian misconceptions.`);

      var tagPrompt = isFlipped
        ? (isImmersion ? 'SCIENTIFIC RESOLUTION ✓' : (isBridge ? 'LỜI GIẢI KHOA HỌC CHUẨN XÁC ✓' : 'SCIENTIFIC RESOLUTION ✓'))
        : (isImmersion ? 'CORE INQUIRY · TAP TO REVEAL ↻' : (isBridge ? 'CÂU HỎI CỐT LÕI (BẤM ĐỂ LẬT THẺ) ↻' : 'CORE INQUIRY · TAP TO REVEAL ↻'));

      var primaryText = isFlipped ? card.back : card.front;
      var subText = isImmersion ? '' : (isBridge ? `<p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:12px 0 0 0; line-height:1.5;">${isFlipped ? card.backVi : card.frontVi}</p>` : `<small style="display:block; font-size:12px; opacity:0.8; margin-top:8px;">(${isFlipped ? card.backVi : card.frontVi})</small>`);

      var prevBtn = isImmersion ? '← Previous Card' : (isBridge ? '← Thẻ trước' : '← Previous Card');
      var nextBtn = isImmersion ? 'Next Card →' : (isBridge ? 'Thẻ tiếp theo →' : 'Next Card →');
      var flipBtn = isImmersion ? 'Flip Card ↻' : (isBridge ? 'Lật thẻ ↻' : 'Flip Card ↻');

      return `
        <div style="text-align:center; max-width:580px; margin:0 auto;">
          <h3 style="margin:0 0 6px 0; color:#D97706; font-size:17px; font-weight:800;">${hTitle}</h3>
          <p style="font-size:13px; color:var(--color-text-muted, #64748B); margin:0 0 20px 0;">${hDesc}</p>

          <div onclick="BioBridgeMendelianGeneticsPractice.flipCard(${curIdx})" style="background:${isFlipped ? '#FEF3C7' : 'var(--color-bg-card, #FFFFFF)'}; border:2px solid ${isFlipped ? '#F59E0B' : 'var(--color-border-card, #CBD5E1)'}; border-radius:16px; padding:32px 24px; min-height:180px; cursor:pointer; display:flex; flex-direction:column; justify-content:center; align-items:center; box-shadow:0 6px 20px rgba(0,0,0,0.05); transition:all 0.2s cubic-bezier(0.16, 1, 0.3, 1);">
            <span style="font-size:11px; font-weight:800; color:#B45309; text-transform:uppercase; letter-spacing:0.04em; margin-bottom:12px; background:rgba(217,119,6,0.12); padding:4px 12px; border-radius:12px;">
              ${tagPrompt}
            </span>
            <strong style="font-size:16px; color:var(--color-text-main, #0F172A); line-height:1.55; display:block;">
              ${primaryText}
            </strong>
            ${subText}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px;">
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.prevCard()" ${curIdx === 0 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : 'style="cursor:pointer;"'} style="background:var(--color-bg-subtle, #F8FAFC); color:var(--color-text-main, #334155); border:1px solid var(--color-border-card, #CBD5E1); padding:9px 18px; border-radius:8px; font-size:13px; font-weight:600;">
              ${prevBtn}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.flipCard(${curIdx})" style="background:#FFF; color:#D97706; border:1.5px solid #F59E0B; padding:8px 16px; border-radius:20px; font-size:12px; font-weight:700; cursor:pointer;">
              ${flipBtn}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsPractice.nextCard()" ${curIdx === FLASHCARDS.length - 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : 'style="cursor:pointer;"'} style="background:#D97706; color:#FFF; border:none; padding:9px 18px; border-radius:8px; font-weight:800; font-size:13px; box-shadow:0 3px 10px rgba(217,119,6,0.3);">
              ${nextBtn}
            </button>
          </div>
        </div>
      `;
    },

    flipCard: function(idx) {
      sessionState.mistakeReview.flipped[idx] = !sessionState.mistakeReview.flipped[idx];
      this.updateView();
    },

    prevCard: function() {
      if (sessionState.mistakeReview.activeCard > 0) {
        sessionState.mistakeReview.activeCard--;
        this.updateView();
      }
    },

    nextCard: function() {
      if (sessionState.mistakeReview.activeCard < FLASHCARDS.length - 1) {
        sessionState.mistakeReview.activeCard++;
        this.updateView();
      }
    },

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
    window.BioBridgeMendelianGeneticsPractice = MendelianGeneticsPractice;
  }
})();
