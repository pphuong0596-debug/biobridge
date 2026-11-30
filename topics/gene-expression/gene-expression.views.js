// ==========================================================================
// BIOBRIDGE – GENE EXPRESSION TOPIC VIEWS
// Step 26D – Topic-Specific Science Views & Routing
// Source of truth: docs/26D_GENE_EXPRESSION_VIEWS_ASSETS.md
// Pure topic-specific views: Stage 3, Stage 4, Visual Lab, Practice
// ==========================================================================

(function() {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. PRODUCTION REGISTRY HOOKUP (§2, §61)
  // --------------------------------------------------------------------------
  function ensureProductionRegistry() {
    if (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BIOBRIDGE_TOPIC_GENE_EXPRESSION) {
      if (!window.BioBridgeTopicRegistry.has('gene-expression')) {
        window.BioBridgeTopicRegistry.register(window.BIOBRIDGE_TOPIC_GENE_EXPRESSION);
      }
    }
  }
  ensureProductionRegistry();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', ensureProductionRegistry);
  }

  // Session state for interactive concept screens
  let activeDnaToRnaStep = 1;
  let dnaToRnaQuickAnswer = null;
  let activeMrnaToProteinStep = 1;
  let mrnaToProteinQuickAnswer = null;
  let activePracticeActivityId = null;

  // Visual Lab session state
  let visualLabSession = {
    placed: {}, // componentId -> slotId
    verified: false,
    feedback: null,
    feedbackType: null
  };

  function getPkg() {
    return (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get('gene-expression'))
      || window.BIOBRIDGE_TOPIC_GENE_EXPRESSION
      || {};
  }

  function getState() {
    if (window.BioBridgeState) {
      if (typeof window.BioBridgeState.getTopicState === 'function') {
        return window.BioBridgeState.getTopicState('gene-expression');
      }
      return window.BioBridgeState.getState();
    }
    return {};
  }

  // ==========================================================================
  // PART A – STAGE 3: FROM DNA TO RNA (§13-§19)
  // ==========================================================================
  function renderDnaToRna() {
    const pkg = getPkg();
    const state = getState();
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'scaffold');
    const isBridge = currentMode === 'bridge';
    const isImmersion = currentMode === 'immersion';

    const stageData = (pkg.conceptStages && pkg.conceptStages.transcription) || {};
    const steps = stageData.steps || [];
    const activeStepData = steps.find(s => s.num === activeDnaToRnaStep) || steps[0] || {};
    const isCompleted = (state.completedStages && state.completedStages.indexOf('dnaToRna') !== -1) || (state.progress && state.progress >= 37);

    // Visual SVG diagram from visuals asset module
    const visuals = window.BioBridgeGeneExpressionVisuals;
    const diagramHtml = visuals && typeof visuals.renderTranscriptionDiagram === 'function'
      ? visuals.renderTranscriptionDiagram(activeDnaToRnaStep, currentMode)
      : '<div class="transcription-diagram-placeholder">Transcription Diagram</div>';

    // Compact Journey bar at top
    const compactBar = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyCompactBar)
      ? window.BioBridgeComponents.renderJourneyCompactBar(state)
      : '';

    // Review Mode banner
    const isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
      ? window.BioBridgeComponents.isExplicitReviewMode('dnaToRna', state)
      : false;
    const reviewBanner = isReview && window.BioBridgeComponents && window.BioBridgeComponents.renderReviewBanner
      ? window.BioBridgeComponents.renderReviewBanner('dnaToRna', state)
      : '';

    // Quick check question state
    const isQuickAnswered = dnaToRnaQuickAnswer !== null;
    const isQuickCorrect = dnaToRnaQuickAnswer === 0;

    return `
      <div class="page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
        <!-- Top metadata row -->
        <div class="discover-top-meta-row">
          <div class="discover-breadcrumb">
            Biology 12 · Molecular Genetics &gt; Gene Expression &gt; FROM DNA TO RNA
          </div>
          <div class="discover-progress-summary">
            Progress: ${state.progress || 23}% | 8 min completed | 28 min remaining
          </div>
        </div>

        <!-- Compact Journey Bar -->
        ${compactBar}

        <!-- Review Mode Banner -->
        ${reviewBanner}

        <!-- Legacy Migration Notice -->
        ${renderLegacyMigrationNotice()}

        <!-- Stage Header Section -->
        <div class="stage-header-card card" style="margin-bottom: 20px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <div class="hero-badge" style="display:inline-block; margin-bottom:8px;">STAGE 3 • CONCEPT MECHANISM</div>
              <h1 style="font-size: 26px; font-weight: 800; color: #174F2E; margin: 0 0 6px 0;">From DNA to RNA (Transcription)</h1>
              ${!isImmersion ? `<div style="font-size: 14px; font-weight: 600; color: #64748B;">Phiên mã: Từ thông tin trên DNA đến phân tử RNA</div>` : ''}
            </div>
            <div style="display:flex; gap:8px;">
              <span class="metric-pill">5 min</span>
              <span class="metric-pill">37% milestone</span>
            </div>
          </div>
          <p style="margin: 12px 0 0 0; font-size: 14px; color: #334155; line-height: 1.5;">
            Discover how RNA polymerase unzips the DNA double helix locally, reads the 3′ → 5′ template strand, and synthesizes a complementary RNA molecule in the 5′ → 3′ direction.
            ${isBridge ? `<br><span style="color:#64748B; font-size:13px;">Khám phá cách RNA polymerase tháo xoắn cục bộ DNA, đọc mạch khuôn 3′ → 5′ và tổng hợp phân tử RNA theo chiều 5′ → 3′.</span>` : ''}
          </p>
        </div>

        <!-- Main 2-Column Scientific Layout -->
        <div style="display: grid; grid-template-columns: 1fr; gap: 20px; margin-bottom: 24px;">
          <!-- Scientific SVG Diagram -->
          <div class="card" style="padding: 20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
              <h2 style="font-size: 16px; font-weight: 800; color: #174F2E; margin: 0;">Controlled Scientific Diagram: Transcription Bubble</h2>
              <span style="font-size: 12px; font-weight: 700; color: #16A34A; background: #DCFCE7; padding: 4px 10px; border-radius: 12px;">Step ${activeDnaToRnaStep} of 5</span>
            </div>
            ${diagramHtml}
          </div>

          <!-- Interactive 5-Step Stepper & Scientific Content -->
          <div class="card" style="padding: 20px;">
            <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap;" role="tablist" aria-label="Transcription steps">
              ${steps.map(s => `
                <button type="button" class="btn ${s.num === activeDnaToRnaStep ? 'btn-primary' : 'btn-secondary'}"
                        data-transcription-step="${s.num}"
                        style="padding: 8px 16px; font-size: 13px; font-weight: 700; border-radius: 8px;">
                  ${s.num}. ${s.title.split(':')[0]}
                </button>
              `).join('')}
            </div>

            <!-- Active Step Detail Box -->
            <div class="gene-step-detail-box card" style="border-radius:10px; padding:18px; margin-bottom:16px;">
              <div class="gene-step-badge" style="font-size:12px; font-weight:800; text-transform:uppercase; margin-bottom:4px;">
                STEP ${activeStepData.num} OF 5 • ${activeStepData.title}
              </div>
              ${!isImmersion && activeStepData.titleVi ? `<div class="gene-step-title-vi" style="font-size:13px; font-weight:700; margin-bottom:8px;">${activeStepData.titleVi}</div>` : ''}
              <p class="gene-step-desc" style="font-size:14.5px; line-height:1.6; margin:0 0 10px 0;">
                ${activeStepData.desc}
              </p>
              ${isBridge && activeStepData.descVi ? `<p class="gene-step-desc-vi" style="font-size:13px; line-height:1.5; margin:0;">${activeStepData.descVi}</p>` : ''}
            </div>

            <!-- Scientific Explanations Grid: Coding Strand & Base Pairing (§16, §17) -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:14px; margin-bottom:20px;">
              <!-- Coding Strand Clarification Box (§17) -->
              <div class="gene-clarification-box coding-strand" style="padding:14px; border-radius:0 8px 8px 0;">
                <div class="clarification-header" style="font-size:12px; font-weight:800; margin-bottom:4px;">CODING STRAND CLARIFICATION (§17)</div>
                <div class="clarification-body" style="font-size:13px; line-height:1.5;">
                  The <strong>coding strand</strong> has the same base sequence as the RNA transcript, except DNA Thymine (T) corresponds to RNA Uracil (U).
                  <br><span class="clarification-alert" style="font-weight:700;">Important:</span> RNA polymerase reads the <em>template strand</em>, NOT the coding strand!
                </div>
              </div>

              <!-- Directionality Box (§15) -->
              <div class="gene-clarification-box directionality" style="padding:14px; border-radius:0 8px 8px 0;">
                <div class="clarification-header" style="font-size:12px; font-weight:800; margin-bottom:4px;">DIRECTIONALITY RULE (§15)</div>
                <div class="clarification-body" style="font-size:13px; line-height:1.5;">
                  • <strong>DNA Template strand:</strong> read <strong>3′ → 5′</strong>.
                  <br>• <strong>RNA transcript:</strong> synthesized <strong>5′ → 3′</strong>.
                  <br>Nucleotides are added strictly to the 3′-OH end of the growing RNA.
                </div>
              </div>
            </div>

            <!-- Quick Check Question (§19) -->
            <div class="quick-check-card card" style="border-radius:10px; padding:16px; margin-bottom:20px;">
              <div class="quick-check-label" style="font-size:11px; font-weight:800; text-transform:uppercase; margin-bottom:6px;">QUICK CHECK • KIỂM TRA NHANH</div>
              <div class="quick-check-question-text" style="font-size:14px; font-weight:700; margin-bottom:12px;">
                In what direction does RNA polymerase synthesize the growing RNA transcript?
                ${isBridge ? `<br><span class="quick-check-question-vi" style="font-size:12.5px; font-weight:500;">RNA polymerase tổng hợp phân tử RNA theo chiều nào?</span>` : ''}
              </div>
              <div style="display:flex; flex-direction:column; gap:8px;" id="dna-to-rna-quick-check">
                <button type="button" class="btn ${dnaToRnaQuickAnswer === 0 ? 'btn-primary' : 'btn-outline'}" data-qc-idx="0" style="text-align:left; padding:10px 14px; font-size:13px;">
                  A. 5′ → 3′ (adding ribonucleotides to the 3′-OH end)
                </button>
                <button type="button" class="btn ${dnaToRnaQuickAnswer === 1 ? 'btn-secondary' : 'btn-outline'}" data-qc-idx="1" style="text-align:left; padding:10px 14px; font-size:13px;">
                  B. 3′ → 5′ (adding ribonucleotides to the 5′ end)
                </button>
                <button type="button" class="btn ${dnaToRnaQuickAnswer === 2 ? 'btn-secondary' : 'btn-outline'}" data-qc-idx="2" style="text-align:left; padding:10px 14px; font-size:13px;">
                  C. In both directions simultaneously
                </button>
              </div>

              ${isQuickAnswered ? `
                <div style="margin-top:12px; padding:10px 14px; border-radius:6px; font-size:13px; font-weight:600; ${isQuickCorrect ? 'background:#DCFCE7; color:#166534;' : 'background:#FEE2E2; color:#991B1B;'}">
                  ${isQuickCorrect ? '✓ Correct! RNA polymerase always synthesizes RNA in the 5′ → 3′ direction while reading the template 3′ → 5′.' : '✗ Not quite. RNA polymerase strictly elongates RNA in the 5′ → 3′ direction.'}
                </div>
              ` : ''}
            </div>

            <!-- Action buttons -->
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <a href="#/gene-expression/biolexicon" class="btn btn-secondary">
                ← Back to BioLexicon
              </a>
              <div style="display:flex; gap:10px;">
                ${window.BioBridgeComponents && window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('dnaToRna', state) : ''}
                <button type="button" class="btn btn-primary" id="btn-complete-dna-to-rna" style="padding: 12px 24px; font-weight:800;">
                  ${isCompleted ? 'CONTINUE TO FROM mRNA TO PROTEIN →' : 'COMPLETE STAGE 3 & CONTINUE →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // PART B – STAGE 4: FROM mRNA TO PROTEIN (§20-§24)
  // ==========================================================================
  function renderMrnaToProtein() {
    const pkg = getPkg();
    const state = getState();
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'scaffold');
    const isBridge = currentMode === 'bridge';
    const isImmersion = currentMode === 'immersion';

    const stageData = (pkg.conceptStages && pkg.conceptStages.translation) || {};
    const steps = stageData.steps || [];
    const activeStepData = steps.find(s => s.num === activeMrnaToProteinStep) || steps[0] || {};
    const isCompleted = (state.completedStages && state.completedStages.indexOf('mrnaToProtein') !== -1) || (state.progress && state.progress >= 54);

    const visuals = window.BioBridgeGeneExpressionVisuals;
    const diagramHtml = visuals && typeof visuals.renderTranslationDiagram === 'function'
      ? visuals.renderTranslationDiagram(activeMrnaToProteinStep, currentMode)
      : '<div class="translation-diagram-placeholder">Translation Diagram</div>';

    const compactBar = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyCompactBar)
      ? window.BioBridgeComponents.renderJourneyCompactBar(state)
      : '';

    const isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
      ? window.BioBridgeComponents.isExplicitReviewMode('mrnaToProtein', state)
      : false;
    const reviewBanner = isReview && window.BioBridgeComponents && window.BioBridgeComponents.renderReviewBanner
      ? window.BioBridgeComponents.renderReviewBanner('mrnaToProtein', state)
      : '';

    const isQuickAnswered = mrnaToProteinQuickAnswer !== null;
    const isQuickCorrect = mrnaToProteinQuickAnswer === 0;

    return `
      <div class="page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
        <!-- Top metadata row -->
        <div class="discover-top-meta-row">
          <div class="discover-breadcrumb">
            Biology 12 · Molecular Genetics &gt; Gene Expression &gt; FROM mRNA TO PROTEIN
          </div>
          <div class="discover-progress-summary">
            Progress: ${state.progress || 37}% | 13 min completed | 23 min remaining
          </div>
        </div>

        <!-- Compact Journey Bar -->
        ${compactBar}

        <!-- Review Mode Banner -->
        ${reviewBanner}

        <!-- Legacy Migration Notice -->
        ${renderLegacyMigrationNotice()}

        <!-- Stage Header Card -->
        <div class="stage-header-card card" style="margin-bottom: 20px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <div class="hero-badge" style="display:inline-block; margin-bottom:8px;">STAGE 4 • TRANSLATION MECHANISM</div>
              <h1 style="font-size: 26px; font-weight: 800; color: #174F2E; margin: 0 0 6px 0;">From mRNA to Protein (Translation)</h1>
              ${!isImmersion ? `<div style="font-size: 14px; font-weight: 600; color: #64748B;">Dịch mã: Giải mã trình tự nucleotide trên mRNA thành chuỗi polypeptide</div>` : ''}
            </div>
            <div style="display:flex; gap:8px;">
              <span class="metric-pill">6 min</span>
              <span class="metric-pill">54% milestone</span>
            </div>
          </div>
          <p style="margin: 12px 0 0 0; font-size: 14px; color: #334155; line-height: 1.5;">
            Follow the ribosome as it reads mRNA codons 5′ → 3′, pairs each codon with a complementary tRNA anticodon, and forms peptide bonds to build a polypeptide.
            ${isBridge ? `<br><span style="color:#64748B; font-size:13px;">Theo dõi ribosome đọc codon theo chiều 5′ → 3′, bắt cặp đối mã tRNA và xúc tác liên kết peptide để tạo chuỗi polypeptide.</span>` : ''}
          </p>
        </div>

        <!-- Main Layout -->
        <div style="display: grid; grid-template-columns: 1fr; gap: 20px; margin-bottom: 24px;">
          <!-- Scientific SVG Diagram -->
          <div class="card" style="padding: 20px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom: 12px;">
              <h2 style="font-size: 16px; font-weight: 800; color: #174F2E; margin: 0;">Controlled Scientific Diagram: Translation Complex</h2>
              <span style="font-size: 12px; font-weight: 700; color: #2563EB; background: #DBEAFE; padding: 4px 10px; border-radius: 12px;">Step ${activeMrnaToProteinStep} of 6</span>
            </div>
            ${diagramHtml}
          </div>

          <!-- Interactive 6-Step Stepper & Details -->
          <div class="card" style="padding: 20px;">
            <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap;" role="tablist" aria-label="Translation steps">
              ${steps.map(s => `
                <button type="button" class="btn ${s.num === activeMrnaToProteinStep ? 'btn-primary' : 'btn-secondary'}"
                        data-translation-step="${s.num}"
                        style="padding: 8px 14px; font-size: 12.5px; font-weight: 700; border-radius: 8px;">
                  ${s.num}. ${s.title.split(':')[0]}
                </button>
              `).join('')}
            </div>

            <!-- Active Step Detail Box -->
            <div class="gene-step-detail-box card" style="border-radius:10px; padding:18px; margin-bottom:16px;">
              <div class="gene-step-badge blue" style="font-size:12px; font-weight:800; text-transform:uppercase; margin-bottom:4px;">
                STEP ${activeStepData.num} OF 6 • ${activeStepData.title}
              </div>
              ${!isImmersion && activeStepData.titleVi ? `<div class="gene-step-title-vi" style="font-size:13px; font-weight:700; margin-bottom:8px;">${activeStepData.titleVi}</div>` : ''}
              <p class="gene-step-desc" style="font-size:14.5px; line-height:1.6; margin:0 0 10px 0;">
                ${activeStepData.desc}
              </p>
              ${isBridge && activeStepData.descVi ? `<p class="gene-step-desc-vi" style="font-size:13px; line-height:1.5; margin:0;">${activeStepData.descVi}</p>` : ''}
            </div>

            <!-- Translation Core Science Boxes (§22, §24) -->
            <div style="display:grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap:14px; margin-bottom:20px;">
              <!-- Codon vs Anticodon Box (§22) -->
              <div class="gene-clarification-box codon-pairing" style="padding:14px; border-radius:0 8px 8px 0;">
                <div class="clarification-header" style="font-size:12px; font-weight:800; margin-bottom:4px;">CODON &amp; ANTICODON PAIRING (§22)</div>
                <div class="clarification-body" style="font-size:13px; line-height:1.5;">
                  • <strong>Codon:</strong> 3-nucleotide unit on <strong>mRNA</strong> (e.g. AUG).
                  <br>• <strong>Anticodon:</strong> complementary triplet on <strong>tRNA</strong> (e.g. UAC).
                  <br>tRNA delivers the specific amino acid corresponding to the mRNA codon.
                </div>
              </div>

              <!-- Stop Codon & Termination Box (§24) -->
              <div class="gene-clarification-box stop-codon" style="padding:14px; border-radius:0 8px 8px 0;">
                <div class="clarification-header" style="font-size:12px; font-weight:800; margin-bottom:4px;">STOP CODONS &amp; TERMINATION (§24)</div>
                <div class="clarification-body" style="font-size:13px; line-height:1.5;">
                  Stop codons (UAA, UAG, UGA) have <strong>NO complementary tRNA</strong>.
                  <br>Protein release factors bind instead, prompting the release of the finished polypeptide.
                </div>
              </div>
            </div>

            <!-- Quick Check Question -->
            <div class="quick-check-card card" style="border-radius:10px; padding:16px; margin-bottom:20px;">
              <div class="quick-check-label" style="font-size:11px; font-weight:800; text-transform:uppercase; margin-bottom:6px;">QUICK CHECK • KIỂM TRA NHANH</div>
              <div class="quick-check-question-text" style="font-size:14px; font-weight:700; margin-bottom:12px;">
                Where are codons and anticodons located during translation?
                ${isBridge ? `<br><span class="quick-check-question-vi" style="font-size:12.5px; font-weight:500;">Codon và anticodon nằm ở những phân tử nào trong quá trình dịch mã?</span>` : ''}
              </div>
              <div style="display:flex; flex-direction:column; gap:8px;" id="mrna-to-protein-quick-check">
                <button type="button" class="btn ${mrnaToProteinQuickAnswer === 0 ? 'btn-primary' : 'btn-outline'}" data-qc-idx="0" style="text-align:left; padding:10px 14px; font-size:13px;">
                  A. Codons are on mRNA; anticodons are on tRNA
                </button>
                <button type="button" class="btn ${mrnaToProteinQuickAnswer === 1 ? 'btn-secondary' : 'btn-outline'}" data-qc-idx="1" style="text-align:left; padding:10px 14px; font-size:13px;">
                  B. Codons are on tRNA; anticodons are on mRNA
                </button>
                <button type="button" class="btn ${mrnaToProteinQuickAnswer === 2 ? 'btn-secondary' : 'btn-outline'}" data-qc-idx="2" style="text-align:left; padding:10px 14px; font-size:13px;">
                  C. Both codons and anticodons are located on ribosomal RNA
                </button>
              </div>

              ${isQuickAnswered ? `
                <div style="margin-top:12px; padding:10px 14px; border-radius:6px; font-size:13px; font-weight:600; ${isQuickCorrect ? 'background:#DCFCE7; color:#166534;' : 'background:#FEE2E2; color:#991B1B;'}">
                  ${isQuickCorrect ? '✓ Correct! Codons are 3-nucleotide code words on mRNA, while anticodons are complementary triplets on transfer RNA (tRNA).' : '✗ Incorrect. Codons are located on messenger RNA (mRNA); anticodons are on tRNA adaptors.'}
                </div>
              ` : ''}
            </div>

            <!-- Action buttons -->
            <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
              <a href="#/gene-expression/from-dna-to-rna" class="btn btn-secondary">
                ← Back to From DNA to RNA
              </a>
              <div style="display:flex; gap:10px;">
                ${window.BioBridgeComponents && window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('mrnaToProtein', state) : ''}
                <button type="button" class="btn btn-primary" id="btn-complete-mrna-to-protein" style="padding: 12px 24px; font-weight:800;">
                  ${isCompleted ? 'CONTINUE TO VISUAL LAB →' : 'COMPLETE STAGE 4 & CONTINUE →'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // PART C – STAGE 5: VISUAL LAB (§25-§30)
  // ==========================================================================
  function renderVisualLab() {
    if (window.BioBridgeVisualLabUI && window.BioBridgeVisualLabState && window.BioBridgeGeneVisualLabConfig && window.BioBridgeGeneVisualLabScene) {
      const stateMgr = window.BioBridgeVisualLabState;
      stateMgr.init('gene-expression', window.BioBridgeGeneVisualLabConfig);
      const state = stateMgr.getState();
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : 'bridge';
      const sceneHtml = window.BioBridgeGeneVisualLabScene.render(state, window.BioBridgeGeneVisualLabConfig, currentMode);
      return window.BioBridgeVisualLabUI.render(state, window.BioBridgeGeneVisualLabConfig, sceneHtml, currentMode);
    }

    const pkg = getPkg();
    const state = getState();
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'scaffold');
    const isBridge = currentMode === 'bridge';

    const labConfig = pkg.visualLab || {};
    const components = labConfig.components || [];
    const missions = labConfig.missions || [];
    const checklist = labConfig.scienceChecklist || [];
    const isCompleted = (state.completedStages && state.completedStages.indexOf('visualLab') !== -1) || state.visualLabCompleted;

    const visuals = window.BioBridgeGeneExpressionVisuals;
    const compactBar = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyCompactBar)
      ? window.BioBridgeComponents.renderJourneyCompactBar(state)
      : '';

    const isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
      ? window.BioBridgeComponents.isExplicitReviewMode('visualLab', state)
      : false;
    const reviewBanner = isReview && window.BioBridgeComponents && window.BioBridgeComponents.renderReviewBanner
      ? window.BioBridgeComponents.renderReviewBanner('visualLab', state)
      : '';

    // Check if missions are completed
    const verified = visualLabSession.verified || isCompleted;
    const activeStep = visualLabSession.activeStep || (verified ? 5 : 1);
    const zoomLevel = visualLabSession.zoomLevel || 100;
    const legendCollapsed = visualLabSession.legendCollapsed !== false;
    const showStepHint = !!visualLabSession.showStepHint;

    const geSteps = [
      {
        id: 1,
        name: "DNA Template",
        nameVi: "Mạch khuôn DNA",
        targetComp: "dnaTemplate",
        goal: "Identify the 3′ → 5′ DNA template strand and promoter region.",
        goalVi: "Xác định mạch khuôn DNA 3′ → 5′ và vùng khởi động (promoter).",
        action: "Select the DNA Template Strand from the Drawer.",
        actionVi: "Chọn Mạch khuôn DNA từ Hộp công cụ.",
        hint: "RNA polymerase requires a 3′ → 5′ DNA template to synthesize 5′ → 3′ RNA.",
        hintVi: "RNA polymerase cần mạch khuôn 3′ → 5′ để tổng hợp RNA theo chiều 5′ → 3′.",
        isDone: verified || activeStep > 1
      },
      {
        id: 2,
        name: "RNA Polymerase",
        nameVi: "RNA Polymerase",
        targetComp: "rnaPolymerase",
        goal: "Bind RNA Polymerase to the promoter and initiate transcription.",
        goalVi: "Gắn RNA Polymerase vào promoter và bắt đầu phiên mã.",
        action: "Select RNA Polymerase to start synthesizing mRNA.",
        actionVi: "Chọn enzyme RNA Polymerase để bắt đầu tổng hợp mRNA.",
        hint: "RNA Polymerase opens the DNA helix and pairs RNA nucleotides (A-U, G-C).",
        hintVi: "RNA Polymerase tháo xoắn DNA và gắn nucleotide bổ sung (A-U, G-C).",
        isDone: verified || activeStep > 2
      },
      {
        id: 3,
        name: "mRNA Transcript",
        nameVi: "Bản mã sao mRNA",
        targetComp: "mrna",
        goal: "Synthesize the 5′ → 3′ mRNA transcript carrying genetic codons.",
        goalVi: "Tổng hợp phân tử mRNA 5′ → 3′ mang các bộ ba mã sao.",
        action: "Produce the complete single-stranded mRNA molecule.",
        actionVi: "Hoàn thiện phân tử mRNA mạch đơn mang các codon.",
        hint: "Each triplet codon on mRNA codes for a specific amino acid.",
        hintVi: "Mỗi bộ ba codon trên mRNA mã hóa cho một amino acid xác định.",
        isDone: verified || activeStep > 3
      },
      {
        id: 4,
        name: "Ribosome Assembly",
        nameVi: "Lắp ráp Ribosome",
        targetComp: "ribosome",
        goal: "Assemble ribosomal subunits at the mRNA start codon (AUG).",
        goalVi: "Lắp ráp các tiểu phần ribosome tại bộ ba mở đầu AUG.",
        action: "Position the Ribosome complex on the mRNA start site.",
        actionVi: "Đưa phức hợp Ribosome vào vị trí khởi đầu trên mRNA.",
        hint: "Translation begins when the ribosome recognizes the start codon AUG.",
        hintVi: "Dịch mã bắt đầu khi ribosome nhận biết codon mở đầu AUG.",
        isDone: verified || activeStep > 4
      },
      {
        id: 5,
        name: "Translation Flow",
        nameVi: "Dịch mã & Polypeptide",
        targetComp: "polypeptide",
        goal: "Deliver tRNAs, read codons, and synthesize the polypeptide chain.",
        goalVi: "Khớp tRNA, đọc codon và kéo dài chuỗi polypeptide.",
        action: "Catalyze peptide bonds to complete the functional polypeptide.",
        actionVi: "Tạo các liên kết peptide để hoàn thành chuỗi polypeptide.",
        hint: "tRNA anticodons match mRNA codons; peptide bonds link amino acids.",
        hintVi: "Anticodon của tRNA khớp bổ sung với codon của mRNA; liên kết peptide liên kết các amino acid.",
        isDone: verified
      }
    ];

    const currStepDef = geSteps.find(s => s.id === activeStep) || geSteps[0];

    // Context tool mapping: only tools relevant to the active step
    const geStepToolsMap = {
      1: ['dnaTemplate'],
      2: ['rnaPolymerase'],
      3: ['mrna', 'codon'],
      4: ['ribosome'],
      5: ['trna', 'anticodon', 'aminoAcid', 'polypeptide']
    };
    const activeGeToolIds = geStepToolsMap[activeStep] || [];
    const geContextTools = components.filter(c => activeGeToolIds.indexOf(c.id) !== -1);

    return `
      <div class="page-container visual-lab-container focus-lab-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
        <!-- Top metadata row -->
        <div class="discover-top-meta-row">
          <div class="discover-breadcrumb">
            Biology 12 · Molecular Genetics &gt; Gene Expression &gt; VISUAL LAB
          </div>
          <div class="discover-progress-summary">
            Progress: ${state.progress || 54}% | 19 min completed | 17 min remaining
          </div>
        </div>

        <!-- Compact Journey Bar -->
        ${compactBar}

        <!-- Review Mode Banner -->
        ${reviewBanner}

        <!-- Legacy Migration Notice -->
        ${renderLegacyMigrationNotice()}

        <!-- FOCUS LAB TOP BAR (Compact, Stepper Dots & On-Demand Actions) -->
        <div class="focus-lab-top-bar">
          <div class="focus-step-indicator">
            <div class="focus-step-dots lab-stepper-bar">
              ${geSteps.map(st => `
                <div class="focus-dot lab-step-item ${st.id === activeStep ? 'active' : ''} ${st.isDone ? 'completed' : ''}"
                     data-ge-step-id="${st.id}"
                     role="button"
                     tabindex="0"
                     title="Step ${st.id}: ${st.name}">
                  ${st.isDone ? '✓' : st.id}
                </div>
              `).join('')}
            </div>
            <div>
              <div class="focus-step-label">Step ${currStepDef.id} of 5 • ${currStepDef.name}</div>
              ${isBridge && currStepDef.nameVi ? `<div class="focus-step-sub">${currStepDef.nameVi}</div>` : ''}
            </div>
          </div>
          <div class="focus-top-actions">
            <button type="button" class="btn-focus-action" id="btn-ge-step-hint" title="Get helpful hint for this step">
              💡 ${showStepHint ? 'Hide Hint' : 'Need Hint'}
            </button>
            <button type="button" class="btn-focus-action" id="btn-ge-focus-progress" title="View checklist and scientific rules">
              📋 Check Progress
            </button>
            <button type="button" class="btn-focus-action" id="btn-ge-focus-fullscreen" title="Toggle Fullscreen Focus">
              ⛶ Fullscreen
            </button>
          </div>
        </div>

        <!-- ON-DEMAND HINT BANNER -->
        <div class="focus-hint-banner ${showStepHint ? '' : 'is-hidden'}" id="ge-step-hint-box">
          <div class="focus-hint-content">
            <span class="focus-hint-icon">💡</span>
            <div>
              <strong>Step ${currStepDef.id} Hint:</strong> ${currStepDef.hint}
              ${isBridge && currStepDef.hintVi ? `<div style="font-size:12px; color:#1E293B; margin-top:2px;">${currStepDef.hintVi}</div>` : ''}
            </div>
          </div>
          <button type="button" class="btn-close-hint" id="btn-close-ge-hint" aria-label="Close Hint">✕</button>
        </div>

        <!-- 2-COLUMN FOCUS GRID (Workspace 78% / Context Drawer 22%) -->
        <div class="focus-lab-grid visual-lab-grid">
          <!-- COLUMN 1: DOMINANT WORKSPACE (78%) -->
          <div class="focus-workspace-col visual-lab-workspace-col">
            ${verified ? `
              <!-- Completion Card directly inside Dominant Workspace -->
              <div class="card focus-completion-card visual-lab-completion-card">
                <div class="completion-top">
                  <span class="completion-badge">FLOW VALIDATED ✓</span>
                  <div class="completion-stats">LAB MISSIONS 5/5 • SCIENCE CHECKLIST 6/6</div>
                  <h2 class="completion-heading">GENE EXPRESSION LAB COMPLETE ✓</h2>
                  <p class="completion-desc">
                    Congratulations! You have successfully assembled the Central Dogma molecular flow. Genetic information from the 3′ → 5′ DNA template was faithfully transcribed into 5′ → 3′ mRNA, and translated into a functional polypeptide chain via codon-anticodon matching.${isBridge ? '<br><span style="color: #15803D; font-style: italic; display: block; margin-top: 6px;">Chúc mừng! Bạn đã hoàn thành xuất sắc mô hình dòng chảy thông tin di truyền theo học thuyết trung tâm. Mạch khuôn DNA 3′ → 5′ được phiên mã chính xác thành mRNA 5′ → 3′, và được dịch mã thành chuỗi polypeptide chức năng thông qua cơ chế khớp codon - anticodon.</span>' : ''}
                  </p>
                </div>
                <div class="focus-evidence-row">
                  <span class="focus-evidence-pill">✓ Transcription: 3′ → 5′ DNA to 5′ → 3′ mRNA</span>
                  <span class="focus-evidence-pill">✓ Complementary Base Pairing (A-U, G-C)</span>
                  <span class="focus-evidence-pill">✓ Translation: Codon-Anticodon Matching</span>
                  <span class="focus-evidence-pill">✓ Functional Polypeptide Formed</span>
                </div>
                <div class="completion-actions" style="margin-top: 20px;">
                  <button type="button" class="btn btn-primary btn-block btn-lg" id="btn-complete-visual-lab" style="font-weight: 800; font-size: 15px; text-align: center;">
                    CONTINUE TO PRACTICE & GAMES →
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-ge-reset-step" style="margin-top: 12px; width: 100%;">
                    RESET FLOW TO PRACTICE AGAIN
                  </button>
                </div>
              </div>
            ` : `
              <div class="card focus-workspace-card visual-lab-workspace-card">
                <!-- Step Task Header -->
                <div class="focus-task-header">
                  <div>
                    <div class="focus-task-step-pill">TASK ${currStepDef.id} OF 5</div>
                    <h2 class="focus-task-title">${currStepDef.goal}</h2>
                    ${isBridge && currStepDef.goalVi ? `<div class="focus-task-desc-vi">${currStepDef.goalVi}</div>` : ''}
                  </div>
                  <div class="focus-task-action-pill">
                    <strong>ACTION:</strong> ${currStepDef.action}
                  </div>
                </div>

                <!-- Canvas Wrapper -->
                <div class="focus-canvas-wrapper workspace-svg-wrapper ${zoomLevel === 115 ? 'zoom-115' : (zoomLevel === 130 ? 'zoom-130' : '')}">
                  <div class="visual-flow-schematic-canvas" style="border:2px dashed #94A3B8; border-radius:14px; padding:24px; text-align:center; flex:1; display:flex; flex-direction:column; justify-content:center; align-items:center; background:#FAFCFB; min-height:360px;">
                    ${visuals && typeof visuals.renderCentralDogmaMotif === 'function' ? visuals.renderCentralDogmaMotif({ width: 440, height: 95 }) : ''}

                    <div style="margin-top:24px; display:flex; gap:20px; justify-content:center; flex-wrap:wrap; width:100%;">
                      <!-- Transcription Zone -->
                      <div class="workspace-drop-zone focus-drop-target ${activeStep <= 3 ? 'active-step-target' : ''}" data-zone="zone-transcription" style="border-radius:12px; padding:16px; width:240px; text-align:left; background:#F0FDF4; border:2.5px ${activeStep <= 3 ? 'solid #16A34A' : 'dashed #86EFAC'};">
                        <div class="zone-title" style="font-size:11px; font-weight:800; color:#166534; margin-bottom:6px; display:flex; justify-content:space-between;">
                          <span>🎯 TRANSCRIPTION ZONE</span>
                          ${activeStep <= 3 ? '<span style="color:#16A34A;">● Active</span>' : ''}
                        </div>
                        <div class="zone-text" style="font-size:11.5px; color:#1E293B; line-height:1.5;">
                          • <strong>DNA Template</strong> (3′ → 5′)<br>
                          • <strong>RNA Polymerase</strong> (binds promoter)<br>
                          • <strong>mRNA Transcript</strong> (5′ → 3′)
                        </div>
                      </div>

                      <!-- Translation Zone -->
                      <div class="workspace-drop-zone focus-drop-target ${activeStep >= 4 ? 'active-step-target' : ''}" data-zone="zone-translation" style="border-radius:12px; padding:16px; width:240px; text-align:left; background:#EFF6FF; border:2.5px ${activeStep >= 4 ? 'solid #2563EB' : 'dashed #93C5FD'};">
                        <div class="zone-title" style="font-size:11px; font-weight:800; color:#1E40AF; margin-bottom:6px; display:flex; justify-content:space-between;">
                          <span>🎯 TRANSLATION ZONE</span>
                          ${activeStep >= 4 ? '<span style="color:#2563EB;">● Active</span>' : ''}
                        </div>
                        <div class="zone-text" style="font-size:11.5px; color:#1E293B; line-height:1.5;">
                          • <strong>Ribosome Complex</strong> (AUG start)<br>
                          • <strong>tRNAs &amp; Anticodons</strong> (amino acids)<br>
                          • <strong>Growing Polypeptide</strong>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Floating Utils: Zoom Controls & Legend Button -->
                  <div class="focus-floating-utils">
                    <div class="workspace-zoom-controls">
                      <button type="button" class="zoom-btn" id="btn-ge-zoom-out" title="Zoom Out">−</button>
                      <button type="button" class="zoom-btn" id="btn-ge-zoom-reset" title="Reset Zoom">${zoomLevel}%</button>
                      <button type="button" class="zoom-btn" id="btn-ge-zoom-in" title="Zoom In">+</button>
                    </div>
                    <button type="button" class="btn-focus-legend btn-toggle-legend" id="btn-ge-toggle-legend" title="Toggle Diagram Legend">
                      Legend ⓘ
                    </button>
                  </div>

                  <!-- Floating Legend (Hidden by default) -->
                  <div class="focus-floating-legend is-hidden is-collapsed" id="ge-lab-legend-content">
                    <div class="visual-lab-legend-title">${isBridge ? 'DIAGRAM LEGEND' : 'DIAGRAM LEGEND'}</div>
                    <div class="visual-lab-legend-grid">
                      <div class="lab-legend-item">
                        <span class="lab-legend-swatch" style="background:#166534;"></span>
                        <div><strong>DNA Template Strand</strong> (3′ → 5′)</div>
                      </div>
                      <div class="lab-legend-item">
                        <span class="lab-legend-swatch" style="background:#0D9488;"></span>
                        <div><strong>RNA Polymerase</strong> (Enzyme)</div>
                      </div>
                      <div class="lab-legend-item">
                        <span class="lab-legend-swatch" style="background:#EA580C;"></span>
                        <div><strong>mRNA Transcript</strong> (5′ → 3′)</div>
                      </div>
                      <div class="lab-legend-item">
                        <span class="lab-legend-swatch" style="background:#2563EB;"></span>
                        <div><strong>Ribosome Complex</strong> (rRNA & proteins)</div>
                      </div>
                      <div class="lab-legend-item">
                        <span class="lab-legend-swatch" style="background:#7C3AED;"></span>
                        <div><strong>tRNA &amp; Anticodon</strong> (Adaptor)</div>
                      </div>
                      <div class="lab-legend-item">
                        <span class="lab-legend-swatch" style="background:#D97706;"></span>
                        <div><strong>Polypeptide Chain</strong> (Amino acids)</div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Bottom Navigation Bar -->
                <div class="focus-nav-bar">
                  <div class="focus-nav-left">
                    <button type="button" class="btn btn-secondary lab-stepper-btn" id="btn-ge-prev-step" ${activeStep <= 1 ? 'disabled' : ''}>
                      ← Prev Step
                    </button>
                    <button type="button" class="btn btn-secondary lab-stepper-btn" id="btn-ge-reset-step" title="Reset Flow">
                      Reset Step
                    </button>
                  </div>
                  <div class="focus-nav-right">
                    <button type="button" class="btn btn-secondary" id="btn-verify-visual-lab">
                      Verify Scientific Flow
                    </button>
                    <button type="button" class="btn btn-primary lab-stepper-btn" id="btn-ge-next-step" ${activeStep >= 5 ? 'disabled' : ''}>
                      Next Step →
                    </button>
                  </div>
                </div>
              </div>
            `}
          </div>

          <!-- COLUMN 2: CONTEXT TOOL DRAWER (22%) -->
          <div class="context-tool-col visual-lab-toolbox-col">
            <div class="card context-tool-card visual-lab-toolbox-card">
              <div class="context-tool-header">
                <div class="context-tool-title">STEP ${activeStep} TOOLS</div>
                <div class="context-tool-sub">${isBridge ? 'Công cụ cho bước này' : 'Tools needed for this step'}</div>
              </div>

              <div class="context-tool-list toolbox-items-list">
                ${geContextTools.map(comp => {
                  const iconSvg = visuals && typeof visuals.renderComponentIcon === 'function'
                    ? visuals.renderComponentIcon(comp.id)
                    : '';
                  let cardClasses = 'context-tool-item toolbox-card';
                  if (verified) cardClasses += ' is-placed';

                  return `
                    <div class="${cardClasses}" data-component="${comp.id}">
                      <div class="context-tool-left">${iconSvg}</div>
                      <div class="context-tool-info">
                        <div class="context-tool-name">${comp.name}</div>
                        ${isBridge && comp.nameVi ? `<div class="context-tool-vi">${comp.nameVi}</div>` : ''}
                      </div>
                      <div class="context-tool-status toolbox-card-status">
                        ${verified ? '<span class="placed-badge">✓ Placed</span>' : '<span class="ready-badge">Ready</span>'}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <div style="margin-top:14px; border-top:1px solid #E2E8F0; padding-top:10px;">
                <button type="button" class="btn btn-secondary btn-sm" id="btn-ge-reset-full" style="width:100%; font-size:11px;">
                  Reset Full Flow
                </button>
              </div>
            </div>
          </div>
        </div>

        <!-- Compatibility Task/Checklist Elements (accessible to test fixtures) -->
        <div class="visual-lab-sidebar-col is-hidden" style="display:none;" aria-hidden="true">
          <div class="card current-task-card">
            <div class="current-task-step-tag">STEP ${currStepDef.id} OF 5</div>
            <h3 class="current-task-title">${currStepDef.goal}</h3>
          </div>
          <div class="card compact-checklist-card">
            <div class="compact-checklist-title">PROGRESS CHECKLIST</div>
          </div>
        </div>

        <!-- PROGRESS & SCIENCE CHECKLIST MODAL OVERLAY (On-Demand) -->
        <div class="focus-progress-overlay is-hidden" id="ge-focus-progress-overlay">
          <div class="focus-progress-modal">
            <div class="focus-progress-modal-header">
              <div>
                <h3 class="focus-progress-modal-title">LAB PROGRESS & SCIENCE RULES</h3>
                <div style="font-size:12px; color:#64748B;">${verified ? '5/5 Missions Completed • 6/6 Rules Verified' : 'In Progress'}</div>
              </div>
              <button type="button" class="btn-close-progress" id="btn-close-ge-progress-modal" aria-label="Close Progress">✕</button>
            </div>

            <div class="sidebar-prog-track" style="margin-bottom:16px;">
              <div class="sidebar-prog-fill" style="width: ${verified ? 100 : (activeStep / 5) * 80}%;"></div>
            </div>

            <div class="focus-progress-section">
              <h4 style="font-size:12px; font-weight:800; color:#1E293B; margin-bottom:8px; text-transform:uppercase;">
                5 Lab Missions
              </h4>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${missions.map(m => `
                  <div class="compact-chk-item ${verified ? 'is-done' : ''}">
                    <span class="compact-chk-icon">${verified ? '✓' : '○'}</span>
                    <span class="compact-chk-text">Mission ${m.id}: ${m.title}</span>
                  </div>
                `).join('')}
              </div>
            </div>

            <div class="focus-progress-section" style="margin-top:16px;">
              <h4 style="font-size:12px; font-weight:800; color:#1E293B; margin-bottom:8px; text-transform:uppercase;">
                6 Invariant Biological Rules
              </h4>
              <div style="display:flex; flex-direction:column; gap:6px;">
                ${checklist.map(c => `
                  <div class="compact-chk-item ${verified ? 'is-done' : ''}">
                    <span class="compact-chk-icon">${verified ? '✓' : '○'}</span>
                    <span class="compact-chk-text">${c.text}</span>
                  </div>
                `).join('')}
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // PART D – STAGE 6: PRACTICE & GAMES HUB (§31-§38)
  // ==========================================================================
  function renderPracticeHub(activityId) {
    const pkg = getPkg();
    const state = getState();
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'scaffold');

    const practiceConfig = pkg.practice || {};
    const activities = practiceConfig.activities || [];
    const p = state.practice || {};

    if (activityId) {
      activePracticeActivityId = activityId;
    }

    const core1 = !!p.moleculeMatchCompleted;
    const core2 = !!p.transcriptionOrTranslationCompleted;
    const core3 = !!p.sequenceBuilderCompleted;
    const coreCompletedCount = (core1 ? 1 : 0) + (core2 ? 1 : 0) + (core3 ? 1 : 0);
    const isPracticeComplete = coreCompletedCount === 3;

    // If an individual activity is active, render that activity
    if (activePracticeActivityId) {
      return renderPracticeActivityWorkspace(activePracticeActivityId);
    }

    const compactBar = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyCompactBar)
      ? window.BioBridgeComponents.renderJourneyCompactBar(state)
      : '';

    return `
      <div class="page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
        <!-- Top metadata row -->
        <div class="discover-top-meta-row">
          <div class="discover-breadcrumb">
            Biology 12 · Molecular Genetics &gt; Gene Expression &gt; PRACTICE &amp; GAMES
          </div>
          <div class="discover-progress-summary">
            Progress: ${state.progress || 71}% | 25 min completed | 11 min remaining
          </div>
        </div>

        <!-- Compact Journey Bar -->
        ${compactBar}

        <!-- Stage Header Card -->
        <div class="stage-header-card card" style="margin-bottom: 20px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; flex-wrap:wrap; gap:12px;">
            <div>
              <div class="hero-badge" style="display:inline-block; margin-bottom:8px;">STAGE 6 • PRACTICE &amp; GAMES HUB</div>
              <h1 style="font-size: 26px; font-weight: 800; color: #174F2E; margin: 0 0 6px 0;">Gene Expression Practice Hub</h1>
              <div style="font-size: 14px; font-weight: 600; color: #64748B;">Complete the 3 core activities to advance to Explain</div>
            </div>
            <div style="display:flex; gap:8px;">
              <span class="metric-pill">Core: ${coreCompletedCount}/3</span>
              <span class="metric-pill">86% milestone</span>
            </div>
          </div>
        </div>

        <!-- Activities Grid (6 Activities) -->
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 18px; margin-bottom: 24px;">
          ${activities.map((act, idx) => {
            let isActCompleted = false;
            if (act.id === 'moleculeMatch') isActCompleted = core1;
            else if (act.id === 'transcriptionOrTranslation') isActCompleted = core2;
            else if (act.id === 'sequenceBuilder') isActCompleted = core3;
            else if (act.id === 'spotTheError') isActCompleted = !!p.spotErrorCorrect;
            else if (act.id === 'expressionChallenge') isActCompleted = !!p.expressionChallengeCorrect;
            else if (act.id === 'mistakeReview') isActCompleted = !!p.mistakeReviewCompleted;

            const isCore = act.category === 'core';

            return `
              <div class="card practice-activity-card" style="padding: 18px; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
                    <span style="font-size:11px; font-weight:800; color:${isCore ? '#16A34A' : '#D97706'}; background:${isCore ? '#DCFCE7' : '#FEF3C7'}; padding:3px 8px; border-radius:10px;">
                      ${isCore ? 'CORE REQUIREMENT' : 'CHALLENGE'}
                    </span>
                    <span style="font-size:12px; font-weight:700; color:${isActCompleted ? '#16A34A' : '#64748B'};">
                      ${isActCompleted ? '✓ Completed' : 'Pending'}
                    </span>
                  </div>
                  <h3 style="font-size:16px; font-weight:800; color:#1E293B; margin:0 0 4px 0;">${act.title}</h3>
                  <div style="font-size:12.5px; color:#64748B; margin-bottom:14px;">${act.titleVi || ''}</div>
                </div>

                <button type="button" class="btn ${isActCompleted ? 'btn-outline' : 'btn-primary'}" data-launch-activity="${act.id}" style="width:100%; font-weight:700;">
                  ${isActCompleted ? 'Review Activity' : 'Start Activity →'}
                </button>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Next Step / Results Action -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <a href="#/gene-expression/visual-lab" class="btn btn-secondary">
            ← Back to Visual Lab
          </a>
          <button type="button" class="btn btn-primary" id="btn-view-practice-results" style="padding:12px 24px; font-weight:800;" ${isPracticeComplete ? '' : 'disabled'}>
            ${isPracticeComplete ? 'VIEW PRACTICE RESULTS →' : 'Complete 3 Core Activities to Continue ( ' + coreCompletedCount + '/3)'}
          </button>
        </div>
      </div>
    `;
  }

  // Activity workspace renderer
  function renderPracticeActivityWorkspace(activityId) {
    const pkg = getPkg();
    const state = getState();
    const practiceConfig = pkg.practice || {};
    const activities = practiceConfig.activities || [];
    const act = activities.find(a => a.id === activityId) || activities[0];

    return `
      <div class="page-container">
        <div class="card" style="padding: 24px; max-width: 800px; margin: 0 auto;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
            <div>
              <span class="hero-badge">PRACTICE ACTIVITY</span>
              <h2 style="font-size:20px; font-weight:800; color:#174F2E; margin:4px 0 0 0;">${act.title}</h2>
            </div>
            <button type="button" class="btn btn-secondary" id="btn-back-to-practice-hub">← Back to Hub</button>
          </div>

          <!-- Activity specific content -->
          ${renderSpecificActivityContent(act)}

          <div style="margin-top:20px; text-align:right;">
            <button type="button" class="btn btn-primary" data-complete-act-id="${act.id}" style="font-weight:700;">
              Mark Activity Complete ✓
            </button>
          </div>
        </div>
      </div>
    `;
  }

  function renderSpecificActivityContent(act) {
    if (act.type === 'matching') {
      return `
        <div style="display:flex; flex-direction:column; gap:10px;">
          <p style="font-size:13.5px; color:#475569;">Match each core molecular player with its precise scientific role:</p>
          ${(act.pairs || []).map((p, i) => `
            <div class="card practice-activity-row" style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; border-radius:6px; font-size:13px;">
              <span class="activity-row-term" style="font-weight:700;">${p.term}</span>
              <span class="activity-row-def">→ ${p.definition}</span>
            </div>
          `).join('')}
        </div>
      `;
    }
    if (act.type === 'classification') {
      return `
        <div style="display:flex; flex-direction:column; gap:10px;">
          <p style="font-size:13.5px; color:var(--color-text-secondary);">Classify statements into TRANSCRIPTION, TRANSLATION, or BOTH:</p>
          ${(act.statements || []).map((s, i) => `
            <div class="card practice-activity-row" style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; border-radius:6px; font-size:13px;">
              <span class="activity-row-statement">${s.text}</span>
              <span style="font-weight:800; font-size:11px; padding:3px 8px; border-radius:4px; background:#EFF6FF; color:#1E40AF;">${s.category}</span>
            </div>
          `).join('')}
        </div>
      `;
    }
    if (act.type === 'sequence') {
      return `
        <div style="display:flex; flex-direction:column; gap:10px;">
          <p style="font-size:13.5px; color:var(--color-text-secondary);">Canonical 5-step sequence of Gene Expression events:</p>
          ${(act.steps || []).map((s, i) => `
            <div class="card practice-activity-row" style="display:flex; gap:12px; align-items:center; padding:10px 14px; border-radius:6px; font-size:13px;">
              <span class="seq-order-pill" style="font-weight:800; width:24px; height:24px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center;">${s.order}</span>
              <span class="activity-row-statement">${s.text}</span>
            </div>
          `).join('')}
        </div>
      `;
    }
    return `<div style="padding:20px; text-align:center; color:#64748B;">Interactive activity practice session.</div>`;
  }

  // Practice result view
  function renderPracticeResult() {
    const state = getState();
    return `
      <div class="page-container">
        <div class="card" style="padding: 28px; max-width: 760px; margin: 0 auto; text-align:center;">
          <div class="hero-badge" style="display:inline-block; margin-bottom:12px;">STAGE 6 COMPLETE ✓</div>
          <h1 style="font-size:26px; font-weight:800; color:#174F2E; margin:0 0 8px 0;">Practice &amp; Games Mastered</h1>
          <p style="font-size:15px; color:#475569; margin:0 0 20px 0;">
            All 3 core practice activities completed successfully! You have unlocked Stage 7: Explain.
          </p>

          <div style="display:flex; justify-content:center; gap:20px; margin-bottom:24px;">
            <div class="summary-card" style="padding:14px 24px; border:1px solid #E2E8F0; border-radius:8px;">
              <div style="font-size:22px; font-weight:800; color:#16A34A;">86%</div>
              <div style="font-size:12px; color:#64748B;">Journey Progress</div>
            </div>
            <div class="summary-card" style="padding:14px 24px; border:1px solid #E2E8F0; border-radius:8px;">
              <div style="font-size:22px; font-weight:800; color:#2563EB;">30 min</div>
              <div style="font-size:12px; color:#64748B;">Time Completed</div>
            </div>
            <div class="summary-card" style="padding:14px 24px; border:1px solid #E2E8F0; border-radius:8px;">
              <div style="font-size:22px; font-weight:800; color:#7C3AED;">6 min</div>
              <div style="font-size:12px; color:#64748B;">Remaining Time</div>
            </div>
          </div>

          <a href="#/gene-expression/explain" class="btn btn-primary" style="padding:12px 32px; font-weight:800; font-size:15px;">
            CONTINUE TO EXPLAIN →
          </a>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 5. ATTACH EVENT HANDLERS
  // ==========================================================================
  function attachTopicEvents(routeId) {
    if (routeId === 'visual-lab' && window.BioBridgeVisualLabEngine && window.BioBridgeGeneVisualLabConfig && window.BioBridgeGeneVisualLabScene) {
      const container = document.getElementById('main-content');
      if (container) {
        window.BioBridgeVisualLabEngine.mount(container, 'gene-expression', window.BioBridgeGeneVisualLabConfig, window.BioBridgeGeneVisualLabScene);
        return;
      }
    }

    // Transcription Stepper
    const stepBtns = document.querySelectorAll('[data-transcription-step]');
    stepBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        activeDnaToRnaStep = parseInt(e.currentTarget.getAttribute('data-transcription-step'), 10) || 1;
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // Transcription Quick Check
    const qcBtns = document.querySelectorAll('#dna-to-rna-quick-check [data-qc-idx]');
    qcBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        dnaToRnaQuickAnswer = parseInt(e.currentTarget.getAttribute('data-qc-idx'), 10);
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // Complete Stage 3 button
    const btnCompleteDnaToRna = document.getElementById('btn-complete-dna-to-rna');
    if (btnCompleteDnaToRna) {
      btnCompleteDnaToRna.addEventListener('click', function() {
        if (window.BioBridgeState && typeof window.BioBridgeState.completeStage === 'function') {
          window.BioBridgeState.completeStage('dnaToRna');
        }
        window.location.hash = '#/gene-expression/from-mrna-to-protein';
      });
    }

    // Translation Stepper
    const transStepBtns = document.querySelectorAll('[data-translation-step]');
    transStepBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        activeMrnaToProteinStep = parseInt(e.currentTarget.getAttribute('data-translation-step'), 10) || 1;
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // Translation Quick Check
    const transQcBtns = document.querySelectorAll('#mrna-to-protein-quick-check [data-qc-idx]');
    transQcBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        mrnaToProteinQuickAnswer = parseInt(e.currentTarget.getAttribute('data-qc-idx'), 10);
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // Complete Stage 4 button
    const btnCompleteMrnaToProtein = document.getElementById('btn-complete-mrna-to-protein');
    if (btnCompleteMrnaToProtein) {
      btnCompleteMrnaToProtein.addEventListener('click', function() {
        if (window.BioBridgeState && typeof window.BioBridgeState.completeStage === 'function') {
          window.BioBridgeState.completeStage('mrnaToProtein');
        }
        window.location.hash = '#/gene-expression/visual-lab';
      });
    }

    // Verify Visual Lab
    const btnVerifyLab = document.getElementById('btn-verify-visual-lab');
    if (btnVerifyLab) {
      btnVerifyLab.addEventListener('click', function() {
        visualLabSession.verified = true;
        visualLabSession.activeStep = 5;
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    }

    // Complete Stage 5 button
    const btnCompleteLab = document.getElementById('btn-complete-visual-lab');
    if (btnCompleteLab) {
      btnCompleteLab.addEventListener('click', function() {
        if (window.BioBridgeState && typeof window.BioBridgeState.completeStage === 'function') {
          window.BioBridgeState.completeStage('visualLab');
        }
        window.location.hash = '#/gene-expression/practice';
      });
    }

    // Visual Lab Stepper Item Navigation
    const geStepItems = document.querySelectorAll('.lab-step-item[data-ge-step-id]');
    geStepItems.forEach(item => {
      item.addEventListener('click', function() {
        const stepId = parseInt(this.getAttribute('data-ge-step-id'), 10);
        if (stepId && stepId >= 1 && stepId <= 5) {
          visualLabSession.activeStep = stepId;
          if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
            window.BioBridgeRouter.handleRoute();
          }
        }
      });
    });

    // Visual Lab Stepper Prev / Next / Reset
    const btnGePrev = document.getElementById('btn-ge-prev-step');
    if (btnGePrev) {
      btnGePrev.addEventListener('click', function() {
        if (visualLabSession.activeStep > 1) {
          visualLabSession.activeStep -= 1;
          if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
            window.BioBridgeRouter.handleRoute();
          }
        }
      });
    }

    const btnGeNext = document.getElementById('btn-ge-next-step');
    if (btnGeNext) {
      btnGeNext.addEventListener('click', function() {
        if (visualLabSession.activeStep < 5) {
          visualLabSession.activeStep = (visualLabSession.activeStep || 1) + 1;
          if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
            window.BioBridgeRouter.handleRoute();
          }
        }
      });
    }

    const btnGeReset = document.getElementById('btn-ge-reset-step');
    if (btnGeReset) {
      btnGeReset.addEventListener('click', function() {
        visualLabSession.verified = false;
        visualLabSession.activeStep = 1;
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    }

    // Visual Lab Hint Toggle
    const btnGeHint = document.getElementById('btn-ge-step-hint');
    if (btnGeHint) {
      btnGeHint.addEventListener('click', function() {
        visualLabSession.showStepHint = !visualLabSession.showStepHint;
        const box = document.getElementById('ge-step-hint-box');
        if (box) {
          box.classList.toggle('is-hidden', !visualLabSession.showStepHint);
        }
        this.innerHTML = visualLabSession.showStepHint ? '💡 Hide Hint' : '💡 Need Hint';
      });
    }

    const btnCloseGeHint = document.getElementById('btn-close-ge-hint');
    if (btnCloseGeHint) {
      btnCloseGeHint.addEventListener('click', function() {
        visualLabSession.showStepHint = false;
        const box = document.getElementById('ge-step-hint-box');
        if (box) box.classList.add('is-hidden');
        if (btnGeHint) btnGeHint.innerHTML = '💡 Need Hint';
      });
    }

    // On-Demand Progress Modal
    const btnGeProgress = document.getElementById('btn-ge-focus-progress');
    const geProgressOverlay = document.getElementById('ge-focus-progress-overlay');
    const btnCloseGeProgress = document.getElementById('btn-close-ge-progress-modal');
    if (btnGeProgress && geProgressOverlay) {
      btnGeProgress.addEventListener('click', function() {
        geProgressOverlay.classList.remove('is-hidden');
      });
    }
    if (btnCloseGeProgress && geProgressOverlay) {
      btnCloseGeProgress.addEventListener('click', function() {
        geProgressOverlay.classList.add('is-hidden');
      });
    }
    if (geProgressOverlay) {
      geProgressOverlay.addEventListener('click', function(e) {
        if (e.target === geProgressOverlay) {
          geProgressOverlay.classList.add('is-hidden');
        }
      });
    }

    // Fullscreen Focus Toggle
    const btnGeFullscreen = document.getElementById('btn-ge-focus-fullscreen');
    if (btnGeFullscreen) {
      btnGeFullscreen.addEventListener('click', function() {
        const labContainer = document.querySelector('.focus-lab-container');
        if (labContainer) {
          const isFs = labContainer.classList.toggle('focus-fullscreen');
          btnGeFullscreen.innerHTML = isFs ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
        }
      });
    }

    // Reset Full Flow
    const btnGeResetFull = document.getElementById('btn-ge-reset-full');
    if (btnGeResetFull) {
      btnGeResetFull.addEventListener('click', function() {
        visualLabSession.verified = false;
        visualLabSession.activeStep = 1;
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    }

    // Escape Key Handling
    function handleGeEscape(e) {
      if (e.key === 'Escape') {
        const overlay = document.getElementById('ge-focus-progress-overlay');
        if (overlay && !overlay.classList.contains('is-hidden')) {
          overlay.classList.add('is-hidden');
          return;
        }
        const labContainer = document.querySelector('.focus-lab-container');
        if (labContainer && labContainer.classList.contains('focus-fullscreen')) {
          labContainer.classList.remove('focus-fullscreen');
          if (btnGeFullscreen) btnGeFullscreen.innerHTML = '⛶ Fullscreen';
        }
      }
    }
    document.addEventListener('keydown', handleGeEscape);

    // Visual Lab Legend Toggle
    const btnGeLegend = document.getElementById('btn-ge-toggle-legend');
    if (btnGeLegend) {
      btnGeLegend.addEventListener('click', function() {
        const isColl = (visualLabSession.legendCollapsed !== false);
        visualLabSession.legendCollapsed = !isColl;
        const content = document.getElementById('ge-lab-legend-content');
        if (content) {
          content.classList.toggle('is-hidden', visualLabSession.legendCollapsed);
          content.classList.toggle('is-collapsed', visualLabSession.legendCollapsed);
        }
        this.innerHTML = visualLabSession.legendCollapsed ? 'Legend ⓘ' : 'Hide Legend ✕';
      });
    }

    // Visual Lab Zoom Controls
    const btnGeZoomIn = document.getElementById('btn-ge-zoom-in');
    const btnGeZoomOut = document.getElementById('btn-ge-zoom-out');
    const btnGeZoomReset = document.getElementById('btn-ge-zoom-reset');

    function updateGeZoomDisplay() {
      const z = visualLabSession.zoomLevel || 100;
      const svgWrapper = document.querySelector('.workspace-svg-wrapper');
      if (svgWrapper) {
        svgWrapper.classList.remove('zoom-115', 'zoom-130');
        if (z === 115) svgWrapper.classList.add('zoom-115');
        else if (z === 130) svgWrapper.classList.add('zoom-130');
      }
      if (btnGeZoomReset) {
        btnGeZoomReset.textContent = `${z}%`;
      }
    }

    if (btnGeZoomIn) {
      btnGeZoomIn.addEventListener('click', function() {
        let z = visualLabSession.zoomLevel || 100;
        if (z === 100) z = 115;
        else if (z === 115) z = 130;
        visualLabSession.zoomLevel = z;
        updateGeZoomDisplay();
      });
    }
    if (btnGeZoomOut) {
      btnGeZoomOut.addEventListener('click', function() {
        let z = visualLabSession.zoomLevel || 100;
        if (z === 130) z = 115;
        else if (z === 115) z = 100;
        visualLabSession.zoomLevel = z;
        updateGeZoomDisplay();
      });
    }
    if (btnGeZoomReset) {
      btnGeZoomReset.addEventListener('click', function() {
        visualLabSession.zoomLevel = 100;
        updateGeZoomDisplay();
      });
    }

    // Toolbox item interaction in Gene Expression Visual Lab
    const geToolboxCards = document.querySelectorAll('.visual-lab-toolbox-col .toolbox-card');
    geToolboxCards.forEach(card => {
      card.addEventListener('click', function() {
        const compId = this.getAttribute('data-component');
        const curStep = visualLabSession.activeStep || 1;
        if (curStep === 1 && compId === 'dnaTemplate') {
          visualLabSession.activeStep = 2;
        } else if (curStep === 2 && compId === 'rnaPolymerase') {
          visualLabSession.activeStep = 3;
        } else if (curStep === 3 && (compId === 'mrna' || compId === 'codon')) {
          visualLabSession.activeStep = 4;
        } else if (curStep === 4 && compId === 'ribosome') {
          visualLabSession.activeStep = 5;
        } else if (curStep === 5 && compId === 'polypeptide') {
          visualLabSession.verified = true;
        }
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // Launch practice activity
    const launchBtns = document.querySelectorAll('[data-launch-activity]');
    launchBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        activePracticeActivityId = e.currentTarget.getAttribute('data-launch-activity');
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // Back to hub
    const btnBackHub = document.getElementById('btn-back-to-practice-hub');
    if (btnBackHub) {
      btnBackHub.addEventListener('click', function() {
        activePracticeActivityId = null;
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    }

    // Mark activity complete
    const markCompleteBtns = document.querySelectorAll('[data-complete-act-id]');
    markCompleteBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const actId = e.currentTarget.getAttribute('data-complete-act-id');
        const s = getState();
        if (!s.practice) s.practice = {};
        if (actId === 'moleculeMatch') s.practice.moleculeMatchCompleted = true;
        else if (actId === 'transcriptionOrTranslation') s.practice.transcriptionOrTranslationCompleted = true;
        else if (actId === 'sequenceBuilder') s.practice.sequenceBuilderCompleted = true;

        activePracticeActivityId = null;
        if (window.BioBridgeState && typeof window.BioBridgeState.savePractice === 'function') {
          window.BioBridgeState.savePractice(s.practice);
        }
        if (window.BioBridgeRouter && window.BioBridgeRouter.handleRoute) {
          window.BioBridgeRouter.handleRoute();
        }
      });
    });

    // View Practice Results
    const btnViewResults = document.getElementById('btn-view-practice-results');
    if (btnViewResults) {
      btnViewResults.addEventListener('click', function() {
        if (window.BioBridgeState && typeof window.BioBridgeState.completeStage === 'function') {
          window.BioBridgeState.completeStage('practiceGames');
        }
        window.location.hash = '#/gene-expression/practice-result';
      });
    }
  }

  // ==========================================================================
  // 6. ROUTE REGISTRATION WITH BIOBRIDGE ROUTER (§4)
  // ==========================================================================
  function renderLegacyMigrationNotice() {
    return `
      <div class="legacy-migration-notice-banner" style="background:#EFF6FF;border:1.5px solid #93C5FD;border-radius:12px;padding:16px 20px;margin:16px auto 20px auto;max-width:960px;display:flex;align-items:center;justify-content:space-between;gap:16px;box-shadow:0 4px 12px rgba(37,99,235,0.08);">
        <div style="display:flex;align-items:center;gap:12px;">
          <span style="font-size:24px;">🔄</span>
          <div>
            <div style="font-size:14px;font-weight:800;color:#1E40AF;">This topic has been reorganized into a new learning pathway.</div>
            <div style="font-size:12.5px;color:#3B82F6;margin-top:2px;">Chủ đề Biểu hiện gene cũ đã được nâng cấp thành 4 chuyên đề chuẩn SGK 12 (Bài 2). Dữ liệu lịch sử của bạn vẫn được bảo lưu an toàn.</div>
          </div>
        </div>
        <a href="#/genetic-information-flow" style="display:inline-block;padding:8px 16px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:12.5px;font-weight:800;text-decoration:none;white-space:nowrap;">
          SANG CỤM MỚI →
        </a>
      </div>
    `;
  }

  function registerRoutes() {
    if (!window.BioBridgeRouter || typeof window.BioBridgeRouter.registerRoute !== 'function') {
      return;
    }

    const router = window.BioBridgeRouter;

    // 1. Landing
    router.registerRoute('#/gene-expression', {
      id: 'landing',
      title: 'Gene Expression Landing',
      render: function() {
        const base = window.BioBridgeViews ? window.BioBridgeViews.renderLanding() : '<div>Loading Landing...</div>';
        return renderLegacyMigrationNotice() + base;
      }
    });

    // 2. Dashboard
    router.registerRoute('#/gene-expression/dashboard', {
      id: 'dashboard',
      title: 'Gene Expression Dashboard',
      screenNum: '02',
      render: function() {
        const base = window.BioBridgeViews ? window.BioBridgeViews.renderDashboard() : '<div>Loading Dashboard...</div>';
        return renderLegacyMigrationNotice() + base;
      }
    });

    // 3. Journey
    router.registerRoute('#/gene-expression/journey', {
      id: 'journey',
      title: 'Gene Expression Journey',
      screenNum: '03',
      render: function() {
        const base = window.BioBridgeViews ? window.BioBridgeViews.renderJourney() : '<div>Loading Journey...</div>';
        return renderLegacyMigrationNotice() + base;
      }
    });

    // 4. Discover
    router.registerRoute('#/gene-expression/discover', {
      id: 'discover',
      title: 'Discover',
      screenNum: '04',
      stage: 'Stage 1',
      render: function() {
        const base = window.BioBridgeViews ? window.BioBridgeViews.renderDiscover() : '<div>Loading Discover...</div>';
        return renderLegacyMigrationNotice() + base;
      }
    });

    // 5. BioLexicon
    router.registerRoute('#/gene-expression/biolexicon', {
      id: 'biolexicon',
      title: 'BioLexicon',
      screenNum: '05',
      stage: 'Stage 2',
      render: function() {
        const base = window.BioBridgeViews ? window.BioBridgeViews.renderBiolexicon() : '<div>Loading BioLexicon...</div>';
        return renderLegacyMigrationNotice() + base;
      }
    });

    // 6. Stage 3: From DNA to RNA
    router.registerRoute('#/gene-expression/from-dna-to-rna', {
      id: 'dnaToRna',
      title: 'From DNA to RNA',
      screenNum: '06',
      stage: 'Stage 3',
      render: renderDnaToRna,
      attachEvents: function() { attachTopicEvents('dnaToRna'); }
    });

    // 7. Stage 4: From mRNA to Protein
    router.registerRoute('#/gene-expression/from-mrna-to-protein', {
      id: 'mrnaToProtein',
      title: 'From mRNA to Protein',
      screenNum: '07',
      stage: 'Stage 4',
      render: renderMrnaToProtein,
      attachEvents: function() { attachTopicEvents('mrnaToProtein'); }
    });

    // 8. Stage 5: Visual Lab
    router.registerRoute('#/gene-expression/visual-lab', {
      id: 'visual-lab',
      title: 'Visual Lab',
      screenNum: '08',
      stage: 'Stage 5',
      render: renderVisualLab,
      attachEvents: function() { attachTopicEvents('visual-lab'); }
    });

    // 9. Stage 6: Practice & Games Hub
    router.registerRoute('#/gene-expression/practice', {
      id: 'practice',
      title: 'Practice & Games Hub',
      screenNum: '09',
      stage: 'Stage 6',
      render: function() {
        const raw = router.getCurrentHash ? router.getCurrentHash() : '';
        let act = null;
        if (raw.indexOf('activity=') !== -1) {
          const match = raw.match(/activity=([^&]+)/);
          if (match) act = match[1];
        }
        return renderPracticeHub(act);
      },
      attachEvents: function() { attachTopicEvents('practice'); }
    });

    // 10. Stage 6: Practice Result
    router.registerRoute('#/gene-expression/practice-result', {
      id: 'practice-result',
      title: 'Practice Results',
      screenNum: '10',
      stage: 'Stage 6',
      render: renderPracticeResult,
      attachEvents: function() { attachTopicEvents('practice-result'); }
    });

    // 11. Stage 7: Explain
    router.registerRoute('#/gene-expression/explain', {
      id: 'explain',
      title: 'Explain Your Understanding',
      screenNum: '11',
      stage: 'Stage 7',
      render: function() {
        return window.BioBridgeViews ? window.BioBridgeViews.renderExplain() : '<div>Loading Explain...</div>';
      }
    });

    // 12. Stage 8: Check & Reflect
    router.registerRoute('#/gene-expression/check-reflect', {
      id: 'check-reflect',
      title: 'Check & Reflect',
      screenNum: '12',
      stage: 'Stage 8',
      render: function() {
        return window.BioBridgeViews ? window.BioBridgeViews.renderCheckReflect() : '<div>Loading Check & Reflect...</div>';
      }
    });

    // 13. My Progress (Topic detail)
    router.registerRoute('#/my-progress/gene-expression', {
      id: 'my-progress',
      title: 'My Progress',
      screenNum: '13',
      render: function() {
        return window.BioBridgeViews ? window.BioBridgeViews.renderMyProgress() : '<div>Loading My Progress...</div>';
      }
    });
  }

  // Auto register routes immediately if router is ready, or on DOMContentLoaded
  if (typeof window !== 'undefined') {
    if (window.BioBridgeRouter) {
      registerRoutes();
    } else {
      window.addEventListener('DOMContentLoaded', function() {
        if (window.BioBridgeRouter) {
          registerRoutes();
        }
      });
    }
  }

  // Public exports
  const BioBridgeGeneExpressionViews = {
    renderLanding: function(mode) {
      return (window.BioBridgeViews && window.BioBridgeViews.renderGeneExpressionLanding)
        ? window.BioBridgeViews.renderGeneExpressionLanding(mode)
        : (window.BioBridgeViews ? window.BioBridgeViews.renderLanding() : '<div>Gene Expression Landing</div>');
    },
    renderDiscover: function(mode) {
      return (window.BioBridgeViews && window.BioBridgeViews.renderGeneExpressionDiscover)
        ? window.BioBridgeViews.renderGeneExpressionDiscover(mode)
        : (window.BioBridgeViews ? window.BioBridgeViews.renderDiscover() : '<div>Gene Expression Discover</div>');
    },
    renderDnaToRna: renderDnaToRna,
    renderMrnaToProtein: renderMrnaToProtein,
    renderVisualLab: renderVisualLab,
    renderPracticeHub: renderPracticeHub,
    renderPracticeResult: renderPracticeResult,
    registerRoutes: registerRoutes,
    attachTopicEvents: attachTopicEvents
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneExpressionViews = BioBridgeGeneExpressionViews;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioBridgeGeneExpressionViews;
  }
})();
