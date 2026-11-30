/**
 * BIOBRIDGE VISUAL LAB V2 — STATE MACHINE & MIGRATION ADAPTER
 * Source of truth for Visual Lab V2 state across DNA Replication & Gene Expression.
 * Supports: fresh, inProgress, completed, reviewOverview, reviewReplay (sandbox).
 */
(function() {
  'use strict';

  function createVisualLabStateManager() {
    let currentLabState = null;
    const listeners = [];

    function notify() {
      listeners.forEach(fn => {
        try { fn(currentLabState); } catch (e) { console.error('VisualLab state listener error:', e); }
      });
    }

    /**
     * Safely migrates legacy state to V2 state without losing learner progress.
     */
    function migrateLegacyState(topicId, legacyState, isReviewQuery) {
      const state = legacyState || {};
      const completedStages = state.completedStages || [];
      const isLegacyCompleted = completedStages.indexOf('visualLab') !== -1 || !!state.visualLabCompleted;

      let mode = 'fresh';
      let currentMission = 1;
      let completedMissions = [];
      let placed = {};
      let identified = {};

      if (topicId === 'dna-replication') {
        const legacyPlaced = state.visualLabPlaced || {};
        const templatesDone = !!state.visualLabTemplatesIdentified || (!!legacyPlaced.leadingStrand && !!legacyPlaced.laggingStrand);

        placed = {
          helicase: !!legacyPlaced.helicase,
          tag3p1: !!legacyPlaced.tag3p1 || !!legacyPlaced.polarityUpper || templatesDone,
          tag5p1: !!legacyPlaced.tag5p1 || !!legacyPlaced.polarityUpper || templatesDone,
          tag5p2: !!legacyPlaced.tag5p2 || !!legacyPlaced.polarityLower || templatesDone,
          tag3p2: !!legacyPlaced.tag3p2 || !!legacyPlaced.polarityLower || templatesDone,
          polarityUpper: !!legacyPlaced.polarityUpper,
          polarityLower: !!legacyPlaced.polarityLower,
          rnaPrimer: !!legacyPlaced.rnaPrimer,
          dnaPolymerase: !!legacyPlaced.dnaPolymerase,
          leadingStrand: !!legacyPlaced.leadingStrand,
          okazakiPrimer: !!legacyPlaced.okazakiPrimer || !!legacyPlaced.rnaPrimer,
          okazakiFragment: !!legacyPlaced.okazakiFragment,
          laggingStrand: !!legacyPlaced.laggingStrand,
          dnaLigase: !!legacyPlaced.dnaLigase
        };
        identified = {
          templates: templatesDone
        };

        if (placed.helicase) completedMissions.push(1);
        if (templatesDone || (placed.tag3p1 && placed.tag5p1 && placed.tag5p2 && placed.tag3p2)) completedMissions.push(2);
        if (placed.leadingStrand || (placed.rnaPrimer && placed.dnaPolymerase)) completedMissions.push(3);
        if (placed.okazakiFragment || (placed.laggingStrand && placed.okazakiFragment)) completedMissions.push(4);
        if (placed.dnaLigase) completedMissions.push(5);

        // Normalize inconsistent states (e.g. mission 5 marked without earlier ones)
        if (isLegacyCompleted || completedMissions.length >= 5) {
          mode = isReviewQuery ? 'reviewOverview' : 'completed';
          currentMission = 5;
          completedMissions = [1, 2, 3, 4, 5];
          // Ensure all components are active in completed view
          placed.helicase = true;
          placed.tag3p1 = true;
          placed.tag5p1 = true;
          placed.tag5p2 = true;
          placed.tag3p2 = true;
          placed.polarityUpper = true;
          placed.polarityLower = true;
          placed.rnaPrimer = true;
          placed.dnaPolymerase = true;
          placed.leadingStrand = true;
          placed.okazakiPrimer = true;
          placed.okazakiFragment = true;
          placed.laggingStrand = true;
          placed.dnaLigase = true;
          identified.templates = true;
        } else if (completedMissions.length > 0) {
          mode = 'inProgress';
          // First incomplete mission
          for (let m = 1; m <= 5; m++) {
            if (completedMissions.indexOf(m) === -1) {
              currentMission = m;
              break;
            }
          }
        } else {
          mode = 'fresh';
          currentMission = 1;
        }
      } else if (topicId === 'gene-expression') {
        const legacyPlaced = state.visualLabPlaced || {};
        placed = {
          dnaTemplate: !!legacyPlaced.dnaTemplate,
          rnaPolymerase: !!legacyPlaced.rnaPolymerase,
          mrna: !!legacyPlaced.mrna,
          ribosome: !!legacyPlaced.ribosome,
          trna: !!legacyPlaced.trna,
          polypeptide: !!legacyPlaced.polypeptide
        };

        const isVerified = isLegacyCompleted || !!state.visualLabVerified;
        if (isVerified) {
          mode = isReviewQuery ? 'reviewOverview' : 'completed';
          currentMission = 6;
          completedMissions = [1, 2, 3, 4, 5, 6];
          placed.dnaTemplate = true;
          placed.rnaPolymerase = true;
          placed.mrna = true;
          placed.ribosome = true;
          placed.trna = true;
          placed.polypeptide = true;
        } else {
          const step = state.visualLabStep || 1;
          if (step > 1) {
            mode = 'inProgress';
            currentMission = Math.min(6, step);
            for (let m = 1; m < currentMission; m++) {
              completedMissions.push(m);
            }
          } else {
            mode = 'fresh';
            currentMission = 1;
          }
        }
      }

      return {
        topicId: topicId,
        mode: mode,
        isReplaySandbox: false,
        currentMission: currentMission,
        completedMissions: completedMissions,
        placedComponents: placed,
        identifiedElements: identified,
        selectedToolId: null,
        hintTier: 0,
        feedback: null,
        zoomLevel: 100,
        isFullscreen: false,
        isProgressModalOpen: false,
        isLegendOpen: false
      };
    }

    function init(topicId, config) {
      const isReviewQuery = typeof window !== 'undefined' && window.location && window.location.hash
        ? window.location.hash.indexOf('review=1') !== -1
        : false;

      let legacy = {};
      if (typeof window !== 'undefined' && window.BioBridgeState) {
        if (topicId === 'gene-expression' && typeof window.BioBridgeState.getTopicState === 'function') {
          legacy = window.BioBridgeState.getTopicState('gene-expression') || {};
        } else {
          legacy = window.BioBridgeState.getState(topicId) || {};
        }
      }

      currentLabState = migrateLegacyState(topicId, legacy, isReviewQuery);
      return currentLabState;
    }

    function getState() {
      return currentLabState;
    }

    function setState(updates) {
      if (!currentLabState) return;
      currentLabState = Object.assign({}, currentLabState, updates);
      notify();
    }

    function subscribe(listener) {
      if (typeof listener === 'function' && listeners.indexOf(listener) === -1) {
        listeners.push(listener);
      }
      return function unsubscribe() {
        const idx = listeners.indexOf(listener);
        if (idx !== -1) listeners.splice(idx, 1);
      };
    }

    function selectTool(toolId) {
      if (!currentLabState) return;
      const nextId = (currentLabState.selectedToolId === toolId) ? null : toolId;
      setState({ selectedToolId: nextId });
    }

    function cycleHint() {
      if (!currentLabState) return;
      const nextTier = (currentLabState.hintTier + 1) % 4; // 0, 1, 2, 3
      setState({ hintTier: nextTier });
    }

    function resetHint() {
      if (!currentLabState) return;
      setState({ hintTier: 0 });
    }

    function setZoom(level) {
      if (!currentLabState) return;
      if (level === 100 || level === 115 || level === 130) {
        setState({ zoomLevel: level });
      }
    }

    function toggleFullscreen(forceVal) {
      if (!currentLabState) return;
      const nextVal = typeof forceVal === 'boolean' ? forceVal : !currentLabState.isFullscreen;
      setState({ isFullscreen: nextVal });
    }

    function toggleLegend(forceVal) {
      if (!currentLabState) return;
      const nextVal = typeof forceVal === 'boolean' ? forceVal : !currentLabState.isLegendOpen;
      setState({ isLegendOpen: nextVal });
    }

    function toggleProgressModal(forceVal) {
      if (!currentLabState) return;
      const nextVal = typeof forceVal === 'boolean' ? forceVal : !currentLabState.isProgressModalOpen;
      setState({ isProgressModalOpen: nextVal });
    }

    function setMission(missionIndex) {
      if (!currentLabState) return;
      setState({
        currentMission: missionIndex,
        selectedToolId: null,
        hintTier: 0,
        feedback: null
      });
    }

    function completeMission(missionId, advanceNext) {
      if (!currentLabState) return;
      const completed = currentLabState.completedMissions.slice();
      if (completed.indexOf(missionId) === -1) {
        completed.push(missionId);
      }
      const nextMission = advanceNext ? (missionId + 1) : currentLabState.currentMission;

      setState({
        completedMissions: completed,
        currentMission: nextMission,
        selectedToolId: null,
        hintTier: 0,
        feedback: { message: `Mission ${missionId} completed successfully! ✓`, type: 'success' }
      });
    }

    function resetCurrentMission(config) {
      if (!currentLabState || !config) return;
      const curMission = currentLabState.currentMission;
      const missionDef = (config.missions || []).find(m => m.id === curMission);
      if (!missionDef) return;

      const placed = Object.assign({}, currentLabState.placedComponents);
      const identified = Object.assign({}, currentLabState.identifiedElements);

      (missionDef.requiredTools || []).forEach(toolId => {
        placed[toolId] = false;
      });
      if (missionDef.identifiesElement) {
        identified[missionDef.identifiesElement] = false;
      }

      const completed = currentLabState.completedMissions.filter(m => m !== curMission);

      setState({
        placedComponents: placed,
        identifiedElements: identified,
        completedMissions: completed,
        selectedToolId: null,
        hintTier: 0,
        feedback: { message: `Mission ${curMission} reset.`, type: 'neutral' }
      });
    }

    function completeLab(config) {
      if (!currentLabState) return;
      const totalMissions = (config && config.missions) ? config.missions.length : 5;
      const allMissions = [];
      for (let i = 1; i <= totalMissions; i++) allMissions.push(i);

      const isReplay = !!currentLabState.isReplaySandbox;

      // Only persist to production state if NOT in replay sandbox!
      if (!isReplay && typeof window !== 'undefined' && window.BioBridgeState) {
        if (currentLabState.topicId === 'gene-expression') {
          if (typeof window.BioBridgeState.completeStage === 'function') {
            window.BioBridgeState.completeStage('visualLab', 'gene-expression');
          }
          if (typeof window.BioBridgeTopicStateAdapter !== 'undefined' && window.BioBridgeTopicStateAdapter.saveTopicState) {
            const geState = window.BioBridgeState.getTopicState('gene-expression') || {};
            geState.visualLabCompleted = true;
            geState.visualLabVerified = true;
            window.BioBridgeTopicStateAdapter.saveTopicState('gene-expression', geState);
          }
        } else {
          if (typeof window.BioBridgeState.completeVisualLab === 'function') {
            window.BioBridgeState.completeVisualLab();
          } else if (typeof window.BioBridgeState.completeStage === 'function') {
            window.BioBridgeState.completeStage('visualLab');
          }
        }
      }

      setState({
        mode: 'completed',
        completedMissions: allMissions,
        currentMission: totalMissions,
        selectedToolId: null,
        hintTier: 0,
        feedback: { message: 'Visual Lab simulation completed with 100% scientific precision! ✓', type: 'success' }
      });
    }

    function enterReplay(config) {
      if (!currentLabState) return;
      // Start session-only replay sandbox: zero mutation to production state
      setState({
        mode: 'reviewReplay',
        isReplaySandbox: true,
        currentMission: 1,
        completedMissions: [],
        placedComponents: {},
        identifiedElements: {},
        selectedToolId: null,
        hintTier: 0,
        feedback: { message: 'Replay Sandbox active. Practice building the model freely without affecting your permanent progress.', type: 'neutral' }
      });
    }

    function exitReplay(config) {
      if (!currentLabState) return;
      // Re-initialize from persistent state to restore review overview
      init(currentLabState.topicId, config);
      setState({
        mode: 'reviewOverview',
        isReplaySandbox: false,
        feedback: null
      });
    }

    return {
      init: init,
      getState: getState,
      setState: setState,
      subscribe: subscribe,
      selectTool: selectTool,
      cycleHint: cycleHint,
      resetHint: resetHint,
      setZoom: setZoom,
      toggleFullscreen: toggleFullscreen,
      toggleLegend: toggleLegend,
      toggleProgressModal: toggleProgressModal,
      setMission: setMission,
      completeMission: completeMission,
      resetCurrentMission: resetCurrentMission,
      completeLab: completeLab,
      enterReplay: enterReplay,
      exitReplay: exitReplay,
      migrateLegacyState: migrateLegacyState
    };
  }

  if (typeof window !== 'undefined') {
    window.BioBridgeVisualLabState = createVisualLabStateManager();
  }
})();
