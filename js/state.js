// BioBridge - Shared Learner State
// Source of truth: docs/03_STATE_MACHINE.md, docs/10_NO_INSTALL_MVP.md, docs/13_BUILD_PHASE_2.md

(function() {
  // Storage key resolved via BioBridgeTopicStateAdapter (docs/25E_TOPIC_PACKAGE_REGISTRY.md & docs/26D)
  const STORAGE_KEY = (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && window.BioBridgeTopicStateAdapter.getStorageKey('dna-replication')) || 'biobridge-dna-replication-state';

  function getActiveTopicId() {
    if (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId) {
      const tid = window.BioBridgeTopicRegistry.getCurrentTopicId();
      if (tid) return tid;
    }
    return _activeTopicId || 'dna-replication';
  }

  function getStorageKeyForTopic(topicId) {
    const tid = topicId || getActiveTopicId();
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && window.BioBridgeTopicStateAdapter.getStorageKey) {
      const k = window.BioBridgeTopicStateAdapter.getStorageKey(tid);
      if (k) return k;
    }
    return tid === 'gene-expression' ? 'biobridge-gene-expression-state' : STORAGE_KEY;
  }

  // Read canonical stages from window.BIOBRIDGE_DATA.stages (docs/25C_STAGE_CONFIG_EXTRACTION.md)
  const STAGES = (typeof window !== 'undefined' && window.BIOBRIDGE_DATA && Array.isArray(window.BIOBRIDGE_DATA.stages))
    ? window.BIOBRIDGE_DATA.stages
    : [
        { id: 'discover', duration: 3, cumulativeTime: 3, progressOnComplete: 9 },
        { id: 'biolexicon', duration: 5, cumulativeTime: 8, progressOnComplete: 23 },
        { id: 'unzipCopy', duration: 6, cumulativeTime: 14, progressOnComplete: 40 },
        { id: 'twoStrands', duration: 4, cumulativeTime: 18, progressOnComplete: 51 },
        { id: 'visualLab', duration: 6, cumulativeTime: 24, progressOnComplete: 69 },
        { id: 'practiceGames', duration: 5, cumulativeTime: 29, progressOnComplete: 83 },
        { id: 'explain', duration: 4, cumulativeTime: 33, progressOnComplete: 94 },
        { id: 'checkReflect', duration: 2, cumulativeTime: 35, progressOnComplete: 100 }
      ];

  const GENE_STAGES = [
    { id: 'discover', duration: 3, cumulativeTime: 3, progressOnComplete: 9 },
    { id: 'biolexicon', duration: 5, cumulativeTime: 8, progressOnComplete: 23 },
    { id: 'dnaToRna', duration: 5, cumulativeTime: 13, progressOnComplete: 37 },
    { id: 'mrnaToProtein', duration: 6, cumulativeTime: 19, progressOnComplete: 54 },
    { id: 'visualLab', duration: 6, cumulativeTime: 25, progressOnComplete: 71 },
    { id: 'practiceGames', duration: 5, cumulativeTime: 30, progressOnComplete: 86 },
    { id: 'explain', duration: 4, cumulativeTime: 34, progressOnComplete: 95 },
    { id: 'checkReflect', duration: 2, cumulativeTime: 36, progressOnComplete: 100 }
  ];

  function getStagesForTopic(topicId) {
    const tid = topicId || getActiveTopicId();
    if (tid === 'gene-expression') {
      const pkg = typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get('gene-expression');
      return (pkg && pkg.stages) || GENE_STAGES;
    }
    return (typeof window !== 'undefined' && window.BIOBRIDGE_DATA && Array.isArray(window.BIOBRIDGE_DATA.stages))
      ? window.BIOBRIDGE_DATA.stages
      : STAGES;
  }

  const GENE_INITIAL_STATE = {
    topicId: 'gene-expression',
    learningMode: 'scaffold',
    progress: 0,
    timeCompleted: 0,
    timeRemaining: 36,
    completedStages: [],
    currentStage: 'discover',
    nextStage: 'discover',
    resumeStage: 'discover',
    journeyCompleted: false,
    discoverAnswers: {},
    discoverCompleted: false,
    exploredTerms: [],
    selectedBiolexiconTerm: 'geneExpression',
    dnaToRna: {
      step: 1,
      viewedSteps: [1],
      quickCheckAnswer: null,
      quickCheckCorrect: false,
      completed: false
    },
    mrnaToProtein: {
      step: 1,
      viewedSteps: [1],
      quickCheckAnswer: null,
      quickCheckCorrect: false,
      completed: false
    },
    visualLabPlaced: {},
    visualLabCompleted: false,
    practice: {
      moleculeMatchCompleted: false,
      transcriptionOrTranslationCompleted: false,
      sequenceBuilderCompleted: false,
      spotErrorAttempted: false,
      spotErrorCorrect: false,
      expressionChallengeAttempted: false,
      expressionChallengeCorrect: false,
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
      completed: false
    },
    checkReflect: {
      finalCheck: {
        submitted: false,
        answers: {},
        score: 0,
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
      completed: false,
      draftAnswers: {},
      draftReflection: {},
      retrying: false
    },
    finalCheckAnswers: {},
    finalCheckCorrect: null,
    reflection: {
      clearestIdea: '',
      reviewTarget: '',
      confidence: ''
    }
  };

  const INITIAL_STATE = {
    topicId: 'dna-replication',
    learningMode: 'scaffold', // 'bridge' | 'scaffold' | 'immersion'
    progress: 0,
    timeCompleted: 0,
    timeRemaining: 35,
    completedStages: [],
    currentStage: 'discover',
    nextStage: 'discover',
    resumeStage: 'discover',
    journeyCompleted: false,
    discoverAnswers: {}, // { d1: index, d2: index, d3: index }
    discoverCompleted: false,
    exploredTerms: [],
    selectedBiolexiconTerm: 'dnaPolymerase',
    unzipCopyStep: 1,
    unzipCopyViewedSteps: ['open'],
    unzipCopyAnswer: null,
    unzipCopyCorrect: false,
    twoStrandsAnswer: null,
    twoStrandsCorrect: false,
    writtenResponse: '',
    explain: {
      mode: 'write', // 'write' | 'speak'
      writtenResponse: '',
      spokenTranscript: '',
      submitted: false,
      scienceChecks: {
        purpose: false,
        helicase: false,
        template: false,
        polymerase5to3: false,
        leadingLagging: false,
        okazakiLigase: false,
        semiConservative: false
      },
      completed: false
    },
    checkReflect: {
      finalCheck: {
        submitted: false,
        answers: {},
        score: 0,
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
      draftAnswers: {},
      draftReflection: {
        clearestIdea: '',
        reviewTarget: '',
        confidence: ''
      },
      completed: false,
      retrying: false
    },
    finalCheckAnswers: {},
    finalCheckCorrect: null,
    reflection: {
      clearestIdea: '',
      reviewTarget: '',
      confidence: ''
    },
    visualLabPlaced: {
      helicase: false,
      leadingStrand: false,
      laggingStrand: false,
      rnaPrimer: false,
      dnaPolymerase: false,
      okazakiFragment: false,
      dnaLigase: false
    },
    visualLabTemplatesIdentified: false,
    visualLabCompleted: false,
    practice: {
      enzymeMatchCompleted: false,
      leadingLaggingCompleted: false,
      sequenceBuilderCompleted: false,
      spotErrorAttempted: false,
      spotErrorCorrect: false,
      replicationChallengeAttempted: false,
      replicationChallengeCorrect: false,
      mistakeReviewCompleted: false,
      mistakes: [],
      mistakeHistory: []
    },
    practiceCompleted: false
  };

  function computeResumeStage(completedStages, topicId) {
    const tid = topicId || getActiveTopicId();
    const stages = getStagesForTopic(tid);
    if (!completedStages || !Array.isArray(completedStages)) {
      return stages[0].id;
    }
    for (let i = 0; i < stages.length; i++) {
      const stageId = stages[i].id;
      if (completedStages.indexOf(stageId) === -1) {
        return stageId;
      }
    }
    return null; // All 8 stages completed
  }

  function syncMetricsWithCompletedStages(state, topicId) {
    if (!state.completedStages || !Array.isArray(state.completedStages)) {
      state.completedStages = [];
    }

    const tid = topicId || getActiveTopicId();
    const stages = getStagesForTopic(tid);
    const totalTime = (tid === 'gene-expression') ? 36 : 35;

    let highestIdx = -1;
    stages.forEach((stg, idx) => {
      if (state.completedStages.indexOf(stg.id) !== -1) {
        highestIdx = idx;
      }
    });

    if (highestIdx === -1) {
      state.progress = 0;
      state.timeCompleted = 0;
      state.timeRemaining = totalTime;
      state.journeyCompleted = false;
    } else {
      const highestStage = stages[highestIdx];
      state.progress = highestStage.progressOnComplete;
      state.timeCompleted = (highestStage.cumulativeTime !== undefined) ? highestStage.cumulativeTime : highestStage.cumulativeMinutes;
      state.timeRemaining = Math.max(0, totalTime - state.timeCompleted);
      state.journeyCompleted = (highestIdx === stages.length - 1);
    }

    state.resumeStage = computeResumeStage(state.completedStages, tid);
    state.nextStage = state.resumeStage;
  }

  // Helper selectors for Practice & Games state (Section 16 of docs/18B_PRACTICE_RESULT_SEQUENCE_FIX.md)
  function getCoreCompletedCount(state, topicId) {
    const tid = topicId || getActiveTopicId();
    const s = state || currentState || {};
    const p = (s && s.practice) || {};
    if (tid === 'gene-expression') {
      return Number(!!p.moleculeMatchCompleted) + Number(!!p.transcriptionOrTranslationCompleted) + Number(!!p.sequenceBuilderCompleted);
    }
    return Number(!!p.enzymeMatchCompleted) + Number(!!p.leadingLaggingCompleted) + Number(!!p.sequenceBuilderCompleted);
  }

  function isPracticeComplete(state) {
    const s = state || currentState || {};
    return getCoreCompletedCount(s) === 3;
  }

  function getPracticeNextAction(state) {
    const s = state || currentState || {};
    const p = (s && s.practice) || {};
    const coreCount = getCoreCompletedCount(s);

    if (coreCount === 3) {
      return {
        type: 'explain',
        activityId: null,
        label: 'CONTINUE TO EXPLAIN →',
        route: '#/dna-replication/explain',
        isComplete: true
      };
    }

    if (!p.enzymeMatchCompleted) {
      return {
        type: 'activity',
        activityId: 'enzymeMatch',
        label: 'START ENZYME MATCH →',
        route: '#/dna-replication/practice',
        isComplete: false
      };
    }

    if (!p.leadingLaggingCompleted) {
      return {
        type: 'activity',
        activityId: 'leadingLagging',
        label: 'CONTINUE TO LEADING OR LAGGING →',
        route: '#/dna-replication/practice',
        isComplete: false
      };
    }

    return {
      type: 'activity',
      activityId: 'sequenceBuilder',
      label: 'CONTINUE TO SEQUENCE BUILDER →',
      route: '#/dna-replication/practice',
      isComplete: false
    };
  }

  const CONCEPT_TAXONOMY_MAP = {
    'bothStrands5to3': 'direction5to3',
    'direction5to3': 'direction5to3',
    '5to3': 'direction5to3',
    'synth5to3': 'direction5to3',
    'leadingVsLagging': 'leadingLagging',
    'leadingLagging': 'leadingLagging',
    'okazakiLagging': 'okazakiFragments',
    'okazakiFragments': 'okazakiFragments',
    'okazaki': 'okazakiFragments',
    'primerLagging': 'primerRole',
    'primerRole': 'primerRole',
    'primers': 'primerRole',
    'ligaseRole': 'ligaseRole',
    'ligase': 'ligaseRole',
    'helicaseRole': 'helicaseRole',
    'helicase': 'helicaseRole',
    'sequenceMechanism': 'replicationSequence',
    'replicationSequence': 'replicationSequence',
    'enzymeRoles': 'enzymeRoles',
    'enzymes': 'enzymeRoles'
  };

  const CONCEPT_DEFAULT_SOURCES = {
    'direction5to3': 'Leading or Lagging?',
    'leadingLagging': 'Leading or Lagging?',
    'enzymeRoles': 'Enzyme Match',
    'helicaseRole': 'Spot the Error',
    'ligaseRole': 'Replication Challenge',
    'primerRole': 'Spot the Error',
    'okazakiFragments': 'Leading or Lagging?',
    'replicationSequence': 'Sequence Builder'
  };

  function getMistakeReviewStatus(state) {
    const s = state || currentState || {};
    const p = (s && s.practice) || {};
    const mistakes = (p.mistakes && Array.isArray(p.mistakes)) ? p.mistakes : [];
    
    const unresolved = mistakes.filter(m => (typeof m === 'object' ? !m.resolved : true));
    const unresolvedCount = unresolved.length;
    const totalRecorded = mistakes.length;
    const hasHistory = (p.mistakeHistory && Array.isArray(p.mistakeHistory) && p.mistakeHistory.length > 0);

    // Case 1: Unresolved mistakes exist (Section 25)
    if (unresolvedCount > 0) {
      return {
        isCompleted: false,
        label: `Available (${unresolvedCount})`,
        planText: `Available (${unresolvedCount})`,
        metricValue: `Available (${unresolvedCount})`,
        rowStatus: `Available (${unresolvedCount})`,
        badgeLabel: 'ADAPTIVE REVIEW',
        chipClass: 'chip-available',
        mistakesCount: unresolvedCount,
        totalMistakes: totalRecorded
      };
    }

    // Case 2: All current mistakes resolved (Section 25)
    if (totalRecorded > 0 || hasHistory || p.mistakeReviewCompleted) {
      return {
        isCompleted: true,
        label: 'Completed ✓',
        planText: 'Completed ✓',
        metricValue: 'Completed ✓',
        rowStatus: 'Completed ✓',
        badgeLabel: 'COMPLETED ✓',
        chipClass: 'chip-strong',
        mistakesCount: 0,
        totalMistakes: totalRecorded
      };
    }

    // Case 3: No mistakes have ever occurred (Section 25)
    return {
      isCompleted: false,
      label: 'No mistakes to review',
      planText: 'No mistakes to review',
      metricValue: 'None',
      rowStatus: 'No mistakes to review',
      badgeLabel: 'ADAPTIVE REVIEW',
      chipClass: 'chip-available',
      mistakesCount: 0,
      totalMistakes: 0
    };
  }

  // Normalization and legacy corrupted state repair (Sections 5 & 6 of docs/18B_PRACTICE_RESULT_SEQUENCE_FIX.md & docs/18F_MISTAKE_REVIEW_ADAPTIVE_FIX.md)
  function normalizePracticeState(state) {
    if (!state) return false;
    if (!state.practice) {
      state.practice = Object.assign({}, INITIAL_STATE.practice);
    } else {
      state.practice = Object.assign({}, INITIAL_STATE.practice, state.practice);
    }
    if (!Array.isArray(state.practice.mistakeHistory)) {
      state.practice.mistakeHistory = (state.practice.mistakes && Array.isArray(state.practice.mistakes))
        ? state.practice.mistakes.slice()
        : [];
    }
    if (!state.completedStages || !Array.isArray(state.completedStages)) {
      state.completedStages = [];
    }

    const p = state.practice;
    let modified = false;

    // Section 4, 21, 24 of docs/18F: Normalize mistakes to standard concept taxonomy, deduplicate, and remove legacy placeholders
    if (Array.isArray(p.mistakes)) {
      const normalizedMistakes = [];
      const seenConcepts = {};

      p.mistakes.forEach(item => {
        let rawKey = '';
        let resolved = false;
        let reviewAttempts = 0;
        let sourceActivity = '';

        if (typeof item === 'string') {
          rawKey = item;
        } else if (item && typeof item === 'object') {
          rawKey = item.conceptId || item.id || item.mistakeKey || '';
          resolved = !!item.resolved;
          reviewAttempts = Number(item.reviewAttempts || 0);
          sourceActivity = item.sourceActivity || '';
        }

        const cId = CONCEPT_TAXONOMY_MAP[rawKey];
        // Section 24: If legacy entry has no real concept (e.g. Conceptual Review), remove it!
        if (!cId) {
          modified = true;
          return;
        }

        if (!sourceActivity) {
          sourceActivity = CONCEPT_DEFAULT_SOURCES[cId] || 'Practice Activity';
        }

        if (seenConcepts[cId]) {
          const existing = seenConcepts[cId];
          existing.reviewAttempts += reviewAttempts;
          if (!resolved) {
            existing.resolved = false;
          }
          if (!existing.sourceActivity && sourceActivity) {
            existing.sourceActivity = sourceActivity;
          }
          modified = true;
        } else {
          const entry = {
            id: cId,
            conceptId: cId,
            sourceActivity: sourceActivity,
            resolved: resolved,
            reviewAttempts: reviewAttempts
          };
          seenConcepts[cId] = entry;
          normalizedMistakes.push(entry);
        }
      });

      p.mistakes = normalizedMistakes;
    } else {
      p.mistakes = [];
    }

    if (Array.isArray(p.mistakeHistory)) {
      const historySet = new Set();
      p.mistakeHistory.forEach(item => {
        const raw = (typeof item === 'string') ? item : (item && (item.conceptId || item.id || item.mistakeKey));
        const cId = CONCEPT_TAXONOMY_MAP[raw];
        if (cId) historySet.add(cId);
      });
      p.mistakeHistory = Array.from(historySet);
    } else {
      p.mistakeHistory = [];
    }

    // Check mistakeReviewCompleted consistency (Section 20 & 25)
    if (p.mistakes.length > 0) {
      const hasUnresolved = p.mistakes.some(m => !m.resolved);
      if (hasUnresolved) {
        if (p.mistakeReviewCompleted) {
          p.mistakeReviewCompleted = false;
          modified = true;
        }
      } else {
        if (!p.mistakeReviewCompleted) {
          p.mistakeReviewCompleted = true;
          modified = true;
        }
      }
    } else {
      if (p.mistakeReviewCompleted && (!p.mistakeHistory || p.mistakeHistory.length === 0)) {
        p.mistakeReviewCompleted = false;
        modified = true;
      }
    }

    // Check evidence of Sequence Builder completion in legacy data (Section 5)
    const hasSequenceEvidence = !!(
      p.sequenceBuilderCompleted ||
      p.sequenceCompleted ||
      p.sequenceBuilderValid ||
      p.correctOrder ||
      p.validatedSequence ||
      p.sequenceSuccess ||
      p.isVerified ||
      (Array.isArray(p.currentOrder) && p.currentOrder.length === 7 && p.currentOrder.every((s, i) => (s && (s.id || s)) === i + 1)) ||
      (Array.isArray(p.sequenceOrder) && p.sequenceOrder.length === 7 && p.sequenceOrder.every((s, i) => (s && (s.id || s)) === i + 1)) ||
      (p.activityHistory && (p.activityHistory.indexOf('sequenceBuilder') !== -1 || p.activityHistory.sequenceBuilder)) ||
      (p.activityResult && p.activityResult.sequenceBuilder) ||
      (p.completedResult && p.completedResult.sequenceBuilder)
    );

    // Section 6: Legacy repair for corrupted state
    // If completedStages includes 'practiceGames' OR practiceCompleted is true,
    // but sequenceBuilderCompleted is false
    const isLegacyCorrupted = (
      (state.completedStages.indexOf('practiceGames') !== -1 || state.practiceCompleted === true) &&
      !p.sequenceBuilderCompleted
    );

    // Section 5/8/17: Learner completed all other activities (enzyme match + leading lagging + challenges/mistake review)
    const isLearnerFinishedAllElse = (
      p.enzymeMatchCompleted &&
      p.leadingLaggingCompleted &&
      (p.mistakeReviewCompleted || (p.spotErrorAttempted && p.replicationChallengeAttempted))
    );

    if (hasSequenceEvidence || isLegacyCorrupted || isLearnerFinishedAllElse) {
      if (!p.sequenceBuilderCompleted) {
        p.sequenceBuilderCompleted = true;
        modified = true;
      }
    }

    // Invariant check (Sections 2 & 6):
    const coreCount = getCoreCompletedCount(state);
    const isStageCompleted = (state.completedStages.indexOf('practiceGames') !== -1 || state.practiceCompleted === true);

    if (isStageCompleted) {
      if (!p.enzymeMatchCompleted) {
        p.enzymeMatchCompleted = true;
        modified = true;
      }
      if (!p.leadingLaggingCompleted) {
        p.leadingLaggingCompleted = true;
        modified = true;
      }
      if (!p.sequenceBuilderCompleted) {
        p.sequenceBuilderCompleted = true;
        modified = true;
      }
      if (state.completedStages.indexOf('practiceGames') === -1) {
        state.completedStages.push('practiceGames');
        modified = true;
      }
      if (!state.practiceCompleted) {
        state.practiceCompleted = true;
        modified = true;
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab'].forEach(stg => {
        if (state.completedStages.indexOf(stg) === -1) {
          state.completedStages.push(stg);
          modified = true;
        }
      });
    } else if (coreCount === 3) {
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames'].forEach(stg => {
        if (state.completedStages.indexOf(stg) === -1) {
          state.completedStages.push(stg);
          modified = true;
        }
      });
      state.practiceCompleted = true;
      modified = true;
    }

    syncMetricsWithCompletedStages(state);

    return modified;
  }

  let _activeTopicId = 'dna-replication';
  const _topicStates = {};
  let currentState = null;

  function setActiveTopicId(topicId) {
    if (topicId) {
      _activeTopicId = topicId;
      syncCurrentState();
    }
  }

  function loadTopicState(topicId) {
    const tid = topicId || getActiveTopicId();
    const isGene = (tid === 'gene-expression');
    let state = JSON.parse(JSON.stringify(isGene ? GENE_INITIAL_STATE : INITIAL_STATE));
    state.topicId = tid;

    // Harmonize learning mode with the global platform preference
    let globalMode = 'scaffold';
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      globalMode = window.PlatformPreferencesStore.getLearningMode();
    } else {
      try {
        const rawPrefs = typeof localStorage !== 'undefined' ? localStorage.getItem('biobridge_platform_prefs_v1') : null;
        if (rawPrefs) {
          const parsedPrefs = JSON.parse(rawPrefs);
          if (parsedPrefs && (parsedPrefs.learningMode === 'bridge' || parsedPrefs.learningMode === 'scaffold' || parsedPrefs.learningMode === 'immersion')) {
            globalMode = parsedPrefs.learningMode;
          }
        } else if (currentState && currentState.learningMode) {
          globalMode = currentState.learningMode;
        }
      } catch (e) {
        if (currentState && currentState.learningMode) {
          globalMode = currentState.learningMode;
        }
      }
    }
    state.learningMode = globalMode;

    const storageKey = getStorageKeyForTopic(tid);

    try {
      const saved = localStorage.getItem(storageKey);
      if (saved) {
        const parsed = JSON.parse(saved);
        state = Object.assign(state, parsed);
        // Guarantee that the current active global learning mode strictly overrides stale topic state
        state.learningMode = globalMode;
        if (parsed.practice) {
          state.practice = Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).practice, parsed.practice);
        }
        if (parsed.explain) {
          state.explain = Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).explain, parsed.explain);
        }
        if (parsed.checkReflect) {
          state.checkReflect = Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).checkReflect, parsed.checkReflect, {
            finalCheck: Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).checkReflect.finalCheck, parsed.checkReflect.finalCheck),
            reflection: Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).checkReflect.reflection, parsed.checkReflect.reflection),
            completed: !!parsed.checkReflect.completed,
            draftAnswers: Object.assign({}, parsed.checkReflect.draftAnswers || {}),
            draftReflection: Object.assign({}, parsed.checkReflect.draftReflection || {}),
            retrying: !!parsed.checkReflect.retrying
          });
        } else {
          state.checkReflect = Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).checkReflect);
        }
      }
    } catch (e) {
      console.warn('[BioBridge State] Could not load from localStorage for ' + tid + ':', e);
    }

    if (!state.completedStages || !Array.isArray(state.completedStages)) {
      state.completedStages = [];
    }

    // Direct stage entry support via URL hash on initial load
    const hash = (typeof window !== 'undefined' && window.location.hash) ? window.location.hash : '';
    const cleanHash = hash.split('?')[0];
    const hashMatchesTopic = (isGene && (cleanHash.indexOf('#/gene-expression') === 0 || cleanHash === '#/my-progress/gene-expression')) ||
                             (!isGene && (cleanHash.indexOf('#/dna-replication') === 0 || cleanHash === '#/my-progress/dna-replication'));

    if (hashMatchesTopic) {
      if (hash.indexOf('/check-reflect') !== -1) {
        ['discover', 'biolexicon', isGene ? 'dnaToRna' : 'unzipCopy', isGene ? 'mrnaToProtein' : 'twoStrands', 'visualLab', 'practiceGames', 'explain'].forEach(stg => {
          if (state.completedStages.indexOf(stg) === -1) {
            state.completedStages.push(stg);
          }
        });
      } else if (hash.indexOf('/explain') !== -1) {
        ['discover', 'biolexicon', isGene ? 'dnaToRna' : 'unzipCopy', isGene ? 'mrnaToProtein' : 'twoStrands', 'visualLab', 'practiceGames'].forEach(stg => {
          if (state.completedStages.indexOf(stg) === -1) {
            state.completedStages.push(stg);
          }
        });
      } else if (hash.indexOf('/practice') !== -1) {
        ['discover', 'biolexicon', isGene ? 'dnaToRna' : 'unzipCopy', isGene ? 'mrnaToProtein' : 'twoStrands', 'visualLab'].forEach(stg => {
          if (state.completedStages.indexOf(stg) === -1) {
            state.completedStages.push(stg);
          }
        });
      } else if (hash.indexOf('/visual-lab') !== -1) {
        ['discover', 'biolexicon', isGene ? 'dnaToRna' : 'unzipCopy', isGene ? 'mrnaToProtein' : 'twoStrands'].forEach(stg => {
          if (state.completedStages.indexOf(stg) === -1) {
            state.completedStages.push(stg);
          }
        });
      }
    }

    if (!state.practice) {
      state.practice = Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).practice);
    }
    if (!state.explain) {
      state.explain = Object.assign({}, (isGene ? GENE_INITIAL_STATE : INITIAL_STATE).explain);
    }
    if (state.writtenResponse && !state.explain.writtenResponse) {
      state.explain.writtenResponse = state.writtenResponse;
    }

    if (!isGene) {
      normalizePracticeState(state);
    }

    syncMetricsWithCompletedStages(state, tid);
    return state;
  }

  function getTopicState(topicId) {
    const tid = topicId || getActiveTopicId();
    if (!_topicStates[tid]) {
      _topicStates[tid] = loadTopicState(tid);
    }
    return _topicStates[tid];
  }

  function syncCurrentState() {
    currentState = getTopicState(getActiveTopicId());
  }

  currentState = loadTopicState('dna-replication');
  _topicStates['dna-replication'] = currentState;
  const listeners = [];

  function loadState() {
    return loadTopicState(getActiveTopicId());
  }

  function persist(topicId, silent) {
    const tid = topicId || getActiveTopicId();
    const stateToSave = getTopicState(tid);
    const storageKey = getStorageKeyForTopic(tid);
    try {
      localStorage.setItem(storageKey, JSON.stringify(stateToSave));
    } catch (e) {
      console.warn('[BioBridge State] Could not save to localStorage:', e);
    }
    if (!silent) {
      notify();
    }
  }

  function notify() {
    listeners.forEach(fn => {
      try {
        fn(currentState);
      } catch (err) {
        console.error('[BioBridge State] Listener error:', err);
      }
    });
  }

  window.BioBridgeState = {
    // Selectors
    getCoreCompletedCount: getCoreCompletedCount,
    isPracticeComplete: isPracticeComplete,
    getPracticeNextAction: getPracticeNextAction,
    getMistakeReviewStatus: getMistakeReviewStatus,

    // Reload state from localStorage and normalize metrics
    reloadState: function(topicId) {
      const tid = topicId || getActiveTopicId();
      const loaded = loadTopicState(tid);
      _topicStates[tid] = loaded;
      if (tid === getActiveTopicId()) {
        currentState = loaded;
      }
      persist(tid);
      return window.BioBridgeState.getState(tid);
    },

    init: function() {
      return window.BioBridgeState.reloadState();
    },

    // Force normalize and synchronize metrics with completedStages
    normalizeState: function() {
      normalizePracticeState(currentState);
      syncMetricsWithCompletedStages(currentState);
      persist();
      return window.BioBridgeState.getState();
    },

    normalizePracticeState: function() {
      const wasModified = normalizePracticeState(currentState);
      if (wasModified) {
        persist();
      }
      return window.BioBridgeState.getState();
    },

    getState: function(topicId) {
      const tid = topicId || getActiveTopicId();
      syncCurrentState();
      const s = getTopicState(tid);
      const stateCopy = Object.assign({}, s);
      if (!stateCopy.resumeStage) {
        stateCopy.resumeStage = computeResumeStage(stateCopy.completedStages, tid);
      }
      if (!stateCopy.nextStage) {
        stateCopy.nextStage = stateCopy.resumeStage;
      }
      return stateCopy;
    },

    getTopicState: getTopicState,

    saveTopicState: function(topicId, state, silent) {
      _topicStates[topicId] = state;
      persist(topicId, silent);
    },

    getActiveTopicId: getActiveTopicId,
    setActiveTopicId: setActiveTopicId,
    getStorageKey: getStorageKeyForTopic,

    completeStage: function(stageId, topicId) {
      const tid = topicId || getActiveTopicId();
      const s = getTopicState(tid);
      const stages = getStagesForTopic(tid);
      if (!s.completedStages) s.completedStages = [];
      const idx = stages.findIndex(stg => stg.id === stageId);
      if (idx !== -1) {
        for (let i = 0; i <= idx; i++) {
          const id = stages[i].id;
          if (s.completedStages.indexOf(id) === -1) {
            s.completedStages.push(id);
          }
        }
      } else if (s.completedStages.indexOf(stageId) === -1) {
        s.completedStages.push(stageId);
      }
      s.currentStage = null;
      syncMetricsWithCompletedStages(s, tid);
      persist(tid);
      return s;
    },

    subscribe: function(callback) {
      if (typeof callback === 'function') {
        listeners.push(callback);
        callback(currentState);
      }
      return function unsubscribe() {
        const index = listeners.indexOf(callback);
        if (index > -1) listeners.splice(index, 1);
      };
    },

    setLearningMode: function(mode) {
      const m = (mode || '').toLowerCase();
      if (['bridge', 'scaffold', 'immersion'].indexOf(m) !== -1) {
        if (currentState) {
          currentState.learningMode = m;
        }
        Object.keys(_topicStates).forEach(function(tid) {
          if (_topicStates[tid]) {
            _topicStates[tid].learningMode = m;
            persist(tid);
          }
        });
        if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.setLearningMode === 'function') {
          window.PlatformPreferencesStore.setLearningMode(m);
        }
        persist();
      }
    },

    getLearningMode: function() {
      if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
        const pm = window.PlatformPreferencesStore.getLearningMode();
        if (['bridge', 'scaffold', 'immersion'].indexOf(pm) !== -1) {
          return pm;
        }
      }
      return (currentState && currentState.learningMode) || 'scaffold';
    },

    // Set currently active stage (or null if not in a specific stage)
    setCurrentStage: function(stageId) {
      if (currentState.currentStage !== stageId) {
        currentState.currentStage = stageId;
        if (typeof localStorage !== 'undefined' && localStorage.getItem(getStorageKeyForTopic())) {
          persist();
        } else {
          notify();
        }
      }
    },

    // Get current stage status in journey: COMPLETED | CURRENT | NEXT | UPCOMING
    // Strictly adheres to Section 3 of docs/13A_DISCOVER_PATCH.md, docs/17B_RESUME_STATE_FIX.md & docs/27E48
    getStageStatus: function(stageId, state, topicId) {
      let s = state;
      if (!s) {
        const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
        if (tid && typeof this.getTopicState === 'function') {
          s = this.getTopicState(tid);
        }
        if (!s) {
          s = currentState;
        }
      }

      if (s.journeyCompleted || (typeof s.progress === 'number' && s.progress >= 100)) {
        return 'COMPLETED';
      }
      // Rule 1: Nếu stage nằm trong completedStages: COMPLETED
      if (s.completedStages && s.completedStages.indexOf(stageId) !== -1) {
        return 'COMPLETED';
      }
      
      // Rule 2: Nếu learner đang thực sự ở stage đó và stage chưa completed: CURRENT
      if (s.currentStage === stageId) {
        return 'CURRENT';
      }

      // Rule 3: Nếu stage là nextStage hoặc resumeStage: NEXT / CURRENT
      const resume = s.resumeStage || (s.completedStages && typeof computeResumeStage === 'function' ? computeResumeStage(s.completedStages) : 'discover');
      if (stageId === s.nextStage || stageId === resume) {
        return s.currentStage ? 'NEXT' : 'CURRENT';
      }

      // Rule 4: Các stage còn lại: UPCOMING
      return 'UPCOMING';
    },

    getResumeStage: function(topicId) {
      if (topicId && typeof this.getTopicState === 'function') {
        const s = this.getTopicState(topicId);
        if (s) return s.resumeStage || (s.completedStages && typeof computeResumeStage === 'function' ? computeResumeStage(s.completedStages) : 'discover');
      }
      return currentState.resumeStage || computeResumeStage(currentState.completedStages);
    },

    canNavigateToStage: function(stageId, state, topicId) {
      if (window.BioBridgeComponents && window.BioBridgeComponents.canNavigateToStage) {
        return window.BioBridgeComponents.canNavigateToStage(stageId, state, topicId);
      }
      let s = state;
      if (!s) {
        const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
        if (tid && typeof this.getTopicState === 'function') {
          s = this.getTopicState(tid);
        }
        if (!s) s = currentState;
      }
      if (s.journeyCompleted || (typeof s.progress === 'number' && s.progress >= 100)) return true;
      if (stageId === 'discover') return true;
      if (s.completedStages && s.completedStages.indexOf(stageId) !== -1) return true;
      if (s.currentStage === stageId) return true;
      const resume = s.resumeStage || (s.completedStages ? computeResumeStage(s.completedStages) : 'discover');
      if (stageId === resume || stageId === s.nextStage) return true;
      return false;
    },

    // Get stage navigation route adhering to docs/17E_REVIEW_MODE_GLOBAL_FIX.md & docs/27E48
    getStageNavigationRoute: function(stageId, state, topicId) {
      const s = state || currentState;
      if (window.BioBridgeComponents && window.BioBridgeComponents.getStageNavigationRoute) {
        return window.BioBridgeComponents.getStageNavigationRoute(stageId, s, topicId);
      }
      return null;
    },

    // Check if in explicit review mode adhering to docs/17E_REVIEW_MODE_GLOBAL_FIX.md
    isExplicitReviewMode: function(stageId) {
      if (window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode) {
        return window.BioBridgeComponents.isExplicitReviewMode(stageId, currentState);
      }
      return false;
    },

    // Programmatically navigate to stage if unlocked
    navigateToStage: function(stageId) {
      if (window.BioBridgeComponents && window.BioBridgeComponents.navigateToStage) {
        return window.BioBridgeComponents.navigateToStage(stageId);
      }
      return false;
    },

    // Record an answer in Discover diagnostic check
    recordDiscoverAnswer: function(questionId, optionIndex) {
      if (!currentState.discoverAnswers) {
        currentState.discoverAnswers = {};
      }
      currentState.discoverAnswers[questionId] = optionIndex;
      persist();
    },

    // Complete Discover Stage
    // Strictly adheres to Section 2 of docs/13A_DISCOVER_PATCH.md & docs/17B_RESUME_STATE_FIX.md
    completeDiscover: function() {
      if (!currentState.completedStages) currentState.completedStages = [];
      if (currentState.completedStages.indexOf('discover') === -1) {
        currentState.completedStages.push('discover');
      }
      currentState.discoverCompleted = true;
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Record an explored term in BioLexicon
    exploreTerm: function(termId, silent) {
      if (!currentState.exploredTerms) {
        currentState.exploredTerms = [];
      }
      if (currentState.exploredTerms.indexOf(termId) === -1) {
        currentState.exploredTerms.push(termId);
      }
      currentState.selectedBiolexiconTerm = termId;

      // Check if all core terms of the active topic have been explored (docs/26C §26-§29)
      const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic)
        ? window.BioBridgeTopicRegistry.getCurrentTopic()
        : null;
      const allTerms = (currentTopic && currentTopic.biolexicon && Array.isArray(currentTopic.biolexicon.terms))
        ? currentTopic.biolexicon.terms
        : ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.biolexicon && window.BIOBRIDGE_DATA.biolexicon.terms) || []);
      const requiredCount = allTerms.length || 12;

      // Filter explored terms to only valid unique IDs in this topic
      const validTermIds = allTerms.map(t => t.id);
      const uniqueExplored = (currentState.exploredTerms || []).filter(function(id, idx, arr) {
        return validTermIds.indexOf(id) !== -1 && arr.indexOf(id) === idx;
      });

      if (requiredCount > 0 && uniqueExplored.length >= requiredCount) {
        window.BioBridgeState.completeBiolexicon(silent);
      } else {
        persist(undefined, silent !== false);
      }
    },

    // Set selected term without altering explored state
    setSelectedBiolexiconTerm: function(termId) {
      currentState.selectedBiolexiconTerm = termId;
      persist();
    },

    // Complete BioLexicon Stage (12 / 12 core terms explored)
    // Strictly adheres to Section 25 of docs/14_BUILD_PHASE_3_BIOLEXICON.md & docs/17B_RESUME_STATE_FIX.md
    completeBiolexicon: function(silent) {
      if (!currentState.completedStages) currentState.completedStages = [];
      if (currentState.completedStages.indexOf('biolexicon') === -1) {
        currentState.completedStages.push('biolexicon');
      }
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist(undefined, silent);
    },

    // Enter Unzip & Copy stage
    // Strictly adheres to Section 4 of docs/15_BUILD_PHASE_4_UNZIP_COPY.md & docs/17B_RESUME_STATE_FIX.md
    enterUnzipCopyStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      syncMetricsWithCompletedStages(currentState);
      if (currentState.completedStages.indexOf('unzipCopy') === -1) {
        currentState.currentStage = 'unzipCopy';
      } else {
        currentState.currentStage = null;
      }
      persist();
    },

    // Set active step in Unzip & Copy (1 to 4)
    // Tracks viewed steps: 'open', 'template', 'pair', 'build'
    setUnzipCopyStep: function(stepNumber) {
      const stepMap = { 1: 'open', 2: 'template', 3: 'pair', 4: 'build' };
      const stepKey = stepMap[stepNumber] || 'open';
      if (!currentState.unzipCopyViewedSteps) {
        currentState.unzipCopyViewedSteps = [];
      }
      if (currentState.unzipCopyViewedSteps.indexOf(stepKey) === -1) {
        currentState.unzipCopyViewedSteps.push(stepKey);
      }
      currentState.unzipCopyStep = stepNumber;

      // Completion check: all 4 steps viewed + Quick Check correct
      const allFour = ['open', 'template', 'pair', 'build'].every(k => currentState.unzipCopyViewedSteps.indexOf(k) !== -1);
      if (allFour && currentState.unzipCopyCorrect) {
        window.BioBridgeState.completeUnzipCopy();
      } else {
        persist();
      }
    },

    // Record answer in Quick Check
    // Option 0: A (incorrect), 1: B (correct), 2: C (incorrect)
    recordUnzipCopyAnswer: function(optionIndex) {
      currentState.unzipCopyAnswer = optionIndex;
      currentState.unzipCopyCorrect = (optionIndex === 1);

      // Completion check: all 4 steps viewed + Quick Check correct
      const allFour = ['open', 'template', 'pair', 'build'].every(k => currentState.unzipCopyViewedSteps && currentState.unzipCopyViewedSteps.indexOf(k) !== -1);
      if (allFour && currentState.unzipCopyCorrect) {
        window.BioBridgeState.completeUnzipCopy();
      } else {
        persist();
      }
    },

    // Complete Unzip & Copy Stage
    // Strictly adheres to Sections 22 & 24 of docs/15_BUILD_PHASE_4_UNZIP_COPY.md & docs/17B_RESUME_STATE_FIX.md
    completeUnzipCopy: function() {
      if (!currentState.completedStages) currentState.completedStages = [];
      if (currentState.completedStages.indexOf('unzipCopy') === -1) {
        currentState.completedStages.push('unzipCopy');
      }
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Enter Two Strands — Two Strategies Stage (Stage 4)
    // Strictly adheres to docs/02_SCREENS_AND_ROUTES.md & docs/17B_RESUME_STATE_FIX.md
    enterTwoStrandsStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      syncMetricsWithCompletedStages(currentState);
      if (currentState.completedStages.indexOf('twoStrands') === -1) {
        currentState.currentStage = 'twoStrands';
      } else {
        currentState.currentStage = null;
      }
      persist();
    },

    // Record Quick Check answer for Two Strands
    // Option 0: A, 1: B (correct), 2: C, 3: D
    recordTwoStrandsAnswer: function(optionIndex) {
      currentState.twoStrandsAnswer = optionIndex;
      currentState.twoStrandsCorrect = (optionIndex === 1);
      if (currentState.twoStrandsCorrect) {
        window.BioBridgeState.completeTwoStrands();
      } else {
        persist();
      }
    },

    // Complete Two Strands — Two Strategies Stage
    // Progress advances to 51%, 18 min completed, 17 min remaining, resumeStage = 'visualLab'
    completeTwoStrands: function() {
      if (!currentState.completedStages) currentState.completedStages = [];
      if (currentState.completedStages.indexOf('twoStrands') === -1) {
        currentState.completedStages.push('twoStrands');
      }
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Enter Visual Lab stage (Stage 5)
    // Strictly adheres to docs/17_BUILD_VISUAL_LAB.md & docs/17B_RESUME_STATE_FIX.md
    enterVisualLabStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      syncMetricsWithCompletedStages(currentState);
      if (currentState.completedStages.indexOf('visualLab') === -1) {
        currentState.currentStage = 'visualLab';
      } else {
        currentState.currentStage = null;
      }
      persist();
    },

    // Place a component in Visual Lab
    placeVisualLabComponent: function(componentId) {
      if (!currentState.visualLabPlaced) {
        currentState.visualLabPlaced = {};
      }
      currentState.visualLabPlaced[componentId] = true;
      persist();
    },

    // Identify template strands in Visual Lab
    identifyVisualLabTemplates: function() {
      currentState.visualLabTemplatesIdentified = true;
      persist();
    },

    // Complete Visual Lab (Stage 5)
    // Advances progress to 69%, 24 min completed, 11 min remaining, resumeStage = 'practiceGames'
    completeVisualLab: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      currentState.visualLabCompleted = true;
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Reset Visual Lab placements
    // Strictly adheres to Section 19 & 23 of docs/17_BUILD_VISUAL_LAB.md
    resetVisualLab: function() {
      currentState.visualLabPlaced = {
        helicase: false,
        leadingStrand: false,
        laggingStrand: false,
        rnaPrimer: false,
        dnaPolymerase: false,
        okazakiFragment: false,
        dnaLigase: false
      };
      currentState.visualLabTemplatesIdentified = false;
      syncMetricsWithCompletedStages(currentState);
      if (currentState.completedStages.indexOf('visualLab') === -1) {
        currentState.currentStage = 'visualLab';
      } else {
        currentState.currentStage = null;
      }
      persist();
    },

    // Enter Practice & Games stage (Stage 6)
    // Strictly adheres to docs/18_BUILD_PRACTICE_GAMES.md
    enterPracticeStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      syncMetricsWithCompletedStages(currentState);
      if (currentState.completedStages.indexOf('practiceGames') === -1) {
        currentState.currentStage = 'practiceGames';
      } else {
        currentState.currentStage = null;
      }
      persist();
    },

    // Complete Activity 01: Enzyme Match
    completeEnzymeMatch: function() {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      currentState.practice.enzymeMatchCompleted = true;
      window.BioBridgeState.checkPracticeCompletion();
      persist();
    },

    // Complete Activity 02: Leading or Lagging?
    completeLeadingLagging: function() {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      currentState.practice.leadingLaggingCompleted = true;
      window.BioBridgeState.checkPracticeCompletion();
      persist();
    },

    // Complete Activity 03: Sequence Builder
    // Strictly adheres to Section 3 of docs/18B_PRACTICE_RESULT_SEQUENCE_FIX.md
    completeSequenceBuilder: function() {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      currentState.practice.sequenceBuilderCompleted = true;
      persist();
      window.BioBridgeState.checkPracticeCompletion();
    },

    // Record Activity 04: Spot the Error (Optional Challenge)
    recordSpotError: function(isCorrect, mistakeKey) {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      currentState.practice.spotErrorAttempted = true;
      currentState.practice.spotErrorCorrect = !!isCorrect;
      if (!isCorrect && mistakeKey) {
        window.BioBridgeState.addPracticeMistake(mistakeKey);
      }
      persist();
    },

    // Record Activity 05: Replication Challenge (Optional Challenge)
    recordReplicationChallenge: function(isCorrect, mistakeKey) {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      currentState.practice.replicationChallengeAttempted = true;
      currentState.practice.replicationChallengeCorrect = !!isCorrect;
      if (!isCorrect && mistakeKey) {
        window.BioBridgeState.addPracticeMistake(mistakeKey);
      }
      persist();
    },

    // Complete Activity 06: Mistake Review (Adaptive Review)
    completeMistakeReview: function() {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      if (Array.isArray(currentState.practice.mistakes)) {
        currentState.practice.mistakes.forEach(m => {
          if (typeof m === 'object') {
            m.resolved = true;
          }
        });
      }
      currentState.practice.mistakeReviewCompleted = true;
      persist();
    },

    // Add mistake key for adaptive review (deduplicated by conceptId)
    addPracticeMistake: function(mistakeKey, sourceActivity) {
      if (!currentState.practice) {
        currentState.practice = {};
      }
      if (!Array.isArray(currentState.practice.mistakes)) {
        currentState.practice.mistakes = [];
      }
      if (!Array.isArray(currentState.practice.mistakeHistory)) {
        currentState.practice.mistakeHistory = [];
      }

      const canonicalId = CONCEPT_TAXONOMY_MAP[mistakeKey];
      if (!canonicalId) return;

      const source = sourceActivity || CONCEPT_DEFAULT_SOURCES[canonicalId] || 'Practice Activity';
      const existing = currentState.practice.mistakes.find(m => {
        if (typeof m === 'string') return (m === canonicalId || CONCEPT_TAXONOMY_MAP[m] === canonicalId);
        return (m && (m.conceptId === canonicalId || m.id === canonicalId));
      });

      if (existing) {
        if (typeof existing === 'object') {
          existing.resolved = false;
          if (sourceActivity) existing.sourceActivity = sourceActivity;
        } else {
          const idx = currentState.practice.mistakes.indexOf(existing);
          currentState.practice.mistakes[idx] = {
            id: canonicalId,
            conceptId: canonicalId,
            sourceActivity: source,
            resolved: false,
            reviewAttempts: 0
          };
        }
      } else {
        currentState.practice.mistakes.push({
          id: canonicalId,
          conceptId: canonicalId,
          sourceActivity: source,
          resolved: false,
          reviewAttempts: 0
        });
      }

      if (currentState.practice.mistakeHistory.indexOf(canonicalId) === -1) {
        currentState.practice.mistakeHistory.push(canonicalId);
      }

      // Section 20: If a new unresolved misconception is recorded, review is available again
      currentState.practice.mistakeReviewCompleted = false;
      persist();
    },

    // Resolve a mistake after correct retrieval response
    resolvePracticeMistake: function(mistakeKey) {
      if (!currentState.practice || !Array.isArray(currentState.practice.mistakes)) return;
      const canonicalId = CONCEPT_TAXONOMY_MAP[mistakeKey] || mistakeKey;

      const m = currentState.practice.mistakes.find(item => {
        if (typeof item === 'string') return (item === canonicalId || CONCEPT_TAXONOMY_MAP[item] === canonicalId);
        return (item && (item.conceptId === canonicalId || item.id === canonicalId));
      });

      if (m) {
        if (typeof m === 'object') {
          m.resolved = true;
          m.reviewAttempts = (Number(m.reviewAttempts) || 0) + 1;
        } else {
          const idx = currentState.practice.mistakes.indexOf(m);
          currentState.practice.mistakes[idx] = {
            id: canonicalId,
            conceptId: canonicalId,
            sourceActivity: CONCEPT_DEFAULT_SOURCES[canonicalId] || 'Practice Activity',
            resolved: true,
            reviewAttempts: 1
          };
        }
      }

      // Check if all are now resolved
      const unresolved = currentState.practice.mistakes.filter(item => {
        return (typeof item === 'object') ? !item.resolved : true;
      });

      if (currentState.practice.mistakes.length > 0 && unresolved.length === 0) {
        currentState.practice.mistakeReviewCompleted = true;
      }

      persist();
    },

    getConceptTaxonomyMap: function() {
      return Object.assign({}, CONCEPT_TAXONOMY_MAP);
    },

    getUnresolvedMistakes: function() {
      const s = currentState || {};
      const p = s.practice || {};
      const mistakes = (p.mistakes && Array.isArray(p.mistakes)) ? p.mistakes : [];
      return mistakes.filter(m => (typeof m === 'object' ? !m.resolved : true));
    },

    getResolvedMistakes: function() {
      const s = currentState || {};
      const p = s.practice || {};
      const mistakes = (p.mistakes && Array.isArray(p.mistakes)) ? p.mistakes : [];
      return mistakes.filter(m => (typeof m === 'object' ? m.resolved : false));
    },

    // Check if 3 / 3 core activities are complete
    checkPracticeCompletion: function() {
      if (isPracticeComplete(currentState)) {
        window.BioBridgeState.completePracticeStage();
      }
    },

    // Complete Practice & Games Stage (Stage 6)
    // Advances progress to 83%, 29 min completed, 6 min remaining, resumeStage = 'explain'
    completePracticeStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      currentState.practiceCompleted = true;
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Reset practice activities
    resetPractice: function() {
      if (currentState.completedStages) {
        const idx = currentState.completedStages.indexOf('practiceGames');
        if (idx !== -1) {
          currentState.completedStages.splice(idx, 1);
        }
      }
      currentState.practiceCompleted = false;
      currentState.currentStage = 'practiceGames';
      currentState.practice = {
        enzymeMatchCompleted: false,
        leadingLaggingCompleted: false,
        sequenceBuilderCompleted: false,
        spotErrorAttempted: false,
        spotErrorCorrect: false,
        replicationChallengeAttempted: false,
        replicationChallengeCorrect: false,
        mistakeReviewCompleted: false,
        mistakes: []
      };
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Enter Explain stage (Stage 7)
    // Strictly adheres to Section 2 of docs/19_BUILD_EXPLAIN.md
    enterExplainStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      syncMetricsWithCompletedStages(currentState);
      if (currentState.completedStages.indexOf('explain') === -1) {
        currentState.currentStage = 'explain';
      } else {
        currentState.currentStage = null;
      }
      persist();
    },

    // Set Explain mode: 'write' | 'speak'
    setExplainMode: function(mode) {
      if (!currentState.explain) {
        currentState.explain = Object.assign({}, INITIAL_STATE.explain);
      }
      if (['write', 'speak'].indexOf(mode) !== -1) {
        currentState.explain.mode = mode;
        persist();
      }
    },

    // Save written response with auto-save to shared state (Section 8 & 9)
    saveExplainResponse: function(text) {
      const tid = getActiveTopicId();
      const s = getTopicState(tid);
      if (s) {
        if (!s.explain) {
          s.explain = Object.assign({}, INITIAL_STATE.explain);
        }
        s.explain.writtenResponse = text;
        s.writtenResponse = text;
      }
      if (!currentState.explain) {
        currentState.explain = Object.assign({}, INITIAL_STATE.explain);
      }
      currentState.explain.writtenResponse = text;
      currentState.writtenResponse = text;
      persist(tid, true); // Silent persist: do NOT trigger notify/re-renders while user is typing
    },

    // Record evaluation results for Science Language Check (Section 22 & 23)
    recordExplainEvaluation: function(checks, isAllPassed, tooShort, wordCount) {
      if (!currentState.explain) {
        currentState.explain = Object.assign({}, INITIAL_STATE.explain);
      }
      currentState.explain.submitted = true;
      currentState.explain.tooShort = !!tooShort;
      currentState.explain.wordCount = typeof wordCount === 'number' ? wordCount : 0;
      if (tooShort) {
        currentState.explain.scienceChecks = {};
        persist();
      } else {
        currentState.explain.scienceChecks = Object.assign({}, checks);
        // Advance stage completion upon evaluation submission so learner can proceed to Stage 8
        window.BioBridgeState.completeExplainStage();
      }
    },

    // Complete Explain Stage (Stage 7)
    // Strictly adheres to Section 24 of docs/19_BUILD_EXPLAIN.md:
    // progress = 94, timeCompleted = 33, timeRemaining = 2, resumeStage = checkReflect
    completeExplainStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames', 'explain'].forEach(stg => {
        if (currentState.completedStages.indexOf(stg) === -1) {
          currentState.completedStages.push(stg);
        }
      });
      if (!currentState.explain) {
        currentState.explain = Object.assign({}, INITIAL_STATE.explain);
      }
      currentState.explain.completed = true;
      currentState.explain.submitted = true;
      currentState.currentStage = null;
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Reset explain inputs while preserving stages 1-6
    resetExplain: function() {
      if (currentState.completedStages) {
        const idx = currentState.completedStages.indexOf('explain');
        if (idx !== -1) {
          currentState.completedStages.splice(idx, 1);
        }
      }
      currentState.currentStage = 'explain';
      currentState.explain = Object.assign({}, INITIAL_STATE.explain);
      currentState.writtenResponse = '';
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Enter Check & Reflect Stage (Stage 8) - Section 2 of docs/20_BUILD_CHECK_REFLECT.md
    enterCheckReflectStage: function() {
      if (!currentState.completedStages) {
        currentState.completedStages = [];
      }
      if (currentState.completedStages.indexOf('explain') !== -1 || (currentState.explain && currentState.explain.completed)) {
        ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames', 'explain'].forEach(stg => {
          if (currentState.completedStages.indexOf(stg) === -1) {
            currentState.completedStages.push(stg);
          }
        });
      }
      if (currentState.completedStages.indexOf('checkReflect') === -1) {
        currentState.currentStage = 'checkReflect';
      } else {
        currentState.currentStage = null;
      }
      syncMetricsWithCompletedStages(currentState);
      persist();
    },

    // Submit Final Check (5 questions) - Sections 7 & 8
    submitFinalCheck: function(answers) {
      if (!currentState.checkReflect) {
        currentState.checkReflect = Object.assign({}, INITIAL_STATE.checkReflect);
      }
      if (!currentState.checkReflect.finalCheck) {
        currentState.checkReflect.finalCheck = Object.assign({}, INITIAL_STATE.checkReflect.finalCheck);
      }
      const tid = getActiveTopicId();
      const currentTopic = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get) ? window.BioBridgeTopicRegistry.get(tid) : null;
      const questions = (window.BioBridgeViews && window.BioBridgeViews.getTopicFinalCheckQuestions)
        ? window.BioBridgeViews.getTopicFinalCheckQuestions(currentTopic)
        : ((currentTopic && currentTopic.finalCheck && currentTopic.finalCheck.questions)
           || (currentTopic && currentTopic.checkReflect && currentTopic.checkReflect.finalCheck && currentTopic.checkReflect.finalCheck.questions)
           || (currentTopic && currentTopic.checkReflect && currentTopic.checkReflect.questions)
           || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.finalCheck && window.BIOBRIDGE_DATA.finalCheck.questions) || []);
      const answersMap = Object.assign({}, answers || {});

      let score = 0;
      const results = [];
      const incorrectConcepts = [];

      questions.forEach((q, idx) => {
        const qKey = q.id || `q${idx + 1}`;
        const selected = answersMap[qKey] || answersMap[q.legacyId];
        const isCorrect = (window.BioBridgeViews && window.BioBridgeViews.isAnswerCorrect)
          ? window.BioBridgeViews.isAnswerCorrect(q, selected)
          : ((selected === q.correctAnswer) || (selected === q.correctOptionId) || (q.options && selected === q.options[q.correctIndex]));
        if (isCorrect) {
          score++;
        } else {
          incorrectConcepts.push(q.conceptId || qKey);
        }
        results.push({
          id: qKey,
          legacyId: q.legacyId,
          conceptId: q.conceptId || qKey,
          conceptTitle: q.concept || q.title || q.conceptTitle,
          conceptTitleVi: q.conceptVi || q.titleVi || q.conceptTitleVi,
          selectedAnswer: selected || null,
          correctAnswer: q.correctAnswer || q.correctOptionId,
          isCorrect: isCorrect,
          explanation: q.explanation,
          explanationVi: q.explanationVi
        });
      });

      const mastered = score;
      const review = questions.length - score;

      currentState.checkReflect.finalCheck = {
        submitted: true,
        answers: answersMap,
        score: score,
        total: questions.length,
        masteredConcepts: mastered,
        reviewConcepts: review,
        results: results,
        incorrectConcepts: incorrectConcepts
      };

      currentState.finalCheckAnswers = answersMap;
      currentState.finalCheckCorrect = score;

      // Check if both Final Check AND Reflection are submitted (Section 16)
      if (currentState.checkReflect.reflection && currentState.checkReflect.reflection.submitted) {
        window.BioBridgeState.completeCheckReflectStage();
      } else {
        persist();
      }

      return currentState.checkReflect.finalCheck;
    },

    // Save Final Check draft answers
    saveFinalCheckDraft: function(answers) {
      if (!currentState.checkReflect) {
        currentState.checkReflect = Object.assign({}, INITIAL_STATE.checkReflect);
      }
      currentState.checkReflect.draftAnswers = Object.assign({}, answers || {});
      persist();
    },

    // Save Reflection draft selections
    saveReflectionDraft: function(clearestIdea, reviewTarget, confidence) {
      if (!currentState.checkReflect) {
        currentState.checkReflect = Object.assign({}, INITIAL_STATE.checkReflect);
      }
      currentState.checkReflect.draftReflection = {
        clearestIdea: clearestIdea || '',
        reviewTarget: reviewTarget || '',
        confidence: confidence || ''
      };
      persist();
    },

    // Submit Reflection (3 questions) - Sections 13, 14, 15 & doc 20A Section 4, 8, 10
    submitReflection: function(clearestIdea, reviewTarget, confidence) {
      // Must not allow submit if Final Check is not submitted (doc 20A Section 4 & 10)
      if (!currentState.checkReflect || !currentState.checkReflect.finalCheck || !currentState.checkReflect.finalCheck.submitted) {
        console.warn('[BioBridge] Final Check must be submitted before Reflection.');
        return null;
      }

      const cIdea = (clearestIdea || '').trim();
      const rTarget = (reviewTarget || '').trim();
      const conf = (confidence || '').trim();
      if (!cIdea || !rTarget || !conf) {
        console.warn('[BioBridge] All three reflection choices are required.');
        return null;
      }

      currentState.checkReflect.reflection = {
        clearestIdea: cIdea,
        reviewTarget: rTarget,
        confidence: conf,
        submitted: true
      };

      currentState.reflection = Object.assign({}, currentState.checkReflect.reflection);

      // Check if both Final Check AND Reflection are submitted (Section 16 & doc 20A Section 11)
      if (currentState.checkReflect.finalCheck && currentState.checkReflect.finalCheck.submitted) {
        window.BioBridgeState.completeCheckReflectStage();
      } else {
        persist();
      }

      return currentState.checkReflect.reflection;
    },

    // Complete Check & Reflect Stage (Stage 8) - Section 16 & 17
    // progress = 100, timeCompleted = 35, timeRemaining = 0, resumeStage = null, journeyCompleted = true
    completeCheckReflectStage: function(reflectionData) {
      const tid = getActiveTopicId();
      const s = getTopicState(tid);
      if (!s.completedStages) {
        s.completedStages = [];
      }
      const topicStages = getStagesForTopic(tid);
      topicStages.forEach(stg => {
        const sId = stg.id || stg;
        if (s.completedStages.indexOf(sId) === -1) {
          s.completedStages.push(sId);
        }
      });
      if (!s.checkReflect) {
        s.checkReflect = Object.assign({}, (tid === 'gene-expression' ? GENE_INITIAL_STATE : INITIAL_STATE).checkReflect);
      }
      s.checkReflect.completed = true;
      if (reflectionData) {
        s.checkReflect.reflection = Object.assign({}, s.checkReflect.reflection || {}, reflectionData, { submitted: true });
      }
      s.currentStage = null;
      syncMetricsWithCompletedStages(s, tid);
      if (tid === getActiveTopicId()) {
        currentState = s;
      }
      persist(tid);
    },

    // Retry Final Check - Section 26
    // Resets current Final Check answers/round, but DOES NOT reduce 100% or remove checkReflect completion!
    retryFinalCheck: function() {
      if (!currentState.checkReflect) {
        currentState.checkReflect = Object.assign({}, INITIAL_STATE.checkReflect);
      }
      if (!currentState.checkReflect.finalCheck) {
        currentState.checkReflect.finalCheck = Object.assign({}, INITIAL_STATE.checkReflect.finalCheck);
      }
      currentState.checkReflect.retrying = true;
      currentState.checkReflect.finalCheck.submitted = false;
      currentState.checkReflect.draftAnswers = {};
      persist();
    },

    cancelRetryFinalCheck: function() {
      if (!currentState.checkReflect) {
        currentState.checkReflect = Object.assign({}, INITIAL_STATE.checkReflect);
      }
      currentState.checkReflect.retrying = false;
      if (currentState.checkReflect.finalCheck) {
        currentState.checkReflect.finalCheck.submitted = true;
      }
      persist();
    },

    // Selectors for Check & Reflect
    getCheckReflectState: function(state) {
      const s = state || currentState || {};
      return s.checkReflect || INITIAL_STATE.checkReflect;
    },

    isCheckReflectComplete: function(state) {
      const s = state || currentState || {};
      return !!(s.journeyCompleted || (s.completedStages && s.completedStages.indexOf('checkReflect') !== -1) || (s.checkReflect && s.checkReflect.completed));
    },

    // ========================================================================
    // SELECTORS FOR MY PROGRESS DASHBOARD (docs/21_BUILD_MY_PROGRESS.md & docs/27E1/27E2)
    // ========================================================================
    resolveTopicContext: function(topicContext, state) {
      const s = state || currentState || {};
      const tid = (topicContext && typeof topicContext === 'string')
        ? topicContext
        : ((topicContext && topicContext.metadata && topicContext.metadata.id)
            ? topicContext.metadata.id
            : (s.topicId || (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId && window.BioBridgeTopicRegistry.getCurrentTopicId()) || (window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId()) || 'dna-replication'));
      const reg = typeof window !== 'undefined' ? window.BioBridgeTopicRegistry : null;
      const currentTopic = (topicContext && typeof topicContext === 'object' && topicContext.metadata)
        ? topicContext
        : (reg ? reg.get(tid) : null);
      const isGene = (tid === 'gene-expression');
      return {
        topicId: tid,
        currentTopic: currentTopic,
        isGene: isGene,
        state: s
      };
    },

    getCompletedJourneyCount: function(state, topicContext) {
      const s = state || currentState || {};
      const ctx = this.resolveTopicContext(topicContext, s);
      const pkg = ctx.currentTopic;
      const totalStages = (pkg && Array.isArray(pkg.stages)) ? pkg.stages.length : 8;
      const isCompleted = !!(s.journeyCompleted || (s.completedStages && s.completedStages.length >= totalStages) || (s.completedStages && s.completedStages.indexOf('checkReflect') !== -1));
      return isCompleted ? 1 : 0;
    },

    getLearningTime: function(state, topicContext) {
      const s = state || currentState || {};
      const ctx = this.resolveTopicContext(topicContext, s);
      const defaultMinutes = ctx.isGene ? 36 : 35;
      const time = (s.timeCompleted !== undefined && s.timeCompleted !== null && s.timeCompleted > 0)
        ? s.timeCompleted
        : (s.journeyCompleted ? defaultMinutes : 0);
      return time + ' min';
    },

    getCoreTermsExplored: function(state, topicContext) {
      const s = state || currentState || {};
      const ctx = this.resolveTopicContext(topicContext, s);
      const currentTopic = ctx.currentTopic;
      const tid = ctx.topicId;
      const allTerms = (currentTopic && currentTopic.biolexicon && Array.isArray(currentTopic.biolexicon.terms))
        ? currentTopic.biolexicon.terms
        : ((tid === 'gene-expression' && window.BioBridgeGeneExpressionData && window.BioBridgeGeneExpressionData.biolexicon && window.BioBridgeGeneExpressionData.biolexicon.terms)
            ? window.BioBridgeGeneExpressionData.biolexicon.terms
            : ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.biolexicon && window.BIOBRIDGE_DATA.biolexicon.terms) || []));
      const totalTerms = allTerms.length || 12;
      const validTermIds = allTerms.map(t => t.id);
      const uniqueExplored = (s.exploredTerms || []).filter(function(id, idx, arr) {
        return validTermIds.indexOf(id) !== -1 && arr.indexOf(id) === idx;
      });
      const count = (s.exploredTerms && s.exploredTerms.length > 0)
        ? uniqueExplored.length
        : ((s.completedStages && s.completedStages.indexOf('biolexicon') !== -1 || s.journeyCompleted) ? totalTerms : 0);
      return Math.min(totalTerms, Math.max(0, count));
    },

    getCurrentReadiness: function(state) {
      const s = state || currentState || {};
      const ref = (s.checkReflect && s.checkReflect.reflection) || s.reflection || (s.checkReflect && s.checkReflect.draftReflection) || {};
      const rawConfidence = (ref.confidence || '').trim();

      // Mapping strictly adheres to Section 5:
      // Not confident -> Not confident yet
      // A bit unsure -> A bit unsure
      // Ready to explain -> Ready to explain
      if (rawConfidence === 'Not confident') {
        return 'Not confident yet';
      } else if (rawConfidence === 'A bit unsure') {
        return 'A bit unsure';
      } else if (rawConfidence === 'Ready to explain') {
        return 'Ready to explain';
      }
      return rawConfidence ? rawConfidence : 'Not rated';
    },

    getFinalCheckScore: function(state) {
      const s = state || currentState || {};
      const fc = (s.checkReflect && s.checkReflect.finalCheck) || {};
      const isSubmitted = !!(fc.submitted || (s.finalCheckCorrect !== null && s.finalCheckCorrect !== undefined));
      const score = (fc.score !== undefined && fc.score !== null)
        ? fc.score
        : ((s.finalCheckCorrect !== null && s.finalCheckCorrect !== undefined)
            ? s.finalCheckCorrect
            : (isSubmitted ? 0 : null));
      const total = fc.total || 5;
      const incorrect = fc.incorrectConcepts || [];
      return {
        submitted: isSubmitted,
        score: score,
        total: total,
        results: fc.results || [],
        incorrectConcepts: incorrect,
        isPerfect: isSubmitted && (score === total)
      };
    },

    getStrengths: function(state, topicContext) {
      const s = state || currentState || {};
      const tid = (topicContext && typeof topicContext === 'string')
        ? topicContext
        : ((topicContext && topicContext.metadata && topicContext.metadata.id)
            ? topicContext.metadata.id
            : (s.topicId || (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId && window.BioBridgeTopicRegistry.getCurrentTopicId()) || (window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId()) || 'dna-replication'));

      const reg = typeof window !== 'undefined' ? window.BioBridgeTopicRegistry : null;
      const currentTopic = (topicContext && typeof topicContext === 'object' && topicContext.metadata)
        ? topicContext
        : (reg ? reg.get(tid) : null);
      const isGene = (tid === 'gene-expression');

      const fc = (s.checkReflect && s.checkReflect.finalCheck) || {};
      const scoreInfo = window.BioBridgeState.getFinalCheckScore(s);
      const strengths = [];

      if (fc.results && fc.results.length > 0) {
        fc.results.forEach(r => {
          if (r.isCorrect && r.conceptTitle) {
            if (strengths.indexOf(r.conceptTitle) === -1) {
              strengths.push(r.conceptTitle);
            }
          }
        });
      } else if (scoreInfo.submitted && (fc.submitted || (s.finalCheckCorrect !== null && s.finalCheckCorrect !== undefined) || s.journeyCompleted)) {
        const incorrect = scoreInfo.incorrectConcepts || [];
        let concepts = [];
        if (currentTopic && currentTopic.checkReflect && currentTopic.checkReflect.finalCheck && Array.isArray(currentTopic.checkReflect.finalCheck.questions)) {
          concepts = currentTopic.checkReflect.finalCheck.questions.map(q => ({
            id: q.id,
            conceptId: q.conceptId || q.id,
            title: q.concept || q.title || q.conceptTitle
          }));
        } else if (isGene && window.BioBridgeGeneExpressionData && window.BioBridgeGeneExpressionData.finalCheck && Array.isArray(window.BioBridgeGeneExpressionData.finalCheck.questions)) {
          concepts = window.BioBridgeGeneExpressionData.finalCheck.questions.map(q => ({
            id: q.id,
            conceptId: q.conceptId || q.id,
            title: q.concept || q.title || q.conceptTitle
          }));
        } else if (!isGene) {
          concepts = [
            { id: 'q1', conceptId: 'purposeOfReplication', title: 'Purpose of DNA replication' },
            { id: 'q2', conceptId: 'enzymeRoles', title: 'Enzyme roles' },
            { id: 'q3', conceptId: 'leadingLagging', title: 'Leading vs lagging strand synthesis' },
            { id: 'q4', conceptId: 'direction5to3', title: '5′ → 3′ synthesis' },
            { id: 'q5', conceptId: 'primerLigase', title: 'Primer and DNA ligase roles' }
          ];
        }
        concepts.forEach(c => {
          if (incorrect.indexOf(c.conceptId) === -1 && incorrect.indexOf(c.id) === -1) {
            if (strengths.indexOf(c.title) === -1) {
              strengths.push(c.title);
            }
          }
        });
      }

      // Check BioLexicon completion for Scientific vocabulary
      const allTerms = (currentTopic && currentTopic.biolexicon && Array.isArray(currentTopic.biolexicon.terms))
        ? currentTopic.biolexicon.terms
        : ((tid === 'gene-expression' && window.BioBridgeGeneExpressionData && window.BioBridgeGeneExpressionData.biolexicon && window.BioBridgeGeneExpressionData.biolexicon.terms)
            ? window.BioBridgeGeneExpressionData.biolexicon.terms
            : ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.biolexicon && window.BIOBRIDGE_DATA.biolexicon.terms) || []));
      const totalTerms = allTerms.length || 12;
      const validTermIds = allTerms.map(t => t.id);
      const uniqueExplored = (s.exploredTerms || []).filter(function(id, idx, arr) {
        return validTermIds.indexOf(id) !== -1 && arr.indexOf(id) === idx;
      });
      const isBiolexiconComplete = (s.completedStages && s.completedStages.indexOf('biolexicon') !== -1) || (uniqueExplored.length >= totalTerms) || s.journeyCompleted;
      if (isBiolexiconComplete && strengths.indexOf('Scientific vocabulary') === -1) {
        strengths.push('Scientific vocabulary');
      }

      // Check Explain completion for topic-specific explanation strength (docs/27E1 §8)
      const isExplainComplete = (s.completedStages && s.completedStages.indexOf('explain') !== -1) || (s.explain && s.explain.completed) || s.journeyCompleted;
      if (isExplainComplete) {
        const topicName = isGene ? 'gene expression' : ((currentTopic && currentTopic.metadata && currentTopic.metadata.id === 'dna-replication') ? 'DNA replication' : ((currentTopic && currentTopic.metadata && currentTopic.metadata.title) ? currentTopic.metadata.title.toLowerCase() : 'DNA replication'));
        const explainStrength = 'Explaining ' + topicName + ' in English';
        if (strengths.indexOf(explainStrength) === -1) {
          strengths.push(explainStrength);
        }
      }

      return strengths;
    },

    getSystemReviewTargets: function(state, topicContext) {
      const s = state || currentState || {};
      const scoreInfo = window.BioBridgeState.getFinalCheckScore(s);

      // Section 9 & 21: If not submitted or 5/5, NO system review target generated!
      if (!scoreInfo.submitted || scoreInfo.score === scoreInfo.total || (scoreInfo.incorrectConcepts && scoreInfo.incorrectConcepts.length === 0)) {
        return [];
      }

      const tid = (topicContext && typeof topicContext === 'string')
        ? topicContext
        : ((topicContext && topicContext.metadata && topicContext.metadata.id)
            ? topicContext.metadata.id
            : (s.topicId || (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId && window.BioBridgeTopicRegistry.getCurrentTopicId()) || (window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId()) || 'dna-replication'));

      const reg = typeof window !== 'undefined' ? window.BioBridgeTopicRegistry : null;
      const currentTopic = (topicContext && typeof topicContext === 'object' && topicContext.metadata)
        ? topicContext
        : (reg ? reg.get(tid) : null);
      const isDna = (tid === 'dna-replication');
      const isGene = (tid === 'gene-expression');

      const incorrect = scoreInfo.incorrectConcepts || [];
      const support = (currentTopic && currentTopic.reviewTargetsSupport)
        || ((isGene && window.BioBridgeGeneExpressionData && window.BioBridgeGeneExpressionData.reviewTargetsSupport) ? window.BioBridgeGeneExpressionData.reviewTargetsSupport : null)
        || ((isDna && window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.reviewTargetsSupport) ? window.BIOBRIDGE_DATA.reviewTargetsSupport : {})
        || {};

      const targets = [];

      const DNA_CONCEPT_DATA_MAP = {
        'q1': 'purposeOfReplication',
        'purposeOfReplication': 'purposeOfReplication',
        'q2': 'enzymeRoles',
        'enzymeRoles': 'enzymeRoles',
        'q3': 'leadingLagging',
        'leadingLagging': 'leadingLagging',
        'q4': 'direction5to3',
        'direction5to3': 'direction5to3',
        'q5': 'primerLigase',
        'primerLigase': 'primerLigase'
      };

      const GENE_CONCEPT_DATA_MAP = {
        'q1': 'transcriptionTemplate',
        'transcriptionTemplate': 'transcriptionTemplate',
        'q2': 'basePairingRna',
        'basePairingRna': 'basePairingRna',
        'q3': 'mrnaCodon',
        'mrnaCodon': 'mrnaCodon',
        'q4': 'trnaAnticodon',
        'trnaAnticodon': 'trnaAnticodon',
        'q5': 'polypeptideFormation',
        'polypeptideFormation': 'polypeptideFormation'
      };

      const conceptMap = isGene ? GENE_CONCEPT_DATA_MAP : (isDna ? DNA_CONCEPT_DATA_MAP : {});
      const topicQuestions = (window.BioBridgeViews && window.BioBridgeViews.getTopicFinalCheckQuestions)
        ? window.BioBridgeViews.getTopicFinalCheckQuestions(currentTopic)
        : [];
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) ? currentTopic.metadata.title : (isGene ? 'Gene Expression' : (isDna ? 'DNA Replication' : tid));
      const defaultTopicRoute = isGene
        ? '#/gene-expression/from-dna-to-rna?review=1'
        : (isDna
            ? '#/dna-replication/two-strands?review=1'
            : `#/${tid}/journey?review=1`);

      incorrect.forEach(incId => {
        const key = conceptMap[incId] || incId;
        const sup = support[key] || support[incId];
        let defaultTitle = incId;
        let matchedQ = topicQuestions.find(function(q) { return q.conceptId === incId || q.id === incId; });
        if (matchedQ) {
          defaultTitle = matchedQ.concept || matchedQ.title || matchedQ.conceptTitle || incId;
        } else if (isGene) {
          if (incId === 'q1' || incId === 'transcriptionTemplate') defaultTitle = 'Template Strand & Direction';
          else if (incId === 'q2' || incId === 'basePairingRna') defaultTitle = 'RNA Base Pairing Rules';
          else if (incId === 'q3' || incId === 'mrnaCodon') defaultTitle = 'mRNA Codons & Translation';
          else if (incId === 'q4' || incId === 'trnaAnticodon') defaultTitle = 'tRNA Anticodons';
          else if (incId === 'q5' || incId === 'polypeptideFormation') defaultTitle = 'Peptide Bond & Polypeptide Formation';
        } else if (isDna) {
          if (incId === 'q5') defaultTitle = 'Primer + DNA ligase';
        }

        const title = sup ? sup.title : defaultTitle;
        const desc = sup ? (sup.tips && sup.tips.join('. ')) : (matchedQ && matchedQ.explanation ? matchedQ.explanation : `Review key concepts and mechanisms for ${topicTitle}.`);
        const route = sup ? sup.route : defaultTopicRoute;

        targets.push({
          topicId: tid,
          conceptKey: key,
          conceptId: incId,
          title: title,
          titleVi: sup ? sup.titleVi : '',
          description: desc,
          priority: 'Recommended',
          suggestedReview: '3 min',
          lastResult: 'Needs review',
          route: route.indexOf('?review=1') !== -1 ? route : (route.indexOf('?') !== -1 ? route + '&review=1' : route + '?review=1')
        });
      });

      return targets;
    },

    getReflectionReviewTarget: function(state) {
      const s = state || currentState || {};
      const ref = (s.checkReflect && s.checkReflect.reflection) || s.reflection || (s.checkReflect && s.checkReflect.draftReflection) || {};
      let target = '';
      if (typeof ref.reviewTarget === 'string') {
        target = ref.reviewTarget.trim();
      } else if (ref.reviewTarget && typeof ref.reviewTarget === 'object') {
        target = String(ref.reviewTarget.stageLabel || ref.reviewTarget.title || ref.reviewTarget.concept || ref.reviewTarget.stageId || '').trim();
      }
      if (!target || target === 'Nothing right now' || target === 'Không cần thêm lúc này') {
        return null;
      }
      return target;
    },

    getLearningEvidence: function(state, topicContext) {
      const s = state || currentState || {};
      const scoreInfo = window.BioBridgeState.getFinalCheckScore(s);
      const tid = (topicContext && typeof topicContext === 'string')
        ? topicContext
        : ((topicContext && topicContext.metadata && topicContext.metadata.id)
            ? topicContext.metadata.id
            : (s.topicId || (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId && window.BioBridgeTopicRegistry.getCurrentTopicId()) || (window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId()) || 'dna-replication'));

      const isGene = (tid === 'gene-expression');
      const fc = (s.checkReflect && s.checkReflect.finalCheck) || {};
      const isFinalCheckDone = !!(fc.submitted || (s.finalCheckCorrect !== null && s.finalCheckCorrect !== undefined));

      const isVisualLabDone = !!(s.journeyCompleted || (s.completedStages && s.completedStages.indexOf('visualLab') !== -1) || s.visualLabCompleted);
      const isPracticeDone = !!(s.journeyCompleted || (s.completedStages && s.completedStages.indexOf('practiceGames') !== -1) || (s.practice && s.practice.completed) || (s.completedChallenges && s.completedChallenges.length >= 3));
      const isExplainDone = !!(s.journeyCompleted || (s.completedStages && s.completedStages.indexOf('explain') !== -1) || (s.explain && (s.explain.completed || s.explain.submitted)));

      if (isGene) {
        return [
          {
            id: 'visualLab',
            name: 'Visual Lab',
            nameVi: 'Phòng thí nghiệm trực quan',
            topic: 'Flow of Genetic Information',
            topicVi: 'Dòng thông tin di truyền',
            icon: 'flask',
            statusText: isVisualLabDone ? 'Completed ✓' : 'Not completed',
            isCompleted: isVisualLabDone,
            badgeClass: isVisualLabDone ? 'badge-complete-green' : 'badge-pending'
          },
          {
            id: 'practiceGames',
            name: 'Practice & Games',
            nameVi: 'Luyện tập & Trò chơi',
            topic: 'Transcription & Translation Activities',
            topicVi: 'Bài tập Phiên mã & Dịch mã',
            icon: 'gamepad',
            statusText: isPracticeDone ? 'Completed ✓' : 'Not completed',
            isCompleted: isPracticeDone,
            badgeClass: isPracticeDone ? 'badge-complete-green' : 'badge-pending'
          },
          {
            id: 'explain',
            name: 'Explain',
            nameVi: 'Giải thích',
            topic: 'Scientific Explanation',
            topicVi: 'Giải thích khoa học',
            icon: 'document',
            statusText: isExplainDone ? 'Completed ✓' : 'Not completed',
            isCompleted: isExplainDone,
            badgeClass: isExplainDone ? 'badge-complete-green' : 'badge-pending'
          },
          {
            id: 'checkReflect',
            name: 'Check & Reflect',
            nameVi: 'Kiểm tra & Phản chiếu',
            topic: 'Final Check',
            topicVi: 'Kiểm tra cuối',
            icon: 'clipboard',
            statusText: isFinalCheckDone ? `${scoreInfo.score !== null ? scoreInfo.score : 0} / ${scoreInfo.total}` : 'Not completed',
            isCompleted: isFinalCheckDone,
            badgeClass: isFinalCheckDone ? 'badge-score-pill' : 'badge-pending'
          }
        ];
      }

      return [
        {
          id: 'visualLab',
          name: 'Visual Lab',
          nameVi: 'Phòng thí nghiệm ảo',
          topic: 'Replication Fork',
          topicVi: 'Chạc tái bản',
          icon: 'flask',
          statusText: isVisualLabDone ? 'Completed ✓' : 'Not completed',
          isCompleted: isVisualLabDone,
          badgeClass: isVisualLabDone ? 'badge-complete-green' : 'badge-pending'
        },
        {
          id: 'practiceGames',
          name: 'Practice & Games',
          nameVi: 'Luyện tập & Trò chơi',
          topic: 'Core Practice',
          topicVi: 'Bài tập trọng tâm',
          icon: 'gamepad',
          statusText: isPracticeDone ? 'Completed ✓' : 'Not completed',
          isCompleted: isPracticeDone,
          badgeClass: isPracticeDone ? 'badge-complete-green' : 'badge-pending'
        },
        {
          id: 'explain',
          name: 'Explain',
          nameVi: 'Giải thích',
          topic: 'Scientific Explanation',
          topicVi: 'Giải thích khoa học',
          icon: 'document',
          statusText: isExplainDone ? 'Completed ✓' : 'Not completed',
          isCompleted: isExplainDone,
          badgeClass: isExplainDone ? 'badge-complete-green' : 'badge-pending'
        },
        {
          id: 'checkReflect',
          name: 'Check & Reflect',
          nameVi: 'Kiểm tra & Phản chiếu',
          topic: 'Final Check',
          topicVi: 'Kiểm tra cuối',
          icon: 'clipboard',
          statusText: isFinalCheckDone ? `${scoreInfo.score !== null ? scoreInfo.score : 0} / ${scoreInfo.total}` : 'Not completed',
          isCompleted: isFinalCheckDone,
          badgeClass: isFinalCheckDone ? 'badge-score-pill' : 'badge-pending'
        }
      ];
    },

    getNextRecommendedStep: function(state, topicContext) {
      const s = state || currentState || {};
      const tid = (topicContext && typeof topicContext === 'string')
        ? topicContext
        : ((topicContext && topicContext.metadata && topicContext.metadata.id)
            ? topicContext.metadata.id
            : (s.topicId || (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId && window.BioBridgeTopicRegistry.getCurrentTopicId()) || (window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId()) || 'dna-replication'));

      const reg = typeof window !== 'undefined' ? window.BioBridgeTopicRegistry : null;
      const currentTopic = (topicContext && typeof topicContext === 'object' && topicContext.metadata)
        ? topicContext
        : (reg ? reg.get(tid) : null);
      const isGene = (tid === 'gene-expression');

      const systemTargets = window.BioBridgeState.getSystemReviewTargets(s, currentTopic);
      const reflectionTarget = window.BioBridgeState.getReflectionReviewTarget(s);

      if (systemTargets.length > 0) {
        const topTarget = systemTargets[0];
        return {
          type: 'system',
          heading: 'NEXT RECOMMENDED STEP',
          headingVi: 'BƯỚC ĐƯỢC ĐỀ XUẤT TIẾP THEO',
          concept: `Review ${topTarget.title}`,
          conceptVi: `Ôn tập: ${topTarget.titleVi || topTarget.title}`,
          description: isGene
            ? 'A short review will strengthen the key concept identified in your Gene Expression check.'
            : 'A short review will strengthen the one concept identified in your final check.',
          descriptionVi: isGene
            ? 'Ôn tập ngắn sẽ củng cố khái niệm trọng tâm trong bài kiểm tra Biểu hiện gene của bạn.'
            : 'Ôn tập ngắn sẽ củng cố khái niệm được xác định trong bài kiểm tra cuối của bạn.',
          time: '3 min',
          ctaText: 'START QUICK REVIEW →',
          route: topTarget.route
        };
      } else if (reflectionTarget) {
        const route = window.BioBridgeState.getReviewRouteForConcept(reflectionTarget, currentTopic);
        return {
          type: 'optional',
          heading: 'NEXT OPTIONAL STEP',
          headingVi: 'BƯỚC ÔN TẬP TỰ CHỌN',
          concept: `Review: ${reflectionTarget}`,
          conceptVi: `Ôn tập: ${reflectionTarget}`,
          description: 'You selected this concept for optional review even though your final check showed mastery.',
          descriptionVi: 'Bạn đã chọn ôn tập thêm khái niệm này dù bài kiểm tra cuối đã đạt điểm tối đa.',
          time: '3 min',
          ctaText: 'REVIEW CONCEPT →',
          route: route
        };
      } else {
        const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) ? currentTopic.metadata.title : (isGene ? 'Gene Expression' : 'DNA Replication');
        const topicTitleVi = (currentTopic && currentTopic.metadata && currentTopic.metadata.titleVi) ? currentTopic.metadata.titleVi : (isGene ? 'Biểu hiện gene' : 'Tái bản DNA');

        return {
          type: 'explore',
          heading: 'NEXT RECOMMENDED STEP',
          headingVi: 'BƯỚC ĐƯỢC ĐỀ XUẤT TIẾP THEO',
          concept: 'Explore another Biology topic.',
          conceptVi: 'Khám phá chủ đề Sinh học tiếp theo.',
          description: `You have mastered all core concepts for ${topicTitle}.`,
          descriptionVi: `Bạn đã nắm vững toàn bộ khái niệm cốt lõi về ${topicTitleVi.toLowerCase()}.`,
          time: null,
          ctaText: 'EXPLORE TOPICS →',
          route: '#/learn/12'
        };
      }
    },

    getReviewRouteForConcept: function(concept, topicContext) {
      if (!concept) return '#/dna-replication/two-strands?review=1';
      const tid = (topicContext && typeof topicContext === 'string')
        ? topicContext
        : ((topicContext && topicContext.metadata && topicContext.metadata.id)
            ? topicContext.metadata.id
            : null);
      const reg = typeof window !== 'undefined' ? window.BioBridgeTopicRegistry : null;
      const currentTopic = (topicContext && typeof topicContext === 'object' && topicContext.metadata)
        ? topicContext
        : (tid && reg ? reg.get(tid) : (reg && reg.getCurrentTopic ? reg.getCurrentTopic() : null));

      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));

      // Topic-driven review targets mapping (docs/26C §37, §38)
      if (currentTopic && currentTopic.reviewTargetsSupport) {
        const supportMap = currentTopic.reviewTargetsSupport;
        // 1. Direct conceptId key match
        if (supportMap[concept] && supportMap[concept].route) {
          return supportMap[concept].route;
        }
        // 2. Case-insensitive title / key match
        const cLower = String(concept).toLowerCase();
        for (const key of Object.keys(supportMap)) {
          const sup = supportMap[key];
          if (sup && ((sup.title && sup.title.toLowerCase() === cLower) || (sup.titleVi && sup.titleVi.toLowerCase() === cLower) || key.toLowerCase() === cLower)) {
            if (sup.route) return sup.route;
          }
        }
      }

      const c = String(concept).toLowerCase();

      // Gene Expression concepts matching
      if (isGene) {
        if (c.indexOf('transcription') !== -1 || c.indexOf('dna to rna') !== -1 || c.indexOf('phiên mã') !== -1 || c.indexOf('template') !== -1 || c.indexOf('mạch khuôn') !== -1 || c.indexOf('base pairing') !== -1) {
          return '#/gene-expression/from-dna-to-rna?review=1';
        }
        if (c.indexOf('translation') !== -1 || c.indexOf('mrna to protein') !== -1 || c.indexOf('dịch mã') !== -1 || c.indexOf('codon') !== -1 || c.indexOf('anticodon') !== -1 || c.indexOf('ribosome') !== -1 || c.indexOf('amino') !== -1 || c.indexOf('polypeptide') !== -1) {
          return '#/gene-expression/from-mrna-to-protein?review=1';
        }
        if (currentTopic && currentTopic.routes && currentTopic.routes.journey) {
          return currentTopic.routes.journey + '?review=1';
        }
        return '#/gene-expression/journey?review=1';
      }

      // Backward compatibility fallback for DNA Replication concepts
      if (c.indexOf('leading') !== -1 || c.indexOf('lagging') !== -1 || c.indexOf('mạch sớm') !== -1 || c.indexOf('mạch muộn') !== -1) {
        return '#/dna-replication/two-strands?review=1';
      }
      if (c.indexOf('primer') !== -1 || c.indexOf('ligase') !== -1 || c.indexOf('đoạn mồi') !== -1) {
        return '#/dna-replication/biolexicon?term=dnaLigase&review=1';
      }
      if (c.indexOf('5′') !== -1 || c.indexOf('5\'') !== -1 || c.indexOf('5->3') !== -1 || c.indexOf('5-3') !== -1 || c.indexOf('direction') !== -1 || c.indexOf('chiều') !== -1) {
        return '#/dna-replication/unzip-copy?review=1';
      }
      if (c.indexOf('enzyme') !== -1 || c.indexOf('helicase') !== -1 || c.indexOf('polymerase') !== -1) {
        return '#/dna-replication/biolexicon?term=helicase&review=1';
      }
      if (c.indexOf('purpose') !== -1 || c.indexOf('why') !== -1 || c.indexOf('mục đích') !== -1) {
        return '#/dna-replication/discover?review=1';
      }
      if (c.indexOf('semi-conservative') !== -1 || c.indexOf('bán bảo tồn') !== -1) {
        return '#/dna-replication/unzip-copy?review=1';
      }

      if (currentTopic && currentTopic.routes && currentTopic.routes.journey) {
        return currentTopic.routes.journey + '?review=1';
      }
      return '#/dna-replication/journey?review=1';
    },

    resetTopicState: function(topicId) {
      const tid = topicId || getActiveTopicId();
      const initial = tid === 'gene-expression' ? GENE_INITIAL_STATE : INITIAL_STATE;
      const s = JSON.parse(JSON.stringify(initial));
      s.completedStages = [];
      s.progress = 0;
      s.timeCompleted = 0;
      s.timeRemaining = (tid === 'gene-expression') ? 36 : 35;
      s.journeyCompleted = false;
      _topicStates[tid] = s;
      if (tid === getActiveTopicId()) {
        currentState = s;
      }
      syncMetricsWithCompletedStages(s, tid);
      persist(tid);
      return s;
    },

    resetDemo: function() {
      const tid = getActiveTopicId();
      const mode = currentState.learningMode;
      const s = this.resetTopicState(tid);
      s.learningMode = mode;
      currentState = s;
      persist(tid);
    }
  };
})();
