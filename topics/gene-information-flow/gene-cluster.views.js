/**
 * BIOBRIDGE — STEP 27E24
 * GENE & GENETIC INFORMATION FLOW CLUSTER: VIEWS & STAGE RENDERERS
 * Renders 8-Stage Learning Journey for all 4 Sub-topics:
 * - Topic A: genetic-information-flow (10 terms, 25 min)
 * - Topic B: transcription (11 terms, 30 min)
 * - Topic C: translation (12 terms, 32 min)
 * - Topic D: gene-to-trait (8 terms, 24 min)
 * Plus Cluster Hub (#/gene-information-flow)
 */
(function() {
  'use strict';

  var CLUSTER_TOPICS = ['genetic-information-flow', 'transcription', 'translation', 'gene-to-trait'];

  function getPkg(topicId) {
    if (typeof window !== 'undefined' && window.BioBridgeTopicRegistry) {
      var pkg = window.BioBridgeTopicRegistry.get(topicId);
      if (pkg) return pkg;
    }
    if (typeof window !== 'undefined' && window.BioBridgeGeneClusterData) {
      if (topicId === 'genetic-information-flow') return window.BioBridgeGeneClusterData.TopicA;
      if (topicId === 'transcription') return window.BioBridgeGeneClusterData.TopicB;
      if (topicId === 'translation') return window.BioBridgeGeneClusterData.TopicC;
      if (topicId === 'gene-to-trait') return window.BioBridgeGeneClusterData.TopicD;
    }
    return null;
  }

  function getState(topicId) {
    if (typeof window !== 'undefined' && window.BioBridgeState) {
      if (typeof window.BioBridgeState.getTopicState === 'function') {
        return window.BioBridgeState.getTopicState(topicId);
      }
    }
    return {
      topicId: topicId,
      progress: 0,
      completedStages: [],
      currentStage: 'discover',
      discoveredTerms: []
    };
  }

  function getMode() {
    return (typeof window !== 'undefined' && window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : 'bridge';
  }

  // ==========================================================================
  // 1. TOPIC LANDING / HUB VIEW
  // ==========================================================================
  function renderTopicLanding(topicId) {
    var pkg = getPkg(topicId);
    if (!pkg) return '<div class="page-container"><p>Topic package not found.</p></div>';
    var state = getState(topicId);
    var mode = getMode();
    var isBridge = mode === 'bridge';
    var meta = pkg.metadata || {};
    var goals = pkg.goals || {};
    var termsCount = (pkg.biolexicon && pkg.biolexicon.totalCount) || meta.coreTermCount || 10;
    var minutes = meta.estimatedMinutes || 25;
    var progress = state.progress || 0;

    // Visual preview selector
    var previewHtml = '';
    var visuals = window.BioBridgeGeneClusterVisuals;
    if (visuals) {
      if (topicId === 'genetic-information-flow') previewHtml = visuals.renderCentralDogma3D(1, mode);
      else if (topicId === 'transcription') previewHtml = visuals.renderTranscription3D(1, mode);
      else if (topicId === 'translation') previewHtml = visuals.renderTranslation3D(1, mode);
      else if (topicId === 'gene-to-trait') previewHtml = visuals.renderGeneToTrait3D(1, mode);
    }

    return `
      <div class="page-container topic-landing-v2" style="max-width:1100px;margin:0 auto;padding:24px 20px;">
        <!-- Breadcrumb / Cluster Navigation -->
        <div style="margin-bottom:16px;">
          <a href="#/gene-information-flow" style="display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Bài 2: Cụm Dòng thông tin di truyền (Cluster Overview)
          </a>
        </div>

        <!-- Hero Header -->
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:18px;padding:28px;box-shadow:0 4px 16px rgba(15,23,42,0.05);margin-bottom:24px;">
          <div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:16px;margin-bottom:12px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <span style="display:inline-block;padding:4px 10px;background:#EEF2FF;color:#4F46E5;border-radius:6px;font-size:12px;font-weight:800;letter-spacing:0.5px;">
                GRADE 12 • SUB-TOPIC ${meta.subTopicIndex || 1}
              </span>
              <span style="font-size:12px;font-weight:700;color:#64748B;">⏱️ ${minutes} phút</span>
              <span style="font-size:12px;font-weight:700;color:#0284C7;">📚 ${termsCount} thuật ngữ</span>
            </div>
            <div>
              <span style="font-size:12px;font-weight:700;color:#16A34A;background:#ECFDF5;padding:4px 12px;border-radius:20px;">
                Tiến độ: ${progress}%
              </span>
            </div>
          </div>

          <h1 style="font-size:26px;font-weight:900;color:#0F172A;margin:0 0 6px 0;">${meta.title}</h1>
          <p style="font-size:16px;font-weight:700;color:#475569;margin:0 0 16px 0;">${meta.titleVi}</p>

          <!-- Goals Grid -->
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:16px;background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:16px;margin-bottom:20px;">
            <div>
              <div style="font-size:12px;font-weight:800;color:#1E3A8A;margin-bottom:4px;">🎯 MỤC TIÊU SINH HỌC</div>
              <div style="font-size:13px;color:#334155;line-height:1.5;">${isBridge ? goals.biologyGoalVi : goals.biologyGoalEn}</div>
            </div>
            <div>
              <div style="font-size:12px;font-weight:800;color:#7C3AED;margin-bottom:4px;">🗣️ MỤC TIÊU THUẬT NGỮ ANH - VIỆT</div>
              <div style="font-size:13px;color:#334155;line-height:1.5;">${isBridge ? goals.languageGoalVi : goals.languageGoalEn}</div>
            </div>
          </div>

          <!-- CTA Buttons -->
          <div style="display:flex;gap:12px;flex-wrap:wrap;">
            <a href="${pkg.routes ? pkg.routes.journey : '#/' + topicId + '/journey'}" style="display:inline-block;padding:12px 28px;background:#0284C7;color:#FFFFFF;border-radius:9px;font-size:14px;font-weight:800;text-decoration:none;box-shadow:0 4px 12px rgba(2,132,199,0.3);">
              BẮT ĐẦU HÀNH TRÌNH 8 BƯỚC →
            </a>
            <a href="${pkg.routes ? pkg.routes.biolexicon : '#/' + topicId + '/biolexicon'}" style="display:inline-block;padding:12px 20px;background:#F1F5F9;color:#334155;border-radius:9px;font-size:14px;font-weight:700;text-decoration:none;">
              Xem Từ vựng (${termsCount} từ)
            </a>
          </div>
        </div>

        <!-- 3D Scientific Preview -->
        <div style="margin-bottom:32px;">
          <h2 style="font-size:16px;font-weight:800;color:#334155;margin:0 0 12px 0;">MÔ HÌNH KHOA HỌC 3D MÔ PHỎNG</h2>
          ${previewHtml}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 2. LEARNING JOURNEY (8-STAGE ROADMAP)
  // ==========================================================================
  function renderTopicJourney(topicId) {
    var pkg = getPkg(topicId);
    if (!pkg) return '<div class="page-container"><p>Topic package not found.</p></div>';
    var state = getState(topicId);
    var stages = pkg.stages || [];
    var completed = state.completedStages || [];
    var meta = pkg.metadata || {};

    var stagesHtml = stages.map(function(st, idx) {
      var isDone = completed.indexOf(st.id) !== -1 || (state.progress >= st.progressOnComplete);
      var isCurrent = (state.currentStage === st.id) || (!isDone && idx === 0);

      var statusColor = isDone ? '#16A34A' : (isCurrent ? '#0284C7' : '#94A3B8');
      var statusBg = isDone ? '#ECFDF5' : (isCurrent ? '#F0F9FF' : '#F8FAFC');
      var statusBorder = isDone ? '#A7F3D0' : (isCurrent ? '#BAE6FD' : '#E2E8F0');
      var statusText = isDone ? '✓ ĐÃ HOÀN THÀNH' : (isCurrent ? '▶ ĐANG HỌC' : 'CHỜ MỞ KHÓA');

      return `
        <div style="background:${statusBg};border:1.5px solid ${statusBorder};border-radius:14px;padding:16px 20px;display:flex;align-items:center;justify-content:space-between;gap:16px;box-shadow:0 2px 8px rgba(15,23,42,0.04);">
          <div style="display:flex;align-items:center;gap:14px;">
            <div style="width:36px;height:36px;border-radius:50%;background:${statusColor};color:#FFFFFF;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:14px;">
              ${idx + 1}
            </div>
            <div>
              <div style="font-size:15px;font-weight:800;color:#0F172A;">${st.title} — ${st.titleVi}</div>
              <div style="font-size:12px;font-weight:600;color:#64748B;">⏱️ ${st.minutes} phút • Mốc tiến độ: ${st.progressOnComplete}%</div>
            </div>
          </div>
          <div style="display:flex;align-items:center;gap:10px;">
            <span style="font-size:11px;font-weight:800;color:${statusColor};background:#FFFFFF;padding:4px 10px;border-radius:12px;border:1px solid ${statusBorder};">
              ${statusText}
            </span>
            <a href="${st.route}" style="padding:8px 16px;background:${isCurrent ? '#0284C7' : '#FFFFFF'};color:${isCurrent ? '#FFFFFF' : '#334155'};border:1px solid ${isCurrent ? '#0284C7' : '#CBD5E1'};border-radius:8px;font-size:12px;font-weight:800;text-decoration:none;">
              ${isDone ? 'Ôn lại' : (isCurrent ? 'Học ngay' : 'Xem')}
            </a>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="page-container topic-journey-v2" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="margin-bottom:16px;">
          <a href="#/${topicId}" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Về trang tổng quan chủ đề
          </a>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:24px;box-shadow:0 4px 12px rgba(15,23,42,0.04);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
            <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0;">Lộ trình học 8 bước: ${meta.titleVi}</h1>
            <span style="font-size:14px;font-weight:800;color:#0284C7;">${state.progress || 0}% hoàn thành</span>
          </div>
          <div style="width:100%;height:8px;background:#E2E8F0;border-radius:4px;overflow:hidden;margin-top:10px;">
            <div style="width:${state.progress || 0}%;height:100%;background:#0284C7;transition:width 0.4s ease;"></div>
          </div>
        </div>

        <div style="display:flex;flex-direction:column;gap:12px;">
          ${stagesHtml}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 3. STAGE 1: DISCOVER VIEW
  // ==========================================================================
  function renderDiscover(topicId) {
    var pkg = getPkg(topicId);
    var mode = getMode();
    var meta = pkg ? pkg.metadata : {};
    var visuals = window.BioBridgeGeneClusterVisuals;
    var previewHtml = '';
    if (visuals) {
      if (topicId === 'genetic-information-flow') previewHtml = visuals.renderCentralDogma3D(1, mode);
      else if (topicId === 'transcription') previewHtml = visuals.renderTranscription3D(1, mode);
      else if (topicId === 'translation') previewHtml = visuals.renderTranslation3D(1, mode);
      else if (topicId === 'gene-to-trait') previewHtml = visuals.renderGeneToTrait3D(1, mode);
    }

    return `
      <div class="page-container stage-discover" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <a href="#/${topicId}/journey" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Lộ trình học tập
          </a>
          <span style="font-size:12px;font-weight:800;color:#4F46E5;background:#EEF2FF;padding:4px 10px;border-radius:6px;">
            STAGE 1 / 8: DISCOVER
          </span>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:20px;">
          <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 6px 0;">Khởi động & Khám phá: ${meta.titleVi}</h1>
          <p style="font-size:14px;color:#475569;margin:0 0 16px 0;">Quan sát mô hình phân tử 3D bên dưới và trả lời câu hỏi khởi động.</p>
          
          <div style="margin-bottom:20px;">
            ${previewHtml}
          </div>

          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:18px;">
            <div style="font-size:14px;font-weight:800;color:#1E293B;margin-bottom:12px;">
              ❓ Câu hỏi khởi động (Pre-check):
            </div>
            <p style="font-size:13.5px;color:#334155;margin:0 0 12px 0;">
              ${topicId === 'transcription' 
                ? 'RNA Polymerase sử dụng mạch DNA nào làm mạch khuôn và tổng hợp mRNA theo chiều nào?'
                : (topicId === 'translation'
                  ? 'Ribosome đọc các bộ ba codon trên mRNA theo chiều nào và nhận diện bằng thành phần nào?'
                  : (topicId === 'gene-to-trait'
                    ? 'Tại sao đột biến thay đổi 1 nucleotide trên DNA lại có thể làm thay đổi tính trạng của cơ thể?'
                    : 'Theo luận thuyết trung tâm (Central Dogma), thông tin di truyền được truyền đạt theo dòng nào?'))}
            </p>

            <div style="display:flex;flex-direction:column;gap:8px;">
              <button onclick="alert('Chính xác! Bạn đã nắm đúng bản chất sinh học.')" style="text-align:left;padding:10px 14px;background:#FFFFFF;border:1px solid #CBD5E1;border-radius:8px;font-size:13px;font-weight:600;color:#0F172A;cursor:pointer;">
                ${topicId === 'transcription'
                  ? 'A. Đọc mạch khuôn 3′➔5′ và tổng hợp mRNA theo chiều 5′➔3′ (Chính xác)'
                  : (topicId === 'translation'
                    ? 'A. Đọc theo chiều 5′➔3′ và khớp đối song anticodon của tRNA (Chính xác)'
                    : (topicId === 'gene-to-trait'
                      ? 'A. Vì làm biến đổi mRNA ➔ thay đổi amino acid ➔ biến đổi protein ➔ thay đổi tính trạng (Chính xác)'
                      : 'A. DNA ➔ RNA ➔ Protein ➔ Tính trạng (Chính xác)'))}
              </button>
            </div>
          </div>

          <div style="margin-top:20px;display:flex;justify-content:flex-end;">
            <a href="#/${topicId}/biolexicon" onclick="if(window.BioBridgeState)window.BioBridgeState.completeStage('discover','${topicId}');" style="padding:10px 24px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:13px;font-weight:800;text-decoration:none;">
              HOÀN THÀNH & SANG BIOLEXICON →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 4. STAGE 2: BIOLEXICON VIEW (FLEXIBLE TERM COUNT)
  // ==========================================================================
  function renderBiolexicon(topicId) {
    var pkg = getPkg(topicId);
    var meta = pkg ? pkg.metadata : {};
    var lexicon = (pkg && pkg.biolexicon) ? pkg.biolexicon : { terms: [], totalCount: 0 };
    var terms = lexicon.terms || [];

    var termsHtml = terms.map(function(t, idx) {
      return `
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:12px;padding:16px;box-shadow:0 2px 6px rgba(15,23,42,0.03);">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">
            <span style="font-size:11px;font-weight:800;color:#0284C7;background:#F0F9FF;padding:2px 8px;border-radius:4px;">
              TERM ${idx + 1}
            </span>
            <span style="font-size:12px;color:#64748B;font-family:monospace;">${t.phonetics || ''}</span>
          </div>
          <h3 style="font-size:16px;font-weight:900;color:#0F172A;margin:0 0 2px 0;">${t.term}</h3>
          <div style="font-size:13px;font-weight:700;color:#0284C7;margin-bottom:8px;">${t.termVi}</div>
          <p style="font-size:12.5px;color:#334155;line-height:1.45;margin:0 0 6px 0;"><strong>EN:</strong> ${t.definition}</p>
          <p style="font-size:12px;color:#64748B;line-height:1.45;margin:0;"><strong>VI:</strong> ${t.definitionVi}</p>
        </div>
      `;
    }).join('');

    return `
      <div class="page-container stage-biolexicon" style="max-width:1000px;margin:0 auto;padding:24px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <a href="#/${topicId}/journey" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Lộ trình học tập
          </a>
          <span style="font-size:12px;font-weight:800;color:#0284C7;background:#F0F9FF;padding:4px 10px;border-radius:6px;">
            STAGE 2 / 8: BIOLEXICON (${terms.length} THUẬT NGỮ)
          </span>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:20px;">
          <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 4px 0;">Từ điển Thuật ngữ: ${meta.titleVi}</h1>
          <p style="font-size:14px;color:#475569;margin:0 0 20px 0;">Bộ thuật ngữ sinh học chuyên sâu gồm đúng <strong>${terms.length} thuật ngữ</strong> thực tế của chủ đề.</p>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:14px;margin-bottom:24px;">
            ${termsHtml}
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <a href="${pkg.stages && pkg.stages[2] ? pkg.stages[2].route : '#/' + topicId + '/central-dogma'}" onclick="if(window.BioBridgeState)window.BioBridgeState.completeStage('biolexicon','${topicId}');" style="padding:10px 24px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:13px;font-weight:800;text-decoration:none;">
              HOÀN THÀNH TỪ VỰNG & SANG CƠ CHẾ →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 5. STAGES 3 & 4: CORE CONCEPTS VIEW
  // ==========================================================================
  function renderCoreConcept(topicId, conceptNum) {
    var pkg = getPkg(topicId);
    var mode = getMode();
    var meta = pkg ? pkg.metadata : {};
    var stageObj = pkg && pkg.stages ? pkg.stages[conceptNum === 1 ? 2 : 3] : { title: 'Core Concept', titleVi: 'Cơ chế cốt lõi' };
    var visuals = window.BioBridgeGeneClusterVisuals;
    var previewHtml = '';
    if (visuals) {
      if (topicId === 'genetic-information-flow') previewHtml = visuals.renderCentralDogma3D(conceptNum === 1 ? 1 : 2, mode);
      else if (topicId === 'transcription') previewHtml = visuals.renderTranscription3D(conceptNum === 1 ? 1 : 2, mode);
      else if (topicId === 'translation') previewHtml = visuals.renderTranslation3D(conceptNum === 1 ? 1 : 2, mode);
      else if (topicId === 'gene-to-trait') previewHtml = visuals.renderGeneToTrait3D(conceptNum === 1 ? 1 : 2, mode);
    }

    return `
      <div class="page-container stage-core-concept" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <a href="#/${topicId}/journey" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Lộ trình học tập
          </a>
          <span style="font-size:12px;font-weight:800;color:#0284C7;background:#F0F9FF;padding:4px 10px;border-radius:6px;">
            STAGE ${conceptNum === 1 ? '3' : '4'} / 8: ${stageObj.title.toUpperCase()}
          </span>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:20px;">
          <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 6px 0;">${stageObj.title} — ${stageObj.titleVi}</h1>
          <p style="font-size:14px;color:#475569;margin:0 0 20px 0;">Khám phá cơ chế phân tử chi tiết qua mô phỏng 3D khoa học.</p>

          <div style="margin-bottom:20px;">
            ${previewHtml}
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <a href="${conceptNum === 1 ? (pkg.stages[3] ? pkg.stages[3].route : '#/' + topicId + '/visual-lab') : '#/' + topicId + '/visual-lab'}"
               onclick="if(window.BioBridgeState)window.BioBridgeState.completeStage('${stageObj.id}','${topicId}');"
               style="padding:10px 24px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:13px;font-weight:800;text-decoration:none;">
              TIẾP TỤC BƯỚC TIẾP THEO →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 6. STAGE 5: VISUAL LAB VIEW (V2 ENGINE INTEGRATION)
  // ==========================================================================
  function renderVisualLab(topicId) {
    // Return container shell, mount engine on next microtask
    setTimeout(function() {
      var container = document.getElementById('visual-lab-mount-point');
      if (container && window.BioBridgeVisualLabEngine && window.BioBridgeGeneClusterLabs) {
        var lab = window.BioBridgeGeneClusterLabs.getLab(topicId);
        if (lab) {
          window.BioBridgeVisualLabEngine.mount(container, topicId, lab.config, lab.scene);
        }
      }
    }, 50);

    return `
      <div class="page-container stage-visual-lab" style="max-width:1200px;margin:0 auto;padding:16px 20px;">
        <div id="visual-lab-mount-point" class="visual-lab-container-v2" style="min-height:600px;">
          <div style="text-align:center;padding:80px 20px;color:#64748B;">
            Đang tải Visual Lab V2 cho ${topicId}...
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 7. STAGE 6: PRACTICE & GAMES VIEW
  // ==========================================================================
  function renderPractice(topicId) {
    var pkg = getPkg(topicId);
    var meta = pkg ? pkg.metadata : {};

    return `
      <div class="page-container stage-practice" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <a href="#/${topicId}/journey" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Lộ trình học tập
          </a>
          <span style="font-size:12px;font-weight:800;color:#16A34A;background:#ECFDF5;padding:4px 10px;border-radius:6px;">
            STAGE 6 / 8: PRACTICE & GAMES
          </span>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:20px;">
          <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 6px 0;">Luyện tập & Kiểm tra: ${meta.titleVi}</h1>
          <p style="font-size:14px;color:#475569;margin:0 0 20px 0;">Vận dụng kiến thức để giải quyết các tình huống sinh học thực tiễn.</p>

          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:18px;margin-bottom:20px;">
            <div style="font-size:14px;font-weight:800;color:#1E293B;margin-bottom:8px;">
              Tình huống vận dụng cao:
            </div>
            <p style="font-size:13px;color:#334155;line-height:1.5;">
              Một đoạn mạch khuôn DNA có trình tự 3′— TAC GAG GTA —5′. Hãy xác định trình tự codon trên mRNA tương ứng và chiều dịch mã của ribosome.
            </p>
            <div style="background:#FFFFFF;border:1px solid #CBD5E1;border-radius:8px;padding:12px;margin-top:10px;font-size:13px;font-weight:700;color:#0369A1;">
              Đáp án: mRNA là 5′— AUG CUC CAU —3′. Ribosome dịch mã theo chiều 5′➔3′.
            </div>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <a href="#/${topicId}/explain" onclick="if(window.BioBridgeState)window.BioBridgeState.completeStage('practiceGames','${topicId}');" style="padding:10px 24px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:13px;font-weight:800;text-decoration:none;">
              HOÀN THÀNH & SANG PHẦN EXPLAIN →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 8. STAGE 7: EXPLAIN VIEW
  // ==========================================================================
  function renderExplain(topicId) {
    var pkg = getPkg(topicId);
    var meta = pkg ? pkg.metadata : {};

    return `
      <div class="page-container stage-explain" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <a href="#/${topicId}/journey" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Lộ trình học tập
          </a>
          <span style="font-size:12px;font-weight:800;color:#7C3AED;background:#F5F3FF;padding:4px 10px;border-radius:6px;">
            STAGE 7 / 8: EXPLAIN (SCIENTIFIC WRITING)
          </span>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:20px;">
          <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 6px 0;">Giải thích Khoa học: ${meta.titleVi}</h1>
          <p style="font-size:14px;color:#475569;margin:0 0 20px 0;">Rèn luyện tư duy diễn đạt bản chất sinh học bằng tiếng Anh khoa học và tiếng Việt.</p>

          <div style="background:#F8FAFC;border:1px solid #E2E8F0;border-radius:12px;padding:18px;margin-bottom:20px;">
            <div style="font-size:13px;font-weight:800;color:#1E3A8A;margin-bottom:8px;">GỢI Ý THUẬT NGỮ CẦN SỬ DỤNG:</div>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              <span style="padding:4px 8px;background:#EEF2FF;color:#4F46E5;border-radius:6px;font-size:12px;font-weight:700;">template strand</span>
              <span style="padding:4px 8px;background:#EEF2FF;color:#4F46E5;border-radius:6px;font-size:12px;font-weight:700;">mRNA 5′➔3′</span>
              <span style="padding:4px 8px;background:#EEF2FF;color:#4F46E5;border-radius:6px;font-size:12px;font-weight:700;">codon & anticodon</span>
              <span style="padding:4px 8px;background:#EEF2FF;color:#4F46E5;border-radius:6px;font-size:12px;font-weight:700;">polypeptide folding</span>
            </div>
            <textarea style="width:100%;height:100px;margin-top:12px;padding:10px;border:1px solid #CBD5E1;border-radius:8px;font-size:13px;font-family:Inter,sans-serif;" placeholder="Nhập câu giải thích khoa học của bạn vào đây..."></textarea>
          </div>

          <div style="display:flex;justify-content:flex-end;">
            <a href="#/${topicId}/check-reflect" onclick="if(window.BioBridgeState)window.BioBridgeState.completeStage('explain','${topicId}');" style="padding:10px 24px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:13px;font-weight:800;text-decoration:none;">
              GỬI BÀI & SANG CHECK & REFLECT →
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 9. STAGE 8: CHECK & REFLECT VIEW
  // ==========================================================================
  function renderCheckReflect(topicId) {
    var pkg = getPkg(topicId);
    var meta = pkg ? pkg.metadata : {};

    return `
      <div class="page-container stage-check-reflect" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
          <a href="#/${topicId}/journey" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Lộ trình học tập
          </a>
          <span style="font-size:12px;font-weight:800;color:#16A34A;background:#ECFDF5;padding:4px 10px;border-radius:6px;">
            STAGE 8 / 8: CHECK & REFLECT (100%)
          </span>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:28px;text-align:center;">
          <div style="width:60px;height:60px;background:#ECFDF5;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:28px;margin:0 auto 16px auto;">
            🎉
          </div>
          <h1 style="font-size:24px;font-weight:900;color:#0F172A;margin:0 0 8px 0;">Chúc mừng bạn đã hoàn thành ${meta.titleVi}!</h1>
          <p style="font-size:15px;color:#475569;max-width:600px;margin:0 auto 24px auto;">
            Bạn đã làm chủ toàn bộ cơ chế, từ vựng và mô phỏng của chủ đề này.
          </p>

          <div style="display:flex;justify-content:center;gap:12px;">
            <a href="#/my-progress/${topicId}" onclick="if(window.BioBridgeState)window.BioBridgeState.completeStage('checkReflect','${topicId}');" style="padding:12px 28px;background:#0284C7;color:#FFFFFF;border-radius:8px;font-size:14px;font-weight:800;text-decoration:none;">
              XEM BÁO CÁO TIẾN ĐỘ TOPIC →
            </a>
            <a href="#/gene-information-flow" style="padding:12px 20px;background:#F1F5F9;color:#334155;border-radius:8px;font-size:14px;font-weight:700;text-decoration:none;">
              Về Cụm chủ đề Bài 2
            </a>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 10. MY PROGRESS VIEW (TOPIC SPECIFIC, ZERO LEAKAGE)
  // ==========================================================================
  function renderTopicProgress(topicId) {
    var pkg = getPkg(topicId);
    var state = getState(topicId);
    var meta = pkg ? pkg.metadata : {};
    var stages = pkg ? pkg.stages : [];
    var completed = state.completedStages || [];

    return `
      <div class="page-container topic-progress-v2" style="max-width:960px;margin:0 auto;padding:24px 20px;">
        <div style="margin-bottom:16px;">
          <a href="#/${topicId}/journey?review=1" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Về Lộ trình ôn tập (Review Mode)
          </a>
        </div>

        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;margin-bottom:24px;">
          <h1 style="font-size:22px;font-weight:900;color:#0F172A;margin:0 0 6px 0;">Báo cáo Tiến độ: ${meta.titleVi}</h1>
          <p style="font-size:13.5px;color:#64748B;margin:0 0 16px 0;">Dữ liệu tiến độ độc lập cho riêng chủ đề <code>${topicId}</code>.</p>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:14px;margin-bottom:20px;">
            <div style="background:#F8FAFC;padding:14px;border-radius:10px;border:1px solid #E2E8F0;">
              <div style="font-size:11px;font-weight:800;color:#64748B;">TIẾN ĐỘ TỔNG QUAN</div>
              <div style="font-size:24px;font-weight:900;color:#0284C7;">${state.progress || 0}%</div>
            </div>
            <div style="background:#F8FAFC;padding:14px;border-radius:10px;border:1px solid #E2E8F0;">
              <div style="font-size:11px;font-weight:800;color:#64748B;">GIAI ĐOẠN ĐÃ ĐẠT</div>
              <div style="font-size:24px;font-weight:900;color:#16A34A;">${completed.length} / ${stages.length}</div>
            </div>
            <div style="background:#F8FAFC;padding:14px;border-radius:10px;border:1px solid #E2E8F0;">
              <div style="font-size:11px;font-weight:800;color:#64748B;">SỐ THUẬT NGỮ</div>
              <div style="font-size:24px;font-weight:900;color:#7C3AED;">${meta.coreTermCount || 10}</div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 11. CLUSTER HUB VIEW (BÀI 2 SGK SINH 12: GENE & DÒNG THÔNG TIN DI TRUYỀN)
  // ==========================================================================
  function renderClusterHub() {
    var topics = [
      { id: 'genetic-information-flow', num: 1, title: 'Gene và Dòng thông tin di truyền', titleEn: 'Genetic Information Flow', minutes: 25, terms: 10, desc: 'Luận thuyết trung tâm (Central Dogma): DNA ➔ RNA ➔ Protein ➔ Tính trạng.', color: '#0284C7', bg: '#F0F9FF' },
      { id: 'transcription', num: 2, title: 'Phiên mã — Từ DNA đến RNA', titleEn: 'Transcription', minutes: 30, terms: 11, desc: 'RNA Polymerase đọc mạch khuôn 3′➔5′, tổng hợp mRNA 5′➔3′ có Uracil.', color: '#0891B2', bg: '#ECFEFF' },
      { id: 'translation', num: 3, title: 'Dịch mã — Từ mRNA đến Polypeptide', titleEn: 'Translation', minutes: 32, terms: 12, desc: 'Ribosome đọc codon 5′➔3′, khớp tRNA mang amino acid, tạo chuỗi polypeptide.', color: '#7C3AED', bg: '#FAF5FF' },
      { id: 'gene-to-trait', num: 4, title: 'Từ Gene đến Protein và Tính trạng', titleEn: 'From Gene to Trait', minutes: 24, terms: 8, desc: 'Đối chiếu HbA và HbS: Thay đổi codon ➔ thay đổi amino acid ➔ biến đổi hồng cầu.', color: '#059669', bg: '#ECFDF5' }
    ];

    var cardsHtml = topics.map(function(t) {
      var state = getState(t.id);
      var progress = state.progress || 0;

      return `
        <div style="background:#FFFFFF;border:1px solid #E2E8F0;border-radius:16px;padding:24px;box-shadow:0 4px 14px rgba(15,23,42,0.04);display:flex;flex-direction:column;justify-content:space-between;">
          <div>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;">
              <span style="font-size:11px;font-weight:900;color:${t.color};background:${t.bg};padding:4px 10px;border-radius:6px;">
                SUB-TOPIC ${t.num}
              </span>
              <span style="font-size:12px;font-weight:700;color:#64748B;">⏱️ ${t.minutes} min • 📚 ${t.terms} terms</span>
            </div>

            <h2 style="font-size:18px;font-weight:900;color:#0F172A;margin:0 0 4px 0;">${t.title}</h2>
            <div style="font-size:12.5px;font-weight:700;color:${t.color};margin-bottom:10px;">${t.titleEn}</div>
            <p style="font-size:13px;color:#475569;line-height:1.5;margin:0 0 16px 0;">${t.desc}</p>
          </div>

          <div>
            <div style="display:flex;justify-content:space-between;font-size:12px;font-weight:700;color:#64748B;margin-bottom:6px;">
              <span>Tiến độ học tập</span>
              <span>${progress}%</span>
            </div>
            <div style="width:100%;height:6px;background:#E2E8F0;border-radius:3px;overflow:hidden;margin-bottom:16px;">
              <div style="width:${progress}%;height:100%;background:${t.color};"></div>
            </div>

            <a href="#/${t.id}" style="display:block;text-align:center;padding:10px 0;background:${t.color};color:#FFFFFF;border-radius:8px;font-size:13px;font-weight:800;text-decoration:none;">
              VÀO HỌC CHỦ ĐỀ →
            </a>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="page-container gene-cluster-hub" style="max-width:1100px;margin:0 auto;padding:24px 20px;">
        <div style="margin-bottom:16px;">
          <a href="#/learn/12" style="font-size:13px;font-weight:700;color:#0284C7;text-decoration:none;">
            ← Về Chương trình Sinh học 12
          </a>
        </div>

        <div style="background:linear-gradient(180deg,#FFFFFF 0%,#F8FAFC 100%);border:1px solid #E2E8F0;border-radius:18px;padding:32px 28px;margin-bottom:28px;box-shadow:0 4px 16px rgba(15,23,42,0.05);">
          <span style="display:inline-block;padding:4px 10px;background:#EFF6FF;color:#1D4ED8;border-radius:6px;font-size:12px;font-weight:800;letter-spacing:0.5px;margin-bottom:12px;">
            SGK SINH HỌC 12 KẾT NỐI TRI THỨC — BÀI 2
          </span>
          <h1 style="font-size:28px;font-weight:900;color:#0F172A;margin:0 0 8px 0;">Gene, Quá trình truyền đạt thông tin di truyền và Hệ gene</h1>
          <p style="font-size:15px;color:#475569;max-width:800px;line-height:1.6;margin:0;">
            Cụm chủ đề được tái cấu trúc thành 4 chuyên đề độc lập, chuẩn hóa mô phỏng khoa học 3D, từ vựng linh hoạt và phòng thí nghiệm tương tác theo từng cơ chế sinh học.
          </p>
        </div>

        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(300px,1fr));gap:20px;">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // ROUTE REGISTRATION FOR ALL SUB-TOPICS & CLUSTER HUB
  // ==========================================================================
  function registerRoutes() {
    if (!window.BioBridgeRouter || typeof window.BioBridgeRouter.registerRoute !== 'function') {
      return;
    }

    var router = window.BioBridgeRouter;

    // Cluster Hub
    router.registerRoute('#/gene-information-flow', {
      id: 'gene-cluster-hub',
      title: 'Gene Information Flow Cluster Hub',
      render: function() { return renderClusterHub(); }
    });

    // Sub-topics routes
    CLUSTER_TOPICS.forEach(function(tid) {
      // Landing
      router.registerRoute('#/' + tid, {
        id: tid + '-landing',
        title: tid,
        render: function() { return renderTopicLanding(tid); }
      });
      // Journey
      router.registerRoute('#/' + tid + '/journey', {
        id: tid + '-journey',
        title: tid + ' Journey',
        render: function() { return renderTopicJourney(tid); }
      });
      // Discover
      router.registerRoute('#/' + tid + '/discover', {
        id: tid + '-discover',
        title: tid + ' Discover',
        render: function() { return renderDiscover(tid); }
      });
      // BioLexicon
      router.registerRoute('#/' + tid + '/biolexicon', {
        id: tid + '-biolexicon',
        title: tid + ' BioLexicon',
        render: function() { return renderBiolexicon(tid); }
      });
      // Visual Lab
      router.registerRoute('#/' + tid + '/visual-lab', {
        id: tid + '-visual-lab',
        title: tid + ' Visual Lab',
        render: function() { return renderVisualLab(tid); }
      });
      // Practice
      router.registerRoute('#/' + tid + '/practice', {
        id: tid + '-practice',
        title: tid + ' Practice',
        render: function() { return renderPractice(tid); }
      });
      // Explain
      router.registerRoute('#/' + tid + '/explain', {
        id: tid + '-explain',
        title: tid + ' Explain',
        render: function() { return renderExplain(tid); }
      });
      // Check & Reflect
      router.registerRoute('#/' + tid + '/check-reflect', {
        id: tid + '-check-reflect',
        title: tid + ' Check & Reflect',
        render: function() { return renderCheckReflect(tid); }
      });
      // Progress
      router.registerRoute('#/my-progress/' + tid, {
        id: tid + '-progress',
        title: tid + ' Progress',
        render: function() { return renderTopicProgress(tid); }
      });
    });

    // Topic A specific concept routes
    router.registerRoute('#/genetic-information-flow/central-dogma', {
      id: 'gif-central-dogma',
      render: function() { return renderCoreConcept('genetic-information-flow', 1); }
    });
    router.registerRoute('#/genetic-information-flow/processes-comparison', {
      id: 'gif-processes-comparison',
      render: function() { return renderCoreConcept('genetic-information-flow', 2); }
    });

    // Topic B specific concept routes
    router.registerRoute('#/transcription/initiation-elongation', {
      id: 'tr-initiation-elongation',
      render: function() { return renderCoreConcept('transcription', 1); }
    });
    router.registerRoute('#/transcription/complementarity-termination', {
      id: 'tr-complementarity-termination',
      render: function() { return renderCoreConcept('transcription', 2); }
    });

    // Topic C specific concept routes
    router.registerRoute('#/translation/ribosome-genetic-code', {
      id: 'tl-ribosome-genetic-code',
      render: function() { return renderCoreConcept('translation', 1); }
    });
    router.registerRoute('#/translation/elongation-termination', {
      id: 'tl-elongation-termination',
      render: function() { return renderCoreConcept('translation', 2); }
    });

    // Topic D specific concept routes
    router.registerRoute('#/gene-to-trait/molecular-basis', {
      id: 'gt-molecular-basis',
      render: function() { return renderCoreConcept('gene-to-trait', 1); }
    });
    router.registerRoute('#/gene-to-trait/trait-manifestation', {
      id: 'gt-trait-manifestation',
      render: function() { return renderCoreConcept('gene-to-trait', 2); }
    });
  }

  // Register immediately & on DOMContentLoaded
  registerRoutes();
  if (typeof window !== 'undefined') {
    window.addEventListener('DOMContentLoaded', registerRoutes);
    window.BioBridgeGeneClusterViews = {
      registerRoutes: registerRoutes,
      renderClusterHub: renderClusterHub,
      renderTopicLanding: renderTopicLanding,
      renderTopicJourney: renderTopicJourney,
      renderDiscover: renderDiscover,
      renderBiolexicon: renderBiolexicon,
      renderCoreConcept: renderCoreConcept,
      renderVisualLab: renderVisualLab,
      renderPractice: renderPractice,
      renderExplain: renderExplain,
      renderCheckReflect: renderCheckReflect,
      renderTopicProgress: renderTopicProgress
    };
  }
})();
