// ==========================================================================
// BIOBRIDGE — TOPIC 5: TRANSLATION (DỊCH MÃ)
// PRACTICE & GAMES: Interactive Practice Activities
// Activities:
// 1. translationComponents: Component & Role Matching
// 2. codonAnticodonMatch: Codon–Anticodon & Amino Acid Pairing
// 3. orderTranslationStages: Step-by-Step Translation Sequencing
// 4. spotTranslationError: Misconception Analysis & Verification
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'translation';

  // In-memory UI state for active sessions
  var sessionState = {
    activeActivity: null,
    // Activity 1: Components matching
    components: {
      selectedComp: null,
      selectedRole: null,
      matches: {}, // compId -> roleId
      checked: false
    },
    // Activity 2: Codon-anticodon pairing
    pairing: {
      answers: {}, // codonId -> { anticodon, aminoAcid }
      checked: false
    },
    // Activity 3: Sequencing
    sequencing: {
      order: ['step3', 'step1', 'step5', 'step2', 'step6', 'step4'], // shuffled initial
      checked: false
    },
    // Activity 4: Spot the error
    spotError: {
      answers: {}, // statementId -> true/false
      checked: false
    }
  };

  var COMPONENT_ITEMS = [
    { id: 'c1', name: 'Ribosome Small Subunit', nameVi: 'Tiểu phần nhỏ Ribosome', icon: '🔵' },
    { id: 'c2', name: 'Ribosome Large Subunit', nameVi: 'Tiểu phần lớn Ribosome', icon: '🟣' },
    { id: 'c3', name: 'Aminoacyl-tRNA', nameVi: 'Phức hợp tRNA–amino acid', icon: '🧬' },
    { id: 'c4', name: 'mRNA Transcript', nameVi: 'Phân tử mARN khuôn', icon: '📜' },
    { id: 'c5', name: 'Release Factor (RF)', nameVi: 'Yếu tố giải phóng', icon: '🛑' }
  ];

  var ROLE_ITEMS = [
    { id: 'r1', compId: 'c1', text: 'Binds 5′ region of mRNA and locates the AUG start codon', textVi: 'Gắn vào đầu 5′ mRNA và định vị chính xác codon mở đầu AUG' },
    { id: 'r2', compId: 'c2', text: 'Houses A-P-E sites and peptidyl transferase center to catalyze peptide bonds', textVi: 'Chứa các vị trí A, P, E và trung tâm peptidyl transferase tạo liên kết peptide' },
    { id: 'r3', compId: 'c3', text: 'Delivers specific amino acid using complementary 3′→5′ anticodon', textVi: 'Vận chuyển đúng amino acid tương ứng với anticodon 3′→5′ bổ sung' },
    { id: 'r4', compId: 'c4', text: 'Carries triplet codons specifying the exact order of amino acids', textVi: 'Mang dãy các bộ ba mã di truyền quy định trình tự chuỗi amino acid' },
    { id: 'r5', compId: 'c5', text: 'Recognizes stop codon at A site and hydrolyzes the completed polypeptide', textVi: 'Nhận biết codon kết thúc ở vị trí A và giải phóng chuỗi polypeptide hoàn chỉnh' }
  ];

  var CODON_ITEMS = [
    { id: 'cd1', codon: '5′–AUG–3′', role: 'Start Codon', roleVi: 'Codon mở đầu', correctAnti: '3′–UAC–5′', correctAa: 'Methionine (Met)', antiOptions: ['3′–AUG–5′', '3′–UAC–5′', '3′–CAU–5′'], aaOptions: ['Valine (Val)', 'Methionine (Met)', 'No amino acid'] },
    { id: 'cd2', codon: '5′–UUU–3′', role: 'Sense Codon', roleVi: 'Codon mã hóa', correctAnti: '3′–AAA–5′', correctAa: 'Phenylalanine (Phe)', antiOptions: ['3′–UUU–5′', '3′–TTT–5′', '3′–AAA–5′'], aaOptions: ['Proline (Pro)', 'Phenylalanine (Phe)', 'Methionine (Met)'] },
    { id: 'cd3', codon: '5′–GGU–3′', role: 'Sense Codon', roleVi: 'Codon mã hóa', correctAnti: '3′–CCA–5′', correctAa: 'Glycine (Gly)', antiOptions: ['3′–CCA–5′', '3′–CCU–5′', '3′–GGU–5′'], aaOptions: ['Alanine (Ala)', 'Leucine (Leu)', 'Glycine (Gly)'] },
    { id: 'cd4', codon: '5′–UAA–3′', role: 'Stop Codon', roleVi: 'Codon kết thúc', correctAnti: 'Release Factor (RF)', correctAa: 'None (Terminates synthesis)', antiOptions: ['3′–AUU–5′', 'Release Factor (RF)', '3′–UAA–5′'], aaOptions: ['Tyrosine (Tyr)', 'None (Terminates synthesis)', 'Stop-tRNA'] }
  ];

  var SEQUENCE_STEPS = [
    { id: 'step1', num: 1, title: 'Small Subunit Binds 5′ mRNA', titleVi: 'Tiểu phần nhỏ bám đầu 5′ mRNA', desc: 'The small subunit attaches near 5′ cap and slides to position the start codon AUG.' },
    { id: 'step2', num: 2, title: 'Initiator tRNA Pairs with AUG', titleVi: 'tRNA mở đầu khớp bổ sung với AUG', desc: 'Initiator tRNA carrying Met (anticodon 3′–UAC–5′) pairs with 5′–AUG–3′ in the P site.' },
    { id: 'step3', num: 3, title: 'Large Subunit Assembles 80S/70S Complex', titleVi: 'Tiểu phần lớn lắp ráp hoàn chỉnh', desc: 'Large subunit docks onto small subunit; initiator tRNA resides squarely in the P site.' },
    { id: 'step4', num: 4, title: 'Aminoacyl-tRNA Enters A Site & Peptide Bond Catalyzed', titleVi: 'tRNA thứ hai vào vị trí A & nối peptide', desc: 'Next aminoacyl-tRNA enters A site; peptidyl transferase links Met to amino acid 2.' },
    { id: 'step5', num: 5, title: 'Translocation 5′ → 3′ along mRNA', titleVi: 'Chuyển vị ribosome 5′ → 3′', desc: 'Ribosome moves forward 1 codon: uncharged tRNA shifts to E site to exit; peptidyl-tRNA to P site.' },
    { id: 'step6', num: 6, title: 'Release Factor Binds Stop Codon (Termination)', titleVi: 'Yếu tố giải phóng nhận codon kết thúc', desc: 'Stop codon (UAA/UAG/UGA) in A site recruits Release Factor, hydrolyzing completed polypeptide.' }
  ];

  var SPOT_STATEMENTS = [
    { id: 'sp1', text: 'The stop codons UAA, UAG, and UGA encode special terminal amino acids that cap the protein.', textVi: 'Các codon kết thúc UAA, UAG, UGA mã hóa cho các amino acid đặc biệt để khóa đầu chuỗi.', ans: false, reason: 'False: Stop codons do NOT encode any amino acid. They bind Release Factors to terminate translation.' },
    { id: 'sp2', text: 'During elongation, the ribosome moves along mRNA strictly in the 5′ → 3′ direction, one codon at a time.', textVi: 'Trong quá trình kéo dài, ribosome dịch chuyển dọc theo mRNA nghiêm ngặt theo chiều 5′ → 3′, mỗi lần đúng 1 codon.', ans: true, reason: 'True: Translocation strictly advances 5′ → 3′ triplet by triplet.' },
    { id: 'sp3', text: 'Peptidyl transferase is an RNA-based catalytic center inside the large ribosomal subunit.', textVi: 'Peptidyl transferase là trung tâm xúc tác gốc RNA nằm ở tiểu phần lớn của ribosome.', ans: true, reason: 'True: The 23S/28S rRNA catalyzes peptide bond formation between adjacent amino acids.' },
    { id: 'sp4', text: 'In eukaryotic cells, polyribosomes (polysomes) cannot exist because only one ribosome can read an mRNA molecule at a time.', textVi: 'Ở tế bào nhân thực không thể tạo cụm polyribosome vì mỗi mRNA chỉ được 1 ribosome dịch mã tại một thời điểm.', ans: false, reason: 'False: Multiple ribosomes can translate the same mRNA simultaneously in polysome arrays, greatly increasing protein production efficiency.' }
  ];

  function getMode() {
    return (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : 'scaffold';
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

  // --------------------------------------------------------------------------
  // WORKSPACE RENDERERS FOR EACH PRACTICE ACTIVITY
  // --------------------------------------------------------------------------

  // Activity 1: Component Matching
  function renderTranslationComponentsActivity(state) {
    var mode = getMode();
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var matchedCount = Object.keys(sessionState.components.matches).length;
    var isAllMatched = matchedCount === COMPONENT_ITEMS.length;

    // Fixed non-trivial shuffle so left item index does not align with right item index
    var SHUFFLED_ROLE_ITEMS = [ROLE_ITEMS[2], ROLE_ITEMS[0], ROLE_ITEMS[4], ROLE_ITEMS[1], ROLE_ITEMS[3]];

    return `
      <div class="practice-activity-workspace card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <!-- Top Navigation & Progress -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#EEF3FF; color:#2F5BD3; border:1px solid #9BB2FF; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 1 · CORE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Matched: <strong>${matchedCount}/${COMPONENT_ITEMS.length}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Match Translation Components with Their Roles</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Ghép các thành phần dịch mã với vai trò sinh học chính xác tương ứng.</div>` : ''}

        <!-- Interactive Matching Grid -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin-bottom:24px;">
          <!-- Left: Components -->
          <div>
            <h4 style="font-size:13px; font-weight:800; color:#2F5BD3; text-transform:uppercase; margin-bottom:10px;">1. Select Component</h4>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${COMPONENT_ITEMS.map(function(item) {
                var isMatched = !!sessionState.components.matches[item.id];
                var isSelected = sessionState.components.selectedComp === item.id;
                var btnBorder = isSelected ? '2px solid #2F5BD3' : (isMatched ? '1px solid #86EFAC' : '1px solid #E2E8F0');
                var btnBg = isSelected ? '#EEF3FF' : (isMatched ? '#F0FDF4' : '#FFFFFF');
                return `
                  <button type="button" class="btn-comp-item" data-comp-id="${item.id}" ${isMatched ? 'data-matched="true"' : ''} style="text-align:left; padding:12px 14px; border-radius:10px; border:${btnBorder}; background:${btnBg}; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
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

          <!-- Right: Roles (Shuffled order to prevent parallel alignment) -->
          <div>
            <h4 style="font-size:13px; font-weight:800; color:#2F5BD3; text-transform:uppercase; margin-bottom:10px;">2. Select Matching Role</h4>
            <div style="display:flex; flex-direction:column; gap:10px;">
              ${SHUFFLED_ROLE_ITEMS.map(function(item) {
                var isAlreadyMatched = Object.values(sessionState.components.matches).indexOf(item.id) !== -1;
                var isSelected = sessionState.components.selectedRole === item.id;
                var btnBorder = isSelected ? '2px solid #2F5BD3' : (isAlreadyMatched ? '1px solid #86EFAC' : '1px solid #E2E8F0');
                var btnBg = isSelected ? '#EEF3FF' : (isAlreadyMatched ? '#F0FDF4' : '#FFFFFF');
                return `
                  <button type="button" class="btn-role-item" data-role-id="${item.id}" ${isAlreadyMatched ? 'data-matched="true"' : ''} style="text-align:left; padding:12px 14px; border-radius:10px; border:${btnBorder}; background:${btnBg}; cursor:pointer; display:flex; justify-content:space-between; align-items:center;">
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

        <!-- Feedback & Action Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div id="matching-feedback" style="font-size:13px; font-weight:700; color:#2F5BD3;">
            ${isAllMatched ? '<span style="color:#16A34A;">✓ All 5 translation components matched successfully! Great work!</span>' : 'Click a component on the left, then click its corresponding role on the right.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-reset-components" class="btn btn-outline" style="font-size:12px; font-weight:700; padding:8px 16px;">RESET</button>
            ${isAllMatched ? `
              <button type="button" class="btn btn-primary" id="btn-next-practice-activity" data-next="codonAnticodonMatch" style="font-weight:800; padding:8px 20px; background:#2F5BD3; color:#FFF;">NEXT ACTIVITY: CODON MATCH →</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // Activity 2: Codon-Anticodon Pairing
  function renderCodonAnticodonActivity(state) {
    var mode = getMode();
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var isChecked = sessionState.pairing.checked;
    var correctCount = 0;

    CODON_ITEMS.forEach(function(item) {
      var ans = sessionState.pairing.answers[item.id] || {};
      if (ans.anticodon === item.correctAnti && ans.aminoAcid === item.correctAa) {
        correctCount++;
      }
    });
    var isAllCorrect = isChecked && correctCount === CODON_ITEMS.length;

    return `
      <div class="practice-activity-workspace card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#EEF3FF; color:#2F5BD3; border:1px solid #9BB2FF; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 2 · CORE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Score: <strong>${isChecked ? correctCount + '/' + CODON_ITEMS.length : 'Unchecked'}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Codon–Anticodon & Amino Acid Pairing Challenge</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Chọn đúng bộ ba đối mã (anticodon 3′→5′) và amino acid tương ứng cho từng codon mRNA 5′→3′.</div>` : ''}

        <!-- Codons Table / Cards -->
        <div style="display:flex; flex-direction:column; gap:14px; margin-bottom:24px;">
          ${CODON_ITEMS.map(function(item) {
            var ans = sessionState.pairing.answers[item.id] || {};
            var isItemCorrect = isChecked && ans.anticodon === item.correctAnti && ans.aminoAcid === item.correctAa;
            var isItemWrong = isChecked && !isItemCorrect;
            var cardBorder = isItemCorrect ? '1px solid #86EFAC' : (isItemWrong ? '1px solid #FCA5A5' : '1px solid #E2E8F0');
            var cardBg = isItemCorrect ? '#F0FDF4' : (isItemWrong ? '#FEF2F2' : '#F8FAFC');

            return `
              <div style="background:${cardBg}; border:${cardBorder}; border-radius:12px; padding:16px;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                  <div style="display:flex; align-items:center; gap:10px;">
                    <span style="font-family:monospace; font-size:16px; font-weight:900; color:#1E293B; background:#E2E8F0; padding:4px 10px; border-radius:6px;">${item.codon}</span>
                    <span style="font-size:12px; font-weight:700; color:#2F5BD3;">${item.role}</span>
                  </div>
                  ${isChecked ? (isItemCorrect ? '<span style="color:#16A34A; font-weight:800; font-size:13px;">CORRECT ✓</span>' : '<span style="color:#DC2626; font-weight:800; font-size:13px;">INCORRECT ✗</span>') : ''}
                </div>

                <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
                  <!-- Anticodon Select -->
                  <div>
                    <label style="display:block; font-size:11px; font-weight:800; color:#475569; text-transform:uppercase; margin-bottom:4px;">tRNA Anticodon (3′→5′):</label>
                    <select class="form-select select-anticodon" data-codon-id="${item.id}" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid #CBD5E1; font-size:13px;">
                      <option value="">-- Choose Anticodon / Partner --</option>
                      ${item.antiOptions.map(function(opt) {
                        return `<option value="${opt}" ${ans.anticodon === opt ? 'selected' : ''}>${opt}</option>`;
                      }).join('')}
                    </select>
                  </div>

                  <!-- Amino Acid Select -->
                  <div>
                    <label style="display:block; font-size:11px; font-weight:800; color:#475569; text-transform:uppercase; margin-bottom:4px;">Carried Amino Acid / Signal:</label>
                    <select class="form-select select-aminoacid" data-codon-id="${item.id}" style="width:100%; padding:8px 10px; border-radius:8px; border:1px solid #CBD5E1; font-size:13px;">
                      <option value="">-- Choose Amino Acid --</option>
                      ${item.aaOptions.map(function(opt) {
                        return `<option value="${opt}" ${ans.aminoAcid === opt ? 'selected' : ''}>${opt}</option>`;
                      }).join('')}
                    </select>
                  </div>
                </div>

                ${isChecked && !isItemCorrect ? `
                  <div style="margin-top:8px; font-size:12px; color:#DC2626; font-weight:600;">
                    Key: Anticodon is <strong>${item.correctAnti}</strong> carrying <strong>${item.correctAa}</strong>.
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        <!-- Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div style="font-size:13px; font-weight:700;">
            ${isAllCorrect ? '<span style="color:#16A34A;">✓ All codons and anticodons paired accurately according to complementary base-pairing!</span>' : 'Select anticodons and amino acids, then click Check Pairs.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-check-pairing" class="btn btn-primary" style="font-weight:800; padding:8px 20px; background:#2F5BD3; color:#FFF;">CHECK PAIRS</button>
            ${isAllCorrect ? `
              <button type="button" class="btn btn-primary" id="btn-next-practice-activity" data-next="orderTranslationStages" style="font-weight:800; padding:8px 20px; background:#16A34A; color:#FFF;">NEXT ACTIVITY: ORDER STAGES →</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // Activity 3: Sequencing Translation Stages
  function renderOrderStagesActivity(state) {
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
            <span class="badge" style="background:#EEF3FF; color:#2F5BD3; border:1px solid #9BB2FF; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">ACTIVITY 3 · CORE</span>
            <span style="font-size:13px; font-weight:700; color:#64748B;">Correct Positions: <strong>${isChecked ? correctCount + '/' + SEQUENCE_STEPS.length : 'Unchecked'}</strong></span>
          </div>
          <button type="button" class="btn btn-secondary btn-back-hub-inline" style="font-size:12px; font-weight:700; padding:6px 14px;">← BACK TO PRACTICE HUB</button>
        </div>

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Order the Stages of Translation in Proper Sequence</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Sử dụng nút LÊN / XUỐNG để sắp xếp 6 bước dịch mã theo đúng thứ tự thời gian từ Khởi đầu đến Kết thúc.</div>` : ''}

        <!-- Steps List -->
        <div style="display:flex; flex-direction:column; gap:10px; margin-bottom:24px;">
          ${currentSteps.map(function(s, idx) {
            var isStepCorrect = isChecked && s.num === idx + 1;
            var isStepWrong = isChecked && !isStepCorrect;
            var border = isStepCorrect ? '1px solid #86EFAC' : (isStepWrong ? '1px solid #FCA5A5' : '1px solid #E2E8F0');
            var bg = isStepCorrect ? '#F0FDF4' : (isStepWrong ? '#FEF2F2' : '#F8FAFC');

            return `
              <div style="display:flex; align-items:center; justify-content:space-between; padding:12px 16px; background:${bg}; border:${border}; border-radius:10px;">
                <div style="display:flex; align-items:center; gap:12px;">
                  <span style="display:inline-flex; width:28px; height:28px; border-radius:50%; background:#2F5BD3; color:#FFFFFF; font-weight:800; font-size:13px; align-items:center; justify-content:center;">${idx + 1}</span>
                  <div>
                    <div style="font-size:14px; font-weight:700; color:#1E293B;">${s.title}</div>
                    ${showVi ? `<div style="font-size:12px; color:#2F5BD3; font-weight:600;">${s.titleVi}</div>` : ''}
                    <div style="font-size:11px; color:#64748B; margin-top:2px;">${s.desc}</div>
                  </div>
                </div>

                <div style="display:flex; align-items:center; gap:6px;">
                  <button type="button" class="btn-seq-move" data-idx="${idx}" data-dir="up" ${idx === 0 ? 'disabled' : ''} style="padding:6px 10px; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; cursor:pointer; font-weight:700;">▲</button>
                  <button type="button" class="btn-seq-move" data-idx="${idx}" data-dir="down" ${idx === currentSteps.length - 1 ? 'disabled' : ''} style="padding:6px 10px; border-radius:6px; border:1px solid #CBD5E1; background:#FFFFFF; cursor:pointer; font-weight:700;">▼</button>
                  ${isChecked ? (isStepCorrect ? '<span style="color:#16A34A; font-weight:900; margin-left:8px;">✓</span>' : '<span style="color:#DC2626; font-weight:900; margin-left:8px;">✗</span>') : ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Footer -->
        <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div style="font-size:13px; font-weight:700;">
            ${isAllCorrect ? '<span style="color:#16A34A;">✓ Flawless sequencing! Translation stages correctly organized from 5′ AUG binding to release.</span>' : 'Arrange steps from initiation to termination, then click Check Order.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-check-sequencing" class="btn btn-primary" style="font-weight:800; padding:8px 20px; background:#2F5BD3; color:#FFF;">CHECK ORDER</button>
            ${isAllCorrect ? `
              <button type="button" class="btn btn-primary" id="btn-next-practice-activity" data-next="spotTranslationError" style="font-weight:800; padding:8px 20px; background:#16A34A; color:#FFF;">NEXT: SPOT THE ERROR →</button>
            ` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // Activity 4: Spot the Error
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

        <h2 style="font-size:20px; font-weight:800; color:#1E293B; margin:0 0 6px;">Spot the Error: Misconception Verification</h2>
        ${showVi ? `<div style="font-size:13px; color:#64748B; margin-bottom:18px;">Đánh giá tính Đúng (TRUE) hoặc Sai (FALSE) của từng nhận định chuyên sâu về cơ chế dịch mã.</div>` : ''}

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
                  <button type="button" class="btn-spot-toggle ${userAns === true ? 'btn-selected' : ''}" data-stmt-id="${st.id}" data-val="true" style="padding:6px 18px; border-radius:8px; border:1px solid ${userAns === true ? '#2F5BD3' : '#CBD5E1'}; background:${userAns === true ? '#2F5BD3' : '#FFFFFF'}; color:${userAns === true ? '#FFFFFF' : '#334155'}; font-weight:700; font-size:12px; cursor:pointer;">
                    TRUE${showVi ? ' (Đúng)' : ''}
                  </button>
                  <button type="button" class="btn-spot-toggle ${userAns === false ? 'btn-selected' : ''}" data-stmt-id="${st.id}" data-val="false" style="padding:6px 18px; border-radius:8px; border:1px solid ${userAns === false ? '#2F5BD3' : '#CBD5E1'}; background:${userAns === false ? '#2F5BD3' : '#FFFFFF'}; color:${userAns === false ? '#FFFFFF' : '#334155'}; font-weight:700; font-size:12px; cursor:pointer;">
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
            ${isAllCorrect ? '<span style="color:#16A34A;">✓ Outstanding scientific evaluation! All misconceptions identified and clarified.</span>' : 'Evaluate all statements, then click Check Statements.'}
          </div>
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-check-spot-error" class="btn btn-primary" style="font-weight:800; padding:8px 20px; background:#2F5BD3; color:#FFF;">CHECK STATEMENTS</button>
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

  // Master Activity Workspace Dispatcher
  function renderActiveActivity(activityId, state) {
    sessionState.activeActivity = activityId;
    var contentHtml = '';

    if (activityId === 'translationComponents') {
      contentHtml = renderTranslationComponentsActivity(state);
    } else if (activityId === 'codonAnticodonMatch') {
      contentHtml = renderCodonAnticodonActivity(state);
    } else if (activityId === 'orderTranslationStages') {
      contentHtml = renderOrderStagesActivity(state);
    } else if (activityId === 'spotTranslationError' || activityId === 'spotError' || activityId === 'apeSiteDetective') {
      contentHtml = renderSpotErrorActivity(state);
    } else {
      contentHtml = renderTranslationComponentsActivity(state);
    }

    var mode = getMode();
    var s = state || (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function' ? window.BioBridgeTopicStateAdapter.load('translation') : { progress: 83, completedStages: [] });
    if (!s) s = { progress: 83, completedStages: [] };
    if (!s.topicId) s.topicId = 'translation';

    return `
      <div id="translation-practice-active-root" class="page-container stage-container topic-accent-translation ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(mode) : ''}">
        <div class="discover-top-meta-row">
          <div class="discover-breadcrumb">Biology 12 · Molecular Genetics &gt; Translation &gt; Stage 6 • Practice &amp; Games</div>
          <div class="discover-progress-summary">Progress: ${s.progress || 83}% | Stage 6 of 8</div>
        </div>
        ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(s, 'practiceGames') : ''}
        ${contentHtml}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // EVENT ATTACHERS FOR PRACTICE ACTIVITIES
  // --------------------------------------------------------------------------

  function attachPracticeEvents(activityId) {
    var actId = activityId || sessionState.activeActivity;
    var root = document.getElementById('translation-practice-active-root') || document.getElementById('main-content');
    if (!root) return;

    // Back to Practice Hub inline buttons
    var backHubBtns = root.querySelectorAll('.btn-back-hub-inline');
    backHubBtns.forEach(function(btn) {
      btn.addEventListener('click', function() {
        if (window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
          window.BioBridgeViews.openPracticeActivity(null, TOPIC_ID);
        }
      });
    });

    // 0. Next activity button handler
    var btnNextAct = root.querySelector('#btn-next-practice-activity');
    if (btnNextAct) {
      btnNextAct.addEventListener('click', function() {
        var nextTarget = btnNextAct.getAttribute('data-next');
        if (nextTarget && window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
          window.BioBridgeViews.openPracticeActivity(nextTarget, TOPIC_ID);
        }
      });
    }

    // Finish to Explain button handler
    var btnFinishExplain = root.querySelector('#btn-practice-finish-to-explain');
    if (btnFinishExplain) {
      btnFinishExplain.addEventListener('click', function() {
        markActivityComplete('practiceGames');
        if (typeof window !== 'undefined') {
          window.location.hash = '#/translation/explain';
        }
      });
    }

    // 1. Component matching events
    if (actId === 'translationComponents') {
      var compBtns = root.querySelectorAll('.btn-comp-item:not([data-matched="true"])');
      var roleBtns = root.querySelectorAll('.btn-role-item:not([data-matched="true"])');

      compBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var cid = btn.getAttribute('data-comp-id');
          sessionState.components.selectedComp = cid;
          checkAndPairComponents();
          rerenderPractice();
        });
      });

      roleBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var rid = btn.getAttribute('data-role-id');
          sessionState.components.selectedRole = rid;
          checkAndPairComponents();
          rerenderPractice();
        });
      });

      var btnReset = root.querySelector('#btn-reset-components');
      if (btnReset) {
        btnReset.addEventListener('click', function() {
          sessionState.components.matches = {};
          sessionState.components.selectedComp = null;
          sessionState.components.selectedRole = null;
          rerenderPractice();
        });
      }
    }

    // 2. Codon-Anticodon pairing events
    if (actId === 'codonAnticodonMatch') {
      var antiSelects = root.querySelectorAll('.select-anticodon');
      var aaSelects = root.querySelectorAll('.select-aminoacid');

      antiSelects.forEach(function(sel) {
        sel.addEventListener('change', function() {
          var cid = sel.getAttribute('data-codon-id');
          if (!sessionState.pairing.answers[cid]) sessionState.pairing.answers[cid] = {};
          sessionState.pairing.answers[cid].anticodon = sel.value;
        });
      });

      aaSelects.forEach(function(sel) {
        sel.addEventListener('change', function() {
          var cid = sel.getAttribute('data-codon-id');
          if (!sessionState.pairing.answers[cid]) sessionState.pairing.answers[cid] = {};
          sessionState.pairing.answers[cid].aminoAcid = sel.value;
        });
      });

      var btnCheckPairing = root.querySelector('#btn-check-pairing');
      if (btnCheckPairing) {
        btnCheckPairing.addEventListener('click', function() {
          sessionState.pairing.checked = true;
          markActivityComplete('codonAnticodonMatch');
          rerenderPractice();
        });
      }
    }

    // 3. Sequencing events
    if (actId === 'orderTranslationStages') {
      var moveBtns = root.querySelectorAll('.btn-seq-move');
      moveBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var idx = parseInt(btn.getAttribute('data-idx'), 10);
          var dir = btn.getAttribute('data-dir');
          var order = sessionState.sequencing.order;

          if (dir === 'up' && idx > 0) {
            var temp = order[idx];
            order[idx] = order[idx - 1];
            order[idx - 1] = temp;
          } else if (dir === 'down' && idx < order.length - 1) {
            var temp2 = order[idx];
            order[idx] = order[idx + 1];
            order[idx + 1] = temp2;
          }
          rerenderPractice();
        });
      });

      var btnCheckSeq = root.querySelector('#btn-check-sequencing');
      if (btnCheckSeq) {
        btnCheckSeq.addEventListener('click', function() {
          sessionState.sequencing.checked = true;
          markActivityComplete('orderTranslationStages');
          rerenderPractice();
        });
      }
    }

    // 4. Spot the error events
    if (actId === 'spotTranslationError' || actId === 'spotError' || actId === 'apeSiteDetective') {
      var spotBtns = root.querySelectorAll('.btn-spot-toggle');
      spotBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var sid = btn.getAttribute('data-stmt-id');
          var val = btn.getAttribute('data-val') === 'true';
          sessionState.spotError.answers[sid] = val;
          rerenderPractice();
        });
      });

      var btnCheckSpot = root.querySelector('#btn-check-spot-error');
      if (btnCheckSpot) {
        btnCheckSpot.addEventListener('click', function() {
          sessionState.spotError.checked = true;
          markActivityComplete('spotTranslationError');
          rerenderPractice();
        });
      }
    }
  }

  function checkAndPairComponents() {
    var c = sessionState.components;
    if (c.selectedComp && c.selectedRole) {
      // Check if this pair is correct
      var role = ROLE_ITEMS.find(function(r) { return r.id === c.selectedRole; });
      if (role && role.compId === c.selectedComp) {
        c.matches[c.selectedComp] = c.selectedRole;
        if (Object.keys(c.matches).length === COMPONENT_ITEMS.length) {
          markActivityComplete('translationComponents');
        }
      } else {
        // Feedback incorrect
        var fb = document.getElementById('matching-feedback');
        if (fb) {
          fb.innerHTML = '<span style="color:#DC2626;">✗ Not quite right. Review the component function and try again.</span>';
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

  // --------------------------------------------------------------------------
  // MODULE EXPORT
  // --------------------------------------------------------------------------
  var TranslationPractice = {
    renderActiveActivity: renderActiveActivity,
    attachPracticeEvents: attachPracticeEvents,
    markActivityComplete: markActivityComplete
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeTranslationPractice = TranslationPractice;
    window.BIOBRIDGE_TOPIC_TRANSLATION_PRACTICE = TranslationPractice;
  }
})();
