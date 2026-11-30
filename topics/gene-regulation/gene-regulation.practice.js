// ==========================================================================
// BIOBRIDGE — TOPIC 6: GENE REGULATION (ĐIỀU HÒA BIỂU HIỆN GENE)
// PRACTICE & GAMES: Interactive Practice Activities
// Activities:
// 1. operonParts: Component & Role Matching (Shuffled order)
// 2. offVsOn: Cellular State Classification (Lactose Absent vs Lactose Present)
// 3. causeEffectChain: Operon Induction Sequencing
// 4. spotRegulationError: Misconception Verification
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-regulation';

  var sessionState = {
    activeActivity: null,
    components: {
      selectedComp: null,
      selectedRole: null,
      matches: {},
      checked: false
    },
    classification: {
      answers: {}, // itemId -> 'off' | 'on'
      checked: false
    },
    sequencing: {
      order: ['step3', 'step1', 'step5', 'step2', 'step4'], // shuffled
      checked: false
    },
    spotError: {
      answers: {},
      checked: false
    }
  };

  var COMPONENT_ITEMS = [
    { id: 'c1', name: 'Regulatory Gene lacI', nameVi: 'Gene điều hòa lacI', icon: '🟣' },
    { id: 'c2', name: 'Promoter (P)', nameVi: 'Vùng khởi động (P)', icon: '🔵' },
    { id: 'c3', name: 'Operator (O)', nameVi: 'Vùng vận hành (O)', icon: '🟠' },
    { id: 'c4', name: 'lacZ Structural Gene', nameVi: 'Gene cấu trúc lacZ', icon: '🟢' },
    { id: 'c5', name: 'lacY Structural Gene', nameVi: 'Gene cấu trúc lacY', icon: '🔷' },
    { id: 'c6', name: 'Allolactose Inducer', nameVi: 'Chất cảm ứng Allolactose', icon: '✨' }
  ];

  var ROLE_ITEMS = [
    { id: 'r1', compId: 'c1', text: 'Located upstream outside the operon, continuously codes for the active repressor', textVi: 'Nằm phía trước ngoài operon, liên tục tổng hợp protein ức chế có hoạt tính' },
    { id: 'r2', compId: 'c2', text: 'Specific binding site where RNA polymerase docks to initiate transcription', textVi: 'Vị trí đặc hiệu nơi RNA polymerase bám vào để khởi đầu phiên mã' },
    { id: 'r3', compId: 'c3', text: 'Regulatory switch sequence between promoter and genes where repressor binds', textVi: 'Trình tự công tắc nằm giữa promoter và gene cấu trúc nơi protein ức chế bám vào' },
    { id: 'r4', compId: 'c4', text: 'Encodes β-galactosidase enzyme that hydrolyzes lactose into glucose and galactose', textVi: 'Mã hóa enzyme β-galactosidase thủy phân đường lactose thành glucose và galactose' },
    { id: 'r5', compId: 'c5', text: 'Encodes membrane permease that transports lactose from environment into cell', textVi: 'Mã hóa protein màng permease giúp vận chuyển lactose từ môi trường vào tế bào' },
    { id: 'r6', compId: 'c6', text: 'Binds repressor allosterically, altering its shape so it detaches from operator', textVi: 'Gắn dị lập thể vào repressor, làm biến đổi cấu hình khiến repressor tách khỏi operator' }
  ];

  var CLASSIFY_ITEMS = [
    { id: 'cl1', text: 'Active repressor protein is firmly bound to the operator switch.', textVi: 'Protein ức chế có hoạt tính bám chặt vào vùng vận hành operator.', correctGroup: 'off' },
    { id: 'cl2', text: 'RNA polymerase is physically blocked and cannot transcribe structural genes.', textVi: 'RNA polymerase bị chặn lại không thể trượt qua phiên mã các gene cấu trúc.', correctGroup: 'off' },
    { id: 'cl3', text: 'Allolactose binds to the repressor, changing its shape.', textVi: 'Chất cảm ứng allolactose liên kết với protein ức chế làm biến đổi cấu hình.', correctGroup: 'on' },
    { id: 'cl4', text: 'RNA polymerase transcribes lacZ, lacY, lacA into a polycistronic mRNA.', textVi: 'RNA polymerase phiên mã lacZ, lacY, lacA thành một phân tử mRNA đa cistron chung.', correctGroup: 'on' },
    { id: 'cl5', text: 'Cellular synthesis of β-galactosidase and permease occurs at high levels.', textVi: 'Tế bào tổng hợp các enzyme β-galactosidase và permease ở mức cao.', correctGroup: 'on' },
    { id: 'cl6', text: 'Operon maintains zero/basal expression, conserving ATP and amino acids.', textVi: 'Operon duy trì trạng thái đóng giúp tế bào tiết kiệm năng lượng và acid amin.', correctGroup: 'off' }
  ];

  var SEQUENCE_STEPS = [
    { id: 'step1', num: 1, title: 'Lactose Enters Bacterial Cell', titleVi: 'Lactose đi vào tế bào vi khuẩn', desc: 'Lactose from medium enters cytoplasm through basal permease and converts into allolactose.' },
    { id: 'step2', num: 2, title: 'Inducer Binds Repressor Protein', titleVi: 'Chất cảm ứng gắn vào protein ức chế', desc: 'Allolactose binds allosterically to active repressor, inducing a conformational change.' },
    { id: 'step3', num: 3, title: 'Repressor Detaches from Operator', titleVi: 'Protein ức chế tách khỏi Operator', desc: 'Altered repressor loses affinity for operator DNA sequence and floats away.' },
    { id: 'step4', num: 4, title: 'RNA Polymerase Transcribes Polycistronic mRNA', titleVi: 'RNA Polymerase phiên mã mARN chung', desc: 'With operator clear, RNA Pol glides through lacZ, lacY, lacA to synthesize mRNA.' },
    { id: 'step5', num: 5, title: 'Translation of Lactose Enzymes & Digestion', titleVi: 'Dịch mã tạo enzyme & Phân giải lactose', desc: 'Ribosomes translate mRNA into β-galactosidase, permease, and transacetylase.' }
  ];

  var SPOT_STATEMENTS = [
    { id: 'sp1', text: 'The regulatory gene lacI is the first structural gene located inside the lac operon.', textVi: 'Gene điều hòa lacI là gene cấu trúc đầu tiên nằm bên trong operon lac.', ans: false, reason: 'False: Constitutional rule — lacI lies upstream OUTSIDE the operon and possesses its own independent promoter.' },
    { id: 'sp2', text: 'Gene regulation allows E. coli to conserve energy by synthesizing enzymes only when lactose is present.', textVi: 'Điều hòa biểu hiện gene giúp E. coli tiết kiệm năng lượng bằng cách chỉ tổng hợp enzyme khi có lactose.', ans: true, reason: 'True: Producing enzymes without substrate is wasteful; regulation optimizes cellular resource allocation.' },
    { id: 'sp3', text: 'The inducer molecule binds directly to the operator DNA to stimulate transcription.', textVi: 'Phân tử chất cảm ứng liên kết trực tiếp vào DNA vùng vận hành để kích thích phiên mã.', ans: false, reason: 'False: Inducer binds allosterically to the REPRESSOR protein, NOT to the operator DNA.' },
    { id: 'sp4', text: 'The three structural genes lacZ, lacY, and lacA are transcribed together onto a single polycistronic mRNA.', textVi: 'Ba gene cấu trúc lacZ, lacY và lacA cùng được phiên mã thành một phân tử mARN đa cistron chung.', ans: true, reason: 'True: In prokaryotes, genes of an operon are transcribed as a single continuous polycistronic mRNA transcript.' }
  ];

  function getMode() {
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
    if (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
      return window.BioBridgeTopicStateAdapter.load(TOPIC_ID) || {};
    }
    if (window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') {
      return window.BioBridgeState.getState(TOPIC_ID) || {};
    }
    return {};
  }

  function saveTopicState(st) {
    if (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
      window.BioBridgeTopicStateAdapter.save(TOPIC_ID, st);
    } else if (window.BioBridgeState && typeof window.BioBridgeState.saveState === 'function') {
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
    if (st.completedStages.indexOf('practiceGames') === -1) {
      st.completedStages.push('practiceGames');
    }
    st.progress = Math.max(st.progress || 0, 85);
    saveTopicState(st);
  }

  // ==========================================================================
  // ACTIVITY 1: OPERON COMPONENTS MATCHING (SHUFFLED ROLES)
  // ==========================================================================
  function renderOperonPartsActivity(state) {
    var mode = getMode();
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var matchedCount = Object.keys(sessionState.components.matches).length;
    var isAllMatched = matchedCount === COMPONENT_ITEMS.length;

    // Guaranteed asymmetric shuffle so Row 1 does NOT match Row 1
    var SHUFFLED_ROLE_ITEMS = [ROLE_ITEMS[2], ROLE_ITEMS[0], ROLE_ITEMS[5], ROLE_ITEMS[1], ROLE_ITEMS[4], ROLE_ITEMS[3]];

    return `
      <div class="practice-activity-workspace card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#E0F2FE; color:#0369A1; border:1px solid #BAE6FD; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 1 · CORE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Matched: <strong>${matchedCount}/${COMPONENT_ITEMS.length}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Match Operon Components with Their Functions</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Ghép các thành phần của operon lac và gene điều hòa với vai trò chính xác.</div>` : ''}

        <!-- Matching Grid -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:24px;">
          <!-- Left: Components -->
          <div>
            <h4 style="font-size:13px; font-weight:800; color:#0F8B8D; text-transform:uppercase; margin-bottom:10px;">1. Select Component</h4>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${COMPONENT_ITEMS.map(function(item) {
                var isMatched = !!sessionState.components.matches[item.id];
                var isSelected = sessionState.components.selectedComp === item.id;
                var border = isSelected ? '2px solid #0F8B8D' : (isMatched ? '1px solid #86EFAC' : '1px solid #E2E8F0');
                var bg = isSelected ? '#E6FFFA' : (isMatched ? '#F0FDF4' : '#FFFFFF');
                return `
                  <button type="button" class="btn-comp-item" data-comp-id="${item.id}" ${isMatched ? 'data-matched="true"' : ''} style="text-align:left; padding:12px 14px; border-radius:10px; border:${border}; background:${bg}; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                      <div style="font-size:13px; font-weight:700; color:#1E293B;">${item.icon} ${item.name}</div>
                      ${showVi ? `<div style="font-size:11px; color:#64748B;">${item.nameVi}</div>` : ''}
                    </div>
                    ${isMatched ? '<span style="color:#16A34A; font-weight:800; font-size:14px;">✓</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Right: Shuffled Roles -->
          <div>
            <h4 style="font-size:13px; font-weight:800; color:#0F8B8D; text-transform:uppercase; margin-bottom:10px;">2. Select Matching Role</h4>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${SHUFFLED_ROLE_ITEMS.map(function(item) {
                var isAlreadyMatched = Object.values(sessionState.components.matches).indexOf(item.id) !== -1;
                var isSelected = sessionState.components.selectedRole === item.id;
                var border = isSelected ? '2px solid #0F8B8D' : (isAlreadyMatched ? '1px solid #86EFAC' : '1px solid #E2E8F0');
                var bg = isSelected ? '#E6FFFA' : (isAlreadyMatched ? '#F0FDF4' : '#FFFFFF');
                return `
                  <button type="button" class="btn-role-item" data-role-id="${item.id}" ${isAlreadyMatched ? 'data-matched="true"' : ''} style="text-align:left; padding:12px 14px; border-radius:10px; border:${border}; background:${bg}; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
                    <div>
                      <div style="font-size:12px; font-weight:600; color:#1E293B; line-height:1.4;">${item.text}</div>
                      ${showVi ? `<div style="font-size:11px; color:#64748B; margin-top:2px;">${item.textVi}</div>` : ''}
                    </div>
                    ${isAlreadyMatched ? '<span style="color:#16A34A; font-weight:800; font-size:14px;">✓</span>' : ''}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        </div>

        <!-- Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div id="matching-feedback" style="font-size:13px; font-weight:700; color:#0F8B8D;">
            ${isAllMatched ? '<span style="color:#16A34A;">✓ All operon components matched successfully!</span>' : 'Click a component on the left, then click its corresponding function on the right.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-reset-components" class="btn btn-outline" style="font-size:12px; font-weight:700; padding:8px 16px;">RESET</button>
            ${isAllMatched ? `
              <button type="button" class="btn btn-primary" id="btn-next-practice-activity" data-next="offVsOn" style="font-weight:800; padding:8px 20px; background:#0F8B8D; color:#FFF;">NEXT: OFF VS ON STATES →</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 2: OFF VS ON CELLULAR CLASSIFICATION
  // ==========================================================================
  function renderOffVsOnActivity(state) {
    var mode = getMode();
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var isChecked = sessionState.classification.checked;
    var correctCount = 0;

    CLASSIFY_ITEMS.forEach(function(item) {
      if (sessionState.classification.answers[item.id] === item.correctGroup) {
        correctCount++;
      }
    });
    var isAllCorrect = isChecked && correctCount === CLASSIFY_ITEMS.length;

    return `
      <div class="practice-activity-workspace card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#E0F2FE; color:#0369A1; border:1px solid #BAE6FD; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 2 · CORE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Score: <strong>${isChecked ? correctCount + '/' + CLASSIFY_ITEMS.length : 'Unchecked'}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Classify Events: Lactose Absent (OFF) vs Lactose Present (ON)</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Phân loại từng sự kiện phân tử vào đúng trạng thái của operon lac.</div>` : ''}

        <div style="display:flex; flex-direction:column; gap:12px; margin-bottom:24px;">
          ${CLASSIFY_ITEMS.map(function(item) {
            var userChoice = sessionState.classification.answers[item.id];
            var isItemCorrect = isChecked && userChoice === item.correctGroup;
            var isItemWrong = isChecked && userChoice && !isItemCorrect;
            var border = isItemCorrect ? '1px solid #86EFAC' : (isItemWrong ? '1px solid #FCA5A5' : '1px solid #E2E8F0');
            var bg = isItemCorrect ? '#F0FDF4' : (isItemWrong ? '#FEF2F2' : '#F8FAFC');

            return `
              <div style="background:${bg}; border:${border}; border-radius:10px; padding:14px 18px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
                <div style="max-width:560px;">
                  <div style="font-size:13px; font-weight:700; color:#1E293B;">${item.text}</div>
                  ${showVi ? `<div style="font-size:11.5px; color:#64748B; margin-top:2px;">${item.textVi}</div>` : ''}
                </div>

                <div style="display:flex; gap:8px;">
                  <button type="button" class="btn-classify-choice ${userChoice === 'off' ? 'btn-active' : ''}" data-item-id="${item.id}" data-group="off" style="padding:6px 14px; border-radius:6px; font-size:11.5px; font-weight:800; border:1px solid ${userChoice === 'off' ? '#DC2626' : '#CBD5E1'}; background:${userChoice === 'off' ? '#DC2626' : '#FFFFFF'}; color:${userChoice === 'off' ? '#FFFFFF' : '#475569'}; cursor:pointer;">
                    🛑 NO LACTOSE (OFF)
                  </button>
                  <button type="button" class="btn-classify-choice ${userChoice === 'on' ? 'btn-active' : ''}" data-item-id="${item.id}" data-group="on" style="padding:6px 14px; border-radius:6px; font-size:11.5px; font-weight:800; border:1px solid ${userChoice === 'on' ? '#16A34A' : '#CBD5E1'}; background:${userChoice === 'on' ? '#16A34A' : '#FFFFFF'}; color:${userChoice === 'on' ? '#FFFFFF' : '#475569'}; cursor:pointer;">
                    🟢 LACTOSE PRESENT (ON)
                  </button>
                  ${isChecked ? (isItemCorrect ? '<span style="color:#16A34A; font-weight:800; font-size:14px;">✓</span>' : '<span style="color:#DC2626; font-weight:800; font-size:14px;">✗</span>') : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div style="font-size:13px; font-weight:700;">
            ${isAllCorrect ? '<span style="color:#16A34A;">✓ All cellular events classified with 100% accuracy!</span>' : 'Classify all events, then click Check Answers.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-check-classify" class="btn btn-primary" style="font-weight:800; padding:8px 20px; background:#0F8B8D; color:#FFF;">CHECK ANSWERS</button>
            ${isAllCorrect ? `
              <button type="button" class="btn btn-primary" id="btn-next-practice-activity" data-next="causeEffectChain" style="font-weight:800; padding:8px 20px; background:#16A34A; color:#FFF;">NEXT: SEQUENCING →</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 3: SEQUENCING CAUSE-AND-EFFECT CHAIN
  // ==========================================================================
  function renderSequencingActivity(state) {
    var mode = getMode();
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var isChecked = sessionState.sequencing.checked;
    var currentSteps = sessionState.sequencing.order.map(function(stepId) {
      return SEQUENCE_STEPS.find(function(s) { return s.id === stepId; });
    });

    var correctCount = 0;
    currentSteps.forEach(function(s, idx) {
      if (s.num === idx + 1) correctCount++;
    });
    var isAllCorrect = isChecked && correctCount === SEQUENCE_STEPS.length;

    return `
      <div class="practice-activity-workspace card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#E0F2FE; color:#0369A1; border:1px solid #BAE6FD; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 3 · CORE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Correct Positions: <strong>${isChecked ? correctCount + '/' + SEQUENCE_STEPS.length : 'Unchecked'}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Order the Molecular Events of Operon Induction</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Sắp xếp 5 bước theo thứ tự nhân quả khi lactose xuất hiện trong môi trường vi khuẩn.</div>` : ''}

        <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:24px;">
          ${currentSteps.map(function(s, idx) {
            var isStepCorrect = isChecked && s.num === idx + 1;
            var isStepWrong = isChecked && !isStepCorrect;
            var border = isStepCorrect ? '1px solid #86EFAC' : (isStepWrong ? '1px solid #FCA5A5' : '1px solid #E2E8F0');
            var bg = isStepCorrect ? '#F0FDF4' : (isStepWrong ? '#FEF2F2' : '#FFFFFF');

            return `
              <div style="background:${bg}; border:${border}; border-radius:10px; padding:14px 16px; display:flex; justify-content:space-between; align-items:center; gap:12px;">
                <div style="display:flex; align-items:center; gap:12px;">
                  <span style="width:26px; height:26px; border-radius:50%; background:#0F8B8D; color:#FFFFFF; font-size:12px; font-weight:900; display:inline-flex; align-items:center; justify-content:center;">${idx + 1}</span>
                  <div>
                    <div style="font-size:13px; font-weight:700; color:#1E293B;">${s.title}</div>
                    ${showVi ? `<div style="font-size:11.5px; color:#64748B;">${s.titleVi}</div>` : ''}
                    <div style="font-size:11.5px; color:#475569; margin-top:2px;">${s.desc}</div>
                  </div>
                </div>

                <div style="display:flex; gap:6px;">
                  <button type="button" class="btn-seq-move" data-idx="${idx}" data-dir="up" ${idx === 0 ? 'disabled' : ''} style="padding:6px 10px; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; cursor:${idx === 0 ? 'not-allowed' : 'pointer'}; opacity:${idx === 0 ? 0.4 : 1};">▲</button>
                  <button type="button" class="btn-seq-move" data-idx="${idx}" data-dir="down" ${idx === SEQUENCE_STEPS.length - 1 ? 'disabled' : ''} style="padding:6px 10px; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; cursor:${idx === SEQUENCE_STEPS.length - 1 ? 'not-allowed' : 'pointer'}; opacity:${idx === SEQUENCE_STEPS.length - 1 ? 0.4 : 1};">▼</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div style="font-size:13px; font-weight:700;">
            ${isAllCorrect ? '<span style="color:#16A34A;">✓ Causal molecular chain ordered with complete biological accuracy!</span>' : 'Use UP/DOWN buttons to order the steps, then click Check Order.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-check-sequencing" class="btn btn-primary" style="font-weight:800; padding:8px 20px; background:#0F8B8D; color:#FFF;">CHECK ORDER</button>
            ${isAllCorrect ? `
              <button type="button" class="btn btn-primary" id="btn-next-practice-activity" data-next="spotRegulationError" style="font-weight:800; padding:8px 20px; background:#16A34A; color:#FFF;">NEXT: SPOT THE ERROR →</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ACTIVITY 4: SPOT THE ERROR / MISCONCEPTION VERIFICATION
  // ==========================================================================
  function renderSpotErrorActivity(state) {
    var mode = getMode();
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var isChecked = sessionState.spotError.checked;
    var correctCount = 0;

    SPOT_STATEMENTS.forEach(function(st) {
      if (sessionState.spotError.answers[st.id] === st.ans) correctCount++;
    });
    var isAllCorrect = isChecked && correctCount === SPOT_STATEMENTS.length;

    return `
      <div class="practice-activity-workspace card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#FFF7ED; color:#C2410C; border:1px solid #FED7AA; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 4 · CHALLENGE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Evaluated: <strong>${isChecked ? correctCount + '/' + SPOT_STATEMENTS.length : 'Unchecked'}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Spot the Error: Regulation Misconception Analysis</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Đánh giá tính Đúng (TRUE) hoặc Sai (FALSE) của từng nhận định về cơ chế operon lac.</div>` : ''}

        <div style="display:flex; flex-direction:column; gap:14px; margin-bottom:24px;">
          ${SPOT_STATEMENTS.map(function(st) {
            var userAns = sessionState.spotError.answers[st.id];
            var isItemCorrect = isChecked && userAns === st.ans;
            var isItemWrong = isChecked && userAns !== undefined && userAns !== st.ans;
            var border = isItemCorrect ? '1px solid #86EFAC' : (isItemWrong ? '1px solid #FCA5A5' : '1px solid #E2E8F0');
            var bg = isItemCorrect ? '#F0FDF4' : (isItemWrong ? '#FEF2F2' : '#F8FAFC');

            return `
              <div style="background:${bg}; border:${border}; border-radius:12px; padding:16px;">
                <div style="font-size:14px; font-weight:700; color:#1E293B; margin-bottom:4px;">${st.text}</div>
                ${showVi ? `<div style="font-size:12px; color:#64748B; margin-bottom:10px;">${st.textVi}</div>` : ''}

                <div style="display:flex; gap:10px; align-items:center;">
                  <button type="button" class="btn-spot-toggle" data-stmt-id="${st.id}" data-val="true" style="padding:6px 18px; border-radius:8px; border:1px solid ${userAns === true ? '#0F8B8D' : '#CBD5E1'}; background:${userAns === true ? '#0F8B8D' : '#FFFFFF'}; color:${userAns === true ? '#FFFFFF' : '#334155'}; font-weight:700; font-size:12px; cursor:pointer;">
                    TRUE${showVi ? ' (Đúng)' : ''}
                  </button>
                  <button type="button" class="btn-spot-toggle" data-stmt-id="${st.id}" data-val="false" style="padding:6px 18px; border-radius:8px; border:1px solid ${userAns === false ? '#0F8B8D' : '#CBD5E1'}; background:${userAns === false ? '#0F8B8D' : '#FFFFFF'}; color:${userAns === false ? '#FFFFFF' : '#334155'}; font-weight:700; font-size:12px; cursor:pointer;">
                    FALSE${showVi ? ' (Sai)' : ''}
                  </button>
                  ${isChecked ? (isItemCorrect ? '<span style="color:#16A34A; font-weight:800; font-size:13px; margin-left:10px;">✓ Correct</span>' : '<span style="color:#DC2626; font-weight:800; font-size:13px; margin-left:10px;">✗ Incorrect</span>') : ''}
                </div>

                ${isChecked ? `
                  <div style="margin-top:10px; font-size:12px; font-weight:600; color:${isItemCorrect ? '#166534' : '#991B1B'}; background:#FFFFFF; padding:8px 12px; border-radius:6px; border:1px solid #E2E8F0;">
                    ${st.reason}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div style="font-size:13px; font-weight:700;">
            ${isAllCorrect ? '<span style="color:#16A34A;">✓ Outstanding scientific evaluation! All misconceptions clarified.</span>' : 'Evaluate all statements, then click Check Statements.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-check-spot-error" class="btn btn-primary" style="font-weight:800; padding:8px 20px; background:#0F8B8D; color:#FFF;">CHECK STATEMENTS</button>
            ${isAllCorrect ? `
              <button type="button" class="btn btn-success" id="btn-practice-finish-to-explain" style="font-weight:800; padding:8px 22px; background:#16A34A; border-color:#16A34A; color:#FFF;">
                CONTINUE TO EXPLAIN →
              </button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // Master Dispatcher
  function renderActiveActivity(activityId, state) {
    sessionState.activeActivity = activityId;
    if (activityId === 'operonParts') {
      return renderOperonPartsActivity(state);
    } else if (activityId === 'offVsOn') {
      return renderOffVsOnActivity(state);
    } else if (activityId === 'causeEffectChain') {
      return renderSequencingActivity(state);
    } else if (activityId === 'spotRegulationError' || activityId === 'whereIsLacI') {
      return renderSpotErrorActivity(state);
    }
    return renderOperonPartsActivity(state);
  }

  // ==========================================================================
  // ATTACH PRACTICE EVENTS
  // ==========================================================================
  function attachPracticeEvents() {
    // 1. Back to Hub
    var btnBack = document.querySelector('.btn-back-hub-inline');
    if (btnBack) {
      btnBack.addEventListener('click', function() {
        if (window.BioBridgeViews && typeof window.BioBridgeViews.renderPracticeHubInline === 'function') {
          window.BioBridgeViews.renderPracticeHubInline(TOPIC_ID);
        } else if (window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') {
          window.BioBridgeRouter.navigate('#/gene-regulation/practice');
        }
      });
    }

    // 2. Component Matching
    var compBtns = document.querySelectorAll('.btn-comp-item');
    compBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var compId = e.currentTarget.getAttribute('data-comp-id');
        if (sessionState.components.matches[compId]) return;
        sessionState.components.selectedComp = compId;
        checkAndPairComponents();
        rerenderPractice();
      });
    });

    var roleBtns = document.querySelectorAll('.btn-role-item');
    roleBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var roleId = e.currentTarget.getAttribute('data-role-id');
        var matched = Object.values(sessionState.components.matches);
        if (matched.indexOf(roleId) !== -1) return;
        sessionState.components.selectedRole = roleId;
        checkAndPairComponents();
        rerenderPractice();
      });
    });

    var btnResetComp = document.getElementById('btn-reset-components');
    if (btnResetComp) {
      btnResetComp.addEventListener('click', function() {
        sessionState.components.matches = {};
        sessionState.components.selectedComp = null;
        sessionState.components.selectedRole = null;
        rerenderPractice();
      });
    }

    // 3. Classification
    var classBtns = document.querySelectorAll('.btn-classify-choice');
    classBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var itId = e.currentTarget.getAttribute('data-item-id');
        var grp = e.currentTarget.getAttribute('data-group');
        sessionState.classification.answers[itId] = grp;
        rerenderPractice();
      });
    });

    var btnCheckClass = document.getElementById('btn-check-classify');
    if (btnCheckClass) {
      btnCheckClass.addEventListener('click', function() {
        sessionState.classification.checked = true;
        var correct = 0;
        CLASSIFY_ITEMS.forEach(function(item) {
          if (sessionState.classification.answers[item.id] === item.correctGroup) correct++;
        });
        if (correct === CLASSIFY_ITEMS.length) {
          markActivityComplete('offVsOn');
        }
        rerenderPractice();
      });
    }

    // 4. Sequencing
    var seqBtns = document.querySelectorAll('.btn-seq-move');
    seqBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var idx = parseInt(e.currentTarget.getAttribute('data-idx'), 10);
        var dir = e.currentTarget.getAttribute('data-dir');
        var arr = sessionState.sequencing.order;
        if (dir === 'up' && idx > 0) {
          var tmp = arr[idx];
          arr[idx] = arr[idx - 1];
          arr[idx - 1] = tmp;
        } else if (dir === 'down' && idx < arr.length - 1) {
          var tmp2 = arr[idx];
          arr[idx] = arr[idx + 1];
          arr[idx + 1] = tmp2;
        }
        rerenderPractice();
      });
    });

    var btnCheckSeq = document.getElementById('btn-check-sequencing');
    if (btnCheckSeq) {
      btnCheckSeq.addEventListener('click', function() {
        sessionState.sequencing.checked = true;
        var correct = 0;
        sessionState.sequencing.order.forEach(function(stepId, idx) {
          var s = SEQUENCE_STEPS.find(function(x) { return x.id === stepId; });
          if (s && s.num === idx + 1) correct++;
        });
        if (correct === SEQUENCE_STEPS.length) {
          markActivityComplete('causeEffectChain');
        }
        rerenderPractice();
      });
    }

    // 5. Spot Error
    var spotBtns = document.querySelectorAll('.btn-spot-toggle');
    spotBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var stmtId = e.currentTarget.getAttribute('data-stmt-id');
        var val = e.currentTarget.getAttribute('data-val') === 'true';
        sessionState.spotError.answers[stmtId] = val;
        rerenderPractice();
      });
    });

    var btnCheckSpot = document.getElementById('btn-check-spot-error');
    if (btnCheckSpot) {
      btnCheckSpot.addEventListener('click', function() {
        sessionState.spotError.checked = true;
        var correct = 0;
        SPOT_STATEMENTS.forEach(function(st) {
          if (sessionState.spotError.answers[st.id] === st.ans) correct++;
        });
        if (correct === SPOT_STATEMENTS.length) {
          markActivityComplete('spotRegulationError');
        }
        rerenderPractice();
      });
    }

    // Next practice activity buttons
    var btnNextAct = document.getElementById('btn-next-practice-activity');
    if (btnNextAct) {
      btnNextAct.addEventListener('click', function(e) {
        var nextAct = e.currentTarget.getAttribute('data-next');
        if (window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
          window.BioBridgeViews.openPracticeActivity(nextAct, TOPIC_ID);
        }
      });
    }

    var btnFinishExplain = document.getElementById('btn-practice-finish-to-explain');
    if (btnFinishExplain) {
      btnFinishExplain.addEventListener('click', function() {
        var st = getTopicState();
        if (!st.completedStages) st.completedStages = [];
        if (st.completedStages.indexOf('practiceGames') === -1) st.completedStages.push('practiceGames');
        st.progress = Math.max(st.progress || 0, 85);
        saveTopicState(st);
        if (window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') {
          window.BioBridgeRouter.navigate('#/gene-regulation/explain');
        } else {
          window.location.hash = '#/gene-regulation/explain';
        }
      });
    }
  }

  function checkAndPairComponents() {
    var c = sessionState.components;
    if (c.selectedComp && c.selectedRole) {
      var role = ROLE_ITEMS.find(function(r) { return r.id === c.selectedRole; });
      if (role && role.compId === c.selectedComp) {
        c.matches[c.selectedComp] = c.selectedRole;
        if (Object.keys(c.matches).length === COMPONENT_ITEMS.length) {
          markActivityComplete('operonParts');
        }
      } else {
        var fb = document.getElementById('matching-feedback');
        if (fb) {
          fb.innerHTML = '<span style="color:#DC2626;">✗ Not quite right. Review the component definition and try again.</span>';
        }
      }
      c.selectedComp = null;
      c.selectedRole = null;
    }
  }

  function rerenderPractice() {
    if (window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
      window.BioBridgeViews.openPracticeActivity(sessionState.activeActivity, TOPIC_ID);
    }
  }

  // ==========================================================================
  // MODULE EXPORT
  // ==========================================================================
  var GeneRegulationPractice = {
    renderActiveActivity: renderActiveActivity,
    attachPracticeEvents: attachPracticeEvents,
    markActivityComplete: markActivityComplete
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneRegulationPractice = GeneRegulationPractice;
    window.BIOBRIDGE_TOPIC_GENE_REGULATION_PRACTICE = GeneRegulationPractice;
  }
})();
