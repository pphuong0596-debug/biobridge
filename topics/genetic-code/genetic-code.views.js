// ==========================================================================
// BIOBRIDGE — STEP 27E61
// TOPIC 4: GENETIC CODE — 100% REFERENCE UI PARITY VIEWS
// Reuses exact DNA Replication DOM shells, CSS classes, BioBridgeComponents
// Isolated Storage Key: biobridge-genetic-code-state
// Total Minutes: 35 | 8 Canonical Stages + Post-Journey Report
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'genetic-code';
  var STORAGE_KEY = 'biobridge-genetic-code-state';
  var TOTAL_MINUTES = 35;

  var ui = {
    discoverQIdx: 0,
    discoverAnswers: {},
    bioSearch: '',
    selectedTermId: 'geneticCode',
    stage3Shift: 0,
    stage4ActiveProp: 'triplet',
    activePracticeId: null,

    // Practice Activities
    practiceAnswers: {
      codonDecoder: {},
      propertyMatch: {},
      spotError: {}
    },
    practiceChecked: {
      codonDecoder: false,
      propertyMatch: false,
      spotError: false
    },

    // Stage 7: Explain
    explainMode: 'write',
    explainDraft: '',
    explainNotice: '',
    explainScore: null,
    explainChecks: {},

    // Stage 8: Check & Reflect
    fcDraft: {},
    fcChecked: false,
    refDraft: { clearestIdea: '', reviewTarget: '', confidence: '' },
    showFcError: false
  };

  function getPkg() {
    if (typeof window !== 'undefined' && window.BioBridgeTopicRegistry) {
      var p = window.BioBridgeTopicRegistry.get(TOPIC_ID);
      if (p) return p;
    }
    return (typeof window !== 'undefined' && window.BIOBRIDGE_TOPIC_GENETIC_CODE) || null;
  }

  function getMode() {
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return window.LearningModeEngine.getCurrentMode();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return window.PlatformPreferencesStore.getLearningMode();
    }
    return 'scaffold';
  }

  function isReview() {
    if (typeof window === 'undefined') return false;
    var hash = window.location.hash || '';
    return hash.indexOf('review=1') !== -1;
  }

  function loadTopicState() {
    var state = null;
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
      state = window.BioBridgeTopicStateAdapter.load(TOPIC_ID);
    }
    if (!state) {
      try {
        var raw = localStorage.getItem(STORAGE_KEY);
        if (raw) state = JSON.parse(raw);
      } catch (e) {}
    }
    if (!state || typeof state !== 'object') {
      state = { progress: 0, completedStages: [], completed: false, journeyCompleted: false };
    }
    if (!Array.isArray(state.completedStages)) {
      state.completedStages = [];
    }
    return state;
  }

  function saveTopicState(patch) {
    var cur = loadTopicState();
    var next = Object.assign({}, cur, patch);
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
      try {
        window.BioBridgeTopicStateAdapter.save(TOPIC_ID, next);
      } catch (err) {}
    }
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch (e) {}
    return next;
  }

  function markStageComplete(stageId, progressPct) {
    if (isReview()) return; // Never mutate in review mode
    var s = loadTopicState();
    var completedStages = Array.isArray(s.completedStages) ? s.completedStages.slice() : [];
    if (completedStages.indexOf(stageId) === -1) {
      completedStages.push(stageId);
    }
    var newProgress = Math.max(s.progress || 0, progressPct || 0);
    var isJourneyDone = completedStages.length >= 8 || newProgress >= 100;
    saveTopicState({
      completedStages: completedStages,
      progress: newProgress,
      journeyCompleted: isJourneyDone,
      completed: isJourneyDone
    });
  }

  // --------------------------------------------------------------------------
  // 1. LANDING & DASHBOARD & JOURNEY — SHARED DNA REPLICATION SHELLS
  // --------------------------------------------------------------------------
  function renderLanding() {
    return window.BioBridgeComponents.renderTopicHome(TOPIC_ID);
  }

  function renderDashboard() {
    return window.BioBridgeComponents.renderTopicDashboard(TOPIC_ID);
  }

  function renderJourney() {
    return window.BioBridgeComponents.renderTopicJourney(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // 2. STAGE 1 — DISCOVER — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderDiscover() {
    return window.BioBridgeComponents.renderTopicDiscover(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // 3. STAGE 2 — BIOLEXICON — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderBiolexicon() {
    markStageComplete('biolexicon', 24);
    return window.BioBridgeComponents.renderTopicBioLexicon(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // 4. STAGE 3 — CODONS & READING FRAME — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderCodonsReadingFrame() {
    markStageComplete('codonsReadingFrame', 40);
    var mode = (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function')
      ? window.LearningModeEngine.getCurrentMode()
      : (window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function' ? window.BioBridgeState.getLearningMode() : 'scaffold');
    var isImmersion = mode === 'immersion';
    var stageContent = `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1px solid #E2E8F0; padding:24px; box-shadow:0 4px 12px rgba(0,0,0,0.04);">
        <div style="margin-bottom:16px;">
          ${window.BioBridgeGeneticCodeVisuals ? window.BioBridgeGeneticCodeVisuals.renderCodonsReadingFrameVisual(ui.stage3Shift) : ''}
        </div>

        <!-- Interactive Frame Shift Demonstration -->
        <div style="background:#F8FAFC; border-radius:12px; padding:18px; border:1px solid #E2E8F0; margin-bottom:20px;">
          <div style="font-size:13px; font-weight:800; color:#475569; margin-bottom:8px;">
            Interactive: Understanding the Reading Frame
          </div>
          <p style="font-size:13px; color:#475569; margin:0 0 12px;">
            The standard reading frame starts at AUG (Frame 0). What happens if reading shifts by +1 nucleotide?
          </p>
          <div style="display:flex; gap:12px;">
            <button class="btn btn-outline" id="btn-frame-0" style="padding:6px 14px; font-weight:800; ${ui.stage3Shift === 0 ? 'background:#F1F5F9; border-color:#334155; color:#1E293B;' : ''}">Frame 0 (AUG Start)</button>
            <button class="btn btn-outline" id="btn-frame-1" style="padding:6px 14px; font-weight:800; ${ui.stage3Shift === 1 ? 'background:#F1F5F9; border-color:#334155; color:#1E293B;' : ''}">Frame +1 (Shifted)</button>
          </div>
          <div style="margin-top:12px; font-size:12.5px; font-weight:700; color:${ui.stage3Shift === 0 ? '#065F46' : '#991B1B'};">
            ${ui.stage3Shift === 0 ? '✓ In-Frame (Frame 0): Codons AUG-UUU-GGC-UAA are read sequentially without punctuation or overlap.' : '⚠️ Frame Shift (+1): Codons shift to U-GUU-UGG-CUA..., completely altering downstream amino acid sequence and resulting in a premature or missing stop.'}
          </div>
        </div>

        <!-- Key Rule Summary -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px;">
          <div style="padding:14px; background:#F0FDF4; border-radius:10px; border:1px solid #BBF7D0;">
            <div style="font-size:11px; font-weight:800; color:#166534; text-transform:uppercase;">Non-Overlapping Rule</div>
            ${!isImmersion ? `<div style="font-weight:700; font-size:13px; color:#14532D; margin-top:2px;">Mã không gối nhau</div>` : ''}
            <p style="font-size:12px; color:#166534; margin:6px 0 0; line-height:1.4;">Each nucleotide belongs to exactly one codon. Codons are read consecutively 3 nucleotides at a time without sharing bases.</p>
          </div>
          <div style="padding:14px; background:#EFF6FF; border-radius:10px; border:1px solid #BFDBFE;">
            <div style="font-size:11px; font-weight:800; color:#1E40AF; text-transform:uppercase;">No Punctuation Rule</div>
            ${!isImmersion ? `<div style="font-weight:700; font-size:13px; color:#1E3A8A; margin-top:2px;">Mã liên tục, không dấu ngắt</div>` : ''}
            <p style="font-size:12px; color:#1E40AF; margin:6px 0 0; line-height:1.4;">There are no spacer nucleotides between codons. Translation starts strictly at the start codon (AUG) and proceeds uninterrupted until a stop codon.</p>
          </div>
        </div>
      </div>
    `;
    return window.BioBridgeComponents.renderTopicStage3(TOPIC_ID, stageContent);
  }

  // --------------------------------------------------------------------------
  // 5. STAGE 4 — PROPERTIES OF THE GENETIC CODE — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderCodeProperties() {
    markStageComplete('codeProperties', 54);
    var pkg = getPkg();
    var pData = pkg ? pkg.codeProperties : null;
    var props = pData ? pData.properties : [];
    var mode = getMode();
    var showVi = mode !== 'immersion';

    var stageContent = `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1px solid #E2E8F0; padding:24px; box-shadow:0 4px 12px rgba(0,0,0,0.04);">
        <p style="font-size:14px; color:#475569; margin:0 0 20px; line-height:1.5;">
          ${pData ? pData.intro : 'The genetic code exhibits four fundamental universal properties across all living organisms:'}
        </p>

        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
          ${props.map(function(prop) {
            return `
              <div class="card" style="padding:16px; border-radius:12px; border:1.5px solid #E2E8F0; background:#F8FAFC;">
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                  <span style="font-size:11px; font-weight:800; color:#64748B; text-transform:uppercase;">PROPERTY</span>
                  <span style="font-size:11px; font-weight:700; background:#E2E8F0; color:#334155; padding:2px 8px; border-radius:10px;">${prop.latinName || prop.id}</span>
                </div>
                <h3 style="font-size:15px; font-weight:900; color:#0F172A; margin:0 0 4px;">${prop.name}</h3>
                ${showVi && prop.nameVi ? `<div style="font-size:12px; font-weight:700; color:#475569; margin-bottom:6px;">${prop.nameVi}</div>` : ''}
                <p style="font-size:12.5px; color:#334155; margin:0 0 6px; line-height:1.45;">${prop.summary}</p>
                ${showVi && prop.summaryVi ? `<p style="font-size:11.5px; color:#64748B; margin:0 0 8px; line-height:1.45;">${prop.summaryVi}</p>` : ''}
                <div style="font-size:11px; background:#FEF3C7; color:#92400E; padding:4px 8px; border-radius:4px; font-weight:700;">
                  KEY: ${prop.highlight || prop.guard || ''}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;
    return window.BioBridgeComponents.renderTopicStage4(TOPIC_ID, stageContent);
  }

  // --------------------------------------------------------------------------
  // 6. STAGE 5 — VISUAL LAB — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderVisualLab() {
    markStageComplete('visualLab', 71);
    var mode = getMode();
    var labWorkspaceHtml = window.BioBridgeGeneticCodeLab ? window.BioBridgeGeneticCodeLab.renderVisualLabHtml(mode) : '<div>Loading Visual Lab...</div>';
    return window.BioBridgeComponents.renderTopicVisualLab(TOPIC_ID, labWorkspaceHtml);
  }

  // --------------------------------------------------------------------------
  // 7. STAGE 6 — PRACTICE & GAMES — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderActivePracticeActivity(actId) {
    var state = loadTopicState();
    var p = state.practice || {};
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var showVi = mode !== 'immersion';

    var headerHtml = `
      <div class="discover-top-meta-row">
        <div class="discover-breadcrumb">Biology 12 · Molecular Genetics &gt; PRACTICE &amp; GAMES</div>
        <div class="discover-progress-summary">Progress: ${state.progress || 83}% | Stage 6 of 8</div>
      </div>
      <div style="margin-bottom:16px;">
        <button type="button" class="btn btn-secondary btn-back-hub btn-back-hub-inline" id="btn-practice-back-hub" style="font-size:12.5px; font-weight:700;">
          ← BACK TO PRACTICE HUB
        </button>
      </div>
    `;

    var contentHtml = '';

    if (actId === 'codonDecoder') {
      var answers = ui.practiceAnswers.codonDecoder || {};
      var checked = !!ui.practiceChecked.codonDecoder;
      var isQ1Correct = answers.q1 === 'aug';
      var isQ2Correct = answers.q2 === '4';
      var isQ3Correct = answers.q3 === 'uaa';
      var allCorrect = isQ1Correct && isQ2Correct && isQ3Correct;

      contentHtml = `
        <div class="card" style="background:#FFF; border-radius:16px; border:1px solid #E2E8F0; padding:24px; box-shadow:0 4px 12px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="badge" style="background:#ECFDF5; color:#065F46; border:1px solid #A7F3D0; font-weight:800; font-size:11px; padding:3px 10px; border-radius:12px;">ACTIVITY 01 • CODONS</span>
            ${p.codonDecoderCompleted ? '<span style="font-size:12px; font-weight:800; color:#166534;">COMPLETED ✓</span>' : ''}
          </div>
          <h2 style="font-size:19px; font-weight:900; color:#0F172A; margin:0 0 6px;">Codon Decoder Challenge</h2>
          ${showVi ? `<div style="font-size:13px; font-weight:700; color:#475569; margin-bottom:16px;">Thử thách giải mã trình tự Codon</div>` : ''}

          <!-- mRNA sequence card -->
          <div style="background:#0F172A; border-radius:12px; padding:18px; color:#FFF; margin-bottom:20px;">
            <div style="font-size:11px; font-weight:800; color:#94A3B8; text-transform:uppercase; margin-bottom:8px;">Target mRNA Transcript:</div>
            <div style="font-family:monospace; font-size:17px; font-weight:800; letter-spacing:2px; display:flex; flex-wrap:wrap; gap:12px;">
              <span style="color:#A78BFA;">5′–</span>
              <span style="background:#065F46; color:#34D399; padding:2px 8px; border-radius:4px;">AUG</span>
              <span style="background:#1E3A8A; color:#60A5FA; padding:2px 8px; border-radius:4px;">GCU</span>
              <span style="background:#581C87; color:#C084FC; padding:2px 8px; border-radius:4px;">UUU</span>
              <span style="background:#78350F; color:#FBBF24; padding:2px 8px; border-radius:4px;">GGA</span>
              <span style="background:#7F1D1D; color:#F87171; padding:2px 8px; border-radius:4px;">UAA</span>
              <span style="color:#A78BFA;">–3′</span>
            </div>
            <div style="font-size:11.5px; color:#94A3B8; margin-top:10px;">Codon reference: AUG (Met), GCU (Ala), UUU (Phe), GGA (Gly), UAA (Stop)</div>
          </div>

          <!-- Q1 -->
          <div style="margin-bottom:18px; padding:14px; background:#F8FAFC; border-radius:10px; border:1px solid ${checked ? (isQ1Correct ? '#10B981' : '#EF4444') : '#E2E8F0'};">
            <div style="font-size:13px; font-weight:800; color:#1E293B; margin-bottom:4px;">1. Which codon serves as the translation initiation signal?</div>
            ${showVi ? `<div style="font-size:12px; color:#64748B; margin-bottom:8px;">Codon nào đóng vai trò là tín hiệu mở đầu dịch mã?</div>` : ''}
            <div style="display:flex; gap:10px; align-items:center;">
              ${['aug', 'gcu', 'uaa'].map(function(opt) {
                var isSel = answers.q1 === opt;
                var cls = isSel ? (checked ? (opt === 'aug' ? 'btn-success' : 'btn-danger') : 'btn-primary') : 'btn-outline';
                return `<button type="button" class="btn ${cls} gc-prac-opt" data-act="codonDecoder" data-q="q1" data-val="${opt}" style="padding:6px 14px; font-weight:700;">${opt.toUpperCase()}</button>`;
              }).join('')}
              ${checked ? `<span style="font-size:12px; font-weight:700; margin-left:10px; color:${isQ1Correct ? '#059669' : '#DC2626'};">${isQ1Correct ? '✓ Correct: AUG is the universal start codon (codes for Met).' : '✗ Incorrect: AUG is the start codon.'}</span>` : ''}
            </div>
          </div>

          <!-- Q2 -->
          <div style="margin-bottom:18px; padding:14px; background:#F8FAFC; border-radius:10px; border:1px solid ${checked ? (isQ2Correct ? '#10B981' : '#EF4444') : '#E2E8F0'};">
            <div style="font-size:13px; font-weight:800; color:#1E293B; margin-bottom:4px;">2. How many amino acids will this mRNA sequence yield in the resulting polypeptide?</div>
            ${showVi ? `<div style="font-size:12px; color:#64748B; margin-bottom:8px;">Chuỗi polypeptide sinh ra từ mRNA trên sẽ gồm bao nhiêu amino acid?</div>` : ''}
            <div style="display:flex; gap:10px; align-items:center;">
              ${['3', '4', '5'].map(function(opt) {
                var isSel = answers.q2 === opt;
                var cls = isSel ? (checked ? (opt === '4' ? 'btn-success' : 'btn-danger') : 'btn-primary') : 'btn-outline';
                return `<button type="button" class="btn ${cls} gc-prac-opt" data-act="codonDecoder" data-q="q2" data-val="${opt}" style="padding:6px 14px; font-weight:700;">${opt} Amino Acids</button>`;
              }).join('')}
              ${checked ? `<span style="font-size:12px; font-weight:700; margin-left:10px; color:${isQ2Correct ? '#059669' : '#DC2626'};">${isQ2Correct ? '✓ Correct: Exactly 4 amino acids (Met-Ala-Phe-Gly); UAA terminates translation without adding an amino acid.' : '✗ Incorrect: UAA is a stop codon that halts translation without coding for an amino acid (total = 4).'}</span>` : ''}
            </div>
          </div>

          <!-- Q3 -->
          <div style="margin-bottom:20px; padding:14px; background:#F8FAFC; border-radius:10px; border:1px solid ${checked ? (isQ3Correct ? '#10B981' : '#EF4444') : '#E2E8F0'};">
            <div style="font-size:13px; font-weight:800; color:#1E293B; margin-bottom:4px;">3. Which triplet terminates the translation process?</div>
            ${showVi ? `<div style="font-size:12px; color:#64748B; margin-bottom:8px;">Bộ ba nào làm nhiệm vụ kết thúc dịch mã?</div>` : ''}
            <div style="display:flex; gap:10px; align-items:center;">
              ${['gga', 'uaa', 'uuu'].map(function(opt) {
                var isSel = answers.q3 === opt;
                var cls = isSel ? (checked ? (opt === 'uaa' ? 'btn-success' : 'btn-danger') : 'btn-primary') : 'btn-outline';
                return `<button type="button" class="btn ${cls} gc-prac-opt" data-act="codonDecoder" data-q="q3" data-val="${opt}" style="padding:6px 14px; font-weight:700;">${opt.toUpperCase()}</button>`;
              }).join('')}
              ${checked ? `<span style="font-size:12px; font-weight:700; margin-left:10px; color:${isQ3Correct ? '#059669' : '#DC2626'};">${isQ3Correct ? '✓ Correct: UAA is one of 3 stop codons (UAA, UAG, UGA).' : '✗ Incorrect: UAA is the stop codon.'}</span>` : ''}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px;">
            <div>
              ${checked ? (allCorrect ? '<span style="color:#059669; font-weight:800;">✓ Excellent! All 3 questions correct. Stop codon UAA does not code for an amino acid, yielding exactly 4 amino acids (Met-Ala-Phe-Gly).</span>' : '<span style="color:#DC2626; font-weight:800;">⚠️ Check your answers: UAA is a stop codon that halts translation without coding for an amino acid!</span>') : ''}
            </div>
            <div style="display:flex; gap:10px; align-items:center;">
              <button type="button" class="btn btn-primary" id="btn-check-codon-decoder" style="font-weight:800; padding:8px 20px;">
                CHECK ANSWERS
              </button>
              ${allCorrect ? `
                <button type="button" class="btn btn-success" id="btn-next-to-property-match" style="font-weight:800; padding:8px 20px; background:#059669; border-color:#059669; color:#FFF;">
                  NEXT ACTIVITY: Property Match →
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    } else if (actId === 'propertyMatch') {
      var pAnswers = ui.practiceAnswers.propertyMatch || {};
      var pChecked = !!ui.practiceChecked.propertyMatch;

      var pairs = [
        { id: 'triplet', name: 'Triplet code' + (showVi ? ' (Mã bộ ba)' : ''), def: '4³ = 64 codons encode 20 amino acids + 3 stop signals' },
        { id: 'specificity', name: 'Specificity' + (showVi ? ' (Tính đặc hiệu)' : ''), def: '1 codon specifies only 1 amino acid (no ambiguity)' },
        { id: 'degeneracy', name: 'Degeneracy' + (showVi ? ' (Tính thoái hóa)' : ''), def: 'Multiple codons specify the same amino acid' },
        { id: 'universality', name: 'Universality' + (showVi ? ' (Tính phổ biến)' : ''), def: 'Almost all living organisms share the same code' },
        { id: 'nonOverlapping', name: 'Non-overlapping' + (showVi ? ' (Không gối chồng)' : ''), def: 'Each base belongs to strictly 1 codon' },
        { id: 'continuous', name: 'Continuous' + (showVi ? ' (Tính liên tục)' : ''), def: 'Read 3-by-3 from start to stop without punctuation' }
      ];

      var shuffledOptions = [
        { id: 'degeneracy', def: 'Multiple codons specify the same amino acid' + (showVi ? ' (Nhiều codon cùng mã hóa 1 amino acid)' : '') },
        { id: 'nonOverlapping', def: 'Each base belongs to strictly 1 codon' + (showVi ? ' (Mỗi nucleotide thuộc đúng 1 bộ ba, không đọc gối)' : '') },
        { id: 'triplet', def: '4³ = 64 codons encode 20 amino acids + 3 stop signals' + (showVi ? ' (3 nucleotide tạo 1 codon)' : '') },
        { id: 'continuous', def: 'Read 3-by-3 from start to stop without punctuation' + (showVi ? ' (Đọc liên tục từ mở đầu đến kết thúc)' : '') },
        { id: 'specificity', def: '1 codon specifies only 1 amino acid' + (showVi ? ' (1 codon chỉ mã hóa đúng 1 amino acid, không mơ hồ)' : '') },
        { id: 'universality', def: 'Almost all living organisms share the same code' + (showVi ? ' (Gần như toàn bộ sinh giới dùng chung)' : '') }
      ];

      var pCorrectCount = pairs.filter(function(item) { return pAnswers[item.id] === item.id; }).length;
      var pAllCorrect = pChecked && pCorrectCount === pairs.length;

      contentHtml = `
        <div class="card" style="background:#FFF; border-radius:16px; border:1px solid #E2E8F0; padding:24px; box-shadow:0 4px 12px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="badge" style="background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE; font-weight:800; font-size:11px; padding:3px 10px; border-radius:12px;">ACTIVITY 02 • MATCHING</span>
            ${p.propertyMatchCompleted ? '<span style="font-size:12px; font-weight:800; color:#166534;">COMPLETED ✓</span>' : ''}
          </div>
          <h2 style="font-size:19px; font-weight:900; color:#0F172A; margin:0 0 6px;">Property Match</h2>
          ${showVi ? `<div style="font-size:13px; font-weight:700; color:#475569; margin-bottom:16px;">Ghép nối 6 đặc điểm cơ bản của mã di truyền</div>` : ''}

          <div style="display:grid; grid-template-columns:1fr; gap:12px; margin-bottom:20px;">
            ${pairs.map(function(item) {
              var sel = pAnswers[item.id];
              var isOk = pChecked && sel === item.id;
              var isBad = pChecked && sel && sel !== item.id;
              var isMissing = pChecked && !sel;
              return `
                <div style="display:flex; justify-content:space-between; align-items:center; padding:12px 16px; background:${isOk ? '#ECFDF5' : (isBad ? '#FEF2F2' : (isMissing ? '#FFFBEB' : '#F8FAFC'))}; border-radius:8px; border:1px solid ${isOk ? '#10B981' : (isBad ? '#EF4444' : (isMissing ? '#F59E0B' : '#E2E8F0'))};">
                  <div>
                    <div style="font-size:13px; font-weight:800; color:#1E293B;">${item.name}</div>
                    ${isOk ? '<span style="font-size:11px; font-weight:700; color:#059669;">✓ Correct match</span>' : ''}
                    ${isBad ? '<span style="font-size:11px; font-weight:700; color:#DC2626;">✗ Incorrect match</span>' : ''}
                    ${isMissing ? '<span style="font-size:11px; font-weight:700; color:#D97706;">⚠️ Please select an option</span>' : ''}
                  </div>
                  <select class="gc-match-select" data-prop="${item.id}" style="padding:7px 12px; border-radius:6px; font-size:12.5px; border:1px solid ${isOk ? '#10B981' : (isBad ? '#EF4444' : '#CBD5E1')}; max-width:380px;">
                    <option value="">-- Select definition --</option>
                    ${shuffledOptions.map(function(opt) {
                      return `<option value="${opt.id}" ${sel === opt.id ? 'selected' : ''}>${opt.def}</option>`;
                    }).join('')}
                  </select>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px;">
            <div style="font-size:13px; font-weight:800;">
              ${pChecked ? (pAllCorrect ? '<span style="color:#059669;">✓ Outstanding! All 6 core properties matched accurately. Specificity and Degeneracy are completely mastered!</span>' : `<span style="color:#DC2626;">⚠️ You matched ${pCorrectCount}/${pairs.length} correctly. Review the highlighted items in red and adjust your answers.</span>`) : ''}
            </div>
            <div style="display:flex; gap:10px; align-items:center;">
              <button type="button" class="btn btn-primary" id="btn-check-property-match" style="font-weight:800; padding:8px 20px;">
                CHECK MATCHES
              </button>
              ${pAllCorrect ? `
                <button type="button" class="btn btn-success" id="btn-next-to-spot-error" style="font-weight:800; padding:8px 20px; background:#059669; border-color:#059669; color:#FFF;">
                  NEXT ACTIVITY: Spot the Error →
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    } else if (actId === 'spotError') {
      var sAnswers = ui.practiceAnswers.spotError || {};
      var sChecked = !!ui.practiceChecked.spotError;

      var statements = [
        { id: 's1', text: 'Codon AUG only serves as a start signal and does not code for an amino acid.', textVi: 'Codon AUG chỉ có chức năng mở đầu, không mã hóa amino acid nào.', ans: false, reason: 'False: AUG actively encodes the amino acid methionine (or fMet).' },
        { id: 's2', text: 'Codons UAA, UAG, and UGA are stop codons that do not code for any amino acid.', textVi: 'Codon UAA, UAG, UGA là các codon kết thúc, không mã hóa amino acid.', ans: true, reason: 'True: Stop codons signal translation termination without adding amino acids.' },
        { id: 's3', text: 'Degeneracy means that one single codon specifies multiple different amino acids.', textVi: 'Tính thoái hóa nghĩa là một codon có thể mã hóa cho nhiều amino acid khác nhau.', ans: false, reason: 'False: That would be ambiguity. Degeneracy means multiple distinct codons encode the same single amino acid.' },
        { id: 's4', text: 'Codons on mRNA are decoded consecutively in the 5′ to 3′ direction without overlap.', textVi: 'Các codon trên mRNA được dịch mã liên tục theo chiều 5′ → 3′ và không gối chồng.', ans: true, reason: 'True: Translation proceeds uninterrupted 5′ → 3′ in triplets.' }
      ];

      var sCorrectCount = statements.filter(function(st) { return sAnswers[st.id] === st.ans; }).length;
      var sAllCorrect = sChecked && sCorrectCount === statements.length;

      contentHtml = `
        <div class="card" style="background:#FFF; border-radius:16px; border:1px solid #E2E8F0; padding:24px; box-shadow:0 4px 12px rgba(0,0,0,0.04);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span class="badge" style="background:#FFF7ED; color:#C2410C; border:1px solid #FED7AA; font-weight:800; font-size:11px; padding:3px 10px; border-radius:12px;">ACTIVITY 03 • SPOT THE ERROR</span>
            ${p.spotErrorCompleted ? '<span style="font-size:12px; font-weight:800; color:#166534;">COMPLETED ✓</span>' : ''}
          </div>
          <h2 style="font-size:19px; font-weight:900; color:#0F172A; margin:0 0 6px;">Spot the Error</h2>
          ${showVi ? `<div style="font-size:13px; font-weight:700; color:#475569; margin-bottom:16px;">Phát hiện nhận định đúng/sai về mã di truyền</div>` : ''}

          <div style="display:grid; grid-template-columns:1fr; gap:14px; margin-bottom:20px;">
            ${statements.map(function(st) {
              var userAns = sAnswers[st.id];
              var isCorrectChoice = sChecked && userAns === st.ans;
              var isWrongChoice = sChecked && userAns !== undefined && userAns !== st.ans;
              var isMissing = sChecked && userAns === undefined;
              return `
                <div style="padding:14px 18px; background:${isCorrectChoice ? '#ECFDF5' : (isWrongChoice ? '#FEF2F2' : (isMissing ? '#FFFBEB' : '#F8FAFC'))}; border-radius:10px; border:1px solid ${isCorrectChoice ? '#10B981' : (isWrongChoice ? '#EF4444' : (isMissing ? '#F59E0B' : '#E2E8F0'))};">
                  <div style="font-size:13px; font-weight:800; color:#0F172A; margin-bottom:4px;">${st.text}</div>
                  ${showVi ? `<div style="font-size:12px; color:#64748B; margin-bottom:10px;">${st.textVi}</div>` : ''}
                  <div style="display:flex; gap:10px; align-items:center; flex-wrap:wrap;">
                    <button type="button" class="btn ${userAns === true ? (sChecked ? (st.ans === true ? 'btn-success' : 'btn-danger') : 'btn-primary') : 'btn-outline'} gc-spot-btn" data-sid="${st.id}" data-val="true" style="padding:5px 16px; font-weight:800; font-size:12px;">TRUE${showVi ? ' (Đúng)' : ''}</button>
                    <button type="button" class="btn ${userAns === false ? (sChecked ? (st.ans === false ? 'btn-success' : 'btn-danger') : 'btn-primary') : 'btn-outline'} gc-spot-btn" data-sid="${st.id}" data-val="false" style="padding:5px 16px; font-weight:800; font-size:12px;">FALSE${showVi ? ' (Sai)' : ''}</button>
                    ${sChecked ? `<span style="font-size:12px; font-weight:700; margin-left:12px; color:${isCorrectChoice ? '#059669' : '#DC2626'};">${st.reason}</span>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center; border-top:1px solid #E2E8F0; padding-top:16px;">
            <div style="font-size:13px; font-weight:800;">
              ${sChecked ? (sAllCorrect ? '<span style="color:#059669;">✓ Great critical thinking! All 4 statements accurately analyzed and verified.</span>' : `<span style="color:#DC2626;">⚠️ You correctly evaluated ${sCorrectCount}/${statements.length} statements. Re-evaluate the incorrect statements.</span>`) : ''}
            </div>
            <div style="display:flex; gap:10px; align-items:center;">
              <button type="button" class="btn btn-primary" id="btn-check-spot-error" style="font-weight:800; padding:8px 20px;">
                CHECK STATEMENTS
              </button>
              ${sAllCorrect ? `
                <button type="button" class="btn btn-secondary" id="btn-practice-results" style="font-weight:800; padding:8px 18px;">
                  VIEW PRACTICE RESULTS 🏆
                </button>
                <button type="button" class="btn btn-success" id="btn-practice-next-explain" style="font-weight:800; padding:8px 20px; background:#059669; border-color:#059669; color:#FFF;">
                  CONTINUE TO EXPLAIN →
                </button>
              ` : ''}
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="page-container stage-container topic-accent-genetic-code">
        ${headerHtml}
        ${contentHtml}
      </div>
    `;
  }

  function renderPracticeHub() {
    markStageComplete('practiceGames', 85);
    if (ui.activePracticeId) {
      return renderActivePracticeActivity(ui.activePracticeId);
    }
    return window.BioBridgeComponents.renderTopicPracticeHub(TOPIC_ID);
  }

  function renderPracticeResult() {
    return window.BioBridgeComponents.renderPracticeResult(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // 8. STAGE 7 — EXPLAIN — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderExplain() {
    markStageComplete('explain', 94);
    return window.BioBridgeComponents.renderTopicExplain(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // 9. STAGE 8 — CHECK & REFLECT — SHARED DNA REPLICATION SHELL
  // --------------------------------------------------------------------------
  function renderCheckReflect() {
    return window.BioBridgeComponents.renderTopicCheckReflect(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // 10. MY PROGRESS — POST-JOURNEY ANALYTICAL REPORT
  // --------------------------------------------------------------------------
  function renderMyProgress() {
    return window.BioBridgeComponents.renderTopicMyProgress(TOPIC_ID);
  }

  // --------------------------------------------------------------------------
  // EVENT ATTACHMENT
  // --------------------------------------------------------------------------
  function attachViewEvents(viewId) {
    var router = typeof window !== 'undefined' ? window.BioBridgeRouter : null;
    function rerender() {
      if (router && typeof router.renderCurrentRoute === 'function') {
        router.renderCurrentRoute();
      }
    }

    if (viewId === 'discover') {
      if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
        window.BioBridgeViews.attachEvents('discover');
      }
    }

    if (viewId === 'biolexicon') {
      if (window.BioBridgeComponents && typeof window.BioBridgeComponents.attachBioLexiconEvents === 'function') {
        window.BioBridgeComponents.attachBioLexiconEvents(document.getElementById('main-content') || document.body, TOPIC_ID, rerender);
      } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
        window.BioBridgeViews.attachEvents('biolexicon');
      }
    }

    if (viewId === 'codonsReadingFrame') {
      var f0 = document.getElementById('btn-frame-0');
      if (f0) {
        f0.addEventListener('click', function() {
          ui.stage3Shift = 0;
          rerender();
        });
      }
      var f1 = document.getElementById('btn-frame-1');
      if (f1) {
        f1.addEventListener('click', function() {
          ui.stage3Shift = 1;
          rerender();
        });
      }
    }

    if (viewId === 'visualLab') {
      var labContainer = document.querySelector('.visual-lab-main-workspace') || document.querySelector('.visual-lab-container');
      if (labContainer && window.BioBridgeGeneticCodeLab && typeof window.BioBridgeGeneticCodeLab.attachVisualLabEvents === 'function') {
        var onLabRerender = function() {
          var host = document.querySelector('.visual-lab-main-workspace') || document.querySelector('.visual-lab-container');
          if (host && typeof window.BioBridgeGeneticCodeLab.renderVisualLabHtml === 'function') {
            var scrollX = (typeof window !== 'undefined') ? window.scrollX : 0;
            var scrollY = (typeof window !== 'undefined') ? window.scrollY : 0;
            host.innerHTML = window.BioBridgeGeneticCodeLab.renderVisualLabHtml();
            window.BioBridgeGeneticCodeLab.attachVisualLabEvents(host, onLabRerender, function() {
              markStageComplete('visualLab', 71);
            });
            if (typeof window !== 'undefined') {
              window.scrollTo(scrollX, scrollY);
              if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(function() {
                  window.scrollTo(scrollX, scrollY);
                });
              }
            }
          } else {
            rerender();
          }
        };
        window.BioBridgeGeneticCodeLab.attachVisualLabEvents(labContainer, onLabRerender, function() {
          markStageComplete('visualLab', 71);
        });
      }
    }

    if (viewId === 'practice' || viewId === 'practiceResult') {
      // 1. Click cards or buttons in hub to open activity
      var pCards = document.querySelectorAll('.practice-card, [data-open-practice], .practice-card-btn');
      pCards.forEach(function(card) {
        card.addEventListener('click', function(e) {
          var actId = card.getAttribute('data-activity') || card.getAttribute('data-act-id') || card.getAttribute('data-open-practice');
          if (!actId) {
            var parentCard = card.closest('.practice-card');
            if (parentCard) actId = parentCard.getAttribute('data-activity') || parentCard.getAttribute('data-act-id');
          }
          if (actId && (actId === 'codonDecoder' || actId === 'propertyMatch' || actId === 'spotError')) {
            e.preventDefault();
            e.stopPropagation();
            ui.activePracticeId = actId;
            rerender();
          }
        });
      });

      var btnStartPrimary = document.getElementById('btn-start-primary-activity');
      if (btnStartPrimary) {
        btnStartPrimary.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          ui.activePracticeId = 'codonDecoder';
          rerender();
        });
      }

      // 2. Back to hub button
      var btnBackHub = document.getElementById('btn-practice-back-hub') || document.getElementById('btn-back-to-practice-hub') || document.querySelector('.btn-back-hub-inline');
      if (btnBackHub) {
        btnBackHub.addEventListener('click', function() {
          ui.activePracticeId = null;
          if (window.BioBridgeComponents && typeof window.BioBridgeComponents.setActivePracticeActivity === 'function') {
            window.BioBridgeComponents.setActivePracticeActivity(TOPIC_ID, null);
          }
          if (window.BioBridgeViews && typeof window.BioBridgeViews.openPracticeActivity === 'function') {
            window.BioBridgeViews.openPracticeActivity(null, TOPIC_ID);
          } else {
            rerender();
          }
        });
      }

      // 3. Activity 01: Codon Decoder options & check
      var gcPracOpts = document.querySelectorAll('.gc-prac-opt');
      gcPracOpts.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var q = btn.getAttribute('data-q');
          var val = btn.getAttribute('data-val');
          if (!ui.practiceAnswers.codonDecoder) ui.practiceAnswers.codonDecoder = {};
          ui.practiceAnswers.codonDecoder[q] = val;
          ui.practiceChecked.codonDecoder = false;
          rerender();
        });
      });

      var btnCheckCd = document.getElementById('btn-check-codon-decoder');
      if (btnCheckCd) {
        btnCheckCd.addEventListener('click', function() {
          ui.practiceChecked.codonDecoder = true;
          var ans = ui.practiceAnswers.codonDecoder || {};
          if (ans.q1 === 'aug' && ans.q2 === '4' && ans.q3 === 'uaa') {
            var s = loadTopicState();
            if (!s.practice) s.practice = {};
            s.practice.codonDecoderCompleted = true;
            if (!s.practice.completedActivities) s.practice.completedActivities = [];
            if (s.practice.completedActivities.indexOf('codonDecoder') === -1) {
              s.practice.completedActivities.push('codonDecoder');
            }
            saveTopicState({ practice: s.practice });
          }
          rerender();
        });
      }

      var btnNextPm = document.getElementById('btn-next-to-property-match');
      if (btnNextPm) {
        btnNextPm.addEventListener('click', function() {
          ui.activePracticeId = 'propertyMatch';
          rerender();
        });
      }

      // 4. Activity 02: Property Match
      var matchSelects = document.querySelectorAll('.gc-match-select');
      matchSelects.forEach(function(sel) {
        sel.addEventListener('change', function() {
          var prop = sel.getAttribute('data-prop');
          if (!ui.practiceAnswers.propertyMatch) ui.practiceAnswers.propertyMatch = {};
          ui.practiceAnswers.propertyMatch[prop] = sel.value;
          ui.practiceChecked.propertyMatch = false;
          rerender();
        });
      });

      var btnCheckPm = document.getElementById('btn-check-property-match');
      if (btnCheckPm) {
        btnCheckPm.addEventListener('click', function() {
          ui.practiceChecked.propertyMatch = true;
          var pAns = ui.practiceAnswers.propertyMatch || {};
          var propKeys = ['triplet', 'specificity', 'degeneracy', 'universality', 'nonOverlapping', 'continuous'];
          var correctCount = propKeys.filter(function(k) { return pAns[k] === k; }).length;
          if (correctCount === propKeys.length) {
            var s = loadTopicState();
            if (!s.practice) s.practice = {};
            s.practice.propertyMatchCompleted = true;
            if (!s.practice.completedActivities) s.practice.completedActivities = [];
            if (s.practice.completedActivities.indexOf('propertyMatch') === -1) {
              s.practice.completedActivities.push('propertyMatch');
            }
            saveTopicState({ practice: s.practice });
          }
          rerender();
        });
      }

      var btnNextSe = document.getElementById('btn-next-to-spot-error');
      if (btnNextSe) {
        btnNextSe.addEventListener('click', function() {
          ui.activePracticeId = 'spotError';
          rerender();
        });
      }

      // 5. Activity 03: Spot the Error
      var spotBtns = document.querySelectorAll('.gc-spot-btn');
      spotBtns.forEach(function(btn) {
        btn.addEventListener('click', function() {
          var sid = btn.getAttribute('data-sid');
          var val = btn.getAttribute('data-val') === 'true';
          if (!ui.practiceAnswers.spotError) ui.practiceAnswers.spotError = {};
          ui.practiceAnswers.spotError[sid] = val;
          ui.practiceChecked.spotError = false;
          rerender();
        });
      });

      var btnCheckSe = document.getElementById('btn-check-spot-error');
      if (btnCheckSe) {
        btnCheckSe.addEventListener('click', function() {
          ui.practiceChecked.spotError = true;
          var sAns = ui.practiceAnswers.spotError || {};
          var sKeys = [
            { id: 's1', ans: false },
            { id: 's2', ans: true },
            { id: 's3', ans: false },
            { id: 's4', ans: true }
          ];
          var correctCount = sKeys.filter(function(item) { return sAns[item.id] === item.ans; }).length;
          if (correctCount === sKeys.length) {
            var s = loadTopicState();
            if (!s.practice) s.practice = {};
            s.practice.spotErrorCompleted = true;
            if (!s.practice.completedActivities) s.practice.completedActivities = [];
            if (s.practice.completedActivities.indexOf('spotError') === -1) {
              s.practice.completedActivities.push('spotError');
            }
            saveTopicState({ practice: s.practice });
          }
          rerender();
        });
      }

      var btnPracticeResults = document.getElementById('btn-practice-results');
      if (btnPracticeResults) {
        btnPracticeResults.addEventListener('click', function() {
          ui.activePracticeId = null;
          if (typeof window !== 'undefined') window.location.hash = '#/genetic-code/practice-results';
        });
      }

      var btnNextExplain = document.getElementById('btn-practice-next-explain');
      if (btnNextExplain) {
        btnNextExplain.addEventListener('click', function() {
          ui.activePracticeId = null;
          if (typeof window !== 'undefined') window.location.hash = '#/genetic-code/explain';
        });
      }

      if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
        window.BioBridgeViews.attachEvents('practice');
      }
    }

    if (viewId === 'explain') {
      if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
        window.BioBridgeViews.attachEvents('explain');
      }
    }

    if (viewId === 'checkReflect') {
      if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
        window.BioBridgeViews.attachEvents('check-reflect', TOPIC_ID);
      }
    }

    if (viewId === 'myProgress') {
      if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
        window.BioBridgeViews.attachEvents('my-progress');
      }
    }
  }

  // --------------------------------------------------------------------------
  // ROUTE REGISTRATION
  // --------------------------------------------------------------------------
  // ROUTE REGISTRATION & TOPIC SHELL INTEGRATION
  // --------------------------------------------------------------------------
  function registerAllRoutes() {
    try {
      if (typeof window !== 'undefined' && window.BioBridgeTopicShell && typeof window.BioBridgeTopicShell.registerTopic === 'function') {
        window.BioBridgeTopicShell.registerTopic(TOPIC_ID, {
          renderLanding: renderLanding,
          renderDashboard: renderDashboard,
          renderJourney: renderJourney,
          renderDiscover: renderDiscover,
          renderBiolexicon: renderBiolexicon,
          renderStage3: renderCodonsReadingFrame,
          attachStage3Events: function() { attachViewEvents('codonsReadingFrame'); },
          renderStage4: renderCodeProperties,
          attachStage4Events: function() { attachViewEvents('codeProperties'); },
          renderVisualLab: renderVisualLab,
          attachVisualLabEvents: function() { attachViewEvents('visualLab'); },
          renderPracticeHub: renderPracticeHub,
          attachPracticeEvents: function() { attachViewEvents('practice'); },
          renderPracticeResult: renderPracticeResult,
          attachPracticeResultEvents: function() { attachViewEvents('practiceResult'); },
          renderExplain: renderExplain,
          attachExplainEvents: function() { attachViewEvents('explain'); },
          renderCheckReflect: renderCheckReflect,
          attachCheckReflectEvents: function() { attachViewEvents('checkReflect'); },
          renderMyProgress: renderMyProgress,
          attachMyProgressEvents: function() { attachViewEvents('myProgress'); }
        });
        return;
      }

      var router = typeof window !== 'undefined' ? window.BioBridgeRouter : null;
      if (!router || typeof router.registerRoute !== 'function') return;

      var defs = [
        ['#/genetic-code', 'gc-landing', 'Genetic Code', 'landing', renderLanding],
        ['#/genetic-code/dashboard', 'gc-dashboard', 'Dashboard · Genetic Code', 'dashboard', renderDashboard],
        ['#/genetic-code/journey', 'gc-journey', 'Learning Journey · Genetic Code', 'journey', renderJourney],
        ['#/genetic-code/discover', 'gc-discover', 'Stage 1: Discover · Genetic Code', 'discover', renderDiscover],
        ['#/genetic-code/biolexicon', 'gc-biolexicon', 'Stage 2: BioLexicon · Genetic Code', 'biolexicon', renderBiolexicon],
        ['#/genetic-code/codons-reading-frame', 'gc-codons-frame', 'Stage 3: Codons & Reading Frame', 'codonsReadingFrame', renderCodonsReadingFrame],
        ['#/genetic-code/code-properties', 'gc-code-properties', 'Stage 4: Properties of the Genetic Code', 'codeProperties', renderCodeProperties],
        ['#/genetic-code/visual-lab', 'gc-visual-lab', 'Stage 5: Visual Lab · Codon Decoder Lab', 'visualLab', renderVisualLab],
        ['#/genetic-code/practice', 'gc-practice', 'Stage 6: Practice & Games · Genetic Code', 'practice', renderPracticeHub],
        ['#/genetic-code/practice-result', 'gc-practice-result', 'Practice Results · Genetic Code', 'practiceResult', renderPracticeResult],
        ['#/genetic-code/explain', 'gc-explain', 'Stage 7: Explain · Genetic Code', 'explain', renderExplain],
        ['#/genetic-code/check-reflect', 'gc-check-reflect', 'Stage 8: Check & Reflect · Genetic Code', 'checkReflect', renderCheckReflect],
        ['#/my-progress/genetic-code', 'gc-my-progress', 'My Progress · Genetic Code', 'myProgress', renderMyProgress]
      ];

      defs.forEach(function(d) {
        router.registerRoute(d[0], {
          id: d[1],
          title: d[2],
          topicId: TOPIC_ID,
          render: function() { return d[4](); },
          attachEvents: function() { attachViewEvents(d[3]); }
        });
      });
    } catch (err) {
      console.error('[GeneticCode] Failed to register routes:', err);
    }
  }

  registerAllRoutes();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', registerAllRoutes);
    window.BioBridgeGeneticCodeViews = {
      _ui: ui,
      registerRoutes: registerAllRoutes,
      loadState: loadTopicState,
      attachEvents: attachViewEvents,
      attachViewEvents: attachViewEvents,
      renderLanding: renderLanding,
      renderLandingView: renderLanding,
      renderDashboard: renderDashboard,
      renderDashboardView: renderDashboard,
      renderJourney: renderJourney,
      renderJourneyView: renderJourney,
      renderDiscover: renderDiscover,
      renderDiscoverView: renderDiscover,
      renderBiolexicon: renderBiolexicon,
      renderBiolexiconView: renderBiolexicon,
      renderCodonsReadingFrame: renderCodonsReadingFrame,
      renderCodonsReadingFrameView: renderCodonsReadingFrame,
      renderCodeProperties: renderCodeProperties,
      renderPropertiesOfGeneticCodeView: renderCodeProperties,
      renderVisualLab: renderVisualLab,
      renderVisualLabView: renderVisualLab,
      renderPracticeHub: renderPracticeHub,
      renderPracticeGamesView: renderPracticeHub,
      openPracticeActivity: function(actId) {
        ui.activePracticeId = actId;
        var router = typeof window !== 'undefined' ? window.BioBridgeRouter : null;
        if (router && typeof router.renderCurrentRoute === 'function') {
          router.renderCurrentRoute();
        }
      },
      renderPracticeResult: renderPracticeResult,
      renderPracticeResultView: renderPracticeResult,
      renderExplain: renderExplain,
      renderExplainView: renderExplain,
      renderCheckReflect: renderCheckReflect,
      renderCheckReflectView: renderCheckReflect,
      renderMyProgress: renderMyProgress,
      renderMyProgressView: renderMyProgress
    };
    window.BIOBRIDGE_TOPIC_GENETIC_CODE_VIEWS = window.BioBridgeGeneticCodeViews;
  }
})();
