/**
 * BIOBRIDGE VISUAL LAB V2 — INTERACTION ENGINE
 * Handles drag & drop, click-to-place, snap validation, target glows, keyboard a11y.
 */
(function() {
  'use strict';

  function createVisualLabInteractionEngine() {
    let activeConfig = null;
    let autoScrollRaf = null;
    let lastDragY = null;

    function init(config) {
      activeConfig = config;
    }

    function checkDragAutoScroll() {
      if (lastDragY === null) {
        if (autoScrollRaf) {
          cancelAnimationFrame(autoScrollRaf);
          autoScrollRaf = null;
        }
        return;
      }
      const edgeThreshold = 80;
      const maxScrollSpeed = 10;
      const vh = window.innerHeight;

      if (lastDragY < edgeThreshold) {
        const ratio = (edgeThreshold - lastDragY) / edgeThreshold;
        const scrollDelta = Math.max(2, Math.round(maxScrollSpeed * ratio));
        window.scrollBy({ top: -scrollDelta, behavior: 'auto' });
      } else if (vh - lastDragY < edgeThreshold) {
        const ratio = (edgeThreshold - (vh - lastDragY)) / edgeThreshold;
        const scrollDelta = Math.max(2, Math.round(maxScrollSpeed * ratio));
        window.scrollBy({ top: scrollDelta, behavior: 'auto' });
      }

      autoScrollRaf = requestAnimationFrame(checkDragAutoScroll);
    }

    function onGlobalDragOver(e) {
      if (!e.clientY) return;
      lastDragY = e.clientY;
      if (!autoScrollRaf) {
        autoScrollRaf = requestAnimationFrame(checkDragAutoScroll);
      }
    }

    function onGlobalDragEnd() {
      lastDragY = null;
      if (autoScrollRaf) {
        cancelAnimationFrame(autoScrollRaf);
        autoScrollRaf = null;
      }
    }

    /**
     * Validates whether a tool placement in a target zone is biologically correct.
     */
    function validatePlacement(toolId, targetZoneId, currentMissionDef) {
      if (!currentMissionDef) return { valid: false, message: 'Select an active mission.' };

      // 1. Check if tool belongs to the current mission
      if (currentMissionDef.requiredTools && currentMissionDef.requiredTools.indexOf(toolId) === -1) {
        return {
          valid: false,
          message: `This component is not needed for Mission ${currentMissionDef.id}: ${currentMissionDef.name}. Check the mission goal.`
        };
      }

      // 2. Check target zone match
      const targetMap = currentMissionDef.targetMapping || {};
      const expectedZone = targetMap[toolId];
      if (expectedZone && expectedZone !== targetZoneId) {
        const wrongMsg = (currentMissionDef.errors && currentMissionDef.errors[toolId]) ||
          'Not the correct location on the diagram. Observe the polarity and enzyme function.';
        return { valid: false, message: wrongMsg };
      }

      return {
        valid: true,
        message: (currentMissionDef.successMessages && currentMissionDef.successMessages[toolId]) ||
          'Correct placement! ✓ Component snapped to target.'
      };
    }

    /**
     * Binds events to the rendered Visual Lab DOM elements.
     */
    function attachEvents(rootContainer, stateManager, config, onRenderRequest) {
      if (!rootContainer || !stateManager || !config) return;
      activeConfig = config;

      // Global drag scroll helpers
      window.removeEventListener('dragover', onGlobalDragOver);
      window.removeEventListener('dragend', onGlobalDragEnd);
      window.removeEventListener('drop', onGlobalDragEnd);
      window.addEventListener('dragover', onGlobalDragOver);
      window.addEventListener('dragend', onGlobalDragEnd);
      window.addEventListener('drop', onGlobalDragEnd);

      const state = stateManager.getState();
      const curMissionDef = (config.missions || []).find(m => m.id === state.currentMission);

      // 1. TOOL TRAY CARDS (Drag & Click-to-place)
      const toolCards = rootContainer.querySelectorAll('.v2-tool-card.can-interact');
      toolCards.forEach(card => {
        const toolId = card.getAttribute('data-tool-id');

        // Drag start
        card.addEventListener('dragstart', function(e) {
          e.dataTransfer.setData('text/plain', toolId);
          e.dataTransfer.effectAllowed = 'copyMove';
          card.classList.add('is-dragging');
        });

        // Drag end
        card.addEventListener('dragend', function() {
          card.classList.remove('is-dragging');
          onGlobalDragEnd();
        });

        // Click to select
        card.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.selectTool(toolId);
          if (onRenderRequest) onRenderRequest();
        });

        // Keyboard select (Enter / Space)
        card.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
          }
        });
      });

      // 2. TARGET DROP ZONES
      const dropZones = rootContainer.querySelectorAll('.v2-drop-zone');
      dropZones.forEach(zone => {
        const zoneId = zone.getAttribute('data-zone-id');

        // Drag over / leave
        zone.addEventListener('dragover', function(e) {
          e.preventDefault();
          e.dataTransfer.dropEffect = 'copy';
          zone.classList.add('is-drag-hover');
        });

        zone.addEventListener('dragleave', function() {
          zone.classList.remove('is-drag-hover');
        });

        // Drop
        zone.addEventListener('drop', function(e) {
          e.preventDefault();
          zone.classList.remove('is-drag-hover');
          onGlobalDragEnd();

          const toolId = e.dataTransfer.getData('text/plain');
          if (toolId && zoneId) {
            handleAttempt(toolId, zoneId);
          }
        });

        // Click to place if tool is currently selected
        zone.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          const curState = stateManager.getState();
          if (curState.selectedToolId) {
            handleAttempt(curState.selectedToolId, zoneId);
          } else {
            stateManager.setState({
              feedback: {
                message: 'Select a tool from the tray on the right first, then click here to place it.',
                type: 'hint'
              }
            });
            if (onRenderRequest) onRenderRequest();
          }
        });

        // Keyboard support
        zone.addEventListener('keydown', function(e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            this.click();
          }
        });
      });

      // Helper function to handle placement attempt
      function handleAttempt(toolId, zoneId) {
        const curState = stateManager.getState();
        const missionDef = (config.missions || []).find(m => m.id === curState.currentMission);
        const result = validatePlacement(toolId, zoneId, missionDef);

        if (result.valid) {
          const placed = Object.assign({}, curState.placedComponents);
          placed[toolId] = true;

          // Check if current mission is now fully complete
          const required = missionDef.requiredTools || [];
          const allPlaced = required.every(t => placed[t] === true);

          const updates = {
            placedComponents: placed,
            selectedToolId: null,
            feedback: { message: (allPlaced && missionDef.successMessage) ? missionDef.successMessage : result.message, type: 'success' }
          };

          if (allPlaced) {
            const completed = curState.completedMissions.slice();
            if (completed.indexOf(curState.currentMission) === -1) {
              completed.push(curState.currentMission);
            }
            updates.completedMissions = completed;

            // Check if all missions in topic are complete
            const totalMissions = (config.missions || []).length;
            if (completed.length >= totalMissions) {
              stateManager.completeLab(config);
              if (onRenderRequest) onRenderRequest();
              return;
            }
          }

          stateManager.setState(updates);
          if (onRenderRequest) onRenderRequest();
        } else {
          stateManager.setState({
            feedback: { message: result.message, type: 'error' }
          });
          if (onRenderRequest) onRenderRequest();
        }
      }

      // 3. STEPPER DOT NAVIGATION
      const stepDots = rootContainer.querySelectorAll('.v2-step-dot');
      stepDots.forEach(dot => {
        dot.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          const mId = parseInt(dot.getAttribute('data-mission-id'), 10);
          const curState = stateManager.getState();
          const isDone = curState.completedMissions.indexOf(mId) !== -1;
          const isUnlocked = isDone || mId === curState.currentMission || curState.mode === 'completed' || curState.mode === 'reviewOverview' || curState.mode === 'reviewReplay';
          if (mId && isUnlocked) {
            stateManager.setMission(mId);
            if (onRenderRequest) onRenderRequest();
          } else {
            stateManager.setState({
              feedback: {
                message: 'Complete the current mission before advancing.',
                type: 'error'
              }
            });
            if (onRenderRequest) onRenderRequest();
          }
        });
      });

      // 4. BOTTOM INTERACTION BAR BUTTONS
      const btnPrev = rootContainer.querySelector('#btn-v2-prev-mission');
      if (btnPrev) {
        btnPrev.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          const curState = stateManager.getState();
          if (curState.currentMission > 1) {
            stateManager.setMission(curState.currentMission - 1);
            if (onRenderRequest) onRenderRequest();
          }
        });
      }

      const btnNext = rootContainer.querySelector('#btn-v2-next-mission');
      if (btnNext) {
        btnNext.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          const curState = stateManager.getState();
          const total = (config.missions || []).length;
          const isCurDone = curState.completedMissions.indexOf(curState.currentMission) !== -1 || curState.mode === 'completed' || curState.mode === 'reviewOverview';
          if (isCurDone && curState.currentMission < total) {
            stateManager.setMission(curState.currentMission + 1);
            if (onRenderRequest) onRenderRequest();
          }
        });
      }

      const btnResetMission = rootContainer.querySelector('#btn-v2-reset-mission');
      if (btnResetMission) {
        btnResetMission.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.resetCurrentMission(config);
          if (onRenderRequest) onRenderRequest();
        });
      }

      // 5. TOP BAR ACTIONS: HINT, PROGRESS, FULLSCREEN
      const btnHint = rootContainer.querySelector('#btn-v2-hint');
      if (btnHint) {
        btnHint.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.cycleHint();
          if (onRenderRequest) onRenderRequest();
        });
      }

      const btnCloseHint = rootContainer.querySelector('#btn-v2-close-hint');
      if (btnCloseHint) {
        btnCloseHint.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.resetHint();
          if (onRenderRequest) onRenderRequest();
        });
      }

      const btnProgress = rootContainer.querySelector('#btn-v2-progress');
      if (btnProgress) {
        btnProgress.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.toggleProgressModal(true);
          if (onRenderRequest) onRenderRequest();
        });
      }

      const btnCloseProgress = rootContainer.querySelector('#btn-v2-close-progress');
      if (btnCloseProgress) {
        btnCloseProgress.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.toggleProgressModal(false);
          if (onRenderRequest) onRenderRequest();
        });
      }

      const modalOverlay = rootContainer.querySelector('#v2-progress-modal-overlay');
      if (modalOverlay) {
        modalOverlay.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          if (e.target === modalOverlay) {
            stateManager.toggleProgressModal(false);
            if (onRenderRequest) onRenderRequest();
          }
        });
      }

      const btnFullscreen = rootContainer.querySelector('#btn-v2-fullscreen');
      if (btnFullscreen) {
        btnFullscreen.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.toggleFullscreen();
          if (onRenderRequest) onRenderRequest();
        });
      }

      const btnLegend = rootContainer.querySelector('#btn-v2-legend-toggle');
      if (btnLegend) {
        btnLegend.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.toggleLegend();
          if (onRenderRequest) onRenderRequest();
        });
      }

      // 6. ZOOM CONTROLS
      const btnZoomIn = rootContainer.querySelector('#btn-v2-zoom-in');
      const btnZoomOut = rootContainer.querySelector('#btn-v2-zoom-out');
      const btnZoomReset = rootContainer.querySelector('#btn-v2-zoom-reset');

      if (btnZoomIn) {
        btnZoomIn.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          const curState = stateManager.getState();
          let nextZ = 100;
          if (curState.zoomLevel === 100) nextZ = 115;
          else if (curState.zoomLevel === 115) nextZ = 130;
          else nextZ = 130;
          stateManager.setZoom(nextZ);
          if (onRenderRequest) onRenderRequest();
        });
      }

      if (btnZoomOut) {
        btnZoomOut.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          const curState = stateManager.getState();
          let nextZ = 100;
          if (curState.zoomLevel === 130) nextZ = 115;
          else if (curState.zoomLevel === 115) nextZ = 100;
          else nextZ = 100;
          stateManager.setZoom(nextZ);
          if (onRenderRequest) onRenderRequest();
        });
      }

      if (btnZoomReset) {
        btnZoomReset.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.setZoom(100);
          if (onRenderRequest) onRenderRequest();
        });
      }

      // 7. COMPLETION / REPLAY BUTTONS
      const btnReplay = rootContainer.querySelector('#btn-v2-replay');
      if (btnReplay) {
        btnReplay.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.enterReplay(config);
          if (onRenderRequest) onRenderRequest();
        });
      }

      const btnExitReplay = rootContainer.querySelector('#btn-v2-exit-replay');
      if (btnExitReplay) {
        btnExitReplay.addEventListener('click', function(e) {
          if (e && e.preventDefault) e.preventDefault();
          stateManager.exitReplay(config);
          if (onRenderRequest) onRenderRequest();
        });
      }

      // 8. ESCAPE KEY HANDLER
      function handleEscapeKey(e) {
        if (e.key === 'Escape') {
          const curState = stateManager.getState();
          if (curState.isProgressModalOpen) {
            stateManager.toggleProgressModal(false);
            if (onRenderRequest) onRenderRequest();
          } else if (curState.isFullscreen) {
            stateManager.toggleFullscreen(false);
            if (onRenderRequest) onRenderRequest();
          } else if (curState.selectedToolId) {
            stateManager.selectTool(null);
            if (onRenderRequest) onRenderRequest();
          }
        }
      }

      document.removeEventListener('keydown', handleEscapeKey);
      document.addEventListener('keydown', handleEscapeKey);
    }

    return {
      init: init,
      validatePlacement: validatePlacement,
      attachEvents: attachEvents
    };
  }

  if (typeof window !== 'undefined') {
    window.BioBridgeVisualLabInteractions = createVisualLabInteractionEngine();
  }
})();
