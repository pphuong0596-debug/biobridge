// ==========================================================================
// BIOBRIDGE — TOPIC 5: TRANSLATION (DỊCH MÃ)
// VISUAL LAB: 6-Mission High-Definition 2.5D Interactive Translation Simulation
// Fully compliant with BioBridge Design Contract & 3 Learning Modes
// ==========================================================================

(function() {
  'use strict';

  var LAB_STATE = {
    currentMission: 1,
    missionsCompleted: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    // Mission 1: Small subunit docked
    m1Docked: false,
    // Mission 2: Initiator tRNA selected
    m2SelectedTrna: null,
    // Mission 3: Large subunit assembled
    m3Assembled: false,
    // Mission 4: A-site tRNA docked & peptide bond synthesized
    m4TrnaDocked: false,
    m4PeptideBondDone: false,
    // Mission 5: Translocated
    m5Translocated: false,
    // Mission 6: Release Factor bound & released
    m6RfBound: false,
    m6PolypeptideReleased: false,
    // Live feedback
    feedback: null
  };

  function resetLab() {
    LAB_STATE.currentMission = 1;
    LAB_STATE.missionsCompleted = { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false };
    LAB_STATE.m1Docked = false;
    LAB_STATE.m2SelectedTrna = null;
    LAB_STATE.m3Assembled = false;
    LAB_STATE.m4TrnaDocked = false;
    LAB_STATE.m4PeptideBondDone = false;
    LAB_STATE.m5Translocated = false;
    LAB_STATE.m6RfBound = false;
    LAB_STATE.m6PolypeptideReleased = false;
    LAB_STATE.feedback = null;
  }

  function getMode(optionalMode) {
    if (typeof optionalMode === 'string' && ['bridge', 'scaffold', 'immersion'].indexOf(optionalMode.toLowerCase()) !== -1) {
      return optionalMode.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      var pm = window.PlatformPreferencesStore.getLearningMode();
      if (pm && ['bridge', 'scaffold', 'immersion'].indexOf(pm.toLowerCase()) !== -1) return pm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      var lm = window.LearningModeEngine.getCurrentMode();
      if (lm && ['bridge', 'scaffold', 'immersion'].indexOf(lm.toLowerCase()) !== -1) return lm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var sm = window.BioBridgeState.getLearningMode();
      if (sm && ['bridge', 'scaffold', 'immersion'].indexOf(sm.toLowerCase()) !== -1) return sm.toLowerCase();
    }
    return 'scaffold';
  }

  var MISSIONS = [
    {
      id: 1,
      titleEn: 'Mission 1: 5′ Cap Recognition & Small Subunit Docking',
      titleVi: 'Nhiệm vụ 1: Nhận diện đầu 5′ & Gắn tiểu phần nhỏ',
      instructionEn: 'The small ribosomal subunit (40S / 30S) must identify the 5′ cap of mRNA and scan downstream to position its decoding pocket directly over the AUG start codon.',
      instructionVi: 'Tiểu phần nhỏ ribosome (40S/30S) nhận biết mũ 5′ của mRNA và trượt đến định vị rãnh giải mã khớp chính xác với codon mở đầu AUG.',
      guideEn: 'Select the Small Ribosomal Subunit from the toolkit below to initiate the pre-initiation complex.',
      guideVi: 'Chọn Tiểu phần nhỏ Ribosome trong hộp công cụ bên dưới để bắt đầu hình thành phức hợp mở đầu.'
    },
    {
      id: 2,
      titleEn: 'Mission 2: Initiator tRNA Base-Pairing (5′–AUG–3′)',
      titleVi: 'Nhiệm vụ 2: Khớp tRNA mở đầu mang Methionine',
      instructionEn: 'The start codon 5′–AUG–3′ requires a specific initiator tRNA carrying Methionine (Met). Select the matching tRNA with complementary antiparallel anticodon (3′–UAC–5′).',
      instructionVi: 'Codon mở đầu 5′–AUG–3′ đòi hỏi tRNA mở đầu mang Methionine (Met). Hãy chọn đúng tRNA có bộ ba đối mã bổ sung đối song (3′–UAC–5′).',
      guideEn: 'Evaluate the anticodons: A pairs with U, U pairs with A, and G pairs with C.',
      guideVi: 'Đối chiếu bộ ba đối mã: A liên kết với U, U liên kết với A, và G liên kết với C.'
    },
    {
      id: 3,
      titleEn: 'Mission 3: Large Subunit Assembly (E - P - A Chambers)',
      titleVi: 'Nhiệm vụ 3: Khóa liên hợp tiểu phần lớn & 3 vị trí E - P - A',
      instructionEn: 'Assemble the large ribosomal subunit (60S / 50S) over the pre-initiation complex. This creates the 3 functional active sites: E (Exit), P (Peptidyl), and A (Aminoacyl).',
      instructionVi: 'Lắp ráp tiểu phần lớn ribosome (60S/50S) lên phức hợp mở đầu, hình thành 3 vị trí chức năng: E (Exit - Thoát), P (Peptidyl), và A (Aminoacyl).',
      guideEn: 'Dock the large subunit to verify that the initiator tRNA-Met is seated specifically in the P site, leaving the A site ready for codon 2.',
      guideVi: 'Khóa tiểu phần lớn để đưa tRNA mở đầu vào đúng vị trí P, giải phóng vị trí A sẵn sàng đón nhận codon thứ 2.'
    },
    {
      id: 4,
      titleEn: 'Mission 4: A-Site Docking & Peptide Bond Synthesis',
      titleVi: 'Nhiệm vụ 4: Vào vị trí A & Tạo liên kết Peptide',
      instructionEn: 'Codon 2 in the A site is 5′–UUU–3′. Deliver the matching aminoacyl-tRNA (tRNA-Phe with 3′–AAA–5′), then catalyze the covalent peptide bond using peptidyl transferase.',
      instructionVi: 'Codon thứ 2 tại vị trí A là 5′–UUU–3′. Đưa aminoacyl-tRNA tương ứng (tRNA-Phe đối mã 3′–AAA–5′) vào vị trí A, sau đó kích hoạt enzyme nối liên kết peptide.',
      guideEn: 'Peptidyl transferase (rRNA in the large subunit) cleaves Met from tRNA in P site and links it to Phe in A site via –CO–NH– bond.',
      guideVi: 'Trung tâm xúc tác peptidyl transferase (rRNA của tiểu phần lớn) cắt Met ở vị trí P và nối với Phe ở vị trí A bằng liên kết peptide.'
    },
    {
      id: 5,
      titleEn: 'Mission 5: Ribosome Translocation (5′ → 3′ Shift)',
      titleVi: 'Nhiệm vụ 5: Chuyển vị ribosome dọc theo mRNA (5′ → 3′)',
      instructionEn: 'Translocate the ribosome exactly 1 codon (3 nucleotides) towards the 3′ end. The deacylated tRNA moves to the E site to exit, and the peptidyl-tRNA shifts from A to P site.',
      instructionVi: 'Dịch chuyển ribosome đúng 1 codon (3 nucleotide) theo chiều 5′ → 3′. tRNA rỗng sang vị trí E để rời đi, chuỗi peptidyl-tRNA từ vị trí A chuyển sang vị trí P.',
      guideEn: 'Translocation vacates the A site over codon 3 (5′–GGU–3′), allowing subsequent elongation cycles to continue smoothly.',
      guideVi: 'Quá trình chuyển vị giúp vị trí A trống và định vị trên codon 3 (5′–GGU–3′), sẵn sàng cho chu kỳ kéo dài tiếp theo.'
    },
    {
      id: 6,
      titleEn: 'Mission 6: Stop Codon Recognition & Polypeptide Release',
      titleVi: 'Nhiệm vụ 6: Nhận diện codon kết thúc & Giải phóng Polypeptide',
      instructionEn: 'The ribosome arrives at stop codon 5′–UAA–3′ in the A site. Normal tRNAs cannot bind. Recruit Release Factor (RF) to hydrolyze the completed polypeptide chain and dissociate the subunits.',
      instructionVi: 'Ribosome tiến đến codon kết thúc 5′–UAA–3′ tại vị trí A. Không có tRNA nào khớp. Hãy gắn Yếu tố giải phóng (Release Factor) để thủy phân giải phóng chuỗi polypeptide.',
      guideEn: 'Stop codons (UAA, UAG, UGA) do not code for amino acids. Release factor binds and triggers release of the free functional polypeptide.',
      guideVi: 'Các codon kết thúc (UAA, UAG, UGA) không mã hóa amino acid. Yếu tố giải phóng gắn vào và tách chuỗi polypeptide hoàn chỉnh.'
    }
  ];

  // ==========================================================================
  // RENDER MAIN WORKSPACE
  // ==========================================================================
  function renderVisualLabWorkspace(topicId) {
    var rawMode = getMode(topicId);
    var isImmersion = rawMode === 'immersion';
    var isBridge = rawMode === 'bridge';
    var isScaffold = rawMode === 'scaffold';
    var showVi = !isImmersion;
    var mIdx = LAB_STATE.currentMission;
    var curM = MISSIONS[mIdx - 1];
    var isAllPassed = Object.values(LAB_STATE.missionsCompleted).every(Boolean);

    return `
      <div id="translation-lab-root" class="translation-lab-workspace" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif; max-width:1080px; margin:0 auto; padding:10px 0;">

        <!-- Top Mission Navigation Stepper -->
        <div style="display:flex; gap:8px; margin-bottom:16px; overflow-x:auto; padding-bottom:4px;">
          ${MISSIONS.map(function(item) {
            var isActive = item.id === mIdx;
            var isDone = LAB_STATE.missionsCompleted[item.id];
            var bg = isActive ? '#2F5BD3' : (isDone ? '#ECFDF5' : '#FFFFFF');
            var border = isActive ? '#1D4ED8' : (isDone ? '#10B981' : '#CBD5E1');
            var textCol = isActive ? '#FFFFFF' : (isDone ? '#065F46' : '#475569');
            var tabLabel = isImmersion ? ('M' + item.id + ': ' + item.titleEn.split(':')[1]) : (isBridge ? ('M' + item.id + ': ' + item.titleVi.split(':')[1]) : ('M' + item.id + ': ' + item.titleEn.split(':')[1]));
            return `
              <button type="button" class="btn-trans-lab-mission-tab ${isActive ? 'active' : ''}" data-mission-num="${item.id}" style="flex:1; min-width:140px; padding:10px 12px; border-radius:10px; border:1.5px solid ${border}; background:${bg}; color:${textCol}; font-weight:700; font-size:12px; cursor:pointer; text-align:left; transition:all 0.2s;">
                <div style="font-size:10.5px; opacity:${isActive ? 0.9 : 0.7}; text-transform:uppercase;">${isDone ? '✓ COMPLETED' : (isBridge ? 'Nhiệm vụ ' + item.id : 'Mission ' + item.id)}</div>
                <div style="white-space:nowrap; overflow:hidden; text-overflow:ellipsis; font-size:12px;">${tabLabel}</div>
              </button>
            `;
          }).join('')}
        </div>

        <!-- Mission Guide Header Card -->
        <div class="card" style="background:#EEF3FF; border:1.5px solid #9BB2FF; border-radius:14px; padding:18px 22px; margin-bottom:18px; box-shadow:0 2px 8px rgba(47,91,211,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px; flex-wrap:wrap;">
            <div style="flex:1; min-width:280px;">
              <span style="font-size:11px; font-weight:800; color:#2F5BD3; text-transform:uppercase; letter-spacing:0.5px;">
                ${isImmersion ? `Translation Simulation · Step ${mIdx} of 6` : (isBridge ? `Translation Simulation · Step ${mIdx} of 6 (Mô phỏng Dịch mã Sinh học 12)` : `Translation Simulation · Step ${mIdx} of 6`)}
              </span>
              <h2 style="font-size:18px; font-weight:800; color:#1E293B; margin:4px 0 2px;">
                ${isImmersion ? curM.titleEn : (isBridge ? curM.titleEn + ' · ' + curM.titleVi : curM.titleEn)}
              </h2>
              ${isScaffold ? `<div style="font-size:12.5px; font-weight:600; color:#64748B; margin-bottom:4px;">${curM.titleVi}</div>` : ''}

              <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:6px 0 2px;">
                ${isImmersion ? curM.instructionEn : (isBridge ? curM.instructionEn + '<br><span style="font-size:12.5px; color:#2F5BD3;">' + curM.instructionVi + '</span>' : curM.instructionEn + '<br><span style="font-size:12px; color:#64748B;">(' + curM.instructionVi + ')</span>')}
              </p>
              <div style="margin-top:6px; font-size:12px; color:#1E40AF; background:#DBEAFE; padding:6px 12px; border-radius:6px; display:inline-block;">
                💡 <strong>${isImmersion ? 'Key Insight: ' : (isBridge ? 'Key Insight (Hướng dẫn): ' : 'Key Insight: ')}</strong>${isImmersion ? curM.guideEn : (isBridge ? curM.guideEn + '<br>' + curM.guideVi : curM.guideEn + ' <span style="font-size:11.5px; color:#1E40AF;">(' + curM.guideVi + ')</span>')}
              </div>
            </div>

            <!-- Status Pill -->
            <div style="text-align:right;">
              ${LAB_STATE.missionsCompleted[mIdx] ? `
                <div style="background:#10B981; color:#FFFFFF; font-size:12px; font-weight:800; padding:6px 16px; border-radius:20px; display:inline-flex; align-items:center; gap:6px; box-shadow:0 2px 6px rgba(16,185,129,0.3);">
                  <span>✓</span> ${isImmersion ? 'PASSED' : 'ĐÃ ĐẠT'}
                </div>
              ` : `
                <div style="background:#F1F5F9; color:#64748B; border:1px solid #CBD5E1; font-size:12px; font-weight:700; padding:6px 14px; border-radius:20px;">
                  ${isImmersion ? 'IN PROGRESS' : 'ĐANG THỰC HIỆN'}
                </div>
              `}
            </div>
          </div>
        </div>

        <!-- 2.5D Interactive Simulation Canvas Viewport -->
        <div class="card" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:16px; padding:18px 12px; margin-bottom:18px; box-shadow:0 4px 16px rgba(0,0,0,0.04); position:relative;">
          ${renderSimulationScene(mIdx, isImmersion, isBridge)}
        </div>

        <!-- Interactive Molecular Toolkit & Action Controls -->
        <div class="card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:14px; padding:16px 20px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
            <div style="font-size:13px; font-weight:800; color:#1E293B; text-transform:uppercase; letter-spacing:0.5px;">
              🧰 ${isImmersion ? 'Molecular Toolkit & Interaction' : 'Hộp công cụ Phân tử & Tương tác'}
            </div>
            <div id="lab-live-feedback" style="font-size:13px; font-weight:700;">
              ${LAB_STATE.feedback ? `<span style="color:${LAB_STATE.feedback.pass ? '#059669' : '#DC2626'};">${isImmersion ? LAB_STATE.feedback.messageEn : LAB_STATE.feedback.messageVi}</span>` : ''}
            </div>
          </div>

          <!-- Dynamic Mission Controls -->
          <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            ${renderMissionControls(mIdx, isImmersion, isBridge)}
          </div>
        </div>

        <!-- Bottom Navigation & Completion Bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; padding-top:6px; flex-wrap:wrap; gap:12px;">
          <div style="display:flex; gap:10px;">
            <button type="button" id="btn-lab-prev-m" ${mIdx === 1 ? 'disabled' : ''} style="padding:10px 18px; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; font-weight:700; cursor:${mIdx === 1 ? 'not-allowed' : 'pointer'}; opacity:${mIdx === 1 ? 0.5 : 1};">
              ${isImmersion ? '← Previous Mission' : '← Nhiệm vụ trước'}
            </button>
            <button type="button" id="btn-lab-reset-scene" style="padding:10px 16px; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#64748B; font-weight:600; cursor:pointer;">
              ↻ ${isImmersion ? 'Reset Simulation' : 'Khởi động lại'}
            </button>
          </div>

          <div>
            ${isAllPassed ? `
              <button type="button" id="btn-lab-finish-all" style="padding:11px 26px; border-radius:10px; background:#16A34A; color:#FFFFFF; border:none; font-weight:800; font-size:14px; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.35); transition:transform 0.15s ease;">
                🏆 ${isImmersion ? 'FINISH & PROCEED TO PRACTICE' : 'HOÀN THÀNH & SANG BÀI TẬP'} →
              </button>
            ` : `
              <button type="button" id="btn-lab-next-m" ${!LAB_STATE.missionsCompleted[mIdx] ? 'disabled' : ''} style="padding:10px 22px; border-radius:8px; background:${LAB_STATE.missionsCompleted[mIdx] ? '#2F5BD3' : '#94A3B8'}; color:#FFFFFF; border:none; font-weight:700; cursor:${!LAB_STATE.missionsCompleted[mIdx] ? 'not-allowed' : 'pointer'}; opacity:${!LAB_STATE.missionsCompleted[mIdx] ? 0.6 : 1};">
                ${isImmersion ? 'Next Mission →' : 'Nhiệm vụ tiếp theo →'}
              </button>
            `}
          </div>
        </div>

      </div>
    `;
  }

  // ==========================================================================
  // RENDER DYNAMIC MISSION CONTROLS (TOOLKIT)
  // ==========================================================================
  function renderMissionControls(mIdx, isImmersion, isBridge) {
    switch (mIdx) {
      case 1:
        // Mission 1: Choose between Small vs Large subunit
        return `
          <button type="button" class="btn-lab-action btn-m1-pick" data-pick="small" style="padding:10px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer; display:flex; align-items:center; gap:8px;">
            <span style="font-size:18px;">🔬</span>
            <span>${isImmersion ? 'Small Ribosomal Subunit (40S / 30S)' : 'Tiểu phần nhỏ Ribosome (40S / 30S)'}</span>
          </button>
          <button type="button" class="btn-lab-action btn-m1-pick" data-pick="large" style="padding:10px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer; display:flex; align-items:center; gap:8px;">
            <span style="font-size:18px;">🏢</span>
            <span>${isImmersion ? 'Large Ribosomal Subunit (60S / 50S)' : 'Tiểu phần lớn Ribosome (60S / 50S)'}</span>
          </button>
        `;

      case 2:
        // Mission 2: Choose Initiator tRNA matching AUG
        return `
          <div style="font-size:13px; font-weight:700; color:#334155; margin-right:4px;">
            ${isImmersion ? 'Select tRNA for 5′–AUG–3′:' : 'Chọn tRNA cho codon mở đầu 5′–AUG–3′:'}
          </div>
          <button type="button" class="btn-lab-action btn-m2-trna" data-trna="ala" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            tRNA-Ala (3′–CGU–5′)
          </button>
          <button type="button" class="btn-lab-action btn-m2-trna" data-trna="phe" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            tRNA-Phe (3′–AAA–5′)
          </button>
          <button type="button" class="btn-lab-action btn-m2-trna" data-trna="met" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            tRNA-Met (3′–UAC–5′)
          </button>
        `;

      case 3:
        // Mission 3: Assemble Large Subunit
        return `
          <button type="button" class="btn-lab-action btn-m3-assemble" style="padding:12px 24px; border-radius:10px; background:#2F5BD3; color:#FFFFFF; border:none; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 3px 8px rgba(47,91,211,0.3); display:flex; align-items:center; gap:8px;">
            <span>🏢</span>
            <span>${isImmersion ? 'Assemble Large Subunit (Complete 80S / 70S)' : 'Lắp ráp Tiểu phần lớn (Hoàn thiện Ribosome)'} →</span>
          </button>
        `;

      case 4:
        // Mission 4: Select tRNA-Phe for codon 2 (UUU) and catalyze peptide bond
        if (!LAB_STATE.m4TrnaDocked) {
          return `
            <div style="font-size:13px; font-weight:700; color:#334155; margin-right:4px;">
              ${isImmersion ? 'Recruit tRNA for A-Site Codon 2 [UUU]:' : 'Chọn tRNA cho codon 2 [UUU] tại vị trí A:'}
            </div>
            <button type="button" class="btn-lab-action btn-m4-dock-trna" data-trna="gly" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
              tRNA-Gly (3′–CCA–5′)
            </button>
            <button type="button" class="btn-lab-action btn-m4-dock-trna" data-trna="phe" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
              tRNA-Phe (3′–AAA–5′)
            </button>
            <button type="button" class="btn-lab-action btn-m4-dock-trna" data-trna="ser" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
              tRNA-Ser (3′–AGA–5′)
            </button>
          `;
        } else {
          return `
            <div style="font-size:13px; font-weight:700; color:#059669; margin-right:8px;">
              ✓ ${isImmersion ? 'tRNA-Phe docked in A site!' : 'tRNA-Phe đã vào vị trí A!'}
            </div>
            <button type="button" class="btn-lab-action btn-m4-bond" style="padding:12px 24px; border-radius:10px; background:#DB2777; color:#FFFFFF; border:none; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 3px 8px rgba(219,39,119,0.3); display:flex; align-items:center; gap:8px;">
              <span>⚡</span>
              <span>${isImmersion ? 'Catalyze Peptide Bond (Peptidyl Transferase)' : 'Tạo Liên kết Peptide (Peptidyl Transferase)'} →</span>
            </button>
          `;
        }

      case 5:
        // Mission 5: Translocation
        return `
          <button type="button" class="btn-lab-action btn-m5-translocate" style="padding:12px 24px; border-radius:10px; background:#059669; color:#FFFFFF; border:none; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 3px 8px rgba(5,150,105,0.3); display:flex; align-items:center; gap:8px;">
            <span>⏩</span>
            <span>${isImmersion ? 'Translocate Ribosome 5′ → 3′ (Shift by 1 Codon)' : 'Chuyển vị Ribosome 5′ → 3′ (Dịch 1 Codon)'} →</span>
          </button>
        `;

      case 6:
        // Mission 6: Termination with Release Factor
        if (!LAB_STATE.m6RfBound) {
          return `
            <div style="font-size:13px; font-weight:700; color:#334155; margin-right:4px;">
              ${isImmersion ? 'Stop Codon UAA in A Site:' : 'Codon kết thúc UAA tại vị trí A:'}
            </div>
            <button type="button" class="btn-lab-action btn-m6-rf" data-choice="trna" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
              ${isImmersion ? 'tRNA-Stop (carry amino acid)' : 'tRNA-Stop (mang amino acid)'}
            </button>
            <button type="button" class="btn-lab-action btn-m6-rf" data-choice="rf" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
              ${isImmersion ? 'Release Factor (RF protein)' : 'Yếu tố Giải phóng (Protein RF)'}
            </button>
          `;
        } else {
          return `
            <button type="button" class="btn-lab-action btn-m6-hydrolyze" style="padding:12px 24px; border-radius:10px; background:#DC2626; color:#FFFFFF; border:none; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 3px 8px rgba(220,38,38,0.3); display:flex; align-items:center; gap:8px;">
              <span>✂️</span>
              <span>${isImmersion ? 'Hydrolyze & Release Polypeptide Chain' : 'Thủy phân & Giải phóng Chuỗi Polypeptide'} →</span>
            </button>
          `;
        }

      default:
        return '';
    }
  }

  // ==========================================================================
  // HIGH-DEFINITION 2.5D SVG SIMULATION SCENE
  // ==========================================================================
  function renderSimulationScene(step, isImmersion, isBridge) {
    var showVi = !isImmersion;
    var hasSmSub = step > 1 || (step === 1 && LAB_STATE.m1Docked);
    var hasInitTrna = step > 2 || (step === 2 && LAB_STATE.m2SelectedTrna === 'met') || LAB_STATE.m3Assembled || step >= 3;
    var hasLgSub = step > 3 || (step === 3 && LAB_STATE.m3Assembled) || step >= 4;
    var hasM4Trna = step > 4 || (step === 4 && LAB_STATE.m4TrnaDocked);
    var hasPepBond = step > 4 || (step === 4 && LAB_STATE.m4PeptideBondDone);
    var isShifted = step > 5 || (step === 5 && LAB_STATE.m5Translocated);
    var isTerminated = step === 6 && LAB_STATE.m6PolypeptideReleased;

    // Ribosome horizontal center:
    // - Missions 1 to 4: Centered at Codon 1 (AUG) at x=300 -> P Site (offset 0) aligns with AUG at 300, A Site (offset +115) with UUU at 415, E Site (offset -115) with 185
    // - Mission 5: Translocates by 1 codon (+115) to x=415 -> P Site aligns with UUU at 415, E Site with AUG at 300, A Site with GGU at 530
    // - Mission 6: Reaches termination at x=530 -> A Site aligns with UAA (Stop codon) at 645, P Site with GGU at 530
    var riboX = 300;
    if (step === 5) {
      riboX = LAB_STATE.m5Translocated ? 415 : 300;
    } else if (step >= 6) {
      riboX = 530;
    }

    return `
      <svg viewBox="0 0 880 390" width="100%" height="auto" style="display:block; margin:0 auto; max-width:860px;" role="img" aria-label="Translation 2.5D Simulation">
        <defs>
          <!-- 3D Shading Gradients -->
          <linearGradient id="simLgSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4338CA"/>
            <stop offset="35%" stop-color="#3730A3"/>
            <stop offset="100%" stop-color="#1E1B4B"/>
          </linearGradient>

          <linearGradient id="simSmSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="40%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>

          <linearGradient id="simMrna" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>

          <linearGradient id="trnaMetGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399"/>
            <stop offset="100%" stop-color="#059669"/>
          </linearGradient>

          <linearGradient id="trnaPheGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#A78BFA"/>
            <stop offset="100%" stop-color="#6D28D9"/>
          </linearGradient>

          <radialGradient id="metSphere" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#F472B6"/>
            <stop offset="50%" stop-color="#EC4899"/>
            <stop offset="100%" stop-color="#831843"/>
          </radialGradient>

          <radialGradient id="pheSphere" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#C084FC"/>
            <stop offset="50%" stop-color="#9333EA"/>
            <stop offset="100%" stop-color="#581C87"/>
          </radialGradient>

          <radialGradient id="glySphere" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#67E8F9"/>
            <stop offset="50%" stop-color="#06B6D4"/>
            <stop offset="100%" stop-color="#0E7490"/>
          </radialGradient>

          <linearGradient id="rfGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F87171"/>
            <stop offset="100%" stop-color="#B91C1C"/>
          </linearGradient>

          <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="6" flood-color="#1E1B4B" flood-opacity="0.15"/>
          </filter>
        </defs>

        <!-- Cytoplasm Backdrop Frame -->
        <rect x="5" y="5" width="870" height="380" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <!-- ================================================================ -->
        <!-- 1. LARGE SUBUNIT (60S / 50S) WITH 3 CHAMBERS (E - P - A) -->
        <!-- ================================================================ -->
        ${hasLgSub ? `
          <g id="large-subunit" transform="translate(${riboX}, ${isTerminated ? 55 : 120})" filter="url(#softGlow)" opacity="${isTerminated ? 0.45 : 1}">
            <!-- Main Dome -->
            <ellipse cx="0" cy="0" rx="230" ry="105" fill="url(#simLgSub)"/>
            <text x="0" y="-75" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" letter-spacing="1" filter="drop-shadow(0 1px 3px rgba(0,0,0,0.8))">
              ${isImmersion ? 'LARGE SUBUNIT (60S / 50S) · Peptidyl Transferase Center' : 'TIỂU PHẦN LỚN (60S / 50S) · Trung Tâm Xúc Tác Peptide'}
            </text>

            <!-- 3 Ribosomal Active Sites (Chambers: spaced exactly by codon pitch 115px) -->
            <!-- E Site (Exit, offset -115px) -->
            <g transform="translate(-155, -50)">
              <rect x="0" y="0" width="80" height="145" rx="10" fill="#1E1B4B" opacity="0.45" stroke="#A5B4FC" stroke-width="1.8" stroke-dasharray="4,4"/>
              <text x="40" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#C7D2FE">E SITE</text>
              <text x="40" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#E0E7FF">${isImmersion ? 'Exit' : 'Lối ra'}</text>
              <text x="40" y="85" text-anchor="middle" font-size="8.5" fill="#C7D2FE">${isImmersion ? 'Uncharged' : 'tRNA rỗng'}</text>
              <text x="40" y="98" text-anchor="middle" font-size="8.5" fill="#C7D2FE">${isImmersion ? 'tRNA exits' : 'tách rời'}</text>
            </g>

            <!-- P Site (Peptidyl, offset 0px - Directly holds Initiator tRNA-Met at AUG) -->
            <g transform="translate(-40, -60)">
              <rect x="0" y="0" width="80" height="155" rx="10" fill="#1E1B4B" opacity="0.45" stroke="#FDE047" stroke-width="2.5"/>
              <text x="40" y="24" text-anchor="middle" font-size="16" font-weight="900" fill="#FDE047">P SITE</text>
              <text x="40" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#FEF08A">${isImmersion ? 'Peptidyl' : 'Mang chuỗi'}</text>
              <text x="40" y="85" text-anchor="middle" font-size="8.5" fill="#FEF08A">${isImmersion ? 'Holds Initiator tRNA' : 'Giữ tRNA mở đầu /'}</text>
              <text x="40" y="98" text-anchor="middle" font-size="8.5" fill="#FEF08A">${isImmersion ? 'at AUG Codon' : 'tại codon AUG'}</text>
            </g>

            <!-- A Site (Aminoacyl, offset +115px - Aligned over Codon 2 UUU) -->
            <g transform="translate(75, -50)">
              <rect x="0" y="0" width="80" height="145" rx="10" fill="#1E1B4B" opacity="0.45" stroke="#60A5FA" stroke-width="2"/>
              <text x="40" y="24" text-anchor="middle" font-size="15" font-weight="900" fill="#93C5FD">A SITE</text>
              <text x="40" y="42" text-anchor="middle" font-size="9.5" font-weight="700" fill="#DBEAFE">${isImmersion ? 'Aminoacyl' : 'Tiếp nhận'}</text>
              <text x="40" y="85" text-anchor="middle" font-size="8.5" fill="#93C5FD">${isImmersion ? 'Incoming' : 'Đón nhận'}</text>
              <text x="40" y="98" text-anchor="middle" font-size="8.5" fill="#93C5FD">${isImmersion ? 'aa-tRNA / RF' : 'aa-tRNA mới / RF'}</text>
            </g>
          </g>
        ` : ''}

        <!-- ================================================================ -->
        <!-- 2. SMALL SUBUNIT (40S / 30S) — Placed under mRNA with zero overlap -->
        <!-- ================================================================ -->
        ${hasSmSub ? `
          <g id="small-subunit" transform="translate(${riboX}, ${isTerminated ? 360 : 315})" filter="url(#softGlow)" opacity="${isTerminated ? 0.45 : 1}">
            <ellipse cx="0" cy="0" rx="205" ry="34" fill="url(#simSmSub)"/>
            <text x="0" y="6" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFFFFF" letter-spacing="0.5">
              ${isImmersion ? 'SMALL SUBUNIT (40S / 30S) · Decoding Groove' : 'TIỂU PHẦN NHỎ (40S / 30S) · Rãnh Định Vị Mã'}
            </text>
          </g>
        ` : `
          <!-- Ghost Slot for Small Subunit in Mission 1 -->
          <g transform="translate(300, 315)">
            <rect x="-160" y="-18" width="320" height="36" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2" stroke-dasharray="6,4"/>
            <text x="0" y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#2563EB">
              ${isImmersion ? '📍 Dock Small Subunit at 5′–AUG' : '📍 Đặt Tiểu Phần Nhỏ vào vị trí mở đầu 5′–AUG'}
            </text>
          </g>
        `}

        <!-- ================================================================ -->
        <!-- 3. mRNA STRAND (Single-stranded 5′ → 3′ Ribbon on top of subunits) -->
        <!-- ================================================================ -->
        <g id="mrna-track">
          <!-- 5′ Cap Structure -->
          <rect x="25" y="222" width="58" height="32" rx="8" fill="#10B981" filter="url(#softGlow)"/>
          <text x="54" y="242" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">5′ CAP</text>

          <!-- mRNA Backbone Ribbon -->
          <rect x="80" y="228" width="700" height="20" rx="5" fill="url(#simMrna)"/>
          <text x="95" y="242" font-size="10" font-weight="900" fill="#FFFFFF">5′</text>
          <text x="770" y="242" text-anchor="end" font-size="10" font-weight="900" fill="#FFFFFF">3′</text>

          <!-- 3′ Poly-A Tail -->
          <g transform="translate(780, 223)">
            <rect x="0" y="0" width="75" height="30" rx="6" fill="#FDE68A" stroke="#F59E0B" stroke-width="1.5"/>
            <text x="37" y="19" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">Poly-A Tail</text>
          </g>

          <!-- Codons on mRNA (Uniform pitch 115px: Centers at 300, 415, 530, 645) -->
          <!-- Codon 1: AUG (Start) Center at 300 -->
          <g transform="translate(258, 216)">
            <rect x="0" y="0" width="84" height="44" rx="6" fill="#1E293B" stroke="#FDE047" stroke-width="2.2"/>
            <text x="42" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FDE047">AUG</text>
            <text x="42" y="38" text-anchor="middle" font-size="8.5" font-weight="800" fill="#A5B4FC">${isImmersion ? 'START (Met)' : 'Mở đầu (Met)'}</text>
          </g>

          <!-- Codon 2: UUU (Phe) Center at 415 -->
          <g transform="translate(373, 216)">
            <rect x="0" y="0" width="84" height="44" rx="6" fill="#1E293B" stroke="#A78BFA" stroke-width="1.8"/>
            <text x="42" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#E0E7FF">UUU</text>
            <text x="42" y="38" text-anchor="middle" font-size="8.5" font-weight="800" fill="#C4B5FD">${isImmersion ? 'Codon 2 (Phe)' : 'Codon 2 (Phe)'}</text>
          </g>

          <!-- Codon 3: GGU (Gly) Center at 530 -->
          <g transform="translate(488, 216)">
            <rect x="0" y="0" width="84" height="44" rx="6" fill="#1E293B" stroke="#67E8F9" stroke-width="1.8"/>
            <text x="42" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#E0E7FF">GGU</text>
            <text x="42" y="38" text-anchor="middle" font-size="8.5" font-weight="800" fill="#A5F3FC">${isImmersion ? 'Codon 3 (Gly)' : 'Codon 3 (Gly)'}</text>
          </g>

          <!-- Codon 4: UAA (Stop) Center at 645 -->
          <g transform="translate(603, 216)">
            <rect x="0" y="0" width="84" height="44" rx="6" fill="#450A0A" stroke="#EF4444" stroke-width="2"/>
            <text x="42" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FCA5A5">UAA</text>
            <text x="42" y="38" text-anchor="middle" font-size="8.5" font-weight="800" fill="#F87171">${isImmersion ? 'STOP' : 'Kết thúc'}</text>
          </g>
        </g>

        <!-- ================================================================ -->
        <!-- 4. INITIATOR tRNA & ELONGATION tRNA COMPLEXES -->
        <!-- ================================================================ -->
        <!-- Initiator tRNA seated at AUG (Center x=300: In P SITE during Initiation, shifts to E SITE upon translocation) -->
        ${hasInitTrna && !isTerminated ? `
          <g id="trna-initiator" transform="translate(300, ${isShifted ? 130 : 145})" filter="url(#softGlow)" opacity="${isShifted ? 0.75 : 1}">
            <!-- Stem / L-shaped Body -->
            <path d="M-12,42 C-12,15 -7,10 -7,-12 C-7,-22 7,-22 7,-12 C7,10 12,15 12,42 Z" fill="url(#trnaMetGrad)" stroke="#047857" stroke-width="1.8"/>

            <!-- Anticodon loop at bottom -->
            <rect x="-24" y="42" width="48" height="18" rx="4" fill="#065F46" stroke="#34D399" stroke-width="1.5"/>
            <text x="0" y="55" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">3′–UAC–5′</text>

            <!-- Base-pairing Hydrogen Bonds lines to AUG -->
            ${!isShifted ? `
              <line x1="-12" y1="60" x2="-12" y2="71" stroke="#10B981" stroke-width="2" stroke-dasharray="3,2"/>
              <line x1="0" y1="60" x2="0" y2="71" stroke="#10B981" stroke-width="2" stroke-dasharray="3,2"/>
              <line x1="12" y1="60" x2="12" y2="71" stroke="#10B981" stroke-width="2" stroke-dasharray="3,2"/>
            ` : ''}

            <!-- Methionine Sphere at CCA-3′ end (Only present before peptide bond formation) -->
            ${!hasPepBond ? `
              <circle cx="0" cy="-30" r="16" fill="url(#metSphere)" stroke="#DB2777" stroke-width="2"/>
              <text x="0" y="-25" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Met</text>
            ` : ''}

            <!-- E-site exit flag upon translocation -->
            ${isShifted ? `
              <g transform="translate(0, -32)">
                <rect x="-35" y="-10" width="70" height="20" rx="4" fill="#EF4444" opacity="0.9"/>
                <text x="0" y="4" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">↑ EXIT (E)</text>
              </g>
            ` : ''}
          </g>
        ` : ''}

        <!-- Mission 4: tRNA-Phe docking into A site (Center x=415: In A SITE during M4, becomes P SITE upon translocation) -->
        ${hasM4Trna && !isTerminated ? `
          <g id="trna-codon2" transform="translate(415, 145)" filter="url(#softGlow)">
            <!-- Stem / L-shaped Body -->
            <path d="M-12,42 C-12,15 -7,10 -7,-12 C-7,-22 7,-22 7,-12 C7,10 12,15 12,42 Z" fill="url(#trnaPheGrad)" stroke="#5B21B6" stroke-width="1.8"/>

            <!-- Anticodon loop at bottom -->
            <rect x="-24" y="42" width="48" height="18" rx="4" fill="#5B21B6" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="0" y="55" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">3′–AAA–5′</text>

            <!-- Base-pairing Hydrogen Bonds lines to UUU -->
            <line x1="-12" y1="60" x2="-12" y2="71" stroke="#8B5CF6" stroke-width="2" stroke-dasharray="3,2"/>
            <line x1="0" y1="60" x2="0" y2="71" stroke="#8B5CF6" stroke-width="2" stroke-dasharray="3,2"/>
            <line x1="12" y1="60" x2="12" y2="71" stroke="#8B5CF6" stroke-width="2" stroke-dasharray="3,2"/>

            <!-- Phenylalanine Sphere -->
            <circle cx="0" cy="-30" r="16" fill="url(#pheSphere)" stroke="#7C3AED" stroke-width="2"/>
            <text x="0" y="-25" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Phe</text>

            <!-- Dipeptide chain formed (Met linked to Phe) -->
            ${hasPepBond ? `
              <!-- Peptide Bond Rod -->
              <rect x="-42" y="-34" width="30" height="8" rx="3" fill="#FDE047" stroke="#D97706" stroke-width="1.5"/>
              <text x="-27" y="-40" text-anchor="middle" font-size="8" font-weight="900" fill="#D97706">–CO–NH–</text>

              <!-- Met attached to Phe -->
              <circle cx="-56" cy="-30" r="16" fill="url(#metSphere)" stroke="#DB2777" stroke-width="2"/>
              <text x="-56" y="-25" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Met</text>
            ` : ''}
          </g>
        ` : ''}

        <!-- ================================================================ -->
        <!-- 5. MISSION 6: TERMINATION & RELEASE FACTOR -->
        <!-- ================================================================ -->
        ${LAB_STATE.m6RfBound ? `
          <!-- Release Factor docked in A site over UAA (Center x=645) -->
          <g id="release-factor" transform="translate(645, ${isTerminated ? 180 : 160})" filter="url(#softGlow)">
            <path d="M-22,35 C-22,0 -14,-15 0,-25 C14,-15 22,0 22,35 Z" fill="url(#rfGrad)" stroke="#991B1B" stroke-width="2"/>
            <text x="0" y="-5" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">RELEASE</text>
            <text x="0" y="8" text-anchor="middle" font-size="9" font-weight="900" fill="#FEE2E2">FACTOR</text>
            <text x="0" y="24" text-anchor="middle" font-size="7.5" font-weight="800" fill="#FEF2F2">(RF1 / eRF)</text>
          </g>
        ` : ''}

        <!-- Released Polypeptide Chain -->
        ${isTerminated ? `
          <g id="released-polypeptide" transform="translate(480, 50)" filter="url(#softGlow)">
            <!-- Free Polypeptide chain folding -->
            <path d="M-80,0 Q-40,-30 0,0 T80,0" fill="none" stroke="#FDE047" stroke-width="6" stroke-linecap="round"/>

            <!-- Amino acid spheres -->
            <circle cx="-60" cy="0" r="18" fill="url(#metSphere)" stroke="#BE185D" stroke-width="2"/>
            <text x="-60" y="5" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Met</text>

            <circle cx="0" cy="0" r="18" fill="url(#pheSphere)" stroke="#7C3AED" stroke-width="2"/>
            <text x="0" y="5" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Phe</text>

            <circle cx="60" cy="0" r="18" fill="url(#glySphere)" stroke="#0E7490" stroke-width="2"/>
            <text x="60" y="5" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Gly</text>

            <!-- Banner -->
            <rect x="-140" y="28" width="280" height="26" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.5"/>
            <text x="0" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#065F46">
              ✓ ${isImmersion ? 'Complete Polypeptide Chain Released!' : 'Chuỗi Polypeptide Hoàn Chỉnh Đã Giải Phóng!'}
            </text>
          </g>
        ` : ''}

        <!-- Safe Bottom Status Bar -->
        <g transform="translate(40, 360)">
          <rect x="0" y="0" width="800" height="20" rx="6" fill="#F1F5F9"/>
          <text x="400" y="14" text-anchor="middle" font-size="10.5" font-weight="700" fill="#475569">
            ${isImmersion ?
              '5′ → 3′ Reading Direction · Unambiguous Genetic Code · Codon-Anticodon Complementarity (A-U, G-C)' :
              'Chiều đọc 5′ → 3′ · Nguyên tắc bổ sung Codon – Anticodon (A-U, G-C) · Xúc tác Peptidyl Transferase'
            }
          </text>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // ATTACH VISUAL LAB EVENTS
  // ==========================================================================
  function attachVisualLabEvents(containerEl) {
    var root = containerEl || document.getElementById('translation-lab-root');
    if (!root) return;

    var rawMode = getMode();
    var isImmersion = rawMode === 'immersion';

    // 1. Mission Stepper Tabs
    var missionTabs = root.querySelectorAll('.btn-trans-lab-mission-tab');
    missionTabs.forEach(function(tab) {
      tab.addEventListener('click', function(e) {
        var mNum = parseInt(e.currentTarget.getAttribute('data-mission-num'), 10);
        LAB_STATE.currentMission = mNum;
        LAB_STATE.feedback = null;
        rerenderLab();
      });
    });

    // 2. Mission 1: Small subunit picking
    var m1Btns = root.querySelectorAll('.btn-m1-pick');
    m1Btns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var pick = e.currentTarget.getAttribute('data-pick');
        if (pick === 'small') {
          LAB_STATE.m1Docked = true;
          LAB_STATE.missionsCompleted[1] = true;
          LAB_STATE.feedback = {
            pass: true,
            messageEn: '✓ Correct! Small ribosomal subunit (40S / 30S) locks onto 5′ cap and positions mRNA at AUG start codon.',
            messageVi: '✓ Chính xác! Tiểu phần nhỏ ribosome (40S/30S) bám vào đầu 5′ và định vị đúng codon mở đầu AUG.'
          };
          rerenderLab();
        } else {
          LAB_STATE.feedback = {
            pass: false,
            messageEn: '✗ Incorrect: The large subunit joins ONLY after initiator tRNA binds the small subunit-mRNA complex!',
            messageVi: '✗ Chưa đúng: Tiểu phần lớn chỉ kết hợp sau khi tRNA mở đầu đã khớp với tiểu phần nhỏ và mRNA!'
          };
          rerenderLab();
        }
      });
    });

    // 3. Mission 2: Initiator tRNA matching
    var m2Btns = root.querySelectorAll('.btn-m2-trna');
    m2Btns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var trna = e.currentTarget.getAttribute('data-trna');
        if (trna === 'met') {
          LAB_STATE.m2SelectedTrna = 'met';
          LAB_STATE.missionsCompleted[2] = true;
          LAB_STATE.feedback = {
            pass: true,
            messageEn: '✓ Perfect match! Initiator tRNA with anticodon 3′–UAC–5′ pairs antiparallel with 5′–AUG–3′ carrying Methionine.',
            messageVi: '✓ Tuyệt đối chính xác! tRNA mở đầu có đối mã 3′–UAC–5′ khớp bổ sung với 5′–AUG–3′ mang Methionine.'
          };
          rerenderLab();
        } else {
          LAB_STATE.feedback = {
            pass: false,
            messageEn: trna === 'phe' ?
              '✗ Incorrect: 3′–AAA–5′ pairs with codon UUU, not start codon AUG!' :
              '✗ Incorrect: 3′–CGU–5′ mismatches AUG. Complementary base pairing requires 3′–UAC–5′.',
            messageVi: trna === 'phe' ?
              '✗ Chưa đúng: Đối mã 3′–AAA–5′ khớp với codon UUU, không phải codon mở đầu AUG!' :
              '✗ Chưa đúng: Đối mã 3′–CGU–5′ không khớp với AUG. Nguyên tắc bổ sung đòi hỏi 3′–UAC–5′.'
          };
          rerenderLab();
        }
      });
    });

    // 4. Mission 3: Assemble Large Subunit
    var m3Btn = root.querySelector('.btn-m3-assemble');
    if (m3Btn) {
      m3Btn.addEventListener('click', function() {
        LAB_STATE.m3Assembled = true;
        LAB_STATE.missionsCompleted[3] = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ Large subunit assembled! Initiator tRNA-Met is seated in P site, leaving A site open for codon 2.',
          messageVi: '✓ Đã lắp ráp tiểu phần lớn! tRNA mở đầu nằm đúng vị trí P, vị trí A trống đón nhận codon thứ 2.'
        };
        rerenderLab();
      });
    }

    // 5. Mission 4: A-site docking & Peptide bond
    var m4DockBtns = root.querySelectorAll('.btn-m4-dock-trna');
    m4DockBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var trna = e.currentTarget.getAttribute('data-trna');
        if (trna === 'phe') {
          LAB_STATE.m4TrnaDocked = true;
          LAB_STATE.feedback = {
            pass: true,
            messageEn: '✓ Correct! tRNA-Phe (3′–AAA–5′) matches codon UUU in A site. Now catalyze the peptide bond!',
            messageVi: '✓ Chính xác! tRNA-Phe (3′–AAA–5′) khớp với codon UUU ở vị trí A. Giờ hãy tạo liên kết peptide!'
          };
          rerenderLab();
        } else {
          LAB_STATE.feedback = {
            pass: false,
            messageEn: '✗ Incorrect tRNA: Codon 2 is UUU. Matching anticodon must be 3′–AAA–5′ carrying Phenylalanine (Phe)!',
            messageVi: '✗ Sai tRNA: Codon 2 là UUU. Đối mã tương ứng phải là 3′–AAA–5′ mang Phenylalanine (Phe)!'
          };
          rerenderLab();
        }
      });
    });

    var m4BondBtn = root.querySelector('.btn-m4-bond');
    if (m4BondBtn) {
      m4BondBtn.addEventListener('click', function() {
        LAB_STATE.m4PeptideBondDone = true;
        LAB_STATE.missionsCompleted[4] = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ Peptide bond synthesized! Peptidyl transferase joined Met to Phe, yielding dipeptide Met–Phe.',
          messageVi: '✓ Đã tạo liên kết peptide! Peptidyl transferase nối Met với Phe tạo chuỗi dipeptide Met–Phe.'
        };
        rerenderLab();
      });
    }

    // 6. Mission 5: Translocation
    var m5Btn = root.querySelector('.btn-m5-translocate');
    if (m5Btn) {
      m5Btn.addEventListener('click', function() {
        LAB_STATE.m5Translocated = true;
        LAB_STATE.missionsCompleted[5] = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ Translocation complete! Ribosome shifted 5′ → 3′ by 1 codon: uncharged tRNA exits via E site; peptidyl-tRNA occupies P site; A site is ready.',
          messageVi: '✓ Chuyển vị thành công! Ribosome dịch chuyển 5′ → 3′ đúng 1 codon: tRNA rỗng ra vị trí E rời đi; chuỗi peptidyl-tRNA chiếm vị trí P; vị trí A trống.'
        };
        rerenderLab();
      });
    }

    // 7. Mission 6: Release Factor
    var m6RfBtns = root.querySelectorAll('.btn-m6-rf');
    m6RfBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var choice = e.currentTarget.getAttribute('data-choice');
        if (choice === 'rf') {
          LAB_STATE.m6RfBound = true;
          LAB_STATE.feedback = {
            pass: true,
            messageEn: '✓ Release Factor bound to stop codon UAA in A site! Now click to hydrolyze the completed chain.',
            messageVi: '✓ Yếu tố giải phóng đã gắn vào codon kết thúc UAA tại vị trí A! Nhấp để thủy phân giải phóng chuỗi.'
          };
          rerenderLab();
        } else {
          LAB_STATE.feedback = {
            pass: false,
            messageEn: '✗ No tRNA matches UAA! Stop codons (UAA, UAG, UGA) do not code for amino acids; they recruit Release Factor.',
            messageVi: '✗ Không có tRNA nào khớp với UAA! Các codon dừng không mã hóa amino acid mà tiếp nhận Yếu tố giải phóng.'
          };
          rerenderLab();
        }
      });
    });

    var m6HydroBtn = root.querySelector('.btn-m6-hydrolyze');
    if (m6HydroBtn) {
      m6HydroBtn.addEventListener('click', function() {
        LAB_STATE.m6PolypeptideReleased = true;
        LAB_STATE.missionsCompleted[6] = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '🏆 Translation complete! Polypeptide [Met–Phe–Gly] released into cytoplasm and ribosome subunits dissociated.',
          messageVi: '🏆 Hoàn thành dịch mã! Chuỗi polypeptide [Met–Phe–Gly] được giải phóng và hai tiểu phần ribosome tách rời nhau.'
        };
        rerenderLab();
      });
    }

    // 8. Bottom Stepper Actions
    var btnPrevM = root.querySelector('#btn-lab-prev-m');
    if (btnPrevM) {
      btnPrevM.addEventListener('click', function() {
        if (LAB_STATE.currentMission > 1) {
          LAB_STATE.currentMission--;
          LAB_STATE.feedback = null;
          rerenderLab();
        }
      });
    }

    var btnNextM = root.querySelector('#btn-lab-next-m');
    if (btnNextM) {
      btnNextM.addEventListener('click', function() {
        if (LAB_STATE.currentMission < 6 && LAB_STATE.missionsCompleted[LAB_STATE.currentMission]) {
          LAB_STATE.currentMission++;
          LAB_STATE.feedback = null;
          rerenderLab();
        }
      });
    }

    var btnReset = root.querySelector('#btn-lab-reset-scene');
    if (btnReset) {
      btnReset.addEventListener('click', function() {
        resetLab();
        rerenderLab();
      });
    }

    // 9. Finish Visual Lab
    var btnFinish = root.querySelector('#btn-lab-finish-all');
    if (btnFinish) {
      btnFinish.addEventListener('click', function() {
        if (window.BioBridgeTopicShell && typeof window.BioBridgeTopicShell.completeStage === 'function') {
          window.BioBridgeTopicShell.completeStage('translation', 'visualLab', 71);
        }
        if (typeof window !== 'undefined') {
          window.location.hash = '#/translation/practice-games';
        }
      });
    }
  }

  function rerenderLab() {
    var root = document.getElementById('translation-lab-root');
    if (root) {
      root.outerHTML = renderVisualLabWorkspace('translation');
      attachVisualLabEvents(document.getElementById('translation-lab-root'));
      return;
    }
    var workspace = document.querySelector('.visual-lab-main-workspace') || document.querySelector('.stage-body-content');
    if (workspace) {
      workspace.innerHTML = renderVisualLabWorkspace('translation');
      attachVisualLabEvents(workspace);
    }
  }

  // Global Export
  var TranslationLab = {
    getState: function() { return LAB_STATE; },
    reset: resetLab,
    renderVisualLabWorkspace: renderVisualLabWorkspace,
    attachEvents: attachVisualLabEvents
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeTranslationLab = TranslationLab;
    window.BIOBRIDGE_TOPIC_TRANSLATION_LAB = TranslationLab;
  }
})();
