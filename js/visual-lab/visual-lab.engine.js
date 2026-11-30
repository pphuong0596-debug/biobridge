/**
 * BIOBRIDGE VISUAL LAB V2 — GENERIC ENGINE COORDINATOR
 * Orchestrates Config, Scene Renderer, State Machine, Interactions & UI Shell.
 */
(function() {
  'use strict';

  function createVisualLabEngine() {
    let activeContainer = null;
    let activeTopicId = null;
    let activeConfig = null;
    let activeSceneRenderer = null;
    let stateUnsubscribe = null;

    function mount(container, topicId, config, sceneRenderer) {
      activeContainer = container;
      activeTopicId = topicId;
      activeConfig = config;
      activeSceneRenderer = sceneRenderer;

      const stateMgr = window.BioBridgeVisualLabState;
      if (!stateMgr) {
        console.error('VisualLabState manager not loaded.');
        return;
      }

      // Initialize state for topic
      stateMgr.init(topicId, config);

      if (stateUnsubscribe) stateUnsubscribe();
      stateUnsubscribe = stateMgr.subscribe(function() {
        render();
      });

      render();
    }

    function render() {
      if (!activeContainer || !activeConfig || !activeSceneRenderer) return;

      const stateMgr = window.BioBridgeVisualLabState;
      const uiShell = window.BioBridgeVisualLabUI;
      const interactions = window.BioBridgeVisualLabInteractions;

      if (!stateMgr || !uiShell || !interactions) return;

      const state = stateMgr.getState();
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : 'bridge';

      const scrollX = (typeof window !== 'undefined') ? window.scrollX : 0;
      const scrollY = (typeof window !== 'undefined') ? window.scrollY : 0;

      // 1. Render Scene HTML from topic's Scene Renderer
      const sceneHtml = activeSceneRenderer.render(state, activeConfig, currentMode);

      // 2. Render complete Visual Lab V2 layout via UI Shell
      activeContainer.innerHTML = uiShell.render(state, activeConfig, sceneHtml, currentMode);

      // Preserve viewport scroll position (docs/27E70 Section 6)
      if (typeof window !== 'undefined') {
        window.scrollTo(scrollX, scrollY);
        if (typeof requestAnimationFrame === 'function') {
          requestAnimationFrame(function() {
            window.scrollTo(scrollX, scrollY);
          });
        }
      }

      // 3. Attach interactive handlers (drag, click-to-place, navigation)
      interactions.attachEvents(activeContainer, stateMgr, activeConfig, function() {
        render();
      });
    }

    function destroy() {
      if (stateUnsubscribe) {
        stateUnsubscribe();
        stateUnsubscribe = null;
      }
      activeContainer = null;
      activeTopicId = null;
      activeConfig = null;
      activeSceneRenderer = null;
    }

    return {
      mount: mount,
      render: render,
      destroy: destroy
    };
  }

  if (typeof window !== 'undefined') {
    window.BioBridgeVisualLabEngine = createVisualLabEngine();
  }
})();
