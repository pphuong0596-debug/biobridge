// ==========================================================================
// BIOBRIDGE — TOPIC 7: GENE MUTATION (ĐỘT BIẾN GENE)
// INTERACTIVE VISUAL LAB V2: Mutation Simulator & Reading Frame Inspector
// 6 Missions: Silent, Missense, Nonsense, +1 Insertion Frameshift, -1 Deletion Frameshift, 5-BU Cycle
// Local-First Zero-Build Vanilla JS | Constitutional Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-mutation';

  var LAB_STATE = {
    currentMission: 1,
    missionsCompleted: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    selectedAnswers: { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null },
    feedback: null,
    feedbackType: null // 'success' or 'error'
  };

  var MISSIONS = [
    {
      num: 1,
      id: 'm1',
      titleEn: 'Mission 1: Silent Mutation (Degeneracy of the Genetic Code)',
      titleVi: 'Nhiệm vụ 1: Đột biến đồng nghĩa (Tính thoái hóa của mã di truyền)',
      instructionEn: 'Wild-type codon 3 is 5′-AAG-3′ coding for Lysine (Lys). A substitution occurs on the 3rd nucleotide. Select the substituted base that produces a SILENT mutation preserving Lysine:',
      instructionVi: 'Codon 3 ban đầu là 5′-AAG-3′ mã hóa Lysine (Lys). Đột biến thay thế xảy ra ở nucleotide thứ ba. Hãy chọn nucleotide thay thế để tạo đột biến ĐỒNG NGHĨA (giữ nguyên Lysine):',
      optionsEn: [
        { id: 'optA', text: 'Substitute G → A (yielding codon 5′-AAA-3′ → Lysine)', correct: true, explain: 'Correct! Both AAG and AAA code for Lysine due to degeneracy of the genetic code. Polypeptide sequence remains 100% identical.' },
        { id: 'optB', text: 'Substitute G → U (yielding codon 5′-AAU-3′ → Asparagine)', correct: false, explain: 'Incorrect. AAU codes for Asparagine (Asn), which alters the amino acid sequence (Missense mutation).' },
        { id: 'optC', text: 'Substitute G → C (yielding codon 5′-AAC-3′ → Asparagine)', correct: false, explain: 'Incorrect. AAC codes for Asparagine (Asn), which produces a Missense mutation instead of a Silent one.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Thay thế G → A (tạo codon 5′-AAA-3′ → Lysine)', correct: true, explain: 'Chính xác! Cả AAG và AAA đều mã hóa Lysine do tính thoái hóa của mã di truyền. Chuỗi amino acid hoàn toàn giữ nguyên.' },
        { id: 'optB', text: 'Thay thế G → U (tạo codon 5′-AAU-3′ → Asparagine)', correct: false, explain: 'Chưa đúng. Codon AAU mã hóa Asparagine, làm biến đổi amino acid (đây là đột biến sai nghĩa).' },
        { id: 'optC', text: 'Thay thế G → C (tạo codon 5′-AAC-3′ → Asparagine)', correct: false, explain: 'Chưa đúng. Codon AAC mã hóa Asparagine, là đột biến sai nghĩa chứ không phải đồng nghĩa.' }
      ]
    },
    {
      num: 2,
      id: 'm2',
      titleEn: 'Mission 2: Missense Mutation (Sickle Cell Model: GAG → GUG)',
      titleVi: 'Nhiệm vụ 2: Đột biến sai nghĩa (Mô hình hồng cầu hình liềm: GAG → GUG)',
      instructionEn: 'Codon 6 of the human β-globin gene is 5′-GAG-3′ (Glutamic acid). In Sickle Cell Disease (HbS), which specific nucleotide position is substituted to turn hydrophilic Glutamic acid into hydrophobic Valine (5′-GUG-3′)?',
      instructionVi: 'Codon 6 của gene β-globin ở người bình thường là 5′-GAG-3′ (Glutamic acid). Ở bệnh thiếu máu hồng cầu hình liềm (HbS), vị trí nucleotide nào bị thay thế để đổi Glutamic acid ưa nước thành Valine kỵ nước (5′-GUG-3′)?',
      optionsEn: [
        { id: 'optA', text: 'Position 1: G → C (yielding 5′-CAG-3′ → Glutamine)', correct: false, explain: 'Incorrect. Substituting position 1 creates Glutamine, not Valine.' },
        { id: 'optB', text: 'Position 2: A → U in mRNA (T in template DNA) (yielding 5′-GUG-3′ → Valine)', correct: true, explain: 'Correct! Transversion of A to T in DNA changes codon GAG to GUG, substituting hydrophilic Glu with hydrophobic Val. This causes hemoglobin polymerization and sickled RBCs.' },
        { id: 'optC', text: 'Position 3: G → C (yielding 5′-GAC-3′ → Aspartic acid)', correct: false, explain: 'Incorrect. Position 3 substitution yields Aspartic acid, not hydrophobic Valine.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Vị trí 1: G → C (tạo 5′-CAG-3′ → Glutamine)', correct: false, explain: 'Chưa đúng. Thay thế nucleotide vị trí 1 tạo Glutamine, không phải Valine.' },
        { id: 'optB', text: 'Vị trí 2: A → U trên mRNA (cặp T-A thay bằng A-T) (tạo 5′-GUG-3′ → Valine)', correct: true, explain: 'Chính xác! Thay thế A thành T trên mạch khuôn làm codon GAG đổi thành GUG, thay thế Glu ưa nước bằng Val kỵ nước khiến hemoglobin kết cụm làm biến dạng hồng cầu hình liềm.' },
        { id: 'optC', text: 'Vị trí 3: G → C (tạo 5′-GAC-3′ → Aspartic acid)', correct: false, explain: 'Chưa đúng. Thay thế vị trí 3 tạo Aspartic acid, không phải Valine.' }
      ]
    },
    {
      num: 3,
      id: 'm3',
      titleEn: 'Mission 3: Nonsense Mutation (Premature Stop Codon)',
      titleVi: 'Nhiệm vụ 3: Đột biến vô nghĩa (Tạo mã kết thúc sớm)',
      instructionEn: 'Codon 3 of this gene is 5′-UAC-3′ (Tyrosine). Which nucleotide substitution converts it into a premature STOP codon, immediately halting translation?',
      instructionVi: 'Codon 3 của gene là 5′-UAC-3′ (Tyrosine). Đột biến thay thế nucleotide nào sẽ biến codon này thành MÃ KẾT THÚC SỚM, làm quá trình dịch mã dừng ngay lập tức?',
      optionsEn: [
        { id: 'optA', text: 'Substitute C → U (yielding codon 5′-UAU-3′ = Tyrosine)', correct: false, explain: 'Incorrect. UAU codes for Tyrosine, producing a Silent mutation instead of a Nonsense mutation.' },
        { id: 'optB', text: 'Substitute U → C (yielding codon 5′-CAC-3′ = Histidine)', correct: false, explain: 'Incorrect. CAC codes for Histidine, producing a Missense mutation.' },
        { id: 'optC', text: 'Substitute C → A (yielding codon 5′-UAA-3′ = STOP)', correct: true, explain: 'Correct! UAA is a stop codon. Release factor binds immediately, terminating translation prematurely and yielding an inactive truncated polypeptide of only 2 residues.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Thay thế C → U (tạo codon 5′-UAU-3′ = Tyrosine)', correct: false, explain: 'Chưa đúng. UAU cũng mã hóa Tyrosine, đây là đột biến đồng nghĩa chứ không phải vô nghĩa.' },
        { id: 'optB', text: 'Thay thế U → C (tạo codon 5′-CAC-3′ = Histidine)', correct: false, explain: 'Chưa đúng. CAC mã hóa Histidine, đây là đột biến sai nghĩa.' },
        { id: 'optC', text: 'Thay thế C → A (tạo codon 5′-UAA-3′ = MÃ KẾT THÚC)', correct: true, explain: 'Chính xác! UAA là một trong 3 codon kết thúc. Yếu tố giải phóng bám vào làm dừng dịch mã sớm, tạo chuỗi polypeptide ngắn bất thường (chỉ gồm 2 amino acid) và mất hoạt tính.' }
      ]
    },
    {
      num: 4,
      id: 'm4',
      titleEn: 'Mission 4: Single Nucleotide Insertion (+1 Frameshift)',
      titleVi: 'Nhiệm vụ 4: Đột biến thêm một nucleotide (Lệch khung +1)',
      instructionEn: 'Wild-type reading frame: 5′-[AUG] [CAU] [GCC] [AAG]... Insert a Cytosine (+C) after position 4: 5′-[AUG] [C+C AU]... Predict the reading frame effect:',
      instructionVi: 'Khung đọc ban đầu: 5′-[AUG] [CAU] [GCC] [AAG]... Chèn thêm một nucleotide Cytosine (+C) sau vị trí thứ 4: 5′-[AUG] [C+C AU]... Dự đoán hậu quả đối với khung đọc:',
      optionsEn: [
        { id: 'optA', text: 'Reading frame preserved: Exactly one extra amino acid is added, remaining sequence intact', correct: false, explain: 'Incorrect. The reading frame is only preserved if exactly 3 base pairs (or multiples of 3) are added.' },
        { id: 'optB', text: 'Frameshift (+1): Downstream triplets shift rightward into [CCA] [UGC] [CAA]..., altering every subsequent amino acid', correct: true, explain: 'Correct! Adding 1 base pair disrupts the triplet reading frame downstream (+1 frameshift), completely reshaping the rest of the protein and usually introducing an early stop codon.' },
        { id: 'optC', text: 'Frameshift (-1): Triplets shift backward to the left', correct: false, explain: 'Incorrect. Adding a nucleotide pushes the sequence forward (+1), not backward.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Khung đọc bảo toàn: Chỉ thêm 1 amino acid vào chuỗi, phần còn lại giữ nguyên', correct: false, explain: 'Chưa đúng. Khung đọc chỉ được bảo toàn nếu thêm đúng 3 nucleotide (hoặc bội số của 3).' },
        { id: 'optB', text: 'Lệch khung (+1): Các bộ ba phía sau dịch chuyển thành [CCA] [UGC] [CAA]..., biến đổi toàn bộ amino acid từ điểm đột biến', correct: true, explain: 'Chính xác! Thêm 1 nucleotide làm lệch khung đọc bộ ba về bên phải (+1), làm thay đổi toàn bộ trình tự amino acid phía sau và thường làm xuất hiện codon kết thúc sớm.' },
        { id: 'optC', text: 'Lệch khung (-1): Các bộ ba dịch lùi về bên trái', correct: false, explain: 'Chưa đúng. Thêm nucleotide làm lệch khung tiến (+1), không phải lệch lùi.' }
      ]
    },
    {
      num: 5,
      id: 'm5',
      titleEn: 'Mission 5: Single Nucleotide Deletion (-1 Frameshift)',
      titleVi: 'Nhiệm vụ 5: Đột biến mất một nucleotide (Lệch khung -1)',
      instructionEn: 'Wild-type reading frame: 5′-[AUG] [CAU] [GCC] [AAG]... Nucleotide A in codon 2 is deleted: 5′-[AUG] [C_U G] [CCA]... Predict the resulting consequence:',
      instructionVi: 'Khung đọc ban đầu: 5′-[AUG] [CAU] [GCC] [AAG]... Nucleotide A trong codon 2 bị mất: 5′-[AUG] [C_U G] [CCA]... Dự đoán hậu quả xảy ra:',
      optionsEn: [
        { id: 'optA', text: 'No frameshift: Only codon 2 is shortened, remaining codons stay identical', correct: false, explain: 'Incorrect. Codons are strictly read in consecutive triplets of 3; the ribosome cannot read a 2-nucleotide codon.' },
        { id: 'optB', text: 'Frameshift (+2): Reading frame shifts forward by two positions', correct: false, explain: 'Incorrect. Loss of 1 nucleotide creates a backward (-1) frameshift.' },
        { id: 'optC', text: 'Frameshift (-1): Codon 2 becomes [CUG] (Leu), Codon 3 becomes [CCA] (Pro), destroying protein tertiary structure and function', correct: true, explain: 'Correct! Deleting one nucleotide shifts the reading frame leftward (-1 frameshift), completely altering downstream amino acid sequence and destroying biological function.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Không lệch khung: Chỉ có codon 2 bị ngắn lại, các codon phía sau vẫn giữ nguyên', correct: false, explain: 'Chưa đúng. Ribosome chỉ đọc theo từng bộ ba liên tục; thiếu 1 nucleotide sẽ kéo nucleotide kế tiếp sang tạo bộ ba mới.' },
        { id: 'optB', text: 'Lệch khung (+2): Khung đọc dịch chuyển tiến 2 vị trí', correct: false, explain: 'Chưa đúng. Mất 1 base tạo đột biến lệch khung lùi (-1).' },
        { id: 'optC', text: 'Lệch khung (-1): Codon 2 thành [CUG] (Leu), Codon 3 thành [CCA] (Pro), phá hủy hoàn toàn cấu trúc bậc 3 và chức năng protein', correct: true, explain: 'Chính xác! Mất 1 nucleotide làm lệch khung đọc lùi (-1), kéo dồn toàn bộ các nucleotide phía sau, làm thay đổi toàn bộ trình tự amino acid và phá hủy hoạt tính sinh học.' }
      ]
    },
    {
      num: 6,
      id: 'm6',
      titleEn: 'Mission 6: 5-Bromouracil Mutagenesis Cycle (A-T → G-C)',
      titleVi: 'Nhiệm vụ 6: Chu trình đột biến 5-Bromouracil (A-T → G-C)',
      instructionEn: 'Trace the 3 replication rounds that fix an A–T into a G–C pair under 5-BU exposure. In Round 2, the rare tautomer 5-BU* mispairs with which nitrogenous base?',
      instructionVi: 'Theo dõi 3 chu kỳ nhân đôi để cố định cặp A–T thành G–C dưới tác động của 5-BU. Ở lần nhân đôi thứ 2, dạng hỗ biến hiếm 5-BU* bắt cặp nhầm với base nitơ nào?',
      optionsEn: [
        { id: 'optA', text: 'Adenine (A) — standard complementary pairing in normal keto state', correct: false, explain: 'Incorrect. Pairing with A occurs in Round 1 when 5-BU is in its common keto form.' },
        { id: 'optB', text: 'Guanine (G) — forming 5-BU*–G due to anomalous enol tautomerism', correct: true, explain: 'Correct! 5-BU shifts to a rare enol tautomer that mispairs with Guanine (G). In Round 3, the G strand templates Cytosine (C), permanently substituting A–T with G–C.' },
        { id: 'optC', text: 'Thymine (T) — pyrimidine-pyrimidine pairing', correct: false, explain: 'Incorrect. 5-BU is an analog of Thymine; it does not pair with Thymine.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Adenine (A) — liên kết bổ sung thông thường ở dạng keto', correct: false, explain: 'Chưa đúng. Bắt cặp với A xảy ra ở lần nhân đôi 1 khi 5-BU ở dạng thường.' },
        { id: 'optB', text: 'Guanine (G) — tạo cặp 5-BU*–G do hỗ biến chuyển sang dạng hiếm (enol)', correct: true, explain: 'Chính xác! Ở lần nhân đôi 2, 5-BU hỗ biến thành dạng hiếm 5-BU* bắt cặp nhầm với Guanine (G). Đến lần nhân đôi 3, mạch G làm khuôn tổng hợp mạch mới C, cố định đột biến A-T thành G-C.' },
        { id: 'optC', text: 'Thymine (T) — bắt cặp pyrimidine với pyrimidine', correct: false, explain: 'Chưa đúng. 5-BU là chất đồng đẳng của Thymine, không bắt cặp với Thymine.' }
      ]
    }
  ];

  function getLearningMode() {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m) return m.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return (window.PlatformPreferencesStore.getLearningMode() || '').toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return window.LearningModeEngine.getCurrentMode();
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

  // ==========================================================================
  // RENDER WORKSPACE
  // ==========================================================================
  function renderVisualLabWorkspace(topicId) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    var curM = MISSIONS[LAB_STATE.currentMission - 1] || MISSIONS[0];
    var isCompleted = !!LAB_STATE.missionsCompleted[curM.num];
    var optionsList = isImmersion ? curM.optionsEn : (isBridge ? curM.optionsVi : curM.optionsVi);

    // Build Mission Tabs (M1 to M6)
    var tabsHtml = '';
    for (var i = 0; i < MISSIONS.length; i++) {
      var mNum = MISSIONS[i].num;
      var isActive = mNum === LAB_STATE.currentMission;
      var isDone = !!LAB_STATE.missionsCompleted[mNum];
      var tabClass = 'lab-mission-tab';
      if (isActive) tabClass += ' active';
      if (isDone) tabClass += ' completed';

      tabsHtml += `
        <button type="button" class="${tabClass}" data-mission-num="${mNum}" style="padding:8px 14px; border-radius:8px; border:1.5px solid ${isActive ? '#EA580C' : (isDone ? '#10B981' : '#E2E8F0')}; background:${isActive ? '#FFF7ED' : (isDone ? '#F0FDF4' : '#FFFFFF')}; color:${isActive ? '#EA580C' : (isDone ? '#047857' : '#475569')}; font-weight:${isActive ? '900' : '700'}; font-size:12px; cursor:pointer; transition:all 0.15s ease;">
          M${mNum}${isDone ? ' ✓' : ''}
        </button>
      `;
    }

    // Dynamic Diagram / Sequence display for active mission
    var diagramHtml = '';
    if (curM.num === 1) {
      diagramHtml = `
        <div style="background:#FFFFFF; border:1.5px solid #93C5FD; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#1E40AF; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'CODING TRIPLET INSPECTION: CODON 3' : 'KIỂM TRA BỘ BA MÃ HÓA: CODON 3'}
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
            <div style="background:#EFF6FF; border:1px solid #BFDBFE; border-radius:8px; padding:12px;">
              <span style="font-size:10px; font-weight:800; color:#1E40AF;">${isImmersion ? 'WILD-TYPE' : 'DẠNG GỐC'}</span>
              <div style="font-family:monospace; font-size:13px; font-weight:900; color:#1D4ED8; margin:6px 0;">mRNA: 5′-[AUG] [UAC] <span style="background:#DBEAFE; padding:2px 6px; border-radius:4px;">[AAG]</span> [UUC]-3′</div>
              <div style="font-size:11px; font-weight:700; color:#2563EB;">Protein: Met — Tyr — <strong>Lys (#3)</strong> — Phe</div>
            </div>
            <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:12px;">
              <span style="font-size:10px; font-weight:800; color:#166534;">${isImmersion ? 'SILENT MUTANT' : 'ĐỘT BIẾN ĐỒNG NGHĨA'}</span>
              <div style="font-family:monospace; font-size:13px; font-weight:900; color:#15803D; margin:6px 0;">mRNA: 5′-[AUG] [UAC] <span style="background:#DCFCE7; padding:2px 6px; border-radius:4px; text-decoration:underline;">[AAA]</span> [UUC]-3′</div>
              <div style="font-size:11px; font-weight:700; color:#15803D;">Protein: Met — Tyr — <strong>Lys (#3 UNCHANGED)</strong> — Phe</div>
            </div>
          </div>
        </div>
      `;
    } else if (curM.num === 2) {
      diagramHtml = `
        <div style="background:#FFFFFF; border:1.5px solid #FCA5A5; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#991B1B; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'SICKLE CELL HEMOGLOBIN MODEL (HbA vs HbS)' : 'MÔ HÌNH HEMOGLOBIN HỒNG CẦU HÌNH LIỀM (HbA vs HbS)'}
          </div>
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(220px, 1fr)); gap:12px;">
            <div style="background:#EFF6FF; border:1px solid #BFDBFE; border-radius:8px; padding:12px;">
              <span style="font-size:10px; font-weight:800; color:#1E40AF;">HbA NORMAL</span>
              <div style="font-family:monospace; font-size:13px; font-weight:900; color:#1D4ED8; margin:6px 0;">DNA: CTC / mRNA: GAG</div>
              <div style="font-size:11px; font-weight:700; color:#2563EB;">Residue: Glu (Hydrophilic / Ưa nước)</div>
              <div style="font-size:10px; color:#64748B; margin-top:4px;">Normal biconcave erythrocyte</div>
            </div>
            <div style="background:#FEF2F2; border:1px solid #FECDD3; border-radius:8px; padding:12px;">
              <span style="font-size:10px; font-weight:800; color:#991B1B;">HbS MUTANT</span>
              <div style="font-family:monospace; font-size:13px; font-weight:900; color:#DC2626; margin:6px 0;">DNA: CAC / mRNA: GUG</div>
              <div style="font-size:11px; font-weight:700; color:#DC2626;">Residue: Val (Hydrophobic / Kỵ nước)</div>
              <div style="font-size:10px; color:#B91C1C; margin-top:4px;">Polymerizes into sickled crystals</div>
            </div>
          </div>
        </div>
      `;
    } else if (curM.num === 3) {
      diagramHtml = `
        <div style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#7C3AED; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'TRANSLATION ARREST AT PREMATURE STOP CODON' : 'DỪNG DỊCH MÃ SỚM TẠI MÃ KẾT THÚC (UAA)'}
          </div>
          <div style="background:#FEF2F2; border:1.5px solid #FCA5A5; border-radius:8px; padding:12px; font-family:monospace; font-size:13px; font-weight:900; color:#991B1B;">
            mRNA: 5′-[AUG] [UAC] <span style="background:#DC2626; color:#FFFFFF; padding:2px 6px; border-radius:4px;">[UAA] (STOP)</span> [GCC] [UGG]-3′
          </div>
          <div style="font-size:11px; font-weight:700; color:#991B1B; margin-top:8px;">
            ${isImmersion
              ? 'Result: Release factor binds at codon 3. Downstream codons ([GCC], [UGG]) are never read. Protein is truncated to 2 residues.'
              : 'Hậu quả: Yếu tố giải phóng bám ngay tại codon 3. Các codon phía sau ([GCC], [UGG]) không bao giờ được dịch mã. Chuỗi polypeptide ngắn bất thường.'}
          </div>
        </div>
      `;
    } else if (curM.num === 4) {
      diagramHtml = `
        <div style="background:#FFFFFF; border:1.5px solid #FED7AA; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? '+1 INSERTION FRAMESHIFT RULER' : 'THƯỚC ĐO LỆCH KHUNG ĐỌC: CHÈN +1 NUCLEOTIDE'}
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; font-family:monospace; font-size:12px; line-height:1.8;">
            <div style="color:#475569;">Gốc (Wild):  5′-[A U G] [C A U] [G C C] [A A G]...-3′</div>
            <div style="color:#DC2626; font-weight:900;">Đột biến (+C): 5′-[A U G] [C <span style="background:#FEE2E2; border:1px solid #FCA5A5; color:#DC2626; padding:0 3px; border-radius:3px;">+C</span> A] [U G C] [C A A]...-3′</div>
          </div>
        </div>
      `;
    } else if (curM.num === 5) {
      diagramHtml = `
        <div style="background:#FFFFFF; border:1.5px solid #FED7AA; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? '-1 DELETION FRAMESHIFT RULER' : 'THƯỚC ĐO LỆCH KHUNG ĐỌC: MẤT -1 NUCLEOTIDE'}
          </div>
          <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:12px; font-family:monospace; font-size:12px; line-height:1.8;">
            <div style="color:#475569;">Gốc (Wild):  5′-[A U G] [C <span style="text-decoration:underline;">A</span> U] [G C C] [A A G]...-3′</div>
            <div style="color:#DC2626; font-weight:900;">Đột biến (-A): 5′-[A U G] [C _ U] → [C U G] [C C A]...-3′</div>
          </div>
        </div>
      `;
    } else {
      diagramHtml = `
        <div style="background:#FFFFFF; border:1.5px solid #FED7AA; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#D97706; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? '5-BU THREE-ROUND REPLICATION CYCLE TRACKER' : 'BẢNG THEO DÕI 3 CHU KỲ NHÂN ĐÔI CỦA 5-BU (A-T → G-C)'}
          </div>
          <div style="background:#FFFBEB; border:1px solid #FDE68A; border-radius:8px; padding:12px; font-family:monospace; font-size:12px; line-height:1.8; color:#78350F;">
            <div>${isImmersion ? 'Original: A — T' : 'Ban đầu: A — T'}</div>
            <div>${isImmersion ? 'Round 1 (+ regular 5-BU): A — 5-BU' : 'Nhân đôi 1 (+ 5-BU thường): A — 5-BU'}</div>
            <div style="color:#DC2626; font-weight:900;">${isImmersion ? 'Round 2 (5-BU* rare enol tautomer): 5-BU* mispairs with [ ? ]' : 'Nhân đôi 2 (5-BU* hỗ biến dạng hiếm): 5-BU* bắt cặp nhầm với [ ? ]'}</div>
            <div>${isImmersion ? 'Round 3 (Mutation fixed): New template synthesizes G — C pair' : 'Nhân đôi 3 (Cố định đột biến): Mạch khuôn mới tổng hợp cặp G — C'}</div>
          </div>
        </div>
      `;
    }

    // Build Interactive Question Options
    var optionsHtml = '';
    for (var j = 0; j < curM.optionsEn.length; j++) {
      var optEn = curM.optionsEn[j];
      var optVi = curM.optionsVi ? curM.optionsVi[j] : null;
      var isSelected = LAB_STATE.selectedAnswers[curM.num] === optEn.id;
      var textDisplay = '';
      if (isImmersion) {
        textDisplay = optEn.text;
      } else if (isBridge) {
        textDisplay = '<strong>' + optEn.text + '</strong>' + (optVi ? '<div style="font-size:12.5px; color:#EA580C; margin-top:2px;">' + optVi.text + '</div>' : '');
      } else {
        textDisplay = optEn.text + (optVi ? '<div style="font-size:12px; color:#64748B; margin-top:2px;">(' + optVi.text + ')</div>' : '');
      }

      optionsHtml += `
        <label style="display:flex; align-items:flex-start; gap:10px; background:${isSelected ? '#EFF6FF' : '#FFFFFF'}; border:1.5px solid ${isSelected ? '#3B82F6' : '#E2E8F0'}; border-radius:10px; padding:12px 14px; margin-bottom:10px; cursor:pointer; transition:all 0.15s ease;">
          <input type="radio" name="lab-mission-option" value="${optEn.id}" ${isSelected ? 'checked' : ''} style="margin-top:3px; accent-color:#EA580C; cursor:pointer;">
          <span style="font-size:13px; font-weight:700; color:#1E293B; line-height:1.45;">
            ${textDisplay}
          </span>
        </label>
      `;
    }

    return `
      <div class="visual-lab-workspace visual-lab-v2" style="max-width:920px; margin:0 auto; padding:16px; box-sizing:border-box;">
        <!-- Mission Header & Tab Stepper -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div>
            <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase; letter-spacing:0.5px;">
              ${isImmersion ? 'STAGE 5 · VISUAL LAB (INTERACTIVE SIMULATION)' : 'STAGE 5 · VISUAL LAB (MÔ PHỎNG TƯƠNG TÁC)'}
            </span>
            <h2 style="margin:2px 0 0; font-size:18px; font-weight:900; color:#1E293B;">
              ${isImmersion ? curM.titleEn : (isBridge ? curM.titleEn + ' · ' + curM.titleVi : curM.titleEn)}
            </h2>
            ${isScaffold ? `<div style="font-size:12.5px; color:#64748B; font-weight:600; margin-top:2px;">${curM.titleVi}</div>` : ''}
          </div>
          <div style="display:flex; gap:6px; flex-wrap:wrap;">
            ${tabsHtml}
          </div>
        </div>

        <!-- Mission Guide Callout -->
        <div style="background:#FFF7ED; border:1px solid #FDBA74; border-radius:10px; padding:12px 16px; margin-bottom:16px; box-sizing:border-box;">
          <strong style="color:#9A3412; font-size:12px; text-transform:uppercase;">
            ${isImmersion ? 'MISSION CHALLENGE:' : 'THỬ THÁCH NHIỆM VỤ:'}
          </strong>
          <span style="font-size:13px; color:#7C2D12; margin-left:6px; font-weight:600;">
            ${isImmersion ? curM.instructionEn : (isBridge ? curM.instructionEn + '<br><span style="color:#C2410C; font-weight:600;">' + curM.instructionVi + '</span>' : curM.instructionEn + '<br><span style="color:#64748B; font-size:12px;">(' + curM.instructionVi + ')</span>')}
          </span>
        </div>

        <!-- Simulation Screen Canvas -->
        ${diagramHtml}

        <!-- Interactive Question Panel -->
        <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:12px; font-weight:800; color:#334155; text-transform:uppercase; margin-bottom:12px;">
            ${isImmersion ? 'SELECT YOUR SCIENTIFIC PREDICTION & EXECUTE:' : 'CHỌN DỰ ĐOÁN KHOA HỌC & THỰC THI KIỂM CHỨNG:'}
          </div>
          <div id="lab-options-container">
            ${optionsHtml}
          </div>
          <div style="margin-top:14px; display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
            <button type="button" class="btn btn-primary" id="btn-lab-check-answer" style="background:#EA580C; border:none; color:#FFFFFF; font-weight:800; padding:10px 22px; border-radius:8px; cursor:pointer; font-size:13px;">
              ${isImmersion ? 'VERIFY HYPOTHESIS & SIMULATE →' : 'KIỂM CHỨNG GIẢ THUYẾT & MÔ PHỎNG →'}
            </button>
            ${isCompleted ? `
              <span style="background:#DCFCE7; color:#166534; font-size:12px; font-weight:800; padding:6px 12px; border-radius:16px; border:1px solid #86EFAC;">
                ✓ ${isImmersion ? 'Mission Completed' : 'Đã hoàn thành nhiệm vụ'}
              </span>
            ` : ''}
          </div>
        </div>

        <!-- Live Feedback Banner -->
        <div id="lab-feedback-banner" style="display:${LAB_STATE.feedback ? 'block' : 'none'}; background:${LAB_STATE.feedbackType === 'error' ? '#FEF2F2' : '#DCFCE7'}; border:1px solid ${LAB_STATE.feedbackType === 'error' ? '#FCA5A5' : '#86EFAC'}; color:${LAB_STATE.feedbackType === 'error' ? '#991B1B' : '#166534'}; padding:14px 18px; border-radius:10px; font-size:13px; font-weight:700; margin-bottom:16px; line-height:1.5; box-sizing:border-box;">
          ${LAB_STATE.feedback || ''}
        </div>

        <!-- Bottom Navigation Bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:14px; border-top:1px solid #E2E8F0; flex-wrap:wrap; gap:10px;">
          <a href="#/gene-mutation/mechanisms" class="btn btn-secondary" style="padding:9px 18px; border-radius:8px; text-decoration:none; color:#475569; font-weight:700; font-size:12px; border:1px solid #CBD5E1;">
            ← BACK TO STAGE 4
          </a>
          <button type="button" class="btn btn-primary" id="btn-lab-continue-practice" style="background:#EA580C; border:none; color:#FFFFFF; font-weight:800; padding:10px 20px; border-radius:8px; cursor:pointer; font-size:12px;">
            CONTINUE TO PRACTICE (STAGE 6) →
          </button>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // EVENT ATTACHMENT
  // ==========================================================================
  function attachEvents(topicId) {
    // Mission tab clicking
    var tabs = document.querySelectorAll('.lab-mission-tab');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var num = parseInt(this.getAttribute('data-mission-num'), 10);
        if (num >= 1 && num <= 6) {
          LAB_STATE.currentMission = num;
          LAB_STATE.feedback = null;
          LAB_STATE.feedbackType = null;
          // Refresh workspace locally without leaving route or invoking DNA replication!
          var targetContainer = document.querySelector('.stage-body-content') || document.getElementById('main-content');
          if (targetContainer) {
            targetContainer.innerHTML = renderVisualLabWorkspace(TOPIC_ID);
            attachEvents(TOPIC_ID);
          }
        }
      });
    });

    // Radio option selection
    var optionInputs = document.querySelectorAll('input[name="lab-mission-option"]');
    optionInputs.forEach(function(inp) {
      inp.addEventListener('change', function() {
        LAB_STATE.selectedAnswers[LAB_STATE.currentMission] = this.value;
        // highlight active label
        var labels = document.querySelectorAll('#lab-options-container label');
        labels.forEach(function(lbl) {
          var inputInside = lbl.querySelector('input');
          if (inputInside && inputInside.checked) {
            lbl.style.background = '#EFF6FF';
            lbl.style.borderColor = '#3B82F6';
          } else {
            lbl.style.background = '#FFFFFF';
            lbl.style.borderColor = '#E2E8F0';
          }
        });
      });
    });

    // Check Answer button
    var checkBtn = document.getElementById('btn-lab-check-answer');
    if (checkBtn) {
      checkBtn.addEventListener('click', function() {
        var mNum = LAB_STATE.currentMission;
        var selectedId = LAB_STATE.selectedAnswers[mNum];
        var mode = getLearningMode();
        var isImmersion = mode === 'immersion';
        var curM = MISSIONS[mNum - 1];
        var optionsList = isImmersion ? curM.optionsEn : curM.optionsVi;

        if (!selectedId) {
          LAB_STATE.feedback = isImmersion ? 'Please select an option before verifying.' : 'Vui lòng chọn một phương án dự đoán trước khi kiểm chứng.';
          LAB_STATE.feedbackType = 'error';
          var fb = document.getElementById('lab-feedback-banner');
          if (fb) {
            fb.style.display = 'block';
            fb.style.background = '#FEF2F2';
            fb.style.borderColor = '#FCA5A5';
            fb.style.color = '#991B1B';
            fb.textContent = LAB_STATE.feedback;
          }
          return;
        }

        var chosenOpt = optionsList.find(function(o) { return o.id === selectedId; });
        if (chosenOpt && chosenOpt.correct) {
          LAB_STATE.missionsCompleted[mNum] = true;
          LAB_STATE.feedback = '✓ ' + chosenOpt.explain;
          LAB_STATE.feedbackType = 'success';

          // Save progress
          var st = getTopicState();
          if (!st.completedStages) st.completedStages = [];
          if (st.completedStages.indexOf('visualLab') === -1) {
            st.completedStages.push('visualLab');
            st.progress = Math.max(st.progress || 0, 71);
            saveTopicState(st);
          }

          // Re-render workspace to update tab checkmarks and banner
          var targetContainer = document.querySelector('.stage-body-content') || document.getElementById('main-content');
          if (targetContainer) {
            targetContainer.innerHTML = renderVisualLabWorkspace(TOPIC_ID);
            attachEvents(TOPIC_ID);
          }
        } else {
          LAB_STATE.feedback = '✗ ' + (chosenOpt ? chosenOpt.explain : (isImmersion ? 'Incorrect prediction. Try again!' : 'Dự đoán chưa chính xác. Hãy thử lại!'));
          LAB_STATE.feedbackType = 'error';
          var fbErr = document.getElementById('lab-feedback-banner');
          if (fbErr) {
            fbErr.style.display = 'block';
            fbErr.style.background = '#FEF2F2';
            fbErr.style.borderColor = '#FCA5A5';
            fbErr.style.color = '#991B1B';
            fbErr.textContent = LAB_STATE.feedback;
          }
        }
      });
    }

    // Continue to practice button
    var contBtn = document.getElementById('btn-lab-continue-practice');
    if (contBtn) {
      contBtn.addEventListener('click', function() {
        if (typeof window !== 'undefined' && window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') {
          window.BioBridgeRouter.navigate('#/gene-mutation/practice');
        } else {
          window.location.hash = '#/gene-mutation/practice';
        }
      });
    }
  }

  // Export Lab Engine
  var GeneMutationLab = {
    renderVisualLabWorkspace: renderVisualLabWorkspace,
    renderVisualLab: renderVisualLabWorkspace,
    attachEvents: attachEvents,
    getMissionState: function() { return LAB_STATE; }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneMutationLab = GeneMutationLab;
    window.BIOBRIDGE_TOPIC_GENE_MUTATION_LAB = GeneMutationLab;
  }
})();
