// ==========================================================================
// BIOBRIDGE — STEP 27E28
// TOPIC 1: GENE STRUCTURE & GENOME — 100% DNA REFERENCE UI PARITY VIEWS
// Reuses exact DNA Replication DOM shells, CSS classes, BioBridgeComponents
// (Journey, Compact Journey, Review Banner, Icons) & CSS accent variables.
// Isolated Storage Key: biobridge-gene-structure-genome-state
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-structure-genome';
  var STORAGE_KEY = 'biobridge-gene-structure-genome-state';
  var TOTAL_MINUTES = 34;

  var ui = {
    discoverQIdx: 0,
    discoverZoomScale: 'gene',
    bioSearch: '',
    selectedTermId: 'gene',
    stage3Region: 'regulatory',
    stage3QuickAns: null,
    stage3TooltipTerm: null,
    stage4ShowLabels: true,
    stage4SelectedPart: 'exon',
    stage4Classify: {},
    activePracticeId: null,
    matchLeftSelected: null,
    matchPairs: {},
    matchLocked: {},
    matchFeedback: null,
    matchShakeRight: null,
    matchShuffledRight: null,
    matchChecked: false,
    classifyAnswers: {},
    classifyDone: {},
    classifyChoice: {},
    classifyFeedback: null,
    classifyShake: null,
    classifyChecked: false,
    seqRoundIdx: 0,
    seqPicked: [],
    seqCurrentOrder: null,
    seqCurrentRoundId: null,
    seqRoundDone: {},
    seqFeedback: null,
    spotAnswers: {},
    spotChecked: false,
    challengeStep: 1,
    challengeStep1Placed: {},
    challengeStep2Placed: {},
    challengeShowHint: false,
    challengeAnswers: {},
    challengeSelectedLabel: null,
    challengePlaced: {},
    challengeFeedback: null,
    challengeShakeSlot: null,
    challengeChecked: false,
    mistakeAnswers: {},
    explainMode: 'write',
    explainEditing: false,
    explainSpeakingLearner: false,
    explainSpeakingModel: false,
    explainNotice: '',
    voiceRecording: false,
    voiceNotice: '',
    voiceAudioUrl: null,
    mediaRecorder: null,
    audioChunks: [],
    fcDraft: {},
    refDraft: { clearestIdea: '', reviewTarget: '', confidence: '' },
    retryingFinalCheck: false,
    showFcError: false,
    showRefError: false
  };

  function getPkg() {
    if (typeof window !== 'undefined' && window.BioBridgeTopicRegistry) {
      var p = window.BioBridgeTopicRegistry.get(TOPIC_ID);
      if (p) return p;
    }
    return (typeof window !== 'undefined' && window.BIOBRIDGE_TOPIC_GENE_STRUCTURE_GENOME) || null;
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
    return (typeof window !== 'undefined' && window.BioBridgeComponents && window.BioBridgeComponents.ICONS) || (typeof window !== 'undefined' && window.BioBridgeVisualStandard && window.BioBridgeVisualStandard.ICONS) || {};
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

  // --------------------------------------------------------------------------
  // ISOLATED TOPIC STATE STORE (biobridge-gene-structure-genome-state)
  // --------------------------------------------------------------------------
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
      selectedBiolexiconTerm: 'gene',
      geneStructureViewed: ['regulatory'],
      geneStructureCompleted: false,
      prokEukCompleted: false,
      visualLabCompleted: false,
      practice: {
        genePartMatchCompleted: false,
        prokOrEukCompleted: false,
        genomeOrganizationCompleted: false,
        spotErrorAttempted: false,
        spotErrorCorrect: false,
        structureChallengeAttempted: false,
        structureChallengeCorrect: false,
        mistakeReviewCompleted: false,
        mistakes: [],
        mistakeHistory: []
      },
      practiceCompleted: false,
      explain: {
        mode: 'write',
        writtenResponse: '',
        spokenTranscript: '',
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
          masteredConcepts: 0,
          reviewConcepts: 0,
          results: [],
          incorrectConcepts: []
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
      merged.topicId = TOPIC_ID;
      merged.practice = Object.assign({}, def.practice, parsed.practice || {});
      merged.explain = Object.assign({}, def.explain, parsed.explain || {});
      merged.checkReflect = Object.assign({}, def.checkReflect, parsed.checkReflect || {});
      merged.checkReflect.finalCheck = Object.assign({}, def.checkReflect.finalCheck, (parsed.checkReflect && parsed.checkReflect.finalCheck) || {});
      merged.checkReflect.reflection = Object.assign({}, def.checkReflect.reflection, (parsed.checkReflect && parsed.checkReflect.reflection) || {});
      if (!Array.isArray(merged.completedStages)) merged.completedStages = [];
      if (!Array.isArray(merged.exploredTerms)) merged.exploredTerms = [];
      if (!Array.isArray(merged.practice.mistakes)) merged.practice.mistakes = [];
      merged.completedStages = getCanonicalCompletedStages(merged);
      syncProgressMetrics(merged);
      return merged;
    } catch (e) {
      return def;
    }
  }

  function getCanonicalCompletedStages(s) {
    var stages = getStages();
    var validIds = stages.map(function(stg) { return stg.id; });
    var raw = Array.isArray(s && s.completedStages) ? s.completedStages : [];
    var normalized = [];
    raw.forEach(function(id) {
      var mappedId = id;
      if (id === 'practice') mappedId = 'practiceGames';
      if (validIds.indexOf(mappedId) !== -1 && normalized.indexOf(mappedId) === -1) {
        normalized.push(mappedId);
      }
    });
    return normalized;
  }

  function syncProgressMetrics(s) {
    var stages = getStages();
    s.completedStages = getCanonicalCompletedStages(s);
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
      s.timeCompleted = st.cumulativeMinutes || st.cumulativeTime || 0;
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
    if (!s.currentStage || (resume && s.completedStages.indexOf(s.currentStage) !== -1)) s.currentStage = resume || 'checkReflect';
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
      console.warn('[GeneStructureGenome] Could not persist state:', e);
    }
  }

  function completeStageSafe(stageId, mutator) {
    var s = loadTopicState();
    var mappedId = stageId === 'practice' ? 'practiceGames' : stageId;
    if (isReviewMode() && s.completedStages.indexOf(mappedId) !== -1) {
      return s;
    }
    if (typeof mutator === 'function') mutator(s);
    if (s.completedStages.indexOf(mappedId) === -1) {
      s.completedStages.push(mappedId);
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
    return Number(!!p.genePartMatchCompleted) + Number(!!p.prokOrEukCompleted) + Number(!!p.genomeOrganizationCompleted);
  }

  function getStageById(stageId) {
    var stages = getStages();
    return stages.find(function(s) { return s.id === stageId; }) || stages[0];
  }

  function getResumeCta(s) {
    if (s.journeyCompleted || s.progress >= 100) {
      return { label: 'REVIEW LEARNING JOURNEY', route: '#/gene-structure-genome/journey?review=1' };
    }
    if (s.completedStages.length === 0 && s.progress === 0) {
      return { label: 'START GENE MISSION →', route: '#/gene-structure-genome/discover' };
    }
    var st = getStageById(s.resumeStage || 'discover');
    return {
      label: 'CONTINUE: ' + (st ? st.title.toUpperCase() : 'DISCOVER') + ' →',
      route: st ? st.route : '#/gene-structure-genome/discover'
    };
  }

  // --------------------------------------------------------------------------
  // SHARED BIOBRIDGE COMPONENT BRIDGES (NO DUPLICATE JOURNEY / BANNER)
  // --------------------------------------------------------------------------
  function getPracticeBarState(s, isReview) {
    var barState = Object.assign({}, s);
    barState.topicId = 'gene-structure-genome';
    barState.currentStage = 'practiceGames';
    var completed = Array.isArray(barState.completedStages) ? barState.completedStages.slice() : [];
    ['discover', 'biolexicon', 'geneStructure', 'prokaryoticEukaryotic', 'visualLab'].forEach(function(stgId) {
      if (completed.indexOf(stgId) === -1) completed.push(stgId);
    });

    if (isReview && s && s.practiceCompleted) {
      if (completed.indexOf('practiceGames') === -1) completed.push('practiceGames');
      barState.resumeStage = 'explain';
    } else {
      completed = completed.filter(function(stgId) {
        return stgId !== 'practiceGames' && stgId !== 'explain' && stgId !== 'checkReflect';
      });
      barState.resumeStage = 'practiceGames';
      barState.journeyCompleted = false;
    }
    barState.completedStages = completed;
    return barState;
  }

  function renderSharedCompactJourneyBar(s, stageId) {
    if (typeof window !== 'undefined' && window.BioBridgeComponents && typeof window.BioBridgeComponents.renderJourneyCompactBar === 'function') {
      var isReview = isReviewMode();
      var barState = Object.assign({}, s);
      barState.topicId = TOPIC_ID;
      if (stageId === 'practiceGames') {
        return window.BioBridgeComponents.renderJourneyCompactBar(getPracticeBarState(barState, isReview), 'practiceGames');
      }
      return window.BioBridgeComponents.renderJourneyCompactBar(barState, stageId);
    }
    return '';
  }

  function renderSharedReviewBanner(stageId, s) {
    if (typeof window !== 'undefined' && window.BioBridgeComponents && typeof window.BioBridgeComponents.renderReviewBanner === 'function') {
      var isReview = isReviewMode();
      if (!isReview) return '';
      if (!s || !s.practiceCompleted) return '';
      return window.BioBridgeComponents.renderReviewBanner(stageId, s);
    }
    return '';
  }

  function renderTopMetaRow(breadcrumbRight, s) {
    return `
      <div class="discover-top-meta-row">
        <div class="discover-breadcrumb">
          Biology 12 · Molecular Genetics &gt; ${escapeHtml(breadcrumbRight)}
        </div>
        <div class="discover-progress-summary">
          Progress: ${s.progress}% | ${s.timeCompleted} min completed | ${s.timeRemaining} min remaining
        </div>
      </div>
    `;
  }

  // Speech helpers
  function speakText(text, rate, onEnd) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      var cleaned = String(text || '').replace(/\bDNA\b/g, 'D N A').replace(/\bRNA\b/g, 'R N A');
      var u = new SpeechSynthesisUtterance(cleaned);
      u.lang = 'en-US';
      u.rate = typeof rate === 'number' ? rate : 0.85;
      if (typeof onEnd === 'function') { u.onend = onEnd; u.onerror = onEnd; }
      window.speechSynthesis.speak(u);
    } catch (e) {}
  }

  function speakSlowParts(termObj) {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !termObj) return;
    try {
      window.speechSynthesis.cancel();
      var parts = Array.isArray(termObj.slowParts) && termObj.slowParts.length ? termObj.slowParts : [termObj.term];
      var idx = 0;
      function next() {
        if (idx >= parts.length) return;
        var u = new SpeechSynthesisUtterance(String(parts[idx]).replace(/\bDNA\b/g, 'D N A'));
        u.lang = 'en-US';
        u.rate = 0.35;
        u.onend = function() { idx++; setTimeout(next, 140); };
        window.speechSynthesis.speak(u);
      }
      next();
    } catch (e) {}
  }

  // --------------------------------------------------------------------------
  // ROUTE 1: TOPIC LANDING (#/gene-structure-genome) — Exact DNA Parity
  // --------------------------------------------------------------------------
  function renderLanding() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isImmersion = mode === 'immersion';
    var ICONS = getIcons();
    var visuals = window.BioBridgeGeneStructureVisuals;
    var resumeCta = getResumeCta(s);
    var termsCount = getTerms().length;

    var modeCaption = mode === 'bridge'
      ? 'BRIDGE mode: Maximum bilingual support for scientific English concepts.'
      : (mode === 'immersion'
          ? 'IMMERSION mode: Near English-only scientific learning environment.'
          : 'SCAFFOLD mode: English-first with selective Vietnamese vocabulary support.');

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        <div class="landing-hero-card card">
          <div class="hero-content">
            <div class="hero-badge">BIOLOGY 12 · MOLECULAR GENETICS</div>
            <h1 class="hero-title">${pkg.metadata.title}</h1>
            ${!isImmersion ? `<div class="hero-subtitle">${pkg.metadata.titleVi}</div>` : ''}
            <p class="hero-desc">${pkg.overview.tagline}</p>
            ${isBridge ? `<div class="hero-desc-vi">${pkg.overview.taglineVi}</div>` : ''}

            <div class="hero-actions">
              <a href="${resumeCta.route}" class="btn btn-primary" id="btn-start-gsg-mission">
                ${resumeCta.label}
              </a>
              <a href="#/gene-structure-genome/journey" class="btn btn-secondary" id="btn-view-gsg-journey">
                VIEW LEARNING JOURNEY
              </a>
            </div>
          </div>

          <div class="hero-illustration">
            ${visuals ? visuals.renderHeroVisual() : ''}
          </div>
        </div>

        <div class="summary-grid">
          <div class="summary-card card">
            <div class="summary-icon-wrap">${ICONS.clock || ''}</div>
            <div class="summary-info">
              <span class="summary-value">${pkg.metadata.estimatedMinutes} min</span>
              <span class="summary-label">Estimated Duration</span>
            </div>
          </div>

          <div class="summary-card card">
            <div class="summary-icon-wrap">${ICONS.book || ''}</div>
            <div class="summary-info">
              <span class="summary-value">${termsCount}</span>
              <span class="summary-label">BioLexicon Terms</span>
            </div>
          </div>

          <div class="summary-card card">
            <div class="summary-icon-wrap">${ICONS.flask || ''}</div>
            <div class="summary-info">
              <span class="summary-value">${pkg.metadata.visualLabMissions}</span>
              <span class="summary-label">Visual Lab Missions</span>
            </div>
          </div>

          <div class="summary-card card">
            <div class="summary-icon-wrap">${ICONS.target || ''}</div>
            <div class="summary-info">
              <span class="summary-value">${pkg.practice.activities.length}</span>
              <span class="summary-label">Practice Challenges</span>
            </div>
          </div>
        </div>

        <div class="goals-grid">
          <div class="goal-card card">
            <div class="goal-icon-wrap">${ICONS.goalBio || ''}</div>
            <div class="goal-info">
              <h3 class="goal-title">Biology Goal</h3>
              <p class="goal-desc">${pkg.goals.biologyGoalEn}</p>
              ${isBridge ? `<div class="goal-desc-vi">${pkg.goals.biologyGoalVi}</div>` : ''}
            </div>
          </div>

          <div class="goal-card card">
            <div class="goal-icon-wrap">${ICONS.goalLang || ''}</div>
            <div class="goal-info">
              <h3 class="goal-title">Language Goal</h3>
              <p class="goal-desc">${pkg.goals.languageGoalEn}</p>
              ${isBridge ? `<div class="goal-desc-vi">${pkg.goals.languageGoalVi}</div>` : ''}
            </div>
          </div>
        </div>

        <div class="mode-strip-card card" style="padding: 12px 18px;">
          <div class="mode-strip-caption" style="text-align: center; font-size: 13px; color: #64748B;">
            <strong>Current Learning Mode:</strong> <span class="badge ${mode === 'bridge' ? 'badge-amber' : (mode === 'immersion' ? 'badge-blue' : 'badge-green')}" style="margin: 0 4px; text-transform: uppercase;">${mode}</span> — ${modeCaption}
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 2: STUDENT DASHBOARD (#/gene-structure-genome/dashboard) — Exact DNA Parity
  // --------------------------------------------------------------------------
  function renderDashboard() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var showVocabVi = mode !== 'immersion';
    var ICONS = getIcons();
    var resumeCta = getResumeCta(s);
    var termsCount = getTerms().length;
    var compactJourneyHtml = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyCompact)
      ? window.BioBridgeComponents.renderJourneyCompact(s)
      : '';

    var previewChips = [
      { en: 'gene', vi: 'gene' },
      { en: 'regulatory region', vi: 'vùng điều hòa' },
      { en: 'exon & intron', vi: 'exon & intron' },
      { en: 'genome', vi: 'hệ gene' }
    ];

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        <div class="dashboard-hero-card card">
          <div class="dashboard-hero-grid">
            <div class="dashboard-mission-info">
              <div class="mission-badge">TODAY'S MISSION</div>
              <h1 class="mission-title">${pkg.metadata.title}</h1>
              ${mode !== 'immersion' ? `<div class="mission-subtitle">${pkg.metadata.titleVi}</div>` : ''}
              <p class="mission-desc">${pkg.overview.tagline}</p>
              ${isBridge ? `<div class="mission-desc-vi">${pkg.overview.taglineVi}</div>` : ''}
            </div>

            <div class="dashboard-progress-col">
              <div class="progress-header-row">
                <span class="progress-percent-large">${s.progress}%</span>
              </div>

              <div class="progress-bar-wrap">
                <div class="progress-bar-fill" style="width: ${s.progress}%;"></div>
                <div class="progress-indicator-dot" style="left: ${s.progress}%;"></div>
              </div>

              <div class="progress-time-text">
                ${s.timeCompleted} min completed | ${s.timeRemaining} min remaining
              </div>

              <div class="dashboard-actions-row">
                <a href="${resumeCta.route}" class="btn btn-primary" id="btn-dash-start-mission">${resumeCta.label}</a>
                <a href="#/gene-structure-genome/journey" class="btn btn-secondary" id="btn-dash-view-journey">VIEW LEARNING JOURNEY</a>
              </div>

              <div class="dashboard-chips-row">
                <span class="metric-pill">8 learning stages</span>
                <span class="metric-pill">${termsCount} core terms</span>
                <span class="metric-pill">6 practice activities</span>
              </div>
            </div>
          </div>
        </div>

        <div class="dashboard-cards-grid">
          <div class="dashboard-card card">
            <div>
              <div class="dashboard-card-header">FIRST STEP - Discover</div>
              <div class="first-step-icon-wrap">${ICONS.questionDna || ''}</div>
              <div class="first-step-question">
                ${pkg.discover.drivingQuestionEn}
                ${isBridge ? `<div class="first-step-vi" style="font-size: 13px; color: #64748B; margin-top: 4px; font-weight: normal;">${pkg.discover.drivingQuestionVi}</div>` : ''}
              </div>
            </div>
            <a href="#/gene-structure-genome/discover${s.completedStages.indexOf('discover') !== -1 ? '?review=1' : ''}" class="btn btn-primary" style="width: 100%;">
              ${s.completedStages.indexOf('discover') !== -1 ? 'REVIEW DISCOVER' : 'START DISCOVER'}
            </a>
          </div>

          <div class="dashboard-card card">
            <div>
              <div class="dashboard-card-header">
                <span>VOCABULARY PREVIEW</span>
                <span>📖</span>
              </div>
              <div class="vocab-chips-wrap">
                ${previewChips.map(function(ch) {
                  return `<div class="vocab-tag-pill">${ch.en}${showVocabVi ? ` <span style="color:#64748B; font-size:11px;">(${ch.vi})</span>` : ''}</div>`;
                }).join('')}
              </div>
            </div>
            <a href="#/gene-structure-genome/biolexicon" class="btn btn-secondary" style="width: 100%;">OPEN BIOLEXICON</a>
          </div>

          <div class="dashboard-card card">
            <div>
              <div class="dashboard-card-header">MY LEARNING GOALS</div>
              <div class="dashboard-goals-list">
                <div class="dashboard-goal-item">
                  <div class="goal-item-icon">${ICONS.goalBio || ''}</div>
                  <div class="goal-item-info">
                    <div class="goal-item-title">Biology Goal</div>
                    <div class="goal-item-desc">${pkg.goals.biologyGoalEn}</div>
                    ${isBridge ? `<div class="goal-item-desc-vi">${pkg.goals.biologyGoalVi}</div>` : ''}
                  </div>
                </div>
                <div class="dashboard-goal-item">
                  <div class="goal-item-icon">${ICONS.goalLang || ''}</div>
                  <div class="goal-item-info">
                    <div class="goal-item-title">Language Goal</div>
                    <div class="goal-item-desc">${pkg.goals.languageGoalEn}</div>
                    ${isBridge ? `<div class="goal-item-desc-vi">${pkg.goals.languageGoalVi}</div>` : ''}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div class="dashboard-card card">
            <div>
              <div class="dashboard-card-header">JOURNEY OVERVIEW</div>
              ${compactJourneyHtml}
            </div>
          </div>
        </div>

        <div class="dashboard-footer-status">
          Current Module: ${pkg.metadata.title} | Mode: ${mode.toUpperCase()} | Status: ${s.journeyCompleted ? 'Completed' : (s.completedStages.length > 0 ? 'In progress' : 'Not started yet')}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 3: LEARNING JOURNEY (#/gene-structure-genome/journey) — Exact DNA Component Reuse
  // --------------------------------------------------------------------------
  function renderJourney() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var termsCount = getTerms().length;
    var resumeCta = getResumeCta(s);
    var fullJourneyHtml = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyFull)
      ? window.BioBridgeComponents.renderJourneyFull(s)
      : '';

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        <div class="journey-page-header">
          <h1 class="journey-main-title">${pkg.metadata.title}</h1>
          ${mode !== 'immersion' ? `<div class="journey-main-subtitle">${pkg.metadata.titleVi}</div>` : ''}
        </div>

        <div class="journey-summary-box card">
          <div class="summary-box-top">
            <span><span class="indicator-circle-green"></span> ${s.progress}%</span>
            <span>🕒 ${s.timeRemaining} min remaining</span>
          </div>
          <div class="summary-box-bottom">
            <span>⌛ 8 stages</span>
            <span>•</span>
            <span>📖 ${termsCount} core terms</span>
            <span>•</span>
            <span>⚡ 6 practice activities</span>
          </div>
        </div>

        ${fullJourneyHtml}

        <div class="journey-cta-wrap">
          <a href="${resumeCta.route}" class="btn btn-primary" id="btn-journey-resume" style="padding: 14px 36px; font-size: 15px;">
            ${resumeCta.label}${resumeCta.label.indexOf('→') === -1 ? ' →' : ''}
          </a>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 4: STAGE 1 — DISCOVER (#/gene-structure-genome/discover) — Exact 2-Col DNA Shell
  // --------------------------------------------------------------------------
  function renderDiscover() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var disc = pkg.discover;
    var questions = disc.questions;
    var qIdx = Math.min(ui.discoverQIdx, questions.length - 1);
    var currentQ = questions[qIdx] || questions[0];
    var savedAnswer = (s.discoverAnswers && s.discoverAnswers[currentQ.id] !== undefined) ? s.discoverAnswers[currentQ.id] : null;
    var isAnswered = savedAnswer !== null;
    var isCorrect = savedAnswer === currentQ.correctIndex;

    var answeredCorrectCount = 0;
    questions.forEach(function(q) {
      if (s.discoverAnswers && s.discoverAnswers[q.id] === q.correctIndex) answeredCorrectCount++;
    });
    var answeredAnyCount = Object.keys(s.discoverAnswers || {}).length;
    var isAllCompleted = s.discoverCompleted || answeredCorrectCount === questions.length || answeredAnyCount === questions.length;
    var review = isReviewMode();
    var isBiolexiconCompleted = !!(s && s.completedStages && s.completedStages.indexOf('biolexicon') !== -1) || !!(s && s.journeyCompleted);
    var primaryCtaLabel = (review && isBiolexiconCompleted) ? 'REVIEW BIOLEXICON →' : 'CONTINUE TO BIOLEXICON →';
    var biolexRoute = '#/gene-structure-genome/biolexicon' + ((review && isBiolexiconCompleted) ? '?review=1' : '');
    var visuals = window.BioBridgeGeneStructureVisuals;
    var activeScale = disc.zoomScales.find(function(z) { return z.id === ui.discoverZoomScale; }) || disc.zoomScales[4];

    var letters = ['A', 'B', 'C', 'D'];
    var optionsHtml = currentQ.options.map(function(opt, idx) {
      var cls = 'diagnostic-option-btn';
      if (savedAnswer === idx) {
        cls += (idx === currentQ.correctIndex ? ' correct' : ' incorrect');
      } else if (isAnswered && idx === currentQ.correctIndex) {
        cls += ' correct';
      }
      return `
        <button type="button" class="${cls}" data-discover-q="${currentQ.id}" data-discover-opt="${idx}" tabindex="0">
          <span class="option-badge-letter">${letters[idx]}</span>
          <span>
            <span class="option-text-en">${opt.textEn}</span>
            ${isBridge ? `<span class="option-text-vi">(${opt.textVi})</span>` : ''}
          </span>
        </button>
      `;
    }).join('');

    var stepperHtml = questions.map(function(q, idx) {
      var ok = s.discoverAnswers && s.discoverAnswers[q.id] === q.correctIndex;
      return `<button type="button" class="stepper-tab ${idx === qIdx ? 'active' : ''} ${ok ? 'completed' : ''}" data-discover-step="${idx}">Question ${idx + 1} ${ok ? '✓' : ''}</button>`;
    }).join('');

    var feedbackHtml = '';
    if (isAnswered) {
      if (isCorrect) {
        feedbackHtml = '✓ ' + currentQ.feedbackCorrectEn + (isBridge ? `<div class="diagnostic-feedback-vi">${currentQ.feedbackCorrectVi}</div>` : '');
      } else {
        feedbackHtml = '⚠️ ' + currentQ.feedbackWrongEn + (isBridge ? `<div class="diagnostic-feedback-vi">${currentQ.feedbackWrongVi}</div>` : '');
      }
    }

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow(pkg.metadata.title, s)}
        ${renderSharedCompactJourneyBar(s, 'discover')}
        ${renderSharedReviewBanner('discover', s)}

        <div class="discover-main-grid">
          <div class="discover-left-col">
            <div class="discover-card-main card">
              <div class="discover-header-group">
                <div class="discover-stage-badge">DISCOVER</div>
                <h1 class="discover-title-main">${disc.drivingQuestionEn}</h1>
                ${mode !== 'immersion' ? `<div class="discover-title-vi">${disc.drivingQuestionVi}</div>` : ''}
              </div>

              <!-- 3D / 2.5D Zoom Visual (Cell → Nucleus → Chromosome → DNA → Gene) -->
              <div style="margin-bottom: 14px;">
                ${visuals ? visuals.renderDiscoverZoomVisual(ui.discoverZoomScale) : ''}
                <div style="margin-top: 8px; font-size: 12.5px; color: var(--color-text-secondary); padding: 8px 12px; background: var(--color-very-soft-green); border-radius: 8px;">
                  <strong>Level ${activeScale.order}: ${activeScale.labelEn}</strong>${mode !== 'immersion' ? ' (' + activeScale.labelVi + ')' : ''} — ${activeScale.descEn}
                </div>
              </div>

              <div class="discover-interactive-box" style="display:block;">
                <div class="diagnostic-q-panel" style="width:100%;">
                  <div class="diagnostic-q-stepper">${stepperHtml}</div>
                  <div class="diagnostic-q-prompt">
                    <div class="diagnostic-q-prompt-en">${currentQ.promptEn}</div>
                    ${isBridge ? `<div class="diagnostic-q-prompt-vi">${currentQ.promptVi}</div>` : ''}
                  </div>
                  <div class="diagnostic-options-list">${optionsHtml}</div>
                  <div class="diagnostic-feedback-box ${isAnswered ? (isCorrect ? 'correct' : 'incorrect') : ''}" id="diagnostic-feedback">${feedbackHtml}</div>

                  <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 12px; width: 100%;">
                    ${(!isAllCompleted && qIdx < questions.length - 1) ? `
                      <div>
                        <button type="button" class="btn btn-secondary" id="btn-gsg-next-q" style="min-height: 40px; padding: 8px 18px; font-size: 13px;" ${isAnswered ? '' : 'disabled'}>
                          Next Question →
                        </button>
                      </div>
                    ` : ''}

                    ${(isAllCompleted || review) ? `
                      ${window.BioBridgeComponents && window.BioBridgeComponents.renderStageCompletionCTA ? window.BioBridgeComponents.renderStageCompletionCTA('gene-structure-genome', 'discover', {
                        isReview: review,
                        isAllCompleted: true,
                        questionsCount: questions.length,
                        containerType: 'main'
                      }) : `
                        <div class="discover-completion-panel" style="padding: 14px 18px; background: #ECFDF5; border: 1.5px solid #A7F3D0; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                          <div style="display: flex; align-items: center; gap: 8px;">
                            <span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: #10B981; color: #FFFFFF; font-size: 13px; font-weight: 800;">✓</span>
                            <strong style="font-size: 14px; color: #065F46;">Discover Complete${isBridge ? ' (Hoàn thành Khám phá)' : ''}</strong>
                          </div>
                          <div class="all-completed-note" style="margin: 0; font-weight: 800; color: #065F46;">ALL ${questions.length} QUESTIONS COMPLETED${isBridge ? ` (Đã hoàn thành ${questions.length}/${questions.length} câu hỏi)` : ''}</div>
                        </div>
                      `}
                    ` : ''}
                  </div>
                </div>
              </div>

              <div class="key-idea-card">
                <div class="key-idea-header">KEY IDEA${isBridge ? ' / Ý TƯỞNG CỐT LÕI' : ''}</div>
                <div class="key-idea-text">A gene is a functional segment of DNA organized within chromosomes, and all genetic material together forms a genome.</div>
                ${isBridge ? `<div class="key-idea-vi">Gene là một đoạn chức năng trên DNA nằm trên nhiễm sắc thể, và toàn bộ vật chất di truyền của tế bào/cơ thể hợp thành hệ gene.</div>` : ''}
              </div>

              <div class="science-sentence-card">
                <strong>Science Sentence${isBridge ? ' / Mẫu câu khoa học' : ''}:</strong> A gene is organized within a chromosome, whereas a genome encompasses [blank].<br>
                <em>Example: the complete set of genetic material of a cell or organism.${isBridge ? ' (toàn bộ vật chất di truyền của tế bào hoặc cơ thể)' : ''}</em>
              </div>
            </div>
          </div>

          <!-- Right Column: Quick Check & Learning Profile (Exact DNA Reference) -->
          <div class="discover-right-col">
            <div class="quick-check-card card">
              <h3 class="quick-check-title">QUICK CHECK</h3>
              <div class="quick-check-sub">
                What do you already know? | ${answeredAnyCount} of ${questions.length} questions completed | 3 min
                ${isBridge ? `<br><span style="font-size: 11.5px; color: var(--color-text-muted);">Bạn đã biết những gì? | Đã hoàn thành ${answeredAnyCount} / ${questions.length} câu hỏi | 3 phút</span>` : ''}
              </div>

              <div class="profile-section-title">YOUR LEARNING PROFILE</div>
              <div class="profile-list">
                <div class="profile-item">
                  <span>Gene concept</span>
                  <span class="profile-tag profile-tag-knowledge">Knowledge</span>
                </div>
                <div class="profile-item">
                  <span>Gene structure</span>
                  <span class="profile-tag profile-tag-ready">Ready</span>
                </div>
                <div class="profile-item">
                  <span>Genome organization</span>
                  <span class="profile-tag profile-tag-explore">Needs exploration</span>
                </div>
              </div>

              <div class="starting-point-text">
                You already recognize DNA as the molecule of heredity. Next, build the 13 core terms you need to describe gene structure and genome organization accurately.
                ${isBridge ? `<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã nhận diện DNA là vật chất di truyền. Tiếp theo, hãy xây dựng 13 thuật ngữ cốt lõi để mô tả chính xác cấu trúc gene và hệ gene.</span>` : ''}
              </div>

              <div class="coming-next-box">
                <div class="coming-next-label">COMING NEXT: BioLexicon</div>
                <div class="coming-next-chips">
                  <span class="coming-next-chip">gene</span>
                  <span class="coming-next-chip">regulatory region</span>
                  <span class="coming-next-chip">exon &amp; intron</span>
                  <span class="coming-next-chip">genome</span>
                </div>
              </div>

              <a href="${biolexRoute}" class="btn btn-primary btn-stage-continue" id="btn-gsg-complete-discover" style="width: 100%; text-align: center; justify-content: center; display: inline-flex; font-weight: 800; ${isAllCompleted || review ? '' : 'opacity: 0.6; pointer-events: none;'}">
                ${primaryCtaLabel}
              </a>
              ${review ? `
                <div class="review-sidebar-actions" style="margin-top: 10px; display: flex; flex-direction: column; gap: 8px;">
                  <a href="#/gene-structure-genome/journey?review=1" class="btn btn-secondary review-return-btn review-return-btn-bottom" id="btn-discover-back-journey" style="width: 100%; text-align: center; display: inline-block; font-weight: 700; font-size: 13px;">
                    BACK TO JOURNEY →
                  </a>
                  <a href="#/my-progress/gene-structure-genome" class="review-progress-link" id="btn-discover-progress-link" style="font-size: 12px; color: #64748B; text-decoration: underline; text-align: center; display: block; margin-top: 2px;">
                    View My Progress
                  </a>
                </div>
              ` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 5: STAGE 2 — BIOLEXICON (#/gene-structure-genome/biolexicon)
  // EXACT 3-COLUMN DNA REPLICATION BIOLEXICON PARITY (Flexible 13 Terms!)
  // --------------------------------------------------------------------------
  function renderBiolexicon() {
    return window.BioBridgeComponents.renderBioLexicon('gene-structure-genome');
  }

  // --------------------------------------------------------------------------
  // ROUTE 6: STAGE 3 — GENE STRUCTURE (#/gene-structure-genome/gene-structure)
  // EXACT DNA STAGE 3 (UNZIP & COPY) SHELL PARITY
  // --------------------------------------------------------------------------
  function renderGeneStructure() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var review = isReviewMode();
    var data3 = pkg.stage3GeneStructure;
    var visuals = window.BioBridgeGeneStructureVisuals;
    var activeReg = data3.regions.find(function(r) { return r.id === ui.stage3Region; }) || data3.regions[0];
    var viewed = s.geneStructureViewed || ['regulatory'];
    var qc = data3.quickCheck;
    var qcAnswered = ui.stage3QuickAns !== null;
    var qcCorrect = ui.stage3QuickAns === qc.correctIndex;
    var isCompleted = (s.completedStages.indexOf('geneStructure') !== -1) || (viewed.length >= 3 && qcCorrect);

    var tooltipTermObj = ui.stage3TooltipTerm ? getTerms().find(function(t) { return t.id === ui.stage3TooltipTerm; }) : null;

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow(pkg.metadata.title, s)}
        ${renderSharedCompactJourneyBar(s, 'geneStructure')}
        ${renderSharedReviewBanner('geneStructure', s)}

        <div class="unzip-header-row">
          <div>
            <div class="unzip-badge">STAGE 3 • GENE STRUCTURE</div>
            <h1 class="unzip-title">${data3.titleEn}</h1>
            ${isBridge ? `<div class="unzip-title-vi bridge">${data3.titleVi}: Cấu trúc chung gồm 3 vùng chức năng trên DNA</div>` : ''}
            ${isScaffold ? `<div class="unzip-title-vi scaffold">${data3.titleVi}</div>` : ''}
            <div class="unzip-subtitle">${data3.subtitleEn}</div>
          </div>
          ${isCompleted ? '<div class="unzip-complete-pill">GENE STRUCTURE COMPLETE ✓</div>' : ''}
        </div>

        <div class="unzip-main-layout">
          <!-- Left / Center Main Column -->
          <div class="unzip-main-col">
            <div class="unzip-visual-card card">
              <div class="unzip-visual-title-bar">
                <span class="unzip-visual-title-text">${activeReg.nameEn}</span>
                <span class="unzip-visual-step-indicator">${activeReg.badge}</span>
              </div>

              <div style="padding: 8px 0;">
                ${visuals ? visuals.renderGeneStructure3D(activeReg.id, mode !== 'immersion') : ''}
              </div>

              <div class="step-explanation">
                <div class="step-exp-tag">${activeReg.badge}</div>
                <div class="step-exp-title">${activeReg.nameEn}${mode !== 'immersion' ? ' (' + activeReg.nameVi + ')' : ''}</div>
                <div class="step-exp-desc">${activeReg.detailEn}</div>
                ${isBridge ? `<div class="step-exp-desc-vi"><strong>Hỗ trợ tiếng Việt:</strong> ${activeReg.detailVi}</div>` : ''}
              </div>

              <div class="unzip-callouts-row">
                <div class="unzip-key-idea">
                  <div class="key-idea-header"><span>💡</span><span>${isBridge ? 'KEY IDEA • Ý TƯỞNG CỐT LÕI' : 'KEY IDEA'}</span></div>
                  <div class="key-idea-text">${data3.keyIdeaEn}</div>
                  ${isBridge ? `<div class="key-idea-vi">${data3.keyIdeaVi}</div>` : ''}
                  <div class="key-idea-sub">${data3.geneConceptCard.en}</div>
                  ${isBridge ? `<div class="key-idea-sub-vi">${data3.geneConceptCard.vi}</div>` : ''}
                </div>

                <div class="unzip-science-sentences">
                  <div class="science-sentences-header"><span>🔬</span><span>${isBridge ? 'SCIENCE SENTENCES • CÂU KHOA HỌC MẪU' : 'SCIENCE SENTENCES'}</span></div>
                  <div class="science-sentences-text">A gene consists of a regulatory region containing the promoter, a transcribed region carrying information copied into RNA, and a termination region.</div>
                  ${isBridge ? `<div class="science-sentences-vi">Một gene gồm vùng điều hòa chứa promoter, vùng được phiên mã mang thông tin sao chép sang RNA và vùng kết thúc.</div>` : ''}
                </div>
              </div>

              <!-- 3 Interactive Region Tabs (Exact DNA .unzip-steps-nav style) -->
              <div class="unzip-steps-nav" style="grid-template-columns: repeat(3, 1fr);">
                ${data3.regions.map(function(r, idx) {
                  var isSeen = viewed.indexOf(r.id) !== -1;
                  return `
                    <button type="button" class="unzip-step-tab ${activeReg.id === r.id ? 'active' : ''} ${isSeen ? 'viewed' : ''}" data-gene-region="${r.id}">
                      <div class="step-tab-num">${idx + 1}. ${r.nameEn.toUpperCase()} ${isSeen ? '✓' : ''}</div>
                      <div class="step-tab-summary">${r.shortEn}${isBridge ? `<span class="step-tab-summary-vi"><br>${r.nameVi}</span>` : ''}</div>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Right Column Sidebar (Exact DNA Reference Sidebar) -->
          <div class="unzip-sidebar-col">
            <div class="unzip-sidebar-card card">
              <h3 class="sidebar-card-title">${isBridge ? 'WHAT YOU SHOULD NOTICE • ĐIỀU CẦN LƯU Ý' : 'WHAT YOU SHOULD NOTICE'}</h3>
              <ul class="unzip-notice-list">
                <li>A gene encodes a functional product: RNA or polypeptide/protein via RNA.${isBridge ? '<br><span class="unzip-notice-vi">Gene quy định sản phẩm chức năng (RNA hoặc polypeptide/protein).</span>' : ''}</li>
                <li>The regulatory region (promoter) sits upstream to control gene activation.${isBridge ? '<br><span class="unzip-notice-vi">Vùng điều hòa (promoter) ở đầu gene kiểm soát khởi động.</span>' : ''}</li>
                <li>The transcribed region is NOT limited to protein-coding bases only.${isBridge ? '<br><span class="unzip-notice-vi">Vùng được phiên mã không đồng nhất với chỉ riêng vùng mã hóa protein.</span>' : ''}</li>
                <li>The termination region defines the downstream end boundary.${isBridge ? '<br><span class="unzip-notice-vi">Vùng kết thúc xác định ranh giới cuối gene.</span>' : ''}</li>
              </ul>
            </div>

            <div class="unzip-sidebar-card card">
              <h3 class="sidebar-card-title">${isBridge ? 'CORE TERMS • THUẬT NGỮ CỐT LÕI' : 'CORE TERMS'}</h3>
              <div class="unzip-terms-pills">
                <button type="button" class="unzip-term-pill" data-s3-term="regulatoryRegion">regulatory region</button>
                <button type="button" class="unzip-term-pill" data-s3-term="promoter">promoter</button>
                <button type="button" class="unzip-term-pill" data-s3-term="transcribedRegion">transcribed region</button>
                <button type="button" class="unzip-term-pill" data-s3-term="terminator">terminator</button>
              </div>
              ${tooltipTermObj ? `<div class="unzip-term-tooltip" style="display:block; margin-top:10px;"><strong>${tooltipTermObj.term}</strong> (${tooltipTermObj.termVi}): ${tooltipTermObj.definition}</div>` : ''}
            </div>

            <div class="unzip-sidebar-card card">
              <h3 class="sidebar-card-title">${isBridge ? 'COMMON MISCONCEPTIONS • HIỂU LẦM THƯỜNG GẶP' : 'COMMON MISCONCEPTIONS'}</h3>
              <div class="misconception-item">
                <div class="misconception-claim"><span class="misconception-x">✕</span><span>A gene only codes for proteins.</span></div>
                <div class="misconception-fact"><strong class="fact-tag">${isBridge ? 'SỰ THẬT:' : 'FALSE.'}</strong> Many genes produce functional RNA directly (e.g., rRNA, tRNA).</div>
              </div>
              <div class="misconception-item">
                <div class="misconception-claim"><span class="misconception-x">✕</span><span>Transcribed region = protein-coding sequence only.</span></div>
                <div class="misconception-fact"><strong class="fact-tag">${isBridge ? 'SỰ THẬT:' : 'FALSE.'}</strong> Transcribed regions can contain non-coding parts (introns, UTRs) or functional RNA.</div>
              </div>
            </div>

            <div class="unzip-sidebar-card card">
              <h3 class="sidebar-card-title">${isBridge ? 'QUICK CHECK • KIỂM TRA NHANH' : 'QUICK CHECK'}</h3>
              <p class="quick-check-question">${qc.promptEn}</p>
              ${isBridge ? `<div class="quick-check-question-vi">${qc.promptVi}</div>` : ''}
              <div class="quick-check-options">
                ${qc.options.map(function(opt, idx) {
                  var picked = ui.stage3QuickAns === idx;
                  var cls = picked ? ('selected ' + (idx === qc.correctIndex ? 'correct' : 'incorrect')) : '';
                  return `
                    <button type="button" class="quick-check-opt ${cls}" data-s3-qc="${idx}">
                      <span class="opt-letter">${String.fromCharCode(65 + idx)}.</span>
                      <span>${opt.en}${isBridge ? `<span class="opt-text-vi">(${opt.vi})</span>` : ''}</span>
                    </button>
                  `;
                }).join('')}
              </div>
              ${qcAnswered ? `
                <div class="quick-check-feedback ${qcCorrect ? 'correct' : 'incorrect'}">
                  ${qcCorrect ? '<strong>Correct ✓</strong> ' + qc.feedbackCorrectEn : '<strong>Not quite.</strong> ' + qc.feedbackWrongEn}
                </div>
              ` : ''}
            </div>

            <div class="unzip-sidebar-card card unzip-cta-card ${isCompleted || review ? 'is-complete' : ''}">
              <div class="unzip-next-stage-label">COMING NEXT: Prokaryotic vs Eukaryotic Genes</div>
              <div class="unzip-req-pills" style="margin-bottom:10px;">
                <span class="unzip-req-pill ${viewed.length >= 3 ? 'done' : ''}">Regions: ${viewed.length}/3 ${viewed.length >= 3 ? '✓' : ''}</span>
                <span class="unzip-req-pill ${qcCorrect ? 'done' : ''}">Quick Check: ${qcCorrect ? '✓' : 'Pending'}</span>
              </div>
              <button type="button" class="btn btn-primary btn-block" id="btn-gsg-complete-s3" style="text-align: center;">
                ${review ? 'REVIEW PROKARYOTIC VS EUKARYOTIC →' : 'COMPARE PROKARYOTIC & EUKARYOTIC →'}
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 7: STAGE 4 — PROKARYOTIC VS EUKARYOTIC (#/gene-structure-genome/prokaryotic-eukaryotic)
  // EXACT DNA STAGE 4 (TWO STRANDS) SHELL PARITY
  // --------------------------------------------------------------------------
  function renderProkVsEuk() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var review = isReviewMode();
    var data4 = pkg.stage4ProkVsEuk;
    var visuals = window.BioBridgeGeneStructureVisuals;
    var isCompleted = s.completedStages.indexOf('prokaryoticEukaryotic') !== -1;

    var partInfo = {
      continuous: { title: 'Continuous Coding Region (Typical Prokaryotic)', desc: 'Many protein-coding prokaryotic genes have a continuous coding region without interrupting introns.' },
      exon: { title: 'Exon (Retained Segment)', desc: 'Exons are expressed segments in split eukaryotic genes that are retained in mature RNA.' },
      intron: { title: 'Intron (Intervening Segment)', desc: 'Introns sit between exons in many eukaryotic genes and are removed during RNA maturation.' },
      'prok-reg': { title: 'Regulatory Region', desc: 'Upstream start control region containing the promoter.' },
      'prok-term': { title: 'Termination Region', desc: 'Downstream end boundary of the gene.' }
    };
    var activePart = partInfo[ui.stage4SelectedPart] || partInfo.exon;

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow(pkg.metadata.title, s)}
        ${renderSharedCompactJourneyBar(s, 'prokaryoticEukaryotic')}
        ${renderSharedReviewBanner('prokaryoticEukaryotic', s)}

        <div class="two-strands-header-row">
          <div>
            <div class="two-strands-badge">STAGE 4 • PROKARYOTIC VS EUKARYOTIC GENES</div>
            <h1 class="two-strands-title">${data4.titleEn}</h1>
            ${isBridge ? `<div class="two-strands-title-vi bridge">${data4.titleVi}: Cấu trúc liên tục, cấu trúc phân mảnh và Hệ gene</div>` : ''}
            ${isScaffold ? `<div class="two-strands-title-vi scaffold">${data4.titleVi}</div>` : ''}
            <div class="two-strands-subtitle">Continuous Coding vs. Exon–Intron Architecture &amp; Genome Organization</div>
          </div>
          ${isCompleted ? '<div class="two-strands-complete-pill">STAGE 4 COMPLETED ✓</div>' : ''}
        </div>

        <!-- Key Principle Card (Exact DNA .two-strands-key-card) -->
        <div class="two-strands-key-card card">
          <div class="two-strands-key-header">
            <span>★</span> ${isBridge ? 'KEY SCIENTIFIC PRINCIPLE • NGUYÊN TẮC KHOA HỌC CỐT LÕI' : 'KEY SCIENTIFIC PRINCIPLE'}
          </div>
          <div class="two-strands-key-main">${data4.keyIdeaEn}</div>
          <div class="two-strands-key-desc">
            ${data4.misconceptionEn}
            ${isBridge ? `<div class="two-strands-key-desc-vi">${data4.misconceptionVi}</div>` : ''}
          </div>
        </div>

        <!-- Legend + Interactive Label Toggle -->
        <div class="two-strands-legend-card card">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
            <div class="two-strands-legend-title" style="margin:0;">${isBridge ? 'DIAGRAM LEGEND • CHÚ GIẢI SƠ ĐỒ' : 'DIAGRAM LEGEND'}</div>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-gsg-toggle-labels">
              ${ui.stage4ShowLabels ? '👁️ Hide Labels' : '👁️ Show Labels'}
            </button>
          </div>
          <div class="two-strands-legend-grid">
            <div class="legend-item"><span class="legend-swatch" style="background:#F59E0B;"></span><div><div class="legend-label">Regulatory Region</div></div></div>
            <div class="legend-item"><span class="legend-swatch" style="background:#0D9488;"></span><div><div class="legend-label">Continuous Coding / Exons</div></div></div>
            <div class="legend-item"><span class="legend-swatch" style="background:#7C3AED;"></span><div><div class="legend-label">Introns (Intervening)</div></div></div>
            <div class="legend-item"><span class="legend-swatch" style="background:#EF4444;"></span><div><div class="legend-label">Termination Region</div></div></div>
          </div>
        </div>

        <!-- Interactive Split-Screen 3D Visual Card -->
        <div class="card" style="padding: 20px; margin-bottom: 20px;">
          ${visuals ? visuals.renderProkVsEukSplit3D({ showLabels: ui.stage4ShowLabels, selectedPart: ui.stage4SelectedPart, showVi: mode !== 'immersion' }) : ''}
          <div class="term-explanation-box" style="margin-top: 12px; margin-bottom: 0;">
            <strong>Selected element — ${activePart.title}:</strong> ${activePart.desc}
          </div>
        </div>

        <!-- Side-by-Side Comparison Cards (Exact DNA .two-strands-comparison-grid) -->
        <div class="two-strands-comparison-grid">
          <div class="strand-comparison-card card-leading">
            <div class="strand-card-header">
              <span class="strand-badge-leading">GROUP A • PROKARYOTES</span>
              <h2 class="strand-card-title">${data4.prokaryoticSummary.titleEn}</h2>
              ${mode !== 'immersion' ? `<div class="strand-title-vi ${isBridge ? 'bridge' : 'scaffold'}">${data4.prokaryoticSummary.titleVi}</div>` : ''}
            </div>
            <div class="strand-features-box">
              <div class="strand-features-title">KEY CHARACTERISTICS</div>
              <ul class="strand-features-list">
                ${data4.prokaryoticSummary.bulletsEn.map(function(b, i) {
                  return `<li class="strand-feature-item"><span class="feature-check-icon">✓</span><div>${b}${isBridge ? `<div class="strand-feature-vi">${data4.prokaryoticSummary.bulletsVi[i]}</div>` : ''}</div></li>`;
                }).join('')}
              </ul>
            </div>
          </div>

          <div class="strand-comparison-card card-lagging">
            <div class="strand-card-header">
              <span class="strand-badge-lagging">GROUP B • EUKARYOTES</span>
              <h2 class="strand-card-title">${data4.eukaryoticSummary.titleEn}</h2>
              ${mode !== 'immersion' ? `<div class="strand-title-vi ${isBridge ? 'bridge' : 'scaffold'}">${data4.eukaryoticSummary.titleVi}</div>` : ''}
            </div>
            <div class="strand-features-box">
              <div class="strand-features-title">KEY CHARACTERISTICS</div>
              <ul class="strand-features-list">
                ${data4.eukaryoticSummary.bulletsEn.map(function(b, i) {
                  return `<li class="strand-feature-item"><span class="feature-check-icon">✓</span><div>${b}${isBridge ? `<div class="strand-feature-vi">${data4.eukaryoticSummary.bulletsVi[i]}</div>` : ''}</div></li>`;
                }).join('')}
              </ul>
            </div>
          </div>
        </div>

        <!-- Direct Comparison Table + Interactive Trait Sort + Genome Scale -->
        <div class="two-strands-table-card card">
          <div class="two-strands-table-title">${isBridge ? 'ARCHITECTURE COMPARISON • BẢNG SO SÁNH TRỰC DIỆN' : 'ARCHITECTURE COMPARISON'}</div>
          <div class="two-strands-table-wrap">
            <table class="two-strands-table">
              <thead>
                <tr><th>Feature</th><th>Prokaryotic Genes (Typical)</th><th>Eukaryotic Genes (Typical)</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Coding Organization</strong></td><td>Many protein-coding genes have a continuous coding region</td><td>Many genes have a split architecture (exons &amp; introns)</td></tr>
                <tr><td><strong>Chromosomal Context</strong></td><td>Compact circular DNA in the nucleoid</td><td>Linear chromosomes inside a nucleus (+ organelle DNA)</td></tr>
                <tr><td><strong>General 3 Regions</strong></td><td>Regulatory → Transcribed → Termination</td><td>Regulatory → Transcribed → Termination</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <!-- Interactive Trait Sort -->
        <div class="card" style="padding: 20px; margin-bottom: 20px;">
          <div class="two-strands-table-title" style="margin-bottom: 12px;">QUICK SORT: ASSIGN EACH FEATURE TO THE RIGHT GROUP</div>
          <div style="display:flex; flex-direction:column; gap:8px;">
            ${data4.classifyItems.map(function(item) {
              var pick = ui.stage4Classify[item.id];
              var ok = pick === item.group;
              return `
                <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:10px 14px; border-radius:9px; background:#F8FAFC; border:1px solid #E2E8F0;">
                  <div style="flex:1; min-width:220px; font-size:13.5px; font-weight:600;">${item.textEn}${isBridge ? `<div style="font-size:12px; color:#64748B;">${item.textVi}</div>` : ''}</div>
                  <div style="display:flex; gap:8px; align-items:center;">
                    <button type="button" class="btn btn-sm ${pick === 'prokaryotic' ? 'btn-primary' : 'btn-secondary'}" data-s4-sort="${item.id}" data-s4-group="prokaryotic">Prokaryotic</button>
                    <button type="button" class="btn btn-sm ${pick === 'eukaryotic' ? 'btn-primary' : 'btn-secondary'}" data-s4-sort="${item.id}" data-s4-group="eukaryotic">Eukaryotic</button>
                    ${pick ? `<span style="font-weight:800; color:${ok ? '#059669' : '#DC2626'};">${ok ? '✓' : '✗'}</span>` : ''}
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Genome Section -->
        <div class="two-strands-table-card card">
          <div class="two-strands-table-title">${data4.genomeSection.titleEn.toUpperCase()}</div>
          <p style="font-size: 14px; color: var(--color-text-secondary); line-height: 1.55; margin: 0 0 12px 0;">
            ${data4.genomeSection.bodyEn}
            ${isBridge ? `<br><span style="font-size:13px; color:var(--color-text-muted);">${data4.genomeSection.bodyVi}</span>` : ''}
          </p>
          ${visuals ? visuals.renderGenomeContext3D(mode !== 'immersion') : ''}
        </div>

        <div class="result-footer-bar">
          <div class="result-footer-text">Next stage: Build a Gene Model step-by-step in the interactive Visual Lab.</div>
          <div class="result-footer-actions">
            <a href="#/gene-structure-genome/gene-structure${review ? '?review=1' : ''}" class="btn btn-secondary">← BACK TO GENE STRUCTURE</a>
            <button type="button" class="btn btn-primary btn-lg" id="btn-gsg-complete-s4">
              ${review ? 'REVIEW VISUAL LAB →' : 'ENTER VISUAL LAB →'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 8: STAGE 5 — VISUAL LAB (#/gene-structure-genome/visual-lab)
  // --------------------------------------------------------------------------
  function renderVisualLab() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var review = isReviewMode();
    var labMod = window.BioBridgeGeneStructureLab;
    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow(pkg.metadata.title + ' > VISUAL LAB', s)}
        ${renderSharedCompactJourneyBar(s, 'visualLab')}
        ${renderSharedReviewBanner('visualLab', s)}
        <div id="gsg-visual-lab-host">
          ${labMod ? labMod.render(s, mode, review) : '<div class="card" style="padding:24px;">Loading Visual Lab...</div>'}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 9: STAGE 6 — PRACTICE & GAMES (#/gene-structure-genome/practice)
  // EXACT DNA PRACTICE HUB SHELL PARITY
  // --------------------------------------------------------------------------
  // --------------------------------------------------------------------------
  // ROUTE 9: STAGE 6 — PRACTICE & GAMES (#/gene-structure-genome/practice)
  // EXACT DNA PRACTICE HUB SHELL PARITY + INTERACTIVE GAME ENGINE
  // --------------------------------------------------------------------------
  function renderMiniGeneModelSvg(matchedLocked) {
    matchedLocked = matchedLocked || {};
    var regMatched = !!matchedLocked['p1'];
    var transMatched = !!matchedLocked['p2'];
    var termMatched = !!matchedLocked['p3'];
    var exonMatched = !!matchedLocked['p4'];
    var intronMatched = !!matchedLocked['p5'];
    var count = Object.keys(matchedLocked).length;

    return `
      <div class="gsg-mini-gene-model">
        <div class="gsg-mini-model-title">Mini Gene Architecture Model (${count} / 5 Elements Identified)</div>
        <svg viewBox="0 0 540 80" width="100%" height="80" style="max-width: 600px; display: block; margin: 0 auto;">
          <!-- Central DNA Axis -->
          <line x1="15" y1="40" x2="525" y2="40" stroke="#CBD5E1" stroke-width="4" stroke-linecap="round"/>
          <line x1="15" y1="36" x2="525" y2="36" stroke="#E2E8F0" stroke-width="1.5"/>

          <!-- 1. Regulatory Region (Promoter) -->
          <g class="${regMatched ? 'gsg-pulse-matched' : ''}">
            <rect x="20" y="16" width="105" height="48" rx="8"
              fill="${regMatched ? '#CCFBF1' : '#F1F5F9'}"
              stroke="${regMatched ? '#0D7C7B' : '#94A3B8'}"
              stroke-width="${regMatched ? '2.5' : '1.5'}"
              stroke-dasharray="${regMatched ? 'none' : '4 3'}"/>
            <text x="72" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="${regMatched ? '#0A5E5D' : '#64748B'}">
              ${regMatched ? '✓ Regulatory' : 'Regulatory'}
            </text>
            <text x="72" y="52" text-anchor="middle" font-size="9" fill="${regMatched ? '#0D7C7B' : '#94A3B8'}">
              (Promoter)
            </text>
          </g>

          <!-- 2. Transcribed Region Container -->
          <g class="${transMatched ? 'gsg-pulse-matched' : ''}">
            <rect x="135" y="10" width="270" height="60" rx="8"
              fill="${transMatched ? 'rgba(204, 251, 241, 0.25)' : 'rgba(248, 250, 252, 0.6)'}"
              stroke="${transMatched ? '#0D7C7B' : '#94A3B8'}"
              stroke-width="${transMatched ? '2' : '1'}"
              stroke-dasharray="${transMatched ? 'none' : '4 3'}"/>
            <text x="270" y="22" text-anchor="middle" font-size="9" font-weight="700" fill="${transMatched ? '#0D7C7B' : '#94A3B8'}" letter-spacing="0.05em">
              ${transMatched ? '✓ TRANSCRIBED REGION (RNA COPIED)' : 'TRANSCRIBED REGION'}
            </text>

            <!-- 4. Exon 1 -->
            <rect x="145" y="28" width="60" height="32" rx="5"
              fill="${exonMatched ? '#0D7C7B' : '#E2E8F0'}"
              stroke="${exonMatched ? '#0A5E5D' : '#CBD5E1'}"
              stroke-width="1.5"/>
            <text x="175" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="${exonMatched ? '#FFFFFF' : '#64748B'}">
              ${exonMatched ? '✓ Exon 1' : 'Exon 1'}
            </text>

            <!-- 5. Intron 1 -->
            <rect x="215" y="32" width="50" height="24" rx="4"
              fill="${intronMatched ? '#EDE9FE' : '#F1F5F9'}"
              stroke="${intronMatched ? '#8B5CF6' : '#CBD5E1'}"
              stroke-width="1.5"
              stroke-dasharray="${intronMatched ? 'none' : '3 2'}"/>
            <text x="240" y="47" text-anchor="middle" font-size="9" font-weight="600" fill="${intronMatched ? '#6D28D9' : '#94A3B8'}">
              ${intronMatched ? '✓ Intron' : 'Intron'}
            </text>

            <!-- 4. Exon 2 -->
            <rect x="275" y="28" width="60" height="32" rx="5"
              fill="${exonMatched ? '#0D7C7B' : '#E2E8F0'}"
              stroke="${exonMatched ? '#0A5E5D' : '#CBD5E1'}"
              stroke-width="1.5"/>
            <text x="305" y="48" text-anchor="middle" font-size="10" font-weight="700" fill="${exonMatched ? '#FFFFFF' : '#64748B'}">
              ${exonMatched ? '✓ Exon 2' : 'Exon 2'}
            </text>

            <!-- 5. Intron 2 -->
            <rect x="345" y="32" width="50" height="24" rx="4"
              fill="${intronMatched ? '#EDE9FE' : '#F1F5F9'}"
              stroke="${intronMatched ? '#8B5CF6' : '#CBD5E1'}"
              stroke-width="1.5"
              stroke-dasharray="${intronMatched ? 'none' : '3 2'}"/>
            <text x="370" y="47" text-anchor="middle" font-size="9" font-weight="600" fill="${intronMatched ? '#6D28D9' : '#94A3B8'}">
              ${intronMatched ? '✓ Intron' : 'Intron'}
            </text>
          </g>

          <!-- 3. Termination Region (Terminator) -->
          <g class="${termMatched ? 'gsg-pulse-matched' : ''}">
            <rect x="415" y="16" width="105" height="48" rx="8"
              fill="${termMatched ? '#CCFBF1' : '#F1F5F9'}"
              stroke="${termMatched ? '#0D7C7B' : '#94A3B8'}"
              stroke-width="${termMatched ? '2.5' : '1.5'}"
              stroke-dasharray="${termMatched ? 'none' : '4 3'}"/>
            <text x="467" y="38" text-anchor="middle" font-size="11" font-weight="700" fill="${termMatched ? '#0A5E5D' : '#64748B'}">
              ${termMatched ? '✓ Termination' : 'Termination'}
            </text>
            <text x="467" y="52" text-anchor="middle" font-size="9" fill="${termMatched ? '#0D7C7B' : '#94A3B8'}">
              (Terminator)
            </text>
          </g>
        </svg>
      </div>
    `;
  }

  function renderPracticeHub() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var isImmersion = mode === 'immersion';
    var review = isReviewMode();
    var p = s.practice || {};
    var coreCount = getCorePracticeCount(s);
    var isPracticeDone = coreCount === 3;
    var unresolvedMistakes = (p.mistakes || []).filter(function(m) { return !m.resolved; });

    if (!review && s && s.completedStages && s.completedStages.indexOf('practiceGames') === -1) {
      if (s.currentStage !== 'practiceGames') {
        s.currentStage = 'practiceGames';
        saveTopicState(s);
      }
    }

    if (ui.activePracticeId) {
      return renderActivePracticeActivity(ui.activePracticeId, pkg, s, mode, review);
    }

    // STEP 27E66 CANONICAL SHARED PRACTICE HUB UI DELEGATION
    if (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderPracticeHub === 'function') {
      return window.BioBridgeComponents.renderPracticeHub('gene-structure-genome');
    }

    var cardsMeta = [
      { id: 'genePartMatch', num: '01', cls: 'practice-card-01', done: !!p.genePartMatchCompleted, badge: p.genePartMatchCompleted ? 'COMPLETED ✓' : 'START HERE', badgeCls: p.genePartMatchCompleted ? 'badge-complete-check' : 'badge-start-here', skill: 'Skill: Vocabulary + Structure', level: 'FOUNDATION', time: '≈1 min' },
      { id: 'prokOrEuk', num: '02', cls: 'practice-card-02', done: !!p.prokOrEukCompleted, badge: p.prokOrEukCompleted ? 'COMPLETED ✓' : 'CORE PRACTICE', badgeCls: p.prokOrEukCompleted ? 'badge-complete-check' : 'badge-core', skill: 'Skill: Classification', level: 'FOUNDATION +', time: '≈1 min' },
      { id: 'genomeOrganization', num: '03', cls: 'practice-card-03', done: !!p.genomeOrganizationCompleted, badge: p.genomeOrganizationCompleted ? 'COMPLETED ✓' : 'CORE PRACTICE', badgeCls: p.genomeOrganizationCompleted ? 'badge-complete-check' : 'badge-core', skill: 'Skill: Scale & Order', level: 'INTERMEDIATE', time: '≈1 min' },
      { id: 'spotError', num: '04', cls: 'practice-card-04', done: !!p.spotErrorAttempted, badge: p.spotErrorAttempted ? 'ATTEMPTED ✓' : 'CHALLENGE', badgeCls: p.spotErrorAttempted ? 'badge-complete-check' : 'badge-challenge', skill: 'Skill: Error Detection', level: 'INTERMEDIATE +', time: '≈1 min' },
      { id: 'structureChallenge', num: '05', cls: 'practice-card-05', done: !!p.structureChallengeAttempted, badge: p.structureChallengeAttempted ? 'ATTEMPTED ✓' : 'CHALLENGE', badgeCls: p.structureChallengeAttempted ? 'badge-complete-check' : 'badge-challenge', skill: 'Skill: Scientific Reasoning', level: 'ADVANCED', time: '≈2 min' },
      { id: 'mistakeReview', num: '06', cls: 'practice-card-06', done: !!p.mistakeReviewCompleted, badge: p.mistakeReviewCompleted ? 'COMPLETED ✓' : (unresolvedMistakes.length > 0 ? 'AVAILABLE (' + unresolvedMistakes.length + ')' : 'ADAPTIVE REVIEW'), badgeCls: p.mistakeReviewCompleted ? 'badge-complete-check' : 'badge-adaptive', skill: 'Skill: Reflection + Retrieval', level: 'ADAPTIVE', time: '1–3 min' }
    ];

    var nextActId = !p.genePartMatchCompleted ? 'genePartMatch' : (!p.prokOrEukCompleted ? 'prokOrEuk' : 'genomeOrganization');
    var nextActLabel = !p.genePartMatchCompleted ? 'START GENE PART MATCH →' : (!p.prokOrEukCompleted ? 'CONTINUE TO PROKARYOTE OR EUKARYOTE? →' : 'CONTINUE TO GENOME BUILDER →');

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow('PRACTICE & GAMES HUB', s)}
        ${renderSharedCompactJourneyBar(s, 'practiceGames')}
        ${renderSharedReviewBanner('practiceGames', s)}

        <div class="practice-header-section">
          <h1 class="practice-title">Choose Your Practice Path</h1>
          ${isImmersion ? '' : `<div class="practice-subtitle ${isScaffold ? 'scaffold' : 'bridge'}">Chọn lộ trình luyện tập của bạn</div>`}
          <p class="practice-desc">
            Strengthen your understanding of gene structure, prokaryotic vs eukaryotic genes, and genome organization through short challenges.${isBridge ? ' <span class="practice-desc-vi">Củng cố hiểu biết về cấu trúc gene, nhân sơ – nhân thực và hệ gene qua các thử thách ngắn.</span>' : ''}
          </p>
        </div>

        <div class="practice-path-banner">
          <div class="recommended-path-box">
            <span class="recommended-label" style="${isPracticeDone ? 'color: #15803D;' : ''}">${isPracticeDone ? 'RECOMMENDED' : 'RECOMMENDED PATH'}</span>
            <div class="recommended-flow" style="${isPracticeDone ? 'color: #166534;' : ''}">
              ${isPracticeDone ? 'Core practice complete ✓' : 'Start here <span class="flow-arrow">→</span> Gene Part Match <span class="flow-arrow">→</span> Prokaryote or Eukaryote? <span class="flow-arrow">→</span> Genome Builder'}
            </div>
            <p class="recommended-desc">
              ${isPracticeDone ? 'Optional: Try challenges or review mistakes, then proceed to Explain.' : 'Complete the three core activities first, then choose a challenge or review activity.'}
            </p>
          </div>
          <div class="practice-plan-box">
            <div class="practice-plan-title">YOUR PRACTICE PLAN</div>
            <div class="practice-plan-item"><span>3 Core Activities:</span><strong>${coreCount} / 3 completed ${isPracticeDone ? '✓' : ''}</strong></div>
            <div class="practice-plan-item"><span>2 Optional Challenges:</span><strong>${(Number(!!p.spotErrorAttempted) + Number(!!p.structureChallengeAttempted))} / 2 attempted</strong></div>
            <div class="practice-plan-item"><span>1 Adaptive Review:</span><strong>${p.mistakeReviewCompleted ? 'Completed ✓' : (unresolvedMistakes.length > 0 ? 'Available (' + unresolvedMistakes.length + ')' : 'No mistakes yet')}</strong></div>
            <div class="practice-plan-item"><span>Status:</span><strong style="${isPracticeDone ? 'color: #15803D;' : ''}">${isPracticeDone ? 'Core practice complete ✓' : 'In progress'}</strong></div>
          </div>
        </div>

        <div class="practice-grid">
          ${cardsMeta.map(function(cm) {
            var act = pkg.practice.activities.find(function(a) { return a.id === cm.id; }) || {};
            return `
              <div class="practice-card ${cm.cls}" data-open-practice="${cm.id}" role="button" tabindex="0">
                <div class="practice-card-top">
                  <span class="practice-card-num">${cm.num}</span>
                  <span class="practice-badge ${cm.badgeCls}">${cm.badge}</span>
                </div>
                <div class="practice-card-mid">
                  <div class="practice-card-text">
                    <h3 class="practice-card-title">${act.titleEn}</h3>
                    <p class="practice-card-desc">${act.descEn}${isBridge ? `<span class="practice-card-desc-vi">${act.titleVi}</span>` : ''}</p>
                  </div>
                </div>
                <div class="practice-card-tags">
                  <span class="practice-tag practice-tag-skill">${cm.skill}</span>
                  <span class="practice-tag">${cm.level}</span>
                  <span class="practice-tag">${cm.time}</span>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div class="practice-bottom-action">
          ${isPracticeDone ? `
            <div class="card visual-lab-completion-card" style="margin-bottom: 20px;">
              <div class="completion-top">
                <span class="completion-badge">STAGE 6 COMPLETE ✓</span>
                <div class="completion-stats">3 / 3 CORE ACTIVITIES COMPLETED • FORMATIVE READINESS VERIFIED</div>
                <h2 class="completion-heading">PRACTICE &amp; GAMES COMPLETE ✓</h2>
                <p class="completion-desc">Congratulations! You have completed all 3 core practice activities on Gene Structure &amp; Genome.</p>
              </div>
              <div class="completion-actions" style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
                <a href="#/gene-structure-genome/practice-result${review ? '?review=1' : ''}" class="btn btn-primary btn-lg" id="btn-view-practice-result">VIEW PRACTICE RESULTS →</a>
                <a href="#/gene-structure-genome/explain${review ? '?review=1' : ''}" class="btn btn-secondary btn-lg" id="btn-goto-explain">CONTINUE TO EXPLAIN →</a>
              </div>
            </div>
          ` : `
            <button type="button" class="btn btn-primary btn-practice-primary" data-open-practice="${nextActId}">${nextActLabel}</button>
          `}
        </div>
      </div>
    `;
  }

  function renderActivePracticeActivity(actId, pkg, s, mode, review) {
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var isImmersion = mode === 'immersion';
    var act = pkg.practice.activities.find(function(a) { return a.id === actId; });
    if (!act) return renderPracticeHub();

    var activities = pkg.practice.activities;
    var actIdx = activities.indexOf(act);
    var actNum = String(actIdx >= 0 ? actIdx + 1 : 1).padStart(2, '0');
    var badgeText = act.core ? 'CORE PRACTICE' : (act.adaptive ? 'ADAPTIVE REVIEW' : 'CHALLENGE');
    var badgeCls = act.core ? 'badge-core' : (act.adaptive ? 'badge-adaptive' : 'badge-challenge');

    var bodyHtml = '';

    // ------------------------------------------------------------------------
    // ACTIVITY 01: GENE PART MATCH (Matching Game with Immediate Feedback)
    // ------------------------------------------------------------------------
    if (actId === 'genePartMatch') {
      var pairs = act.pairs;
      if (!ui.matchShuffledRight) {
        ui.matchShuffledRight = [pairs[2], pairs[0], pairs[4], pairs[1], pairs[3]];
      }
      var matchedCount = Object.keys(ui.matchLocked || {}).length;
      var allMatched = matchedCount === pairs.length;

      bodyHtml = `
        <div class="enzyme-match-wrapper">
          <p class="enzyme-match-instruction">
            Click a gene component or region on the left, then click its matching biological role on the right.${isBridge ? '<br><span style="color: #0D7C7B; font-style: italic; font-size: 13px;">Nhấp vào vùng hoặc thành phần gene ở cột trái, sau đó nhấp vào vai trò sinh học tương ứng ở cột phải.</span>' : ''}
          </p>

          ${renderMiniGeneModelSvg(ui.matchLocked)}

          <div class="ll-progress-bar-wrap" style="margin-bottom: 16px;">
            <span>Gene Part Matching Progress:</span>
            <span><strong>${matchedCount} / ${pairs.length} matched</strong></span>
          </div>

          ${ui.matchFeedback ? `
            <div class="match-feedback-bar ${ui.matchFeedback.ok ? 'success' : 'error'}">
              ${ui.matchFeedback.msg}
            </div>
          ` : ''}

          <div class="enzyme-match-columns">
            <!-- Left Column: Components -->
            <div class="match-list">
              <div style="font-size: 13px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 4px; text-transform: uppercase;">
                Gene Components &amp; Regions
              </div>
              ${pairs.map(function(p) {
                var isMatched = !!(ui.matchLocked && ui.matchLocked[p.id]);
                var isSelected = ui.matchLeftSelected === p.id;
                return `
                  <button type="button" class="match-item-btn ${isMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}" data-match-left="${p.id}" ${isMatched ? 'disabled' : ''}>
                    <span>${p.left}${isBridge ? ` <small style="font-size: 12px; color: #64748B;">(${p.leftVi})</small>` : ''}</span>
                    <span>${isMatched ? '✓' : (isSelected ? '●' : '→')}</span>
                  </button>
                `;
              }).join('')}
            </div>

            <!-- Right Column: Biological Roles -->
            <div class="match-list">
              <div style="font-size: 13px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 4px; text-transform: uppercase;">
                Biological Roles &amp; Definitions
              </div>
              ${ui.matchShuffledRight.map(function(r) {
                var isTargetMatched = !!(ui.matchLocked && ui.matchLocked[r.id]);
                var isShake = ui.matchShakeRight === r.id;
                return `
                  <button type="button" class="match-target-btn ${isTargetMatched ? 'matched' : ''} ${isShake ? 'gsg-shake' : ''}" data-match-right="${r.id}" ${isTargetMatched ? 'disabled' : ''}>
                    <div>
                      <div style="font-size: 14px;">${r.right}</div>
                      ${!isImmersion && r.rightVi ? `<div class="match-role-vi ${isScaffold ? 'scaffold' : 'bridge'}" style="font-size: 12px; color: #64748B; margin-top: 3px;">${r.rightVi}</div>` : ''}
                    </div>
                    <span>${isTargetMatched ? '✓ Matched' : 'Pair'}</span>
                  </button>
                `;
              }).join('')}
            </div>
          </div>

          ${allMatched ? `
            <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 22px; border-radius: 14px; text-align: center; margin-top: 20px;">
              <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">GENE PART MATCH COMPLETE ✓</div>
              <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
                You have correctly matched Regulatory Region, Transcribed Region, Termination Region, Exon, and Intron to their precise scientific roles.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Bạn đã ghép đúng cả 5 vùng và thành phần cấu trúc gene với vai trò khoa học chuẩn xác.</span>' : ''}
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <button type="button" class="btn btn-primary" data-open-practice="prokOrEuk">NEXT: PROKARYOTE OR EUKARYOTE? →</button>
                <button type="button" class="btn btn-secondary" id="btn-gsg-retry-match">PRACTICE AGAIN</button>
                <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">BACK TO PRACTICE HUB</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // ACTIVITY 02: PROKARYOTE OR EUKARYOTE? (Classification Game)
    // ------------------------------------------------------------------------
    else if (actId === 'prokOrEuk') {
      var cards = act.cards;
      var doneMap = ui.classifyDone || {};
      var verifiedCount = cards.filter(function(c) { return doneMap[c.id]; }).length;
      var allVerified = verifiedCount === cards.length;

      bodyHtml = `
        <div class="leading-lagging-wrapper">
          <p class="enzyme-match-instruction">
            Classify each architectural feature as Typical Prokaryotic Gene or Typical Eukaryotic Gene:${isBridge ? '<br><span style="color: #0D7C7B; font-style: italic; font-size: 13px;">Phân loại từng đặc điểm cấu trúc vào nhóm Nhân sơ điển hình hoặc Nhân thực điển hình:</span>' : ''}
          </p>

          <div class="ll-progress-bar-wrap" style="margin-bottom: 18px;">
            <span>Classification Progress:</span>
            <span><strong>${verifiedCount} / ${cards.length} verified</strong></span>
          </div>

          <div style="display: flex; flex-direction: column; gap: 16px; margin-bottom: 24px;">
            ${cards.map(function(c, idx) {
              var isDone = !!doneMap[c.id];
              var pick = ui.classifyChoice && ui.classifyChoice[c.id];
              var isWrongChoice = pick && pick !== c.answer && !isDone;
              var isShaking = ui.classifyShake === c.id;

              return `
                <div class="card ${isShaking ? 'gsg-shake' : ''}" style="padding: 18px 22px; border: 1.5px solid ${isDone ? '#86EFAC' : (isWrongChoice ? '#FCA5A5' : 'var(--color-border-neutral)')}; background: ${isDone ? '#F0FDF4' : (isWrongChoice ? '#FFF5F5' : '#FFFFFF')}; border-radius: 12px;">
                  <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px; gap: 10px;">
                    <span style="font-size: 15.5px; font-weight: 700; color: var(--color-text-main);">
                      ${idx + 1}. ${c.textEn}
                      ${isBridge ? `<div style="font-size: 12.5px; color: #64748B; font-weight: 500; margin-top: 4px;">${c.textVi}</div>` : ''}
                    </span>
                    ${isDone ? `<span style="color: #15803D; font-weight: 700; font-size: 13px; white-space: nowrap;">✓ Verified</span>` : (isWrongChoice ? `<span style="color: #DC2626; font-weight: 700; font-size: 13px; white-space: nowrap;">✗ Try again</span>` : '')}
                  </div>

                  <div class="ll-button-group" style="margin-bottom: 0;">
                    <button type="button" class="btn-classify btn-classify-leading ${pick === 'prokaryotic' ? (c.answer === 'prokaryotic' ? 'correct' : 'incorrect') : ''}" data-cl-card="${c.id}" data-cl-val="prokaryotic" ${isDone ? 'disabled' : ''}>
                      PROKARYOTIC GENE
                    </button>
                    <button type="button" class="btn-classify btn-classify-lagging ${pick === 'eukaryotic' ? (c.answer === 'eukaryotic' ? 'correct' : 'incorrect') : ''}" data-cl-card="${c.id}" data-cl-val="eukaryotic" ${isDone ? 'disabled' : ''}>
                      EUKARYOTIC GENE
                    </button>
                  </div>

                  ${isDone ? `
                    <div style="font-size: 13px; color: #166534; margin-top: 10px; line-height: 1.35; font-weight: 600;">
                      ✓ ${c.answer === 'prokaryotic' ? 'Typical prokaryotic architecture' : 'Typical eukaryotic architecture'}: continuous vs mosaic structure with exons/introns.
                    </div>
                  ` : (isWrongChoice ? `
                    <div style="font-size: 13px; color: #991B1B; margin-top: 10px; line-height: 1.35; font-weight: 500;">
                      Notice the wording: many prokaryotic protein-coding genes are continuous, whereas many eukaryotic genes are split into exons and introns.
                    </div>
                  ` : '')}
                </div>
              `;
            }).join('')}
          </div>

          ${allVerified ? `
            <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 22px; border-radius: 14px; text-align: center; margin-top: 20px;">
              <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">PROKARYOTE OR EUKARYOTE COMPLETE ✓</div>
              <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
                Excellent! You correctly distinguished continuous prokaryotic genes from mosaic eukaryotic genes with exons and introns.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Xuất sắc! Bạn đã phân biệt chính xác cấu trúc gene nhân sơ liên tục và gene nhân thực phân mảnh có exon/intron.</span>' : ''}
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <button type="button" class="btn btn-primary" data-open-practice="genomeOrganization">NEXT: GENOME BUILDER →</button>
                <button type="button" class="btn btn-secondary" id="btn-gsg-retry-classify">PRACTICE AGAIN</button>
                <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">BACK TO PRACTICE HUB</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // ACTIVITY 03: GENOME BUILDER (Sequencing / Hierarchy Scale)
    // ------------------------------------------------------------------------
    else if (actId === 'genomeOrganization') {
      var round = act.rounds[ui.seqRoundIdx] || act.rounds[0];
      if (!ui.seqCurrentOrder || ui.seqCurrentRoundId !== round.id) {
        ui.seqCurrentOrder = round.items.slice();
        ui.seqCurrentRoundId = round.id;
      }
      var isRoundVerified = !!(ui.seqRoundDone && ui.seqRoundDone[round.id]);
      var allRoundsDone = act.rounds.every(function(r) { return ui.seqRoundDone && ui.seqRoundDone[r.id]; });

      bodyHtml = `
        <div class="sequence-builder-wrapper">
          <div class="diagnostic-q-stepper" style="margin-bottom: 16px;">
            ${act.rounds.map(function(r, idx) {
              return `<button type="button" class="stepper-tab ${idx === ui.seqRoundIdx ? 'active' : ''} ${ui.seqRoundDone && ui.seqRoundDone[r.id] ? 'completed' : ''}" data-seq-round="${idx}">Round ${idx + 1}: ${idx === 0 ? 'Hierarchy Scale' : 'General Gene Regions'} ${ui.seqRoundDone && ui.seqRoundDone[r.id] ? '✓' : ''}</button>`;
            }).join('')}
          </div>

          <p class="enzyme-match-instruction">
            ${round.promptEn}${isBridge ? `<br><span style="color: #0D7C7B; font-style: italic; font-size: 13px;">${round.promptVi}</span>` : ''}
          </p>

          ${ui.seqFeedback ? `
            <div class="match-feedback-bar ${ui.seqFeedback.ok ? 'success' : 'error'}">
              ${ui.seqFeedback.msg}
            </div>
          ` : ''}

          <div class="sequence-list">
            ${ui.seqCurrentOrder.map(function(step, idx) {
              return `
                <div class="sequence-item ${isRoundVerified ? 'correct-pos' : ''}">
                  <div class="sequence-item-left">
                    <span class="sequence-badge-num">${idx + 1}</span>
                    <span class="sequence-item-text">
                      ${step.label}
                      ${isBridge && step.labelVi ? `<small style="font-size: 12px; color: #64748B; margin-left: 6px;">(${step.labelVi})</small>` : ''}
                    </span>
                  </div>
                  <div class="sequence-item-controls">
                    <button type="button" class="btn-seq-move" data-seq-move="up" data-seq-idx="${idx}" ${idx === 0 || isRoundVerified ? 'disabled' : ''} aria-label="Move up">▲</button>
                    <button type="button" class="btn-seq-move" data-seq-move="down" data-seq-idx="${idx}" ${idx === ui.seqCurrentOrder.length - 1 || isRoundVerified ? 'disabled' : ''} aria-label="Move down">▼</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-bottom: 16px;">
            <button type="button" class="btn btn-primary btn-lg" id="btn-gsg-check-seq" ${isRoundVerified ? 'disabled' : ''}>
              ${isRoundVerified ? 'ORDER VERIFIED ✓' : 'CHECK SCIENTIFIC ORDER'}
            </button>
            <button type="button" class="btn btn-secondary" id="btn-gsg-reset-seq" ${isRoundVerified ? 'disabled' : ''}>
              RESET ORDER
            </button>
            <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">
              Back to Hub
            </button>
          </div>

          ${isRoundVerified && ui.seqRoundIdx === 0 && !allRoundsDone ? `
            <div class="card" style="background: #F0FDF4; border: 1.5px solid #86EFAC; padding: 18px; border-radius: 12px; text-align: center; margin-top: 14px;">
              <div style="font-size: 15px; font-weight: 700; color: #166534; margin-bottom: 6px;">ROUND 1 VERIFIED: BIOLOGICAL HIERARCHY SCALE ✓</div>
              <p style="font-size: 13.5px; color: #15803D; margin-bottom: 12px;">
                Exon (coding part) &lt; Gene (functional DNA region) &lt; Chromosome (packages long DNA with many genes) &lt; Genome (complete genetic material).
              </p>
              <button type="button" class="btn btn-primary" id="btn-gsg-next-seq-round">CONTINUE TO ROUND 2: 3 GENERAL GENE REGIONS →</button>
            </div>
          ` : ''}

          ${allRoundsDone ? `
            <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 24px; border-radius: 14px; text-align: center; margin-top: 24px;">
              <div style="font-size: 20px; font-weight: 800; color: #166534; margin-bottom: 6px;">GENOME BUILDER COMPLETE ✓</div>
              <div style="font-size: 15px; font-weight: 700; color: #15803D; margin-bottom: 8px;">3 / 3 CORE ACTIVITIES COMPLETED • STAGE 6 COMPLETE</div>
              <p style="font-size: 14px; color: #166534; max-width: 680px; margin: 0 auto 18px auto;">
                Congratulations! You sequenced the complete biological hierarchy and 3-region gene architecture with 100% scientific accuracy. Your progress has advanced to 82%!${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Chúc mừng! Bạn đã sắp xếp đúng toàn bộ thang tổ chức sinh học và trật tự 3 vùng của gene với độ chính xác tuyệt đối. Tiến độ đạt 82%!</span>' : ''}
              </p>
              <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                <a href="#/gene-structure-genome/practice-result${review ? '?review=1' : ''}" class="btn btn-primary btn-lg" id="btn-seq-view-results">VIEW PRACTICE RESULTS →</a>
                <button type="button" class="btn btn-secondary btn-lg" id="btn-gsg-retry-seq">PRACTICE AGAIN</button>
                <button type="button" class="btn btn-secondary btn-lg btn-back-hub-inline" id="btn-practice-back-hub">BACK TO PRACTICE HUB</button>
              </div>
            </div>
          ` : ''}
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // ACTIVITY 04: SPOT THE ERROR (Challenge)
    // ------------------------------------------------------------------------
    else if (actId === 'spotError') {
      var showVi = mode !== 'immersion';
      bodyHtml = `
        <div class="challenge-box gsg-spot-error-box">
          <p class="enzyme-match-instruction gsg-spot-instruction">
            Critique each scientific statement below. Spot the scientific error and choose the accurate scientific critique:
            ${showVi ? '<span class="gsg-spot-instruction-vi">Đánh giá từng phát biểu khoa học: Chỉ ra lỗi sai và chọn nhận định khoa học chuẩn xác:</span>' : ''}
          </p>

          <div class="gsg-spot-statements-list">
            ${act.questions.map(function(q, qIdx) {
              var userChoice = ui.spotAnswers && ui.spotAnswers[q.id];
              var hasAnswered = typeof userChoice === 'number';
              var isCorrectChoice = hasAnswered && userChoice === q.correctIndex;

              return `
                <div class="card gsg-spot-card ${hasAnswered ? (isCorrectChoice ? 'is-correct' : 'is-incorrect') : ''}">
                  <div class="gsg-spot-stmt-header">
                    <span class="gsg-spot-stmt-badge">Statement ${qIdx + 1}</span>
                    <div class="gsg-spot-stmt-en">“${q.statementEn}”</div>
                    ${(showVi && q.statementVi) ? `<div class="gsg-spot-stmt-vi">“${q.statementVi}”</div>` : ''}
                  </div>

                  <div class="gsg-spot-options-list" role="group" aria-label="Statement ${qIdx + 1} options">
                    ${q.options.map(function(o, oIdx) {
                      var isPicked = userChoice === oIdx;
                      var isCorrectOpt = oIdx === q.correctIndex;
                      var cls = '';
                      if (hasAnswered) {
                        if (isPicked) {
                          cls = isCorrectOpt ? 'choice-correct is-picked' : 'choice-incorrect is-picked';
                        }
                      }
                      var letter = String.fromCharCode(65 + oIdx);

                      return `
                        <button type="button" 
                                class="btn-choice-neutral btn-spot-choice gsg-spot-opt-btn ${cls}" 
                                data-opt-act="spotError" 
                                data-opt-q="${q.id}" 
                                data-opt-idx="${oIdx}">
                          <span class="gsg-spot-marker" aria-hidden="true">${letter}</span>
                          <span class="gsg-spot-opt-content">
                            <span class="gsg-spot-opt-en">${o.textEn}</span>
                            ${(showVi && o.textVi) ? `<span class="gsg-spot-opt-vi">${o.textVi}</span>` : ''}
                          </span>
                        </button>
                      `;
                    }).join('')}
                  </div>

                  ${hasAnswered ? `
                    <div class="gsg-spot-feedback-box ${isCorrectChoice ? 'feedback-correct' : 'feedback-incorrect'}">
                      <div class="gsg-spot-feedback-title">
                        ${isCorrectChoice ? '✓ Correct scientific critique!' : '✗ Scientific correction needed:'}
                      </div>
                      <div class="gsg-spot-feedback-desc">
                        ${isCorrectChoice 
                          ? (qIdx === 0 
                              ? 'Some genes produce functional RNAs rather than proteins. The transcribed region may also contain non-coding sequences such as introns.' 
                              : 'A genome is the complete genetic material, not a single chromosome. Many eukaryotic genes contain introns, but not all.')
                          : (qIdx === 0 
                              ? 'Notice the scientific rule: some genes code for functional RNA (not protein), and transcribed regions can include non-coding sequences like introns.' 
                              : 'Notice the scientific rule: a genome includes all chromosomes plus organelle DNA, and not 100% of eukaryotic genes contain introns.')
                        }
                        ${showVi ? `
                          <div class="gsg-spot-feedback-desc-vi">
                            ${isCorrectChoice 
                              ? (qIdx === 0 
                                  ? 'Một số gene tạo RNA chức năng thay vì protein. Vùng được phiên mã cũng có thể chứa các trình tự không mã hóa như intron.' 
                                  : 'Hệ gene là toàn bộ vật chất di truyền, không phải một nhiễm sắc thể đơn lẻ. Nhiều gene nhân thực có intron, nhưng không phải tất cả.')
                              : (qIdx === 0 
                                  ? 'Lưu ý quy tắc khoa học: một số gene mã hóa RNA chức năng (không tạo protein), và vùng được phiên mã có thể chứa các trình tự không mã hóa như intron.' 
                                  : 'Lưu ý quy tắc khoa học: hệ gene bao gồm toàn bộ các nhiễm sắc thể và DNA bào quan, và không phải 100% gene nhân thực đều có intron.')
                            }
                          </div>
                        ` : ''}
                      </div>
                    </div>
                  ` : ''}
                </div>
              `;
            }).join('')}
          </div>

          <div style="display: flex; justify-content: center; gap: 12px;">
            <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">← Back to Practice Hub</button>
          </div>
        </div>
      `;
    }

    // ------------------------------------------------------------------------
    // ACTIVITY 05: GENE STRUCTURE CHALLENGE (2-Step Progressive Model)
    // ------------------------------------------------------------------------
    else if (actId === 'structureChallenge') {
      var currentStep = ui.challengeStep || 1;
      var step1Data = act.step1 || {
        slots: [
          { id: 'slot-zone-a', target: 'regulatoryRegion', zoneLabel: 'Zone A', zoneDesc: 'Upstream Region (Before transcription start; controls initiation)', zoneDescVi: 'Vùng đầu 5\' Upstream (Trước vị trí khởi đầu; điều hòa khởi động phiên mã)' },
          { id: 'slot-zone-b', target: 'transcribedRegion', zoneLabel: 'Zone B', zoneDesc: 'Central Region (Copied into RNA transcript)', zoneDescVi: 'Vùng Trung tâm (Được phiên mã thành phân tử RNA)' },
          { id: 'slot-zone-c', target: 'terminationRegion', zoneLabel: 'Zone C', zoneDesc: 'Downstream Region (Signals the end of transcription)', zoneDescVi: 'Vùng cuối 3\' Downstream (Báo hiệu kết thúc phiên mã)' }
        ],
        labels: [
          { id: 'regulatoryRegion', text: 'Regulatory Region', textVi: 'Vùng điều hòa' },
          { id: 'transcribedRegion', text: 'Transcribed Region', textVi: 'Vùng được phiên mã' },
          { id: 'terminationRegion', text: 'Termination Region', textVi: 'Vùng kết thúc' }
        ]
      };
      var step2Data = act.step2 || {
        slots: [
          { id: 'slot-seg-1', target: 'exon', segType: 'block', segLabel: 'Segment 1 (Block)', segDesc: 'Retained in mature RNA after processing', segDescVi: 'Được giữ lại trong RNA trưởng thành sau hoàn thiện' },
          { id: 'slot-seg-2', target: 'intron', segType: 'connector', segLabel: 'Segment 2 (Intervening)', segDesc: 'Intervening sequence removed during splicing', segDescVi: 'Đoạn xen kẽ bị cắt bỏ trong quá trình hoàn thiện' },
          { id: 'slot-seg-3', target: 'exon', segType: 'block', segLabel: 'Segment 3 (Block)', segDesc: 'Retained in mature RNA after processing', segDescVi: 'Được giữ lại trong RNA trưởng thành sau hoàn thiện' },
          { id: 'slot-seg-4', target: 'intron', segType: 'connector', segLabel: 'Segment 4 (Intervening)', segDesc: 'Intervening sequence removed during splicing', segDescVi: 'Đoạn xen kẽ bị cắt bỏ trong quá trình hoàn thiện' },
          { id: 'slot-seg-5', target: 'exon', segType: 'block', segLabel: 'Segment 5 (Block)', segDesc: 'Retained in mature RNA after processing', segDescVi: 'Được giữ lại trong RNA trưởng thành sau hoàn thiện' }
        ],
        labels: [
          { id: 'exon', text: 'Exon', textVi: 'Đoạn Exon' },
          { id: 'intron', text: 'Intron', textVi: 'Đoạn Intron' }
        ]
      };

      var step1Placed = ui.challengeStep1Placed || {};
      var step2Placed = ui.challengeStep2Placed || {};
      var step1Count = Object.keys(step1Placed).length;
      var step2Count = Object.keys(step2Placed).length;
      var isStep1Done = step1Count === 3;
      var isStep2Done = step2Count === 5;

      if (currentStep === 1) {
        bodyHtml = `
          <div class="challenge-box">
            <div class="gsg-challenge-hierarchy-banner">
              <span class="hierarchy-pill active">Step 1: General Gene Architecture (3 Major Regions)</span>
              <span class="hierarchy-arrow">→</span>
              <span class="hierarchy-pill">Step 2: Typical Eukaryotic Gene (Mosaic Zoom-In)</span>
            </div>

            <p class="enzyme-match-instruction">
              Place the 3 fundamental gene regions onto the unlabeled model based on their position and role:${isBridge ? '<br><span style="color: #0D7C7B; font-style: italic; font-size: 13px;">Gắn đúng 3 vùng chức năng chính lên mô hình gene chưa có nhãn dựa theo vị trí và vai trò:</span>' : ''}
            </p>

            <div class="ll-progress-bar-wrap" style="margin-bottom: 16px;">
              <span>General Gene Placement:</span>
              <span><strong>${step1Count} / 3 placed ${isStep1Done ? '✓' : ''}</strong></span>
            </div>

            ${ui.challengeFeedback ? `
              <div class="match-feedback-bar ${ui.challengeFeedback.ok ? 'success' : 'error'}">
                ${ui.challengeFeedback.msg}
              </div>
            ` : ''}

            <!-- Step 1: Linear Gene Model with 3 Target Zones -->
            <div class="gsg-challenge-board">
              <div style="font-size: 12px; font-weight: 800; color: var(--brand-primary); text-transform: uppercase; margin-bottom: 14px; text-align: center;">
                Linear Gene Model (Transcription Direction 5' → 3')
              </div>

              <div class="gsg-linear-model-wrap">
                <div class="gsg-dna-track-container">
                  <div class="gsg-dna-end-label">5' Upstream</div>
                  <div class="gsg-challenge-slots-row gsg-step1-slots" style="flex: 1; margin-bottom: 0;">
                    ${step1Data.slots.map(function(s) {
                      var isFilled = !!step1Placed[s.id];
                      var placedLabelId = step1Placed[s.id];
                      var matchedLbl = step1Data.labels.find(function(l) { return l.id === placedLabelId; });
                      var isShaking = ui.challengeShakeSlot === s.id;

                      return `
                        <div class="gsg-target-zone-card ${isFilled ? 'is-filled' : ''} ${isShaking ? 'gsg-shake' : ''}" data-challenge-slot="${s.id}">
                          <div class="gsg-zone-id-pill">${s.zoneLabel}</div>
                          <div class="gsg-zone-cue-text">${isBridge && s.zoneDescVi ? s.zoneDescVi : s.zoneDesc}</div>
                          <div class="gsg-zone-status-text">
                            ${isFilled ? `✓ ${matchedLbl ? matchedLbl.text : 'Placed'}` : '<span class="placeholder-text">? [ Click to Place ]</span>'}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>
                  <div class="gsg-dna-end-label">3' Downstream</div>
                </div>
              </div>

              <!-- Labels Tray for Step 1 -->
              <div style="margin-top: 18px; border-top: 1px dashed #CBD5E1; padding-top: 14px; text-align: center;">
                <div style="font-size: 11.5px; font-weight: 700; color: #475569; margin-bottom: 8px; text-transform: uppercase;">
                  Available Labels (Click to Select):
                </div>
                <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
                  ${step1Data.labels.map(function(lbl) {
                    var isUsed = Object.values(step1Placed).indexOf(lbl.id) !== -1;
                    var isSelected = ui.challengeSelectedLabel === lbl.id;
                    return `
                      <button type="button" class="btn btn-sm ${isSelected ? 'btn-primary' : (isUsed ? 'btn-secondary' : 'btn-outline')}" data-challenge-label="${lbl.id}" ${isUsed ? 'disabled' : ''}>
                        ${lbl.text} ${isUsed ? '✓' : (isSelected ? '●' : '')}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <!-- Action Bar Step 1 -->
            <div class="gsg-challenge-action-bar">
              <div class="gsg-challenge-actions-left">
                <button type="button" class="btn btn-secondary btn-sm" id="btn-challenge-reset-step">↺ Reset Step</button>
                <button type="button" class="btn btn-outline btn-sm" id="btn-challenge-need-hint">💡 Need Hint</button>
              </div>
              <div class="gsg-challenge-actions-right">
                <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">← Back to Practice Hub</button>
                <button type="button" class="btn btn-primary btn-sm" id="btn-challenge-next-step" ${isStep1Done ? '' : 'disabled'}>
                  Next Step →
                </button>
              </div>
            </div>

            ${ui.challengeShowHint ? `
              <div class="gsg-challenge-hint-box">
                <strong>💡 Scientific Hint:</strong> Think about which region comes before the DNA sequence that is transcribed (at the 5' upstream end). Promoter sequences that guide RNA polymerase are located in the regulatory region.
                ${isBridge ? '<div style="margin-top: 4px; font-style: italic;">Gợi ý: Hãy nghĩ xem vùng nào nằm phía trước (đầu 5\' upstream) đoạn DNA được phiên mã. Trình tự promoter giúp enzyme RNA polymerase bám vào nằm trong vùng điều hòa.</div>' : ''}
              </div>
            ` : ''}

            ${isStep1Done ? `
              <div class="match-feedback-bar success" style="margin-top: 14px;">
                ✓ General gene structure completed! All 3 major regions placed accurately. Click "Next Step →" to explore the internal eukaryotic architecture.
              </div>
            ` : ''}
          </div>
        `;
      } else {
        // Step 2: Typical Eukaryotic Gene (Transcribed Region Zoom-In)
        bodyHtml = `
          <div class="challenge-box">
            <div class="gsg-challenge-hierarchy-banner">
              <span class="hierarchy-pill">Step 1: General Gene Structure ✓</span>
              <span class="hierarchy-arrow">→</span>
              <span class="hierarchy-pill active">Step 2: Typical Eukaryotic Gene (Transcribed Region Zoom-In)</span>
            </div>

            <p class="enzyme-match-instruction">
              Zoom into the Transcribed Region. Identify the expressed blocks (Exons) and intervening segments (Introns):${isBridge ? '<br><span style="color: #0D7C7B; font-style: italic; font-size: 13px;">Phóng to vùng được phiên mã: Nhận diện các đoạn biểu hiện (Exon) và các đoạn xen kẽ (Intron):</span>' : ''}
            </p>

            <div class="ll-progress-bar-wrap" style="margin-bottom: 16px;">
              <span>Eukaryotic Mosaic Architecture:</span>
              <span><strong>${step2Count} / 5 identified ${isStep2Done ? '✓' : ''}</strong></span>
            </div>

            ${ui.challengeFeedback ? `
              <div class="match-feedback-bar ${ui.challengeFeedback.ok ? 'success' : 'error'}">
                ${ui.challengeFeedback.msg}
              </div>
            ` : ''}

            <!-- Diagram: Eukaryotic Zoom-In -->
            <div class="gsg-challenge-board gsg-step2-board">
              <div class="gsg-euk-zoom-title">
                🔍 Transcribed Region Internal Architecture (Typical Mosaic Eukaryotic Gene)
              </div>

              <div class="gsg-euk-segments-flex">
                ${step2Data.slots.map(function(s) {
                  var isFilled = !!step2Placed[s.id];
                  var placedLabelId = step2Placed[s.id];
                  var matchedLbl = step2Data.labels.find(function(l) { return l.id === placedLabelId; });
                  var isShaking = ui.challengeShakeSlot === s.id;
                  var isBlock = s.segType === 'block';

                  return `
                    <div class="gsg-euk-segment-slot ${isBlock ? 'seg-block' : 'seg-connector'} ${isFilled ? 'is-filled' : ''} ${isShaking ? 'gsg-shake' : ''}" data-challenge-slot="${s.id}">
                      <div class="gsg-seg-shape-badge">${isBlock ? '▰ ' + s.segLabel : '── ' + s.segLabel}</div>
                      <div class="gsg-seg-cue-text">${isBridge && s.segDescVi ? s.segDescVi : s.segDesc}</div>
                      <div class="gsg-seg-status-text">
                        ${isFilled ? `✓ ${matchedLbl ? matchedLbl.text : 'Placed'}` : '<span class="placeholder-text">? [ Click to Identify ]</span>'}
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>

              <!-- Labels Tray for Step 2 -->
              <div style="margin-top: 18px; border-top: 1px dashed #CBD5E1; padding-top: 14px; text-align: center;">
                <div style="font-size: 11.5px; font-weight: 700; color: #475569; margin-bottom: 8px; text-transform: uppercase;">
                  Available Labels (Click a label, then click target segments):
                </div>
                <div style="display: flex; gap: 8px; justify-content: center; flex-wrap: wrap;">
                  ${step2Data.labels.map(function(lbl) {
                    var isSelected = ui.challengeSelectedLabel === lbl.id;
                    return `
                      <button type="button" class="btn btn-sm ${isSelected ? 'btn-primary' : 'btn-outline'}" data-challenge-label="${lbl.id}">
                        ${lbl.text} ${isSelected ? '●' : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <!-- Action Bar Step 2 -->
            <div class="gsg-challenge-action-bar">
              <div class="gsg-challenge-actions-left">
                <button type="button" class="btn btn-secondary btn-sm" id="btn-challenge-prev-step">← Previous Step</button>
                <button type="button" class="btn btn-secondary btn-sm" id="btn-challenge-reset-step">↺ Reset Step</button>
                <button type="button" class="btn btn-outline btn-sm" id="btn-challenge-need-hint">💡 Need Hint</button>
              </div>
              <div class="gsg-challenge-actions-right">
                <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">Back to Practice Hub</button>
              </div>
            </div>

            ${ui.challengeShowHint ? `
              <div class="gsg-challenge-hint-box">
                <strong>💡 Scientific Hint:</strong> Exons are coding sequences retained in mature mRNA after splicing; introns are intervening sequences removed during RNA processing. Remember that many eukaryotic genes have split coding regions.
                ${isBridge ? '<div style="margin-top: 4px; font-style: italic;">Gợi ý: Exon là các đoạn giữ lại trong mRNA trưởng thành sau hoàn thiện; intron là các đoạn xen kẽ bị cắt bỏ khi hoàn thiện RNA.</div>' : ''}
              </div>
            ` : ''}

            ${isStep2Done ? `
              <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 22px; border-radius: 14px; text-align: center; margin-top: 20px;">
                <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">GENE STRUCTURE CHALLENGE COMPLETE ✓</div>
                <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
                  Outstanding! You accurately reconstructed the general 3-region gene architecture and distinguished the mosaic exon-intron organization of a typical eukaryotic gene.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Tuyệt vời! Bạn đã hoàn thành mô hình cấu trúc 3 vùng chung và phân biệt chính xác kiến trúc phân mảnh exon-intron của gene nhân thực.</span>' : ''}
                </p>
                <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-challenge-prev-step">← PREVIOUS STEP</button>
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-gsg-retry-challenge">PRACTICE AGAIN</button>
                  <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">BACK TO PRACTICE HUB</button>
                  <a href="#/gene-structure-genome/explain${review ? '?review=1' : ''}" class="btn btn-primary btn-sm">CONTINUE TO EXPLAIN →</a>
                </div>
              </div>
            ` : ''}
          </div>
        `;
      }
    }

    // ------------------------------------------------------------------------
    // ACTIVITY 06: MISTAKE REVIEW (Adaptive Retrieval)
    // ------------------------------------------------------------------------
    else if (actId === 'mistakeReview') {
      var unresolved = (s.practice.mistakes || []).filter(function(m) { return !m.resolved; });

      bodyHtml = `
        <div class="challenge-box">
          <p class="enzyme-match-instruction">
            Review and strengthen concepts you missed during practice challenges:${isBridge ? '<br><span style="color: #0D7C7B; font-style: italic; font-size: 13px;">Ôn lại và củng cố các khái niệm bạn chưa trả lời đúng trong quá trình luyện tập:</span>' : ''}
          </p>

          ${unresolved.length === 0 ? `
            <div class="card" style="background: #F0FDF4; border: 1.5px solid #86EFAC; border-radius: 14px; padding: 24px; text-align: center; margin-bottom: 20px;">
              <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 8px;">NO UNRESOLVED MISTAKES ✓</div>
              <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
                Great job! You have answered all practice activities accurately or already resolved prior mistakes.
              </p>
              <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">← Back to Practice Hub</button>
            </div>
          ` : `
            <div style="display: flex; flex-direction: column; gap: 18px; margin-bottom: 24px;">
              ${unresolved.map(function(m) {
                var card = pkg.practice.mistakeCards[m.conceptId] || pkg.practice.mistakeCards.geneConcept;
                var pick = ui.mistakeAnswers && ui.mistakeAnswers[m.conceptId];
                var hasAnswered = typeof pick === 'number';
                var isOk = hasAnswered && pick === card.correctIndex;

                return `
                  <div class="card" style="padding: 20px; border: 1.5px solid ${hasAnswered ? (isOk ? '#86EFAC' : '#FCA5A5') : '#E2E8F0'}; background: ${hasAnswered ? (isOk ? '#F0FDF4' : '#FFF5F5') : '#FFFFFF'}; border-radius: 12px;">
                    <div style="font-size: 11.5px; font-weight: 800; color: var(--brand-primary); text-transform: uppercase; margin-bottom: 6px;">
                      Target Concept: ${card.titleEn}
                    </div>
                    <div class="diagnostic-q-prompt-en" style="font-size: 15.5px; font-weight: 700; margin-bottom: 12px;">
                      ${card.questionEn}
                      ${isBridge && card.questionVi ? `<div style="font-size: 12.5px; color: #64748B; font-weight: 500; margin-top: 4px;">${card.questionVi}</div>` : ''}
                    </div>
                    <div class="diagnostic-options-list">
                      ${card.options.map(function(opt, idx) {
                        var cls = pick === idx ? (idx === card.correctIndex ? 'correct' : 'incorrect') : '';
                        return `<button type="button" class="diagnostic-option-btn ${cls}" data-mistake-cid="${m.conceptId}" data-mistake-idx="${idx}" ${isOk ? 'disabled' : ''}><span>${opt}</span></button>`;
                      }).join('')}
                    </div>
                    ${hasAnswered ? `
                      <div style="font-size: 13px; color: ${isOk ? '#166534' : '#991B1B'}; margin-top: 10px; line-height: 1.35; font-weight: 600;">
                        ${isOk ? '✓ Resolved! ' + card.explainEn : '✗ Review this point: ' + card.explainEn}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>

            <div style="display: flex; justify-content: center; gap: 12px;">
              <button type="button" class="btn btn-secondary btn-back-hub-inline" id="btn-practice-back-hub">← Back to Practice Hub</button>
            </div>
          `}
        </div>
      `;
    }

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow('PRACTICE > ' + act.titleEn, s)}
        ${renderSharedCompactJourneyBar(s, 'practiceGames')}

        <div class="practice-activity-workspace">
          <div class="activity-top-nav">
            <button type="button" class="btn-back-hub" id="btn-practice-back-hub">
              ← Back to Practice Hub
            </button>
            <div class="activity-header-info">
              <span class="activity-heading-num">${actNum}</span>
              <span class="activity-heading-title">${act.id === 'structureChallenge' ? act.titleEn + ' · Step ' + (ui.challengeStep || 1) + ' of 2' : act.titleEn}</span>
              ${mode !== 'immersion' ? `<span class="activity-heading-title-vi" style="font-size: 13px; color: #64748B; margin-left: 8px;">${act.id === 'structureChallenge' ? act.titleVi + ' (Bước ' + (ui.challengeStep || 1) + '/2)' : act.titleVi}</span>` : ''}
              <span class="practice-badge ${badgeCls}">${badgeText}</span>
            </div>
          </div>

          <div class="activity-card-body">
            ${bodyHtml}
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 10: PRACTICE RESULT (#/gene-structure-genome/practice-result)
  // EXACT 3-COLUMN DNA PRACTICE RESULT PARITY
  // --------------------------------------------------------------------------
  function renderPracticeResult() {
    // STEP 27E66 CANONICAL SHARED PRACTICE RESULT UI DELEGATION
    if (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderPracticeResult === 'function') {
      return window.BioBridgeComponents.renderPracticeResult('gene-structure-genome');
    }

    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var isImmersion = mode === 'immersion';
    var review = isReviewMode();
    var p = s.practice || {};
    var coreCount = getCorePracticeCount(s);
    var isPracticeDone = coreCount === 3;
    var challengeAttempted = Number(!!p.spotErrorAttempted) + Number(!!p.structureChallengeAttempted);
    var allMistakes = p.mistakes || [];
    var unresolved = allMistakes.filter(function(m) { return !m.resolved; });

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow('PRACTICE & GAMES RESULT', s)}
        ${renderSharedCompactJourneyBar(s, 'practiceGames')}
        ${renderSharedReviewBanner('practiceGames', s)}

        <div class="practice-header-section">
          <h1 class="practice-title">Practice Results</h1>
          ${isImmersion ? '' : `<div class="practice-subtitle ${isScaffold ? 'scaffold' : 'bridge'}">Kết quả luyện tập</div>`}
          <p class="practice-desc">Review your performance, identify weak points, and get ready to explain Gene Structure &amp; Genome.</p>
        </div>

        <div class="practice-result-grid">
          <!-- COL 1: FORMATIVE PRACTICE RESULT -->
          <div class="result-card-col result-col-left">
            <div class="result-col-header">
              <span>FORMATIVE PRACTICE RESULT${isBridge ? ' (KẾT QUẢ LUYỆN TẬP)' : ''}</span>
              <span class="status-badge-chip ${isPracticeDone ? 'chip-strong' : 'chip-needs-review'}">${isPracticeDone ? (isBridge ? 'HOÀN THÀNH BƯỚC ✓' : 'STAGE COMPLETE ✓') : (isBridge ? 'ĐANG TIẾN HÀNH' : 'IN PROGRESS')}</span>
            </div>
            <div class="result-metric-cards">
              <div class="result-metric-item"><div class="result-metric-val">${coreCount} / 3</div><div class="result-metric-label">Core activities${isBridge ? ' (Hoạt động cốt lõi)' : ''}</div></div>
              <div class="result-metric-item"><div class="result-metric-val">${challengeAttempted} / 2</div><div class="result-metric-label">Challenges attempted${isBridge ? ' (Thử thách)' : ''}</div></div>
              <div class="result-metric-item"><div class="result-metric-val">${unresolved.length === 0 ? (isBridge ? 'Không' : 'None') : unresolved.length}</div><div class="result-metric-label">Mistake Review${isBridge ? ' (Cần ôn lại)' : ''}</div></div>
              <div class="result-metric-item"><div class="result-metric-val">${isPracticeDone ? (isBridge ? 'Hoàn thành ✓' : 'Complete ✓') : (isBridge ? 'Đang tiến hành' : 'In progress')}</div><div class="result-metric-label">Stage status${isBridge ? ' (Trạng thái)' : ''}</div></div>
            </div>
            <div class="result-activities-list">
              <div class="result-activity-row"><span class="result-activity-name">01 Gene Part Match</span><span class="status-badge-chip ${p.genePartMatchCompleted ? 'chip-strong' : 'chip-needs-review'}">${p.genePartMatchCompleted ? (isBridge ? 'Đạt' : 'Strong') : (isBridge ? 'Chưa xong' : 'Incomplete')}</span></div>
              <div class="result-activity-row"><span class="result-activity-name">02 Prokaryote or Eukaryote?</span><span class="status-badge-chip ${p.prokOrEukCompleted ? 'chip-strong' : 'chip-needs-review'}">${p.prokOrEukCompleted ? (isBridge ? 'Đạt' : 'Strong') : (isBridge ? 'Chưa xong' : 'Incomplete')}</span></div>
              <div class="result-activity-row"><span class="result-activity-name">03 Genome Builder</span><span class="status-badge-chip ${p.genomeOrganizationCompleted ? 'chip-secure' : 'chip-needs-review'}">${p.genomeOrganizationCompleted ? (isBridge ? 'Hoàn thành' : 'Completed') : (isBridge ? 'Chưa xong' : 'Incomplete')}</span></div>
              <div class="result-activity-row"><span class="result-activity-name">04 Spot the Error</span><span class="status-badge-chip ${p.spotErrorAttempted ? 'chip-strong' : 'chip-available'}">${p.spotErrorAttempted ? (isBridge ? 'Đã thử' : 'Attempted') : (isBridge ? 'Tùy chọn' : 'Optional')}</span></div>
              <div class="result-activity-row"><span class="result-activity-name">05 Gene Structure Challenge</span><span class="status-badge-chip ${p.structureChallengeAttempted ? 'chip-strong' : 'chip-available'}">${p.structureChallengeAttempted ? (isBridge ? 'Đã thử' : 'Attempted') : (isBridge ? 'Tùy chọn' : 'Optional')}</span></div>
              <div class="result-activity-row"><span class="result-activity-name">06 Mistake Review</span><span class="status-badge-chip ${unresolved.length === 0 ? 'chip-strong' : 'chip-available'}">${unresolved.length === 0 ? (isBridge ? 'Sạch lỗi ✓' : 'Clear ✓') : (isBridge ? 'Có sẵn (' + unresolved.length + ')' : 'Available (' + unresolved.length + ')')}</span></div>
            </div>
          </div>

          <!-- COL 2: ERRORS TO REVIEW -->
          <div class="result-card-col result-col-center">
            <div class="result-col-header">
              <span>ERRORS TO REVIEW BEFORE EXPLAIN${isBridge ? ' (LỖI CẦN ÔN LẠI)' : ''}</span>
              <span class="status-badge-chip ${unresolved.length > 0 ? 'chip-needs-review' : 'chip-strong'}">${unresolved.length > 0 ? (unresolved.length + (isBridge ? ' CẦN ÔN LẠI' : ' TO REVIEW')) : (isBridge ? 'KHÔNG CÓ LỖI' : 'NO CRITICAL ERRORS')}</span>
            </div>
            ${unresolved.length === 0 ? `
              <div class="card" style="background: #F0FDF4; border: 1px solid #86EFAC; border-radius: 12px; padding: 22px 18px; text-align: center; margin-bottom: 20px;">
                <div style="font-size: 15px; font-weight: 700; color: #166534; margin-bottom: 6px;">NO CRITICAL ERRORS DETECTED ✓${isBridge ? '<div style="font-size: 13px; font-weight: 600; color: #15803D;">(Không phát hiện lỗi nghiêm trọng)</div>' : ''}</div>
                <p style="font-size: 13px; color: #15803D; margin: 0;">Your practice responses show strong accuracy across gene structure and genome scale.${isBridge ? '<br><span style="font-size: 12px; color: #166534;">(Kết quả luyện tập cho thấy độ chính xác cao về cấu trúc gene và hệ gene.)</span>' : ''}</p>
              </div>
            ` : unresolved.map(function(m, idx) {
              var card = pkg.practice.mistakeCards[m.conceptId] || { titleEn: m.conceptId };
              return `<div class="result-error-item"><span class="result-error-num">${idx + 1}</span><div><div class="result-error-text">${card.titleEn}</div></div></div>`;
            }).join('')}
            <div style="margin-top: auto; padding-top: 14px; border-top: 1px solid #E2E8F0;">
              <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--color-text-muted); margin-bottom: 8px;">Recommended quick review${isBridge ? ' (Gợi ý ôn nhanh)' : ''}:</div>
              <div class="quick-review-chips">
                <span class="quick-review-chip">3 gene regions</span>
                <span class="quick-review-chip">exons vs introns</span>
                <span class="quick-review-chip">genome vs chromosome</span>
              </div>
            </div>
          </div>

          <!-- COL 3: READINESS TO EXPLAIN -->
          <div class="result-card-col result-col-right">
            <div class="result-col-header">
              <span>READINESS TO EXPLAIN${isBridge ? ' (MỨC ĐỘ SẴN SÀNG)' : ''}</span>
              <span class="status-badge-chip ${isPracticeDone ? 'chip-strong' : 'chip-needs-review'}">${isPracticeDone ? (isBridge ? 'SẴN SÀNG ✓' : 'READY ✓') : (isBridge ? 'CHƯA SẴN SÀNG' : 'NOT READY YET')}</span>
            </div>
            <div class="checklist-item"><span class="checklist-icon">${isPracticeDone ? '✓' : '○'}</span><span>I can define a gene as a DNA segment for a functional RNA or polypeptide/protein.${isBridge ? '<br><span style="font-size: 11.5px; color: var(--color-text-secondary);">(Định nghĩa gene là một đoạn DNA mã hóa phân tử RNA chức năng hoặc chuỗi polypeptide/protein)</span>' : ''}</span></div>
            <div class="checklist-item"><span class="checklist-icon">${isPracticeDone ? '✓' : '○'}</span><span>I can describe regulatory, transcribed, and termination regions.${isBridge ? '<br><span style="font-size: 11.5px; color: var(--color-text-secondary);">(Mô tả 3 vùng: điều hòa, mã hóa, kết thúc)</span>' : ''}</span></div>
            <div class="checklist-item"><span class="checklist-icon">${isPracticeDone ? '✓' : '○'}</span><span>I can distinguish typical prokaryotic and eukaryotic genes (exons &amp; introns).${isBridge ? '<br><span style="font-size: 11.5px; color: var(--color-text-secondary);">(Phân biệt gene nhân sơ không phân mảnh và gene nhân thực phân mảnh: exon & intron)</span>' : ''}</span></div>
            <div class="checklist-item"><span class="checklist-icon">${isPracticeDone ? '✓' : '○'}</span><span>I can distinguish gene, chromosome, and genome.${isBridge ? '<br><span style="font-size: 11.5px; color: var(--color-text-secondary);">(Phân biệt gene, nhiễm sắc thể và hệ gene)</span>' : ''}</span></div>
            <div class="card coming-next-explain-box" style="border-radius: 12px; padding: 18px; margin-top: auto;">
              <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;"><span>🎯</span><strong style="font-size: 14px;">Coming next: Explain${isBridge ? ' (Tiếp theo: Giải thích)' : ''}</strong></div>
              <p style="font-size: 12.5px; color: var(--color-text-secondary); margin: 0;">Use scientific English to explain gene structure, prokaryotic vs eukaryotic genes, and genome in your own words.${isBridge ? '<br><span style="font-size: 11.5px; color: #047857;">(Sử dụng tiếng Anh khoa học diễn giải cấu trúc gene, gene nhân sơ so với nhân thực, và hệ gene.)</span>' : ''}</p>
            </div>
          </div>
        </div>

        <div class="result-footer-bar">
          <div class="result-footer-text">${isPracticeDone ? 'Next stage: Explain your understanding using key Biology terms.' : 'Complete all 3 core practice activities to unlock Explain.'}</div>
          <div class="result-footer-actions">
            <a href="#/gene-structure-genome/practice${review ? '?review=1' : ''}" class="btn btn-secondary">← BACK TO PRACTICE HUB</a>
            <a href="#/gene-structure-genome/explain${review ? '?review=1' : ''}" class="btn btn-primary btn-lg">CONTINUE TO EXPLAIN →</a>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 11: STAGE 7 — EXPLAIN (#/gene-structure-genome/explain)
  // EXACT 3-COLUMN DNA EXPLAIN SHELL PARITY + CONFIG-DRIVEN 7-CRITERIA RUBRIC
  // --------------------------------------------------------------------------
  function evaluateExplainConfigDriven(text, criteria) {
    var raw = String(text || '').trim();
    var words = raw.split(/\s+/).filter(Boolean);
    var wordCount = words.length;
    var isTooShort = wordCount < 15 || raw.length < 60;
    var checks = {};
    var score = 0;
    if (isTooShort) {
      (criteria || []).forEach(function(c) {
        checks[c.id] = false;
      });
      return { checks: checks, score: 0, total: (criteria || []).length, wordCount: wordCount, tooShort: true };
    }
    var input = raw.toLowerCase();
    (criteria || []).forEach(function(c) {
      var passed = (c.patterns || []).every(function(pat) {
        try { return new RegExp(pat, 'i').test(input); } catch (e) { return false; }
      });
      checks[c.id] = passed;
      if (passed) score++;
    });
    return { checks: checks, score: score, total: (criteria || []).length, wordCount: wordCount, tooShort: false };
  }

  function renderExplain() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';
    var isImmersion = mode === 'immersion';
    var review = isReviewMode();
    var data = pkg.explain;
    var exp = s.explain || {};
    var written = ui.explainMode === 'speak' ? (exp.spokenTranscript || '') : (exp.writtenResponse || '');
    var evalRes = evaluateExplainConfigDriven(written, data.criteria);
    var isCompleted = (s.completedStages.indexOf('explain') !== -1) || !!exp.completed;
    var isSubmitted = !ui.explainEditing && (!!exp.submitted || (isCompleted && !ui.explainEditing));
    var isTooShort = evalRes.tooShort;
    var checks = (isSubmitted && !isTooShort && exp.scienceChecks) ? exp.scienceChecks : (isSubmitted && !isTooShort ? evalRes.checks : {});
    var passedCount = (isSubmitted && !isTooShort) ? evalRes.score : 0;
    var totalCriteria = data.criteria.length;
    var missingCriteria = data.criteria.filter(function(c) { return !checks[c.id]; });
    var ICONS = getIcons();

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow('EXPLAIN', s)}
        ${renderSharedCompactJourneyBar(s, 'explain')}
        ${renderSharedReviewBanner('explain', s)}

        <div class="explain-header-section">
          <div class="explain-badge">EXPLAIN</div>
          <h1 class="explain-title">${data.title}</h1>
          <div class="explain-subtitle ${mode}">${data.titleVi}</div>
          <p class="explain-desc">
            ${data.promptEn}
            <span class="explain-desc-vi"><br>${data.promptVi}</span>
          </p>
        </div>

        <!-- 3-Column Desktop Grid (Exact DNA Replication Reference Layout) -->
        <div class="explain-grid">
          <!-- COL 1: YOUR EXPLAIN TASK -->
          <div class="explain-col-task">
            <div class="card explain-task-card">
              <div class="explain-card-header">
                <span>YOUR EXPLAIN TASK</span>
                <div class="task-avatar-wrap">BB</div>
              </div>

              <div class="explain-mode-tabs" role="tablist">
                <button type="button" class="explain-mode-tab ${ui.explainMode === 'write' ? 'active' : ''}" data-explain-mode="write" role="tab">WRITE</button>
                <button type="button" class="explain-mode-tab ${ui.explainMode === 'speak' ? 'active' : ''}" data-explain-mode="speak" role="tab">SPEAK</button>
              </div>

              <div class="key-terms-title">KEY TERMS TO USE</div>
              <div class="key-terms-grid">
                ${(data.keyTerms || []).map(function(t) {
                  return `
                    <button type="button" class="key-term-chip" data-insert-word="${escapeHtml(t.term)}" title="Click to insert into explanation">
                      <span class="key-term-chip-icon">⚯</span>
                      <span class="key-term-chip-text">${t.term}</span>
                      ${t.vi ? `<span class="key-term-chip-vi ${mode}">(${t.vi})</span>` : ''}
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- COL 2: YOUR EXPLANATION & SPEAKING PRACTICE -->
          <div class="explain-col-center">
            <div class="card explain-explanation-card">
              <div class="explain-card-header">
                <span>YOUR EXPLANATION</span>
                <span class="explain-autosave-tag">${written ? '✓ Saved' : 'Draft'}</span>
              </div>

              ${(isCompleted && !ui.explainEditing) ? `
                <div class="explanation-display-box">${escapeHtml(written)}</div>
                <div class="explain-actions-row">
                  <button type="button" class="btn btn-secondary" id="btn-gsg-edit-explain">✏️ EDIT RESPONSE</button>
                  <button type="button" class="btn btn-secondary" id="btn-gsg-read-aloud">🔊 READ ALOUD</button>
                </div>
              ` : `
                <textarea id="gsg-explain-textarea" class="explain-textarea" rows="9" placeholder="${escapeHtml(data.promptEn)}">${escapeHtml(written)}</textarea>
                <div class="explain-actions-row">
                  <button type="button" class="btn btn-primary btn-lg" id="btn-gsg-submit-explain">CHECK MY EXPLANATION</button>
                  <button type="button" class="btn btn-secondary" id="btn-gsg-read-aloud">🔊 READ ALOUD</button>
                </div>
              `}
            </div>

            <div class="card explain-speaking-card">
              <div class="explain-card-header"><span>SPEAKING PRACTICE</span></div>
              <div class="speaking-practice-buttons">
                <button type="button" class="btn btn-secondary" id="btn-gsg-listen-model">🔊 LISTEN TO MODEL</button>
                <button type="button" class="btn btn-secondary" id="btn-gsg-speak-start">🎤 RECORD / DICTATE</button>
              </div>
              ${ui.explainNotice ? `<div class="explain-notice-banner info">${escapeHtml(ui.explainNotice)}</div>` : ''}
            </div>
          </div>

          <!-- COL 3: SCIENCE LANGUAGE CHECK & LANGUAGE SUPPORT -->
          <div class="explain-col-right">
            <div class="card explain-science-check-card">
              <div class="explain-card-header">
                <span>SCIENCE LANGUAGE CHECK</span>
                <span>🧬</span>
              </div>
              <div class="science-check-split">
                <div class="science-items-list">
                  ${data.criteria.map(function(crit) {
                    var isMarked = (isSubmitted && !isTooShort) ? !!checks[crit.id] : false;
                    return `
                      <div class="science-item-row" data-criterion-id="${crit.id}">
                        <span class="science-item-dot ${isMarked ? 'dot-passed' : ''}"></span>
                        <span class="science-item-text ${isMarked ? 'text-passed' : ''}">${crit.label || crit.labelEn}</span>
                        <span class="science-item-check">${isMarked ? '✓' : ''}</span>
                      </div>
                    `;
                  }).join('')}
                </div>
                <div class="ideas-count-box ${(isSubmitted && !isTooShort && passedCount === totalCriteria) ? 'count-box-complete' : ''}">
                  <div class="ideas-count-num">${(!isSubmitted || isTooShort) ? '--/' + totalCriteria : passedCount + '/' + totalCriteria}</div>
                  <div class="ideas-count-label">${!isSubmitted ? (isBridge ? 'Mục tiêu tiêu chí' : 'Target ideas') : (isTooShort ? (isBridge ? 'Cần viết thêm' : 'Needs expansion') : 'ideas marked')}</div>
                  ${(isSubmitted && !isTooShort && passedCount === totalCriteria) ? '<div class="ideas-count-check">✓</div>' : ''}
                </div>
              </div>

              ${!isSubmitted ? `
                <div class="science-feedback-box feedback-guide" style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px; margin-top:14px;">
                  <strong style="color:#0284C7; font-size:12px; text-transform:uppercase;">${isBridge ? '🎯 HƯỚNG DẪN VIẾT BÀI' : '🎯 WRITING GUIDE'}</strong>
                  <p style="margin-top:4px; font-size:12px; color:var(--color-text-secondary); line-height:1.5;">
                    ${isBridge
                      ? 'Viết giải thích hoàn chỉnh (tối thiểu 15 từ) bao quát các tiêu chí trên, sau đó nhấn <strong>CHECK MY EXPLANATION</strong> để hệ thống chấm điểm.'
                      : 'Write a complete explanation (minimum 15 words) covering the criteria above, then click <strong>CHECK MY EXPLANATION</strong> to evaluate your response.'}
                  </p>
                </div>
              ` : isTooShort ? `
                <div class="science-feedback-box feedback-developing" style="border-left:4px solid #F59E0B; background:#FFFBEB; border-radius:8px; padding:12px; margin-top:14px;">
                  <strong style="color:#B45309; font-size:13px;">${isBridge ? 'Đoạn giải thích còn quá ngắn' : 'Explanation too short'}</strong>
                  <p style="margin-top:4px; font-size:12px; color:#92400E; line-height:1.5;">
                    ${isBridge
                      ? 'Bạn mới viết được <strong>' + (evalRes.wordCount || 0) + ' từ</strong>. Cần tối thiểu 15 từ để hệ thống có thể đánh giá khoa học đầy đủ. Hãy viết thêm chi tiết về cơ chế nhé!'
                      : 'You have written <strong>' + (evalRes.wordCount || 0) + ' words</strong>. A minimum of 15 words is required for scientific evaluation. Please elaborate on the mechanism before checking.'}
                  </p>
                </div>
              ` : (passedCount === totalCriteria) ? `
                <div class="science-feedback-box feedback-complete">
                  <strong>EXPLANATION COMPLETE ✓${isBridge ? ' (HOÀN THÀNH BÀI GIẢI THÍCH)' : ''}</strong>
                  <p style="margin-top: 4px; font-size: 12.5px;">All ${totalCriteria} scientific concepts marked. Your explanation is accurate and complete.${isBridge ? '<br><span style="font-size: 11.5px; color: #065F46;">(Tất cả ' + totalCriteria + ' khái niệm khoa học đều đạt. Bài giải thích chính xác và đầy đủ.)</span>' : ''}</p>
                </div>
              ` : `
                <div class="science-feedback-box feedback-developing">
                  <strong>Your explanation is developing.${isBridge ? ' (Bài giải thích đang hoàn thiện)' : ''}</strong>
                  <ul class="developing-hints-list">
                    ${missingCriteria.map(function(c) { return `<li>${mode === 'bridge' ? (c.hintVi || c.hint) : c.hint}</li>`; }).join('')}
                  </ul>
                </div>
              `}
            </div>

            <div class="card explain-support-card">
              <div class="explain-card-header">
                <span>LANGUAGE SUPPORT${isBridge ? ' (HỖ TRỢ NGÔN NGỮ)' : ''}</span>
                <span style="font-size: 11px; color: var(--color-text-muted); font-weight: 600;">CONNECTORS</span>
              </div>
              <div class="support-subheading">Transitions${isBridge ? ' (Từ nối)' : ''}:</div>
              <div class="support-chips-row">${(data.languageSupport.transitions || []).map(function(t) { return `<span class="support-chip">${t}</span>`; }).join('')}</div>
              <div class="support-subheading">Signal words${isBridge ? ' (Từ chỉ dẫn)' : ''}:</div>
              <div class="support-chips-row">${(data.languageSupport.signalWords || []).map(function(w) { return `<span class="support-chip">${w}</span>`; }).join('')}</div>
              <div class="support-subheading" style="margin-top: 14px;">USEFUL FRAMES${isBridge ? ' (MẪU CÂU HỮU ÍCH)' : ''}</div>
              <div class="useful-frames-box">
                ${(data.usefulFrames || []).map(function(f) {
                  return `<div class="frame-item"><div class="frame-en">${f.en}</div>${mode === 'bridge' ? `<div class="frame-vi bridge">${f.vi}</div>` : ''}</div>`;
                }).join('')}
              </div>
            </div>
          </div>
        </div>

        <!-- Bottom Completion / Navigation Row -->
        <div class="explain-bottom-grid">
          <div class="bottom-stage-complete-card">
            <div class="stage-complete-icon">${(isCompleted || review) ? '✓' : '📝'}</div>
            <div class="stage-complete-text">
              <div class="stage-complete-title">${(isCompleted || review) ? `STAGE COMPLETE ✓${isBridge ? ' (HOÀN THÀNH BƯỚC)' : ''}` : `STAGE 7 · EXPLAIN${isBridge ? ' (BƯỚC 7 · GIẢI THÍCH)' : ''}`}</div>
              <div class="stage-complete-sub">${(isCompleted || review) ? `Explain${isBridge ? ' (Giải thích)' : ''}` : `Scientific Explanation${isBridge ? ' (Giải thích khoa học)' : ''}`}</div>
            </div>
            <div class="stage-complete-art">${ICONS.logo || ''}</div>
          </div>
          <div class="bottom-coming-next-card">
            <div class="coming-next-icon">🎯</div>
            <div class="coming-next-text">
              <div class="coming-next-title">COMING NEXT: Check &amp; Reflect${isBridge ? ' (TIẾP THEO: KIỂM TRA & SUY NGẪM)' : ''}</div>
              <div class="coming-next-desc">Complete the 5-question final knowledge check and reflect on your learning.${isBridge ? '<br><span style="font-size: 11.5px; color: var(--color-text-secondary);">(Hoàn thành bài kiểm tra 5 câu hỏi và suy ngẫm về hành trình học tập của bạn.)</span>' : ''}</div>
            </div>
          </div>
          <div class="bottom-cta-col">
            <a href="#/gene-structure-genome/check-reflect${review ? '?review=1' : ''}" id="btn-gsg-continue-check-reflect" class="btn btn-primary btn-lg">CONTINUE TO CHECK &amp; REFLECT →</a>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 12: STAGE 8 — CHECK & REFLECT (#/gene-structure-genome/check-reflect)
  // EXACT DNA 2-COL WORKSPACE + 3-COL MISSION COMPLETE PARITY
  // --------------------------------------------------------------------------
  function renderCheckReflect() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isImmersion = mode === 'immersion';
    var review = isReviewMode();
    var fcList = pkg.checkReflect.finalCheck;
    var refOpts = pkg.checkReflect.reflectionOptions;
    var fc = s.checkReflect.finalCheck;
    var ref = s.checkReflect.reflection;
    var isStageCompleted = !!(s.journeyCompleted || s.completedStages.indexOf('checkReflect') !== -1);
    var isFinalSubmitted = !!fc.submitted && !ui.retryingFinalCheck;

    if (!ui.fcAccordionOpen) {
      ui.fcAccordionOpen = {};
      fcList.forEach(function(q, qIdx) {
        var isCorr = (fc.answers && fc.answers[q.id] === q.correctIndex);
        ui.fcAccordionOpen[q.id] = !isCorr || qIdx === 0;
      });
    }

    // MISSION COMPLETE 3-Column View (Exact DNA Reference 12)
    if (isStageCompleted && !ui.retryingFinalCheck && !review) {
      var termsCount = getTerms().length;
      var revCount = 5 - fc.score;
      var revCountEn = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.formatConceptCount)
        ? window.BioBridgeBilingualResolver.formatConceptCount(revCount, false)
        : (revCount === 1 ? '1 concept' : revCount + ' concepts');
      var revCountVi = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.formatConceptCount)
        ? window.BioBridgeBilingualResolver.formatConceptCount(revCount, true)
        : (revCount + ' khái niệm');

      var resolvedClearest = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConceptLabel)
        ? window.BioBridgeBilingualResolver.resolveConceptLabel(ref.clearestIdea || 'Gene concept (DNA segment for RNA or polypeptide/protein)')
        : { en: ref.clearestIdea || 'Gene concept (DNA segment for RNA or polypeptide/protein)', vi: 'Khái niệm gene' };
      var resolvedReviewTarget = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConceptLabel)
        ? window.BioBridgeBilingualResolver.resolveConceptLabel(ref.reviewTarget || 'Nothing right now')
        : { en: ref.reviewTarget || 'Nothing right now', vi: 'Không có mục cần ôn tập' };
      var confResolved = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConfidence)
        ? window.BioBridgeBilingualResolver.resolveConfidence(ref.confidence || 'Ready to explain')
        : { en: ref.confidence || 'Ready to explain', vi: 'Sẵn sàng giải thích' };

      return `
        <div class="page-container mission-complete-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
          <div class="card mission-header-card">
            <div class="mission-header-top-row">
              <span class="badge badge-check-reflect">CHECK &amp; REFLECT</span>
              <span class="mission-top-stats">Progress: 100% | ${TOTAL_MINUTES} min completed | 0 min remaining</span>
            </div>
            <div class="mission-header-main-row">
              <div class="mission-header-title-block">
                <h1 class="mission-title">Gene Structure &amp; Genome <span class="mission-complete-badge">MISSION COMPLETE ✓</span></h1>
                ${!isImmersion ? `<div class="mission-subtitle ${mode}">Hoàn thành hành trình Gene, cấu trúc gene và hệ gene</div>` : ''}
              </div>
              <div class="mission-journey-strip-wrap">${renderSharedCompactJourneyBar(s, 'checkReflect')}</div>
            </div>
          </div>

          <div class="mission-complete-grid">
            <div class="mission-col mission-col-1">
              <div class="card mission-card">
                <div class="mission-card-title-row">
                  <span class="mission-card-title">FINAL CHECK</span>
                  ${isBridge ? '<span class="mission-card-subtitle" style="font-size:12px; color:#64748B; font-weight:600;">(KIỂM TRA CUỐI)</span>' : ''}
                </div>
                <div class="final-check-pills-row">
                  <div class="score-pill neutral">${fc.score} / 5 correct${isBridge ? `<span class="pill-vi">(${fc.score}/5 câu đúng)</span>` : ''}</div>
                  <div class="score-pill mastered">MASTERED:<br>${fc.score} ${fc.score === 1 ? 'concept' : 'concepts'}${isBridge ? `<span class="pill-vi">(Nắm vững: ${fc.score} khái niệm)</span>` : ''}</div>
                  <div class="score-pill review">REVIEW:<br>${revCountEn}${isBridge ? `<span class="pill-vi">(Cần ôn: ${revCountVi})</span>` : ''}</div>
                </div>
                <div style="margin-top:14px;">
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-gsg-retry-fc">
                    Retry Final Check
                    ${isBridge ? '<span style="display:block; font-size:11px; opacity:0.85;">(Làm lại kiểm tra cuối)</span>' : ''}
                  </button>
                </div>
              </div>
            </div>

            <div class="mission-col mission-col-2">
              <div class="card mission-subcard journey-metrics-card">
                <div class="subcard-title">
                  <span>📋 YOUR JOURNEY</span>
                  ${isBridge ? '<div class="subcard-vi" style="font-size:11.5px; font-weight:600; color:#64748B;">HÀNH TRÌNH CỦA BẠN</div>' : ''}
                </div>
                <div class="journey-metric-list">
                  <div class="journey-metric-item">
                    <div class="metric-main">🕒 ${TOTAL_MINUTES} min learning time</div>
                    ${isBridge ? '<div class="metric-vi" style="font-size:11px; color:#64748B;">Thời gian học tập</div>' : ''}
                  </div>
                  <div class="journey-metric-item">
                    <div class="metric-main">📋 8 / 8 stages completed</div>
                    ${isBridge ? '<div class="metric-vi" style="font-size:11px; color:#64748B;">8 / 8 bước học hoàn thành</div>' : ''}
                  </div>
                  <div class="journey-metric-item">
                    <div class="metric-main">📖 ${s.exploredTerms.length || termsCount} / ${termsCount} core terms explored</div>
                    ${isBridge ? '<div class="metric-vi" style="font-size:11px; color:#64748B;">Thuật ngữ cốt lõi đã khám phá</div>' : ''}
                  </div>
                  <div class="journey-metric-item">
                    <div class="metric-main">🧪 1 Visual Lab completed</div>
                    ${isBridge ? '<div class="metric-vi" style="font-size:11px; color:#64748B;">1 mô phỏng thí nghiệm hoàn thành</div>' : ''}
                  </div>
                  <div class="journey-metric-item">
                    <div class="metric-main">💬 1 scientific explanation completed</div>
                    ${isBridge ? '<div class="metric-vi" style="font-size:11px; color:#64748B;">1 bài giải thích khoa học hoàn thành</div>' : ''}
                  </div>
                  <div class="journey-metric-item">
                    <div class="metric-main">✓ Final check completed</div>
                    ${isBridge ? '<div class="metric-vi" style="font-size:11px; color:#64748B;">Kiểm tra đánh giá cuối đã hoàn thành</div>' : ''}
                  </div>
                </div>
              </div>
            </div>

            <div class="mission-col mission-col-3">
              <div class="card mission-card">
                <div class="mission-card-title-row">
                  <span class="mission-card-title">REFLECT</span>
                  ${isBridge ? '<span class="mission-card-subtitle" style="font-size:12px; color:#64748B; font-weight:600;">(TỰ ĐÁNH GIÁ)</span>' : ''}
                  <span class="mission-card-watermark">💬</span>
                </div>
                <div class="reflect-summary-prompt">
                  What idea is now clearest to you?
                  ${isBridge ? '<div style="font-size:11.5px; color:#64748B; font-style:italic;">Khái niệm rõ ràng nhất:</div>' : ''}
                </div>
                <div class="reflect-summary-choice">
                  <div class="choice-en">${escapeHtml(resolvedClearest.en)}</div>
                  ${isBridge && resolvedClearest.vi ? `<div class="choice-vi" style="font-size:11px; color:#0D7C7B; font-style:italic;">${escapeHtml(resolvedClearest.vi)}</div>` : ''}
                </div>
                <div class="reflect-summary-prompt" style="margin-top: 12px;">
                  What do you still want to review?
                  ${isBridge ? '<div style="font-size:11.5px; color:#64748B; font-style:italic;">Mục tiêu muốn ôn tập thêm:</div>' : ''}
                </div>
                <div class="reflect-summary-choice">
                  <div class="choice-en">${escapeHtml(resolvedReviewTarget.en)}</div>
                  ${isBridge && resolvedReviewTarget.vi ? `<div class="choice-vi" style="font-size:11px; color:#0D7C7B; font-style:italic;">${escapeHtml(resolvedReviewTarget.vi)}</div>` : ''}
                </div>
                <div class="reflect-summary-prompt" style="margin-top: 12px;">
                  Confidence
                  ${isBridge ? '<div style="font-size:11.5px; color:#64748B; font-style:italic;">Mức độ tự tin:</div>' : ''}
                </div>
                <div class="confidence-pills-row">
                  <div class="conf-pill ${ref.confidence === 'Not confident' ? 'active' : ''}">
                    <span>Not confident</span>
                    ${isBridge ? '<div style="font-size:10.5px; margin-top:2px;">Chưa tự tin</div>' : ''}
                  </div>
                  <div class="conf-pill ${ref.confidence === 'A bit unsure' ? 'active' : ''}">
                    <span>A bit unsure</span>
                    ${isBridge ? '<div style="font-size:10.5px; margin-top:2px;">Còn phân vân</div>' : ''}
                  </div>
                  <div class="conf-pill ${ref.confidence === 'Ready to explain' ? 'active' : ''}">
                    <span>Ready to explain</span>
                    ${isBridge ? '<div style="font-size:10.5px; margin-top:2px;">Sẵn sàng giải thích</div>' : ''}
                  </div>
                </div>
              </div>
              <a href="#/my-progress/gene-structure-genome" class="mission-return-progress-btn">
                <span>RETURN TO MY PROGRESS →</span>
                ${isBridge ? '<span style="display:block; font-size:11px; opacity:0.9; font-weight:600;">QUAY LẠI BÁO CÁO TIẾN ĐỘ</span>' : ''}
              </a>
            </div>
          </div>
        </div>
      `;
    }

    var currentAnswers = isFinalSubmitted ? (fc.answers || {}) : ui.fcDraft;
    var draftClr = ui.refDraft.clearestIdea || ref.clearestIdea || '';
    var draftRev = ui.refDraft.reviewTarget || ref.reviewTarget || '';
    var draftCnf = ui.refDraft.confidence || ref.confidence || '';

    return `
      <div class="page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        ${renderTopMetaRow('CHECK & REFLECT', s)}
        ${renderSharedCompactJourneyBar(s, 'checkReflect')}
        ${renderSharedReviewBanner('checkReflect', s)}

        <div class="explain-header-section check-reflect-header-section">
          <div class="explain-badge">CHECK &amp; REFLECT</div>
          <h1 class="explain-title">Final Check &amp; Reflection</h1>
          ${!isImmersion ? `<div class="explain-subtitle ${mode}">Kiểm tra cuối và tự đánh giá</div>` : ''}
          <p class="explain-desc">
            Check your understanding, identify one review target, and reflect on your learning.
            ${isBridge ? `<span class="explain-desc-vi"><br>Kiểm tra mức độ hiểu bài, xác định một mục tiêu ôn tập và tự đánh giá hành trình học tập.</span>` : ''}
          </p>
        </div>

        <div class="check-reflect-workspace-grid">
          <!-- PART A: FINAL CHECK -->
          <div class="workspace-col workspace-col-final-check">
            <div class="card check-card">
              <div class="check-card-header">
                <div>
                  <h2 class="check-part-title">PART A: FINAL CHECK</h2>
                  ${isBridge ? '<div class="check-part-vi bridge">PHẦN A: KIỂM TRA CUỐI</div>' : ''}
                </div>
                <span class="badge" style="background: #E2E8F0; color: #334155;">5 QUESTIONS${isBridge ? ' (5 CÂU HỎI)' : ''}</span>
              </div>
              <p class="check-part-desc">
                Answer all 5 questions to test your core understanding of Gene Structure &amp; Genome.
                ${isBridge ? '<span style="display:block; font-size:12px; color:#64748B; font-style:italic; margin-top:2px;">Trả lời cả 5 câu hỏi để kiểm tra kiến thức trọng tâm về Gene, cấu trúc gene và hệ gene.</span>' : ''}
              </p>

              ${isFinalSubmitted ? `
                <div class="check-submitted-banner">
                  ✓ Final Check submitted (${fc.score}/5 correct).
                  ${isBridge ? `<div class="banner-vi" style="font-size:12px; margin-top:3px; opacity:0.9;">Đã nộp bài kiểm tra cuối (${fc.score}/5 câu đúng).</div>` : ''}
                </div>
                <div class="final-check-pills-row" style="margin-bottom: 16px;">
                  <div class="score-pill neutral">${fc.score} / 5 correct${isBridge ? `<span class="pill-vi">(${fc.score}/5 câu đúng)</span>` : ''}</div>
                  <div class="score-pill mastered">MASTERED:<br>${fc.score} concepts${isBridge ? `<span class="pill-vi">(Nắm vững: ${fc.score} khái niệm)</span>` : ''}</div>
                  <div class="score-pill review">REVIEW:<br>${5 - fc.score} concept(s)${isBridge ? `<span class="pill-vi">(Cần ôn: ${5 - fc.score} khái niệm)</span>` : ''}</div>
                </div>
                <div class="submitted-questions-list">
                  ${fcList.map(function(q, qIdx) {
                    var isCorr = (fc.answers && fc.answers[q.id] === q.correctIndex);
                    var isOpen = !!ui.fcAccordionOpen[q.id];
                    return `
                      <div class="submitted-q-item ${isCorr ? 'correct' : 'incorrect'}">
                        <div class="submitted-q-header accordion-toggle" data-accordion-q="${q.id}">
                          <span class="result-num">${qIdx + 1}</span>
                          <span class="result-status-icon ${isCorr ? 'correct' : 'incorrect'}">${isCorr ? '✓' : '!'}</span>
                          <span class="submitted-q-concept">
                            ${q.conceptTitle}
                            ${(isBridge && q.conceptTitleVi) ? `<span class="concept-vi" style="font-weight:normal; opacity:0.85;">(${q.conceptTitleVi})</span>` : ''}
                          </span>
                          <span class="badge ${isCorr ? 'badge-success' : 'badge-warning'}" style="margin-left:auto;">
                            ${isCorr ? 'Correct ✓' : 'Needs review'}
                            ${isBridge ? `<span style="font-weight:normal; font-size:10.5px;">(${isCorr ? 'Đúng' : 'Cần ôn'})</span>` : ''}
                          </span>
                          <span class="accordion-chevron ${isOpen ? 'open' : ''}">▾</span>
                        </div>
                        <div class="submitted-q-body ${isOpen ? 'open' : ''}">
                          <div class="submitted-q-prompt-text">${q.questionEn}</div>
                          ${isBridge && q.questionVi ? `<div class="submitted-q-prompt-vi">${q.questionVi}</div>` : ''}
                          <div class="submitted-q-explanation">
                            ${q.feedbackEn}
                            ${isBridge && q.feedbackVi ? `<div class="feedback-vi" style="color:var(--brand-primary, #0D7C7B);">${q.feedbackVi}</div>` : ''}
                          </div>
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
                <div style="margin-top:14px;">
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-gsg-retry-fc">
                    RETRY FINAL CHECK
                    ${isBridge ? '<span style="display:block; font-size:11px; opacity:0.85;">(LÀM LẠI KIỂM TRA CUỐI)</span>' : ''}
                  </button>
                </div>
              ` : `
                <div class="final-check-questions-list">
                  ${fcList.map(function(q) {
                    return `
                      <div class="check-question-block">
                        <div class="check-q-text">${q.questionEn}</div>
                        ${isBridge ? `<div class="check-q-vi bridge">${q.questionVi}</div>` : ''}
                        <div class="check-options-list">
                          ${q.options.map(function(o, idx) {
                            var sel = currentAnswers[q.id] === idx;
                            return `
                              <button type="button" class="check-opt-btn ${sel ? 'selected' : ''}" data-fc-q="${q.id}" data-fc-idx="${idx}">
                                <span class="opt-letter">${String.fromCharCode(65 + idx)}.</span>
                                <span class="opt-content">
                                  <span class="opt-text">${o.en}</span>
                                  ${isBridge ? `<span class="opt-vi bridge">(${o.vi})</span>` : ''}
                                </span>
                              </button>
                            `;
                          }).join('')}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
                <div class="check-actions-row" style="display:flex; gap:10px; margin-top:16px;">
                  <button type="button" class="btn btn-primary btn-lg" id="btn-gsg-submit-fc" style="flex:1;" ${Object.keys(currentAnswers).length < 5 ? 'disabled' : ''}>
                    SUBMIT FINAL CHECK (${Object.keys(currentAnswers).length}/5)
                    ${isBridge ? '<span class="btn-sub-vi" style="display:block; font-size:11.5px; opacity:0.9; font-weight:600;">(NỘP BÀI KIỂM TRA CUỐI)</span>' : ''}
                  </button>
                </div>
              `}
            </div>
          </div>

          <!-- PART B: REFLECT -->
          <div class="workspace-col workspace-col-reflect">
            <div class="card check-card">
              <div class="check-card-header">
                <div>
                  <h2 class="check-part-title">PART B: REFLECT</h2>
                  ${isBridge ? '<div class="check-part-vi bridge">PHẦN B: TỰ ĐÁNH GIÁ</div>' : ''}
                </div>
                <span class="badge" style="background: #E2E8F0; color: #334155;">3 PROMPTS${isBridge ? ' (3 CÂU HỎI)' : ''}</span>
              </div>
              <p class="check-part-desc">
                Reflect on what you understand, what Topic 1 concept you want to review, and your confidence.
                ${isBridge ? '<span style="display:block; font-size:12px; color:#64748B; font-style:italic; margin-top:2px;">Tự đánh giá nội dung đã hiểu rõ, mục tiêu cần ôn tập và mức độ tự tin.</span>' : ''}
              </p>

              <div class="reflection-prompts-list">
                <div class="reflection-prompt-block">
                  <div class="reflect-prompt-label">
                    1. What idea is now clearest to you?
                    ${isBridge ? '<div class="prompt-vi bridge" style="font-size:12px; color:#64748B; font-style:italic; margin-top:2px;">1. Khái niệm nào hiện tại rõ ràng nhất với bạn?</div>' : ''}
                  </div>
                  <div class="reflect-options-list" style="margin-top:8px;">
                    ${refOpts.clearestOptions.map(function(opt, optIdx) {
                      var viSupport = (refOpts.clearestOptionsVi && refOpts.clearestOptionsVi[optIdx]) ? refOpts.clearestOptionsVi[optIdx] : '';
                      return `
                        <button type="button" class="reflect-opt-btn ${draftClr === opt ? 'selected' : ''}" data-ref-key="clearestIdea" data-ref-val="${escapeHtml(opt)}">
                          <span class="reflect-opt-text">
                            ${opt}
                            ${(isBridge && viSupport) ? `<span style="display:block; font-size:11.5px; color:#0D7C7B; font-style:italic; margin-top:2px;">(${viSupport})</span>` : ''}
                          </span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>

                <div class="reflection-prompt-block" style="margin-top:16px;">
                  <div class="reflect-prompt-label">
                    2. What Topic 1 concept do you still want to review?
                    ${isBridge ? '<div class="prompt-vi bridge" style="font-size:12px; color:#64748B; font-style:italic; margin-top:2px;">2. Khái niệm nào bạn vẫn muốn ôn tập thêm?</div>' : ''}
                  </div>
                  <div class="reflect-options-list" style="margin-top:8px;">
                    ${refOpts.reviewTargets.map(function(rt) {
                      return `
                        <button type="button" class="reflect-opt-btn ${draftRev === rt.id ? 'selected' : ''}" data-ref-key="reviewTarget" data-ref-val="${rt.id}">
                          <span class="reflect-opt-text">${rt.label}${isBridge ? ' (' + rt.labelVi + ')' : ''}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>

                <div class="reflection-prompt-block" style="margin-top:16px;">
                  <div class="reflect-prompt-label">
                    3. How confident do you feel explaining Gene Structure &amp; Genome?
                    ${isBridge ? '<div class="prompt-vi bridge" style="font-size:12px; color:#64748B; font-style:italic; margin-top:2px;">3. Mức độ tự tin của bạn khi giải thích chủ đề này:</div>' : ''}
                  </div>
                  <div class="reflect-confidence-buttons-row" style="display:flex; gap:8px; margin-top:8px;">
                    ${[
                      { id: 'Not confident', vi: 'Chưa tự tin' },
                      { id: 'A bit unsure', vi: 'Còn phân vân' },
                      { id: 'Ready to explain', vi: 'Sẵn sàng giải thích' }
                    ].map(function(item) {
                      var sel = draftCnf === item.id;
                      return `
                        <button type="button" class="reflect-conf-btn ${sel ? 'selected' : ''}" data-ref-key="confidence" data-ref-val="${item.id}" style="flex:1; padding:10px 8px; border-radius:6px; font-size:12.5px; font-weight:600; cursor:pointer; border:1.5px solid ${sel ? 'var(--brand-primary, #0D7C7B)' : '#CBD5E1'}; background:${sel ? 'var(--brand-primary, #0D7C7B)' : '#FFFFFF'}; color:${sel ? '#FFFFFF' : '#334155'};">
                          ${item.id}
                          ${isBridge ? `<span style="display:block; font-size:11px; opacity:0.85; font-weight:normal;">(${item.vi})</span>` : ''}
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>

              <div style="margin-top:20px;">
                <button type="button" class="btn btn-primary btn-lg" id="btn-gsg-finish-topic" style="width:100%;">
                  COMPLETE STAGE 8 &amp; VIEW MY PROGRESS →
                  ${isBridge ? '<span style="display:block; font-size:11.5px; opacity:0.9; font-weight:600;">(HOÀN THÀNH BƯỚC 8 &amp; XEM BÁO CÁO TIẾN ĐỘ)</span>' : ''}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // ROUTE 13: POST-JOURNEY MY PROGRESS (#/my-progress/gene-structure-genome)
  // EXACT DNA MY PROGRESS DETAILED SHELL PARITY
  // --------------------------------------------------------------------------
  function renderMyProgress() {
    var pkg = getPkg();
    var s = loadTopicState();
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var isImmersion = mode === 'immersion';
    var ICONS = getIcons();
    var stages = getStages();
    var termsCount = getTerms().length;
    var fc = s.checkReflect.finalCheck;
    var ref = s.checkReflect.reflection;
    var completedStages = getCanonicalCompletedStages(s);
    var completedCount = Math.min(8, completedStages.length);
    var isJourneyCompleted = !!(s.journeyCompleted || completedCount === 8);
    var statusBadgeText = isJourneyCompleted ? (isBridge ? 'HOÀN THÀNH ✓' : 'COMPLETED ✓') : (completedCount === 0 ? (isBridge ? 'CHƯA BẮT ĐẦU' : 'NOT STARTED') : (isBridge ? 'ĐANG TIẾN HÀNH' : 'IN PROGRESS'));
    var statusBadgeClass = isJourneyCompleted ? 'badge-completed-green' : (completedCount === 0 ? 'badge-neutral' : 'badge-amber');
    
    var rawConfidence = ref.confidence || (isJourneyCompleted ? 'Ready to explain' : 'In progress');
    var readinessObj = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConfidence)
      ? window.BioBridgeBilingualResolver.resolveConfidence(rawConfidence)
      : { en: (isJourneyCompleted ? 'Ready to explain' : 'In progress'), vi: (isJourneyCompleted ? 'Sẵn sàng giải thích' : 'Đang học') };
    var readinessText = readinessObj.en;

    var reviewTargetObj = (pkg.reviewTargetsSupport && ref.reviewTarget && pkg.reviewTargetsSupport[ref.reviewTarget]) || null;
    var refClearestObj = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConceptLabel)
      ? window.BioBridgeBilingualResolver.resolveConceptLabel(ref.clearestIdea || 'Gene concept (DNA segment for RNA or polypeptide/protein)')
      : { en: ref.clearestIdea || 'Gene concept (DNA segment for RNA or polypeptide/protein)', vi: 'Khái niệm gene' };
    var refReviewTargetRaw = ref.reviewTarget || (reviewTargetObj ? reviewTargetObj.title : 'Nothing right now');
    var refReviewObj = (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConceptLabel)
      ? window.BioBridgeBilingualResolver.resolveConceptLabel(refReviewTargetRaw)
      : { en: (reviewTargetObj ? reviewTargetObj.title : (ref.reviewTarget || 'Nothing right now')), vi: '' };

    var strengths = [];
    if (s.completedStages.indexOf('geneStructure') !== -1) {
      strengths.push({
        en: 'General 3-region gene structure (Regulatory, Transcribed, Termination)',
        vi: 'Cấu trúc 3 vùng của gene (Điều hòa, Phiên mã, Kết thúc)'
      });
    }
    if (s.completedStages.indexOf('prokaryoticEukaryotic') !== -1) {
      strengths.push({
        en: 'Prokaryotic vs Eukaryotic gene architecture (exons & introns)',
        vi: 'Kiến trúc gene nhân sơ và nhân thực (exon & intron)'
      });
    }
    if (s.completedStages.indexOf('visualLab') !== -1) {
      strengths.push({
        en: 'Built a complete Gene Model & Genome scale hierarchy',
        vi: 'Lắp ráp mô hình gene hoàn chỉnh & thang tổ chức hệ gene'
      });
    }
    if (s.completedStages.indexOf('explain') !== -1) {
      strengths.push({
        en: 'Scientific English explanation of genes and genomes',
        vi: 'Giải thích cấu trúc gene và hệ gene bằng tiếng Anh khoa học'
      });
    }

    return `
      <div class="page-container progress-page-container topic-accent-gene-structure-genome ${getModeClass(mode)}">
        <div class="progress-header-section">
          <div class="progress-breadcrumb-row" style="margin-bottom: 10px;">
            <a href="#/my-progress" class="breadcrumb-link">← ${isBridge ? 'Quay lại Báo cáo tiến độ chung' : 'Back to Overall My Progress'}</a>
          </div>
          <div class="progress-badge-pill">MY PROGRESS</div>
          <div class="progress-title-row">
            <h1 class="progress-main-title">Your Biology Learning Progress</h1>
          </div>
          ${!isImmersion ? `<div class="progress-subtitle-vi ${mode}">Tiến trình học Sinh học của bạn</div>` : ''}
          <p class="progress-description">
            Review your completed learning journeys, strengths, review targets, and your next recommended step.
            ${isBridge ? '<span style="display:block; font-size:12px; color:#64748B; margin-top:2px;">Xem lại hành trình đã hoàn thành, điểm mạnh, mục tiêu cần ôn tập và bước tiếp theo.</span>' : ''}
          </p>
        </div>

        <!-- Top Summary Cards (4 Cards) -->
        <div class="progress-top-cards-grid">
          <div class="card progress-stat-card">
            <div class="stat-icon-wrap">${ICONS.book || ''}</div>
            <div class="stat-text-col">
              <div class="stat-label">COMPLETED JOURNEYS</div>
              ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Hành trình hoàn thành</div>' : ''}
              <div class="stat-val">${isJourneyCompleted ? 1 : 0}</div>
              <div class="stat-sub">${pkg.metadata.title}</div>
            </div>
          </div>
          <div class="card progress-stat-card">
            <div class="stat-icon-wrap">${ICONS.clock || ''}</div>
            <div class="stat-text-col">
              <div class="stat-label">LEARNING TIME</div>
              ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Thời gian học tập</div>' : ''}
              <div class="stat-val">${s.timeCompleted} min</div>
              <div class="stat-sub">${isBridge ? 'Đã hoàn thành' : 'Completed'}</div>
            </div>
          </div>
          <div class="card progress-stat-card">
            <div class="stat-icon-wrap">${ICONS.goalBio || ''}</div>
            <div class="stat-text-col">
              <div class="stat-label">CORE TERMS</div>
              ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Thuật ngữ cốt lõi</div>' : ''}
              <div class="stat-val">${s.exploredTerms.length} / ${termsCount}</div>
              <div class="stat-sub">${isBridge ? 'Đã khám phá' : 'Explored'}</div>
            </div>
          </div>
          <div class="card progress-stat-card">
            <div class="stat-icon-wrap">${ICONS.chart || ''}</div>
            <div class="stat-text-col">
              <div class="stat-label">CURRENT READINESS</div>
              ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Mức độ sẵn sàng</div>' : ''}
              <div class="stat-val stat-val-readiness">
                <span>${escapeHtml(readinessObj.en)}</span>
                ${isBridge && readinessObj.vi ? `<span class="readiness-vi" style="display:block; font-size:11px; color:#15803D; font-weight:normal;">${escapeHtml(readinessObj.vi)}</span>` : ''}
              </div>
              <div class="stat-sub">${pkg.metadata.title}</div>
            </div>
          </div>
        </div>

        <!-- Middle Grid: Main Topic Card + Strengths + Review Target -->
        <div class="progress-middle-grid">
          <div class="card progress-main-card">
            <div class="main-card-top">
              <div class="main-card-category">BIOLOGY 12 · MOLECULAR GENETICS</div>
              <div class="main-card-hero-row">
                <div class="main-card-thumb" style="display:flex; align-items:center; justify-content:center; background:#F0FDFA;">
                  ${window.BioBridgeGeneStructureVisuals ? window.BioBridgeGeneStructureVisuals.renderTermMiniVisual('gene', { hideCaption: true }) : ''}
                </div>
                <div class="main-card-title-col">
                  <h2 class="main-card-title">${pkg.metadata.title}</h2>
                  ${!isImmersion ? `<div class="main-card-vi ${mode}">${pkg.metadata.titleVi}</div>` : ''}
                  <div class="main-card-status-wrap"><span class="badge ${statusBadgeClass}">${statusBadgeText}</span></div>
                </div>
                <div class="main-card-stats-grid">
                  <div class="stat-mini-item"><span class="mini-icon ring-icon">◎</span><div class="mini-text"><strong>${s.progress}%</strong><span>${isBridge ? 'tiến độ' : 'complete'}</span></div></div>
                  <div class="stat-mini-item"><span class="mini-icon list-icon">≡</span><div class="mini-text"><strong>${completedCount} / 8</strong><span>${isBridge ? 'bước hoàn thành' : 'stages completed'}</span></div></div>
                  <div class="stat-mini-item"><span class="mini-icon clock-icon">🕒</span><div class="mini-text"><strong>${s.timeCompleted} ${isBridge ? 'phút' : 'min'}</strong><span>${isBridge ? 'thời gian học' : 'learning time'}</span></div></div>
                  <div class="stat-mini-item"><span class="mini-icon check-icon">📋</span><div class="mini-text"><span>Final Check:</span><strong>${fc.submitted ? (fc.score + ' / 5 ' + (isBridge ? 'câu đúng' : 'correct')) : (isBridge ? 'Chưa nộp' : 'Not completed')}</strong></div></div>
                  <div class="stat-mini-item"><span class="mini-icon doc-icon">📄</span><div class="mini-text"><span>Stage 7 Task:</span><strong>${s.explain.completed ? (isBridge ? 'Đã hoàn thành' : 'Completed') : (isBridge ? 'Đang học' : 'In progress')}</strong></div></div>
                  <div class="stat-mini-item"><span class="mini-icon flask-icon">⚗</span><div class="mini-text"><span>Visual Lab:</span><strong>${s.visualLabCompleted ? (isBridge ? 'Đã hoàn thành' : 'Completed') : (isBridge ? 'Đang học' : 'In progress')}</strong></div></div>
                </div>
              </div>
            </div>

            <!-- 8-Stage Timeline Bar -->
            <div class="main-card-timeline">
              <div class="timeline-nodes-bar">
                <div class="timeline-track-line"></div>
                <div class="timeline-nodes-row">
                  ${stages.map(function(stg) {
                    var done = isJourneyCompleted || completedStages.indexOf(stg.id) !== -1;
                    return `
                      <a href="${stg.route}?review=1" class="timeline-node-item" title="Review ${stg.title}">
                        <div class="node-circle">${done ? '✓' : '○'}</div>
                        <div class="node-label">${escapeHtml(stg.shortTitle)}</div>
                      </a>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          <div class="card progress-strengths-card">
            <div class="strengths-card-header">
              <span class="strengths-icon">${ICONS.dumbbell || ''}</span>
              <h2 class="strengths-title">YOUR STRENGTHS${isBridge ? '<span class="pill-vi"> (ĐIỂM MẠNH)</span>' : ''}</h2>
            </div>
            <div class="strengths-list">
              ${strengths.length > 0 ? strengths.map(function(st) {
                return `
                  <div class="strength-item">
                    <span class="strength-check">✓</span>
                    <div class="strength-text-wrap">
                      <div class="strength-text">${st.en}</div>
                      ${isBridge ? `<div class="strength-vi" style="font-size:11.5px; color:#047857;">${st.vi}</div>` : ''}
                    </div>
                  </div>
                `;
              }).join('') : `<div class="strength-item" style="color:#64748B; font-style:italic;"><span class="strength-text">${isBridge ? 'Hoàn thành các bước để mở hồ sơ điểm mạnh.' : 'Complete stages to unlock your strengths profile.'}</span></div>`}
            </div>
            <div class="strengths-footnote">${isBridge ? 'Các năng lực này được chứng minh qua Phòng thí nghiệm mô phỏng, Luyện tập và Giải thích khoa học.' : 'These concepts were demonstrated across Visual Lab, Practice, and Explain activities.'}</div>
          </div>

          <div class="card progress-review-card ${reviewTargetObj ? 'optional-target' : 'no-review-needed'}">
            <div class="review-card-header">
              <span class="review-card-icon">${ICONS.target || ''}</span>
              <h2 class="review-card-title">${reviewTargetObj ? ('REVIEW TARGET' + (isBridge ? ' (MỤC TIÊU ÔN TẬP)' : '')) : ('NO REVIEW NEEDED RIGHT NOW ✓' + (isBridge ? '<span style="display:block; font-size:12px; font-weight:700;">(HIỆN KHÔNG CẦN ÔN LẠI ✓)</span>' : ''))}</h2>
            </div>
            <h3 class="review-concept-title">${reviewTargetObj ? (reviewTargetObj.title + (isBridge && reviewTargetObj.titleVi ? ' (' + reviewTargetObj.titleVi + ')' : '')) : ('All core concepts on track' + (isBridge ? ' (Tất cả khái niệm cốt lõi đều đạt)' : ''))}</h3>
            <p class="review-concept-desc">
              ${isBridge ? 'Ôn lại bất kỳ bước nào của Gene, cấu trúc gene và hệ gene ở chế độ Ôn tập mà không làm thay đổi tiến độ.' : 'Revisit any stage of Gene Structure & Genome in Review Mode without losing progress.'}
            </p>
            <div class="review-card-cta" style="margin-top:auto;">
              <a href="${reviewTargetObj ? reviewTargetObj.route : '#/gene-structure-genome/journey?review=1'}" class="btn btn-outline btn-review-cta">
                ${reviewTargetObj ? ('REVIEW THIS CONCEPT' + (isBridge ? ' (ÔN LẠI)' : '')) : ('VIEW JOURNEY TIMELINE' + (isBridge ? ' (XEM TIẾN TRÌNH)' : ''))}
              </a>
            </div>
          </div>
        </div>

        <!-- Lower Section: 4 Sub-Cards Grid (Exact DNA Reference) -->
        <div class="progress-lower-grid">
          <div class="card progress-sub-card">
            <div class="sub-card-header"><span class="sub-card-icon">${ICONS.chart || ''}</span><h3 class="sub-card-title">SCIENCE ENGLISH PROGRESS${isBridge ? '<span class="pill-vi"> (TIẾNG ANH KHOA HỌC)</span>' : ''}</h3></div>
            <div class="sub-card-list">
              <div class="sub-list-item"><span class="item-check done">✓</span><span class="item-text">${s.exploredTerms.length} / ${termsCount} core terms explored${isBridge ? ' (thuật ngữ)' : ''}</span></div>
              <div class="sub-list-item"><span class="item-check done">✓</span><span class="item-text">Pronunciation trainer available${isBridge ? ' (luyện phát âm)' : ''}</span></div>
              <div class="sub-list-item"><span class="item-check ${s.explain.completed ? 'done' : 'avail'}">${s.explain.completed ? '✓' : '○'}</span><span class="item-text">Scientific explanation rubric (${s.explain.score || 0}/7 criteria met)${isBridge ? ' (tiêu chí đạt)' : ''}</span></div>
              <div class="sub-list-item"><span class="item-check done">✓</span><span class="item-text">Learning Mode: <span class="badge mode-pill-badge">${mode.toUpperCase()}</span></span></div>
            </div>
            <div class="sub-card-footnote">${isBridge ? 'Bạn có thể mô tả cấu trúc gene, phân biệt nhân sơ/nhân thực và hệ gene bằng tiếng Anh khoa học.' : 'You can describe gene structure, prokaryotic vs eukaryotic genes, and genome organization in scientific English.'}</div>
          </div>

          <div class="card progress-sub-card">
            <div class="sub-card-header"><span class="sub-card-icon">${ICONS.clipboard || ''}</span><h3 class="sub-card-title">LEARNING EVIDENCE${isBridge ? '<span class="pill-vi"> (MINH CHỨNG HỌC TẬP)</span>' : ''}</h3></div>
            <div class="evidence-list">
              <div class="evidence-row">
                <div class="evidence-icon-wrap">${ICONS.flask || ''}</div>
                <div class="evidence-info">
                  <div class="evidence-name">Visual Lab: Build a Gene Model${isBridge ? ' (Mô hình Gene)' : ''}</div>
                  <div class="evidence-topic">6 interactive missions${isBridge ? ' (6 nhiệm vụ tương tác)' : ''}</div>
                </div>
                <span class="evidence-badge badge-completed">${s.visualLabCompleted ? (isBridge ? 'Đạt ✓' : 'Done ✓') : (isBridge ? 'Đang học' : 'Pending')}</span>
              </div>
              <div class="evidence-row">
                <div class="evidence-icon-wrap">${ICONS.target || ''}</div>
                <div class="evidence-info">
                  <div class="evidence-name">Practice &amp; Games${isBridge ? ' (Luyện tập)' : ''}</div>
                  <div class="evidence-topic">${getCorePracticeCount(s)}/3 core activities${isBridge ? ' (hoạt động cốt lõi)' : ''}</div>
                </div>
                <span class="evidence-badge badge-completed">${s.practiceCompleted ? (isBridge ? 'Đạt ✓' : 'Done ✓') : (isBridge ? 'Đang học' : 'In progress')}</span>
              </div>
              <div class="evidence-row">
                <div class="evidence-icon-wrap">${ICONS.goalLang || ''}</div>
                <div class="evidence-info">
                  <div class="evidence-name">Final Check${isBridge ? ' (Kiểm tra cuối)' : ''}</div>
                  <div class="evidence-topic">5 core concept questions${isBridge ? ' (5 câu hỏi trọng tâm)' : ''}</div>
                </div>
                <span class="evidence-badge badge-score">${fc.submitted ? (fc.score + '/5') : (isBridge ? 'Chưa nộp' : 'Pending')}</span>
              </div>
            </div>
          </div>

          <div class="card progress-sub-card">
            <div class="sub-card-header">
              <span class="sub-card-icon">${ICONS.chat || ''}</span>
              <h3 class="sub-card-title">YOUR REFLECTION</h3>
              ${isBridge ? '<span style="font-size:11.5px; color:#0369A1; font-style:italic; font-weight:700; margin-left:6px;">SUY NGẪM CỦA BẠN</span>' : ''}
            </div>
            <div class="reflection-display-list">
              <div class="reflection-display-group">
                <div class="reflection-field-label">Clearest idea:</div>
                <div class="reflection-field-box">
                  <span>${escapeHtml(refClearestObj.en)}</span>
                  ${isBridge && refClearestObj.vi ? `<span class="field-vi" style="display:block; font-size:11px; color:#15803D; font-style:italic;">${escapeHtml(refClearestObj.vi)}</span>` : ''}
                </div>
              </div>
              <div class="reflection-display-group">
                <div class="reflection-field-label">Review target:</div>
                <div class="reflection-field-box">
                  <span>${escapeHtml(refReviewObj.en)}</span>
                  ${isBridge && refReviewObj.vi ? `<span class="field-vi" style="display:block; font-size:11px; color:#15803D; font-style:italic;">${escapeHtml(refReviewObj.vi)}</span>` : ''}
                </div>
              </div>
              <div class="reflection-display-group">
                <div class="reflection-field-label">Confidence:</div>
                <div class="reflection-field-box confidence-highlight">
                  <span>${escapeHtml(readinessObj.en)}</span>
                  ${isBridge && readinessObj.vi ? `<span class="field-vi" style="display:block; font-size:11px; color:#15803D; font-style:italic;">${escapeHtml(readinessObj.vi)}</span>` : ''}
                </div>
              </div>
            </div>
          </div>

          <div class="progress-sub-col-split">
            <div class="card next-step-box explore">
              <div class="next-step-header">
                <span class="next-step-icon">${ICONS.lightbulb || ''}</span>
                <h3 class="next-step-title">NEXT RECOMMENDED STEP</h3>
                ${isBridge ? '<span style="font-size:11px; color:#B45309; font-style:italic; font-weight:700; margin-left:6px;">BƯỚC TIẾP THEO</span>' : ''}
              </div>
              <div class="next-step-concept">
                ${isJourneyCompleted
                  ? ('RNA & Transcription' + (isBridge ? '<div class="concept-vi" style="font-size:12px; font-weight:600; color:#0D7C7B;">RNA và quá trình phiên mã</div>' : ''))
                  : ('Step 8: Check & Reflect' + (isBridge ? '<div class="concept-vi" style="font-size:12px; font-weight:600; color:#0D7C7B;">Bước 8: Kiểm tra & Phản tư</div>' : ''))}
              </div>
              <p class="next-step-desc">
                ${isJourneyCompleted
                  ? 'Mastered Gene Structure & Genome! Continue your Molecular Genetics pathway with RNA chemical structure and transcription mechanics.'
                  : (fc.submitted
                      ? 'Final Check is submitted (' + fc.score + '/5). Complete your self-reflection to finish the journey.'
                      : 'Continue your 8-stage learning journey right where you left off.')}
                ${isBridge ? ('<br><span style="font-size:12px; color:#0D7C7B;">' + (isJourneyCompleted ? 'Đã làm chủ Cấu trúc gene & Hệ gene! Tiếp tục khám phá cấu trúc RNA và cơ chế phiên mã.' : (fc.submitted ? 'Đã nộp bài kiểm tra cuối (' + fc.score + '/5). Hoàn tất phần tự phản tư để hoàn thành chủ đề.' : 'Tiếp tục hành trình học tập 8 bước ngay tại nơi bạn dừng lại.')) + '</span>') : ''}
              </p>
              <div class="next-step-action-row">
                <a href="${isJourneyCompleted ? '#/rna-transcription' : '#/gene-structure-genome/check-reflect'}" class="btn btn-outline btn-next-step" id="btn-next-step-cta">
                  ${isJourneyCompleted
                    ? ('START RNA & TRANSCRIPTION →' + (isBridge ? '<span style="display:block; font-size:10.5px; opacity:0.85;">BẮT ĐẦU RNA & PHIÊN MÃ →</span>' : ''))
                    : ((fc.submitted ? 'FINISH CHECK & REFLECT →' : 'CONTINUE STEP 8 →') + (isBridge ? '<span style="display:block; font-size:10.5px; opacity:0.85;">TIẾP TỤC →</span>' : ''))}
                </a>
              </div>
            </div>

            ${!isJourneyCompleted ? `
              <div class="card continue-learning-box" onclick="window.location.hash='#/gene-structure-genome/check-reflect'" style="cursor:pointer;">
                <div class="continue-header">
                  <span class="continue-icon">${ICONS.book || ''}</span>
                  <h3 class="continue-title">CONTINUE LEARNING</h3>
                  ${isBridge ? '<span style="font-size:11px; color:#15803D; font-style:italic; font-weight:700; margin-left:6px;">TIẾP TỤC HỌC TẬP</span>' : ''}
                </div>
                <div class="continue-item-row">
                  <div class="continue-item-icon">${ICONS.logo || ''}</div>
                  <div class="continue-item-info">
                    <div class="continue-item-name">Gene Structure & Genome</div>
                    ${!isImmersion ? `<div class="continue-item-vi ${mode}">Gene, cấu trúc gene và hệ gene</div>` : ''}
                    <div class="continue-item-desc">
                      In progress: Complete Step 8 to finish topic.
                      ${isBridge ? '<br><span style="font-size:11px; color:#0D7C7B;">Đang học: Hoàn thành Bước 8 để kết thúc chủ đề.</span>' : ''}
                    </div>
                  </div>
                  <span class="badge badge-amber">${isBridge ? 'Đang học' : 'In Progress'}</span>
                </div>
              </div>
            ` : ''}
          </div>
        </div>

        <div class="progress-bottom-actions-row">
          <div class="bottom-secondary-btns">
            ${isJourneyCompleted ? `
              <a href="#/gene-structure-genome/journey?review=1" class="btn btn-secondary">
                ${ICONS.book || ''}
                <span>VIEW COMPLETED JOURNEY</span>
                ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; opacity:0.85;">XEM LẠI HÀNH TRÌNH</span>' : ''}
              </a>
            ` : `
              <a href="#/gene-structure-genome/check-reflect" class="btn btn-primary">
                ${ICONS.book || ''}
                <span>CONTINUE JOURNEY</span>
                ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; opacity:0.85;">TIẾP TỤC HÀNH TRÌNH</span>' : ''}
              </a>
            `}
            <a href="#/gene-structure-genome/practice?review=1" class="btn btn-secondary">
              ${ICONS.target || ''}
              <span>REVIEW PRACTICE</span>
              ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; opacity:0.85;">ÔN LUYỆN</span>' : ''}
            </a>
            <a href="#/gene-structure-genome/explain?review=1" class="btn btn-secondary">
              ${ICONS.goalLang || ''}
              <span>VIEW FINAL EXPLANATION</span>
              ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; opacity:0.85;">XEM BÀI GIẢI THÍCH</span>' : ''}
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // EVENT DISPATCHER & RERENDER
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
      geneStructure: renderGeneStructure,
      prokaryoticEukaryotic: renderProkVsEuk,
      visualLab: renderVisualLab,
      practice: renderPracticeHub,
      practiceResult: renderPracticeResult,
      explain: renderExplain,
      checkReflect: renderCheckReflect,
      myProgress: renderMyProgress
    };
    var fn = map[viewKey];
    if (typeof fn === 'function') {
      container.innerHTML = fn();
      attachViewEvents(viewKey);
    }
  }

  function attachViewEvents(viewKey) {
    var container = document.getElementById('main-content');
    if (!container) return;
    var pkg = getPkg();
    var review = isReviewMode();

    if (viewKey === 'discover') {
      container.querySelectorAll('[data-zoom-scale]').forEach(function(el) {
        el.addEventListener('click', function() {
          ui.discoverZoomScale = el.getAttribute('data-zoom-scale');
          rerenderCurrentView('discover');
        });
      });
      container.querySelectorAll('[data-discover-step]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.discoverQIdx = Number(btn.getAttribute('data-discover-step'));
          rerenderCurrentView('discover');
        });
      });
      var btnNextQ = document.getElementById('btn-gsg-next-q');
      if (btnNextQ) {
        btnNextQ.addEventListener('click', function() {
          ui.discoverQIdx = Math.min(pkg.discover.questions.length - 1, ui.discoverQIdx + 1);
          rerenderCurrentView('discover');
        });
      }
      container.querySelectorAll('[data-discover-q]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var qid = btn.getAttribute('data-discover-q');
          var optIdx = Number(btn.getAttribute('data-discover-opt'));
          var s = loadTopicState();
          s.discoverAnswers[qid] = optIdx;
          saveTopicState(s);
          rerenderCurrentView('discover');
        });
      });
      var btnDoneDisc = document.getElementById('btn-gsg-complete-discover');
      if (btnDoneDisc) {
        btnDoneDisc.addEventListener('click', function() {
          completeStageSafe('discover', function(s) { s.discoverCompleted = true; });
          window.location.hash = '#/gene-structure-genome/biolexicon' + (review ? '?review=1' : '');
        });
      }
      var btnMainDisc = document.getElementById('btn-discover-continue-main');
      if (btnMainDisc) {
        btnMainDisc.addEventListener('click', function() {
          completeStageSafe('discover', function(s) { s.discoverCompleted = true; });
          window.location.hash = '#/gene-structure-genome/biolexicon' + (review ? '?review=1' : '');
        });
      }
    }

    if (viewKey === 'biolexicon') {
      window.BioBridgeComponents.attachBioLexiconEvents(container, 'gene-structure-genome', function() {
        rerenderCurrentView('biolexicon');
      });
    }

    if (viewKey === 'geneStructure') {
      container.querySelectorAll('[data-gene-region]').forEach(function(el) {
        el.addEventListener('click', function() {
          ui.stage3Region = el.getAttribute('data-gene-region');
          var s = loadTopicState();
          if (s.geneStructureViewed.indexOf(ui.stage3Region) === -1) {
            s.geneStructureViewed.push(ui.stage3Region);
            saveTopicState(s);
          }
          rerenderCurrentView('geneStructure');
        });
      });
      container.querySelectorAll('[data-s3-term]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var tid = btn.getAttribute('data-s3-term');
          ui.stage3TooltipTerm = (ui.stage3TooltipTerm === tid) ? null : tid;
          rerenderCurrentView('geneStructure');
        });
      });
      container.querySelectorAll('[data-s3-qc]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.stage3QuickAns = Number(btn.getAttribute('data-s3-qc'));
          rerenderCurrentView('geneStructure');
        });
      });
      var btnDoneS3 = document.getElementById('btn-gsg-complete-s3');
      if (btnDoneS3) {
        btnDoneS3.addEventListener('click', function() {
          completeStageSafe('geneStructure', function(s) { s.geneStructureCompleted = true; });
          window.location.hash = '#/gene-structure-genome/prokaryotic-eukaryotic' + (review ? '?review=1' : '');
        });
      }
    }

    if (viewKey === 'prokaryoticEukaryotic') {
      var btnLbl = document.getElementById('btn-gsg-toggle-labels');
      if (btnLbl) btnLbl.addEventListener('click', function() { ui.stage4ShowLabels = !ui.stage4ShowLabels; rerenderCurrentView('prokaryoticEukaryotic'); });
      container.querySelectorAll('[data-arch-part]').forEach(function(el) {
        el.addEventListener('click', function() { ui.stage4SelectedPart = el.getAttribute('data-arch-part'); rerenderCurrentView('prokaryoticEukaryotic'); });
      });
      container.querySelectorAll('[data-s4-sort]').forEach(function(btn) {
        btn.addEventListener('click', function() { ui.stage4Classify[btn.getAttribute('data-s4-sort')] = btn.getAttribute('data-s4-group'); rerenderCurrentView('prokaryoticEukaryotic'); });
      });
      var btnDoneS4 = document.getElementById('btn-gsg-complete-s4');
      if (btnDoneS4) btnDoneS4.addEventListener('click', function() {
        completeStageSafe('prokaryoticEukaryotic', function(s) { s.prokEukCompleted = true; });
        window.location.hash = '#/gene-structure-genome/visual-lab' + (review ? '?review=1' : '');
      });
    }

    if (viewKey === 'visualLab') {
      var host = document.getElementById('gsg-visual-lab-host');
      if (host && window.BioBridgeGeneStructureLab) {
        window.BioBridgeGeneStructureLab.attachEvents(
          host,
          function() { rerenderCurrentView('visualLab'); },
          function() { completeStageSafe('visualLab', function(s) { s.visualLabCompleted = true; }); }
        );
      }
    }

    if (viewKey === 'practice') {
      // 1. Navigation into activity & back to Hub
      container.querySelectorAll('[data-open-practice]').forEach(function(el) {
        el.addEventListener('click', function() {
          ui.activePracticeId = el.getAttribute('data-open-practice');
          rerenderCurrentView('practice');
        });
      });
      container.querySelectorAll('#btn-practice-back-hub, .btn-back-hub, .btn-back-hub-inline').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.activePracticeId = null;
          rerenderCurrentView('practice');
        });
      });

      // 2. Activity 01: Gene Part Match (Immediate Feedback)
      var actMatch = pkg.practice.activities.find(function(a) { return a.id === 'genePartMatch'; });
      container.querySelectorAll('[data-match-left]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var pId = btn.getAttribute('data-match-left');
          if (ui.matchLocked && ui.matchLocked[pId]) return;
          ui.matchLeftSelected = pId;
          ui.matchFeedback = null;
          ui.matchShakeRight = null;
          rerenderCurrentView('practice');
        });
      });
      container.querySelectorAll('[data-match-right]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var rId = btn.getAttribute('data-match-right');
          if (ui.matchLocked && ui.matchLocked[rId]) return;

          if (!ui.matchLeftSelected) {
            ui.matchFeedback = { ok: false, msg: 'Select a gene component on the left first, then click its role here.' };
            rerenderCurrentView('practice');
            return;
          }

          var selectedLeftId = ui.matchLeftSelected;
          var pLeft = actMatch ? actMatch.pairs.find(function(p) { return p.id === selectedLeftId; }) : null;

          if (rId === selectedLeftId) {
            // Correct match!
            if (!ui.matchLocked) ui.matchLocked = {};
            ui.matchLocked[selectedLeftId] = true;
            ui.matchLeftSelected = null;
            ui.matchShakeRight = null;
            ui.matchFeedback = { ok: true, msg: '✓ Correct! Matched ' + (pLeft ? pLeft.left : 'component') + '.' };

            var s = loadTopicState();
            if (actMatch && Object.keys(ui.matchLocked).length === actMatch.pairs.length) {
              s.practice.genePartMatchCompleted = true;
              if (getCorePracticeCount(s) === 3) {
                s.practiceCompleted = true;
                if (s.completedStages.indexOf('practiceGames') === -1) s.completedStages.push('practiceGames');
              }
            }
            saveTopicState(s);
          } else {
            // Wrong match!
            ui.matchShakeRight = rId;
            ui.matchFeedback = { ok: false, msg: '✗ Not quite. ' + (pLeft ? pLeft.left : 'This component') + ' does not match that role. Try another role!' };
            var s = loadTopicState();
            if (pLeft) recordMistake(s, pLeft.conceptId, actMatch ? actMatch.titleEn : 'Gene Part Match');
            saveTopicState(s);
          }
          rerenderCurrentView('practice');
        });
      });
      var btnResetMatch = document.getElementById('btn-gsg-retry-match');
      if (btnResetMatch) {
        btnResetMatch.addEventListener('click', function() {
          ui.matchLocked = {};
          ui.matchLeftSelected = null;
          ui.matchFeedback = null;
          ui.matchShakeRight = null;
          rerenderCurrentView('practice');
        });
      }

      // 3. Activity 02: Prokaryote or Eukaryote? (Immediate verification per card)
      var actProkEuk = pkg.practice.activities.find(function(a) { return a.id === 'prokOrEuk'; });
      container.querySelectorAll('[data-cl-card]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var cId = btn.getAttribute('data-cl-card');
          var pick = btn.getAttribute('data-cl-val');
          if (!ui.classifyDone) ui.classifyDone = {};
          if (!ui.classifyChoice) ui.classifyChoice = {};
          if (ui.classifyDone[cId]) return;

          ui.classifyChoice[cId] = pick;
          var card = actProkEuk ? actProkEuk.cards.find(function(c) { return c.id === cId; }) : null;
          var s = loadTopicState();

          if (card && pick === card.answer) {
            ui.classifyDone[cId] = true;
            ui.classifyShake = null;
            if (actProkEuk && actProkEuk.cards.every(function(c) { return ui.classifyDone[c.id]; })) {
              s.practice.prokOrEukCompleted = true;
              if (getCorePracticeCount(s) === 3) {
                s.practiceCompleted = true;
                if (s.completedStages.indexOf('practiceGames') === -1) s.completedStages.push('practiceGames');
              }
            }
          } else {
            ui.classifyShake = cId;
            if (card) recordMistake(s, card.conceptId, actProkEuk ? actProkEuk.titleEn : 'Prokaryote or Eukaryote?');
          }
          saveTopicState(s);
          rerenderCurrentView('practice');
        });
      });
      var btnRetryClassify = document.getElementById('btn-gsg-retry-classify');
      if (btnRetryClassify) {
        btnRetryClassify.addEventListener('click', function() {
          ui.classifyDone = {};
          ui.classifyChoice = {};
          ui.classifyShake = null;
          rerenderCurrentView('practice');
        });
      }

      // 4. Activity 03: Genome Builder (Interactive Sequencing with Up/Down buttons)
      var actSeq = pkg.practice.activities.find(function(a) { return a.id === 'genomeOrganization'; });
      container.querySelectorAll('[data-seq-round]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.seqRoundIdx = Number(btn.getAttribute('data-seq-round'));
          ui.seqCurrentOrder = null;
          ui.seqFeedback = null;
          rerenderCurrentView('practice');
        });
      });
      container.querySelectorAll('[data-seq-move]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var dir = btn.getAttribute('data-seq-move');
          var idx = Number(btn.getAttribute('data-seq-idx'));
          if (!Array.isArray(ui.seqCurrentOrder)) return;
          var targetIdx = dir === 'up' ? idx - 1 : idx + 1;
          if (targetIdx < 0 || targetIdx >= ui.seqCurrentOrder.length) return;
          var temp = ui.seqCurrentOrder[idx];
          ui.seqCurrentOrder[idx] = ui.seqCurrentOrder[targetIdx];
          ui.seqCurrentOrder[targetIdx] = temp;
          ui.seqFeedback = null;
          rerenderCurrentView('practice');
        });
      });
      var btnCheckSeq = document.getElementById('btn-gsg-check-seq');
      if (btnCheckSeq && actSeq) {
        btnCheckSeq.addEventListener('click', function() {
          var round = actSeq.rounds[ui.seqRoundIdx] || actSeq.rounds[0];
          var currentLabels = (ui.seqCurrentOrder || []).map(function(item) { return item.label; });
          var isMatch = JSON.stringify(currentLabels) === JSON.stringify(round.correctOrder);
          var s = loadTopicState();

          if (!ui.seqRoundDone) ui.seqRoundDone = {};
          if (isMatch) {
            ui.seqRoundDone[round.id] = true;
            ui.seqFeedback = { ok: true, msg: '✓ Correct scientific sequence: ' + round.correctOrder.join(' → ') };
            if (actSeq.rounds.every(function(r) { return ui.seqRoundDone[r.id]; })) {
              s.practice.genomeOrganizationCompleted = true;
              if (getCorePracticeCount(s) === 3) {
                s.practiceCompleted = true;
                if (s.completedStages.indexOf('practiceGames') === -1) s.completedStages.push('practiceGames');
              }
            }
          } else {
            ui.seqFeedback = { ok: false, msg: '✗ Not quite in the correct scientific order. Adjust the items using ▲ Up and ▼ Down controls.' };
            recordMistake(s, round.conceptId, actSeq.titleEn);
          }
          saveTopicState(s);
          rerenderCurrentView('practice');
        });
      }
      var btnNextSeqRound = document.getElementById('btn-gsg-next-seq-round');
      if (btnNextSeqRound) {
        btnNextSeqRound.addEventListener('click', function() {
          ui.seqRoundIdx = 1;
          ui.seqCurrentOrder = null;
          ui.seqFeedback = null;
          rerenderCurrentView('practice');
        });
      }
      var btnResetSeq = document.getElementById('btn-gsg-reset-seq');
      if (btnResetSeq && actSeq) {
        btnResetSeq.addEventListener('click', function() {
          var round = actSeq.rounds[ui.seqRoundIdx] || actSeq.rounds[0];
          ui.seqCurrentOrder = round.items.slice();
          ui.seqFeedback = null;
          rerenderCurrentView('practice');
        });
      }
      var btnRetrySeq = document.getElementById('btn-gsg-retry-seq');
      if (btnRetrySeq && actSeq) {
        btnRetrySeq.addEventListener('click', function() {
          ui.seqRoundDone = {};
          ui.seqRoundIdx = 0;
          ui.seqCurrentOrder = null;
          ui.seqFeedback = null;
          rerenderCurrentView('practice');
        });
      }

      // 5. Activity 04: Spot the Error (Immediate option feedback)
      var actSpot = pkg.practice.activities.find(function(a) { return a.id === 'spotError'; });
      container.querySelectorAll('[data-opt-act="spotError"]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var qId = btn.getAttribute('data-opt-q');
          var optIdx = Number(btn.getAttribute('data-opt-idx'));
          if (!ui.spotAnswers) ui.spotAnswers = {};
          ui.spotAnswers[qId] = optIdx;

          var q = actSpot ? actSpot.questions.find(function(item) { return item.id === qId; }) : null;
          var s = loadTopicState();
          s.practice.spotErrorAttempted = true;
          if (q && optIdx === q.correctIndex) {
            s.practice.spotErrorCorrect = true;
          } else if (q) {
            recordMistake(s, q.conceptId, actSpot ? actSpot.titleEn : 'Spot the Error');
          }
          saveTopicState(s);
          rerenderCurrentView('practice');
        });
      });

      // 6. Activity 05: Gene Structure Challenge (2-Step Progressive Interaction)
      var actChallenge = pkg.practice.activities.find(function(a) { return a.id === 'structureChallenge'; });
      var step1Data = (actChallenge && actChallenge.step1) || {};
      var step2Data = (actChallenge && actChallenge.step2) || {};

      // Label selection from tray
      container.querySelectorAll('[data-challenge-label]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.challengeSelectedLabel = btn.getAttribute('data-challenge-label');
          ui.challengeFeedback = null;
          ui.challengeShakeSlot = null;
          rerenderCurrentView('practice');
        });
      });

      // Target slot click
      container.querySelectorAll('[data-challenge-slot]').forEach(function(slotEl) {
        slotEl.addEventListener('click', function() {
          var slotId = slotEl.getAttribute('data-challenge-slot');
          var isStep1 = (ui.challengeStep || 1) === 1;
          var placedMap = isStep1 ? (ui.challengeStep1Placed = ui.challengeStep1Placed || {}) : (ui.challengeStep2Placed = ui.challengeStep2Placed || {});

          if (placedMap[slotId]) return;

          if (!ui.challengeSelectedLabel) {
            ui.challengeFeedback = { ok: false, msg: 'Select a label from the tray below first, then click this slot to place it!' };
            rerenderCurrentView('practice');
            return;
          }

          var activeSlots = isStep1 ? (step1Data.slots || []) : (step2Data.slots || []);
          var slotObj = activeSlots.find(function(s) { return s.id === slotId; });
          var selectedLabelId = ui.challengeSelectedLabel;

          if (slotObj && slotObj.target === selectedLabelId) {
            // Correct placement!
            placedMap[slotId] = selectedLabelId;
            ui.challengeSelectedLabel = null;
            ui.challengeShakeSlot = null;
            ui.challengePlaced = Object.assign({}, ui.challengeStep1Placed, ui.challengeStep2Placed);

            if (isStep1) {
              var isAllStep1 = Object.keys(ui.challengeStep1Placed).length === (step1Data.slots ? step1Data.slots.length : 3);
              ui.challengeFeedback = {
                ok: true,
                msg: isAllStep1
                  ? '✓ General gene structure completed! All 3 major regions placed accurately.'
                  : '✓ Correct! Placed ' + slotObj.zoneLabel + ' accurately.'
              };
            } else {
              var isAllStep2 = Object.keys(ui.challengeStep2Placed).length === (step2Data.slots ? step2Data.slots.length : 5);
              ui.challengeFeedback = {
                ok: true,
                msg: selectedLabelId === 'exon'
                  ? '✓ Correct! Exons are retained in the mature RNA after processing.'
                  : '✓ Correct! Introns are transcribed into the primary RNA transcript and removed during RNA processing.'
              };
              if (isAllStep2) {
                var s = loadTopicState();
                s.practice.structureChallengeAttempted = true;
                s.practice.structureChallengeCorrect = true;
                saveTopicState(s);
              }
            }
          } else {
            // Wrong placement - do NOT reveal answer!
            ui.challengeShakeSlot = slotId;
            ui.challengeSelectedLabel = null;
            ui.challengeFeedback = {
              ok: false,
              msg: isStep1
                ? '✗ Not quite. Consider which region comes before or after the transcribed sequence.'
                : '✗ Not quite. Consider whether this sequence is retained in mature mRNA or removed during splicing.'
            };
            var s = loadTopicState();
            if (slotObj) recordMistake(s, slotObj.target, actChallenge ? actChallenge.titleEn : 'Structure Challenge');
            saveTopicState(s);
          }
          rerenderCurrentView('practice');
        });
      });

      // Next Step button
      var btnNextStep = document.getElementById('btn-challenge-next-step');
      if (btnNextStep) {
        btnNextStep.addEventListener('click', function() {
          ui.challengeStep = 2;
          ui.challengeSelectedLabel = null;
          ui.challengeFeedback = null;
          ui.challengeShakeSlot = null;
          ui.challengeShowHint = false;
          rerenderCurrentView('practice');
        });
      }

      // Previous Step button (available on Step 2 and completion card)
      container.querySelectorAll('#btn-challenge-prev-step').forEach(function(btnPrev) {
        btnPrev.addEventListener('click', function() {
          ui.challengeStep = 1;
          ui.challengeSelectedLabel = null;
          ui.challengeFeedback = null;
          ui.challengeShakeSlot = null;
          ui.challengeShowHint = false;
          // IMPORTANT: ui.challengeStep1Placed & ui.challengeStep2Placed are PRESERVED!
          rerenderCurrentView('practice');
        });
      });

      // Reset Step button (resets ONLY current step)
      var btnResetStep = document.getElementById('btn-challenge-reset-step');
      if (btnResetStep) {
        btnResetStep.addEventListener('click', function() {
          if ((ui.challengeStep || 1) === 1) {
            ui.challengeStep1Placed = {};
          } else {
            ui.challengeStep2Placed = {};
          }
          ui.challengeSelectedLabel = null;
          ui.challengeFeedback = null;
          ui.challengeShakeSlot = null;
          ui.challengeShowHint = false;
          ui.challengePlaced = Object.assign({}, ui.challengeStep1Placed, ui.challengeStep2Placed);
          rerenderCurrentView('practice');
        });
      }

      // Need Hint button
      var btnHint = document.getElementById('btn-challenge-need-hint');
      if (btnHint) {
        btnHint.addEventListener('click', function() {
          ui.challengeShowHint = !ui.challengeShowHint;
          rerenderCurrentView('practice');
        });
      }

      // Retry Challenge button
      var btnRetryChallenge = document.getElementById('btn-gsg-retry-challenge');
      if (btnRetryChallenge) {
        btnRetryChallenge.addEventListener('click', function() {
          ui.challengeStep = 1;
          ui.challengeStep1Placed = {};
          ui.challengeStep2Placed = {};
          ui.challengePlaced = {};
          ui.challengeSelectedLabel = null;
          ui.challengeFeedback = null;
          ui.challengeShakeSlot = null;
          ui.challengeShowHint = false;
          rerenderCurrentView('practice');
        });
      }

      // 7. Activity 06: Mistake Review (Adaptive Retrieval)
      container.querySelectorAll('[data-mistake-cid]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var cid = btn.getAttribute('data-mistake-cid');
          var idx = Number(btn.getAttribute('data-mistake-idx'));
          if (!ui.mistakeAnswers) ui.mistakeAnswers = {};
          ui.mistakeAnswers[cid] = idx;

          var card = pkg.practice.mistakeCards[cid] || pkg.practice.mistakeCards.geneConcept;
          if (idx === card.correctIndex) {
            var s = loadTopicState();
            s.practice.mistakes.forEach(function(m) { if (m.conceptId === cid) m.resolved = true; });
            if (s.practice.mistakes.every(function(m) { return m.resolved; })) {
              s.practice.mistakeReviewCompleted = true;
            }
            saveTopicState(s);
          }
          rerenderCurrentView('practice');
        });
      });
    }

    if (viewKey === 'explain') {
      container.querySelectorAll('[data-explain-mode]').forEach(function(btn) {
        btn.addEventListener('click', function() { ui.explainMode = btn.getAttribute('data-explain-mode'); rerenderCurrentView('explain'); });
      });
      var ta = document.getElementById('gsg-explain-textarea');
      if (ta) {
        ta.addEventListener('input', function() {
          var s = loadTopicState();
          if (ui.explainMode === 'speak') s.explain.spokenTranscript = ta.value;
          else s.explain.writtenResponse = ta.value;
          var res = evaluateExplainConfigDriven(ta.value, pkg.explain.criteria);
          s.explain.scienceChecks = res.checks; s.explain.score = res.score;
          saveTopicState(s);
        });
      }
      container.querySelectorAll('[data-insert-word]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var w = btn.getAttribute('data-insert-word');
          var s = loadTopicState();
          var cur = ui.explainMode === 'speak' ? (s.explain.spokenTranscript || '') : (s.explain.writtenResponse || '');
          var nextVal = cur ? (cur.trim() + ' ' + w + ' ') : (w + ' ');
          if (ui.explainMode === 'speak') s.explain.spokenTranscript = nextVal;
          else s.explain.writtenResponse = nextVal;
          saveTopicState(s); rerenderCurrentView('explain');
        });
      });
      var btnEdit = document.getElementById('btn-gsg-edit-explain');
      if (btnEdit) btnEdit.addEventListener('click', function() { ui.explainEditing = true; rerenderCurrentView('explain'); });
      var btnRead = document.getElementById('btn-gsg-read-aloud');
      if (btnRead) btnRead.addEventListener('click', function() {
        var s = loadTopicState();
        var txt = (ui.explainMode === 'speak' ? s.explain.spokenTranscript : s.explain.writtenResponse) || pkg.explain.modelAnswerEn;
        speakText(txt, 0.88);
      });
      var btnListenM = document.getElementById('btn-gsg-listen-model');
      if (btnListenM) btnListenM.addEventListener('click', function() { speakText(pkg.explain.modelAnswerEn, 0.88); });
      var btnSpeak = document.getElementById('btn-gsg-speak-start');
      if (btnSpeak) btnSpeak.addEventListener('click', function() {
        var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
        if (!SR) { ui.explainNotice = 'SpeechRecognition unavailable; type your spoken explanation above.'; rerenderCurrentView('explain'); return; }
        var rec = new SR();
        rec.lang = 'en-US';
        rec.onresult = function(ev) {
          var s = loadTopicState();
          s.explain.spokenTranscript = ((s.explain.spokenTranscript || '') + ' ' + ev.results[0][0].transcript).trim();
          saveTopicState(s); rerenderCurrentView('explain');
        };
        rec.start();
      });
      var btnSubmitExp = document.getElementById('btn-gsg-submit-explain');
      if (btnSubmitExp) btnSubmitExp.addEventListener('click', function() {
        var val = ta ? ta.value : '';
        var res = evaluateExplainConfigDriven(val, pkg.explain.criteria);
        ui.explainEditing = false;
        if (res.tooShort) {
          var s = loadTopicState();
          if (ui.explainMode === 'speak') s.explain.spokenTranscript = val;
          else s.explain.writtenResponse = val;
          s.explain.submitted = true;
          s.explain.scienceChecks = {};
          s.explain.score = 0;
          s.explain.tooShort = true;
          saveTopicState(s);
        } else {
          completeStageSafe('explain', function(s) {
            if (ui.explainMode === 'speak') s.explain.spokenTranscript = val;
            else s.explain.writtenResponse = val;
            s.explain.submitted = true;
            s.explain.scienceChecks = res.checks;
            s.explain.score = res.score;
            s.explain.completed = true;
            s.explain.tooShort = false;
          });
        }
        rerenderCurrentView('explain');
      });

      var btnContinueCr = document.getElementById('btn-gsg-continue-check-reflect') || container.querySelector('.explain-bottom-grid .bottom-cta-col a');
      if (btnContinueCr) {
        btnContinueCr.addEventListener('click', function() {
          var val = ta ? ta.value : '';
          completeStageSafe('explain', function(s) {
            if (val && !s.explain.writtenResponse) s.explain.writtenResponse = val;
            s.explain.completed = true;
          });
        });
      }
    }

    if (viewKey === 'checkReflect') {
      container.querySelectorAll('[data-fc-q]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.fcDraft[btn.getAttribute('data-fc-q')] = Number(btn.getAttribute('data-fc-idx'));
          rerenderCurrentView('checkReflect');
        });
      });
      var btnSubmitFc = document.getElementById('btn-gsg-submit-fc');
      if (btnSubmitFc) btnSubmitFc.addEventListener('click', function() {
        var fcList = pkg.checkReflect.finalCheck;
        var score = 0; var incorrect = [];
        fcList.forEach(function(q) { if (ui.fcDraft[q.id] === q.correctIndex) score++; else incorrect.push(q.conceptId); });
        var s = loadTopicState();
        s.checkReflect.finalCheck = { submitted: true, answers: Object.assign({}, ui.fcDraft), score: score, total: fcList.length, masteredConcepts: score, reviewConcepts: fcList.length - score, incorrectConcepts: incorrect };
        ui.retryingFinalCheck = false;
        saveTopicState(s); rerenderCurrentView('checkReflect');
      });
      var btnRetryFc = document.getElementById('btn-gsg-retry-fc');
      if (btnRetryFc) btnRetryFc.addEventListener('click', function() { ui.retryingFinalCheck = true; ui.fcDraft = {}; rerenderCurrentView('checkReflect'); });

      container.querySelectorAll('[data-accordion-q]').forEach(function(hdr) {
        hdr.addEventListener('click', function() {
          var qId = hdr.getAttribute('data-accordion-q');
          if (!ui.fcAccordionOpen) ui.fcAccordionOpen = {};
          ui.fcAccordionOpen[qId] = !ui.fcAccordionOpen[qId];
          rerenderCurrentView('checkReflect');
        });
      });

      container.querySelectorAll('[data-ref-key]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          ui.refDraft[btn.getAttribute('data-ref-key')] = btn.getAttribute('data-ref-val');
          rerenderCurrentView('checkReflect');
        });
      });

      var btnFinish = document.getElementById('btn-gsg-finish-topic');
      if (btnFinish) btnFinish.addEventListener('click', function() {
        completeStageSafe('checkReflect', function(s) {
          s.checkReflect.reflection = {
            clearestIdea: ui.refDraft.clearestIdea || s.checkReflect.reflection.clearestIdea || 'Three regions: regulatory, transcribed, and termination',
            reviewTarget: ui.refDraft.reviewTarget || s.checkReflect.reflection.reviewTarget || 'geneStructure',
            confidence: ui.refDraft.confidence || s.checkReflect.reflection.confidence || 'Ready to explain',
            submitted: true
          };
          s.checkReflect.completed = true;
        });
        window.location.hash = '#/my-progress/gene-structure-genome';
      });
    }
  }

  // --------------------------------------------------------------------------
  // REGISTER ALL 13 CANONICAL ROUTES INTO BIOBRIDGE ROUTER (FAIL-SAFE)
  // --------------------------------------------------------------------------
  function registerAllRoutes() {
    try {
      var router = typeof window !== 'undefined' ? window.BioBridgeRouter : null;
      if (!router || typeof router.registerRoute !== 'function') return;

      var defs = [
        ['#/gene-structure-genome', 'gsg-landing', 'Gene Structure & Genome', 'landing', renderLanding],
        ['#/gene-structure-genome/dashboard', 'gsg-dashboard', 'Dashboard · Gene Structure & Genome', 'dashboard', renderDashboard],
        ['#/gene-structure-genome/journey', 'gsg-journey', 'Learning Journey · Gene Structure & Genome', 'journey', renderJourney],
        ['#/gene-structure-genome/discover', 'gsg-discover', 'Stage 1: Discover · Gene Structure & Genome', 'discover', renderDiscover],
        ['#/gene-structure-genome/biolexicon', 'gsg-biolexicon', 'Stage 2: BioLexicon · Gene Structure & Genome', 'biolexicon', renderBiolexicon],
        ['#/gene-structure-genome/gene-structure', 'gsg-gene-structure', 'Stage 3: Gene Structure · Gene Structure & Genome', 'geneStructure', renderGeneStructure],
        ['#/gene-structure-genome/prokaryotic-eukaryotic', 'gsg-prok-euk', 'Stage 4: Prokaryotic vs Eukaryotic Genes', 'prokaryoticEukaryotic', renderProkVsEuk],
        ['#/gene-structure-genome/visual-lab', 'gsg-visual-lab', 'Stage 5: Visual Lab · Build a Gene Model', 'visualLab', renderVisualLab],
        ['#/gene-structure-genome/practice', 'gsg-practice', 'Stage 6: Practice & Games · Gene Structure & Genome', 'practice', renderPracticeHub],
        ['#/gene-structure-genome/practice-result', 'gsg-practice-result', 'Practice Results · Gene Structure & Genome', 'practiceResult', renderPracticeResult],
        ['#/gene-structure-genome/explain', 'gsg-explain', 'Stage 7: Explain · Gene Structure & Genome', 'explain', renderExplain],
        ['#/gene-structure-genome/check-reflect', 'gsg-check-reflect', 'Stage 8: Check & Reflect · Gene Structure & Genome', 'checkReflect', renderCheckReflect],
        ['#/my-progress/gene-structure-genome', 'gsg-my-progress', 'My Progress · Gene Structure & Genome', 'myProgress', renderMyProgress]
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
      console.error('[GeneStructureGenome] Failed to register routes:', err);
    }
  }

  registerAllRoutes();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', registerAllRoutes);
    window.BioBridgeGeneStructureViews = {
      _ui: ui,
      registerRoutes: registerAllRoutes,
      loadState: loadTopicState,
      evaluateExplain: evaluateExplainConfigDriven,
      renderLanding: renderLanding,
      renderDashboard: renderDashboard,
      renderJourney: renderJourney,
      renderDiscover: renderDiscover,
      renderBiolexicon: renderBiolexicon,
      renderGeneStructure: renderGeneStructure,
      renderProkVsEuk: renderProkVsEuk,
      renderVisualLab: renderVisualLab,
      renderPracticeHub: renderPracticeHub,
      renderPracticeResult: renderPracticeResult,
      renderExplain: renderExplain,
      renderCheckReflect: renderCheckReflect,
      renderMyProgress: renderMyProgress
    };
    window.BioBridgeGeneStructureGenomeViews = window.BioBridgeGeneStructureViews;
  }
})();
