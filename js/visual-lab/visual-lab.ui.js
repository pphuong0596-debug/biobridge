/**
 * BIOBRIDGE VISUAL LAB V2 — UI SHELL
 * Renders the 4 core regions:
 * 1. Compact Lab Header (stepper dots, hint, progress, fullscreen)
 * 2. Scientific Scene container
 * 3. Context Tool Tray (active mission tools only)
 * 4. Bottom Interaction Bar (prev, reset, next, feedback)
 * + Completion summary panel & Replay sandbox controls.
 */
(function() {
  'use strict';

  function createVisualLabUIShell() {
    function render(state, config, sceneHtml, currentMode) {
      if (!state || !config) return '<div class="v2-lab-error">Missing Visual Lab configuration.</div>';

      const isBridge = currentMode === 'bridge';
      const isScaffold = currentMode === 'scaffold';
      const isImmersion = currentMode === 'immersion';

      const missions = config.missions || [];
      const totalMissions = missions.length || 5;
      const curMission = missions.find(m => m.id === state.currentMission) || missions[0] || {};
      const completedCount = (state.completedMissions || []).length;

      const isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview';
      const isReplay = state.mode === 'reviewReplay';
      const practiceRoute = config.practiceRoute || (state.topicId === 'gene-expression' ? '#/gene-expression/practice' : '#/dna-replication/practice');
      const journeyRoute = `#/${state.topicId}/journey?review=1`;
      const progressRoute = '#/my-progress';

      // Tools for current mission only
      const requiredToolIds = curMission.requiredTools || [];
      const allTools = config.tools || [];
      const currentTools = allTools.filter(t => requiredToolIds.indexOf(t.id) !== -1);

      // Hint text according to current hint tier
      let hintContentHtml = '';
      if (state.hintTier > 0) {
        let hintText = curMission.hintText || 'Observe the orientation and match the appropriate enzyme.';
        let tierLabel = 'HINT 1 · CLUE';
        if (state.hintTier === 2) {
          tierLabel = 'HINT 2 · TARGET HIGHLIGHTED';
          hintText = curMission.hintHighlight || 'The target zone is pulsing with green guide lights.';
        } else if (state.hintTier === 3) {
          tierLabel = 'HINT 3 · GHOST PLACEMENT';
          hintText = curMission.hintGhost || 'Follow the ghost outline in the workspace to place the component.';
        }

        hintContentHtml = `
          <div class="v2-hint-banner" id="v2-hint-banner">
            <div class="v2-hint-badge">${tierLabel}</div>
            <div class="v2-hint-text">
              ${hintText}
              ${isBridge && curMission.hintTextVi ? `<div class="v2-hint-text-vi">${curMission.hintTextVi}</div>` : ''}
            </div>
            <button type="button" class="btn-v2-close-hint" id="btn-v2-close-hint" aria-label="Close Hint">✕</button>
          </div>
        `;
      }

      return `
        <div class="v2-lab-container ${state.isFullscreen ? 'is-fullscreen' : ''} ${isCompleted ? 'is-completed' : ''}" id="v2-visual-lab-root">
          <!-- 1. COMPACT LAB HEADER -->
          <header class="v2-lab-header">
            <div class="v2-header-left">
              <div class="v2-stepper-dots">
                ${missions.map(m => {
                  const isDone = state.completedMissions.indexOf(m.id) !== -1;
                  const isActive = state.currentMission === m.id;
                  const isUnlocked = isDone || isActive || (m.id <= Math.max(1, ...(state.completedMissions || [0])) + 1);
                  let dotClass = 'v2-step-dot';
                  if (isActive) dotClass += ' is-active';
                  if (isDone) dotClass += ' is-done';
                  if (!isUnlocked) dotClass += ' is-locked';
                  return `
                    <div class="${dotClass}" data-mission-id="${m.id}" role="button" tabindex="${isUnlocked ? '0' : '-1'}" title="${isUnlocked ? `Mission ${m.id}: ${m.name}` : 'Complete prior missions first'}">
                      ${isDone ? '✓' : m.id}
                    </div>
                  `;
                }).join('')}
              </div>
              <div class="v2-header-titles">
                <div class="v2-mission-tag">MISSION ${curMission.id} OF ${totalMissions}</div>
                <h1 class="v2-mission-title">${curMission.name || 'Scientific Simulation'}</h1>
                ${isBridge && curMission.nameVi ? `<div class="v2-mission-sub-vi">${curMission.nameVi}</div>` : ''}
              </div>
            </div>

            <div class="v2-header-right">
              ${isReplay ? `
                <div class="v2-replay-pill">
                  <span>🎮 REPLAY SANDBOX</span>
                  <button type="button" class="btn-v2-exit-replay" id="btn-v2-exit-replay">Exit Replay</button>
                </div>
              ` : ''}
              <button type="button" class="btn-v2-header-action ${state.hintTier > 0 ? 'is-active' : ''}" id="btn-v2-hint" title="Cycle hint level (1: Clue, 2: Highlight, 3: Ghost)">
                💡 ${state.hintTier > 0 ? `Hint (Tier ${state.hintTier})` : 'Need Hint'}
              </button>
              <button type="button" class="btn-v2-header-action" id="btn-v2-progress" title="View Science Checklist & Invariant Rules">
                📋 Science Check
              </button>
              <button type="button" class="btn-v2-header-action btn-v2-fullscreen" id="btn-v2-fullscreen" title="Toggle Fullscreen Focus">
                ${state.isFullscreen ? '✕ Exit Fullscreen' : '⛶ Fullscreen'}
              </button>
            </div>
          </header>

          <!-- ON-DEMAND HINT BANNER -->
          ${hintContentHtml}

          <!-- 2. MAIN WORKSPACE GRID (Scene 78% / Tool Tray 22%) -->
          <div class="v2-lab-grid">
            <!-- LEFT / CENTER: SCIENTIFIC SCENE -->
            <main class="v2-scene-col">
              <div class="v2-scene-card">
                <!-- Mission Goal & Action Prompt -->
                <div class="v2-scene-goal-bar">
                  <div class="v2-goal-text">
                    <strong>GOAL:</strong> ${curMission.goal || 'Complete the scientific mechanism.'}
                    ${isBridge && curMission.goalVi ? `<span class="v2-goal-vi">(${curMission.goalVi})</span>` : ''}
                  </div>
                  <div class="v2-action-pill">
                    <strong>ACTION:</strong> ${curMission.action || 'Drag or click tool to place.'}
                  </div>
                </div>

                <!-- Scientific Canvas / SVG Wrapper -->
                <div class="v2-canvas-container ${state.zoomLevel === 115 ? 'zoom-115' : (state.zoomLevel === 130 ? 'zoom-130' : '')}">
                  ${sceneHtml}

                  <!-- Floating Controls: Zoom & Legend Button -->
                  <div class="v2-floating-controls">
                    <div class="v2-zoom-group">
                      <button type="button" class="v2-zoom-btn" id="btn-v2-zoom-out" title="Zoom Out">−</button>
                      <button type="button" class="v2-zoom-btn" id="btn-v2-zoom-reset" title="Reset Zoom">${state.zoomLevel}%</button>
                      <button type="button" class="v2-zoom-btn" id="btn-v2-zoom-in" title="Zoom In">+</button>
                    </div>
                    <button type="button" class="btn-v2-legend-toggle ${state.isLegendOpen ? 'is-open' : ''}" id="btn-v2-legend-toggle" title="Toggle Diagram Legend">
                      Legend ⓘ
                    </button>
                  </div>

                  <!-- Floating Legend Popover -->
                  <div class="v2-legend-popover ${state.isLegendOpen ? 'is-open' : 'is-hidden'}" id="v2-legend-popover">
                    <div class="v2-legend-title">DIAGRAM LEGEND</div>
                    <div class="v2-legend-grid">
                      ${(config.legendItems || []).map(leg => `
                        <div class="v2-legend-item">
                          <span class="v2-legend-swatch" style="background:${leg.color};"></span>
                          <span><strong>${leg.label}</strong> ${isBridge && leg.labelVi ? `<small>(${leg.labelVi})</small>` : ''}</span>
                        </div>
                      `).join('')}
                    </div>
                  </div>
                </div>

                <!-- 3. BOTTOM INTERACTION BAR -->
                <footer class="v2-interaction-bar">
                  <div class="v2-bar-nav-left">
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-v2-prev-mission" ${state.currentMission <= 1 ? 'disabled' : ''}>
                      ← Prev
                    </button>
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-v2-reset-mission" title="Reset current mission">
                      Reset
                    </button>
                  </div>

                  <!-- Dynamic Feedback Toast -->
                  <div class="v2-feedback-toast ${state.feedback ? state.feedback.type : 'neutral'}">
                    ${(state.feedback && state.feedback.message) || (isBridge ? 'Chọn linh kiện từ khay bên phải, sau đó kéo hoặc nhấp vào vùng làm việc.' : 'Select a component from the tray on the right, then drag or click to place it.')}
                  </div>

                  <div class="v2-bar-nav-right">
                    ${(() => {
                      const isCurDone = state.completedMissions.indexOf(state.currentMission) !== -1 || isCompleted;
                      const isNextDisabled = !isCurDone || state.currentMission >= totalMissions;
                      return `
                        <button type="button" class="btn btn-primary btn-sm" id="btn-v2-next-mission" ${isNextDisabled ? 'disabled title="Complete the current mission first."' : 'title="Proceed to next mission"'}>
                          Next →
                        </button>
                      `;
                    })()}
                  </div>
                </footer>
              </div>
            </main>

            <!-- RIGHT: CONTEXT TOOL TRAY (22%) -->
            <aside class="v2-tool-tray-col">
              <div class="v2-tool-tray-card">
                <div class="v2-tray-header">
                  <div class="v2-tray-title">MISSION ${state.currentMission} TOOLS</div>
                  <div class="v2-tray-subtitle">${isBridge ? 'Công cụ cho nhiệm vụ này' : 'Active mission tools only'}</div>
                </div>

                <div class="v2-tool-list">
                  ${currentTools.length > 0 ? currentTools.map(tool => {
                    const isPlaced = !!state.placedComponents[tool.id];
                    const isSelected = state.selectedToolId === tool.id;

                    let cardClass = 'v2-tool-card';
                    if (isPlaced) cardClass += ' is-placed';
                    else cardClass += ' can-interact';
                    if (isSelected) cardClass += ' is-selected';

                    return `
                      <div class="${cardClass}"
                           data-tool-id="${tool.id}"
                           ${!isPlaced ? 'draggable="true" tabindex="0" role="button"' : 'tabindex="-1"'}
                           aria-label="${tool.name}: ${tool.role}">
                        <div class="v2-tool-icon">${tool.icon || '🧬'}</div>
                        <div class="v2-tool-info">
                          <div class="v2-tool-name">${tool.name}</div>
                          ${isBridge && tool.nameVi ? `<div class="v2-tool-vi">${tool.nameVi}</div>` : ''}
                          <div class="v2-tool-role">${tool.role}</div>
                        </div>
                        <div class="v2-tool-status">
                          ${isPlaced ? '<span class="badge-placed">✓ Placed</span>' : (isSelected ? '<span class="badge-selected">SELECTED</span>' : '<span class="badge-ready">Ready</span>')}
                        </div>
                      </div>
                    `;
                  }).join('') : `
                    <div class="v2-tray-empty">
                      ${curMission.id === 2 && state.topicId === 'dna-replication'
                        ? (isBridge ? '🔍 Nhấp vào các mạch khuôn trên mô hình để xác định hướng 3′ → 5′ và 5′ → 3′.' : '🔍 Click template strands directly in the workspace to confirm 3′ → 5′ & 5′ → 3′ orientation.')
                        : (isBridge ? 'Không cần công cụ cho bước này. Quan sát cơ chế trên mô hình.' : 'No tools needed for this step. Observe the model.')}
                    </div>
                  `}
                </div>
              </div>
            </aside>
          </div>

          <!-- 4. COMPLETION EVIDENCE PANEL (When Complete or in Review Mode) -->
          ${isCompleted ? `
            <div class="v2-completion-overlay" id="v2-completion-overlay">
              <div class="v2-completion-card card">
                <div class="v2-completion-badge">SIMULATION COMPLETE ✓</div>
                <h2 class="v2-completion-heading">${config.completionHeading || 'Visual Lab Complete'}</h2>
                <p class="v2-completion-desc">
                  ${config.completionDesc || 'All scientific requirements verified with 100% molecular precision.'}
                  ${isBridge && config.completionDescVi ? `<br><span class="v2-completion-desc-vi">${config.completionDescVi}</span>` : ''}
                </p>

                <!-- Scientific Evidence Badges -->
                <div class="v2-evidence-row">
                  ${(config.evidenceRules || []).map(r => `
                    <span class="v2-evidence-pill">✓ ${r}</span>
                  `).join('')}
                </div>

                <!-- Refined Completion CTAs (Step 27E22 Hierarchy) -->
                <div class="v2-completion-actions">
                  <a href="${practiceRoute}" class="btn btn-primary btn-v2-cta-primary" id="btn-v2-continue-practice">
                    Continue to Practice & Games →
                  </a>
                  <button type="button" class="btn btn-secondary btn-v2-cta-secondary" id="btn-v2-replay">
                    Replay Lab ↺
                  </button>
                  <a href="${journeyRoute}" class="btn btn-ghost btn-v2-cta-tertiary" id="btn-v2-journey">
                    Back to Journey
                  </a>
                  <a href="${progressRoute}" class="btn btn-ghost btn-v2-cta-tertiary" id="btn-v2-my-progress">
                    View My Progress
                  </a>
                </div>
              </div>
            </div>
          ` : ''}

          <!-- 5. ON-DEMAND SCIENCE CHECKLIST MODAL -->
          <div class="v2-modal-overlay ${state.isProgressModalOpen ? 'is-open' : 'is-hidden'}" id="v2-progress-modal-overlay">
            <div class="v2-modal-card card">
              <div class="v2-modal-header">
                <div>
                  <h3 class="v2-modal-title">SCIENCE CHECKLIST & INVARIANT RULES</h3>
                  <div class="v2-modal-sub">${completedCount}/${totalMissions} Missions Completed · Invariant biological rules verified</div>
                </div>
                <button type="button" class="btn-v2-close-modal" id="btn-v2-close-progress" aria-label="Close modal">✕</button>
              </div>

              <!-- Missions list -->
              <div class="v2-modal-section">
                <h4 class="v2-modal-section-title">TOPIC MISSIONS</h4>
                <div class="v2-modal-items">
                  ${missions.map(m => {
                    const done = state.completedMissions.indexOf(m.id) !== -1;
                    return `
                      <div class="v2-chk-item ${done ? 'is-done' : ''}">
                        <span class="v2-chk-icon">${done ? '✓' : '○'}</span>
                        <div class="v2-chk-content">
                          <span class="v2-chk-name">Mission ${m.id}: ${m.name}</span>
                          ${isBridge && m.nameVi ? `<div class="v2-chk-sub">${m.nameVi}</div>` : ''}
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>

              <!-- Science Invariant Rules -->
              <div class="v2-modal-section" style="margin-top:16px;">
                <h4 class="v2-modal-section-title">INVARIANT BIOLOGICAL RULES</h4>
                <div class="v2-modal-items">
                  ${(config.scienceRules || []).map(r => `
                    <div class="v2-chk-item is-done">
                      <span class="v2-chk-icon">✓</span>
                      <div class="v2-chk-content">
                        <span class="v2-chk-name">${r.text}</span>
                        ${isBridge && r.textVi ? `<div class="v2-chk-sub">${r.textVi}</div>` : ''}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return {
      render: render
    };
  }

  if (typeof window !== 'undefined') {
    window.BioBridgeVisualLabUI = createVisualLabUIShell();
  }
})();
