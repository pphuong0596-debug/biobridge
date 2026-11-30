// ==========================================================================
// BIOBRIDGE — TOPIC 8: CHROMOSOME (NHIỄM SẮC THỂ)
// INTERACTIVE PRACTICE ACTIVITIES ENGINE (Stage 6)
// 4 Core Activities + 2 Adaptive Review Activities:
// 1. packagingOrder: Chronological & Diameter Sequence of Chromatin Folding
// 2. labelChromosomeParts: Morphological Landmarks (Centromere, Telomere, Kinetochore, Arms)
// 3. locusHomologs: Linear Gene Distribution & Allele Positioning on Homologous Pairs
// 4. condensedOrDecondensed: Functional State Classification (Transcription vs Segregation)
// Local-First Zero-Build Vanilla JS | SGK Sinh học 12 Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'chromosome';

  var sessionState = {
    activeActivity: null,
    // Activity 1: Packaging Order
    packagingOrder: {
      userOrder: ['item_30nm', 'item_2nm', 'item_700nm', 'item_10nm', 'item_1400nm', 'item_300nm'],
      checked: false,
      isCorrect: false
    },
    // Activity 2: Label Chromosome Parts
    labelParts: {
      answers: {}, // partId -> slotId
      checked: false
    },
    // Activity 3: Locus & Homologs
    locusHomologs: {
      answers: {}, // qId -> optId
      checked: false
    },
    // Activity 4: Condensed or Decondensed
    compactionClass: {
      answers: {}, // itemId -> 'condensed' | 'decondensed'
      checked: false
    },
    // Activity 5: Spot Error
    spotError: {
      answers: {}, // spotId -> boolean
      checked: false
    },
    // Activity 6: Adaptive Mistake Review
    mistakeReview: {
      activeCard: 0,
      flipped: {},
      completed: false
    }
  };

  // Activity 1 Data
  var PACKAGING_ITEMS = [
    { id: 'item_2nm', nameEn: 'DNA Double Helix', nameVi: 'Phân tử DNA xoắn kép', diameter: '2 nm', order: 1 },
    { id: 'item_10nm', nameEn: 'Nucleosome Chain (Basic Fiber)', nameVi: 'Sợi cơ bản / Chuỗi nucleosome', diameter: '10 nm', order: 2 },
    { id: 'item_30nm', nameEn: 'Chromatin Fiber (Solenoid)', nameVi: 'Sợi nhiễm sắc', diameter: '30 nm', order: 3 },
    { id: 'item_300nm', nameEn: 'Looped Domains (Supercoil)', nameVi: 'Sợi siêu xoắn / Vùng xếp cuộn', diameter: '300 nm', order: 4 },
    { id: 'item_700nm', nameEn: 'Chromatid', nameVi: 'Sợi cromatit (Chromatid)', diameter: '700 nm', order: 5 },
    { id: 'item_1400nm', nameEn: 'Metaphase Chromosome', nameVi: 'Nhiễm sắc thể kép kì giữa', diameter: '1400 nm', order: 6 }
  ];

  // Activity 2 Data: Label Parts
  var LABEL_PARTS = [
    { id: 'centromere', nameEn: 'Centromere (Primary Constriction)', nameVi: 'Tâm động (Eo thắt sơ cấp)', desc: 'Connects two chromatids and divides chromosome into p and q arms', descVi: 'Nối 2 chromatid và chia NST thành cánh p và q' },
    { id: 'kinetochore', nameEn: 'Kinetochore', nameVi: 'Thể động', desc: 'Protein disc where spindle fibers attach during division', descVi: 'Đĩa protein nơi thoi vô sắc đính vào' },
    { id: 'telomere', nameEn: 'Telomere', nameVi: 'Đầu mút', desc: 'Protective caps at chromosome ends preventing degradation and fusion', descVi: 'Nắp bảo vệ ở hai đầu mút NST tránh bị dính' },
    { id: 'pArm', nameEn: 'Short Arm (p)', nameVi: 'Cánh ngắn (p)', desc: 'Upper shorter arm above the centromere', descVi: 'Cánh phía trên tâm động' },
    { id: 'qArm', nameEn: 'Long Arm (q)', nameVi: 'Cánh dài (q)', desc: 'Lower longer arm below the centromere', descVi: 'Cánh phía dưới tâm động' },
    { id: 'chromatid', nameEn: 'Sister Chromatids', nameVi: 'Hai chromatid chị em', desc: 'Identical paired DNA copies formed after replication', descVi: 'Hai sợi giống hệt nhau sau khi nhân đôi' }
  ];

  // Activity 3 Data: Locus Questions
  var LOCUS_QUESTIONS = [
    {
      id: 'lq1',
      questionEn: 'On a pair of homologous chromosomes, where are alleles of the same gene located?',
      questionVi: 'Trên cặp nhiễm sắc thể tương đồng, các allele của cùng một gene luôn nằm ở đâu?',
      optionsEn: [
        { id: 'optA', text: 'At completely random loci on any chromosome', correct: false },
        { id: 'optB', text: 'At the exact corresponding identical locus', correct: true },
        { id: 'optC', text: 'Exclusively inside the kinetochore protein disc', correct: false }
      ],
      optionsVi: [
        { id: 'optA', text: 'Nằm ngẫu nhiên ở các locus khác nhau trên các NST bất kỳ', correct: false },
        { id: 'optB', text: 'Nằm tại cùng một vị trí locus tương ứng xác định', correct: true },
        { id: 'optC', text: 'Chỉ nằm bên trong thể động kinetochore', correct: false }
      ]
    },
    {
      id: 'lq2',
      questionEn: 'How are different genes arranged along the length of a chromosome?',
      questionVi: 'Các gene khác nhau được phân bố như thế nào dọc theo chiều dài nhiễm sắc thể?',
      optionsEn: [
        { id: 'optA', text: 'Clumped in a single ball at the centromere', correct: false },
        { id: 'optB', text: 'Scattered randomly outside the chromatin fiber', correct: false },
        { id: 'optC', text: 'Arranged in a strict linear order along the chromosome length', correct: true }
      ],
      optionsVi: [
        { id: 'optA', text: 'Tụ lại thành một khối duy nhất tại tâm động', correct: false },
        { id: 'optB', text: 'Nằm rải rác ngoài sợi nhiễm sắc', correct: false },
        { id: 'optC', text: 'Sắp xếp tuyến tính dọc theo chiều dài của nhiễm sắc thể', correct: true }
      ]
    }
  ];

  // Activity 4 Data: Condensed vs Decondensed
  var CLASSIFY_ITEMS = [
    { id: 'c1', textEn: 'RNA polymerase transcribes mRNA during interphase', textVi: 'RNA polymerase phiên mã tạo mRNA trong kì trung gian', type: 'decondensed' },
    { id: 'c2', textEn: 'Spindle fibers move chromosomes during anaphase', textVi: 'Thoi vô sắc kéo các chromatid di chuyển ở kì sau', type: 'condensed' },
    { id: 'c3', textEn: 'DNA polymerase replicates DNA during S phase', textVi: 'DNA polymerase nhân đôi phân tử DNA trong pha S', type: 'decondensed' },
    { id: 'c4', textEn: 'Chromosomes line up at the equatorial plane during metaphase', textVi: 'Nhiễm sắc thể xếp một hàng trên mặt phẳng xích đạo ở kì giữa', type: 'condensed' }
  ];

  // Activity 6: Mistake Review Flashcards
  var MISTAKE_CARDS = [
    {
      id: 'mc1',
      questionVi: 'Histone có mang mã di truyền để dịch mã thành protein không?',
      questionEn: 'Do histones carry genetic code translated into proteins?',
      answerVi: 'KHÔNG. Protein histone là bộ khung cấu trúc để DNA quấn quanh, có tính kiềm, tích điện dương. Mã di truyền nằm ở trình tự các nucleotide của phân tử DNA.',
      answerEn: 'NO. Histones are basic, positively charged structural proteins that package DNA. The genetic code resides in the nucleotide sequence of genomic DNA.'
    },
    {
      id: 'mc2',
      questionVi: 'Vì sao nhiễm sắc thể dãn xoắn ở kì trung gian và đóng xoắn ở kì giữa?',
      questionEn: 'Why do chromosomes decondense in interphase and condense at metaphase?',
      answerVi: 'Dãn xoắn ở kì trung gian để lộ mạch khuôn cho enzyme phiên mã và nhân đôi tiếp cận. Đóng xoắn cực đại ở kì giữa giúp thu gọn thể tích, dễ di chuyển và phân li mà không bị rối hay đứt gãy.',
      answerEn: 'Decondensation in interphase allows enzymes access for transcription and replication. Maximum condensation at metaphase packages DNA into compact bodies for snag-free segregation.'
    },
    {
      id: 'mc3',
      questionVi: 'Nucleosome gồm mấy phân tử histone và đoạn DNA dài bao nhiêu?',
      questionEn: 'How many histones and what length of DNA make up a nucleosome?',
      answerVi: 'Khối lõi gồm 8 phân tử histone (bát tử: 2 H2A, 2 H2B, 2 H3, 2 H4) quấn quanh bởi đoạn DNA dài ~146 cặp nucleotide (khoảng 1¾ vòng).',
      answerEn: 'A core octamer of 8 histones (2 copies each of H2A, H2B, H3, H4) wrapped ~1.75 turns by ~146 base pairs of DNA.'
    }
  ];

  function getLearningMode() {
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      var lm = window.LearningModeEngine.getCurrentMode();
      if (lm) return lm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return (window.PlatformPreferencesStore.getLearningMode() || '').toLowerCase();
    }
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m) return m.toLowerCase();
    }
    return 'scaffold';
  }

  function getTopicState() {
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
      return window.BioBridgeTopicStateAdapter.load(TOPIC_ID) || {};
    }
    return {};
  }

  function saveTopicState(st) {
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
      window.BioBridgeTopicStateAdapter.save(TOPIC_ID, st);
    }
  }

  function markActivityComplete(actId) {
    var st = getTopicState();
    if (!st.practice) st.practice = {};
    if (!st.practice.completedActivities) st.practice.completedActivities = [];
    if (st.practice.completedActivities.indexOf(actId) === -1) {
      st.practice.completedActivities.push(actId);
    }
    if (st.practice.completedActivities.length >= 3) {
      if (!st.completedStages) st.completedStages = [];
      if (st.completedStages.indexOf('practiceGames') === -1) {
        st.completedStages.push('practiceGames');
      }
      st.progress = Math.max(st.progress || 0, 85);
    }
    saveTopicState(st);
  }

  // ==========================================================================
  // RENDER PRACTICE WORKSPACE
  // ==========================================================================
  function renderPracticeWorkspace(activityId, topicState) {
    sessionState.activeActivity = activityId || 'packagingOrder';
    var mode = (topicState && topicState.learningMode) || getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';

    return `
      <div class="card practice-activity-container" style="padding:24px; margin-bottom:20px; border:1.5px solid #DDD6FE; border-radius:12px; background:#FFFFFF;">
        <!-- Top Nav & Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px; border-bottom:1.5px solid #F3E8FF; padding-bottom:12px;">
          <div>
            <span style="font-size:11px; font-weight:800; color:#8B5CF6; text-transform:uppercase; background:#F5F3FF; padding:4px 8px; border-radius:4px;">
              STAGE 6 · PRACTICE & GAMES
            </span>
            <h2 style="font-size:19px; font-weight:800; margin:4px 0 0 0; color:#1F2937;">
              ${isImmersion ? 'Chromosome Practice & Challenges' : (isBridge ? 'Luyện tập & Thử thách cấu trúc nhiễm sắc thể (Chromosome Practice & Challenges)' : 'Chromosome Practice & Challenges')}
            </h2>
          </div>
          <button class="btn-back-hub-inline" style="padding:6px 14px; background:#EDE9FE; color:#6D28D9; border:none; border-radius:6px; font-weight:700; font-size:13px; cursor:pointer;">
            ${isImmersion ? '← Back to Practice Hub' : (isBridge ? '← Về Practice Hub' : '← Back to Practice Hub')}
          </button>
        </div>

        <!-- Activity Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;">
          <button class="prac-tab-btn" data-act="packagingOrder" style="padding:8px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer; background:${sessionState.activeActivity === 'packagingOrder' ? '#8B5CF6' : '#F5F3FF'}; color:${sessionState.activeActivity === 'packagingOrder' ? '#FFFFFF' : '#6D28D9'}; border:1px solid #DDD6FE;">
            1. Packaging Order
          </button>
          <button class="prac-tab-btn" data-act="labelChromosomeParts" style="padding:8px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer; background:${sessionState.activeActivity === 'labelChromosomeParts' ? '#8B5CF6' : '#F5F3FF'}; color:${sessionState.activeActivity === 'labelChromosomeParts' ? '#FFFFFF' : '#6D28D9'}; border:1px solid #DDD6FE;">
            2. Label Landmarks
          </button>
          <button class="prac-tab-btn" data-act="locusHomologs" style="padding:8px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer; background:${sessionState.activeActivity === 'locusHomologs' ? '#8B5CF6' : '#F5F3FF'}; color:${sessionState.activeActivity === 'locusHomologs' ? '#FFFFFF' : '#6D28D9'}; border:1px solid #DDD6FE;">
            3. Locus & Homologs
          </button>
          <button class="prac-tab-btn" data-act="condensedOrDecondensed" style="padding:8px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer; background:${sessionState.activeActivity === 'condensedOrDecondensed' ? '#8B5CF6' : '#F5F3FF'}; color:${sessionState.activeActivity === 'condensedOrDecondensed' ? '#FFFFFF' : '#6D28D9'}; border:1px solid #DDD6FE;">
            4. Condensed / Decondensed
          </button>
          <button class="prac-tab-btn" data-act="mistakeReview" style="padding:8px 14px; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer; background:${sessionState.activeActivity === 'mistakeReview' ? '#8B5CF6' : '#F5F3FF'}; color:${sessionState.activeActivity === 'mistakeReview' ? '#FFFFFF' : '#6D28D9'}; border:1px solid #DDD6FE;">
            5. Flashcards Review
          </button>
        </div>

        <!-- Render Current Activity Body -->
        <div id="practice-activity-body">
          ${renderCurrentActivity(sessionState.activeActivity)}
        </div>
      </div>
    `;
  }

  function renderCurrentActivity(actId) {
    var mode = getLearningMode();

    switch (actId) {
      case 'packagingOrder':
        return renderPackagingOrderActivity(mode);
      case 'labelChromosomeParts':
        return renderLabelPartsActivity(mode);
      case 'locusHomologs':
        return renderLocusHomologsActivity(mode);
      case 'condensedOrDecondensed':
        return renderCondensedClassificationActivity(mode);
      case 'mistakeReview':
        return renderMistakeReviewActivity(mode);
      default:
        return renderPackagingOrderActivity(mode);
    }
  }

  // Activity 1: Packaging Order
  function renderPackagingOrderActivity(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var state = sessionState.packagingOrder;

    var itemsHtml = state.userOrder.map(function(itemId, idx) {
      var item = PACKAGING_ITEMS.find(function(p) { return p.id === itemId; });
      var nameHtml = isImmersion
        ? `<strong style="color:#1F2937; font-size:14px; display:block;">${item.nameEn}</strong>`
        : (isBridge
          ? `<strong style="color:#1F2937; font-size:14px; display:block;">${item.nameVi} <span style="font-size:12px; color:#6D28D9; font-style:italic;">(${item.nameEn})</span></strong>`
          : `<strong style="color:#1F2937; font-size:14px; display:block;">${item.nameEn}</strong><small style="display:block; font-size:11.5px; color:#64748B;">(${item.nameVi})</small>`);

      return `
        <div class="packaging-sort-item" data-id="${item.id}" style="display:flex; justify-content:space-between; align-items:center; padding:12px 16px; background:#FFFFFF; border:1.5px solid #DDD6FE; border-radius:8px; margin-bottom:8px; box-shadow:0 1px 3px rgba(0,0,0,0.05);">
          <div style="display:flex; align-items:center; gap:12px;">
            <span style="display:inline-flex; align-items:center; justify-content:center; width:24px; height:24px; border-radius:50%; background:#EDE9FE; color:#6D28D9; font-weight:800; font-size:12px;">
              ${idx + 1}
            </span>
            <div>
              ${nameHtml}
              <span style="font-size:12px; color:#8B5CF6; font-weight:700;">${item.diameter}</span>
            </div>
          </div>
          <div style="display:flex; gap:6px;">
            <button class="btn-move-order" data-dir="up" data-idx="${idx}" ${idx === 0 ? 'disabled' : ''} style="padding:4px 8px; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:4px; cursor:pointer;">▲</button>
            <button class="btn-move-order" data-dir="down" data-idx="${idx}" ${idx === state.userOrder.length - 1 ? 'disabled' : ''} style="padding:4px 8px; border:1px solid #CBD5E1; background:#F8FAFC; border-radius:4px; cursor:pointer;">▼</button>
          </div>
        </div>
      `;
    }).join('');

    var titleText = isImmersion
      ? 'Activity 1: Chromosome Packaging Sequence (Smallest to Largest)'
      : (isBridge
        ? 'Hoạt động 1: Sắp xếp các cấp độ đóng xoắn (Từ bé đến lớn) · Chromosome Packaging Sequence'
        : 'Activity 1: Chromosome Packaging Sequence (Smallest to Largest) <small style="font-size:12px; font-weight:600; opacity:0.8;">(Sắp xếp cấp độ đóng xoắn)</small>');

    var descText = isImmersion
      ? 'Use the arrow buttons to arrange the compaction levels in ascending diameter order:'
      : (isBridge
        ? 'Dùng các nút mũi tên để sắp xếp đúng thứ tự các cấp độ cuộn xoắn từ đường kính nhỏ nhất đến lớn nhất (Ascending diameter order):'
        : 'Use the arrow buttons to arrange the compaction levels in ascending diameter order: <small style="color:#64748B;">(Sắp xếp theo đường kính tăng dần)</small>');

    var btnCheckText = isImmersion ? 'Check Sequence' : (isBridge ? 'Kiểm tra thứ tự (Check Sequence)' : 'Check Sequence');

    var feedbackHtml = '';
    if (state.checked) {
      if (isImmersion) {
        feedbackHtml = state.isCorrect
          ? '✓ ACCURATE! Compaction order: DNA (2 nm) → Nucleosome / 10 nm fiber → Chromatin / 30 nm fiber → Looped domains / 300 nm → Chromatid / 700 nm → Metaphase chromosome / 1400 nm.'
          : '✗ Incorrect order. Hint: Double helix is 2 nm, nucleosome is 10 nm, and metaphase chromosome is 1400 nm.';
      } else if (isBridge) {
        feedbackHtml = state.isCorrect
          ? '✓ CHÍNH XÁC! Trình tự chuẩn: DNA (2 nm) → Sợi cơ bản (10 nm) → Sợi nhiễm sắc (30 nm) → Sợi siêu xoắn (300 nm) → Chromatid (700 nm) → NST kép (1400 nm).'
          : '✗ Chưa đúng thứ tự. Gợi ý: DNA kép là nhỏ nhất (2 nm), nucleosome là 10 nm, và NST kép kì giữa là lớn nhất (1400 nm).';
      } else {
        feedbackHtml = state.isCorrect
          ? '✓ ACCURATE! Compaction order: DNA (2 nm) → Nucleosome (10 nm) → Chromatin (30 nm) → Looped domains (300 nm) → Chromatid (700 nm) → Metaphase chromosome (1400 nm).<br><small style="font-style:italic;">(Trình tự chuẩn: DNA 2nm → Sợi cơ bản 10nm → Sợi nhiễm sắc 30nm → Sợi siêu xoắn 300nm → Chromatid 700nm → NST kép 1400nm)</small>'
          : '✗ Incorrect order. Hint: Double helix is 2 nm, nucleosome is 10 nm, and metaphase chromosome is 1400 nm.<br><small style="font-style:italic;">(Gợi ý: DNA 2nm, nucleosome 10nm, NST kép 1400nm)</small>';
      }
    }

    return `
      <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px;">
        <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:16px; font-weight:800;">
          ${titleText}
        </h3>
        <p style="font-size:13.5px; color:#4B5568; margin:0 0 16px 0;">
          ${descText}
        </p>
        <div style="margin-bottom:16px;">
          ${itemsHtml}
        </div>
        <button id="btn-check-packaging" style="padding:10px 20px; background:#8B5CF6; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:13px; cursor:pointer;">
          ${btnCheckText}
        </button>

        ${state.checked ? `
          <div style="margin-top:14px; padding:12px; border-radius:6px; font-size:13.5px; line-height:1.5; background:${state.isCorrect ? '#ECFDF5' : '#FEF2F2'}; border:1px solid ${state.isCorrect ? '#6EE7B7' : '#FCA5A5'}; color:${state.isCorrect ? '#065F46' : '#991B1B'};">
            ${feedbackHtml}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 2: Label Parts
  function renderLabelPartsActivity(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var state = sessionState.labelParts;

    var partsHtml = LABEL_PARTS.map(function(part) {
      var currentVal = state.answers[part.id] || '';
      var nameHtml = isImmersion
        ? `<strong style="color:#1F2937; font-size:14px; display:block;">${part.nameEn}</strong>`
        : (isBridge
          ? `<strong style="color:#1F2937; font-size:14px; display:block;">${part.nameVi} <span style="font-size:12px; color:#6D28D9; font-style:italic;">(${part.nameEn})</span></strong>`
          : `<strong style="color:#1F2937; font-size:14px; display:block;">${part.nameEn}</strong><small style="font-size:11.5px; color:#64748B;">(${part.nameVi})</small>`);

      var descText = isImmersion ? part.desc : (isBridge ? (part.descVi || part.desc) : part.desc);

      var optPrompt = isImmersion ? '-- Select Landmark --' : (isBridge ? '-- Chọn mốc (Select Landmark) --' : '-- Select Landmark --');
      var optCentro = isImmersion ? 'Centromere' : (isBridge ? 'Tâm động (Centromere)' : 'Centromere <small>(Tâm động)</small>');
      var optKineto = isImmersion ? 'Kinetochore' : (isBridge ? 'Thể động (Kinetochore)' : 'Kinetochore <small>(Thể động)</small>');
      var optTelo = isImmersion ? 'Telomere' : (isBridge ? 'Đầu mút (Telomere)' : 'Telomere <small>(Đầu mút)</small>');
      var optP = isImmersion ? 'Short Arm (p)' : (isBridge ? 'Cánh ngắn (p)' : 'Short Arm (p)');
      var optQ = isImmersion ? 'Long Arm (q)' : (isBridge ? 'Cánh dài (q)' : 'Long Arm (q)');
      var optChrom = isImmersion ? 'Sister Chromatids' : (isBridge ? 'Chromatid chị em (Sister Chromatids)' : 'Sister Chromatids');

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; margin-bottom:10px;">
          <div style="max-width:65%;">
            ${nameHtml}
            <span style="font-size:12px; color:#64748B;">${descText}</span>
          </div>
          <select class="sel-label-part" data-part="${part.id}" style="padding:6px 10px; border-radius:6px; border:1.5px solid #DDD6FE; font-size:13px; font-weight:700; color:#6D28D9; background:#FAF5FF;">
            <option value="">${optPrompt}</option>
            <option value="centromere" ${currentVal === 'centromere' ? 'selected' : ''}>${optCentro}</option>
            <option value="kinetochore" ${currentVal === 'kinetochore' ? 'selected' : ''}>${optKineto}</option>
            <option value="telomere" ${currentVal === 'telomere' ? 'selected' : ''}>${optTelo}</option>
            <option value="pArm" ${currentVal === 'pArm' ? 'selected' : ''}>${optP}</option>
            <option value="qArm" ${currentVal === 'qArm' ? 'selected' : ''}>${optQ}</option>
            <option value="chromatid" ${currentVal === 'chromatid' ? 'selected' : ''}>${optChrom}</option>
          </select>
        </div>
      `;
    }).join('');

    var titleText = isImmersion
      ? 'Activity 2: Label Chromosome Landmarks'
      : (isBridge
        ? 'Hoạt động 2: Gắn nhãn các mốc hình thái nhiễm sắc thể · Label Landmarks'
        : 'Activity 2: Label Chromosome Landmarks <small style="font-size:12px; font-weight:600; opacity:0.8;">(Gắn nhãn mốc NST)</small>');

    var descText = isImmersion
      ? 'Match each landmark structure to its accurate biological label:'
      : (isBridge
        ? 'Chọn đúng tên mốc cấu trúc hình thái tương ứng với từng mô tả sinh học (Match each landmark):'
        : 'Match each landmark structure to its accurate biological label: <small style="color:#64748B;">(Chọn mốc hình thái phù hợp)</small>');

    var btnVerifyText = isImmersion ? 'Verify Labels' : (isBridge ? 'Kiểm tra nhãn (Verify Labels)' : 'Verify Labels');

    var feedbackHtml = '';
    if (state.checked) {
      if (isImmersion) {
        feedbackHtml = state.score >= 5
          ? '✓ CONGRATULATIONS! You accurately identified all chromosome landmark structures.'
          : '✗ You scored ' + state.score + '/6. Review centromere vs kinetochore protein disc.';
      } else if (isBridge) {
        feedbackHtml = state.score >= 5
          ? '✓ CHÚC MỪNG! Bạn đã xác định chính xác tất cả các mốc cấu trúc nhiễm sắc thể.'
          : '✗ Bạn làm đúng ' + state.score + '/6 mốc. Hãy kiểm tra lại sự khác biệt giữa tâm động (vùng thắt DNA) và thể động (đĩa protein bám thoi vô sắc).';
      } else {
        feedbackHtml = state.score >= 5
          ? '✓ CONGRATULATIONS! You accurately identified all chromosome landmark structures.<br><small style="font-style:italic;">(Chúc mừng! Bạn đã xác định chính xác tất cả các mốc cấu trúc nhiễm sắc thể)</small>'
          : '✗ You scored ' + state.score + '/6. Review centromere vs kinetochore protein disc.<br><small style="font-style:italic;">(Cần phân biệt rõ: tâm động là vùng thắt DNA; thể động là đĩa protein bám thoi phân bào)</small>';
      }
    }

    return `
      <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px;">
        <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:16px; font-weight:800;">
          ${titleText}
        </h3>
        <p style="font-size:13.5px; color:#4B5568; margin:0 0 16px 0;">
          ${descText}
        </p>
        <div style="margin-bottom:16px;">
          ${partsHtml}
        </div>
        <button id="btn-check-label-parts" style="padding:10px 20px; background:#8B5CF6; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:13px; cursor:pointer;">
          ${btnVerifyText}
        </button>

        ${state.checked ? `
          <div style="margin-top:14px; padding:12px; border-radius:6px; font-size:13.5px; line-height:1.5; background:${state.score >= 5 ? '#ECFDF5' : '#FEF2F2'}; border:1px solid ${state.score >= 5 ? '#6EE7B7' : '#FCA5A5'}; color:${state.score >= 5 ? '#065F46' : '#991B1B'};">
            ${feedbackHtml}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 3: Locus & Homologs
  function renderLocusHomologsActivity(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var state = sessionState.locusHomologs;

    var questionsHtml = LOCUS_QUESTIONS.map(function(q, qIdx) {
      var opts = isImmersion ? q.optionsEn : (isBridge ? q.optionsVi : q.optionsEn);
      var qText = isImmersion
        ? q.questionEn
        : (isBridge
          ? `<strong>${q.questionVi}</strong><span style="font-size:12px; color:#6D28D9; font-style:italic; display:block; margin-top:2px;">(${q.questionEn})</span>`
          : `${q.questionEn} <small style="display:block; font-size:12px; color:#64748B;">(${q.questionVi})</small>`);
      var currentVal = state.answers[q.id];

      var optsHtml = opts.map(function(opt) {
        var isChecked = currentVal === opt.id;
        return `
          <label style="display:flex; align-items:center; gap:10px; padding:8px 12px; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:6px; margin-bottom:6px; font-size:13px; cursor:pointer;">
            <input type="radio" name="locus-q-${q.id}" value="${opt.id}" ${isChecked ? 'checked' : ''} style="accent-color:#8B5CF6;">
            <span>${opt.text}</span>
          </label>
        `;
      }).join('');

      return `
        <div style="margin-bottom:16px;">
          <div style="font-size:14px; color:#1F2937; margin-bottom:8px;">${qIdx + 1}. ${qText}</div>
          ${optsHtml}
        </div>
      `;
    }).join('');

    var titleText = isImmersion
      ? 'Activity 3: Locus Positioning on Homologous Pairs'
      : (isBridge
        ? 'Hoạt động 3: Định vị Locus trên cặp tương đồng · Locus on Homologous Pairs'
        : 'Activity 3: Locus Positioning on Homologous Pairs <small style="font-size:12px; font-weight:600; opacity:0.8;">(Định vị Locus)</small>');

    var descText = isImmersion
      ? 'Evaluate principles of linear gene arrangement and homologous loci:'
      : (isBridge
        ? 'Làm chủ nguyên tắc phân bố gene tuyến tính và các allele tương ứng trên cặp tương đồng:'
        : 'Evaluate principles of linear gene arrangement and homologous loci:');

    var btnCheckText = isImmersion ? 'Check Answers' : (isBridge ? 'Kiểm tra câu trả lời (Check Answers)' : 'Check Answers');

    var feedbackHtml = '';
    if (state.checked) {
      if (isImmersion) {
        feedbackHtml = state.isCorrect
          ? '✓ ACCURATE! Alleles of the same gene reside at the exact identical locus on homologous pairs in linear sequence.'
          : '✗ Not fully correct. Homologous chromosomes have matching symmetrical loci.';
      } else if (isBridge) {
        feedbackHtml = state.isCorrect
          ? '✓ CHÍNH XÁC! Các allele của cùng một gene luôn nằm ở cùng một locus tương ứng trên cặp tương đồng và sắp xếp tuyến tính.'
          : '✗ Chưa đúng hoàn toàn. Ghi nhớ: Cặp tương đồng luôn có các locus đối xứng tương ứng.';
      } else {
        feedbackHtml = state.isCorrect
          ? '✓ ACCURATE! Alleles of the same gene reside at the exact identical locus on homologous pairs in linear sequence.<br><small style="font-style:italic;">(Các allele của cùng một gene luôn nằm ở cùng một locus tương ứng trên cặp tương đồng)</small>'
          : '✗ Not fully correct. Homologous chromosomes have matching symmetrical loci.<br><small style="font-style:italic;">(Cặp tương đồng luôn có các locus đối xứng tương ứng)</small>';
      }
    }

    return `
      <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px;">
        <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:16px; font-weight:800;">
          ${titleText}
        </h3>
        <p style="font-size:13.5px; color:#4B5568; margin:0 0 16px 0;">
          ${descText}
        </p>
        <div style="margin-bottom:16px;">
          ${questionsHtml}
        </div>
        <button id="btn-check-locus" style="padding:10px 20px; background:#8B5CF6; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:13px; cursor:pointer;">
          ${btnCheckText}
        </button>

        ${state.checked ? `
          <div style="margin-top:14px; padding:12px; border-radius:6px; font-size:13.5px; line-height:1.5; background:${state.isCorrect ? '#ECFDF5' : '#FEF2F2'}; border:1px solid ${state.isCorrect ? '#6EE7B7' : '#FCA5A5'}; color:${state.isCorrect ? '#065F46' : '#991B1B'};">
            ${feedbackHtml}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 4: Condensed or Decondensed
  function renderCondensedClassificationActivity(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var state = sessionState.compactionClass;

    var itemsHtml = CLASSIFY_ITEMS.map(function(item) {
      var currentVal = state.answers[item.id] || '';
      var itemLabel = isImmersion
        ? `<strong style="color:#1F2937; font-size:13.5px;">${item.textEn}</strong>`
        : (isBridge
          ? `<strong style="color:#1F2937; font-size:13.5px;">${item.textVi} <span style="font-size:12px; color:#6D28D9; font-style:italic;">(${item.textEn})</span></strong>`
          : `<strong style="color:#1F2937; font-size:13.5px;">${item.textEn}</strong><small style="display:block; font-size:11.5px; color:#64748B;">(${item.textVi})</small>`);

      var btnDeconText = isImmersion ? 'Decondensed' : (isBridge ? 'Dãn xoắn (Decondensed)' : 'Decondensed <small>(Dãn)</small>');
      var btnConText = isImmersion ? 'Condensed' : (isBridge ? 'Đóng xoắn (Condensed)' : 'Condensed <small>(Đóng)</small>');

      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 14px; background:#FFFFFF; border:1px solid #E2E8F0; border-radius:8px; margin-bottom:8px;">
          <div style="max-width:65%;">
            ${itemLabel}
          </div>
          <div style="display:flex; gap:8px;">
            <button class="btn-classify-state" data-id="${item.id}" data-val="decondensed" style="padding:6px 12px; border-radius:6px; font-size:12px; font-weight:800; cursor:pointer; background:${currentVal === 'decondensed' ? '#3B82F6' : '#F1F5F9'}; color:${currentVal === 'decondensed' ? '#FFFFFF' : '#475569'}; border:1px solid #CBD5E1;">
              ${btnDeconText}
            </button>
            <button class="btn-classify-state" data-id="${item.id}" data-val="condensed" style="padding:6px 12px; border-radius:6px; font-size:12px; font-weight:800; cursor:pointer; background:${currentVal === 'condensed' ? '#8B5CF6' : '#F1F5F9'}; color:${currentVal === 'condensed' ? '#FFFFFF' : '#475569'}; border:1px solid #CBD5E1;">
              ${btnConText}
            </button>
          </div>
        </div>
      `;
    }).join('');

    var titleText = isImmersion
      ? 'Activity 4: Compaction State Classification'
      : (isBridge
        ? 'Hoạt động 4: Phân loại trạng thái Đóng xoắn hay Dãn xoắn? · Compaction State'
        : 'Activity 4: Compaction State Classification <small style="font-size:12px; font-weight:600; opacity:0.8;">(Đóng xoắn hay Dãn xoắn?)</small>');

    var descText = isImmersion
      ? 'Classify which cellular events occur in condensed vs decondensed chromatin states:'
      : (isBridge
        ? 'Phân loại các quá trình tế bào sau diễn ra ở trạng thái đóng xoắn hay dãn xoắn:'
        : 'Classify which cellular events occur in condensed vs decondensed chromatin states:');

    var btnCheckText = isImmersion ? 'Check Classifications' : (isBridge ? 'Kiểm tra phân loại (Check)' : 'Check Classifications');

    var feedbackHtml = '';
    if (state.checked) {
      if (isImmersion) {
        feedbackHtml = state.isCorrect
          ? '✓ ACCURATE! Transcription and replication require decondensation to expose DNA; cell division requires maximum condensation to prevent breakage.'
          : '✗ Not fully correct. Reading DNA needs decondensation; moving chromosomes needs tight compaction.';
      } else if (isBridge) {
        feedbackHtml = state.isCorrect
          ? '✓ CHÍNH XÁC! Phiên mã và nhân đôi cần dãn xoắn để lộ mạch khuôn DNA; di chuyển và phân chia NST trong phân bào cần đóng xoắn cực đại để tránh đứt gãy.'
          : '✗ Chưa đúng hoàn toàn. Hãy nhớ: Khi tế bào cần đọc hay chép DNA thì phải dãn xoắn; khi cần di chuyển chia đều về hai cực thì phải đóng xoắn gọn gàng.';
      } else {
        feedbackHtml = state.isCorrect
          ? '✓ ACCURATE! Transcription and replication require decondensation to expose DNA; cell division requires maximum condensation to prevent breakage.<br><small style="font-style:italic;">(Phiên mã/nhân đôi cần dãn xoắn; phân bào cần đóng xoắn cực đại)</small>'
          : '✗ Not fully correct. Reading DNA needs decondensation; moving chromosomes needs tight compaction.<br><small style="font-style:italic;">(Gợi ý: Đọc/chép DNA cần dãn xoắn; di chuyển NST cần đóng xoắn)</small>';
      }
    }

    return `
      <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px;">
        <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:16px; font-weight:800;">
          ${titleText}
        </h3>
        <p style="font-size:13.5px; color:#4B5568; margin:0 0 16px 0;">
          ${descText}
        </p>
        <div style="margin-bottom:16px;">
          ${itemsHtml}
        </div>
        <button id="btn-check-classify" style="padding:10px 20px; background:#8B5CF6; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:13px; cursor:pointer;">
          ${btnCheckText}
        </button>

        ${state.checked ? `
          <div style="margin-top:14px; padding:12px; border-radius:6px; font-size:13.5px; line-height:1.5; background:${state.isCorrect ? '#ECFDF5' : '#FEF2F2'}; border:1px solid ${state.isCorrect ? '#6EE7B7' : '#FCA5A5'}; color:${state.isCorrect ? '#065F46' : '#991B1B'};">
            ${feedbackHtml}
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 5: Flashcards Review
  function renderMistakeReviewActivity(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var state = sessionState.mistakeReview;

    var cardsHtml = MISTAKE_CARDS.map(function(card, idx) {
      var isFlipped = !!state.flipped[card.id];
      var q = isImmersion ? card.questionEn : (isBridge ? `<strong>${card.questionVi}</strong><div style="font-size:12.5px; color:#64748B; font-style:italic; margin-top:4px;">(${card.questionEn})</div>` : `<strong>${card.questionEn}</strong><small style="display:block; font-size:11.5px; color:#64748B; margin-top:2px;">(${card.questionVi})</small>`);
      var a = isImmersion ? card.answerEn : (isBridge ? `<strong>${card.answerVi}</strong><div style="font-size:12.5px; color:#065F46; font-style:italic; margin-top:4px;">(${card.answerEn})</div>` : `<strong>${card.answerEn}</strong><small style="display:block; font-size:11.5px; color:#065F46; margin-top:2px;">(${card.answerVi})</small>`);

      var cardBadge = isImmersion ? 'CARD' : (isBridge ? 'THẺ' : 'CARD');
      var cardHint = isFlipped
        ? (isImmersion ? 'Click to show question' : (isBridge ? 'Bấm để xem câu hỏi (Show question)' : 'Click to show question'))
        : (isImmersion ? 'Click to reveal answer' : (isBridge ? 'Bấm để lật xem lời giải (Reveal answer)' : 'Click to reveal answer'));

      return `
        <div class="flashcard-box" data-card-id="${card.id}" style="background:#FFFFFF; border:1.5px solid ${isFlipped ? '#8B5CF6' : '#DDD6FE'}; border-radius:10px; padding:18px; margin-bottom:12px; cursor:pointer; box-shadow:0 2px 4px rgba(0,0,0,0.05); transition:all 0.15s ease;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:12px; font-weight:800; color:#8B5CF6; text-transform:uppercase;">${cardBadge} ${idx + 1} / ${MISTAKE_CARDS.length}</span>
            <span style="font-size:12px; color:#64748B;">${cardHint}</span>
          </div>
          <div style="font-size:14.5px; font-weight:700; color:#1F2937; line-height:1.5;">
            ${isFlipped ? `<div style="color:#065F46; font-weight:600;">${a}</div>` : q}
          </div>
        </div>
      `;
    }).join('');

    var titleText = isImmersion
      ? 'Activity 5: Adaptive Mistake Review Flashcards'
      : (isBridge
        ? 'Hoạt động 5: Thẻ ghi nhớ củng cố hiểu lầm thường gặp · Adaptive Review'
        : 'Activity 5: Adaptive Mistake Review Flashcards <small style="font-size:12px; font-weight:600; opacity:0.8;">(Thẻ củng cố ngộ nhận)</small>');

    var descText = isImmersion
      ? 'Flip each card to master key chromosome misconceptions before taking the Stage 8 Check & Reflect:'
      : (isBridge
        ? 'Lật từng thẻ để khắc sâu các khái niệm then chốt trước khi bước sang Stage 8 Kiểm tra & Phản chiếu:'
        : 'Flip each card to master key chromosome misconceptions before taking the Stage 8 Check & Reflect:');

    return `
      <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px;">
        <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:16px; font-weight:800;">
          ${titleText}
        </h3>
        <p style="font-size:13.5px; color:#4B5568; margin:0 0 16px 0;">
          ${descText}
        </p>
        <div>
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // EVENT ATTACHMENT
  // ==========================================================================
  function attachPracticeEvents(activityId) {
    // Activity Tab Switching
    var tabs = document.querySelectorAll('.prac-tab-btn');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var act = tab.getAttribute('data-act');
        sessionState.activeActivity = act;
        rerenderPractice();
      });
    });

    // Back to Hub Button
    var btnBack = document.querySelector('.btn-back-hub-inline');
    if (btnBack) {
      btnBack.addEventListener('click', function() {
        if (typeof window !== 'undefined' && window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
          window.BioBridgeViews.openPracticeActivity(null, TOPIC_ID);
        }
      });
    }

    // Activity 1 Move buttons
    var moveBtns = document.querySelectorAll('.btn-move-order');
    moveBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        var dir = btn.getAttribute('data-dir');
        var idx = parseInt(btn.getAttribute('data-idx'), 10);
        var arr = sessionState.packagingOrder.userOrder;
        if (dir === 'up' && idx > 0) {
          var tmp = arr[idx];
          arr[idx] = arr[idx - 1];
          arr[idx - 1] = tmp;
        } else if (dir === 'down' && idx < arr.length - 1) {
          var tmp = arr[idx];
          arr[idx] = arr[idx + 1];
          arr[idx + 1] = tmp;
        }
        sessionState.packagingOrder.checked = false;
        rerenderPractice();
      });
    });

    // Activity 1 Check
    var btnCheckPkg = document.getElementById('btn-check-packaging');
    if (btnCheckPkg) {
      btnCheckPkg.addEventListener('click', function() {
        var arr = sessionState.packagingOrder.userOrder;
        var correctOrder = ['item_2nm', 'item_10nm', 'item_30nm', 'item_300nm', 'item_700nm', 'item_1400nm'];
        var isCorrect = JSON.stringify(arr) === JSON.stringify(correctOrder);
        sessionState.packagingOrder.checked = true;
        sessionState.packagingOrder.isCorrect = isCorrect;
        if (isCorrect) markActivityComplete('packagingOrder');
        rerenderPractice();
      });
    }

    // Activity 2 Selects & Check
    var selects = document.querySelectorAll('.sel-label-part');
    selects.forEach(function(sel) {
      sel.addEventListener('change', function() {
        var partId = sel.getAttribute('data-part');
        sessionState.labelParts.answers[partId] = sel.value;
      });
    });

    var btnCheckLabel = document.getElementById('btn-check-label-parts');
    if (btnCheckLabel) {
      btnCheckLabel.addEventListener('click', function() {
        var score = 0;
        LABEL_PARTS.forEach(function(p) {
          if (sessionState.labelParts.answers[p.id] === p.id) score++;
        });
        sessionState.labelParts.score = score;
        sessionState.labelParts.checked = true;
        if (score >= 5) markActivityComplete('labelChromosomeParts');
        rerenderPractice();
      });
    }

    // Activity 3 Check
    var btnCheckLocus = document.getElementById('btn-check-locus');
    if (btnCheckLocus) {
      btnCheckLocus.addEventListener('click', function() {
        var isCorrect = sessionState.locusHomologs.answers['lq1'] === 'optB' && sessionState.locusHomologs.answers['lq2'] === 'optC';
        sessionState.locusHomologs.checked = true;
        sessionState.locusHomologs.isCorrect = isCorrect;
        if (isCorrect) markActivityComplete('locusHomologs');
        rerenderPractice();
      });
    }

    var locusRadios = document.querySelectorAll('input[name^="locus-q-"]');
    locusRadios.forEach(function(r) {
      r.addEventListener('change', function() {
        var qId = r.name.replace('locus-q-', '');
        sessionState.locusHomologs.answers[qId] = r.value;
      });
    });

    // Activity 4 Buttons & Check
    var classifyBtns = document.querySelectorAll('.btn-classify-state');
    classifyBtns.forEach(function(b) {
      b.addEventListener('click', function() {
        var id = b.getAttribute('data-id');
        var val = b.getAttribute('data-val');
        sessionState.compactionClass.answers[id] = val;
        rerenderPractice();
      });
    });

    var btnCheckClassify = document.getElementById('btn-check-classify');
    if (btnCheckClassify) {
      btnCheckClassify.addEventListener('click', function() {
        var isCorrect = CLASSIFY_ITEMS.every(function(item) {
          return sessionState.compactionClass.answers[item.id] === item.type;
        });
        sessionState.compactionClass.checked = true;
        sessionState.compactionClass.isCorrect = isCorrect;
        if (isCorrect) markActivityComplete('condensedOrDecondensed');
        rerenderPractice();
      });
    }

    // Activity 6 Flashcard Flip
    var cards = document.querySelectorAll('.flashcard-box');
    cards.forEach(function(c) {
      c.addEventListener('click', function() {
        var cardId = c.getAttribute('data-card-id');
        sessionState.mistakeReview.flipped[cardId] = !sessionState.mistakeReview.flipped[cardId];
        rerenderPractice();
      });
    });
  }

  function rerenderPractice() {
    var container = document.getElementById('practice-activity-body');
    if (container) {
      container.innerHTML = renderCurrentActivity(sessionState.activeActivity);
      attachPracticeEvents(sessionState.activeActivity);
    }
  }

  // Export Practice Engine
  var ChromosomePractice = {
    sessionState: sessionState,
    renderPracticeWorkspace: renderPracticeWorkspace,
    renderActiveActivity: renderPracticeWorkspace,
    attachPracticeEvents: attachPracticeEvents,
    attachEvents: attachPracticeEvents,
    markActivityComplete: markActivityComplete,
    getState: function() { return sessionState; }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeChromosomePractice = ChromosomePractice;
    window.BIOBRIDGE_TOPIC_CHROMOSOME_PRACTICE = ChromosomePractice;
  }
})();
