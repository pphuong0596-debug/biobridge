// ==========================================================================
// BIOBRIDGE — TOPIC 6: GENE REGULATION (ĐIỀU HÒA BIỂU HIỆN GENE)
// INTERACTIVE VISUAL LAB V2: Control the lac Operon
// 6 Missions: Operon Assembly, lacI Placement, No-Lactose OFF State, Inducer Binding, ON Transcription, Reset
// Local-First Zero-Build Vanilla JS | Constitutional Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-regulation';

  var LAB_STATE = {
    currentMission: 1,
    missionsCompleted: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    // Interactive states
    m1OperonAssembled: false,
    m2LacIPlaced: false,
    m3RepressorBound: false,
    m4InducerBound: false,
    m5Transcribed: false,
    m6ResetDone: false,
    feedback: null
  };

  var MISSIONS = [
    {
      num: 1,
      titleEn: 'Mission 1: Assemble the lac Operon Unit',
      titleVi: 'Nhiệm vụ 1: Lắp ráp các thành phần của Operon Lac',
      instructionEn: 'Position the core components of the operon in the correct linear 5′ → 3′ order: Promoter (P), Operator (O), and structural genes lacZ–lacY–lacA.',
      instructionVi: 'Sắp xếp các thành phần cốt lõi của operon theo đúng trật tự 5′ → 3′: Vùng khởi động (P), Vùng vận hành (O), và các gene cấu trúc lacZ–lacY–lacA.',
      guideEn: 'An operon is a functional cluster of genes sharing a single promoter and a single operator switch.',
      guideVi: 'Operon là một cụm gene cấu trúc có chung một vùng khởi động P và một công tắc vận hành O.'
    },
    {
      num: 2,
      titleEn: 'Mission 2: Locate Regulatory Gene lacI Outside the Operon',
      titleVi: 'Nhiệm vụ 2: Xác định vị trí Gene điều hòa lacI ngoài Operon',
      instructionEn: 'Place the regulatory gene lacI in its biologically correct location: upstream and OUTSIDE the lac operon structure.',
      instructionVi: 'Đặt gene điều hòa lacI vào đúng vị trí sinh học: nằm phía trước và TÁCH RỜI ngoài cấu trúc của operon lac.',
      guideEn: 'CONSTITUTIONAL RULE: lacI has its own promoter (P_i) and is NOT part of the lac operon itself.',
      guideVi: 'QUY TẮC BẤT BIẾN: Gene lacI có promoter riêng và KHÔNG thuộc cấu trúc của operon lac.'
    },
    {
      num: 3,
      titleEn: 'Mission 3: Simulate No-Lactose Environment (Operon OFF)',
      titleVi: 'Nhiệm vụ 3: Mô phỏng môi trường không có Lactose (Operon TẮT)',
      instructionEn: 'Express the active repressor from lacI and dock it onto the Operator. Attempt transcription with RNA polymerase.',
      instructionVi: 'Tổng hợp protein ức chế từ gene lacI và gắn vào vùng vận hành Operator. Cho RNA polymerase tiến vào để kiểm tra.',
      guideEn: 'The repressor bound to the operator physically blocks RNA polymerase progression, keeping structural genes completely OFF.',
      guideVi: 'Protein ức chế bám chặt vào operator tạo rào cản ngăn RNA polymerase, giữ các gene cấu trúc ở trạng thái TẮT.'
    },
    {
      num: 4,
      titleEn: 'Mission 4: Add Lactose & Inactivate the Repressor',
      titleVi: 'Nhiệm vụ 4: Thêm Lactose & Bất hoạt Protein ức chế',
      instructionEn: 'Introduce lactose molecules into the cell. Bind the allolactose inducer to the repressor protein.',
      instructionVi: 'Đưa phân tử lactose vào tế bào. Cho chất cảm ứng allolactose liên kết vào protein ức chế.',
      guideEn: 'Allosteric binding changes the repressor conformation, causing it to lose affinity for DNA and detach from the operator.',
      guideVi: 'Liên kết dị lập thể làm biến đổi cấu hình không gian của protein ức chế, khiến nó mất khả năng gắn vào operator và tách rời.'
    },
    {
      num: 5,
      titleEn: 'Mission 5: RNA Polymerase Transcription & Translation (Operon ON)',
      titleVi: 'Nhiệm vụ 5: Phiên mã & Dịch mã tạo Enzyme (Operon BẬT)',
      instructionEn: 'With the operator clear, engage RNA polymerase to transcribe the polycistronic mRNA and synthesize metabolic enzymes.',
      instructionVi: 'Khi operator đã thông thoáng, cho RNA polymerase trượt qua để phiên mã mRNA đa cistron và dịch mã ra các enzyme.',
      guideEn: 'All three structural genes are transcribed together into one single polycistronic mRNA (lacZ, lacY, lacA).',
      guideVi: 'Cả 3 gene cấu trúc được phiên mã đồng thời thành 1 phân tử mARN chung để tổng hợp 3 loại enzyme.'
    },
    {
      num: 6,
      titleEn: 'Mission 6: Lactose Depletion & Operon Auto-Reset',
      titleVi: 'Nhiệm vụ 6: Cạn kiệt Lactose & Tự động Đóng Operon',
      instructionEn: 'Allow synthesized β-galactosidase to digest all lactose. Observe the repressor returning to its active state to rebind the operator.',
      instructionVi: 'Để enzyme β-galactosidase phân giải hết lactose. Quan sát protein ức chế hồi phục cấu hình và bám lại vào operator.',
      guideEn: 'When substrate is exhausted, the operon automatically shuts OFF, preventing wasteful enzyme synthesis and saving ATP.',
      guideVi: 'Khi hết lactose, operon tự động đóng lại, giúp vi khuẩn không lãng phí vật chất và năng lượng ATP.'
    }
  ];

  function getMode() {
    if (window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m) return m.toLowerCase();
    }
    if (window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return (window.PlatformPreferencesStore.getLearningMode() || '').toLowerCase();
    }
    if (window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return window.LearningModeEngine.getCurrentMode();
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

  function markMissionCompleted(mNum) {
    LAB_STATE.missionsCompleted[mNum] = true;
    var st = getTopicState();
    if (!st.visualLab) st.visualLab = {};
    if (!st.visualLab.completedMissions) st.visualLab.completedMissions = [];
    if (st.visualLab.completedMissions.indexOf(mNum) === -1) {
      st.visualLab.completedMissions.push(mNum);
    }
    st.visualLab.labCompleted = Object.values(LAB_STATE.missionsCompleted).every(function(v) { return !!v; });
    if (st.visualLab.labCompleted) {
      if (!st.completedStages) st.completedStages = [];
      if (st.completedStages.indexOf('visualLab') === -1) st.completedStages.push('visualLab');
      st.progress = Math.max(st.progress || 0, 71);
    }
    saveTopicState(st);
  }

  // ==========================================================================
  // MASTER WORKSPACE RENDERER
  // ==========================================================================
  function renderVisualLabWorkspace(topicId) {
    var rawMode = getMode();
    var isImmersion = rawMode === 'immersion';
    var isBridge = rawMode === 'bridge';
    var isScaffold = rawMode === 'scaffold';
    var showVi = !isImmersion;
    var mIdx = LAB_STATE.currentMission;
    var curM = MISSIONS[mIdx - 1];
    var isAllPassed = Object.values(LAB_STATE.missionsCompleted).every(function(v) { return !!v; });

    return `
      <div id="gene-regulation-lab-root" class="visual-lab-shell" style="max-width:960px; margin:0 auto; padding:10px 0;">

        <!-- Mission Progress Stepper Tabs -->
        <div class="card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:14px; padding:12px 16px; margin-bottom:16px; box-shadow:0 2px 8px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div style="font-size:12px; font-weight:800; color:#0F8B8D; text-transform:uppercase; letter-spacing:0.5px;">
              ${isImmersion ? '6-MISSION INTERACTIVE OPERON SIMULATION' : (isBridge ? '6-MISSION INTERACTIVE OPERON SIMULATION · HÀNH TRÌNH 6 NHIỆM VỤ ĐIỀU HÒA OPERON LAC' : '6-MISSION INTERACTIVE OPERON SIMULATION')}
            </div>
            <div style="font-size:12px; font-weight:700; color:#64748B;">
              ${isImmersion ? 'Mastery: ' : (isBridge ? 'Tiến độ: ' : 'Mastery: ')}
              <strong style="color:#0F8B8D;">${Object.values(LAB_STATE.missionsCompleted).filter(Boolean).length}/6</strong>
            </div>
          </div>

          <div style="display:grid; grid-template-columns:repeat(6, 1fr); gap:6px; margin-top:10px;">
            ${MISSIONS.map(function(m) {
              var isPassed = LAB_STATE.missionsCompleted[m.num];
              var isCurrent = LAB_STATE.currentMission === m.num;
              var btnBg = isCurrent ? '#0F8B8D' : (isPassed ? '#E6FFFA' : '#F8FAFC');
              var btnColor = isCurrent ? '#FFFFFF' : (isPassed ? '#0D9488' : '#64748B');
              var btnBorder = isCurrent ? '2px solid #0F8B8D' : (isPassed ? '1px solid #99F6E4' : '1px solid #E2E8F0');

              return `
                <button type="button" class="btn-reg-lab-tab" data-mission-num="${m.num}" style="padding:8px 4px; border-radius:8px; border:${btnBorder}; background:${btnBg}; color:${btnColor}; font-weight:800; font-size:11px; cursor:pointer; text-align:center; transition:all 0.15s ease;">
                  <div>M${m.num}</div>
                  <div style="font-size:9.5px; font-weight:700; opacity:0.9;">${isPassed ? '✓' : (isCurrent ? '●' : '○')}</div>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Mission Briefing Banner -->
        <div class="card" style="background:#FFFFFF; border:1.5px solid #0F8B8D; border-radius:14px; padding:18px 20px; margin-bottom:16px; box-shadow:0 4px 12px rgba(15,139,141,0.06);">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div style="max-width:700px;">
              <span class="badge" style="background:#E6FFFA; color:#0F8B8D; border:1px solid #99F6E4; font-weight:800; font-size:11px; padding:3px 10px; border-radius:12px;">
                MISSION ${curM.num} OF 6
              </span>
              <h2 style="font-size:18px; font-weight:800; color:#0F172A; margin:6px 0 2px;">
                ${isImmersion ? curM.titleEn : (isBridge ? curM.titleEn + ' · ' + curM.titleVi : curM.titleEn)}
              </h2>
              ${isScaffold ? `<div style="font-size:12.5px; font-weight:600; color:#64748B; margin-bottom:4px;">${curM.titleVi}</div>` : ''}

              <p style="font-size:13.5px; color:#334155; line-height:1.6; margin:6px 0 2px;">
                ${isImmersion ? curM.instructionEn : (isBridge ? curM.instructionEn + '<br><span style="font-size:12.5px; color:#0D9488;">' + curM.instructionVi + '</span>' : curM.instructionEn + '<br><span style="font-size:12px; color:#64748B;">(' + curM.instructionVi + ')</span>')}
              </p>
              <div style="margin-top:6px; font-size:12px; color:#065F46; background:#ECFDF5; padding:6px 12px; border-radius:6px; display:inline-block; border:1px solid #A7F3D0;">
                💡 <strong>${isImmersion ? 'Key Insight: ' : (isBridge ? 'Key Insight (Hướng dẫn): ' : 'Key Insight: ')}</strong>${isImmersion ? curM.guideEn : (isBridge ? curM.guideEn + '<br>' + curM.guideVi : curM.guideEn + ' <span style="font-size:11.5px; color:#0D9488;">(' + curM.guideVi + ')</span>')}
              </div>
            </div>

            <!-- Status Pill -->
            <div style="text-align:right;">
              ${LAB_STATE.missionsCompleted[mIdx] ? `
                <div style="background:#10B981; color:#FFFFFF; font-size:12px; font-weight:800; padding:6px 16px; border-radius:20px; display:inline-flex; align-items:center; gap:6px;">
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

        <!-- 2.5D Simulation Viewport -->
        <div class="card" style="background:#FFFFFF; border:1.5px solid #CBD5E1; border-radius:16px; padding:18px 12px; margin-bottom:18px; box-shadow:0 4px 16px rgba(0,0,0,0.04); position:relative;">
          ${renderLabScene(mIdx, isImmersion, isBridge)}
        </div>

        <!-- Molecular Toolkit & Dynamic Controls -->
        <div class="card" style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:14px; padding:16px 20px; margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:10px;">
            <div style="font-size:13px; font-weight:800; color:#1E293B; text-transform:uppercase; letter-spacing:0.5px;">
              🧰 ${isImmersion ? 'Molecular Toolkit & Interaction' : 'Hộp công cụ Phân tử & Tương tác'}
            </div>
            <div id="lab-live-feedback" style="font-size:13px; font-weight:700;">
              ${LAB_STATE.feedback ? `<span style="color:${LAB_STATE.feedback.pass ? '#059669' : '#DC2626'};">${isImmersion ? LAB_STATE.feedback.messageEn : LAB_STATE.feedback.messageVi}</span>` : ''}
            </div>
          </div>

          <!-- Dynamic Controls -->
          <div style="display:flex; gap:12px; align-items:center; flex-wrap:wrap;">
            ${renderLabControls(mIdx, isImmersion, isBridge)}
          </div>
        </div>

        <!-- Bottom Navigation -->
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
              <button type="button" id="btn-lab-finish-all" style="padding:11px 26px; border-radius:10px; background:#16A34A; color:#FFFFFF; border:none; font-weight:800; font-size:14px; cursor:pointer; box-shadow:0 4px 12px rgba(22,163,74,0.35);">
                🏆 ${isImmersion ? 'FINISH & PROCEED TO PRACTICE' : 'HOÀN THÀNH & SANG BÀI TẬP'} →
              </button>
            ` : `
              <button type="button" id="btn-lab-next-m" ${!LAB_STATE.missionsCompleted[mIdx] ? 'disabled' : ''} style="padding:10px 22px; border-radius:8px; background:${LAB_STATE.missionsCompleted[mIdx] ? '#0F8B8D' : '#94A3B8'}; color:#FFFFFF; border:none; font-weight:700; cursor:${!LAB_STATE.missionsCompleted[mIdx] ? 'not-allowed' : 'pointer'}; opacity:${!LAB_STATE.missionsCompleted[mIdx] ? 0.6 : 1};">
                ${isImmersion ? 'Next Mission →' : 'Nhiệm vụ tiếp theo →'}
              </button>
            `}
          </div>
        </div>

      </div>
    `;
  }

  // ==========================================================================
  // DYNAMIC MISSION CONTROLS (NO GIVEAWAYS / NO PRE-COLORED SPOILERS)
  // ==========================================================================
  function renderLabControls(mIdx, isImmersion, isBridge) {
    switch (mIdx) {
      case 1:
        // Mission 1: Assemble Operon
        return `
          <button type="button" class="btn-lab-action btn-m1-assemble" style="padding:10px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            🧩 ${isImmersion ? 'Assemble Operon: Promoter (P) - Operator (O) - lacZ - lacY - lacA' : 'Lắp ráp Operon: Vùng P - Vùng O - lacZ - lacY - lacA'}
          </button>
        `;

      case 2:
        // Mission 2: Place lacI
        return `
          <div style="font-size:13px; font-weight:700; color:#334155; margin-right:4px;">
            ${isImmersion ? 'Position lacI Gene:' : 'Chọn vị trí đặt gene lacI:'}
          </div>
          <button type="button" class="btn-lab-action btn-m2-place" data-choice="inside" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            ${isImmersion ? 'Inside Operon (after lacA)' : 'Bên trong operon (sau lacA)'}
          </button>
          <button type="button" class="btn-lab-action btn-m2-place" data-choice="outside" style="padding:10px 16px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            ${isImmersion ? 'Upstream Outside Operon (with own promoter P_i)' : 'Phía trước và Ngoài operon (với promoter P_i riêng)'}
          </button>
        `;

      case 3:
        // Mission 3: No-Lactose OFF state
        if (!LAB_STATE.m3RepressorBound) {
          return `
            <button type="button" class="btn-lab-action btn-m3-express" style="padding:10px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
              🔒 ${isImmersion ? 'Express Repressor & Dock to Operator' : 'Tổng hợp Protein ức chế & Gắn vào Operator'}
            </button>
          `;
        } else {
          return `
            <div style="font-size:13px; font-weight:700; color:#DC2626; margin-right:6px;">
              🔒 ${isImmersion ? 'Repressor locked on Operator!' : 'Protein ức chế đã khóa Operator!'}
            </div>
            <button type="button" class="btn-lab-action btn-m3-attempt-pol" style="padding:10px 18px; border-radius:8px; background:#EA580C; color:#FFFFFF; border:none; font-weight:800; font-size:12.5px; cursor:pointer;">
              ⚡ ${isImmersion ? 'Test RNA Polymerase Transcription' : 'Thử đưa RNA Polymerase vào phiên mã'} →
            </button>
          `;
        }

      case 4:
        // Mission 4: Add Lactose & Bind Inducer
        return `
          <button type="button" class="btn-lab-action btn-m4-add-lactose" style="padding:10px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            🥛 ${isImmersion ? 'Add Environmental Lactose' : 'Bơm Lactose vào môi trường tế bào'}
          </button>
          <button type="button" class="btn-lab-action btn-m4-bind-inducer" style="padding:10px 18px; border-radius:8px; border:1.5px solid #CBD5E1; background:#FFFFFF; color:#1E293B; font-weight:700; font-size:12.5px; cursor:pointer;">
            ✨ ${isImmersion ? 'Bind Allolactose Inducer to Repressor' : 'Gắn Chất cảm ứng Allolactose vào Protein ức chế'}
          </button>
        `;

      case 5:
        // Mission 5: RNA Pol Transcription
        return `
          <button type="button" class="btn-lab-action btn-m5-transcribe" style="padding:12px 24px; border-radius:10px; background:#0F8B8D; color:#FFFFFF; border:none; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 3px 8px rgba(15,139,141,0.3); display:flex; align-items:center; gap:8px;">
            <span>⏩</span>
            <span>${isImmersion ? 'Glide RNA Polymerase & Transcribe Operon' : 'Cho RNA Polymerase trượt qua & Phiên mã Operon'} →</span>
          </button>
        `;

      case 6:
        // Mission 6: Lactose Depletion & Reset
        return `
          <button type="button" class="btn-lab-action btn-m6-deplete" style="padding:12px 24px; border-radius:10px; background:#16A34A; color:#FFFFFF; border:none; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 3px 8px rgba(22,163,74,0.3); display:flex; align-items:center; gap:8px;">
            <span>🔄</span>
            <span>${isImmersion ? 'Digest All Lactose & Reset Operon to OFF' : 'Phân giải hết Lactose & Tự động Đóng Operon'} →</span>
          </button>
        `;

      default:
        return '';
    }
  }

  // ==========================================================================
  // HIGH-DEFINITION 2.5D SIMULATION SCENE
  // ==========================================================================
  function renderLabScene(step, isImmersion, isBridge) {
    var hasOperon = step > 1 || (step === 1 && LAB_STATE.m1OperonAssembled);
    var hasLacI = step > 2 || (step === 2 && LAB_STATE.m2LacIPlaced) || step >= 3;
    var hasRepLocked = (step === 3 && LAB_STATE.m3RepressorBound) || (step === 6 && LAB_STATE.m6ResetDone);
    var hasPolBlocked = step === 3 && LAB_STATE.missionsCompleted[3];
    var hasInducer = step >= 4 && LAB_STATE.m4InducerBound;
    var isTranscribing = step >= 5 && LAB_STATE.m5Transcribed;
    var isDepleted = step === 6 && LAB_STATE.m6ResetDone;

    return `
      <svg viewBox="0 0 900 360" width="100%" height="auto" style="display:block; margin:0 auto; max-width:880px;" role="img" aria-label="Operon Simulation Scene">
        <defs>
          <linearGradient id="labDna" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#E2E8F0"/>
            <stop offset="50%" stop-color="#CBD5E1"/>
            <stop offset="100%" stop-color="#E2E8F0"/>
          </linearGradient>

          <linearGradient id="labLacI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C084FC"/>
            <stop offset="100%" stop-color="#7E22CE"/>
          </linearGradient>

          <linearGradient id="labPromoter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>

          <linearGradient id="labOperator" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>

          <linearGradient id="labGenes" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399"/>
            <stop offset="100%" stop-color="#047857"/>
          </linearGradient>

          <linearGradient id="labRnaPol" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </linearGradient>

          <linearGradient id="labRepActive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#EF4444"/>
            <stop offset="100%" stop-color="#991B1B"/>
          </linearGradient>

          <linearGradient id="labRepInactive" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FCA5A5"/>
            <stop offset="100%" stop-color="#F87171"/>
          </linearGradient>

          <radialGradient id="labLactose" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FEF08A"/>
            <stop offset="50%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#B45309"/>
          </radialGradient>

          <filter id="labGlow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.15"/>
          </filter>
        </defs>

        <!-- Cytoplasm Viewport Backdrop -->
        <rect x="5" y="5" width="890" height="350" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <!-- Continuous Bacterial DNA Ribbon -->
        <rect x="20" y="160" width="860" height="18" rx="4" fill="url(#labDna)" stroke="#94A3B8" stroke-width="1.5"/>

        <!-- ================================================================ -->
        <!-- 1. REGULATORY GENE lacI (OUTSIDE OPERON) -->
        <!-- ================================================================ -->
        ${hasLacI ? `
          <g id="reg-gene-lacI" transform="translate(45, 138)" filter="url(#labGlow)">
            <rect x="0" y="0" width="115" height="58" rx="8" fill="url(#labLacI)" stroke="#6B21A8" stroke-width="1.5"/>
            <text x="57.5" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacI</text>
            <text x="57.5" y="40" text-anchor="middle" font-size="8.5" font-weight="800" fill="#F3E8FF">
              ${isImmersion ? 'Regulatory Gene' : 'Gene điều hòa'}
            </text>
            <text x="57.5" y="51" text-anchor="middle" font-size="7.5" fill="#E9D5FF">
              ${isImmersion ? 'Own Promoter (P_i)' : 'Promoter P_i riêng'}
            </text>
          </g>
        ` : `
          <!-- Ghost Slot for lacI in Mission 2 -->
          <g transform="translate(45, 138)">
            <rect x="0" y="0" width="115" height="58" rx="8" fill="#FAF5FF" stroke="#A855F7" stroke-width="2" stroke-dasharray="6,4"/>
            <text x="57.5" y="32" text-anchor="middle" font-size="10.5" font-weight="800" fill="#7E22CE">
              ${isImmersion ? '📍 Upstream lacI Slot' : '📍 Vị trí Gene lacI'}
            </text>
          </g>
        `}

        <!-- Distinct Separation Marker -->
        <line x1="185" y1="120" x2="185" y2="215" stroke="#94A3B8" stroke-width="2" stroke-dasharray="4,4"/>
        <text x="185" y="112" text-anchor="middle" font-size="9" font-weight="900" fill="#64748B">
          ${isImmersion ? 'SEPARATE' : 'RANH GIỚI'}
        </text>

        <!-- ================================================================ -->
        <!-- 2. lac OPERON UNIT (P - O - lacZ - lacY - lacA) -->
        <!-- ================================================================ -->
        ${hasOperon ? `
          <g id="operon-unit">
            <!-- Operon Bracket Label -->
            <path d="M210,80 L210,75 L545,75 L870,75 L870,80" fill="none" stroke="#0F8B8D" stroke-width="2"/>
            <text x="540" y="70" text-anchor="middle" font-size="11" font-weight="900" fill="#0F8B8D">
              ${isImmersion ? 'lac OPERON PROPER' : 'CỤM OPERON LAC CHÍNH THỨC'}
            </text>

            <!-- Promoter P -->
            <g transform="translate(210, 138)" filter="url(#labGlow)">
              <rect x="0" y="0" width="80" height="58" rx="8" fill="url(#labPromoter)" stroke="#1E40AF" stroke-width="1.5"/>
              <text x="40" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">P</text>
              <text x="40" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#DBEAFE">PROMOTER</text>
              <text x="40" y="51" text-anchor="middle" font-size="8" fill="#BFDBFE">
                ${isImmersion ? 'RNA Pol Binds' : 'Vùng khởi động'}
              </text>
            </g>

            <!-- Operator O -->
            <g transform="translate(300, 138)" filter="url(#labGlow)">
              <rect x="0" y="0" width="80" height="58" rx="8" fill="url(#labOperator)" stroke="#B45309" stroke-width="1.5"/>
              <text x="40" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">O</text>
              <text x="40" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#FEF3C7">OPERATOR</text>
              <text x="40" y="51" text-anchor="middle" font-size="8" fill="#FDE68A">
                ${isImmersion ? 'On/Off Switch' : 'Vùng vận hành'}
              </text>
            </g>

            <!-- Structural Genes -->
            <g transform="translate(390, 138)" filter="url(#labGlow)">
              <rect x="0" y="0" width="150" height="58" rx="8" fill="url(#labGenes)" stroke="#065F46" stroke-width="1.5"/>
              <text x="75" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacZ</text>
              <text x="75" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#D1FAE5">β-GALACTOSIDASE</text>
              <text x="75" y="51" text-anchor="middle" font-size="8" fill="#A7F3D0">
                ${isImmersion ? 'Cleaves Lactose' : 'Thủy phân lactose'}
              </text>
            </g>

            <g transform="translate(550, 138)" filter="url(#labGlow)">
              <rect x="0" y="0" width="150" height="58" rx="8" fill="url(#labGenes)" stroke="#065F46" stroke-width="1.5"/>
              <text x="75" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacY</text>
              <text x="75" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#D1FAE5">PERMEASE</text>
              <text x="75" y="51" text-anchor="middle" font-size="8" fill="#A7F3D0">
                ${isImmersion ? 'Lactose Transport' : 'Protein màng thấm'}
              </text>
            </g>

            <g transform="translate(710, 138)" filter="url(#labGlow)">
              <rect x="0" y="0" width="150" height="58" rx="8" fill="url(#labGenes)" stroke="#065F46" stroke-width="1.5"/>
              <text x="75" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacA</text>
              <text x="75" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#D1FAE5">TRANSACETYLASE</text>
              <text x="75" y="51" text-anchor="middle" font-size="8" fill="#A7F3D0">
                ${isImmersion ? 'Acetyl Transfer' : 'Chuyển nhóm acetyl'}
              </text>
            </g>
          </g>
        ` : `
          <!-- Ghost Slot for Operon Assembly in Mission 1 -->
          <g transform="translate(210, 138)">
            <rect x="0" y="0" width="650" height="58" rx="8" fill="#F0FDF4" stroke="#10B981" stroke-width="2" stroke-dasharray="8,4"/>
            <text x="325" y="34" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">
              ${isImmersion ? '📍 Assemble lac Operon Units (Promoter, Operator, lacZ, lacY, lacA)' : '📍 Lắp ráp các vùng Operon Lac (P, O, lacZ, lacY, lacA)'}
            </text>
          </g>
        `}

        <!-- ================================================================ -->
        <!-- 3. REPRESSOR PROTEIN DOCKING / DETACHING BEHAVIOR -->
        <!-- ================================================================ -->
        ${hasRepLocked ? `
          <!-- Active Repressor locked firmly to Operator -->
          <g id="repressor-active" transform="translate(315, 75)" filter="url(#labGlow)">
            <path d="M0,0 C0,-14 50,-14 50,0 L50,60 C50,68 0,68 0,60 Z" fill="url(#labRepActive)"/>
            <text x="25" y="24" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">ACTIVE</text>
            <text x="25" y="38" text-anchor="middle" font-size="8" font-weight="900" fill="#FEE2E2">REPRESSOR</text>
            <text x="25" y="52" text-anchor="middle" font-size="7" font-weight="800" fill="#FFFFFF">LOCKED</text>
          </g>
        ` : ''}

        ${hasInducer && !isDepleted ? `
          <!-- Inactive Repressor with Allolactose floating detached -->
          <g id="repressor-inactive" transform="translate(315, 20)" filter="url(#labGlow)">
            <path d="M0,0 C0,-12 50,-12 50,0 L50,42 C50,50 0,50 0,42 Z" fill="url(#labRepInactive)"/>
            <text x="25" y="20" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">INACTIVE</text>
            <text x="25" y="32" text-anchor="middle" font-size="7" font-weight="800" fill="#FFFFFF">DETACHED</text>
            <!-- Allolactose balls docked -->
            <circle cx="-8" cy="22" r="10" fill="url(#labLactose)"/>
            <text x="-8" y="25" text-anchor="middle" font-size="7" font-weight="900" fill="#451A03">Allo</text>
            <circle cx="58" cy="22" r="10" fill="url(#labLactose)"/>
            <text x="58" y="25" text-anchor="middle" font-size="7" font-weight="900" fill="#451A03">Allo</text>
          </g>
        ` : ''}

        <!-- ================================================================ -->
        <!-- 4. RNA POLYMERASE GLIDING OR BLOCKED -->
        <!-- ================================================================ -->
        ${hasPolBlocked ? `
          <!-- RNA Polymerase blocked at Promoter P -->
          <g id="rna-pol-blocked" transform="translate(195, 70)" filter="url(#labGlow)">
            <ellipse cx="45" cy="30" rx="45" ry="28" fill="url(#labRnaPol)"/>
            <text x="45" y="25" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">RNA POLYMERASE</text>
            <text x="45" y="37" text-anchor="middle" font-size="8" font-weight="800" fill="#FFEDD5">BLOCKED BY O</text>
            <!-- Red Barrier Line -->
            <line x1="90" y1="5" x2="90" y2="55" stroke="#DC2626" stroke-width="4"/>
          </g>
        ` : ''}

        ${isTranscribing ? `
          <!-- RNA Polymerase gliding smoothly across genes -->
          <g id="rna-pol-gliding" transform="translate(520, 70)" filter="url(#labGlow)">
            <ellipse cx="45" cy="30" rx="45" ry="28" fill="url(#labRnaPol)"/>
            <text x="45" y="25" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">RNA POLYMERASE</text>
            <text x="45" y="37" text-anchor="middle" font-size="8" font-weight="800" fill="#E0F2FE">TRANSCRIBING →</text>
          </g>

          <!-- Polycistronic mRNA Produced -->
          <g id="polycistronic-mrna" transform="translate(390, 220)" filter="url(#labGlow)">
            <rect x="0" y="0" width="470" height="20" rx="6" fill="#F59E0B"/>
            <text x="235" y="14" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFFFFF">
              ${isImmersion ? 'Polycistronic mRNA (lacZ–lacY–lacA transcript)' : 'Phân tử mARN đa cistron chung (lacZ–lacY–lacA)'}
            </text>
          </g>

          <!-- Synthesized Enzyme Bubbles -->
          <g transform="translate(465, 275)">
            <circle cx="0" cy="0" r="20" fill="#10B981" filter="url(#labGlow)"/>
            <text x="0" y="5" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">β-Gal</text>
          </g>
          <g transform="translate(625, 275)">
            <circle cx="0" cy="0" r="20" fill="#0D9488" filter="url(#labGlow)"/>
            <text x="0" y="5" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">Perm</text>
          </g>
          <g transform="translate(785, 275)">
            <circle cx="0" cy="0" r="20" fill="#0284C7" filter="url(#labGlow)"/>
            <text x="0" y="5" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">Trans</text>
          </g>
        ` : ''}

        <!-- Status Bottom Bar -->
        <g transform="translate(40, 325)">
          <rect x="0" y="0" width="820" height="24" rx="6" fill="#F1F5F9"/>
          <text x="410" y="16" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">
            ${isImmersion ?
              'Operon lac Regulation · Promoter (P) · Operator (O) · Regulatory Gene lacI Outside Operon' :
              'Điều hòa Operon Lac · Vùng Khởi Động (P) · Vùng Vận Hành (O) · Gene Điều Hòa lacI Nằm Ngoài Operon'
            }
          </text>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // EVENT ATTACHMENT
  // ==========================================================================
  function attachVisualLabEvents(containerEl) {
    var root = containerEl || document.getElementById('gene-regulation-lab-root');
    if (!root) return;

    var rawMode = getMode();
    var isImmersion = rawMode === 'immersion';

    // 1. Mission Stepper Tabs
    var tabs = root.querySelectorAll('.btn-reg-lab-tab');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function(e) {
        var mNum = parseInt(e.currentTarget.getAttribute('data-mission-num'), 10);
        LAB_STATE.currentMission = mNum;
        LAB_STATE.feedback = null;
        rerenderLab();
      });
    });

    // 2. Mission 1: Assemble Operon
    var btnM1 = root.querySelector('.btn-m1-assemble');
    if (btnM1) {
      btnM1.addEventListener('click', function() {
        LAB_STATE.m1OperonAssembled = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ Operon assembled: Promoter, Operator, and lacZ–lacY–lacA!',
          messageVi: '✓ Operon đã lắp ráp đúng: Vùng P, Vùng O và các gene lacZ–lacY–lacA!'
        };
        markMissionCompleted(1);
        rerenderLab();
      });
    }

    // 3. Mission 2: Place lacI
    var btnsM2 = root.querySelectorAll('.btn-m2-place');
    btnsM2.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        var choice = e.currentTarget.getAttribute('data-choice');
        if (choice === 'outside') {
          LAB_STATE.m2LacIPlaced = true;
          LAB_STATE.feedback = {
            pass: true,
            messageEn: '✓ Correct! lacI is upstream outside the operon with its own promoter!',
            messageVi: '✓ Chính xác! Gene lacI nằm phía trước ngoài operon và có promoter riêng!'
          };
          markMissionCompleted(2);
        } else {
          LAB_STATE.feedback = {
            pass: false,
            messageEn: '✗ Incorrect: The regulatory gene lacI is NOT part of the operon structure.',
            messageVi: '✗ Chưa đúng: Gene điều hòa lacI KHÔNG thuộc cấu trúc của operon lac.'
          };
        }
        rerenderLab();
      });
    });

    // 4. Mission 3: OFF State Simulation
    var btnM3Express = root.querySelector('.btn-m3-express');
    if (btnM3Express) {
      btnM3Express.addEventListener('click', function() {
        LAB_STATE.m3RepressorBound = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ Repressor synthesized and docked onto Operator O!',
          messageVi: '✓ Protein ức chế đã bám chặt vào Operator O!'
        };
        rerenderLab();
      });
    }

    var btnM3Pol = root.querySelector('.btn-m3-attempt-pol');
    if (btnM3Pol) {
      btnM3Pol.addEventListener('click', function() {
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ RNA Pol is blocked at Operator! Operon remains strictly OFF.',
          messageVi: '✓ RNA Pol bị chặn lại tại Operator! Operon giữ trạng thái TẮT.'
        };
        markMissionCompleted(3);
        rerenderLab();
      });
    }

    // 5. Mission 4: Lactose & Inducer
    var btnM4Lactose = root.querySelector('.btn-m4-add-lactose');
    if (btnM4Lactose) {
      btnM4Lactose.addEventListener('click', function() {
        LAB_STATE.feedback = {
          pass: true,
          messageEn: 'Lactose entered cell; converting into allolactose inducer...',
          messageVi: 'Lactose đã đi vào tế bào; đang chuyển hóa thành chất cảm ứng allolactose...'
        };
        rerenderLab();
      });
    }

    var btnM4Inducer = root.querySelector('.btn-m4-bind-inducer');
    if (btnM4Inducer) {
      btnM4Inducer.addEventListener('click', function() {
        LAB_STATE.m4InducerBound = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ Inducer bound to repressor! Repressor altered shape and detached from Operator!',
          messageVi: '✓ Chất cảm ứng đã gắn vào repressor! Repressor biến đổi cấu hình và tách khỏi Operator!'
        };
        markMissionCompleted(4);
        rerenderLab();
      });
    }

    // 6. Mission 5: Transcription
    var btnM5Transcribe = root.querySelector('.btn-m5-transcribe');
    if (btnM5Transcribe) {
      btnM5Transcribe.addEventListener('click', function() {
        LAB_STATE.m5Transcribed = true;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ RNA Pol smoothly transcribed polycistronic mRNA! Enzymes synthesized (Operon ON)!',
          messageVi: '✓ RNA Pol đã phiên mã tạo mARN đa cistron! Các enzyme được tổng hợp (Operon BẬT)!'
        };
        markMissionCompleted(5);
        rerenderLab();
      });
    }

    // 7. Mission 6: Lactose Depletion & Reset
    var btnM6Deplete = root.querySelector('.btn-m6-deplete');
    if (btnM6Deplete) {
      btnM6Deplete.addEventListener('click', function() {
        LAB_STATE.m6ResetDone = true;
        LAB_STATE.m4InducerBound = false;
        LAB_STATE.feedback = {
          pass: true,
          messageEn: '✓ All lactose digested! Repressor reverted to active state and re-locked Operator (OFF)!',
          messageVi: '✓ Đã phân giải hết lactose! Repressor hồi phục cấu hình và đóng lại Operator (TẮT)!'
        };
        markMissionCompleted(6);
        rerenderLab();
      });
    }

    // Prev / Next / Reset
    var btnPrev = root.querySelector('#btn-lab-prev-m');
    if (btnPrev) {
      btnPrev.addEventListener('click', function() {
        if (LAB_STATE.currentMission > 1) {
          LAB_STATE.currentMission--;
          LAB_STATE.feedback = null;
          rerenderLab();
        }
      });
    }

    var btnNext = root.querySelector('#btn-lab-next-m');
    if (btnNext) {
      btnNext.addEventListener('click', function() {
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
        resetLabState();
        rerenderLab();
      });
    }

    var btnFinish = root.querySelector('#btn-lab-finish-all');
    if (btnFinish) {
      btnFinish.addEventListener('click', function() {
        var st = getTopicState();
        if (!st.completedStages) st.completedStages = [];
        if (st.completedStages.indexOf('visualLab') === -1) st.completedStages.push('visualLab');
        st.progress = Math.max(st.progress || 0, 71);
        saveTopicState(st);
        if (window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') {
          window.BioBridgeRouter.navigate('#/gene-regulation/practice');
        } else {
          window.location.hash = '#/gene-regulation/practice';
        }
      });
    }
  }

  function resetLabState() {
    LAB_STATE.currentMission = 1;
    LAB_STATE.missionsCompleted = { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false };
    LAB_STATE.m1OperonAssembled = false;
    LAB_STATE.m2LacIPlaced = false;
    LAB_STATE.m3RepressorBound = false;
    LAB_STATE.m4InducerBound = false;
    LAB_STATE.m5Transcribed = false;
    LAB_STATE.m6ResetDone = false;
    LAB_STATE.feedback = null;
  }

  function rerenderLab() {
    var root = document.getElementById('gene-regulation-lab-root');
    if (!root) return;
    var parent = root.parentElement;
    if (parent) {
      parent.innerHTML = renderVisualLabWorkspace(TOPIC_ID);
      attachVisualLabEvents(parent);
    }
  }

  // ==========================================================================
  // MODULE EXPORT
  // ==========================================================================
  var GeneRegulationLab = {
    renderVisualLabWorkspace: renderVisualLabWorkspace,
    renderVisualLab: renderVisualLabWorkspace,
    attachEvents: attachVisualLabEvents,
    attachVisualLabEvents: attachVisualLabEvents,
    getState: function() { return LAB_STATE; },
    reset: resetLabState
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneRegulationLab = GeneRegulationLab;
    window.BIOBRIDGE_TOPIC_GENE_REGULATION_LAB = GeneRegulationLab;
  }
})();
