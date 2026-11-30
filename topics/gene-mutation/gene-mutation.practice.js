// ==========================================================================
// BIOBRIDGE — TOPIC 7: GENE MUTATION (ĐỘT BIẾN GENE)
// INTERACTIVE PRACTICE ACTIVITIES ENGINE (Stage 6)
// 4 Interactive Activities:
// 1. mutationClassifier: DNA Mutation Type Classification (Substitution, Insertion, Deletion)
// 2. beforeAfterSequence: Comparative DNA/mRNA/Polypeptide Sequence Analysis
// 3. readingFrameReasoning: Frameshift vs In-Frame Mechanistic Reasoning
// 4. mutagenDetective: Mutagens & Molecular Causes Matching (UV, 5-BU, G*, Biological)
// Local-First Zero-Build Vanilla JS | SGK Sinh học 12 Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-mutation';

  // In-memory UI session state for interactive activities
  var sessionState = {
    activeActivity: null,
    // Activity 1: Classifier
    classifier: {
      answers: {}, // itemId -> 'sub' | 'ins' | 'del'
      checked: false
    },
    // Activity 2: Sequence Analysis
    sequences: {
      answers: {}, // qId -> optId
      checked: false
    },
    // Activity 3: Reading-Frame Reasoning
    reasoning: {
      answers: {}, // caseId -> 'frameshift' | 'inframe'
      checked: false
    },
    // Activity 4: Mutagen Detective Matching
    mutagens: {
      selectedMutagen: null,
      selectedMechanism: null,
      matches: {}, // mutId -> mechId
      checked: false
    },
    // Activity 5: Spot Mutation Error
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

  // Activity 5 Data: Spot Mutation Error
  var SPOT_ITEMS = [
    {
      id: 'spot1',
      claim: 'Point mutations simultaneously alter hundreds of base pairs and span multiple genes.',
      claimVi: 'Đột biến điểm làm biến đổi hàng trăm cặp base đồng thời và trải dài qua nhiều gene.',
      isCorrect: false,
      explanation: 'False. A point mutation is strictly confined to a single nucleotide pair (1 bp change).',
      explanationVi: 'Sai. Đột biến điểm chỉ liên quan tới đúng một cặp nucleotide duy nhất.'
    },
    {
      id: 'spot2',
      claim: 'Base-pair substitutions always alter the entire downstream amino acid sequence.',
      claimVi: 'Đột biến thay thế cặp base luôn làm biến đổi toàn bộ trình tự amino acid phía sau.',
      isCorrect: false,
      explanation: 'False. Substitutions never shift the reading frame; they alter at most one single amino acid codon.',
      explanationVi: 'Sai. Đột biến thay thế không làm lệch khung đọc, chỉ ảnh hưởng tối đa một amino acid.'
    },
    {
      id: 'spot3',
      claim: 'Inserting or deleting a single nucleotide pair causes a frameshift, dramatically altering all subsequent codons.',
      claimVi: 'Thêm hoặc mất 1 cặp nucleotide gây đột biến lệch khung (frameshift), làm thay đổi toàn bộ các codon phía sau.',
      isCorrect: true,
      explanation: 'True. Because mRNA is read in continuous non-overlapping triplets, shifting by 1 bp alters all downstream triplets.',
      explanationVi: 'Đúng. Khung đọc bộ ba bị dịch chuyển làm thay đổi toàn bộ trình tự amino acid phía sau.'
    },
    {
      id: 'spot4',
      claim: 'Ultraviolet (UV) radiation causes adjacent thymine bases on the same DNA strand to form thymine dimers.',
      claimVi: 'Tia tử ngoại (UV) làm cho 2 base thymine trên cùng một mạch liên kết với nhau tạo dimer thymine.',
      isCorrect: true,
      explanation: 'True. UV creates covalent bonds between adjacent thymines, producing a dimer that distorts the double helix.',
      explanationVi: 'Đúng. Tia UV gây liên kết cộng hóa trị giữa 2 thymine cạnh nhau, làm biến dạng chuỗi xoắn kép.'
    },
    {
      id: 'spot5',
      claim: 'Gene mutations are entirely destructive errors and have no beneficial or evolutionary significance.',
      claimVi: 'Đột biến gene hoàn toàn là những sai hỏng phá hủy và không có ý nghĩa gì đối với tiến hóa.',
      isCorrect: false,
      explanation: 'False. Gene mutations create new alleles, serving as the primary source of raw genetic material for natural selection.',
      explanationVi: 'Sai. Đột biến gene tạo ra các allele mới, là nguồn nguyên liệu sơ cấp cho chọn lọc tự nhiên và tiến hóa.'
    }
  ];

  // Activity 6 Data: Adaptive Mistake Review Flashcards
  var MISTAKE_CARDS = [
    {
      id: 'mc1',
      title: 'Point Mutation vs Chromosomal Aberration',
      titleVi: 'Đột biến điểm vs Đột biến nhiễm sắc thể',
      front: 'How many base pairs are altered in a point mutation?',
      frontVi: 'Đột biến điểm làm biến đổi bao nhiêu cặp base trong gene?',
      back: 'Exactly ONE nucleotide pair (substitution, insertion, or deletion of 1 bp). Chromosomal aberrations involve large visible structural or numerical alterations.',
      backVi: 'Chỉ biến đổi duy nhất 1 CẶP NUCLEOTIDE (thay thế, thêm hoặc mất 1 cặp). Đột biến NST liên quan đến đoạn lớn hoặc số lượng NST.'
    },
    {
      id: 'mc2',
      title: 'Frameshift (+1 / -1) vs 3-Base Multiples',
      titleVi: 'Đột biến lệch khung vs Bội số của 3',
      front: 'Why does adding or deleting 3 base pairs NOT shift the reading frame?',
      frontVi: 'Tại sao thêm hoặc mất đúng 3 cặp base lại KHÔNG làm lệch khung đọc?',
      back: 'The genetic code consists of triplets (3 nucleotides per codon). Adding or deleting exactly 3 bases inserts or deletes 1 amino acid while preserving the downstream frame.',
      backVi: 'Mã di truyền đọc theo bộ ba. Thêm/mất đúng 3 cặp nucleotide chỉ thêm hoặc bớt 1 amino acid tương ứng, các bộ ba phía sau không bị lệch.'
    },
    {
      id: 'mc3',
      title: '5-Bromouracil (5-BU) Mechanism',
      titleVi: 'Cơ chế gây đột biến của 5-BU',
      front: 'What base transition is induced by 5-BU after 3 replication cycles?',
      frontVi: '5-BU gây thay thế cặp base nào sau 3 lần nhân đôi DNA?',
      back: '5-BU substitutes thymine, pairs with guanine in rare form, leading to: A–T → A–5BU → G–5BU → G–C.',
      backVi: '5-BU là đồng đẳng của thymine, ở dạng hỗ biến hiếm bắt cặp với G: A–T → A–5BU → G–5BU → G–C.'
    },
    {
      id: 'mc4',
      title: 'Evolutionary Role of Gene Mutations',
      titleVi: 'Vai trò tiến hóa của đột biến gene',
      front: 'Why are gene mutations considered primary raw material for evolution?',
      frontVi: 'Tại sao đột biến gene là nguồn nguyên liệu sơ cấp của tiến hóa?',
      back: 'Gene mutations are the sole direct source of entirely new alleles in nature, creating genetic diversity upon which natural selection operates.',
      backVi: 'Đột biến gene là nguồn duy nhất trực tiếp tạo ra các allele mới trong tự nhiên, tạo đa dạng di truyền để chọn lọc tự nhiên tác động.'
    }
  ];

  // Activity 1 Data: Mutation Type Classification
  var CLASSIFIER_ITEMS = [
    { id: 'item1', desc: 'AAG (Lys) becomes AAA (Lys)', descVi: 'Bộ ba AAG (Lys) biến đổi thành AAA (Lys)', correct: 'sub', explain: 'Substitution (Silent): Replaces 1 base pair without altering reading frame or amino acid.' },
    { id: 'item2', desc: '5′-[AUG] [CAU] becomes 5′-[AUG] [C+C AU]', descVi: 'Trình tự 5′-[AUG] [CAU] biến đổi thành 5′-[AUG] [C+C AU]', correct: 'ins', explain: 'Insertion (+1 Frameshift): Inserts an extra base, shifting all downstream codons.' },
    { id: 'item3', desc: 'GAG (Glu) becomes GUG (Val) in HbS sickle cell', descVi: 'GAG (Glu) biến đổi thành GUG (Val) ở bệnh hồng cầu hình liềm', correct: 'sub', explain: 'Substitution (Missense): Replaces A-T with T-A, changing 1 amino acid.' },
    { id: 'item4', desc: '5′-[AUG] [CAG] becomes 5′-[AUG] [AGU] (-C)', descVi: 'Trình tự 5′-[AUG] [CAG] biến đổi thành 5′-[AUG] [AGU] (-C)', correct: 'del', explain: 'Deletion (-1 Frameshift): Removes 1 base, shifting downstream reading frame.' },
    { id: 'item5', desc: 'UAC (Tyr) becomes UAA (STOP codon)', descVi: 'Bộ ba UAC (Tyr) biến đổi thành UAA (Mã kết thúc)', correct: 'sub', explain: 'Substitution (Nonsense): Base substitution creating premature stop codon.' },
    { id: 'item6', desc: 'Loss of 3 consecutive nucleotides (-3 bp)', descVi: 'Mất đúng 3 cặp nucleotide liên tiếp (-3 bp)', correct: 'del', explain: 'Deletion (In-frame): Removes exactly 1 amino acid without shifting the downstream frame.' }
  ];

  // Activity 2 Data: Comparative Sequence Analysis
  var SEQUENCE_QUESTIONS = [
    {
      id: 'sq1',
      title: 'Case 1: Silent Mutation Verification',
      titleVi: 'Trường hợp 1: Xác minh đột biến đồng nghĩa',
      dnaWild: '3′-TAC TTC CTC TTT ACT-5′',
      dnaMutant: '3′-TAC TTT CTC TTT ACT-5′',
      mrnaWild: '5′-AUG AAG GAG AAA UGA-3′ (Met - Lys - Glu - Lys - STOP)',
      mrnaMutant: '5′-AUG AAA GAG AAA UGA-3′',
      q: 'Codon 2 changed from AAG to AAA. What is the phenotypic consequence?',
      qVi: 'Codon 2 thay đổi từ AAG sang AAA. Hậu quả kiểu hình là gì?',
      options: [
        { id: 'optA', text: 'Polypeptide chain is 100% identical because both AAG and AAA code for Lysine (Silent)', textVi: 'Chuỗi polypeptide hoàn toàn giữ nguyên vì cả AAG và AAA cùng mã hóa Lysine (Đồng nghĩa)', correct: true },
        { id: 'optB', text: 'Translation terminates at codon 2', textVi: 'Dịch mã kết thúc ngay tại codon 2', correct: false },
        { id: 'optC', text: 'Downstream reading frame is shifted forward', textVi: 'Khung đọc phía sau bị lệch tiến', correct: false }
      ]
    },
    {
      id: 'sq2',
      title: 'Case 2: Sickle Cell Disease (HbA → HbS)',
      titleVi: 'Trường hợp 2: Bệnh thiếu máu hồng cầu hình liềm (HbA → HbS)',
      dnaWild: 'HbA: 3′-CTC-5′ → mRNA: 5′-GAG-3′ (Glutamic acid)',
      dnaMutant: 'HbS: 3′-CAC-5′ → mRNA: 5′-GUG-3′ (Valine)',
      q: 'What type of mutation occurred, and how does it change the protein?',
      qVi: 'Dạng đột biến nào đã xảy ra, và nó làm biến đổi protein như thế nào?',
      options: [
        { id: 'optA', text: 'Frameshift deletion: Entire downstream sequence is jumbled', textVi: 'Đột biến mất lệch khung: Toàn bộ trình tự phía sau bị xáo trộn', correct: false },
        { id: 'optB', text: 'Silent mutation: Zero effect on red blood cell shape', textVi: 'Đột biến đồng nghĩa: Không ảnh hưởng đến hình dạng hồng cầu', correct: false },
        { id: 'optC', text: 'Missense substitution: Hydrophilic Glu is replaced by hydrophobic Val, causing sickle cell aggregation', textVi: 'Đột biến thay thế sai nghĩa: Glu ưa nước bị thay bằng Val kỵ nước, làm biến dạng hồng cầu hình liềm', correct: true }
      ]
    },
    {
      id: 'sq3',
      title: 'Case 3: Premature Translation Arrest (Nonsense)',
      titleVi: 'Trường hợp 3: Dừng dịch mã sớm (Vô nghĩa)',
      dnaWild: 'Wild: 3′-TAC ATG GCC TTT ACT-5′ → mRNA: 5′-AUG UAC CGG AAA UGA-3′',
      dnaMutant: 'Mutant: 3′-TAC ATT GCC TTT ACT-5′ → mRNA: 5′-AUG UAA CGG AAA UGA-3′',
      q: 'Codon 2 mutated into 5′-UAA-3′. What happens during translation?',
      qVi: 'Codon 2 bị đột biến thành 5′-UAA-3′. Điều gì xảy ra trong quá trình dịch mã?',
      options: [
        { id: 'optA', text: 'Ribosome skips codon 2 and continues translating codon 3', textVi: 'Ribosome bỏ qua codon 2 và tiếp tục dịch mã codon 3', correct: false },
        { id: 'optB', text: 'Release factor binds at codon 2; translation halts prematurely, yielding a non-functional 1-amino-acid fragment', textVi: 'Yếu tố giải phóng bám vào codon 2; dịch mã dừng sớm, tạo chuỗi vô nghĩa chỉ gồm 1 amino acid', correct: true },
        { id: 'optC', text: 'Amino acid Tyrosine is duplicated', textVi: 'Amino acid Tyrosine được nhân đôi', correct: false }
      ]
    }
  ];

  // Activity 3 Data: Reading-Frame Reasoning
  var REASONING_CASES = [
    {
      id: 'case1',
      title: 'Case 1: +1 Insertion at nucleotide position 7',
      titleVi: 'Tình huống 1: Thêm 1 nucleotide ở vị trí số 7',
      desc: 'An extra Guanine is inserted inside the coding region: 5′-[AUG] [AAG] [G+UUC]...',
      descVi: 'Một nucleotide Guanine được chèn vào vùng mã hóa: 5′-[AUG] [AAG] [G+UUC]...',
      correct: 'frameshift',
      explain: 'Frameshift (+1): Inserting 1 bp shifts the triplet grouping downstream, completely transforming subsequent amino acids.'
    },
    {
      id: 'case2',
      title: 'Case 2: Deletion of exactly 3 base pairs (-3 bp)',
      titleVi: 'Tình huống 2: Mất đúng 3 cặp nucleotide (-3 bp)',
      desc: 'Codon 4 (3 base pairs) is completely deleted from the gene.',
      descVi: 'Bộ ba số 4 (gồm đúng 3 cặp base) bị mất hoàn toàn khỏi gene.',
      correct: 'inframe',
      explain: 'In-Frame / Preserved: Adding or removing multiples of 3 base pairs removes exactly 1 amino acid without shifting downstream reading frame.'
    },
    {
      id: 'case3',
      title: 'Case 3: Single base-pair substitution (A-T → G-C)',
      titleVi: 'Tình huống 3: Thay thế 1 cặp base (A-T → G-C)',
      desc: 'One base pair in codon 5 is replaced with another base pair.',
      descVi: 'Một cặp base trong codon 5 bị thay thế bằng cặp base khác.',
      correct: 'inframe',
      explain: 'In-Frame / Preserved: Substitutions modify at most one codon; the reading frame is never shifted.'
    },
    {
      id: 'case4',
      title: 'Case 4: +2 Nucleotide insertion (+2 bp)',
      titleVi: 'Tình huống 4: Thêm 2 cặp nucleotide (+2 bp)',
      desc: 'Two nucleotides (+AT) are inserted into the middle of an exon.',
      descVi: 'Hai nucleotide (+AT) được chèn vào giữa một exon.',
      correct: 'frameshift',
      explain: 'Frameshift (+2): Because 2 is not a multiple of 3, the reading frame shifts forward by 2 positions.'
    }
  ];

  // Activity 4 Data: Mutagen Detective Matching
  var MUTAGEN_ITEMS = [
    { id: 'm1', name: '5-Bromouracil (5-BU)', nameVi: '5-Bromouracil (5-BU)', icon: '🧪' },
    { id: 'm2', name: 'Ultraviolet Rays (UV)', nameVi: 'Tia tử ngoại (UV)', icon: '☀️' },
    { id: 'm3', name: 'Rare Base Tautomer (G*)', nameVi: 'Hỗ biến base hiếm (G*)', icon: '🧬' },
    { id: 'm4', name: 'Biological Agent (Virus HPV)', nameVi: 'Tác nhân sinh học (Virus HPV)', icon: '🦠' }
  ];

  var MECHANISM_ITEMS = [
    { id: 'mech1', mutId: 'm1', text: 'Thymine analog; enol form mispairs with Guanine, inducing A-T → G-C substitution over 3 replication rounds', textVi: 'Đồng đẳng của thymine; dạng hiếm bắt cặp nhầm với Guanine, gây thay thế A-T thành G-C qua 3 lần nhân đôi' },
    { id: 'mech2', mutId: 'm2', text: 'Covalently crosslinks adjacent thymines on the same strand into thymine dimers (T=T), distorting double helix', textVi: 'Kích hoạt liên kết cộng hóa trị giữa 2 thymine kế nhau tạo dimer (T=T), làm biến dạng chuỗi xoắn kép DNA' },
    { id: 'mech3', mutId: 'm3', text: 'Spontaneous enol/imine shift mispairing with Thymine (G*-T), inducing G-C → A-T transition after 2 replication rounds', textVi: 'Hỗ biến dạng hiếm bắt cặp nhầm với Thymine (G*-T), biến đổi cặp G-C thành A-T sau 2 lần nhân đôi' },
    { id: 'mech4', mutId: 'm4', text: 'Inserts viral genome into host DNA, disrupting regulatory sequences and inducing cellular oncogenesis', textVi: 'Cài xen hệ gene virus vào DNA tế bào chủ, phá vỡ trình tự điều hòa và gây đột biến sinh ung thư' }
  ];

  function getLearningMode() {
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      var em = window.LearningModeEngine.getCurrentMode();
      if (em) return em.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      var pm = window.PlatformPreferencesStore.getLearningMode();
      if (pm) return pm.toLowerCase();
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
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') {
      return window.BioBridgeState.getState(TOPIC_ID) || {};
    }
    return {};
  }

  function saveTopicState(st) {
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
      window.BioBridgeTopicStateAdapter.save(TOPIC_ID, st);
    } else if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.saveState === 'function') {
      window.BioBridgeState.saveState(TOPIC_ID, st);
    }
  }

  function markActivityComplete(actId) {
    var st = getTopicState();
    if (!st.practice) st.practice = {};
    if (!st.practice.completedActivities) st.practice.completedActivities = [];
    if (st.practice.completedActivities.indexOf(actId) === -1) {
      st.practice.completedActivities.push(actId);
    }
    st.practice[actId + 'Completed'] = true;
    if (!st.completedStages) st.completedStages = [];
    if (st.completedStages.indexOf('practiceGames') === -1 && st.practice.completedActivities.length >= 3) {
      st.completedStages.push('practiceGames');
      st.progress = Math.max(st.progress || 0, 85);
    }
    saveTopicState(st);
  }

  function rerenderActivePractice() {
    var container = document.getElementById('main-content') || document.querySelector('.main-content') || document.getElementById('app') || document.querySelector('.topic-content');
    if (container && sessionState.activeActivity) {
      var state = getTopicState();
      container.innerHTML = renderActiveActivity(sessionState.activeActivity, state);
      attachPracticeEvents(sessionState.activeActivity);
    }
  }

  // ==========================================================================
  // ACTIVITY 1: MUTATION CLASSIFIER (Classification)
  // ==========================================================================
  function renderMutationClassifierActivity(state) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var answers = sessionState.classifier.answers;
    var checked = sessionState.classifier.checked;

    var itemsHtml = CLASSIFIER_ITEMS.map(function(item) {
      var userAns = answers[item.id];
      var isCorrect = checked && userAns === item.correct;
      var isWrong = checked && userAns && userAns !== item.correct;

      var labelHtml = isImmersion ? item.desc : (isBridge ? `${item.desc}<br><span style="font-size:12px; color:#EA580C; font-weight:600;">${item.descVi}</span>` : `${item.desc}<br><small style="font-size:11.5px; color:#64748B;">(${item.descVi})</small>`);

      var btnSubText = isImmersion ? 'SUBSTITUTION' : (isBridge ? 'THAY THẾ (Substitution)' : 'SUBSTITUTION <small>(Thay thế)</small>');
      var btnInsText = isImmersion ? 'INSERTION' : (isBridge ? 'THÊM (Insertion)' : 'INSERTION <small>(Thêm)</small>');
      var btnDelText = isImmersion ? 'DELETION' : (isBridge ? 'MẤT (Deletion)' : 'DELETION <small>(Mất)</small>');

      return `
        <div style="background:#FFFFFF; border:1.5px solid ${isCorrect ? '#86EFAC' : (isWrong ? '#FCA5A5' : '#E2E8F0')}; border-radius:10px; padding:12px 16px; margin-bottom:12px; box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div style="font-weight:700; color:#1E293B; font-size:13px; line-height:1.45;">
              ${labelHtml}
            </div>
            <div style="display:flex; gap:6px;">
              <button type="button" class="btn-classify-choice ${userAns === 'sub' ? 'active' : ''}" data-item-id="${item.id}" data-type="sub" style="padding:6px 12px; border-radius:6px; font-size:11px; font-weight:800; border:1px solid ${userAns === 'sub' ? '#3B82F6' : '#CBD5E1'}; background:${userAns === 'sub' ? '#EFF6FF' : '#FFFFFF'}; color:${userAns === 'sub' ? '#1D4ED8' : '#475569'}; cursor:pointer;">
                ${btnSubText}
              </button>
              <button type="button" class="btn-classify-choice ${userAns === 'ins' ? 'active' : ''}" data-item-id="${item.id}" data-type="ins" style="padding:6px 12px; border-radius:6px; font-size:11px; font-weight:800; border:1px solid ${userAns === 'ins' ? '#EA580C' : '#CBD5E1'}; background:${userAns === 'ins' ? '#FFF7ED' : '#FFFFFF'}; color:${userAns === 'ins' ? '#C2410C' : '#475569'}; cursor:pointer;">
                ${btnInsText}
              </button>
              <button type="button" class="btn-classify-choice ${userAns === 'del' ? 'active' : ''}" data-item-id="${item.id}" data-type="del" style="padding:6px 12px; border-radius:6px; font-size:11px; font-weight:800; border:1px solid ${userAns === 'del' ? '#DC2626' : '#CBD5E1'}; background:${userAns === 'del' ? '#FEF2F2' : '#FFFFFF'}; color:${userAns === 'del' ? '#B91C1C' : '#475569'}; cursor:pointer;">
                ${btnDelText}
              </button>
            </div>
          </div>
          ${checked ? `
            <div style="margin-top:8px; font-size:11.5px; font-weight:700; color:${isCorrect ? '#166534' : '#991B1B'};">
              ${isCorrect ? '✓ ' : '✗ '} ${item.explain}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    var titleHtml = isImmersion ? 'Activity 1: Mutation Type Classifier' : (isBridge ? 'Hoạt động 1: Phân loại dạng đột biến gene (Mutation Type Classifier)' : 'Activity 1: Mutation Type Classifier');
    var descHtml = isImmersion
      ? 'Categorize each genetic scenario into Substitution, Insertion, or Deletion.'
      : (isBridge ? 'Phân loại từng trường hợp biến đổi trình tự nucleotide thành: Thay thế, Thêm hoặc Mất cặp nucleotide.<br><span style="font-size:12px; color:#9A3412;">Categorize each genetic scenario into Substitution, Insertion, or Deletion.</span>' : 'Categorize each genetic scenario into Substitution, Insertion, or Deletion.<br><small style="font-size:11.5px; opacity:0.85;">(Phân loại dạng đột biến: Thay thế, Thêm, Mất)</small>');

    return `
      <div class="page-container practice-activity-container practice-activity-workspace card" style="max-width:880px; margin:0 auto; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="padding:8px 14px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">
            ${isImmersion ? '← BACK TO PRACTICE HUB' : (isBridge ? '← VỀ PRACTICE HUB' : '← BACK TO PRACTICE HUB')}
          </button>
          <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase;">ACTIVITY 1 · CLASSIFICATION</span>
        </div>

        <div style="background:#FFF7ED; border:1.5px solid #FDBA74; border-radius:12px; padding:16px; margin-bottom:18px;">
          <h2 style="margin:0 0 6px; font-size:18px; font-weight:900; color:#9A3412;">
            ${titleHtml}
          </h2>
          <p style="margin:0; font-size:13px; color:#7C2D12;">
            ${descHtml}
          </p>
        </div>

        ${itemsHtml}

        <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
          <button type="button" class="btn btn-primary" id="btn-check-classifier" style="background:#EA580C; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
            ${isImmersion ? 'CHECK CLASSIFICATION →' : (isBridge ? 'KIỂM TRA KẾT QUẢ (Check) →' : 'CHECK CLASSIFICATION →')}
          </button>
          <button type="button" class="btn btn-secondary" id="btn-reset-classifier" style="padding:10px 18px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
            ${isImmersion ? 'RESET' : (isBridge ? 'LÀM LẠI (Reset)' : 'RESET')}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 2: BEFORE & AFTER SEQUENCES (Sequence Analysis)
  // ==========================================================================
  function renderBeforeAfterSequenceActivity(state) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var answers = sessionState.sequences.answers;
    var checked = sessionState.sequences.checked;

    var questionsHtml = SEQUENCE_QUESTIONS.map(function(qObj, idx) {
      var userAns = answers[qObj.id];
      var correctOpt = qObj.options.find(function(o) { return o.correct; });
      var isCorrect = checked && userAns === correctOpt.id;

      var optionsHtml = qObj.options.map(function(opt) {
        var isSelected = userAns === opt.id;
        var labelText = isImmersion ? opt.text : (isBridge ? `${opt.text} <span style="font-size:12px; color:#2563EB;">(${opt.textVi})</span>` : `${opt.text} <small style="font-size:11.5px; color:#64748B;">(${opt.textVi})</small>`);
        return `
          <label style="display:flex; align-items:center; gap:10px; background:${isSelected ? '#EFF6FF' : '#FFFFFF'}; border:1px solid ${isSelected ? '#3B82F6' : '#E2E8F0'}; border-radius:8px; padding:10px 14px; margin-bottom:8px; cursor:pointer;">
            <input type="radio" name="seq-q-${qObj.id}" value="${opt.id}" ${isSelected ? 'checked' : ''} class="seq-opt-input" data-qid="${qObj.id}" style="accent-color:#EA580C;">
            <span style="font-size:12.5px; font-weight:700; color:#1E293B;">
              ${labelText}
            </span>
          </label>
        `;
      }).join('');

      var qTitle = isImmersion ? qObj.title : (isBridge ? `${qObj.title}<br><span style="font-size:12px; color:#2563EB;">${qObj.titleVi}</span>` : `${qObj.title} <small style="font-size:11.5px; color:#64748B;">(${qObj.titleVi})</small>`);
      var qPrompt = isImmersion ? qObj.q : (isBridge ? `${qObj.q}<br><span style="font-size:12px; color:#059669;">${qObj.qVi}</span>` : `${qObj.q} <small style="font-size:11.5px; color:#64748B;">(${qObj.qVi})</small>`);

      return `
        <div style="background:#FFFFFF; border:1.5px solid ${checked ? (isCorrect ? '#86EFAC' : '#FCA5A5') : '#E2E8F0'}; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <h3 style="margin:0 0 10px; font-size:14px; font-weight:900; color:#1E3A8A; line-height:1.45;">
            ${qTitle}
          </h3>
          <div style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px; font-family:monospace; font-size:12px; margin-bottom:12px; line-height:1.6;">
            <div><strong style="color:#64748B;">DNA Wild:</strong> ${qObj.dnaWild}</div>
            <div><strong style="color:#DC2626;">DNA Mutant:</strong> ${qObj.dnaMutant}</div>
            ${qObj.mrnaWild ? `<div style="margin-top:4px;"><strong style="color:#2563EB;">mRNA Wild:</strong> ${qObj.mrnaWild}</div>` : ''}
            ${qObj.mrnaMutant ? `<div><strong style="color:#16A34A;">mRNA Mutant:</strong> ${qObj.mrnaMutant}</div>` : ''}
          </div>
          <p style="font-weight:800; font-size:13px; color:#334155; margin-bottom:10px; line-height:1.45;">
            ${qPrompt}
          </p>
          ${optionsHtml}
          ${checked ? `
            <div style="margin-top:8px; font-size:12px; font-weight:800; color:${isCorrect ? '#166534' : '#991B1B'};">
              ${isCorrect ? (isImmersion ? '✓ Correct analysis!' : '✓ Phân tích chính xác!') : (isImmersion ? '✗ Review the codon and genetic code table.' : '✗ Chưa chính xác, hãy tra lại bảng mã di truyền.')}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    var titleHtml = isImmersion ? 'Activity 2: Before & After Sequences' : (isBridge ? 'Hoạt động 2: Đối chiếu trình tự trước và sau đột biến (Before & After Sequences)' : 'Activity 2: Before & After Sequences');
    var descHtml = isImmersion
      ? 'Compare wild-type and mutant DNA strands to deduce exact mRNA and polypeptide consequences.'
      : (isBridge ? 'Đối chiếu mạch khuôn DNA gốc và đột biến để suy ra thay đổi trên mRNA và chuỗi polypeptide.<br><span style="font-size:12px; color:#9A3412;">Compare wild-type and mutant DNA strands to deduce exact mRNA and polypeptide consequences.</span>' : 'Compare wild-type and mutant DNA strands to deduce exact mRNA and polypeptide consequences.<br><small style="font-size:11.5px; opacity:0.85;">(Đối chiếu trình tự DNA, mRNA và chuỗi polypeptide)</small>');

    return `
      <div class="page-container practice-activity-container practice-activity-workspace card" style="max-width:880px; margin:0 auto; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="padding:8px 14px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">
            ${isImmersion ? '← BACK TO PRACTICE HUB' : (isBridge ? '← VỀ PRACTICE HUB' : '← BACK TO PRACTICE HUB')}
          </button>
          <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase;">ACTIVITY 2 · SEQUENCE ANALYSIS</span>
        </div>

        <div style="background:#FFF7ED; border:1.5px solid #FDBA74; border-radius:12px; padding:16px; margin-bottom:18px;">
          <h2 style="margin:0 0 6px; font-size:18px; font-weight:900; color:#9A3412;">
            ${titleHtml}
          </h2>
          <p style="margin:0; font-size:13px; color:#7C2D12;">
            ${descHtml}
          </p>
        </div>

        ${questionsHtml}

        <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
          <button type="button" class="btn btn-primary" id="btn-check-sequences" style="background:#EA580C; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
            ${isImmersion ? 'SUBMIT SEQUENCE ANALYSIS →' : (isBridge ? 'NỘP BÀI PHÂN TÍCH (Submit) →' : 'SUBMIT SEQUENCE ANALYSIS →')}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 3: READING-FRAME REASONING (Reasoning)
  // ==========================================================================
  function renderReadingFrameReasoningActivity(state) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var answers = sessionState.reasoning.answers;
    var checked = sessionState.reasoning.checked;

    var casesHtml = REASONING_CASES.map(function(c) {
      var userAns = answers[c.id];
      var isCorrect = checked && userAns === c.correct;
      var isWrong = checked && userAns && userAns !== c.correct;

      var cTitle = isImmersion ? c.title : (isBridge ? `${c.title}<br><span style="font-size:12px; color:#EA580C;">${c.titleVi}</span>` : `${c.title} <small style="font-size:11.5px; color:#64748B;">(${c.titleVi})</small>`);
      var cDesc = isImmersion ? c.desc : (isBridge ? `${c.desc}<br><span style="font-size:11.5px; color:#64748B;">${c.descVi}</span>` : `${c.desc} <small style="font-size:11px; color:#64748B;">(${c.descVi})</small>`);

      var btnFrameshift = isImmersion ? 'FRAMESHIFT (+1 / -1)' : (isBridge ? 'LỆCH KHUNG (Frameshift +1 / -1)' : 'FRAMESHIFT <small>(Lệch khung)</small>');
      var btnInframe = isImmersion ? 'IN-FRAME PRESERVED (MULTIPLE OF 3)' : (isBridge ? 'BẢO TOÀN KHUNG (In-Frame Multiple of 3)' : 'IN-FRAME <small>(Bảo toàn khung)</small>');

      return `
        <div style="background:#FFFFFF; border:1.5px solid ${isCorrect ? '#86EFAC' : (isWrong ? '#FCA5A5' : '#E2E8F0')}; border-radius:12px; padding:14px 18px; margin-bottom:14px; box-sizing:border-box;">
          <h4 style="margin:0 0 4px; font-size:14px; font-weight:900; color:#1E293B; line-height:1.45;">
            ${cTitle}
          </h4>
          <p style="margin:0 0 10px; font-size:12.5px; color:#64748B; line-height:1.45;">
            ${cDesc}
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-reason-choice ${userAns === 'frameshift' ? 'active' : ''}" data-case-id="${c.id}" data-choice="frameshift" style="padding:8px 14px; border-radius:6px; font-size:11.5px; font-weight:800; border:1px solid ${userAns === 'frameshift' ? '#DC2626' : '#CBD5E1'}; background:${userAns === 'frameshift' ? '#FEF2F2' : '#FFFFFF'}; color:${userAns === 'frameshift' ? '#B91C1C' : '#475569'}; cursor:pointer;">
              ${btnFrameshift}
            </button>
            <button type="button" class="btn-reason-choice ${userAns === 'inframe' ? 'active' : ''}" data-case-id="${c.id}" data-choice="inframe" style="padding:8px 14px; border-radius:6px; font-size:11.5px; font-weight:800; border:1px solid ${userAns === 'inframe' ? '#059669' : '#CBD5E1'}; background:${userAns === 'inframe' ? '#F0FDF4' : '#FFFFFF'}; color:${userAns === 'inframe' ? '#047857' : '#475569'}; cursor:pointer;">
              ${btnInframe}
            </button>
          </div>
          ${checked ? `
            <div style="margin-top:8px; font-size:12px; font-weight:700; color:${isCorrect ? '#166534' : '#991B1B'};">
              ${isCorrect ? '✓ ' : '✗ '} ${c.explain}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    var titleHtml = isImmersion ? 'Activity 3: Reading-Frame Reasoning' : (isBridge ? 'Hoạt động 3: Lập luận về khung đọc bộ ba (Reading-Frame Reasoning)' : 'Activity 3: Reading-Frame Reasoning');
    var descHtml = isImmersion
      ? 'Apply the 3-base multiple rule to determine if each case shifts or preserves the reading frame.'
      : (isBridge ? 'Vận dụng quy tắc bộ ba (bội số của 3) để xác định đột biến gây lệch khung hay bảo tồn khung đọc.<br><span style="font-size:12px; color:#9A3412;">Apply the 3-base multiple rule to determine if each case shifts or preserves the reading frame.</span>' : 'Apply the 3-base multiple rule to determine if each case shifts or preserves the reading frame.<br><small style="font-size:11.5px; opacity:0.85;">(Quy tắc bộ ba: bội số của 3 không lệch khung)</small>');

    return `
      <div class="page-container practice-activity-container practice-activity-workspace card" style="max-width:880px; margin:0 auto; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="padding:8px 14px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">
            ${isImmersion ? '← BACK TO PRACTICE HUB' : (isBridge ? '← VỀ PRACTICE HUB' : '← BACK TO PRACTICE HUB')}
          </button>
          <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase;">ACTIVITY 3 · REASONING</span>
        </div>

        <div style="background:#FFF7ED; border:1.5px solid #FDBA74; border-radius:12px; padding:16px; margin-bottom:18px;">
          <h2 style="margin:0 0 6px; font-size:18px; font-weight:900; color:#9A3412;">
            ${titleHtml}
          </h2>
          <p style="margin:0; font-size:13px; color:#7C2D12;">
            ${descHtml}
          </p>
        </div>

        ${casesHtml}

        <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
          <button type="button" class="btn btn-primary" id="btn-check-reasoning" style="background:#EA580C; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
            ${isImmersion ? 'VERIFY REASONING →' : (isBridge ? 'XÁC NHẬN LẬP LUẬN (Verify) →' : 'VERIFY REASONING →')}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 4: MUTAGEN DETECTIVE (Matching Challenge)
  // ==========================================================================
  function renderMutagenDetectiveActivity(state) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var matches = sessionState.mutagens.matches;
    var checked = sessionState.mutagens.checked;
    var selMut = sessionState.mutagens.selectedMutagen;
    var selMech = sessionState.mutagens.selectedMechanism;

    var mutHtml = MUTAGEN_ITEMS.map(function(m) {
      var isMatched = !!matches[m.id];
      var isSelected = selMut === m.id;
      var nameHtml = isImmersion ? m.name : (isBridge ? `${m.name}<br><span style="font-size:11.5px; color:#EA580C;">${m.nameVi}</span>` : `${m.name} <small style="font-size:11px; color:#64748B;">(${m.nameVi})</small>`);
      return `
        <div class="btn-mut-item" data-mut-id="${m.id}" style="background:${isMatched ? '#F0FDF4' : (isSelected ? '#EFF6FF' : '#FFFFFF')}; border:1.5px solid ${isMatched ? '#86EFAC' : (isSelected ? '#3B82F6' : '#CBD5E1')}; border-radius:10px; padding:12px 14px; margin-bottom:10px; cursor:${isMatched ? 'default' : 'pointer'};">
          <div style="font-weight:800; font-size:13px; color:${isMatched ? '#166534' : '#1E293B'}; line-height:1.4;">
            ${m.icon} ${nameHtml} ${isMatched ? '✓' : ''}
          </div>
        </div>
      `;
    }).join('');

    var mechHtml = MECHANISM_ITEMS.map(function(mech) {
      var matchedMutId = Object.keys(matches).find(function(k) { return matches[k] === mech.id; });
      var isMatched = !!matchedMutId;
      var isSelected = selMech === mech.id;
      var mechText = isImmersion ? mech.text : (isBridge ? `${mech.text}<br><span style="font-size:11.5px; color:#059669;">${mech.textVi}</span>` : `${mech.text} <small style="font-size:11px; color:#64748B;">(${mech.textVi})</small>`);
      return `
        <div class="btn-mech-item" data-mech-id="${mech.id}" style="background:${isMatched ? '#F0FDF4' : (isSelected ? '#EFF6FF' : '#FFFFFF')}; border:1.5px solid ${isMatched ? '#86EFAC' : (isSelected ? '#3B82F6' : '#CBD5E1')}; border-radius:10px; padding:12px 14px; margin-bottom:10px; cursor:${isMatched ? 'default' : 'pointer'}; font-size:12px; color:#334155; line-height:1.5;">
          ${mechText} ${isMatched ? '✓' : ''}
        </div>
      `;
    }).join('');

    var titleHtml = isImmersion ? 'Activity 4: Mutagen Detective Challenge' : (isBridge ? 'Hoạt động 4: Thử thách Thám tử Tác nhân Đột biến (Mutagen Detective)' : 'Activity 4: Mutagen Detective Challenge');
    var descHtml = isImmersion
      ? 'Click a mutagen on the left, then click its corresponding molecular mechanism on the right.'
      : (isBridge ? 'Nhấn chọn một tác nhân ở cột trái, sau đó nhấn chọn cơ chế phân tử tương ứng ở cột phải.<br><span style="font-size:12px; color:#9A3412;">Click a mutagen on the left, then click its corresponding molecular mechanism on the right.</span>' : 'Click a mutagen on the left, then click its corresponding molecular mechanism on the right.<br><small style="font-size:11.5px; opacity:0.85;">(Ghép tác nhân với cơ chế phân tử tương ứng)</small>');

    return `
      <div class="page-container practice-activity-container practice-activity-workspace card" style="max-width:880px; margin:0 auto; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="padding:8px 14px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">
            ${isImmersion ? '← BACK TO PRACTICE HUB' : (isBridge ? '← VỀ PRACTICE HUB' : '← BACK TO PRACTICE HUB')}
          </button>
          <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase;">ACTIVITY 4 · MUTAGEN DETECTIVE</span>
        </div>

        <div style="background:#FFF7ED; border:1.5px solid #FDBA74; border-radius:12px; padding:16px; margin-bottom:18px;">
          <h2 style="margin:0 0 6px; font-size:18px; font-weight:900; color:#9A3412;">
            ${titleHtml}
          </h2>
          <p style="margin:0; font-size:13px; color:#7C2D12;">
            ${descHtml}
          </p>
        </div>

        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px;">
          <div>
            <h4 style="font-size:12px; font-weight:800; color:#EA580C; margin-bottom:10px;">${isImmersion ? 'MUTAGENS' : 'MUTAGENS (TÁC NHÂN)'}</h4>
            ${mutHtml}
          </div>
          <div>
            <h4 style="font-size:12px; font-weight:800; color:#2563EB; margin-bottom:10px;">${isImmersion ? 'MOLECULAR MECHANISMS' : 'MOLECULAR MECHANISMS (CƠ CHẾ)'}</h4>
            ${mechHtml}
          </div>
        </div>

        <div style="margin-top:18px; display:flex; gap:12px; align-items:center;">
          <button type="button" class="btn btn-primary" id="btn-check-mutagens" style="background:#EA580C; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
            ${isImmersion ? 'CONFIRM ALL MATCHES →' : (isBridge ? 'XÁC NHẬN CÁC CẶP GHÉP (Confirm) →' : 'CONFIRM ALL MATCHES →')}
          </button>
          <button type="button" class="btn btn-secondary" id="btn-reset-mutagens" style="padding:10px 18px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
            ${isImmersion ? 'RESET' : (isBridge ? 'LÀM LẠI (Reset)' : 'RESET')}
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 5: SPOT MUTATION ERROR (Error Detection / Misconception)
  // ==========================================================================
  function renderSpotMutationErrorActivity(state) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var ans = sessionState.spotError.answers;
    var checked = sessionState.spotError.checked;
    var correctCount = 0;

    SPOT_ITEMS.forEach(function(sp) {
      if (ans[sp.id] !== undefined && ans[sp.id] === sp.isCorrect) correctCount++;
    });

    var itemsHtml = SPOT_ITEMS.map(function(sp, idx) {
      var userVal = ans[sp.id];
      var isRight = checked && userVal === sp.isCorrect;
      var isWrong = checked && userVal !== undefined && userVal !== sp.isCorrect;

      var claimHtml = isImmersion ? sp.claim : (isBridge ? `${sp.claim}<br><span style="font-size:12px; color:#9F1239;">${sp.claimVi}</span>` : `${sp.claim} <small style="font-size:11.5px; color:#64748B;">(${sp.claimVi})</small>`);
      var expHtml = isImmersion ? sp.explanation : (isBridge ? `${sp.explanation}<br><span style="font-size:11.5px; color:#059669;">${sp.explanationVi}</span>` : `${sp.explanation} <small style="font-size:11px; color:#64748B;">(${sp.explanationVi})</small>`);

      return `
        <div style="background:#FFFFFF; border:1.5px solid ${isRight ? '#86EFAC' : (isWrong ? '#FCA5A5' : '#E2E8F0')}; border-radius:12px; padding:16px; margin-bottom:14px; box-sizing:border-box;">
          <div style="font-weight:700; color:#1E293B; font-size:13.5px; margin-bottom:10px; line-height:1.5;">
            <span style="background:#F1F5F9; color:#475569; font-size:11px; padding:2px 8px; border-radius:4px; margin-right:6px;">Claim ${idx + 1}</span>
            ${claimHtml}
          </div>
          <div style="display:flex; gap:10px; align-items:center;">
            <button type="button" class="btn btn-spot-choice" data-spot-id="${sp.id}" data-val="true" style="padding:6px 16px; border-radius:6px; font-weight:800; font-size:12px; border:1.5px solid ${userVal === true ? '#16A34A' : '#CBD5E1'}; background:${userVal === true ? '#DCFCE7' : '#FFFFFF'}; color:${userVal === true ? '#166534' : '#475569'}; cursor:pointer;">
              ✓ ${isImmersion ? 'TRUE' : (isBridge ? 'ĐÚNG (True)' : 'TRUE <small>(Đúng)</small>')}
            </button>
            <button type="button" class="btn btn-spot-choice" data-spot-id="${sp.id}" data-val="false" style="padding:6px 16px; border-radius:6px; font-weight:800; font-size:12px; border:1.5px solid ${userVal === false ? '#DC2626' : '#CBD5E1'}; background:${userVal === false ? '#FEE2E2' : '#FFFFFF'}; color:${userVal === false ? '#991B1B' : '#475569'}; cursor:pointer;">
              ✗ ${isImmersion ? 'FALSE' : (isBridge ? 'SAI (False)' : 'FALSE <small>(Sai)</small>')}
            </button>
          </div>
          ${checked ? `
            <div style="margin-top:10px; font-size:12px; padding:8px 12px; border-radius:6px; background:${isRight ? '#F0FDF4' : '#FEF2F2'}; color:${isRight ? '#166534' : '#991B1B'}; line-height:1.45;">
              <strong>${isRight ? (isImmersion ? '✓ Correct' : '✓ Chính xác') : (isImmersion ? '✗ Incorrect' : '✗ Chưa chính xác')}:</strong>
              ${expHtml}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    var titleHtml = isImmersion ? 'Activity 5: Spot the Mutation Claim Error' : (isBridge ? 'Hoạt động 5: Phát hiện nhận định sai về đột biến (Spot Mutation Error)' : 'Activity 5: Spot the Mutation Claim Error');
    var descHtml = isImmersion
      ? 'Evaluate each biological statement. Decide whether it is scientifically accurate (TRUE) or a common misconception (FALSE).'
      : (isBridge ? 'Đọc kĩ từng nhận định sinh học. Xác định nhận định đó là đúng khoa học (TRUE) hay là ngộ nhận sai lầm (FALSE).<br><span style="font-size:12px; color:#9F1239;">Evaluate each biological statement. Decide whether it is scientifically accurate (TRUE) or a misconception (FALSE).</span>' : 'Evaluate each biological statement. Decide whether it is scientifically accurate (TRUE) or a misconception (FALSE).<br><small style="font-size:11.5px; opacity:0.85;">(Xác định nhận định ĐÚNG hay SAI)</small>');

    return `
      <div class="page-container practice-activity-container practice-activity-workspace card" style="max-width:880px; margin:0 auto; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="padding:8px 14px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">
            ${isImmersion ? '← BACK TO PRACTICE HUB' : (isBridge ? '← VỀ PRACTICE HUB' : '← BACK TO PRACTICE HUB')}
          </button>
          <span style="font-size:11px; font-weight:800; color:#DC2626; text-transform:uppercase;">ACTIVITY 5 · SPOT THE ERROR</span>
        </div>

        <div style="background:#FFF1F2; border:1.5px solid #FECDD3; border-radius:12px; padding:16px; margin-bottom:18px;">
          <h2 style="margin:0 0 6px; font-size:18px; font-weight:900; color:#9F1239;">
            ${titleHtml}
          </h2>
          <p style="margin:0; font-size:13px; color:#881337;">
            ${descHtml}
          </p>
        </div>

        <div>
          ${itemsHtml}
        </div>

        <div style="margin-top:18px; display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
          <button type="button" class="btn btn-primary" id="btn-check-spots" style="background:#E11D48; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
            ${isImmersion ? 'VERIFY CLAIMS →' : (isBridge ? 'KIỂM TRA CÂU TRẢ LỜI (Verify) →' : 'VERIFY CLAIMS →')}
          </button>
          <button type="button" class="btn btn-secondary" id="btn-reset-spots" style="padding:10px 18px; border-radius:8px; font-weight:700; font-size:12px; cursor:pointer;">
            ${isImmersion ? 'RESET' : (isBridge ? 'LÀM LẠI (Reset)' : 'RESET')}
          </button>
          ${checked && correctCount === SPOT_ITEMS.length ? `
            <button type="button" class="btn btn-primary" id="btn-next-to-review" style="background:#16A34A; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
              ${isImmersion ? 'NEXT: ADAPTIVE REVIEW →' : (isBridge ? 'TIẾP TỤC: ÔN TẬP THÍCH ỨNG →' : 'NEXT: ADAPTIVE REVIEW →')}
            </button>
          ` : ''}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 6: ADAPTIVE MISTAKE REVIEW (Flashcard & Synthesis)
  // ==========================================================================
  function renderMistakeReviewActivity(state) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var flipped = sessionState.mistakeReview.flipped || {};

    var cardsHtml = MISTAKE_CARDS.map(function(card, idx) {
      var isFlipped = !!flipped[card.id];
      var cardTitle = isImmersion ? card.title : (isBridge ? `${card.title} <span style="font-size:13px; color:#2563EB;">(${card.titleVi})</span>` : `${card.title} <small style="font-size:12px; color:#64748B;">(${card.titleVi})</small>`);
      var cardFront = isImmersion ? card.front : (isBridge ? `${card.front}<br><span style="font-size:12.5px; color:#475569;">${card.frontVi}</span>` : `${card.front} <small style="font-size:12px; color:#64748B;">(${card.frontVi})</small>`);
      var cardBack = isImmersion ? card.back : (isBridge ? `${card.back}<br><span style="font-size:12.5px; color:#15803D;">${card.backVi}</span>` : `${card.back} <small style="font-size:12px; color:#15803D;">(${card.backVi})</small>`);

      return `
        <div style="background:#FFFFFF; border:1.5px solid ${isFlipped ? '#3B82F6' : '#CBD5E1'}; border-radius:12px; padding:16px; margin-bottom:14px; box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size:11px; font-weight:800; color:#2563EB; text-transform:uppercase;">Core Concept ${idx + 1}</span>
            <button type="button" class="btn btn-flip-card" data-card-id="${card.id}" style="padding:4px 12px; border-radius:6px; font-size:11px; font-weight:800; border:1px solid #3B82F6; background:${isFlipped ? '#EFF6FF' : '#FFFFFF'}; color:#2563EB; cursor:pointer;">
              ${isFlipped ? (isImmersion ? 'SHOW QUESTION' : (isBridge ? 'ẨN ĐÁP ÁN (Question)' : 'SHOW QUESTION')) : (isImmersion ? 'REVEAL ANSWER' : (isBridge ? 'XEM GIẢI THÍCH (Answer)' : 'REVEAL ANSWER'))}
            </button>
          </div>
          <h4 style="margin:0 0 8px; font-size:15px; font-weight:800; color:#0F172A; line-height:1.45;">
            ${cardTitle}
          </h4>
          <div style="font-size:13px; color:#334155; line-height:1.5;">
            ${!isFlipped ? cardFront : `
              <div style="background:#F0FDF4; border:1px solid #86EFAC; border-radius:8px; padding:10px 14px; color:#166534;">
                ${cardBack}
              </div>
            `}
          </div>
        </div>
      `;
    }).join('');

    var titleHtml = isImmersion ? 'Activity 6: Adaptive Mistake Review & Synthesis' : (isBridge ? 'Hoạt động 6: Ôn tập lỗi sai & Tổng hợp kiến thức (Adaptive Review)' : 'Activity 6: Adaptive Mistake Review & Synthesis');
    var descHtml = isImmersion
      ? 'Solidify your mental models on point mutation mechanisms, reading frame rules, and mutagens before Stage 7 Explain.'
      : (isBridge ? 'Củng cố vững chắc các mô hình tư duy về cơ chế đột biến điểm, quy tắc khung đọc và tác nhân gây đột biến trước khi bước vào Bước 7: Giải thích khoa học.<br><span style="font-size:12px; color:#5B21B6;">Solidify your mental models on point mutation mechanisms, reading frame rules, and mutagens before Stage 7 Explain.</span>' : 'Solidify your mental models on point mutation mechanisms, reading frame rules, and mutagens before Stage 7 Explain.<br><small style="font-size:11.5px; opacity:0.85;">(Tổng hợp kiến thức cốt lõi trước Bước 7)</small>');

    return `
      <div class="page-container practice-activity-container practice-activity-workspace card" style="max-width:880px; margin:0 auto; padding:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="padding:8px 14px; border-radius:8px; font-size:12px; font-weight:700; cursor:pointer;">
            ${isImmersion ? '← BACK TO PRACTICE HUB' : (isBridge ? '← VỀ PRACTICE HUB' : '← BACK TO PRACTICE HUB')}
          </button>
          <span style="font-size:11px; font-weight:800; color:#7C3AED; text-transform:uppercase;">ACTIVITY 6 · ADAPTIVE REVIEW</span>
        </div>

        <div style="background:#F5F3FF; border:1.5px solid #DDD6FE; border-radius:12px; padding:16px; margin-bottom:18px;">
          <h2 style="margin:0 0 6px; font-size:18px; font-weight:900; color:#5B21B6;">
            ${titleHtml}
          </h2>
          <p style="margin:0; font-size:13px; color:#4C1D95;">
            ${descHtml}
          </p>
        </div>

        <div>
          ${cardsHtml}
        </div>

        <div style="margin-top:20px; display:flex; gap:12px; align-items:center;">
          <a href="#/gene-mutation/explain" class="btn btn-primary" id="btn-complete-practice-to-explain" style="background:#16A34A; color:#FFFFFF; font-weight:900; padding:12px 24px; border-radius:8px; text-decoration:none; display:inline-block; font-size:14px;">
            ${isImmersion ? 'COMPLETE STAGE 6 → PROCEED TO EXPLAIN' : (isBridge ? 'HOÀN THÀNH BƯỚC 6 → CHUYỂN SANG BƯỚC 7 (GIẢI THÍCH) →' : 'COMPLETE STAGE 6 → PROCEED TO EXPLAIN')}
          </a>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // MASTER DISPATCHER: renderActiveActivity
  // ==========================================================================
  function renderActiveActivity(activityId, state) {
    sessionState.activeActivity = activityId;
    if (activityId === 'mutationClassifier') {
      return renderMutationClassifierActivity(state);
    } else if (activityId === 'beforeAfterSequence') {
      return renderBeforeAfterSequenceActivity(state);
    } else if (activityId === 'readingFrameReasoning') {
      return renderReadingFrameReasoningActivity(state);
    } else if (activityId === 'mutagenDetective') {
      return renderMutagenDetectiveActivity(state);
    } else if (activityId === 'spotMutationError') {
      return renderSpotMutationErrorActivity(state);
    } else if (activityId === 'mistakeReview') {
      return renderMistakeReviewActivity(state);
    }
    // Default fallback to first activity
    return renderMutationClassifierActivity(state);
  }

  // ==========================================================================
  // LEGACY WORKSPACE COMPATIBILITY (Quality Gate 9.2)
  // ==========================================================================
  function renderPracticeWorkspace(topicId) {
    var act1 = {
      pairs: [
        { term: 'Base-Pair Substitution', def: 'Alters at most 1 amino acid without shifting the triplet reading frame', termVi: 'Thay thế cặp base', defVi: 'Biến đổi tối đa 1 amino acid mà không làm lệch khung đọc' },
        { term: 'Single Nucleotide Insertion', def: 'Causes a +1 frameshift altering all downstream codons', termVi: 'Thêm 1 nucleotide', defVi: 'Gây đột biến lệch khung +1 làm thay đổi toàn bộ codon phía sau' },
        { term: 'Single Nucleotide Deletion', def: 'Causes a -1 frameshift often creating premature stop codons', termVi: 'Mất 1 nucleotide', defVi: 'Gây đột biến lệch khung -1 thường tạo mã kết thúc sớm' },
        { term: 'Triple Nucleotide Deletion (-3 bp)', def: 'Removes exactly one amino acid while preserving the downstream frame', termVi: 'Mất đúng 3 cặp base', defVi: 'Mất đúng 1 amino acid mà vẫn bảo tồn khung đọc phía sau' }
      ]
    };
    var terms = act1.pairs.map(function(p, idx) { return { id: idx, text: p.termVi || p.term }; });
    var defs = act1.pairs.map(function(p, idx) { return { id: idx, text: p.defVi || p.def }; });
    var shuffledDefs = [defs[2], defs[0], defs[3], defs[1]];

    var termsHtml = terms.map(function(t) {
      return `<div class="practice-term-card" data-term-id="${t.id}">${t.text}</div>`;
    }).join('');
    var defsHtml = shuffledDefs.map(function(d) {
      return `<div class="practice-def-card" data-def-id="${d.id}">${d.text}</div>`;
    }).join('');

    return `
      <div class="practice-stage-container">
        <div class="practice-terms-column">${termsHtml}</div>
        <div class="practice-defs-column">${defsHtml}</div>
      </div>
    `;
  }

  // ==========================================================================
  // EVENT ATTACHMENT: attachPracticeEvents
  // ==========================================================================
  function attachPracticeEvents(activityId) {
    // 1. Back to Hub
    var backBtns = document.querySelectorAll('.btn-back-hub-inline');
    backBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        sessionState.activeActivity = null;
        if (typeof window !== 'undefined' && window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
          window.BioBridgeViews.openPracticeActivity(null, TOPIC_ID);
        } else if (typeof window !== 'undefined' && window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') {
          window.BioBridgeRouter.navigate('#/gene-mutation/practice');
        }
      });
    });

    // 2. Activity 1: Classifier choices
    var classifyBtns = document.querySelectorAll('.btn-classify-choice');
    classifyBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var itId = e.currentTarget.getAttribute('data-item-id');
        var type = e.currentTarget.getAttribute('data-type');
        sessionState.classifier.answers[itId] = type;
        rerenderActivePractice();
      });
    });

    var checkClassBtn = document.getElementById('btn-check-classifier');
    if (checkClassBtn) {
      checkClassBtn.addEventListener('click', function() {
        sessionState.classifier.checked = true;
        var correct = 0;
        CLASSIFIER_ITEMS.forEach(function(it) {
          if (sessionState.classifier.answers[it.id] === it.correct) correct++;
        });
        if (correct === CLASSIFIER_ITEMS.length) {
          markActivityComplete('mutationClassifier');
        }
        rerenderActivePractice();
      });
    }

    var resetClassBtn = document.getElementById('btn-reset-classifier');
    if (resetClassBtn) {
      resetClassBtn.addEventListener('click', function() {
        sessionState.classifier.answers = {};
        sessionState.classifier.checked = false;
        rerenderActivePractice();
      });
    }

    // 3. Activity 2: Sequence options
    var seqInputs = document.querySelectorAll('.seq-opt-input');
    seqInputs.forEach(function(inp) {
      inp.addEventListener('change', function(e) {
        var qid = e.currentTarget.getAttribute('data-qid');
        sessionState.sequences.answers[qid] = e.currentTarget.value;
      });
    });

    var checkSeqBtn = document.getElementById('btn-check-sequences');
    if (checkSeqBtn) {
      checkSeqBtn.addEventListener('click', function() {
        sessionState.sequences.checked = true;
        var correct = 0;
        SEQUENCE_QUESTIONS.forEach(function(qObj) {
          var correctOpt = qObj.options.find(function(o) { return o.correct; });
          if (sessionState.sequences.answers[qObj.id] === correctOpt.id) correct++;
        });
        if (correct === SEQUENCE_QUESTIONS.length) {
          markActivityComplete('beforeAfterSequence');
        }
        rerenderActivePractice();
      });
    }

    // 4. Activity 3: Reasoning choices
    var reasonBtns = document.querySelectorAll('.btn-reason-choice');
    reasonBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var caseId = e.currentTarget.getAttribute('data-case-id');
        var choice = e.currentTarget.getAttribute('data-choice');
        sessionState.reasoning.answers[caseId] = choice;
        rerenderActivePractice();
      });
    });

    var checkReasonBtn = document.getElementById('btn-check-reasoning');
    if (checkReasonBtn) {
      checkReasonBtn.addEventListener('click', function() {
        sessionState.reasoning.checked = true;
        var correct = 0;
        REASONING_CASES.forEach(function(c) {
          if (sessionState.reasoning.answers[c.id] === c.correct) correct++;
        });
        if (correct === REASONING_CASES.length) {
          markActivityComplete('readingFrameReasoning');
        }
        rerenderActivePractice();
      });
    }

    // 5. Activity 4: Mutagen Matching
    var mutBtns = document.querySelectorAll('.btn-mut-item');
    mutBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var mutId = e.currentTarget.getAttribute('data-mut-id');
        if (sessionState.mutagens.matches[mutId]) return;
        sessionState.mutagens.selectedMutagen = mutId;
        checkPairMutagens();
        rerenderActivePractice();
      });
    });

    var mechBtns = document.querySelectorAll('.btn-mech-item');
    mechBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var mechId = e.currentTarget.getAttribute('data-mech-id');
        var matched = Object.values(sessionState.mutagens.matches);
        if (matched.indexOf(mechId) !== -1) return;
        sessionState.mutagens.selectedMechanism = mechId;
        checkPairMutagens();
        rerenderActivePractice();
      });
    });

    function checkPairMutagens() {
      if (sessionState.mutagens.selectedMutagen && sessionState.mutagens.selectedMechanism) {
        var mut = sessionState.mutagens.selectedMutagen;
        var mech = sessionState.mutagens.selectedMechanism;
        // Verify if correct match
        var mechObj = MECHANISM_ITEMS.find(function(m) { return m.id === mech; });
        if (mechObj && mechObj.mutId === mut) {
          sessionState.mutagens.matches[mut] = mech;
        }
        sessionState.mutagens.selectedMutagen = null;
        sessionState.mutagens.selectedMechanism = null;
      }
    }

    var checkMutBtn = document.getElementById('btn-check-mutagens');
    if (checkMutBtn) {
      checkMutBtn.addEventListener('click', function() {
        sessionState.mutagens.checked = true;
        if (Object.keys(sessionState.mutagens.matches).length === MUTAGEN_ITEMS.length) {
          markActivityComplete('mutagenDetective');
        }
        rerenderActivePractice();
      });
    }

    var resetMutBtn = document.getElementById('btn-reset-mutagens');
    if (resetMutBtn) {
      resetMutBtn.addEventListener('click', function() {
        sessionState.mutagens.matches = {};
        sessionState.mutagens.selectedMutagen = null;
        sessionState.mutagens.selectedMechanism = null;
        sessionState.mutagens.checked = false;
        rerenderActivePractice();
      });
    }

    // 5. Activity 5: Spot Mutation Error
    var spotBtns = document.querySelectorAll('.btn-spot-choice');
    spotBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var spId = e.currentTarget.getAttribute('data-spot-id');
        var val = e.currentTarget.getAttribute('data-val') === 'true';
        sessionState.spotError.answers[spId] = val;
        rerenderActivePractice();
      });
    });

    var checkSpotsBtn = document.getElementById('btn-check-spots');
    if (checkSpotsBtn) {
      checkSpotsBtn.addEventListener('click', function() {
        sessionState.spotError.checked = true;
        var correct = 0;
        SPOT_ITEMS.forEach(function(sp) {
          if (sessionState.spotError.answers[sp.id] !== undefined && sessionState.spotError.answers[sp.id] === sp.isCorrect) {
            correct++;
          }
        });
        if (correct === SPOT_ITEMS.length) {
          markActivityComplete('spotMutationError');
        }
        rerenderActivePractice();
      });
    }

    var resetSpotsBtn = document.getElementById('btn-reset-spots');
    if (resetSpotsBtn) {
      resetSpotsBtn.addEventListener('click', function() {
        sessionState.spotError.answers = {};
        sessionState.spotError.checked = false;
        rerenderActivePractice();
      });
    }

    var nextToReviewBtn = document.getElementById('btn-next-to-review');
    if (nextToReviewBtn) {
      nextToReviewBtn.addEventListener('click', function() {
        sessionState.activeActivity = 'mistakeReview';
        rerenderActivePractice();
      });
    }

    // 6. Activity 6: Adaptive Mistake Review Flashcards
    var flipBtns = document.querySelectorAll('.btn-flip-card');
    flipBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var cardId = e.currentTarget.getAttribute('data-card-id');
        if (!sessionState.mistakeReview.flipped) sessionState.mistakeReview.flipped = {};
        sessionState.mistakeReview.flipped[cardId] = !sessionState.mistakeReview.flipped[cardId];
        var totalFlipped = Object.keys(sessionState.mistakeReview.flipped).filter(function(k) {
          return sessionState.mistakeReview.flipped[k];
        }).length;
        if (totalFlipped >= MISTAKE_CARDS.length) {
          markActivityComplete('mistakeReview');
        }
        rerenderActivePractice();
      });
    });

    var btnCompletePractice = document.getElementById('btn-complete-practice-to-explain');
    if (btnCompletePractice) {
      btnCompletePractice.addEventListener('click', function() {
        var st = getTopicState();
        if (!st.completedStages) st.completedStages = [];
        if (st.completedStages.indexOf('practiceGames') === -1) {
          st.completedStages.push('practiceGames');
        }
        st.progress = Math.max(st.progress || 0, 85);
        saveTopicState(st);
      });
    }
  }

  // Export Practice Engine
  var GeneMutationPractice = {
    renderActiveActivity: renderActiveActivity,
    renderPracticeWorkspace: renderPracticeWorkspace,
    attachPracticeEvents: attachPracticeEvents,
    attachEvents: attachPracticeEvents,
    markActivityComplete: markActivityComplete,
    getState: function() { return sessionState; }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneMutationPractice = GeneMutationPractice;
    window.BIOBRIDGE_TOPIC_GENE_MUTATION_PRACTICE = GeneMutationPractice;
  }
})();
