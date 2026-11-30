// ==========================================================================
// BIOBRIDGE — STEP 27E33
// TOPIC 2: RNA & TRANSCRIPTION — 100% REFERENCE UI PARITY VIEWS
// Reuses exact DNA Replication DOM shells, CSS classes, BioBridgeComponents
// Isolated Storage Key: biobridge-rna-transcription-state
// Total Minutes: 35 | 8 Canonical Stages + Post-Journey Report
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'rna-transcription';
  var STORAGE_KEY = 'biobridge-rna-transcription-state';
  var TOTAL_MINUTES = 35;

  if (typeof window !== 'undefined' && window.BioBridgeRouter && typeof window.BioBridgeRouter.renderCurrentRoute !== 'function') {
    window.BioBridgeRouter.renderCurrentRoute = function() {
      if (typeof window.BioBridgeRouter.handleRoute === 'function') {
        window.BioBridgeRouter.handleRoute();
      }
    };
  }

  var ui = {
    discoverQIdx: 0,
    discoverAnswers: {},
    bioSearch: '',
    selectedTermId: 'rna',
    stage3Tab: 'dnaVsRna', // 'dnaVsRna' or 'threeTypes'
    stage3Part: 'sugar',
    stage4Tab: 'transcription', // 'transcription' or 'reverseTranscription'
    stage4Phase: 'elongation',
    activePracticeId: null,

    // Core 1: dnaOrRna (Classify items)
    classifyIdx: 0,
    classifyAnswers: {},
    classifyChecked: false,

    // Core 2: whichRna (Match RNA types)
    whichRnaIdx: 0,
    whichRnaAnswers: {},
    whichRnaChecked: false,

    // Core 3: transcribeSequence
    seqRoundIdx: 0,
    seqBuilt: [],
    seqFeedback: null,
    seqCompletedRounds: {},

    // Challenge 4: directionDetective
    detectiveAnswers: {},
    detectiveChecked: false,

    // Challenge 5: spotError
    spotAnswers: {},
    spotChecked: false,

    // Adaptive 6: mistakeReview
    mistakeAnswers: {},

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
    return (typeof window !== 'undefined' && window.BIOBRIDGE_TOPIC_RNA_TRANSCRIPTION) || null;
  }

  function getStages() {
    var pkg = getPkg();
    return (pkg && Array.isArray(pkg.stages)) ? pkg.stages : [];
  }

  function getTerms() {
    var pkg = getPkg();
    return (pkg && pkg.biolexicon && Array.isArray(pkg.biolexicon.terms)) ? pkg.biolexicon.terms : [];
  }

  function getIcons() {
    return (typeof window !== 'undefined' && window.BioBridgeComponents && window.BioBridgeComponents.ICONS) || {};
  }

  function getMode() {
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return window.LearningModeEngine.getCurrentMode();
    }
    return 'scaffold';
  }

  function getModeClass(mode) {
    return (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getModeClass === 'function')
      ? window.LearningModeEngine.getModeClass(mode)
      : ('mode-' + mode);
  }

  function isReviewMode() {
    var h = (typeof window !== 'undefined' && window.location && window.location.hash) || '';
    return /[?&]review=1(?:&|$)/.test(h);
  }

  function escapeHtml(str) {
    return String(str === undefined || str === null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function isBridgeMode(mode) { return mode === 'bridge'; }
  function isScaffoldMode(mode) { return mode === 'scaffold'; }
  function isImmersionMode(mode) { return mode === 'immersion'; }

  function renderSubtitleVi(textVi, mode, customStyle) {
    if (isImmersionMode(mode) || !textVi) return '';
    var style = customStyle || 'font-size:13.5px; color:#0284C7; font-style:italic; margin-top:2px;';
    if (isScaffoldMode(mode)) {
      return `<div style="${style}"><span style="font-size:10px; font-weight:700; background:#E0F2FE; color:#0369A1; padding:1px 5px; border-radius:3px; margin-right:4px;">VN</span>${textVi}</div>`;
    }
    return `<div style="${style}">${textVi}</div>`;
  }

  // --------------------------------------------------------------------------
  // ISOLATED TOPIC STATE STORE
  // --------------------------------------------------------------------------
  function getCanonicalCompletedStages(s) {
    if (!s || !Array.isArray(s.completedStages)) return [];
    var stages = getStages();
    var canonicalIds = stages.length > 0
      ? stages.map(function(stg) { return stg.id; })
      : ['discover', 'biolexicon', 'dnaVsRna', 'transcriptionMechanisms', 'visualLab', 'practiceGames', 'explain', 'checkReflect'];
    var normalized = [];
    s.completedStages.forEach(function(sid) {
      var cid = sid;
      if (cid === 'practice') cid = 'practiceGames';
      if (cid === 'transcription') cid = 'transcriptionMechanisms';
      if (canonicalIds.indexOf(cid) !== -1 && normalized.indexOf(cid) === -1) {
        normalized.push(cid);
      }
    });
    return normalized;
  }

  function getDefaultState() {
    return {
      topicId: TOPIC_ID,
      progress: 0,
      timeCompleted: 0,
      timeRemaining: TOTAL_MINUTES,
      completedStages: [],
      currentStage: 'discover',
      nextStage: 'discover',
      resumeStage: 'discover',
      journeyCompleted: false,
      discoverAnswers: {},
      discoverCompleted: false,
      exploredTerms: [],
      selectedBiolexiconTerm: 'rna',
      dnaVsRnaCompleted: false,
      transcriptionCompleted: false,
      visualLabCompleted: false,
      practice: {
        dnaOrRnaCompleted: false,
        whichRnaCompleted: false,
        transcribeCompleted: false,
        directionDetectiveCompleted: false,
        spotErrorCompleted: false,
        mistakeReviewCompleted: false,
        mistakes: [],
        mistakeHistory: []
      },
      practiceCompleted: false,
      explain: {
        mode: 'write',
        writtenResponse: '',
        submitted: false,
        scienceChecks: {},
        score: 0,
        completed: false
      },
      checkReflect: {
        finalCheck: {
          submitted: false,
          answers: {},
          score: 0,
          total: 5,
          results: []
        },
        reflection: {
          clearestIdea: '',
          reviewTarget: '',
          confidence: '',
          submitted: false
        },
        completed: false
      },
      updatedAt: null
    };
  }

  function loadTopicState() {
    var def = getDefaultState();
    try {
      if (typeof localStorage === 'undefined') return def;
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return def;
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return def;
      var merged = Object.assign({}, def, parsed);
      merged.practice = Object.assign({}, def.practice, parsed.practice || {});
      merged.explain = Object.assign({}, def.explain, parsed.explain || {});
      merged.checkReflect = Object.assign({}, def.checkReflect, parsed.checkReflect || {});
      merged.checkReflect.finalCheck = Object.assign({}, def.checkReflect.finalCheck, (parsed.checkReflect && parsed.checkReflect.finalCheck) || {});
      merged.checkReflect.reflection = Object.assign({}, def.checkReflect.reflection, (parsed.checkReflect && parsed.checkReflect.reflection) || {});
      if (!Array.isArray(merged.completedStages)) merged.completedStages = [];
      merged.completedStages = getCanonicalCompletedStages(merged);
      if (!Array.isArray(merged.exploredTerms)) merged.exploredTerms = [];
      if (!Array.isArray(merged.practice.mistakes)) merged.practice.mistakes = [];
      syncProgressMetrics(merged);
      return merged;
    } catch (e) {
      return def;
    }
  }

  function syncProgressMetrics(s) {
    var stages = getStages();
    var highestIdx = -1;
    stages.forEach(function(stg, idx) {
      if (s.completedStages.indexOf(stg.id) !== -1) highestIdx = idx;
    });

    if (highestIdx === -1) {
      s.progress = 0;
      s.timeCompleted = 0;
      s.timeRemaining = TOTAL_MINUTES;
      s.journeyCompleted = false;
    } else {
      var st = stages[highestIdx];
      s.progress = st.progressOnComplete;
      s.timeCompleted = st.cumulativeMinutes || 0;
      s.timeRemaining = Math.max(0, TOTAL_MINUTES - s.timeCompleted);
      s.journeyCompleted = (highestIdx === stages.length - 1);
    }

    var resume = null;
    for (var i = 0; i < stages.length; i++) {
      if (s.completedStages.indexOf(stages[i].id) === -1) {
        resume = stages[i].id;
        break;
      }
    }
    s.resumeStage = resume;
    s.nextStage = resume;
    if (!s.currentStage || (resume && s.completedStages.indexOf(s.currentStage) !== -1)) {
      s.currentStage = resume || 'checkReflect';
    }
  }

  function saveTopicState(s) {
    try {
      syncProgressMetrics(s);
      s.updatedAt = new Date().toISOString();
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
      }
      if (typeof window !== 'undefined' && window.BioBridgeViews && typeof window.BioBridgeViews.renderHeader === 'function') {
        window.BioBridgeViews.renderHeader();
      }
    } catch (e) {
      console.warn('[RnaTranscription] Could not persist state:', e);
    }
  }

  function completeStageSafe(stageId, mutator) {
    var s = loadTopicState();
    s.completedStages = getCanonicalCompletedStages(s);
    if (isReviewMode() && s.completedStages.indexOf(stageId) !== -1) {
      return s;
    }
    if (typeof mutator === 'function') mutator(s);
    var canonicalId = (stageId === 'practice') ? 'practiceGames' : stageId;
    if (s.completedStages.indexOf(canonicalId) === -1) {
      s.completedStages.push(canonicalId);
    }
    s.completedStages = getCanonicalCompletedStages(s);
    saveTopicState(s);
    return s;
  }

  function recordMistake(s, conceptId, sourceActivity) {
    if (!conceptId) return;
    var exists = s.practice.mistakes.some(function(m) { return m.conceptId === conceptId && !m.resolved; });
    if (!exists) {
      s.practice.mistakes.push({
        conceptId: conceptId,
        sourceActivity: sourceActivity,
        resolved: false,
        recordedAt: new Date().toISOString()
      });
    }
  }

  function getCorePracticeCount(s) {
    var p = (s && s.practice) || {};
    return Number(!!p.dnaOrRnaCompleted) + Number(!!p.whichRnaCompleted) + Number(!!p.transcribeCompleted);
  }

  function getStageById(stageId) {
    var stages = getStages();
    return stages.find(function(s) { return s.id === stageId; }) || stages[0];
  }

  function getResumeCta(s) {
    if (s.journeyCompleted || s.progress >= 100) {
      return { label: 'REVIEW LEARNING JOURNEY', route: '#/rna-transcription/journey?review=1' };
    }
    if (s.completedStages.length === 0 && s.progress === 0) {
      return { label: 'START RNA MISSION →', route: '#/rna-transcription/discover' };
    }
    var st = getStageById(s.resumeStage || 'discover');
    return {
      label: 'CONTINUE: ' + (st ? st.title.toUpperCase() : 'DISCOVER') + ' →',
      route: st ? st.route : '#/rna-transcription/discover'
    };
  }

  function isStageUnlocked(stageId, s) {
    if (!s) return false;
    if (s.journeyCompleted || s.progress >= 100) return true;
    if (stageId === 'discover') return true;
    if (s.completedStages && s.completedStages.indexOf(stageId) !== -1) return true;
    var resume = s.resumeStage || 'discover';
    if (stageId === resume) return true;
    return false;
  }

  function renderLockedStageNotice(stageId, s) {
    var resumeSt = getStageById(s.resumeStage || 'discover');
    var resumeRoute = resumeSt ? resumeSt.route : '#/rna-transcription/discover';
    if (typeof window !== 'undefined' && window.location && window.location.hash !== resumeRoute) {
      setTimeout(function() {
        if (typeof window !== 'undefined' && window.location) window.location.hash = resumeRoute;
      }, 0);
    }
    return `
      <div class="page-container topic-accent-rna-transcription">
        <div class="card" style="padding: 32px; text-align: center; max-width: 600px; margin: 40px auto; border-radius: 16px;">
          <div style="font-size: 32px; margin-bottom: 12px;">🔒</div>
          <h2 style="font-size: 20px; font-weight: 800; color: #0F172A; margin: 0 0 8px 0;">Stage Locked</h2>
          <p style="color: #64748B; font-size: 14px; margin: 0 0 20px 0;">
            Please complete the preceding stage to unlock this topic step.
          </p>
          <a href="${resumeRoute}" class="btn btn-primary" style="background:#0284C7; border-color:#0284C7; padding: 10px 24px;">
            Continue to ${resumeSt ? resumeSt.title : 'Current Step'} →
          </a>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // COMPONENT BRIDGES
  // --------------------------------------------------------------------------
  function renderSharedCompactJourneyBar(s, stageId) {
    if (typeof window !== 'undefined' && window.BioBridgeComponents && typeof window.BioBridgeComponents.renderJourneyCompactBar === 'function') {
      var barState = Object.assign({}, s);
      barState.topicId = TOPIC_ID;
      return window.BioBridgeComponents.renderJourneyCompactBar(barState, stageId);
    }
    return '';
  }

  function renderSharedReviewBanner(stageId, s) {
    if (typeof window !== 'undefined' && window.BioBridgeComponents && typeof window.BioBridgeComponents.renderReviewBanner === 'function') {
      if (!isReviewMode()) return '';
      return window.BioBridgeComponents.renderReviewBanner(stageId, s);
    }
    return '';
  }

  // --------------------------------------------------------------------------
  // 1. ROUTE: #/rna-transcription (Landing)
  // --------------------------------------------------------------------------
  function renderLanding() {
    var s = loadTopicState();
    var pkg = getPkg();
    var mode = getMode();
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);
    var cta = getResumeCta(s);
    var terms = getTerms();

    var heroVisual = (typeof window !== 'undefined' && window.BioBridgeRnaTranscriptionVisuals && typeof window.BioBridgeRnaTranscriptionVisuals.renderHeroVisual === 'function')
      ? window.BioBridgeRnaTranscriptionVisuals.renderHeroVisual()
      : '<div style="height:240px;background:#E0F2FE;border-radius:12px;"></div>';

    var subTitleHtml = isImmersion ? '' : (isBridge ? `<h2 style="font-size:18px; font-weight:700; color:#0284C7; font-style:italic; margin:0 0 16px 0;">RNA và quá trình phiên mã</h2>` : `<h2 style="font-size:16px; font-weight:700; color:#64748B; margin:0 0 16px 0;"><span style="font-size:10.5px; font-weight:700; background:#E0F2FE; color:#0369A1; padding:2px 6px; border-radius:4px; margin-right:6px;">VN</span>RNA và quá trình phiên mã</h2>`);

    var summaryHtml = isBridge
      ? `<p style="font-size:14.5px; color:#334155; line-height:1.6; margin-bottom:8px;">
           Explore the chemical uniqueness of RNA, the distinct functions of mRNA, tRNA, and rRNA, the molecular mechanism of transcription by RNA polymerase (reading 3′ ➔ 5′, synthesizing 5′ ➔ 3′), and reverse transcription.
         </p>
         <p style="font-size:13.5px; color:#0284C7; font-style:italic; line-height:1.5; margin-bottom:20px;">
           Tìm hiểu bản chất hóa học đặc thù của RNA, vai trò chuyên biệt của mRNA, tRNA, rRNA, cơ chế phiên mã (đọc mạch khuôn 3′ ➔ 5′, tổng hợp RNA 5′ ➔ 3′) và quá trình phiên mã ngược.
         </p>`
      : `<p style="font-size:14.5px; color:#334155; line-height:1.6; margin-bottom:20px;">
           Explore the chemical uniqueness of RNA, the distinct functions of mRNA, tRNA, and rRNA, the molecular mechanism of transcription by RNA polymerase (reading 3′ ➔ 5′, synthesizing 5′ ➔ 3′), and reverse transcription.
         </p>`;

    return `
      <div class="page-container topic-accent-rna-transcription ${getModeClass(mode)}">
        <!-- Top Context Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span class="badge" style="background:#E0F2FE; color:#0369A1; font-weight:800; font-size:11px; padding:4px 10px; border-radius:6px;">
              GRADE 12 · MOLECULAR GENETICS
            </span>
            <span class="badge" style="background:#F0FDFA; color:#0F766E; font-weight:800; font-size:11px; padding:4px 10px; border-radius:6px;">
              ACTIVE TOPIC
            </span>
          </div>
          <div style="font-size:13px; font-weight:700; color:#64748B;">
            8 Canonical Stages · ~${TOTAL_MINUTES} Minutes
          </div>
        </div>

        <!-- Hero Section (Shared Parity Structure) -->
        <div class="landing-hero-card card">
          <div class="hero-content">
            <div class="hero-badge">GRADE 12 · MOLECULAR GENETICS</div>
            <h1 class="hero-title">${pkg.metadata ? pkg.metadata.title : 'RNA & Transcription'}</h1>
            ${subTitleHtml}
            ${summaryHtml}

            <!-- Metrics Strip -->
            <div style="display:flex; gap:16px; flex-wrap:wrap; margin-bottom:24px;">
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:8px 14px;">
                <div style="font-size:11px; font-weight:700; color:#64748B;">BIOLEXICON</div>
                <div style="font-size:16px; font-weight:900; color:#0284C7;">${terms.length} Terms</div>
              </div>
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:8px 14px;">
                <div style="font-size:11px; font-weight:700; color:#64748B;">VISUAL LAB</div>
                <div style="font-size:16px; font-weight:900; color:#0D9488;">6 Missions</div>
              </div>
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:8px 14px;">
                <div style="font-size:11px; font-weight:700; color:#64748B;">PRACTICE</div>
                <div style="font-size:16px; font-weight:900; color:#D97706;">6 Activities</div>
              </div>
              <div style="background:#F8FAFC; border:1px solid #E2E8F0; border-radius:10px; padding:8px 14px;">
                <div style="font-size:11px; font-weight:700; color:#64748B;">PROGRESS</div>
                <div style="font-size:16px; font-weight:900; color:#10B981;">${s.progress}%</div>
              </div>
            </div>

            <div class="hero-actions">
              <a href="${cta.route}" class="btn btn-primary" id="btn-start-rna-mission">
                ${cta.label}
              </a>
              <a href="#/rna-transcription/journey" class="btn btn-secondary" id="btn-view-rna-journey">
                VIEW LEARNING JOURNEY
              </a>
            </div>
          </div>

          <div class="hero-illustration">
            ${heroVisual}
            <div style="font-size:12px; color:#0369A1; background:rgba(255,255,255,0.85); border:1px solid #BAE6FD; border-radius:8px; padding:8px 14px; text-align:center; max-width:440px; margin-top:10px; line-height:1.4;">
              <strong>RNA Polymerase</strong> reads the template strand 3′ ➔ 5′ and synthesizes RNA 5′ ➔ 3′ de novo.
            </div>
          </div>
        </div>

        <!-- Goals Cards -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:20px; margin-bottom:28px;">
          <div class="card" style="background:#FFFFFF; border-radius:14px; border:1.5px solid #BAE6FD; padding:20px;">
            <div style="font-size:12px; font-weight:800; color:#0284C7; text-transform:uppercase; margin-bottom:8px;">
              🧬 BIOLOGY GOALS ${isBridge ? '(Mục tiêu Sinh học)' : ''}
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13.5px; color:#334155; line-height:1.6;">
              <li>Distinguish DNA vs RNA chemically (ribose 2′-OH, uracil) and structurally.</li>
              <li>Characterize the roles of mRNA (messenger), tRNA (transfer), and rRNA (ribosome core).</li>
              <li>Master transcription mechanism: RNA polymerase reading template 3′ ➔ 5′, synthesizing RNA 5′ ➔ 3′.</li>
              <li>Understand reverse transcription (RNA ➔ cDNA by reverse transcriptase).</li>
            </ul>
          </div>

          <div class="card" style="background:#FFFFFF; border-radius:14px; border:1.5px solid #99F6E4; padding:20px;">
            <div style="font-size:12px; font-weight:800; color:#0F766E; text-transform:uppercase; margin-bottom:8px;">
              🌐 LANGUAGE & EXPLAIN GOALS ${isBridge ? '(Mục tiêu Ngôn ngữ)' : ''}
            </div>
            <ul style="margin:0; padding-left:18px; font-size:13.5px; color:#334155; line-height:1.6;">
              <li>Master 16 academic molecular genetics terms with native pronunciation.</li>
              <li>Accurately articulate strand directionality without confusing template vs coding.</li>
              <li>Construct scientific explanations using rigorous academic vocabulary in English ${isImmersion ? '' : '& Vietnamese'}.</li>
            </ul>
          </div>
        </div>

        <!-- Bottom Footer Link -->
        <div style="text-align:center; padding:16px 0; color:#94A3B8; font-size:12.5px;">
          BioBridge · Grade 12 Molecular Genetics · Local-First Architecture
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 2. ROUTE: #/rna-transcription/dashboard
  // --------------------------------------------------------------------------
  function renderDashboard() {
    return renderLanding();
  }

  // --------------------------------------------------------------------------
  // 3. ROUTE: #/rna-transcription/journey (DNA Replication Twin Architecture)
  // --------------------------------------------------------------------------
  function renderJourney() {
    var s = loadTopicState();
    s.topicId = TOPIC_ID;
    var mode = getMode();
    var cta = getResumeCta(s);
    var terms = getTerms();

    var titleEn = 'RNA & Transcription';
    var titleVi = 'RNA và quá trình phiên mã';
    var subtitleHtml = window.LearningModeEngine
      ? window.LearningModeEngine.renderSubtitle(titleVi, { mode: mode, className: 'journey-main-subtitle' })
      : (mode !== 'immersion' ? `<div class="journey-main-subtitle">${titleVi}</div>` : '');

    var fullJourneyHtml = (typeof window !== 'undefined' && window.BioBridgeComponents && typeof window.BioBridgeComponents.renderJourneyFull === 'function')
      ? window.BioBridgeComponents.renderJourneyFull(s)
      : '';

    // Route isolation: Journey Map must strictly NOT render Discover callout or diagnostic question content
    if (fullJourneyHtml) {
      fullJourneyHtml = fullJourneyHtml.replace(/<div class="current-step-callout-wrap">[\s\S]*?<\/div>\s*<\/div>/g, '');
    }

    var ctaLabel = cta.label;
    if (ctaLabel && ctaLabel.indexOf('→') === -1) {
      ctaLabel += ' →';
    }

    return `
      <div class="page-container topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="journey-page-header">
          <h1 class="journey-main-title">${titleEn}</h1>
          ${subtitleHtml}
        </div>

        <!-- Journey Summary Box -->
        <div class="journey-summary-box card">
          <div class="summary-box-top">
            <span><span class="indicator-circle-green" style="background:#0284C7;"></span> ${s.progress}%</span>
            <span>🕒 ${s.timeRemaining} min remaining</span>
          </div>
          <div class="summary-box-bottom">
            <span>⌛ 8 stages</span>
            <span>•</span>
            <span>📖 ${terms.length} core terms</span>
            <span>•</span>
            <span>⚡ 6 practice activities</span>
          </div>
        </div>

        <!-- Reusable Full Timeline (Twin with DNA Replication) -->
        ${fullJourneyHtml}

        <!-- Centered CTA -->
        <div class="journey-cta-wrap">
          <a href="${cta.route}" class="btn btn-primary" id="btn-journey-resume" style="padding: 14px 36px; font-size: 15px; background:#0284C7; border-color:#0284C7;">
            ${ctaLabel}
          </a>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 4. ROUTE: #/rna-transcription/discover (Stage 1)
  // --------------------------------------------------------------------------
  function renderDiscover() {
    var s = loadTopicState();
    s.topicId = TOPIC_ID;
    var pkg = getPkg();
    var mode = getMode();
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);
    var isReview = isReviewMode();

    var dData = (pkg && pkg.discover) || {};
    var questions = dData.diagnosticQuestions || dData.questions || [];
    var qIdx = Math.min(Math.max(0, ui.discoverQIdx), Math.max(0, questions.length - 1));
    var q = questions[qIdx] || questions[0] || {};
    var qId = q.id || ('disc' + (qIdx + 1));
    var qPrompt = q.prompt || q.promptEn || '';
    var qPromptVi = q.promptVi || '';
    var qOptions = q.options || [];

    // Ensure answer sync between persistent state and ui
    if (!s.discoverAnswers) s.discoverAnswers = {};
    if (!ui.discoverAnswers) ui.discoverAnswers = {};
    var savedAnswer = s.discoverAnswers[qId] !== undefined ? s.discoverAnswers[qId] : ui.discoverAnswers[qId];
    var isAnswered = savedAnswer !== undefined && savedAnswer !== null;
    var isCorrect = false;
    if (isAnswered) {
      if (typeof savedAnswer === 'string') {
        isCorrect = (savedAnswer === q.correctOptionId);
      } else {
        isCorrect = (savedAnswer === q.correctIndex);
      }
    }

    var discoverVisual = (typeof window !== 'undefined' && window.BioBridgeRnaTranscriptionVisuals && typeof window.BioBridgeRnaTranscriptionVisuals.renderDiscoverVisual === 'function')
      ? window.BioBridgeRnaTranscriptionVisuals.renderDiscoverVisual(mode)
      : '';

    var letters = ['A', 'B', 'C', 'D'];
    var optionsHtml = qOptions.map(function(opt, optIdx) {
      var optId = opt.id || ('opt_' + optIdx);
      var isPicked = (savedAnswer === optId) || (savedAnswer === optIdx);
      var optIsCorrect = (opt.id && opt.id === q.correctOptionId) || (optIdx === q.correctIndex);

      var borderCol = isAnswered
        ? (optIsCorrect ? '#10B981' : (isPicked ? '#EF4444' : '#CBD5E1'))
        : (isPicked ? '#0284C7' : '#E2E8F0');
      var bgCol = isAnswered
        ? (optIsCorrect ? '#ECFDF5' : (isPicked ? '#FEF2F2' : '#FFFFFF'))
        : (isPicked ? '#E0F2FE' : '#FFFFFF');
      var letterBg = isAnswered
        ? (optIsCorrect ? '#10B981' : (isPicked ? '#EF4444' : '#E2E8F0'))
        : (isPicked ? '#0284C7' : '#F1F5F9');
      var letterCol = (isAnswered && (optIsCorrect || isPicked)) || isPicked ? '#FFFFFF' : '#475569';

      var optSubtitleHtml = '';
      if (isBridge && opt.textVi && opt.textVi !== (opt.text || opt.textEn)) {
        optSubtitleHtml = `<div style="font-size:12px; color:#0284C7; font-style:italic; margin-top:2px;">${opt.textVi}</div>`;
      }

      return `
        <button type="button" class="rnat-discover-opt" data-opt-id="${optId}" data-opt-idx="${optIdx}" style="width:100%; text-align:left; display:flex; align-items:center; gap:12px; cursor:pointer; padding:12px 16px; border-radius:10px; border:2px solid ${borderCol}; background:${bgCol}; margin-bottom:10px; transition:all 0.15s ease;" aria-label="Option ${letters[optIdx]}: ${opt.text || opt.textEn}">
          <span style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; background:${letterBg}; color:${letterCol}; font-size:12px; font-weight:800; flex-shrink:0;">
            ${letters[optIdx]}
          </span>
          <div style="flex:1;">
            <div style="font-size:14px; font-weight:700; color:#0F172A;">${opt.text || opt.textEn || ''}</div>
            ${optSubtitleHtml}
          </div>
          ${isAnswered && optIsCorrect ? '<span style="color:#10B981; font-weight:900; font-size:16px;">✓</span>' : ''}
          ${isAnswered && isPicked && !optIsCorrect ? '<span style="color:#EF4444; font-weight:900; font-size:16px;">✗</span>' : ''}
        </button>
      `;
    }).join('');

    var ansFeedback = '';
    if (isAnswered) {
      var explText = q.explanation || q.feedbackCorrectEn || '';
      var explVi = q.explanationVi || q.feedbackCorrectVi || '';
      var fbBorder = isCorrect ? '#10B981' : '#EF4444';
      var fbBg = isCorrect ? '#ECFDF5' : '#FEF2F2';
      var fbIcon = isCorrect ? '✓' : '⚠️';
      var fbTitle = isCorrect ? 'Correct!' : 'Incorrect';

      if (isBridge) {
        ansFeedback = `
          <div style="margin-top:14px; padding:12px 14px; background:${fbBg}; border-radius:10px; border-left:4px solid ${fbBorder}; font-size:13px; color:#1E293B; line-height:1.5;">
            <strong>${fbIcon} ${fbTitle}:</strong> ${explText}
            ${explVi ? `<div style="margin-top:4px; font-size:12.5px; color:#0284C7; font-style:italic;">${explVi}</div>` : ''}
          </div>
        `;
      } else if (isScaffold) {
        ansFeedback = `
          <div style="margin-top:14px; padding:12px 14px; background:${fbBg}; border-radius:10px; border-left:4px solid ${fbBorder}; font-size:13px; color:#1E293B; line-height:1.5;">
            <strong>${fbIcon} ${fbTitle}:</strong> ${explText}
            ${explVi ? `<div style="margin-top:4px; font-size:12px; color:#0369A1;"><strong>VN Summary:</strong> ${explVi}</div>` : ''}
          </div>
        `;
      } else {
        // IMMERSION: 100% English
        ansFeedback = `
          <div style="margin-top:14px; padding:12px 14px; background:${fbBg}; border-radius:10px; border-left:4px solid ${fbBorder}; font-size:13px; color:#1E293B; line-height:1.5;">
            <strong>${fbIcon} ${fbTitle}:</strong> ${explText}
          </div>
        `;
      }
    }

    var answeredCount = 0;
    questions.forEach(function(item) {
      if ((s.discoverAnswers && s.discoverAnswers[item.id] !== undefined) || (ui.discoverAnswers && ui.discoverAnswers[item.id] !== undefined)) {
        answeredCount++;
      }
    });
    var isAllAnswered = s.discoverCompleted || answeredCount === questions.length;
    var isBiolexiconCompleted = !!(s && s.completedStages && s.completedStages.indexOf('biolexicon') !== -1) || !!(s && s.journeyCompleted);
    var primaryCtaLabel = (isReview && isBiolexiconCompleted) ? 'REVIEW BIOLEXICON →' : 'CONTINUE TO BIOLEXICON →';
    var biolexRoute = '#/rna-transcription/biolexicon' + ((isReview && isBiolexiconCompleted) ? '?review=1' : '');

    var questionSubtitleHtml = '';
    if (isBridge && qPromptVi) {
      questionSubtitleHtml = `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-bottom:14px;">${qPromptVi}</div>`;
    } else if (isScaffold) {
      questionSubtitleHtml = `<div style="font-size:12px; color:#0369A1; margin-bottom:12px;"><strong>Scaffold Hint:</strong> Focus on pentose sugar chemistry and the unique nitrogenous base.</div>`;
    }

    var drivingQuestionViHtml = '';
    if (isBridge && dData.drivingQuestionVi) {
      drivingQuestionViHtml = `<div style="font-size:14px; color:#0284C7; font-style:italic; margin-top:2px;">${dData.drivingQuestionVi}</div>`;
    } else if (isScaffold) {
      drivingQuestionViHtml = `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-top:2px;">Scaffold: Vì sao tế bào cần RNA khi đã có DNA?</div>`;
    }

    var stepperHtml = questions.map(function(item, idx) {
      var isAns = (s.discoverAnswers && s.discoverAnswers[item.id] !== undefined) || (ui.discoverAnswers && ui.discoverAnswers[item.id] !== undefined);
      var tabBg = idx === qIdx ? '#0284C7' : (isAns ? '#ECFDF5' : '#F1F5F9');
      var tabCol = idx === qIdx ? '#FFFFFF' : (isAns ? '#065F46' : '#64748B');
      var tabBorder = idx === qIdx ? '#0284C7' : (isAns ? '#A7F3D0' : '#E2E8F0');
      return `
        <button type="button" class="rnat-disc-step" data-step="${idx}" style="cursor:pointer; padding:6px 14px; border-radius:6px; font-size:12px; font-weight:800; border:1px solid ${tabBorder}; background:${tabBg}; color:${tabCol}; transition:all 0.15s ease;">
          Question ${idx + 1} ${isAns ? '✓' : ''}
        </button>
      `;
    }).join('');

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:1040px; margin:0 auto; padding:24px 16px;">
          ${renderSharedCompactJourneyBar(s, 'discover')}
          ${renderSharedReviewBanner('discover', s)}

          <div style="margin-bottom:20px;">
            <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
              STAGE 1 · DISCOVER (3 MIN)
            </div>
            <h1 style="font-size:24px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
              ${dData.drivingQuestionEn || 'Why do cells synthesize RNA if DNA already holds the master blueprint?'}
            </h1>
            ${drivingQuestionViHtml}
          </div>

          <!-- Balanced 2-Column Desktop Layout -->
          <div class="discover-grid-container" style="display:flex; gap:24px; flex-wrap:wrap; align-items:stretch; margin-bottom:24px;">
            <!-- Left Column: Hero Scientific Visual (~46% on desktop) -->
            <div class="discover-visual-col" style="flex:1 1 420px; min-width:320px; display:flex; flex-direction:column;">
              <div class="card discover-visual-card" style="background:#FFFFFF; border-radius:14px; border:1.5px solid #CBD5E1; padding:20px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
                      ${isImmersion ? 'CENTRAL DOGMA TRANSITION' : (isBridge ? 'CẦU NỐI DÒNG THÔNG TIN DI TRUYỀN' : 'SCIENTIFIC OVERVIEW')}
                    </span>
                    <span style="font-size:11.5px; font-weight:700; color:#64748B;">DNA ➔ RNA</span>
                  </div>
                  <div style="width:100%; display:flex; justify-content:center; align-items:center;">
                    ${discoverVisual}
                  </div>
                </div>
                <div class="discover-visual-caption" style="margin-top:14px; font-size:12.5px; color:#475569; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 14px; line-height:1.5;">
                  <strong>${isImmersion ? 'Molecular Transition:' : (isBridge ? 'Bản chất Phân tử:' : 'Molecular Bridge:')}</strong>
                  ${isImmersion ? 'DNA safely stores genomic code in the nucleus; transient RNA copies convey instructions to cytoplasmic ribosomes for protein synthesis.' : (isBridge ? 'DNA lưu trữ an toàn bản thiết kế gốc trong nhân; các bản mã RNA trung gian chuyển thông tin ra bào quan ribosome để tổng hợp protein.' : 'DNA bảo toàn bản mã gốc trong nhân; RNA trung gian chuyển thông tin ra tế bào chất.')}
                </div>
              </div>
            </div>

            <!-- Right Column: Diagnostic Interactive Question Panel (~54% on desktop) -->
            <div class="discover-question-col" style="flex:1 1 480px; min-width:320px; display:flex; flex-direction:column;">
              <div class="card discover-question-card" style="background:#FFFFFF; border-radius:14px; border:1.5px solid #CBD5E1; padding:20px; flex:1; display:flex; flex-direction:column; justify-content:space-between;">
                <div>
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="font-size:12px; font-weight:800; color:#0284C7;">
                      DIAGNOSTIC QUESTION ${qIdx + 1} OF ${questions.length}
                    </span>
                    <span style="font-size:11.5px; color:#64748B;">Pre-assessment</span>
                  </div>

                  <!-- Question Stepper Tabs -->
                  <div style="display:flex; gap:8px; margin-bottom:14px; flex-wrap:wrap;">
                    ${stepperHtml}
                  </div>

                  <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:4px; line-height:1.4;">
                    ${qPrompt}
                  </div>
                  ${questionSubtitleHtml}

                  <div style="margin-top:12px;">
                    ${optionsHtml}
                  </div>
                  ${ansFeedback}
                </div>

                <!-- Nav Row -->
                <div style="display:flex; justify-content:space-between; align-items:center; margin-top:16px; padding-top:12px; border-top:1px solid #F1F5F9;">
                  <button type="button" class="btn btn-sm btn-secondary rnat-disc-nav" data-nav="prev" ${qIdx === 0 ? 'disabled' : ''}>
                    ← Previous
                  </button>
                  ${(!isAllAnswered && qIdx < questions.length - 1) ? `
                    <button type="button" class="btn btn-sm btn-primary rnat-disc-nav" data-nav="next" ${!isAnswered ? 'disabled' : ''} style="background:#0284C7; border-color:#0284C7;">
                      Next Question →
                    </button>
                  ` : ''}
                </div>
              </div>
            </div>
          </div>

          <!-- Clean Full-Width Completion State Card Below Grid -->
          ${isAllAnswered ? `
            <div class="card discover-completion-card" id="discover-completion-card" style="background:#ECFDF5; border:1.5px solid #A7F3D0; border-radius:14px; padding:20px; margin-bottom:24px;">
              <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; margin-bottom:14px;">
                <div style="display:flex; align-items:center; gap:10px;">
                  <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#10B981; color:#FFFFFF; font-size:15px; font-weight:800;">✓</span>
                  <div>
                    <div style="font-size:16px; font-weight:800; color:#065F46;">
                      ${isImmersion ? 'Discover Complete' : (isBridge ? 'Discover Complete · Khám phá hoàn tất' : 'Discover Complete')}
                    </div>
                    <div style="font-size:13px; color:#047857;">
                      ${isImmersion ? 'All 3 diagnostic questions completed' : (isBridge ? 'All 3 questions completed · Đã hoàn thành cả 3 câu hỏi' : 'All 3 questions completed')}
                    </div>
                  </div>
                </div>
                <div style="font-size:12.5px; font-weight:700; color:#047857; background:#D1FAE5; padding:4px 10px; border-radius:6px;">
                  ${isImmersion ? 'Coming next: BioLexicon (Vocabulary & Audio)' : (isBridge ? 'Tiếp theo: BioLexicon (Từ vựng & Phát âm)' : 'Coming next: BioLexicon')}
                </div>
              </div>

              <div class="stage-sidebar-completion-cta" style="margin-top:10px;">
                <a href="${biolexRoute}" class="btn btn-primary btn-stage-continue rnat-disc-complete" id="btn-rnat-complete-discover" style="width:100%; text-align:center; justify-content:center; font-weight:800; display:flex; align-items:center; padding:12px 18px; font-size:14px; background:#0284C7; border-color:#0284C7;">
                  ${primaryCtaLabel}
                </a>
                ${isReview ? `
                  <div class="review-sidebar-actions" style="margin-top:12px; display:flex; flex-direction:column; gap:8px;">
                    <a href="#/rna-transcription/journey?review=1" class="btn btn-secondary review-return-btn review-return-btn-bottom" id="btn-discover-back-journey" style="width:100%; text-align:center; display:inline-block; font-weight:700; font-size:13px;">
                      BACK TO JOURNEY →
                    </a>
                    <a href="#/my-progress/rna-transcription" class="review-progress-link" id="btn-discover-progress-link" style="font-size:12px; color:#64748B; text-decoration:underline; text-align:center; display:block; margin-top:2px;">
                      View My Progress
                    </a>
                  </div>
                ` : ''}
              </div>
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. ROUTE: #/rna-transcription/biolexicon (Stage 2) - 16 Dynamic Terms
  // --------------------------------------------------------------------------
  function renderBiolexicon() {
    return window.BioBridgeComponents.renderBioLexicon('rna-transcription');
  }

  // --------------------------------------------------------------------------
  // 6. ROUTE: #/rna-transcription/dna-vs-rna (Stage 3)
  // --------------------------------------------------------------------------
  function renderDnaVsRna() {
    var s = loadTopicState();
    var pkg = getPkg();
    var mode = getMode();
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);
    var isReview = isReviewMode();

    var stage3Data = (pkg && pkg.dnaVsRna) || {};
    var partAData = stage3Data.partA || {};
    var partBData = stage3Data.partB || {};
    var explBlocks = stage3Data.explanatoryBlocks || {};

    var visualSvg = (typeof window !== 'undefined' && window.BioBridgeRnaTranscriptionVisuals && typeof window.BioBridgeRnaTranscriptionVisuals.renderDnaVsRnaVisual === 'function')
      ? window.BioBridgeRnaTranscriptionVisuals.renderDnaVsRnaVisual(ui.stage3Tab, ui.stage3Part)
      : '';

    var subtitleHtml = '';
    if (isBridge) {
      subtitleHtml = `<div style="font-size:14px; color:#0284C7; font-style:italic; margin-top:2px;">Phân biệt cấu trúc hóa học giữa DNA và RNA, cùng vai trò chuyên biệt của 3 loại RNA chính (mRNA, tRNA, rRNA)</div>`;
    } else if (isScaffold) {
      subtitleHtml = `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-top:2px;">Scaffold: Đường ribose (2′-OH), Uracil (U) & cấu trúc - chức năng của mRNA, tRNA, rRNA</div>`;
    }

    // --- Content for Part A: DNA vs RNA ---
    var partAContentHtml = '';
    if (ui.stage3Tab === 'dnaVsRna') {
      var axes = partAData.comparisonRows || partAData.comparisonAxes || [];
      var axesHtml = axes.map(function(axis) {
        var titleEn = axis.featureEn || axis.titleEn || '';
        var titleVi = axis.featureVi || axis.titleVi || '';
        var dnaEn = axis.dnaEn || axis.dnaValEn || '';
        var dnaVi = axis.dnaVi || axis.dnaValVi || '';
        var rnaEn = axis.rnaEn || axis.rnaValEn || '';
        var rnaVi = axis.rnaVi || axis.rnaValVi || '';
        var sigEn = axis.significanceEn || '';
        var sigVi = axis.significanceVi || '';
        return `
          <div class="card comparison-axis-card" style="background:#FFFFFF; border-radius:12px; border:1.5px solid #CBD5E1; padding:16px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
              <span style="font-size:13px; font-weight:900; color:#0284C7; text-transform:uppercase;">${titleEn}</span>
              ${isBridge && titleVi ? `<span style="font-size:12px; font-style:italic; color:#64748B;">${titleVi}</span>` : ''}
            </div>
            <div style="background:#EFF6FF; border:1px solid #BFDBFE; border-radius:8px; padding:8px 10px; margin-bottom:8px;">
              <div style="font-size:11px; font-weight:800; color:#1E40AF;">DNA:</div>
              <div style="font-size:13px; color:#1E3A8A; font-weight:700;">${dnaEn}</div>
              ${isBridge && dnaVi ? `<div style="font-size:11.5px; color:#2563EB; font-style:italic; margin-top:2px;">${dnaVi}</div>` : ''}
            </div>
            <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:8px; padding:8px 10px;">
              <div style="font-size:11px; font-weight:800; color:#065F46;">RNA:</div>
              <div style="font-size:13px; color:#064E3B; font-weight:700;">${rnaEn}</div>
              ${isBridge && rnaVi ? `<div style="font-size:11.5px; color:#059669; font-style:italic; margin-top:2px;">${rnaVi}</div>` : ''}
            </div>
            ${sigEn ? `
              <div style="margin-top:8px; font-size:11.5px; color:#64748B; line-height:1.4;">
                <strong>Significance:</strong> ${sigEn}
                ${isBridge && sigVi ? `<div style="font-style:italic; color:#0284C7; margin-top:2px;">${sigVi}</div>` : ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      var rawNotes = partAData.enrichmentNotes || [];
      var notesList = Array.isArray(rawNotes) ? rawNotes : [rawNotes.stability, rawNotes.location || rawNotes.locationAndRole].filter(Boolean);
      var enrichmentHtml = notesList.map(function(n) {
        return `
          <div class="card enrichment-note-card" style="background:#FFFBEB; border:1.5px solid #FDE68A; border-radius:14px; padding:18px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:8px;">
              <span style="font-size:18px;">⚖️</span>
              <span style="font-size:13px; font-weight:900; color:#92400E; text-transform:uppercase;">
                ${n.titleEn || ''}
              </span>
            </div>
            ${isBridge && n.titleVi ? `<div style="font-size:12px; color:#B45309; font-style:italic; margin-top:-4px; margin-bottom:8px;">${n.titleVi}</div>` : ''}
            <div style="font-size:13px; color:#78350F; line-height:1.5;">
              <strong>DNA:</strong> ${n.dnaEn || ''}<br/>
              <strong>RNA:</strong> ${n.rnaEn || ''}
            </div>
            ${isBridge ? `
              <div style="font-size:12.5px; color:#92400E; font-style:italic; margin-top:6px; line-height:1.4;">
                <strong>DNA:</strong> ${n.dnaVi || ''}<br/>
                <strong>RNA:</strong> ${n.rnaVi || ''}
              </div>
            ` : ''}
          </div>
        `;
      }).join('');

      var connEn = partAData.pedagogicalConnectionEn || (partAData.pedagogicalConnection && partAData.pedagogicalConnection.textEn) || '';
      var connVi = partAData.pedagogicalConnectionVi || (partAData.pedagogicalConnection && partAData.pedagogicalConnection.textVi) || '';

      partAContentHtml = `
        <!-- Part A Comparison Axes Grid (2x2 Balanced Desktop Grid) -->
        <div style="margin-bottom:24px;">
          <div style="font-size:12.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
            FOUR FUNDAMENTAL COMPARISON AXES · ${isBridge ? 'BỐN TIÊU CHÍ SO SÁNH CỐT LÕI' : (isScaffold ? 'CORE CHEMICAL & STRUCTURAL AXES' : 'BIOCHEMICAL COMPARISON')}
          </div>
          <div class="rnat-s3-axes-grid" style="display:grid; grid-template-columns:repeat(2, 1fr); gap:16px;">
            ${axesHtml}
          </div>
        </div>

        <!-- Enrichment Callout Cards (Stability & Location) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:16px; margin-bottom:24px;">
          ${enrichmentHtml}
        </div>

        <!-- Pedagogical Connection Block -->
        <div class="card pedagogical-connection-card" style="background:#F8FAFC; border:1.5px solid #CBD5E1; border-left:5px solid #0284C7; border-radius:14px; padding:18px; margin-bottom:24px;">
          <div style="font-size:13px; font-weight:900; color:#0284C7; text-transform:uppercase; margin-bottom:6px;">
            🔗 ${isBridge ? 'Ý NGHĨA SINH HỌC: TẠI SAO TẾ BÀO CẦN PHÂN TỬ TRUNG GIAN?' : 'PEDAGOGICAL CONNECTION: WHY CELLS NEED A TRANSIENT MESSENGER'}
          </div>
          ${isBridge ? `<div style="font-size:12px; color:#0369A1; font-style:italic; margin-bottom:8px;">Cầu nối giữa kho lưu trữ DNA và nhà máy dịch mã ribosome</div>` : ''}
          <div style="font-size:13.5px; color:#1E293B; line-height:1.6;">${connEn}</div>
          ${isBridge && connVi ? `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-top:6px; line-height:1.5;">${connVi}</div>` : ''}
        </div>
      `;
    }

    // --- Content for Part B: Three Types of RNA ---
    var partBContentHtml = '';
    if (ui.stage3Tab === 'threeTypes') {
      var rawTypes = partBData.types || [];
      var typesList = Array.isArray(rawTypes) ? rawTypes : [rawTypes.mrna, rawTypes.trna, rawTypes.rrna].filter(Boolean);
      var visuals = window.BioBridgeRnaTranscriptionVisuals || {};

      var typeVisualMap = {
        mrna: visuals.renderMrnaCardVisual ? visuals.renderMrnaCardVisual() : '',
        trna: visuals.renderTrnaCardVisual ? visuals.renderTrnaCardVisual() : '',
        rrna: visuals.renderRrnaCardVisual ? visuals.renderRrnaCardVisual() : ''
      };
      var typeStyleMap = {
        mrna: { border: '#BAE6FD', badgeCol: '#0369A1', badgeBg: '#E0F2FE' },
        trna: { border: '#FDE68A', badgeCol: '#B45309', badgeBg: '#FEF3C7' },
        rrna: { border: '#DDD6FE', badgeCol: '#6D28D9', badgeBg: '#EDE9FE' }
      };

      var typeCardsHtml = typesList.map(function(t) {
        var id = t.id || 'mrna';
        var style = typeStyleMap[id] || typeStyleMap.mrna;
        var cardVisual = typeVisualMap[id] || '';
        var shortName = t.shortName || t.badge || id.toUpperCase();
        var abundance = t.percentage || t.abundance || '';
        return `
          <div class="card rna-type-card" style="background:#FFFFFF; border-radius:14px; border:1.5px solid ${style.border}; padding:20px; align-self:start; height:auto; box-sizing:border-box;">
            <div>
              <!-- Header -->
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <div style="display:flex; align-items:center; gap:8px;">
                  <span style="font-size:16px; font-weight:900; color:${style.badgeCol}; background:${style.badgeBg}; padding:3px 10px; border-radius:6px;">${shortName}</span>
                  <span style="font-size:13.5px; font-weight:800; color:#0F172A;">${t.nameEn || ''}</span>
                </div>
                <span style="font-size:11px; font-weight:800; color:#64748B; background:#F1F5F9; padding:2px 8px; border-radius:4px;">${abundance}</span>
              </div>
              ${isBridge && t.nameVi ? `<div style="font-size:12px; color:#0284C7; font-style:italic; margin-top:-4px; margin-bottom:12px;">${t.nameVi} ${t.taglineVi ? '· ' + t.taglineVi : ''}</div>` : ''}

              <!-- Dedicated Card Mini-Visual -->
              <div style="margin-bottom:14px; display:flex; justify-content:center; min-height:160px; height:160px; width:100%;">
                ${cardVisual}
              </div>

              <!-- Layer 1: Structural Identity -->
              <div style="margin-bottom:10px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
                <div style="font-size:11px; font-weight:800; color:#475569; text-transform:uppercase;">1. Structural Identity</div>
                <div style="font-size:13px; color:#0F172A; font-weight:700; margin-top:2px; line-height:1.4;">${t.structuralIdentityEn || ''}</div>
                ${isBridge && t.structuralIdentityVi ? `<div style="font-size:12px; color:#0284C7; font-style:italic; margin-top:3px;">${t.structuralIdentityVi}</div>` : ''}
              </div>

              <!-- Layer 2: Primary Function -->
              <div style="margin-bottom:10px; background:#F8FAFC; border:1px solid #E2E8F0; border-radius:8px; padding:10px 12px;">
                <div style="font-size:11px; font-weight:800; color:#475569; text-transform:uppercase;">2. Primary Function</div>
                <div style="font-size:13px; color:#0F172A; font-weight:700; margin-top:2px; line-height:1.4;">${t.primaryFunctionEn || ''}</div>
                ${isBridge && t.primaryFunctionVi ? `<div style="font-size:12px; color:#0284C7; font-style:italic; margin-top:3px;">${t.primaryFunctionVi}</div>` : ''}
              </div>

              <!-- Layer 3: Why Shape Fits Function -->
              <div style="background:#F0FDFA; border:1px solid #99F6E4; border-radius:8px; padding:10px 12px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E; text-transform:uppercase;">3. Why Shape Fits Function</div>
                <div style="font-size:13px; color:#134E4A; font-weight:700; margin-top:2px; line-height:1.4;">${t.whyShapeFitsFunctionEn || ''}</div>
                ${isBridge && t.whyShapeFitsFunctionVi ? `<div style="font-size:12px; color:#0F766E; font-style:italic; margin-top:3px;">${t.whyShapeFitsFunctionVi}</div>` : ''}
              </div>
            </div>
          </div>
        `;
      }).join('');

      partBContentHtml = `
        <div style="margin-bottom:24px;">
          <div style="font-size:12.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:12px;">
            THREE CELLULAR RNA TYPES · ${isBridge ? 'BA LOẠI RNA CHÍNH TRONG TẾ BÀO' : 'STRUCTURE TO FUNCTION MAPPING'}
          </div>
          <div class="rnat-three-types-grid" style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:16px; align-items:start; width:100%;">
            ${typeCardsHtml}
          </div>
        </div>
      `;
    }

    // Shared Explanatory Blocks (Chemical Distinction & Structural & Functional Diversity)
    var chemBlock = explBlocks.chemicalDistinction || {};
    var structBlock = explBlocks.structuralFunctionalDiversity || {};

    var isStage4Comp = !!(s && s.completedStages && s.completedStages.indexOf('transcriptionMechanisms') !== -1) || !!(s && s.journeyCompleted);
    var primaryCtaText = isReview && isStage4Comp
      ? (isBridge ? 'REVIEW TRANSCRIPTION → (ÔN TẬP PHIÊN MÃ)' : 'REVIEW TRANSCRIPTION →')
      : (isBridge ? 'Complete Stage 3 & Continue to Transcription →' : 'Complete Stage 3 & Continue to Transcription →');

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container">
          ${renderSharedCompactJourneyBar(s, 'dnaVsRna')}
          ${renderSharedReviewBanner('dnaVsRna', s)}

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
            <div>
              <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
                STAGE 3 · MECHANISM PART 1 (5 MIN)
              </div>
              <h1 style="font-size:24px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
                DNA vs RNA & Three Types of RNA
              </h1>
              ${subtitleHtml}
            </div>

            <!-- Tab switcher -->
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm ${ui.stage3Tab === 'dnaVsRna' ? 'btn-primary' : 'btn-secondary'} rnat-s3-tab" data-tab="dnaVsRna">
                Part A: DNA vs RNA
              </button>
              <button class="btn btn-sm ${ui.stage3Tab === 'threeTypes' ? 'btn-primary' : 'btn-secondary'} rnat-s3-tab" data-tab="threeTypes">
                Part B: Three RNA Types
              </button>
            </div>
          </div>

          <!-- Main Interactive Graphic Card (Step 27E65 Live Render Geometry Enforcement) -->
          ${ui.stage3Tab === 'dnaVsRna' ? `
            <div class="rnat-stage3-hero-panel card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:28px; margin-bottom:24px; width:100%; max-width:none; height:auto; min-height:0; box-sizing:border-box;">
              <div class="rnat-dna-vs-rna-hero-grid" style="display:grid; grid-template-columns:repeat(2, minmax(0, 1fr)); gap:24px; width:100%; max-width:none; margin:0; box-sizing:border-box;">
                <!-- Left: DNA Hero Card -->
                <div class="card rnat-hero-card rnat-dna-hero-card" style="background:linear-gradient(180deg, #EFF6FF 0%, #DBEAFE 100%); border:1.8px solid #93C5FD; border-radius:14px; padding:18px; width:100%; min-width:0; box-sizing:border-box;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="font-size:13.5px; font-weight:900; color:#FFFFFF; background:#1E3A8A; padding:4px 10px; border-radius:6px;">DNA · Deoxyribonucleic Acid</span>
                    <span style="font-size:12.5px; font-weight:800; color:#1E40AF;">Stable Archive</span>
                  </div>
                  <!-- 3D Helix Segment Visual -->
                  <div style="background:#FFFFFF; border:1.2px solid #BFDBFE; border-radius:8px; padding:10px 12px; margin-bottom:12px;">
                    <svg viewBox="0 0 340 50" width="100%" height="50" style="display:block;" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="dnaGrad1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#2563EB"/><stop offset="100%" stop-color="#1D4ED8"/></linearGradient>
                      </defs>
                      <path d="M 10 15 C 45 15, 65 35, 100 35 C 135 35, 155 15, 190 15 C 225 15, 245 35, 280 35 C 300 35, 320 25, 330 20" fill="none" stroke="url(#dnaGrad1)" stroke-width="4" stroke-linecap="round"/>
                      <path d="M 10 35 C 45 35, 65 15, 100 15 C 135 15, 155 35, 190 35 C 225 35, 245 15, 280 15 C 300 15, 320 25, 330 30" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
                      <line x1="35" y1="20" x2="35" y2="30" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
                      <line x1="78" y1="20" x2="78" y2="30" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
                      <line x1="125" y1="20" x2="125" y2="30" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
                      <line x1="170" y1="20" x2="170" y2="30" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
                      <line x1="215" y1="20" x2="215" y2="30" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
                      <line x1="260" y1="20" x2="260" y2="30" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
                      <line x1="305" y1="20" x2="305" y2="30" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
                    </svg>
                  </div>
                  <!-- 3 Key Features -->
                  <div style="display:flex; flex-direction:column; gap:8px;">
                    <div style="background:#FFFFFF; border:1px solid #DBEAFE; border-radius:6px; padding:6px 10px; font-size:12.5px; font-weight:800; color:#1E40AF;">
                      <strong>Sugar:</strong> Deoxyribose (2′-H, Lacks Oxygen)
                    </div>
                    <div style="background:#FFFFFF; border:1px solid #DBEAFE; border-radius:6px; padding:6px 10px; font-size:12.5px; font-weight:800; color:#1E40AF;">
                      <strong>Bases:</strong> A, T, G, C (Thymine present)
                    </div>
                    <div style="background:#FFFFFF; border:1px solid #DBEAFE; border-radius:6px; padding:6px 10px; font-size:12.5px; font-weight:800; color:#1E40AF;">
                      <strong>Structure:</strong> Double Helix (2 antiparallel strands)
                    </div>
                  </div>
                </div>

                <!-- Right: RNA Hero Card -->
                <div class="card rnat-hero-card rnat-rna-hero-card" style="background:linear-gradient(180deg, #F0FDFA 0%, #CCFBF1 100%); border:1.8px solid #5EEAD4; border-radius:14px; padding:18px; width:100%; min-width:0; box-sizing:border-box;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
                    <span style="font-size:13.5px; font-weight:900; color:#FFFFFF; background:#0F766E; padding:4px 10px; border-radius:6px;">RNA · Ribonucleic Acid</span>
                    <span style="font-size:12.5px; font-weight:800; color:#0D9488;">Active Worker</span>
                  </div>
                  <!-- Flexible Ribbon Visual -->
                  <div style="background:#FFFFFF; border:1.2px solid #99F6E4; border-radius:8px; padding:10px 12px; margin-bottom:12px;">
                    <svg viewBox="0 0 340 50" width="100%" height="50" style="display:block;" xmlns="http://www.w3.org/2000/svg">
                      <defs>
                        <linearGradient id="rnaGrad1" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#0D9488"/><stop offset="100%" stop-color="#0284C7"/></linearGradient>
                      </defs>
                      <path d="M 10 25 C 45 10, 85 40, 130 25 C 175 10, 215 40, 260 25 C 285 15, 310 35, 330 25" fill="none" stroke="url(#rnaGrad1)" stroke-width="4.5" stroke-linecap="round"/>
                      <circle cx="40" cy="18" r="5" fill="#0284C7"/>
                      <circle cx="85" cy="35" r="5" fill="#EF4444"/>
                      <text x="85" y="47" fill="#DC2626" font-size="10.5" font-weight="900" text-anchor="middle" font-family="sans-serif">U</text>
                      <circle cx="130" cy="25" r="5" fill="#10B981"/>
                      <circle cx="180" cy="18" r="5" fill="#F59E0B"/>
                      <circle cx="225" cy="35" r="5" fill="#EF4444"/>
                      <text x="225" y="47" fill="#DC2626" font-size="10.5" font-weight="900" text-anchor="middle" font-family="sans-serif">U</text>
                      <circle cx="280" cy="20" r="5" fill="#0284C7"/>
                    </svg>
                  </div>
                  <!-- 3 Key Features -->
                  <div style="display:flex; flex-direction:column; gap:8px;">
                    <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:6px; padding:6px 10px; font-size:12.5px; font-weight:800; color:#0F766E;">
                      <strong>Sugar:</strong> Ribose (2′-OH Active Hydroxyl)
                    </div>
                    <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:6px; padding:6px 10px; font-size:12.5px; font-weight:800; color:#0F766E;">
                      <strong>Bases:</strong> A, U, G, C (Uracil replaces Thymine)
                    </div>
                    <div style="background:#FFFFFF; border:1px solid #CCFBF1; border-radius:6px; padding:6px 10px; font-size:12.5px; font-weight:800; color:#0F766E;">
                      <strong>Structure:</strong> Single Strand (Flexible & Foldable)
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ` : `
            <!-- Part B: Three Types of RNA Summary Panel -->
            <div class="rnat-stage3-summary-panel card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px 28px; margin-bottom:24px; width:100%; max-width:none; height:auto; min-height:0; box-sizing:border-box;">
              <div class="rna-three-types-summary-grid" style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:20px; width:100%; max-width:none; margin:0; align-items:start; box-sizing:border-box;">
                <!-- mRNA Summary Card -->
                <div class="card rna-summary-card" style="background:#F0F9FF; border:1.6px solid #BAE6FD; border-radius:12px; padding:16px; width:100%; min-width:0; height:auto; box-sizing:border-box;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span style="font-size:13px; font-weight:900; color:#FFFFFF; background:#0284C7; padding:3px 10px; border-radius:5px;">mRNA</span>
                    <span style="font-size:12px; font-weight:800; color:#0369A1;">Message Carrier</span>
                  </div>
                  <div style="background:#FFFFFF; border:1px solid #E0F2FE; border-radius:6px; padding:8px; margin-bottom:10px;">
                    <svg viewBox="0 0 200 40" width="100%" height="40" style="display:block;" xmlns="http://www.w3.org/2000/svg">
                      <line x1="10" y1="20" x2="190" y2="20" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
                      <rect x="25" y="10" width="34" height="20" rx="3" fill="#0369A1"/>
                      <text x="42" y="24" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF" font-family="monospace">AUG</text>
                      <rect x="68" y="10" width="34" height="20" rx="3" fill="#0284C7"/>
                      <text x="85" y="24" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF" font-family="monospace">CUG</text>
                      <rect x="110" y="10" width="34" height="20" rx="3" fill="#E11D48"/>
                      <text x="127" y="24" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF" font-family="monospace">UAA</text>
                      <text x="175" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#0284C7">3′</text>
                    </svg>
                  </div>
                  <div style="background:#FFFFFF; border:1px solid #BAE6FD; border-radius:6px; padding:8px 10px; font-size:12px; color:#334155; line-height:1.5;">
                    <div><strong>Structure:</strong> Linear ribbon</div>
                    <div><strong>Function:</strong> Carries codons</div>
                    <div style="color:#047857;"><strong>Why fits:</strong> Linear for ribosome sliding</div>
                  </div>
                </div>

                <!-- tRNA Summary Card -->
                <div class="card rna-summary-card" style="background:#FFFBEB; border:1.6px solid #FDE68A; border-radius:12px; padding:16px; width:100%; min-width:0; height:auto; box-sizing:border-box;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span style="font-size:13px; font-weight:900; color:#FFFFFF; background:#D97706; padding:3px 10px; border-radius:5px;">tRNA</span>
                    <span style="font-size:12px; font-weight:800; color:#B45309;">Adaptor Molecule</span>
                  </div>
                  <div style="background:#FFFFFF; border:1px solid #FEF3C7; border-radius:6px; padding:8px; margin-bottom:10px;">
                    <svg viewBox="0 0 200 40" width="100%" height="40" style="display:block;" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="26" cy="20" r="11" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
                      <text x="26" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFFFFF">Met</text>
                      <path d="M 38 20 C 65 20, 85 28, 110 28 C 130 28, 140 18, 155 18" stroke="#D97706" stroke-width="3" fill="none" stroke-linecap="round"/>
                      <rect x="150" y="8" width="42" height="24" rx="4" fill="#78350F"/>
                      <text x="171" y="24" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FEF3C7" font-family="monospace">UAC</text>
                    </svg>
                  </div>
                  <div style="background:#FFFFFF; border:1px solid #FDE68A; border-radius:6px; padding:8px 10px; font-size:12px; color:#334155; line-height:1.5;">
                    <div><strong>Structure:</strong> Folded cloverleaf/L</div>
                    <div><strong>Function:</strong> Transports amino acid</div>
                    <div style="color:#047857;"><strong>Why fits:</strong> Anticodon &amp; Met at 2 arms</div>
                  </div>
                </div>

                <!-- rRNA Summary Card -->
                <div class="card rna-summary-card" style="background:#F5F3FF; border:1.6px solid #DDD6FE; border-radius:12px; padding:16px; width:100%; min-width:0; height:auto; box-sizing:border-box;">
                  <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                    <span style="font-size:13px; font-weight:900; color:#FFFFFF; background:#7C3AED; padding:3px 10px; border-radius:5px;">rRNA</span>
                    <span style="font-size:12px; font-weight:800; color:#6D28D9;">Ribosomal Catalyst</span>
                  </div>
                  <div style="background:#FFFFFF; border:1px solid #EDE9FE; border-radius:6px; padding:8px; margin-bottom:10px;">
                    <svg viewBox="0 0 200 40" width="100%" height="40" style="display:block;" xmlns="http://www.w3.org/2000/svg">
                      <ellipse cx="45" cy="14" rx="36" ry="10" fill="#8B5CF6"/>
                      <text x="45" y="17" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFFFFF">50S Subunit</text>
                      <ellipse cx="45" cy="30" rx="30" ry="8" fill="#C4B5FD"/>
                      <text x="45" y="33" text-anchor="middle" font-size="8" font-weight="800" fill="#4C1D95">30S Subunit</text>
                      <rect x="95" y="10" width="95" height="20" rx="4" fill="#4C1D95"/>
                      <text x="142" y="23.5" text-anchor="middle" font-size="9" font-weight="900" fill="#EDE9FE">Peptidyl Core</text>
                    </svg>
                  </div>
                  <div style="background:#FFFFFF; border:1px solid #DDD6FE; border-radius:6px; padding:8px 10px; font-size:12px; color:#334155; line-height:1.5;">
                    <div><strong>Structure:</strong> Ribosomal core</div>
                    <div><strong>Function:</strong> Peptidyl ribozyme</div>
                    <div style="color:#047857;"><strong>Why fits:</strong> Catalyzes peptide bond</div>
                  </div>
                </div>
              </div>
            </div>
          `}

          <!-- Tab Content (Part A or Part B) -->
          ${ui.stage3Tab === 'dnaVsRna' ? partAContentHtml : partBContentHtml}

          <!-- Shared Explanatory Blocks -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-bottom:24px;">
            <div class="card" style="background:#EFF6FF; border:1px solid #BFDBFE; border-radius:12px; padding:16px;">
              <div style="font-size:12px; font-weight:800; color:#1E40AF; text-transform:uppercase;">
                ${chemBlock.titleEn || 'CHEMICAL DISTINCTION'}
              </div>
              ${isBridge ? `<div style="font-size:11.5px; font-weight:700; color:#2563EB; font-style:italic; margin-top:2px;">${chemBlock.titleVi || 'Khác biệt Hóa học Cốt lõi'}</div>` : ''}
              <div style="font-size:13px; color:#1E3A8A; margin-top:4px; line-height:1.5;">
                ${chemBlock.textEn || chemBlock.en || 'RNA contains ribose (2′-OH) and uses uracil (U), which pairs with adenine via 2 hydrogen bonds.'}
              </div>
              ${isBridge && (chemBlock.textVi || chemBlock.vi) ? `<div style="font-size:12px; color:#0284C7; font-style:italic; margin-top:4px; line-height:1.5;">${chemBlock.textVi || chemBlock.vi}</div>` : ''}
            </div>
            <div class="card" style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:12px; padding:16px;">
              <div style="font-size:12px; font-weight:800; color:#065F46; text-transform:uppercase;">
                ${structBlock.titleEn || 'STRUCTURAL & FUNCTIONAL DIVERSITY'}
              </div>
              ${isBridge ? `<div style="font-size:11.5px; font-weight:700; color:#059669; font-style:italic; margin-top:2px;">${structBlock.titleVi || 'Đa dạng Cấu trúc & Chức năng'}</div>` : ''}
              <div style="font-size:13px; color:#064E3B; margin-top:4px; line-height:1.5;">
                ${structBlock.textEn || structBlock.en || 'RNA is single-stranded and flexible: mRNA carries linear codons, tRNA folds into a cloverleaf/L-shape, and rRNA forms the catalytic ribosome core.'}
              </div>
              ${isBridge && (structBlock.textVi || structBlock.vi) ? `<div style="font-size:12px; color:#0F766E; font-style:italic; margin-top:4px; line-height:1.5;">${structBlock.textVi || structBlock.vi}</div>` : ''}
            </div>
          </div>

          <!-- Bottom Shared Action Bar (Step 27E64/27E65 Contract) -->
          <div class="shared-stage-action-bar">
            <div class="action-bar-left">
              <a href="#/rna-transcription/journey${isReview ? '?review=1' : ''}" class="btn btn-secondary">
                <div>← Back to Journey</div>
                ${isBridge ? '<div class="cta-vi">(Quay lại hành trình)</div>' : ''}
              </a>
              <a href="#/my-progress/rna-transcription" class="btn btn-tertiary review-progress-link">
                <div>View My Progress</div>
                ${isBridge ? '<div class="cta-vi">(Xem tiến độ học tập)</div>' : ''}
              </a>
            </div>
            <div class="action-bar-right">
              <button class="btn btn-primary btn-cta-lg rnat-s3-complete" style="background:#0284C7; border-color:#0284C7;">
                ${(isReview && isStage4Comp)
                  ? `<div class="cta-main">Review Transcription →</div>${isBridge ? '<div class="cta-vi">Ôn tập giai đoạn Phiên mã</div>' : ''}`
                  : `<div class="cta-main">Complete Stage 3 &amp; Continue to Transcription →</div>${isBridge ? '<div class="cta-vi">Hoàn thành Bước 3 &amp; tiếp tục sang Phiên mã</div>' : ''}`
                }
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 7. ROUTE: #/rna-transcription/transcription-reverse-transcription (Stage 4)
  // --------------------------------------------------------------------------
  function renderTranscriptionMechanisms() {
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);
    var isReview = isReviewMode();

    var visualSvg = '';
    if (ui.stage4Tab === 'transcription') {
      visualSvg = (typeof window !== 'undefined' && window.BioBridgeRnaTranscriptionVisuals && typeof window.BioBridgeRnaTranscriptionVisuals.renderTranscriptionBubbleVisual === 'function')
        ? window.BioBridgeRnaTranscriptionVisuals.renderTranscriptionBubbleVisual(ui.stage4Phase)
        : '';
    } else {
      visualSvg = (typeof window !== 'undefined' && window.BioBridgeRnaTranscriptionVisuals && typeof window.BioBridgeRnaTranscriptionVisuals.renderReverseTranscriptionVisual === 'function')
        ? window.BioBridgeRnaTranscriptionVisuals.renderReverseTranscriptionVisual()
        : '';
    }

    var subtitleHtml = '';
    if (isBridge) {
      subtitleHtml = `<div style="font-size:14px; color:#0284C7; font-style:italic; margin-top:2px;">Cơ chế phiên mã và phiên mã ngược</div>`;
    } else if (isScaffold) {
      subtitleHtml = `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-top:2px;">Scaffold: RNA polymerase đọc mạch khuôn 3′ ➔ 5′, tổng hợp RNA 5′ ➔ 3′</div>`;
    }

    var rulesContentHtml = '';
    if (isBridge) {
      rulesContentHtml = `
        • <strong>RNA Polymerase reads the template strand 3′ ➔ 5′</strong> and synthesizes the RNA transcript <strong>5′ ➔ 3′</strong>.<br/>
        <span style="font-style:italic; color:#0F766E;">(RNA polymerase trượt dọc đọc mạch khuôn theo chiều 3′ ➔ 5′ và tổng hợp chuỗi RNA theo chiều 5′ ➔ 3′).</span><br/><br/>
        • <strong>Complementary pairing:</strong> Template <strong>A</strong> pairs with <strong>U</strong> in RNA; <strong>T</strong> pairs with <strong>A</strong>; <strong>G</strong> pairs with <strong>C</strong>.<br/>
        <span style="font-style:italic; color:#0F766E;">(Nguyên tắc bổ sung: A khuôn ➔ U ribonucleotide; T khuôn ➔ A; G ➔ C; C ➔ G).</span><br/><br/>
        • The <strong>coding strand</strong> is NOT read by RNA polymerase; it shares the same sequence as the RNA transcript (with T instead of U).<br/>
        <span style="font-style:italic; color:#0F766E;">(Mạch mã hóa không được enzyme đọc; có trình tự giống hệt RNA nhưng T thay bằng U).</span>
      `;
    } else if (isScaffold) {
      rulesContentHtml = `
        • <strong>RNA Polymerase reads the template strand 3′ ➔ 5′</strong> and synthesizes the RNA transcript <strong>5′ ➔ 3′</strong>. <em>(Đọc khuôn 3′➔5′, tổng hợp 5′➔3′)</em>.<br/>
        • <strong>Complementary pairing:</strong> Template <strong>A</strong> pairs with <strong>U</strong> in RNA; <strong>T</strong> pairs with <strong>A</strong>; <strong>G</strong> pairs with <strong>C</strong>.<br/>
        • The <strong>coding strand</strong> is NOT read by RNA polymerase; it shares the same sequence as the RNA transcript (with T instead of U).
      `;
    } else {
      // IMMERSION: pure English
      rulesContentHtml = `
        • <strong>RNA Polymerase reads the template strand 3′ ➔ 5′</strong> and synthesizes the RNA transcript <strong>5′ ➔ 3′</strong>.<br/>
        • Complementary pairing: Template <strong>A</strong> pairs with <strong>U</strong> in RNA; <strong>T</strong> pairs with <strong>A</strong>; <strong>G</strong> pairs with <strong>C</strong>.<br/>
        • The <strong>coding strand</strong> is NOT read by RNA polymerase; it shares the same sequence as the RNA transcript (with T instead of U).
      `;
    }

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:980px; margin:0 auto; padding:24px 16px;">
          ${renderSharedCompactJourneyBar(s, 'transcriptionMechanisms')}
          ${renderSharedReviewBanner('transcriptionMechanisms', s)}

          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:20px;">
            <div>
              <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
                STAGE 4 · MECHANISM PART 2 (5 MIN)
              </div>
              <h1 style="font-size:24px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
                Transcription & Reverse Transcription
              </h1>
              ${subtitleHtml}
            </div>

            <!-- Tab switcher -->
            <div style="display:flex; gap:8px;">
              <button class="btn btn-sm ${ui.stage4Tab === 'transcription' ? 'btn-primary' : 'btn-secondary'} rnat-s4-tab" data-tab="transcription">
                Transcription (3 Phases)
              </button>
              <button class="btn btn-sm ${ui.stage4Tab === 'reverseTranscription' ? 'btn-primary' : 'btn-secondary'} rnat-s4-tab" data-tab="reverseTranscription">
                Reverse Transcription
              </button>
            </div>
          </div>

          ${ui.stage4Tab === 'transcription' ? `
            <!-- Phase selector -->
            <div style="display:flex; gap:8px; margin-bottom:14px;">
              <button class="btn btn-sm ${ui.stage4Phase === 'initiation' ? 'btn-primary' : 'btn-ghost'} rnat-phase-btn" data-phase="initiation">
                1. Initiation (Promoter)
              </button>
              <button class="btn btn-sm ${ui.stage4Phase === 'elongation' ? 'btn-primary' : 'btn-ghost'} rnat-phase-btn" data-phase="elongation">
                2. Elongation (5′ ➔ 3′)
              </button>
              <button class="btn btn-sm ${ui.stage4Phase === 'termination' ? 'btn-primary' : 'btn-ghost'} rnat-phase-btn" data-phase="termination">
                3. Termination (Release)
              </button>
            </div>
          ` : ''}

          <!-- Diagram Card -->
          <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px; margin-bottom:24px;">
            ${visualSvg}
          </div>

          <!-- Rules summary -->
          <div style="background:#F0FDFA; border:1.5px solid #99F6E4; border-radius:12px; padding:16px; margin-bottom:24px;">
            <div style="font-size:12.5px; font-weight:800; color:#0F766E; margin-bottom:6px;">
              SCIENCE LOCK: POLARITY & TEMPLATE RULES
            </div>
            <div style="font-size:13.5px; color:#134E4A; line-height:1.6;">
              ${rulesContentHtml}
            </div>
          </div>

          <!-- Bottom Shared Action Bar (Step 27E64 Contract) -->
          <div class="shared-stage-action-bar">
            <div class="action-bar-left">
              ${isReview ? `
                <a href="#/rna-transcription/journey?review=1" class="btn btn-secondary">
                  <div>← BACK TO JOURNEY</div>
                  ${isBridge ? '<div class="cta-vi">(Quay lại hành trình)</div>' : ''}
                </a>
              ` : ''}
            </div>
            <div class="action-bar-right">
              <button class="btn btn-primary btn-cta-lg rnat-s4-complete" style="background:#0284C7; border-color:#0284C7;">
                <div class="cta-main">Complete Stage 4 &amp; Enter Visual Lab →</div>
                ${isBridge ? '<div class="cta-vi">Hoàn thành Bước 4 &amp; vào Phòng thí nghiệm ảo</div>' : ''}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 8. ROUTE: #/rna-transcription/visual-lab (Stage 5)
  // --------------------------------------------------------------------------
  function renderVisualLab() {
    var s = loadTopicState();
    var mode = getMode();

    var labHtml = (typeof window !== 'undefined' && window.BioBridgeRnaTranscriptionLab && typeof window.BioBridgeRnaTranscriptionLab.render === 'function')
      ? window.BioBridgeRnaTranscriptionLab.render(mode)
      : '<div class="card" style="padding:24px; text-align:center;">Visual Lab Loading...</div>';

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:1080px; margin:0 auto; padding:24px 16px;">
          ${renderSharedCompactJourneyBar(s, 'visualLab')}
          ${renderSharedReviewBanner('visualLab', s)}

          <div style="margin-bottom:16px;">
            <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
              STAGE 5 · VISUAL LAB (6 MIN)
            </div>
            <h1 style="font-size:24px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
              Interactive Simulation: Build an RNA Transcript
            </h1>
            ${(mode === 'immersion') ? '' : `<div style="font-size:13.5px; color:#0284C7; font-style:italic;">
              Khám phá thực hành 6 nhiệm vụ: Phân biệt cấu tạo ➔ Mạch khuôn ➔ Gắn RNA Pol ➔ Kéo dài 5′➔3′ ➔ Kết thúc ➔ Phiên mã ngược
            </div>`}
          </div>

          ${labHtml}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 9. ROUTE: #/rna-transcription/practice (Stage 6) - 6 Activities
  // --------------------------------------------------------------------------
  function renderPracticeHub() {
    var s = loadTopicState();
    var mode = getMode();

    if (!ui.activePracticeId && window.BioBridgeComponents && typeof window.BioBridgeComponents.getActivePracticeActivity === 'function') {
      ui.activePracticeId = window.BioBridgeComponents.getActivePracticeActivity('rna-transcription');
    }

    if (ui.activePracticeId) {
      return renderActivePracticeActivity(s, mode);
    }

    if (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderPracticeHub === 'function') {
      return window.BioBridgeComponents.renderPracticeHub('rna-transcription');
    }
    return '';
  }

  // Active Practice Activity Renderer
  function renderActivePracticeActivity(s, mode) {
    var actId = ui.activePracticeId;
    var pkg = getPkg();
    var pData = (pkg && pkg.practice) || {};

    var contentHtml = '';
    if (actId === 'dnaOrRna') {
      contentHtml = renderDnaOrRnaGame(pData.dnaOrRna, mode);
    } else if (actId === 'whichRna') {
      contentHtml = renderWhichRnaGame(pData.whichRna, mode);
    } else if (actId === 'transcribeSequence') {
      contentHtml = renderTranscribeGame(pData.transcribeSequence, mode);
    } else if (actId === 'directionDetective') {
      contentHtml = renderDetectiveGame(pData.directionDetective, mode);
    } else if (actId === 'spotError') {
      contentHtml = renderSpotErrorGame(pData.spotError, mode);
    } else if (actId === 'mistakeReview') {
      contentHtml = renderMistakeReviewGame(s, mode);
    }

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:920px; margin:0 auto; padding:24px 16px;">
          <div style="margin-bottom:16px;">
            <button class="btn btn-sm btn-ghost rnat-back-hub" style="font-size:12.5px; font-weight:800; color:#0284C7;">
              ← Back to Practice Hub
            </button>
          </div>
          ${contentHtml}
        </div>
      </div>
    `;
  }

  function renderDnaOrRnaGame(data, mode) {
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);

    var items = (data && data.items) || [];
    var cur = items[ui.classifyIdx] || items[0];
    var ans = ui.classifyAnswers[cur.id];
    var isDone = Object.keys(ui.classifyAnswers).length === items.length;

    var featureSubtitle = '';
    if (isBridge && cur.featureVi) {
      featureSubtitle = `<div style="font-size:14px; color:#0284C7; font-style:italic; margin-top:4px;">${cur.featureVi}</div>`;
    } else if (isScaffold && cur.featureVi) {
      featureSubtitle = `<div style="font-size:12px; color:#0369A1; margin-top:4px;"><strong>VN:</strong> ${cur.featureVi}</div>`;
    }

    var bothLabel = isBridge ? 'Both (Cả hai)' : 'Both';

    return `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; font-weight:800; color:#0284C7;">DNA OR RNA? · ITEM ${ui.classifyIdx + 1} OF ${items.length}</span>
          <span style="font-size:12px; color:#64748B;">Core Activity 1</span>
        </div>

        <div style="background:#F8FAFC; border-radius:12px; padding:20px; text-align:center; margin-bottom:24px;">
          <div style="font-size:17px; font-weight:800; color:#0F172A;">${cur.feature}</div>
          ${featureSubtitle}
        </div>

        <!-- Choice buttons -->
        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; margin-bottom:20px;">
          <button class="btn ${ans === 'dna' ? 'btn-primary' : 'btn-secondary'} rnat-classify-pick" data-cat="dna" style="padding:14px; font-size:14px; font-weight:800;">
            DNA
          </button>
          <button class="btn ${ans === 'rna' ? 'btn-primary' : 'btn-secondary'} rnat-classify-pick" data-cat="rna" style="padding:14px; font-size:14px; font-weight:800;">
            RNA
          </button>
          <button class="btn ${ans === 'both' ? 'btn-primary' : 'btn-secondary'} rnat-classify-pick" data-cat="both" style="padding:14px; font-size:14px; font-weight:800;">
            ${bothLabel}
          </button>
        </div>

        ${ans ? `
          <div style="padding:12px 14px; background:${ans === cur.category ? '#ECFDF5' : '#FEF2F2'}; border-radius:10px; border:1.5px solid ${ans === cur.category ? '#10B981' : '#EF4444'}; font-size:13px; font-weight:700; color:${ans === cur.category ? '#065F46' : '#991B1B'}; margin-bottom:16px;">
            ${ans === cur.category ? '✓ Correct!' : '✗ Not quite.'} ${cur.feedback}
          </div>
        ` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center;">
          <button class="btn btn-sm btn-ghost rnat-classify-nav" data-dir="prev" ${ui.classifyIdx === 0 ? 'disabled' : ''}>← Previous</button>
          ${ui.classifyIdx < items.length - 1 ? `
            <button class="btn btn-sm btn-primary rnat-classify-nav" data-dir="next" ${!ans ? 'disabled' : ''}>Next Item →</button>
          ` : `
            <button class="btn btn-sm btn-primary rnat-classify-finish" ${!isDone ? 'disabled' : ''} style="background:#10B981; border-color:#10B981;">Complete Activity ✓</button>
          `}
        </div>
      </div>
    `;
  }

  function renderWhichRnaGame(data, mode) {
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);

    var items = (data && data.items) || [];
    var cur = items[ui.whichRnaIdx] || items[0];
    var ans = ui.whichRnaAnswers[cur.id];
    var isDone = Object.keys(ui.whichRnaAnswers).length === items.length;

    var promptSubtitle = '';
    if (isBridge && cur.promptVi) {
      promptSubtitle = `<div style="font-size:13.5px; color:#0284C7; font-style:italic; margin-top:4px;">${cur.promptVi}</div>`;
    } else if (isScaffold && cur.promptVi) {
      promptSubtitle = `<div style="font-size:12px; color:#0369A1; margin-top:4px;"><strong>Hint:</strong> ${cur.promptVi}</div>`;
    }

    var btn1Text = isBridge ? 'mRNA (Thông tin)' : (isScaffold ? 'mRNA (Messenger)' : 'mRNA');
    var btn2Text = isBridge ? 'tRNA (Vận chuyển)' : (isScaffold ? 'tRNA (Transfer)' : 'tRNA');
    var btn3Text = isBridge ? 'rRNA (Ribosome)' : (isScaffold ? 'rRNA (Ribosomal)' : 'rRNA');

    return `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; font-weight:800; color:#0284C7;">WHICH RNA? · ITEM ${ui.whichRnaIdx + 1} OF ${items.length}</span>
          <span style="font-size:12px; color:#64748B;">Core Activity 2</span>
        </div>

        <div style="background:#F8FAFC; border-radius:12px; padding:20px; text-align:center; margin-bottom:24px;">
          <div style="font-size:16px; font-weight:800; color:#0F172A;">${cur.prompt}</div>
          ${promptSubtitle}
        </div>

        <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:12px; margin-bottom:20px;">
          <button class="btn ${ans === 'mrna' ? 'btn-primary' : 'btn-secondary'} rnat-which-pick" data-rna="mrna" style="padding:14px; font-size:13.5px; font-weight:800;">
            ${btn1Text}
          </button>
          <button class="btn ${ans === 'trna' ? 'btn-primary' : 'btn-secondary'} rnat-which-pick" data-rna="trna" style="padding:14px; font-size:13.5px; font-weight:800;">
            ${btn2Text}
          </button>
          <button class="btn ${ans === 'rrna' ? 'btn-primary' : 'btn-secondary'} rnat-which-pick" data-rna="rrna" style="padding:14px; font-size:13.5px; font-weight:800;">
            ${btn3Text}
          </button>
        </div>

        ${ans ? `
          <div style="padding:12px 14px; background:${ans === cur.correctRna ? '#ECFDF5' : '#FEF2F2'}; border-radius:10px; border:1.5px solid ${ans === cur.correctRna ? '#10B981' : '#EF4444'}; font-size:13px; font-weight:700; color:${ans === cur.correctRna ? '#065F46' : '#991B1B'}; margin-bottom:16px;">
            ${ans === cur.correctRna ? '✓ Correct!' : '✗ Incorrect.'} ${cur.explanation}
          </div>
        ` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center;">
          <button class="btn btn-sm btn-ghost rnat-which-nav" data-dir="prev" ${ui.whichRnaIdx === 0 ? 'disabled' : ''}>← Previous</button>
          ${ui.whichRnaIdx < items.length - 1 ? `
            <button class="btn btn-sm btn-primary rnat-which-nav" data-dir="next" ${!ans ? 'disabled' : ''}>Next Question →</button>
          ` : `
            <button class="btn btn-sm btn-primary rnat-which-finish" ${!isDone ? 'disabled' : ''} style="background:#10B981; border-color:#10B981;">Complete Activity ✓</button>
          `}
        </div>
      </div>
    `;
  }

  function renderTranscribeGame(data, mode) {
    var rounds = (data && data.rounds) || [];
    var cur = rounds[ui.seqRoundIdx] || rounds[0];
    var built = ui.seqBuilt;
    var exp = (cur.expectedRna || '').split('');
    var isDone = built.join('') === cur.expectedRna;

    var tmplBases = (cur.dnaTemplate || '').split('');

    var slotsHtml = tmplBases.map(function(tB, idx) {
      var added = built[idx];
      var isCur = idx === built.length;

      return `
        <div style="display:inline-block; width:48px; text-align:center; margin:0 4px;">
          <div style="padding:8px 0; background:#F0FDFA; border-radius:6px; border:1.5px solid #0D9488; font-weight:900; font-size:15px; color:#0F766E;">
            ${tB}
          </div>
          <div style="font-size:9.5px; color:#64748B; margin:2px 0;">↕</div>
          <div style="padding:8px 0; background:${added ? '#E0F2FE' : (isCur ? '#FEF3C7' : '#F1F5F9')}; border-radius:6px; border:1.5px solid ${added ? '#0284C7' : (isCur ? '#F59E0B' : '#CBD5E1')}; font-weight:900; font-size:15px; color:${added ? '#0369A1' : '#64748B'};">
            ${added || '?'}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; font-weight:800; color:#0284C7;">TRANSCRIBE THE SEQUENCE · ROUND ${ui.seqRoundIdx + 1} OF ${rounds.length}</span>
          <span style="font-size:12px; color:#64748B;">Core Activity 3</span>
        </div>

        <div style="background:#F8FAFC; border-radius:12px; padding:18px; text-align:center; margin-bottom:20px;">
          <div style="font-size:12px; font-weight:700; color:#64748B; margin-bottom:6px;">DNA TEMPLATE (3′ ➔ 5′) & NASCENT RNA (5′ ➔ 3′)</div>
          <div style="display:flex; justify-content:center; align-items:center; flex-wrap:wrap;">
            <span style="font-weight:900; color:#0D9488; font-size:14px; margin-right:8px;">3′</span>
            ${slotsHtml}
            <span style="font-weight:900; color:#0D9488; font-size:14px; margin-left:8px;">5′</span>
          </div>
        </div>

        <!-- Toolkit base buttons -->
        <div style="text-align:center; margin-bottom:20px;">
          <div style="font-size:12px; font-weight:700; color:#64748B; margin-bottom:8px;">CLICK COMPLEMENTARY RIBONUCLEOTIDE:</div>
          <div style="display:inline-flex; gap:12px;">
            <button class="btn btn-secondary rnat-seq-btn" data-base="A" style="font-size:16px; font-weight:900; width:54px; height:48px;">A</button>
            <button class="btn btn-secondary rnat-seq-btn" data-base="U" style="font-size:16px; font-weight:900; width:54px; height:48px; color:#0284C7;">U</button>
            <button class="btn btn-secondary rnat-seq-btn" data-base="G" style="font-size:16px; font-weight:900; width:54px; height:48px;">G</button>
            <button class="btn btn-secondary rnat-seq-btn" data-base="C" style="font-size:16px; font-weight:900; width:54px; height:48px;">C</button>
            <button class="btn btn-ghost rnat-seq-undo" style="font-size:13px; font-weight:800;">↺ Undo</button>
          </div>
        </div>

        ${ui.seqFeedback ? `
          <div style="padding:10px 14px; background:#FEF2F2; border-radius:8px; border:1px solid #EF4444; color:#991B1B; font-size:12.5px; font-weight:700; margin-bottom:16px; text-align:center;">
            ${ui.seqFeedback}
          </div>
        ` : ''}

        ${isDone ? `
          <div style="padding:12px 14px; background:#ECFDF5; border-radius:10px; border:1.5px solid #10B981; color:#065F46; font-size:13px; font-weight:700; margin-bottom:16px; text-align:center;">
            ✓ Round Complete! Assembled sequence 5′-<strong>${cur.expectedRna}</strong>-3′ faithfully copies genetic information.
          </div>
        ` : ''}

        <div style="display:flex; justify-content:space-between; align-items:center;">
          <button class="btn btn-sm btn-ghost rnat-seq-nav" data-dir="prev" ${ui.seqRoundIdx === 0 ? 'disabled' : ''}>← Previous Round</button>
          ${ui.seqRoundIdx < rounds.length - 1 ? `
            <button class="btn btn-sm btn-primary rnat-seq-nav" data-dir="next" ${!isDone ? 'disabled' : ''}>Next Round →</button>
          ` : `
            <button class="btn btn-sm btn-primary rnat-seq-finish" ${!isDone ? 'disabled' : ''} style="background:#10B981; border-color:#10B981;">Complete Activity ✓</button>
          `}
        </div>
      </div>
    `;
  }

  function renderDetectiveGame(data, mode) {
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);

    var qs = (data && data.questions) || [];
    var q = qs[0] || {};
    var picked = ui.detectiveAnswers[q.id];

    var promptSubtitleHtml = '';
    if (isBridge && q.promptVi) {
      promptSubtitleHtml = `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-bottom:16px;">${q.promptVi}</div>`;
    } else if (isScaffold) {
      promptSubtitleHtml = `<div style="font-size:12px; color:#0369A1; margin-bottom:16px;"><strong>Key polarity rule:</strong> Read template 3′ ➔ 5′, synthesize RNA 5′ ➔ 3′.</div>`;
    }

    var optsHtml = (q.options || []).map(function(opt) {
      var isSel = picked === opt.id;
      var optSub = (isBridge && opt.textVi)
        ? `<div style="font-size:12px; color:#0284C7; font-style:italic;">${opt.textVi}</div>`
        : '';

      return `
        <div class="rnat-det-opt" data-opt-id="${opt.id}" style="cursor:pointer; padding:12px 16px; border-radius:10px; border:2px solid ${isSel ? '#0284C7' : '#E2E8F0'}; background:${isSel ? '#E0F2FE' : '#FFFFFF'}; margin-bottom:10px;">
          <div style="font-size:13.5px; font-weight:700; color:#0F172A;">${opt.text}</div>
          ${optSub}
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #FED7AA; padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; font-weight:800; color:#C2410C;">DIRECTION DETECTIVE</span>
          <span style="font-size:12px; color:#64748B;">Challenge Activity 4</span>
        </div>

        <div style="font-size:15px; font-weight:800; color:#0F172A; margin-bottom:4px;">${q.prompt}</div>
        ${promptSubtitleHtml}

        ${optsHtml}

        ${picked ? `
          <div style="margin-top:14px; padding:12px 14px; background:${picked === q.correctId ? '#ECFDF5' : '#FEF2F2'}; border-radius:10px; border:1.5px solid ${picked === q.correctId ? '#10B981' : '#EF4444'}; font-size:13px; font-weight:700; color:${picked === q.correctId ? '#065F46' : '#991B1B'};">
            ${picked === q.correctId ? '✓ Correct Detective work!' : '✗ Trapped!'} ${q.explanation}
          </div>
        ` : ''}

        <div style="text-align:right; margin-top:16px;">
          <button class="btn btn-primary rnat-det-finish" ${!picked ? 'disabled' : ''} style="background:#10B981; border-color:#10B981;">
            Submit Challenge ✓
          </button>
        </div>
      </div>
    `;
  }

  // Spot the Error with text wrapping hotfix from Step 27E31
  function renderSpotErrorGame(data, mode) {
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);

    var qs = (data && data.questions) || [];
    var q = qs[0] || {};
    var picked = ui.spotAnswers[q.id];

    var promptSubtitleHtml = '';
    if (isBridge && q.promptVi) {
      promptSubtitleHtml = `<div style="font-size:13px; color:#0284C7; font-style:italic; margin-bottom:16px;">${q.promptVi}</div>`;
    } else if (isScaffold) {
      promptSubtitleHtml = `<div style="font-size:12px; color:#0369A1; margin-bottom:16px;"><strong>Scaffold Tip:</strong> Spot the false biological claim among the 4 choices.</div>`;
    }

    var optsHtml = (q.options || []).map(function(opt) {
      var isSel = picked === opt.id;
      var optSub = (isBridge && opt.textVi)
        ? `<div style="font-size:12px; color:#0284C7; font-style:italic; line-height:1.4; margin-top:3px;">${opt.textVi}</div>`
        : '';

      return `
        <div class="rnat-spot-opt" data-opt-id="${opt.id}" style="cursor:pointer; padding:14px 16px; border-radius:10px; border:2px solid ${isSel ? '#EF4444' : '#E2E8F0'}; background:${isSel ? '#FEF2F2' : '#FFFFFF'}; margin-bottom:10px; white-space:normal; overflow-wrap:anywhere;">
          <div style="font-size:13.5px; font-weight:700; color:#0F172A; line-height:1.4;">${opt.text}</div>
          ${optSub}
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #FED7AA; padding:24px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
          <span style="font-size:12px; font-weight:800; color:#C2410C;">SPOT THE ERROR</span>
          <span style="font-size:12px; color:#64748B;">Challenge Activity 5</span>
        </div>

        <div style="font-size:15px; font-weight:800; color:#0F172A; margin-bottom:4px;">${q.prompt}</div>
        ${promptSubtitleHtml}

        ${optsHtml}

        ${picked ? `
          <div style="margin-top:14px; padding:12px 14px; background:${picked === q.errorOptionId ? '#ECFDF5' : '#FEF2F2'}; border-radius:10px; border:1.5px solid ${picked === q.errorOptionId ? '#10B981' : '#EF4444'}; font-size:13px; font-weight:700; color:${picked === q.errorOptionId ? '#065F46' : '#991B1B'};">
            ${picked === q.errorOptionId ? '✓ Correct! You spotted the false claim.' : '✗ That statement is scientifically true!'} ${q.explanation}
          </div>
        ` : ''}

        <div style="text-align:right; margin-top:16px;">
          <button class="btn btn-primary rnat-spot-finish" ${!picked ? 'disabled' : ''} style="background:#10B981; border-color:#10B981;">
            Submit Challenge ✓
          </button>
        </div>
      </div>
    `;
  }

  function renderMistakeReviewGame(s, mode) {
    var mistakes = (s && s.practice && s.practice.mistakes) || [];

    if (mistakes.length === 0) {
      return `
        <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #DDD6FE; padding:32px; text-align:center;">
          <div style="font-size:36px; margin-bottom:8px;">🎉</div>
          <h2 style="font-size:20px; font-weight:900; color:#0F172A; margin:0 0 6px 0;">No Mistakes Recorded!</h2>
          <p style="font-size:13.5px; color:#64748B; margin:0 0 16px 0;">
            You answered all practice questions accurately so far.
          </p>
          <button class="btn btn-secondary rnat-back-hub">Return to Hub</button>
        </div>
      `;
    }

    var listHtml = mistakes.map(function(m, idx) {
      return `
        <div style="padding:12px 16px; background:#F8FAFC; border-radius:10px; border-left:3px solid #7C3AED; margin-bottom:10px;">
          <div style="font-size:13px; font-weight:800; color:#0F172A;">Concept: ${m.conceptId}</div>
          <div style="font-size:11.5px; color:#64748B;">Source: ${m.sourceActivity} · Recorded: ${m.recordedAt ? new Date(m.recordedAt).toLocaleTimeString() : 'N/A'}</div>
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #DDD6FE; padding:24px;">
        <h2 style="font-size:20px; font-weight:900; color:#0F172A; margin:0 0 4px 0;">Mistake Review (${mistakes.length} Concepts)</h2>
        <p style="font-size:13px; color:#64748B; margin:0 0 16px 0;">
          Review these items carefully to achieve 100% conceptual mastery before taking the final check.
        </p>
        ${listHtml}
        <div style="text-align:right; margin-top:16px;">
          <button class="btn btn-secondary rnat-back-hub">Done Reviewing</button>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 10. ROUTE: #/rna-transcription/practice-result
  // --------------------------------------------------------------------------
  function renderPracticeResult() {
    if (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderPracticeResult === 'function') {
      return window.BioBridgeComponents.renderPracticeResult('rna-transcription');
    }
    return '';
  }

  // --------------------------------------------------------------------------
  // 11. ROUTE: #/rna-transcription/explain (Stage 7)
  // --------------------------------------------------------------------------
  function evaluateExplainConfigDriven(text) {
    var pkg = getPkg();
    var rubrics = (pkg && pkg.explain && (pkg.explain.rubricCriteria || pkg.explain.criteria)) || [];
    var lower = String(text || '').toLowerCase();

    var score = 0;
    var checks = {};
    var totalWeight = 0;

    rubrics.forEach(function(rb) {
      var weight = rb.weight || (rb.points ? rb.points * 10 : 15);
      totalWeight += weight;
      var words = rb.keywords || rb.patterns || [];
      var passed = words.some(function(kw) {
        return lower.indexOf(String(kw).toLowerCase()) !== -1;
      });
      checks[rb.id] = passed;
      if (passed) score += weight;
    });

    var finalScore = totalWeight > 0 ? Math.round((score / totalWeight) * 100) : 0;
    return { score: finalScore, checks: checks };
  }

  function renderExplain() {
    var s = loadTopicState();
    var pkg = getPkg();
    var mode = getMode();
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);
    var isReview = isReviewMode();

    var exData = (pkg && pkg.explain) || {};
    var rubrics = exData.rubricCriteria || [];
    var drafts = ui.explainDraft || s.explain.writtenResponse || '';

    var rubricsHtml = rubrics.map(function(rb) {
      var passed = ui.explainChecks[rb.id] || (s.explain.scienceChecks && s.explain.scienceChecks[rb.id]);
      var rbSub = '';
      if (isBridge && rb.labelVi) {
        rbSub = `<div style="font-size:11px; color:#0284C7; font-style:italic;">${rb.labelVi}</div>`;
      } else if (isScaffold && rb.keywords) {
        rbSub = `<div style="font-size:10.5px; color:#64748B;">Target: ${rb.keywords.slice(0, 2).join(', ')}</div>`;
      }

      return `
        <div style="display:flex; align-items:center; justify-content:space-between; padding:8px 12px; background:${passed ? '#ECFDF5' : '#F8FAFC'}; border-radius:8px; border:1px solid ${passed ? '#10B981' : '#E2E8F0'}; margin-bottom:6px;">
          <div>
            <span style="font-size:12.5px; font-weight:700; color:#0F172A;">${rb.label}</span>
            ${rbSub}
          </div>
          <span style="font-size:13px; font-weight:900; color:${passed ? '#10B981' : '#CBD5E1'};">
            ${passed ? '✓ Met' : '○ Pending'}
          </span>
        </div>
      `;
    }).join('');

    var promptSupportHtml = '';
    if (isBridge) {
      promptSupportHtml = `
        <div style="font-size:13.5px; color:#0284C7; font-style:italic; line-height:1.5; margin-top:4px;">
          ${exData.promptVi || 'Giải thích sự khác biệt giữa RNA và DNA về cấu tạo hóa học và cấu trúc, mô tả cơ chế tổng hợp phân tử RNA từ mạch khuôn DNA trong phiên mã.'}
        </div>
        <div style="margin-top:12px; padding-top:12px; border-top:1px dashed #BAE6FD; font-size:12.5px; color:#0369A1;">
          <strong>Sentence Starters (Gợi ý mở đầu câu):</strong>
          <ul style="margin:4px 0 0 0; padding-left:18px; line-height:1.6;">
            <li>1. RNA differs chemically from DNA because... <em>(RNA khác DNA về hóa học vì...)</em></li>
            <li>2. The three major classes of RNA are mRNA, tRNA, and rRNA... <em>(Ba loại RNA chính là...)</em></li>
            <li>3. During transcription, RNA polymerase reads the template strand 3′➔5′... <em>(Trong phiên mã, RNA pol đọc mạch khuôn 3′➔5′...)</em></li>
            <li>4. Reverse transcription is the process where... <em>(Phiên mã ngược là quá trình...)</em></li>
          </ul>
        </div>
      `;
    } else if (isScaffold) {
      promptSupportHtml = `
        <div style="font-size:12.5px; color:#0284C7; font-style:italic; margin-top:4px;">
          Scaffold Guide: Structure your explanation around (1) chemical distinctions, (2) RNA types, (3) transcription directionality, and (4) reverse transcription.
        </div>
        <div style="margin-top:10px; font-size:12px; color:#0369A1;">
          <strong>Key vocabulary checklist:</strong> <span style="font-family:monospace;">ribose (2′-OH), uracil, mRNA/tRNA/rRNA, template 3′➔5′, RNA transcript 5′➔3′, reverse transcriptase</span>
        </div>
      `;
    }

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:960px; margin:0 auto; padding:24px 16px;">
          ${renderSharedCompactJourneyBar(s, 'explain')}
          ${renderSharedReviewBanner('explain', s)}

          <div style="margin-bottom:20px;">
            <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
              STAGE 7 · EXPLAIN (4 MIN)
            </div>
            <h1 style="font-size:24px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
              Scientific Writing & Speaking
            </h1>
          </div>

          <!-- Prompt Box -->
          <div class="card" style="background:#F0F9FF; border-radius:14px; border:1.5px solid #BAE6FD; padding:20px; margin-bottom:20px;">
            <div style="font-size:12px; font-weight:800; color:#0369A1; text-transform:uppercase; margin-bottom:4px;">
              EXPLAIN PROMPT ${isBridge ? '(Đề bài khoa học)' : ''}
            </div>
            <div style="font-size:15px; font-weight:800; color:#0F172A; line-height:1.5;">
              ${exData.promptEn || 'Explain how RNA differs from DNA chemically and structurally, and describe how RNA is synthesized from a DNA template during transcription.'}
            </div>
            ${promptSupportHtml}
          </div>

          <div style="display:flex; gap:20px; flex-wrap:wrap; margin-bottom:24px;">
            <!-- Input Card -->
            <div class="card" style="flex:1.4; min-width:320px; background:#FFFFFF; border-radius:14px; border:1.5px solid #CBD5E1; padding:20px;">
              <textarea id="rnat-explain-input" rows="9" placeholder="Type your scientific explanation here..."
                        style="width:100%; box-sizing:border-box; padding:12px 14px; border-radius:10px; border:1.5px solid #CBD5E1; font-size:13.5px; font-family:inherit; line-height:1.6; resize:vertical;">${escapeHtml(drafts)}</textarea>

              <div style="display:flex; justify-content:space-between; align-items:center; margin-top:14px;">
                <span style="font-size:12px; color:#64748B;">Scaffold: Include ribose, uracil, 3′➔5′ template, 5′➔3′ RNA, RNA polymerase.</span>
                <button class="btn btn-primary rnat-explain-eval" style="font-size:13px; font-weight:800; background:#0284C7; border-color:#0284C7;">
                  Evaluate Explanation →
                </button>
              </div>

              ${ui.explainScore !== null ? `
                <div style="margin-top:16px; padding:14px; background:#F0FDFA; border-radius:10px; border:1.5px solid #14B8A6;">
                  <div style="display:flex; justify-content:space-between; align-items:center;">
                    <span style="font-size:13px; font-weight:800; color:#0F766E;">Science Evaluation Score:${mode === 'bridge' ? ' (Điểm đánh giá khoa học:)' : ''}</span>
                    <span style="font-size:18px; font-weight:900; color:#0D9488;">${ui.explainScore} / 100</span>
                  </div>
                  <div style="font-size:12px; color:#134E4A; margin-top:4px;">
                    ${ui.explainScore >= 70 ? ('✓ Outstanding scientific rigor! Criteria met.' + (mode === 'bridge' ? ' (Độ chuẩn xác khoa học xuất sắc! Đạt tiêu chí.)' : '')) : ('Keep refining: cover chemical distinctions, strand directions, and complementary rules.' + (mode === 'bridge' ? ' (Tiếp tục hoàn thiện: bao quát khác biệt hóa học, chiều mạch và nguyên tắc bổ sung.)' : ''))}
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- Rubrics Checklist Card -->
            <div class="card" style="flex:1; min-width:280px; background:#FFFFFF; border-radius:14px; border:1.5px solid #CBD5E1; padding:20px;">
              <div style="font-size:12px; font-weight:800; color:#0284C7; text-transform:uppercase; margin-bottom:10px;">
                EVALUATION RUBRIC (${rubrics.length} CRITERIA)
              </div>
              ${rubricsHtml}
            </div>
          </div>

          <div style="text-align:right;">
            <button class="btn btn-primary rnat-explain-complete" style="font-size:13.5px; font-weight:800; padding:10px 22px; background:#10B981; border-color:#10B981;">
              Complete Stage 7 & Go to Check & Reflect →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 12. ROUTE: #/rna-transcription/check-reflect (Stage 8)
  // --------------------------------------------------------------------------
  function renderCheckReflect() {
    var s = loadTopicState();
    var pkg = getPkg();
    var mode = getMode();
    var isBridge = isBridgeMode(mode);
    var isScaffold = isScaffoldMode(mode);
    var isImmersion = isImmersionMode(mode);
    var isReview = isReviewMode();

    var crData = (pkg && pkg.checkReflect) || {};
    var fc = crData.finalCheck || {};
    var questions = fc.questions || [];

    var questionsHtml = questions.map(function(q, qIdx) {
      var picked = ui.fcDraft[q.id];
      var isSubmitted = s.checkReflect.finalCheck.submitted || ui.fcChecked;
      var isCorrect = picked === q.correctId;

      var qSub = (isBridge && q.promptVi)
        ? `<div style="font-size:12.5px; color:#0284C7; font-style:italic; margin-bottom:12px;">${q.promptVi}</div>`
        : (isScaffold ? `<div style="font-size:12px; color:#0369A1; margin-bottom:12px;"><strong>Concept hint:</strong> Review core rules of RNA structure and transcription polarity.</div>` : '');

      var optsHtml = (q.options || []).map(function(opt) {
        var isPicked = picked === opt.id;
        var border = isSubmitted ? (opt.id === q.correctId ? '#10B981' : (isPicked ? '#EF4444' : '#E2E8F0')) : (isPicked ? '#0284C7' : '#E2E8F0');
        var bg = isSubmitted ? (opt.id === q.correctId ? '#ECFDF5' : (isPicked ? '#FEF2F2' : '#FFFFFF')) : (isPicked ? '#E0F2FE' : '#FFFFFF');

        var optSub = (isBridge && opt.textVi)
          ? `<div style="font-size:11.5px; color:#0284C7; font-style:italic;">${opt.textVi}</div>`
          : '';

        return `
          <div class="rnat-fc-opt" data-qid="${q.id}" data-optid="${opt.id}" style="cursor:pointer; padding:10px 14px; border-radius:8px; border:1.5px solid ${border}; background:${bg}; margin-bottom:6px;">
            <div style="font-size:13px; font-weight:700; color:#0F172A;">${opt.text}</div>
            ${optSub}
          </div>
        `;
      }).join('');

      return `
        <div class="card" style="background:#FFFFFF; border-radius:14px; border:1.5px solid #E2E8F0; padding:18px; margin-bottom:16px;">
          <div style="font-size:11px; font-weight:800; color:#0284C7; margin-bottom:4px;">QUESTION ${qIdx + 1} OF ${questions.length}</div>
          <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:2px;">${q.prompt}</div>
          ${qSub}
          ${optsHtml}
          ${isSubmitted ? `
            <div style="margin-top:10px; font-size:12px; font-weight:700; color:${isCorrect ? '#065F46' : '#991B1B'};">
              ${isCorrect ? '✓ Correct!' : '✗ Incorrect.'}${isBridge ? ` <span style="font-weight:normal; opacity:0.85;">(${isCorrect ? 'Đúng' : 'Chưa đúng'})</span>` : ''} ${q.explanation}
              ${isBridge && q.explanationVi ? `<div style="font-style:italic; color:#0369A1; margin-top:4px; font-weight:normal;">${q.explanationVi}</div>` : ''}
            </div>
          ` : ''}
        </div>
      `;
    }).join('');

    var isAllAns = questions.every(function(q) { return ui.fcDraft[q.id] !== undefined; });

    var refTitle = isBridge ? 'Self-Reflection (Tự suy ngẫm)' : 'Self-Reflection';
    var refQ1Label = isBridge
      ? '1. What was the clearest concept for you in this topic? (Khái niệm nào bạn thấy rõ ràng nhất?)'
      : '1. What was the clearest concept for you in this topic?';
    var refQ2Label = isBridge
      ? '2. Which concept needs more review? (Khái niệm nào bạn cần củng cố thêm?)'
      : '2. Which concept needs more review?';
    var refQ3Label = isBridge ? '3. Confidence Level (Mức độ tự tin):' : '3. Confidence Level:';

    var radioHighLabel = isBridge ? 'High (Tự tin cao)' : 'High';
    var radioMedLabel = isBridge ? 'Medium (Khá tự tin)' : 'Medium';
    var radioLowLabel = isBridge ? 'Low (Cần củng cố)' : 'Low';

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:880px; margin:0 auto; padding:24px 16px;">
          ${renderSharedCompactJourneyBar(s, 'checkReflect')}
          ${renderSharedReviewBanner('checkReflect', s)}

          <div style="margin-bottom:20px;">
            <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
              STAGE 8 · CHECK & REFLECT (2 MIN)
            </div>
            <h1 style="font-size:24px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
              Final Check & Self-Reflection
            </h1>
          </div>

          <!-- 5 Questions -->
          <div style="margin-bottom:28px;">
            ${questionsHtml}
          </div>

          <!-- Reflection Card -->
          <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px; margin-bottom:24px;">
            <h3 style="font-size:16px; font-weight:900; color:#0F172A; margin:0 0 12px 0;">${refTitle}</h3>

            <div style="margin-bottom:14px;">
              <label style="font-size:13px; font-weight:700; color:#334155; display:block; margin-bottom:4px;">
                ${refQ1Label}
              </label>
              <input type="text" id="rnat-ref-clearest" placeholder="e.g., RNA polymerase synthesizes 5' to 3'..."
                     value="${escapeHtml(ui.refDraft.clearestIdea)}"
                     style="width:100%; box-sizing:border-box; padding:10px 12px; border-radius:8px; border:1.5px solid #CBD5E1; font-size:13px;"/>
            </div>

            <div style="margin-bottom:14px;">
              <label style="font-size:13px; font-weight:700; color:#334155; display:block; margin-bottom:4px;">
                ${refQ2Label}
              </label>
              <input type="text" id="rnat-ref-target" placeholder="e.g., Reverse transcription vs transcription..."
                     value="${escapeHtml(ui.refDraft.reviewTarget)}"
                     style="width:100%; box-sizing:border-box; padding:10px 12px; border-radius:8px; border:1.5px solid #CBD5E1; font-size:13px;"/>
            </div>

            <div>
              <label style="font-size:13px; font-weight:700; color:#334155; display:block; margin-bottom:6px;">
                ${refQ3Label}
              </label>
              <div style="display:flex; gap:12px;">
                <label style="cursor:pointer; font-size:13px; color:#0F172A;"><input type="radio" name="confidence" value="high" ${ui.refDraft.confidence === 'high' ? 'checked' : ''}/> ${radioHighLabel}</label>
                <label style="cursor:pointer; font-size:13px; color:#0F172A;"><input type="radio" name="confidence" value="medium" ${ui.refDraft.confidence === 'medium' ? 'checked' : ''}/> ${radioMedLabel}</label>
                <label style="cursor:pointer; font-size:13px; color:#0F172A;"><input type="radio" name="confidence" value="low" ${ui.refDraft.confidence === 'low' ? 'checked' : ''}/> ${radioLowLabel}</label>
              </div>
            </div>
          </div>

          <div style="text-align:right;">
            <button class="btn btn-primary rnat-fc-submit" ${!isAllAns ? 'disabled' : ''} style="font-size:14px; font-weight:800; padding:12px 26px; background:#10B981; border-color:#10B981;">
              Submit Final Check & Complete Journey →
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // 13. ROUTE: #/my-progress/rna-transcription (Post-Journey Report)
  // --------------------------------------------------------------------------
  function renderMyProgress() {
    var s = loadTopicState();
    var stages = getStages();
    var mode = getMode();
    var terms = getTerms();
    var completedStages = getCanonicalCompletedStages(s);
    var isBridge = isBridgeMode(mode);

    var stageListHtml = stages.map(function(stg, idx) {
      var isDone = completedStages.indexOf(stg.id) !== -1;
      return `
        <div style="display:flex; justify-content:space-between; align-items:center; padding:10px 14px; background:${isDone ? '#ECFDF5' : '#F8FAFC'}; border-radius:10px; border:1px solid ${isDone ? '#A7F3D0' : '#E2E8F0'}; margin-bottom:8px;">
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-weight:900; color:${isDone ? '#10B981' : '#94A3B8'}; font-size:13px;">${idx + 1}.</span>
            <div>
              <div style="font-size:13.5px; font-weight:800; color:#0F172A;">${stg.title}</div>
              <div style="font-size:11.5px; color:#0284C7; font-style:italic;">${stg.titleVi}</div>
            </div>
          </div>
          <div style="text-align:right;">
            <span style="font-size:12px; font-weight:800; color:${isDone ? '#059669' : '#64748B'};">
              ${isDone ? '✓ Completed' : 'Pending'}
            </span>
            ${isBridge ? `<div style="font-size:11px; color:${isDone ? '#047857' : '#94A3B8'}; font-style:italic;">${isDone ? '✓ Hoàn thành' : 'Chưa hoàn thành'}</div>` : ''}
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="topic-accent-rna-transcription ${getModeClass(mode)}">
        <div class="page-container" style="max-width:960px; margin:0 auto; padding:24px 16px;">
          <div style="margin-bottom:24px;">
            <span class="badge" style="background:#E0F2FE; color:#0369A1; font-weight:800; font-size:11px; padding:4px 10px; border-radius:6px;">
              POST-JOURNEY REPORT
            </span>
            <h1 style="font-size:28px; font-weight:900; color:#0F172A; margin:6px 0 2px 0;">
              My Progress · RNA & Transcription
            </h1>
            ${isBridge ? '<div style="font-size:15px; font-weight:700; color:#0284C7; margin-bottom:4px; font-style:italic;">Tiến trình học · RNA & Phiên mã</div>' : ''}
            <div style="font-size:14px; color:#64748B;">
              Comprehensive mastery report & performance breakdown
            </div>
            ${isBridge ? '<div style="font-size:12.5px; color:#64748B; font-style:italic; margin-top:2px;">Báo cáo mức độ thành thạo và phân tích kết quả học tập chi tiết</div>' : ''}
          </div>

          <!-- Overall Metrics Banner -->
          <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #BAE6FD; padding:24px; margin-bottom:24px;">
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(180px, 1fr)); gap:16px; text-align:center;">
              <div style="padding:14px; background:#F0F9FF; border-radius:12px;">
                <div style="font-size:11px; font-weight:800; color:#0369A1;">JOURNEY PROGRESS</div>
                ${isBridge ? '<div style="font-size:10px; color:#0284C7; font-style:italic;">TIẾN ĐỘ HÀNH TRÌNH</div>' : ''}
                <div style="font-size:26px; font-weight:900; color:#0284C7; margin-top:2px;">${s.progress}%</div>
                <div style="font-size:11px; color:#64748B;">${completedStages.length}/8 Stages</div>
                ${isBridge ? `<div style="font-size:10px; color:#64748B; font-style:italic;">${completedStages.length}/8 Bước</div>` : ''}
              </div>
              <div style="padding:14px; background:#F0FDFA; border-radius:12px;">
                <div style="font-size:11px; font-weight:800; color:#0F766E;">BIOLEXICON</div>
                ${isBridge ? '<div style="font-size:10px; color:#0D9488; font-style:italic;">TỪ VỰNG CỐT LÕI</div>' : ''}
                <div style="font-size:26px; font-weight:900; color:#0D9488; margin-top:2px;">${s.exploredTerms.length}/${terms.length}</div>
                <div style="font-size:11px; color:#64748B;">Terms Explored</div>
                ${isBridge ? '<div style="font-size:10px; color:#64748B; font-style:italic;">Thuật ngữ đã khám phá</div>' : ''}
              </div>
              <div style="padding:14px; background:#FEF3C7; border-radius:12px;">
                <div style="font-size:11px; font-weight:800; color:#B45309;">CORE PRACTICE</div>
                ${isBridge ? '<div style="font-size:10px; color:#D97706; font-style:italic;">LUYỆN TẬP CỐT LÕI</div>' : ''}
                <div style="font-size:26px; font-weight:900; color:#D97706; margin-top:2px;">${getCorePracticeCount(s)}/3</div>
                <div style="font-size:11px; color:#64748B;">Activities Mastered</div>
                ${isBridge ? '<div style="font-size:10px; color:#64748B; font-style:italic;">Hoạt động hoàn thành</div>' : ''}
              </div>
              <div style="padding:14px; background:#ECFDF5; border-radius:12px;">
                <div style="font-size:11px; font-weight:800; color:#065F46;">FINAL CHECK</div>
                ${isBridge ? '<div style="font-size:10px; color:#10B981; font-style:italic;">ĐÁNH GIÁ CUỐI CHẶNG</div>' : ''}
                <div style="font-size:26px; font-weight:900; color:#10B981; margin-top:2px;">
                  ${s.checkReflect.finalCheck.submitted ? (s.checkReflect.finalCheck.score + '/5') : 'N/A'}
                </div>
                <div style="font-size:11px; color:#64748B;">Score</div>
                ${isBridge ? '<div style="font-size:10px; color:#64748B; font-style:italic;">Điểm số</div>' : ''}
              </div>
            </div>
          </div>

          <!-- Stages Breakdown -->
          <div class="card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #CBD5E1; padding:24px; margin-bottom:24px;">
            <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
              <h3 style="font-size:16px; font-weight:900; color:#0F172A; margin:0;">
                8-Stage Journey Checklist
              </h3>
              ${isBridge ? '<span style="font-size:12.5px; color:#0284C7; font-style:italic;">Danh mục 8 bước hành trình</span>' : ''}
            </div>
            ${stageListHtml}
          </div>

          <!-- Navigation actions -->
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
            <a href="#/rna-transcription/journey?review=1" class="btn btn-secondary" style="font-size:13.5px; font-weight:800; text-decoration:none;">
              ↺ Review All Stages (Review Mode)
            </a>
            <a href="#/learn/12" class="btn btn-primary" style="font-size:13.5px; font-weight:800; text-decoration:none; background:#0284C7; border-color:#0284C7;">
              Grade 12 Curriculum Catalog →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // VIEW RERENDER CONTROLLER & SAFE ROUTE RELOADER
  // --------------------------------------------------------------------------
  function rerenderCurrentView(viewKey) {
    var container = document.getElementById('main-content');
    if (!container) return;
    var map = {
      landing: renderLanding,
      dashboard: renderDashboard,
      journey: renderJourney,
      discover: renderDiscover,
      biolexicon: renderBiolexicon,
      dnaVsRna: renderDnaVsRna,
      transcriptionMechanisms: renderTranscriptionMechanisms,
      visualLab: renderVisualLab,
      practice: renderPracticeHub,
      practiceResult: renderPracticeResult,
      explain: renderExplain,
      checkReflect: renderCheckReflect,
      myProgress: renderMyProgress
    };
    var fn = map[viewKey];
    if (typeof fn === 'function') {
      var scrollX = (typeof window !== 'undefined') ? window.scrollX : 0;
      var scrollY = (typeof window !== 'undefined') ? window.scrollY : 0;
      container.innerHTML = fn();
      attachViewEvents(viewKey);
      if (typeof window !== 'undefined') {
        window.scrollTo(scrollX, scrollY);
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(function() {
            window.scrollTo(scrollX, scrollY);
          });
        }
      }
    } else if (window.BioBridgeRouter && typeof window.BioBridgeRouter.renderCurrentRoute === 'function') {
      window.BioBridgeRouter.renderCurrentRoute({ preserveScroll: true });
    }
  }

  // --------------------------------------------------------------------------
  // EVENT ATTACHMENT PER VIEW
  // --------------------------------------------------------------------------
  function attachViewEvents(viewId) {
    if (typeof document === 'undefined') return;

    var mode = getMode();

    if (viewId === 'discover') {
      document.querySelectorAll('.rnat-discover-opt').forEach(function(el) {
        el.addEventListener('click', function() {
          var pkg = getPkg();
          var questions = (pkg && pkg.discover && pkg.discover.diagnosticQuestions) || [];
          var qIdx = Math.min(Math.max(0, ui.discoverQIdx), questions.length - 1);
          var q = questions[qIdx];
          if (!q) return;
          var optId = el.getAttribute('data-opt-id');
          var s = loadTopicState();
          if (!s.discoverAnswers) s.discoverAnswers = {};
          s.discoverAnswers[q.id] = optId;
          ui.discoverAnswers[q.id] = optId;
          saveTopicState(s);
          rerenderCurrentView('discover');
        });
      });

      document.querySelectorAll('.rnat-disc-nav').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var dir = btn.getAttribute('data-nav');
          var pkg = getPkg();
          var questions = (pkg && pkg.discover && pkg.discover.diagnosticQuestions) || [];
          if (dir === 'prev' && ui.discoverQIdx > 0) ui.discoverQIdx--;
          if (dir === 'next' && ui.discoverQIdx < questions.length - 1) ui.discoverQIdx++;
          rerenderCurrentView('discover');
        });
      });

      document.querySelectorAll('.rnat-disc-step').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var step = Number(btn.getAttribute('data-step'));
          if (!isNaN(step)) {
            ui.discoverQIdx = step;
            rerenderCurrentView('discover');
          }
        });
      });

      document.querySelectorAll('.rnat-disc-complete, #btn-discover-continue-main').forEach(function(btn) {
        btn.addEventListener('click', function() {
          completeStageSafe('discover', function(s) {
            s.discoverCompleted = true;
          });
          var review = isReviewMode();
          var isBioComp = !!(s && s.completedStages && s.completedStages.indexOf('biolexicon') !== -1) || !!(s && s.journeyCompleted);
          if (window.location) {
            window.location.hash = (review && isBioComp) ? '#/rna-transcription/biolexicon?review=1' : '#/rna-transcription/biolexicon';
          }
        });
      });
    }

    if (viewId === 'biolexicon') {
      window.BioBridgeComponents.attachBioLexiconEvents(document.getElementById('main-content'), 'rna-transcription', function() {
        rerenderCurrentView('biolexicon');
      });
    }

    if (viewId === 'dnaVsRna') {
      document.querySelectorAll('.rnat-s3-tab').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.stage3Tab = btn.getAttribute('data-tab');
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-s3-complete').forEach(function(btn) {
        btn.addEventListener('click', function() {
          completeStageSafe('dnaVsRna', function(s) {
            s.dnaVsRnaCompleted = true;
          });
          var review = isReviewMode();
          var s = loadTopicState();
          var isStage4Comp = !!(s && s.completedStages && s.completedStages.indexOf('transcriptionMechanisms') !== -1) || !!(s && s.journeyCompleted);
          if (window.location) {
            window.location.hash = (review && isStage4Comp)
              ? '#/rna-transcription/transcription-reverse-transcription?review=1'
              : '#/rna-transcription/transcription-reverse-transcription';
          }
        });
      });
    }

    if (viewId === 'transcriptionMechanisms') {
      document.querySelectorAll('.rnat-s4-tab').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.stage4Tab = btn.getAttribute('data-tab');
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-phase-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.stage4Phase = btn.getAttribute('data-phase');
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-s4-complete').forEach(function(btn) {
        btn.addEventListener('click', function() {
          completeStageSafe('transcriptionMechanisms', function(s) {
            s.transcriptionCompleted = true;
          });
          if (window.location) window.location.hash = '#/rna-transcription/visual-lab';
        });
      });
    }

    if (viewId === 'visualLab') {
      if (typeof window.BioBridgeRnaTranscriptionLab !== 'undefined') {
        var onRnaLabRerender = function() {
          var s = loadTopicState();
          var labState = window.BioBridgeRnaTranscriptionLab.getLabState();
          if (labState.currentMission === 6 && labState.m6CdnaBuilt) {
            completeStageSafe('visualLab', function(st) {
              st.visualLabCompleted = true;
            });
          }
          var host = document.querySelector('.v2-lab-container') || document.querySelector('.visual-lab-container');
          if (host && host.parentElement && typeof window.BioBridgeRnaTranscriptionLab.render === 'function') {
            var scrollX = (typeof window !== 'undefined') ? window.scrollX : 0;
            var scrollY = (typeof window !== 'undefined') ? window.scrollY : 0;
            host.outerHTML = window.BioBridgeRnaTranscriptionLab.render(mode);
            window.BioBridgeRnaTranscriptionLab.attachEvents(mode, onRnaLabRerender);
            if (typeof window !== 'undefined') {
              window.scrollTo(scrollX, scrollY);
              if (typeof requestAnimationFrame === 'function') {
                requestAnimationFrame(function() {
                  window.scrollTo(scrollX, scrollY);
                });
              }
            }
          } else {
            var router = window.BioBridgeRouter;
            if (router && typeof router.renderCurrentRoute === 'function') {
              router.renderCurrentRoute({ preserveScroll: true });
            }
          }
        };
        window.BioBridgeRnaTranscriptionLab.attachEvents(mode, onRnaLabRerender);
      }
    }

    if (viewId === 'practice') {
      document.querySelectorAll('.rnat-open-practice, .practice-card, [data-open-practice]').forEach(function(btn) {
        btn.addEventListener('click', function(e) {
          var target = btn;
          var actId = target.getAttribute('data-act-id') || target.getAttribute('data-activity') || target.getAttribute('data-open-practice');
          if (actId) {
            ui.activePracticeId = actId;
            if (window.BioBridgeComponents && typeof window.BioBridgeComponents.setActivePracticeActivity === 'function') {
              window.BioBridgeComponents.setActivePracticeActivity('rna-transcription', actId);
            }
            var router = window.BioBridgeRouter;
            if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
          }
        });
      });

      document.querySelectorAll('.rnat-back-hub, .btn-back-hub, .btn-back-hub-inline, #btn-practice-back-hub').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.activePracticeId = null;
          if (window.BioBridgeComponents && typeof window.BioBridgeComponents.setActivePracticeActivity === 'function') {
            window.BioBridgeComponents.setActivePracticeActivity('rna-transcription', null);
          }
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      // Classify Game (DNA or RNA?)
      document.querySelectorAll('.rnat-classify-pick').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var pkg = getPkg();
          var items = (pkg && pkg.practice && pkg.practice.dnaOrRna && pkg.practice.dnaOrRna.items) || [];
          var cur = items[ui.classifyIdx];
          if (!cur) return;
          var cat = btn.getAttribute('data-cat');
          ui.classifyAnswers[cur.id] = cat;

          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-classify-nav').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var dir = btn.getAttribute('data-dir');
          var pkg = getPkg();
          var items = (pkg && pkg.practice && pkg.practice.dnaOrRna && pkg.practice.dnaOrRna.items) || [];
          if (dir === 'prev' && ui.classifyIdx > 0) ui.classifyIdx--;
          if (dir === 'next' && ui.classifyIdx < items.length - 1) ui.classifyIdx++;

          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-classify-finish').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var s = loadTopicState();
          s.practice.dnaOrRnaCompleted = true;
          if (getCorePracticeCount(s) >= 3) {
            completeStageSafe('practiceGames', function(st) { st.practiceCompleted = true; });
          } else {
            saveTopicState(s);
          }
          ui.activePracticeId = null;
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      // Which RNA Game
      document.querySelectorAll('.rnat-which-pick').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var pkg = getPkg();
          var items = (pkg && pkg.practice && pkg.practice.whichRna && pkg.practice.whichRna.items) || [];
          var cur = items[ui.whichRnaIdx];
          if (!cur) return;
          var rna = btn.getAttribute('data-rna');
          ui.whichRnaAnswers[cur.id] = rna;

          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-which-nav').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var dir = btn.getAttribute('data-dir');
          var pkg = getPkg();
          var items = (pkg && pkg.practice && pkg.practice.whichRna && pkg.practice.whichRna.items) || [];
          if (dir === 'prev' && ui.whichRnaIdx > 0) ui.whichRnaIdx--;
          if (dir === 'next' && ui.whichRnaIdx < items.length - 1) ui.whichRnaIdx++;

          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-which-finish').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var s = loadTopicState();
          s.practice.whichRnaCompleted = true;
          if (getCorePracticeCount(s) >= 3) {
            completeStageSafe('practiceGames', function(st) { st.practiceCompleted = true; });
          } else {
            saveTopicState(s);
          }
          ui.activePracticeId = null;
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      // Transcribe Sequence Game
      document.querySelectorAll('.rnat-seq-btn').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var pkg = getPkg();
          var rounds = (pkg && pkg.practice && pkg.practice.transcribeSequence && pkg.practice.transcribeSequence.rounds) || [];
          var cur = rounds[ui.seqRoundIdx];
          if (!cur) return;

          var exp = (cur.expectedRna || '').split('');
          var nextIdx = ui.seqBuilt.length;
          var b = btn.getAttribute('data-base');

          if (nextIdx < exp.length) {
            if (b === exp[nextIdx]) {
              ui.seqBuilt.push(b);
              ui.seqFeedback = null;
            } else {
              var tmplBase = (cur.dnaTemplate || '').split('')[nextIdx];
              ui.seqFeedback = `Incorrect base '${b}'. Template '${tmplBase}' pairs with '${exp[nextIdx]}' in RNA.`;
            }
          }

          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-seq-undo').forEach(function(btn) {
        btn.addEventListener('click', function() {
          if (ui.seqBuilt.length > 0) {
            ui.seqBuilt.pop();
            ui.seqFeedback = null;
            var router = window.BioBridgeRouter;
            if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
          }
        });
      });

      document.querySelectorAll('.rnat-seq-nav').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var dir = btn.getAttribute('data-dir');
          var pkg = getPkg();
          var rounds = (pkg && pkg.practice && pkg.practice.transcribeSequence && pkg.practice.transcribeSequence.rounds) || [];
          if (dir === 'prev' && ui.seqRoundIdx > 0) {
            ui.seqRoundIdx--;
            ui.seqBuilt = [];
            ui.seqFeedback = null;
          }
          if (dir === 'next' && ui.seqRoundIdx < rounds.length - 1) {
            ui.seqRoundIdx++;
            ui.seqBuilt = [];
            ui.seqFeedback = null;
          }
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-seq-finish').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var s = loadTopicState();
          s.practice.transcribeCompleted = true;
          if (getCorePracticeCount(s) >= 3) {
            completeStageSafe('practiceGames', function(st) { st.practiceCompleted = true; });
          } else {
            saveTopicState(s);
          }
          ui.activePracticeId = null;
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      // Direction Detective
      document.querySelectorAll('.rnat-det-opt').forEach(function(el) {
        el.addEventListener('click', function() {
          var pkg = getPkg();
          var q = (pkg && pkg.practice && pkg.practice.directionDetective && pkg.practice.directionDetective.questions && pkg.practice.directionDetective.questions[0]);
          if (!q) return;
          ui.detectiveAnswers[q.id] = el.getAttribute('data-opt-id');
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-det-finish').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var s = loadTopicState();
          s.practice.directionDetectiveCompleted = true;
          saveTopicState(s);
          ui.activePracticeId = null;
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      // Spot the Error
      document.querySelectorAll('.rnat-spot-opt').forEach(function(el) {
        el.addEventListener('click', function() {
          var pkg = getPkg();
          var q = (pkg && pkg.practice && pkg.practice.spotError && pkg.practice.spotError.questions && pkg.practice.spotError.questions[0]);
          if (!q) return;
          ui.spotAnswers[q.id] = el.getAttribute('data-opt-id');
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-spot-finish').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var s = loadTopicState();
          s.practice.spotErrorCompleted = true;
          saveTopicState(s);
          ui.activePracticeId = null;
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });
    }

    if (viewId === 'explain') {
      var txtInput = document.getElementById('rnat-explain-input');
      if (txtInput) {
        txtInput.addEventListener('input', function() {
          ui.explainDraft = txtInput.value;
        });
      }

      document.querySelectorAll('.rnat-explain-eval').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var text = (document.getElementById('rnat-explain-input') || {}).value || ui.explainDraft;
          var res = evaluateExplainConfigDriven(text);
          ui.explainScore = res.score;
          ui.explainChecks = res.checks;

          var s = loadTopicState();
          s.explain.writtenResponse = text;
          s.explain.score = res.score;
          s.explain.scienceChecks = res.checks;
          saveTopicState(s);

          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      document.querySelectorAll('.rnat-explain-complete').forEach(function(btn) {
        btn.addEventListener('click', function() {
          completeStageSafe('explain', function(s) {
            s.explain.completed = true;
          });
          if (window.location) window.location.hash = '#/rna-transcription/check-reflect';
        });
      });
    }

    if (viewId === 'checkReflect') {
      document.querySelectorAll('.rnat-fc-opt').forEach(function(el) {
        el.addEventListener('click', function() {
          var qid = el.getAttribute('data-qid');
          var optid = el.getAttribute('data-optid');
          ui.fcDraft[qid] = optid;
          var router = window.BioBridgeRouter;
          if (router && typeof router.renderCurrentRoute === 'function') router.renderCurrentRoute();
        });
      });

      var clearestInput = document.getElementById('rnat-ref-clearest');
      if (clearestInput) {
        clearestInput.addEventListener('input', function() {
          ui.refDraft.clearestIdea = clearestInput.value;
        });
      }

      var targetInput = document.getElementById('rnat-ref-target');
      if (targetInput) {
        targetInput.addEventListener('input', function() {
          ui.refDraft.reviewTarget = targetInput.value;
        });
      }

      document.querySelectorAll('input[name="confidence"]').forEach(function(radio) {
        radio.addEventListener('change', function() {
          ui.refDraft.confidence = radio.value;
        });
      });

      document.querySelectorAll('.rnat-fc-submit').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var pkg = getPkg();
          var questions = (pkg && pkg.checkReflect && pkg.checkReflect.finalCheck && pkg.checkReflect.finalCheck.questions) || [];

          var score = 0;
          questions.forEach(function(q) {
            if (ui.fcDraft[q.id] === q.correctId) score++;
          });

          completeStageSafe('checkReflect', function(s) {
            s.checkReflect.finalCheck.submitted = true;
            s.checkReflect.finalCheck.score = score;
            s.checkReflect.finalCheck.answers = ui.fcDraft;
            s.checkReflect.reflection = {
              clearestIdea: ui.refDraft.clearestIdea,
              reviewTarget: ui.refDraft.reviewTarget,
              confidence: ui.refDraft.confidence,
              submitted: true
            };
            s.checkReflect.completed = true;
            s.journeyCompleted = true;
          });

          if (window.location) window.location.hash = '#/my-progress/rna-transcription';
        });
      });
    }
  }

  // --------------------------------------------------------------------------
  // REGISTER ALL 13 CANONICAL ROUTES IN ROUTER
  // --------------------------------------------------------------------------
  function registerAllRoutes() {
    try {
      var router = typeof window !== 'undefined' ? window.BioBridgeRouter : null;
      if (!router || typeof router.registerRoute !== 'function') return;

      var defs = [
        ['#/rna-transcription', 'rnat-landing', 'RNA & Transcription', 'landing', renderLanding],
        ['#/rna-transcription/dashboard', 'rnat-dashboard', 'Dashboard · RNA & Transcription', 'dashboard', renderDashboard],
        ['#/rna-transcription/journey', 'rnat-journey', 'Learning Journey · RNA & Transcription', 'journey', renderJourney],
        ['#/rna-transcription/discover', 'rnat-discover', 'Stage 1: Discover · RNA & Transcription', 'discover', renderDiscover],
        ['#/rna-transcription/biolexicon', 'rnat-biolexicon', 'Stage 2: BioLexicon · RNA & Transcription', 'biolexicon', renderBiolexicon],
        ['#/rna-transcription/dna-vs-rna', 'rnat-dna-vs-rna', 'Stage 3: DNA vs RNA & Three Types of RNA', 'dnaVsRna', renderDnaVsRna],
        ['#/rna-transcription/transcription-reverse-transcription', 'rnat-transcription', 'Stage 4: Transcription & Reverse Transcription', 'transcriptionMechanisms', renderTranscriptionMechanisms],
        ['#/rna-transcription/visual-lab', 'rnat-visual-lab', 'Stage 5: Visual Lab · Build an RNA Transcript', 'visualLab', renderVisualLab],
        ['#/rna-transcription/practice', 'rnat-practice', 'Stage 6: Practice & Games · RNA & Transcription', 'practice', renderPracticeHub],
        ['#/rna-transcription/practice-result', 'rnat-practice-result', 'Practice Results · RNA & Transcription', 'practiceResult', renderPracticeResult],
        ['#/rna-transcription/explain', 'rnat-explain', 'Stage 7: Explain · RNA & Transcription', 'explain', renderExplain],
        ['#/rna-transcription/check-reflect', 'rnat-check-reflect', 'Stage 8: Check & Reflect · RNA & Transcription', 'checkReflect', renderCheckReflect],
        ['#/my-progress/rna-transcription', 'rnat-my-progress', 'My Progress · RNA & Transcription', 'myProgress', renderMyProgress]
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
      console.error('[RnaTranscription] Failed to register routes:', err);
    }
  }

  registerAllRoutes();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', registerAllRoutes);
    window.BioBridgeRnaTranscriptionViews = {
      _ui: ui,
      registerRoutes: registerAllRoutes,
      loadState: loadTopicState,
      attachEvents: attachViewEvents,
      attachViewEvents: attachViewEvents,
      evaluateExplain: evaluateExplainConfigDriven,
      renderLanding: renderLanding,
      renderDashboard: renderDashboard,
      renderJourney: renderJourney,
      renderDiscover: renderDiscover,
      renderBiolexicon: renderBiolexicon,
      renderDnaVsRna: renderDnaVsRna,
      renderTranscriptionMechanisms: renderTranscriptionMechanisms,
      renderVisualLab: renderVisualLab,
      renderPracticeHub: renderPracticeHub,
      renderPracticeResult: renderPracticeResult,
      renderExplain: renderExplain,
      renderCheckReflect: renderCheckReflect,
      renderMyProgress: renderMyProgress
    };
  }
})();
