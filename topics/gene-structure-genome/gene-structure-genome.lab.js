/**
 * BIOBRIDGE — TOPIC 1: GENE STRUCTURE & GENOME
 * Step 27E29: Gene Visual Lab Interaction Clarity Redesign ("Build a Gene Model")
 *
 * Design Contract:
 *   ONE GOAL · ONE ACTION · ONE PRIMARY INTERACTION · ONE VISIBLE BIOLOGICAL CHANGE · ONE SCIENCE FEEDBACK
 *   Next stays disabled until the mission's primary interaction is completed.
 *   Toolkit appears ONLY when drag/drop placement is actually needed (Missions 2, 3, 4, and Mission 5 Task B).
 *   Missions 1 & 6 (and Mission 5 Task A) render a focused MISSION GUIDE sidebar instead of a toolkit.
 *   Reuses the shared DNA Replication Visual Lab V2 shell (.v2-lab-container).
 */
(function() {
  'use strict';

  var MISSIONS = [
    {
      id: 1,
      name: 'Locate the Gene on DNA',
      nameVi: 'Xác định vị trí gene trên DNA',
      instruction: 'Click the DNA region that represents a gene.',
      instructionVi: 'Nhấp vào vùng DNA biểu diễn một gene.',
      actionBadge: '👆 Click a DNA region',
      actionBadgeVi: '👆 Nhấp trực tiếp trên DNA',
      hasToolkit: false,
      guide: {
        whatToDo: 'Click directly on Region A, Region B, or Region C along the DNA strand.',
        whatToDoVi: 'Nhấp trực tiếp vào Vùng A, Vùng B hoặc Vùng C trên mạch DNA.',
        lookFor: 'Look for the DNA segment bounded by a transcription start signal and a stop signal.',
        lookForVi: 'Tìm đoạn DNA được giới hạn bởi tín hiệu khởi đầu và tín hiệu kết thúc.',
        hint: 'Regions A and C are flanking intergenic DNA. Region B has clear start and termination boundaries.',
        hintVi: 'Vùng A và C là DNA gian gene nằm ngoài gene. Vùng B có ranh giới khởi đầu và kết thúc rõ ràng.'
      },
      successEn: '✓ Correct. A gene is a defined functional region of DNA.',
      successVi: '✓ Chính xác. Gene là một vùng chức năng xác định trên phân tử DNA.',
      tools: []
    },
    {
      id: 2,
      name: 'Place the Regulatory Region',
      nameVi: 'Đặt vùng điều hòa',
      instruction: 'Drag the Regulatory Region to the start of the gene.',
      instructionVi: 'Kéo Vùng điều hòa vào vị trí đầu gene.',
      actionBadge: '✋ Drag or click to place',
      actionBadgeVi: '✋ Kéo thả hoặc nhấp để đặt',
      hasToolkit: true,
      guide: {
        whatToDo: 'Drag the Regulatory Region block onto the glowing start slot of the gene.',
        whatToDoVi: 'Kéo khối Vùng điều hòa vào vị trí đầu gene đang phát sáng.',
        lookFor: 'Find the upstream start slot (left side, marked Start of Gene).',
        lookForVi: 'Tìm vị trí đầu gene (bên trái, nơi bắt đầu phiên mã).',
        hint: 'Click Regulatory Region once, then click the glowing Start slot if you prefer click-to-place.',
        hintVi: 'Bạn cũng có thể nhấp vào khối Regulatory Region rồi nhấp vào ô đầu gene.'
      },
      successEn: '✓ Regulatory Region placed. Controls where and when transcription begins.',
      successVi: '✓ Đã đặt Vùng điều hòa. Kiểm soát vị trí và thời điểm bắt đầu phiên mã.',
      tools: [
        {
          id: 'regulatoryRegion',
          name: 'Regulatory Region',
          nameVi: 'Vùng điều hòa (Promoter)',
          icon: '🚦',
          badge: 'START',
          color: '#D97706',
          bgSoft: '#FFFBEB',
          role: 'Contains the promoter; controls where and when transcription begins.',
          roleVi: 'Chứa promoter; kiểm soát vị trí và thời điểm bắt đầu phiên mã.'
        }
      ]
    },
    {
      id: 3,
      name: 'Build the Transcribed Region',
      nameVi: 'Xây dựng vùng được phiên mã',
      instruction: 'Place the Transcribed Region after the regulatory region.',
      instructionVi: 'Đặt Vùng được phiên mã ngay sau vùng điều hòa.',
      actionBadge: '✋ Drag or click to place',
      actionBadgeVi: '✋ Kéo thả hoặc nhấp để đặt',
      hasToolkit: true,
      guide: {
        whatToDo: 'Drag the Transcribed Region block into the middle slot right after the Regulatory Region.',
        whatToDoVi: 'Kéo khối Vùng được phiên mã vào ô giữa ngay sau Vùng điều hòa.',
        lookFor: 'The highlighted central DNA track right next to the Regulatory Region.',
        lookForVi: 'Đoạn DNA trung tâm đang phát sáng ngay sau Vùng điều hòa.',
        hint: 'This DNA region is copied into an RNA transcript (functional RNA or mRNA for a polypeptide).',
        hintVi: 'Vùng DNA này được sao chép thành bản sao RNA (không phải toàn bộ đều mã hóa protein).'
      },
      successEn: '✓ Transcribed Region placed. This DNA region is copied into an RNA transcript.',
      successVi: '✓ Đã đặt Vùng được phiên mã. Vùng DNA này được sao chép thành bản sao RNA.',
      tools: [
        {
          id: 'transcribedRegion',
          name: 'Transcribed Region',
          nameVi: 'Vùng được phiên mã',
          icon: '📜',
          badge: 'RNA COPY',
          color: '#0D9488',
          bgSoft: '#F0FDFA',
          role: 'DNA sequence copied into an RNA transcript.',
          roleVi: 'Đoạn DNA được sao chép thành bản sao RNA.'
        }
      ]
    },
    {
      id: 4,
      name: 'Add the Termination Region',
      nameVi: 'Thêm vùng kết thúc',
      instruction: 'Place the termination region at the end of the gene.',
      instructionVi: 'Đặt Vùng kết thúc vào cuối gene.',
      actionBadge: '✋ Drag or click to place',
      actionBadgeVi: '✋ Kéo thả hoặc nhấp để đặt',
      hasToolkit: true,
      guide: {
        whatToDo: 'Drag the Termination Region block to the downstream end of the gene.',
        whatToDoVi: 'Kéo khối Vùng kết thúc vào vị trí cuối gene.',
        lookFor: 'The glowing downstream slot at the right end of the Transcribed Region.',
        lookForVi: 'Ô cuối cùng bên phải, ngay sau Vùng được phiên mã.',
        hint: 'The termination region signals where RNA synthesis stops, completing the 3-region gene model.',
        hintVi: 'Vùng kết thúc báo hiệu dừng phiên mã, hoàn thiện mô hình gene gồm 3 vùng.'
      },
      successEn: '✓ The general gene model is complete: regulatory → transcribed → termination.',
      successVi: '✓ Mô hình cấu trúc chung của gene đã hoàn chỉnh: điều hòa → phiên mã → kết thúc.',
      tools: [
        {
          id: 'terminationRegion',
          name: 'Termination Region',
          nameVi: 'Vùng kết thúc',
          icon: '🛑',
          badge: 'END',
          color: '#DC2626',
          bgSoft: '#FEF2F2',
          role: 'Signals where transcription stops at the downstream end.',
          roleVi: 'Báo hiệu điểm dừng phiên mã ở cuối gene.'
        }
      ]
    },
    {
      id: 5,
      name: 'Compare Prokaryotic & Eukaryotic Genes',
      nameVi: 'So sánh cấu trúc gene Nhân sơ & Nhân thực',
      instruction: 'Choose which model contains introns, then label Exon and Intron.',
      instructionVi: 'Chọn mô hình có chứa intron, sau đó gắn nhãn Exon và Intron.',
      actionBadge: '⚖️ Compare & Label',
      actionBadgeVi: '⚖️ So sánh & Gắn nhãn',
      hasToolkit: true, // Revealed specifically when Task B starts
      guide: {
        whatToDo: 'First click the model that contains introns. Then drag Exon and Intron labels onto it.',
        whatToDoVi: 'Trước tiên nhấp chọn mô hình có chứa intron, sau đó kéo nhãn Exon và Intron vào đúng vị trí.',
        lookFor: 'Compare the continuous bar on the left with the split segments on the right.',
        lookForVi: 'So sánh vùng liên tục bên trái với các đoạn phân mảnh bên phải.',
        hint: 'Many eukaryotic genes have exons interrupted by intervening introns.',
        hintVi: 'Nhiều gene nhân thực có các đoạn exon bị gián đoạn bởi intron xen kẽ.'
      },
      successEn: '✓ Comparison complete. Many prokaryotic protein-coding genes have continuous coding regions, while many eukaryotic genes contain exons interrupted by introns.',
      successVi: '✓ Hoàn thành so sánh. Nhiều gene mã hóa protein ở nhân sơ có vùng mã hóa liên tục, còn nhiều gene ở nhân thực có các exon bị gián đoạn bởi intron.',
      tools: [
        {
          id: 'exonLabel',
          name: 'Exon',
          nameVi: 'Exon (đoạn giữ lại)',
          icon: '🧩',
          badge: 'EXON',
          color: '#0D9488',
          bgSoft: '#F0FDFA',
          role: 'Expressed segment retained in mature RNA.',
          roleVi: 'Đoạn được giữ lại trong RNA trưởng thành.'
        },
        {
          id: 'intronLabel',
          name: 'Intron',
          nameVi: 'Intron (đoạn xen kẽ)',
          icon: '✂️',
          badge: 'INTRON',
          color: '#7C3AED',
          bgSoft: '#F5F3FF',
          role: 'Intervening segment between exons, removed in RNA processing.',
          roleVi: 'Đoạn xen giữa các exon, bị cắt bỏ khi hoàn thiện RNA.'
        }
      ]
    },
    {
      id: 6,
      name: 'From Gene to Genome',
      nameVi: 'Từ Gene đến Hệ gene',
      instruction: 'Zoom out from Gene to Genome, then select the correct hierarchy.',
      instructionVi: 'Thu phóng từ Gene đến Hệ gene, sau đó chọn đúng thứ tự phân cấp.',
      actionBadge: '🔭 Zoom out 4 levels',
      actionBadgeVi: '🔭 Thu phóng 4 cấp độ',
      hasToolkit: false,
      guide: {
        whatToDo: 'Step through all 4 scale levels (Gene → DNA molecule → Chromosome → Genome), then choose the hierarchy.',
        whatToDoVi: 'Nhấn qua đủ 4 cấp độ (Gene → Phân tử DNA → Nhiễm sắc thể → Hệ gene), rồi chọn thứ tự đúng.',
        lookFor: 'Watch how a single gene fits into DNA, a chromosome, and finally the full genome.',
        lookForVi: 'Quan sát một gene nằm trên DNA, trong nhiễm sắc thể và trong toàn bộ hệ gene.',
        hint: 'A genome is the complete genetic material of a cell or organism — larger than any single chromosome.',
        hintVi: 'Hệ gene là toàn bộ vật chất di truyền của tế bào hoặc cơ thể — lớn hơn một nhiễm sắc thể đơn lẻ.'
      },
      successEn: '✓ Correct: Gene → Chromosome → Genome. All 6 missions complete!',
      successVi: '✓ Chính xác: Gene → Nhiễm sắc thể → Hệ gene. Bạn đã hoàn thành cả 6 nhiệm vụ!',
      tools: []
    }
  ];

  var ZOOM_LEVELS = [
    {
      level: 1,
      id: 'gene',
      label: 'Gene',
      labelVi: 'Gene',
      caption: 'A gene is one defined functional region of DNA (regulatory → transcribed → termination).',
      captionVi: 'Gene là một vùng chức năng xác định trên DNA (điều hòa → phiên mã → kết thúc).'
    },
    {
      level: 2,
      id: 'dna',
      label: 'DNA molecule',
      labelVi: 'Phân tử DNA',
      caption: 'A long DNA molecule carries many individual genes separated by intergenic DNA.',
      captionVi: 'Một phân tử DNA dài mang nhiều gene khác nhau, xen giữa là các đoạn DNA gian gene.'
    },
    {
      level: 3,
      id: 'chromosome',
      label: 'Chromosome',
      labelVi: 'Nhiễm sắc thể',
      caption: 'DNA packaged with proteins forms a chromosome carrying hundreds to thousands of genes.',
      captionVi: 'DNA xoắn chặt cùng protein tạo thành nhiễm sắc thể mang hàng trăm đến hàng nghìn gene.'
    },
    {
      level: 4,
      id: 'genome',
      label: 'Genome',
      labelVi: 'Hệ gene',
      caption: 'The genome is the complete set of genetic material of a cell or organism — never just one chromosome.',
      captionVi: 'Hệ gene là toàn bộ vật chất di truyền của tế bào hoặc cơ thể — không chỉ là một nhiễm sắc thể đơn lẻ.'
    }
  ];

  var HIERARCHY_OPTIONS = [
    { id: 'wrong-1', label: 'Chromosome → Gene → Genome', correct: false },
    { id: 'correct', label: 'Gene → Chromosome → Genome', correct: true },
    { id: 'wrong-2', label: 'Genome → Chromosome → Gene', correct: false }
  ];

  var LEGEND_ITEMS = [
    { color: '#D97706', label: 'Regulatory Region', labelVi: 'Vùng điều hòa' },
    { color: '#0D9488', label: 'Transcribed / Exon', labelVi: 'Vùng phiên mã / Exon' },
    { color: '#7C3AED', label: 'Intron (Intervening)', labelVi: 'Intron (xen kẽ)' },
    { color: '#DC2626', label: 'Termination Region', labelVi: 'Vùng kết thúc' },
    { color: '#94A3B8', label: 'Intergenic DNA', labelVi: 'DNA gian gene' }
  ];

  var SCIENCE_RULES = [
    {
      title: 'Gene Concept',
      text: 'A gene is a defined functional region of DNA carrying information for a functional RNA or, via RNA, a polypeptide/protein.'
    },
    {
      title: 'General 3-Region Gene Structure',
      text: 'Regulatory region (promoter) → Transcribed region (copied into RNA, not only protein-coding) → Termination region.'
    },
    {
      title: 'Prokaryotic vs Eukaryotic Genes',
      text: 'Many prokaryotic protein-coding genes have continuous coding regions; many eukaryotic genes contain exons interrupted by introns.'
    },
    {
      title: 'Genome vs Chromosome',
      text: 'A genome is the complete genetic material of a cell or organism — distinct from a single gene or a single chromosome.'
    }
  ];

  // Runtime interactive state (hydrated cleanly from isolated topicState)
  var lab = {
    currentMission: 1,
    completedMissions: [],
    // Mission 1
    m1Located: false,
    m1RevealReady: false,
    m1WrongFlash: null, // 'A' | 'C' | null
    // Missions 2-4
    placedRegulatory: false,
    placedTranscribed: false,
    placedTermination: false,
    lastSnapped: null,
    // Mission 5
    m5Choice: null, // 'eukaryotic' once Task A solved
    m5WrongFlash: false,
    eukExon1: false,
    eukIntron1: false,
    eukExon2: false,
    // Mission 6
    m6Level: 1, // 1..4
    m6Visited: { 1: true, 2: false, 3: false, 4: false },
    m6HierarchySolved: false,
    m6WrongOption: null,
    showFinalModel: false,
    // Shared UI shell controls
    selectedTool: null,
    feedback: null, // { type: 'success' | 'error' | 'info', textEn, textVi }
    showGuideHint: false,
    isLegendOpen: false,
    isScienceModalOpen: false,
    isFullscreen: false,
    zoomLevel: 100,
    hydratedFromState: false
  };

  var m1RevealTimer = null;

  function clearM1Timer() {
    if (m1RevealTimer) {
      clearTimeout(m1RevealTimer);
      m1RevealTimer = null;
    }
  }

  function hydrateFromTopicState(topicState, isReview) {
    if (lab.hydratedFromState) return;
    if (topicState && topicState.visualLabCompleted) {
      lab.completedMissions = [1, 2, 3, 4, 5, 6];
      lab.m1Located = true;
      lab.m1RevealReady = true;
      lab.placedRegulatory = true;
      lab.placedTranscribed = true;
      lab.placedTermination = true;
      lab.m5Choice = 'eukaryotic';
      lab.eukExon1 = true;
      lab.eukIntron1 = true;
      lab.eukExon2 = true;
      lab.m6Level = 4;
      lab.m6Visited = { 1: true, 2: true, 3: true, 4: true };
      lab.m6HierarchySolved = true;
      lab.showFinalModel = true;
      lab.currentMission = isReview ? 1 : 6;
    }
    lab.hydratedFromState = true;
  }

  function resetAllLabForReplay() {
    clearM1Timer();
    lab.currentMission = 1;
    lab.completedMissions = [];
    lab.m1Located = false;
    lab.m1RevealReady = false;
    lab.m1WrongFlash = null;
    lab.placedRegulatory = false;
    lab.placedTranscribed = false;
    lab.placedTermination = false;
    lab.lastSnapped = null;
    lab.m5Choice = null;
    lab.m5WrongFlash = false;
    lab.eukExon1 = false;
    lab.eukIntron1 = false;
    lab.eukExon2 = false;
    lab.m6Level = 1;
    lab.m6Visited = { 1: true, 2: false, 3: false, 4: false };
    lab.m6HierarchySolved = false;
    lab.m6WrongOption = null;
    lab.showFinalModel = false;
    lab.selectedTool = null;
    lab.feedback = null;
    lab.showGuideHint = false;
    lab.hydratedFromState = true;
  }

  function resetCurrentMission() {
    clearM1Timer();
    var m = lab.currentMission;
    lab.completedMissions = lab.completedMissions.filter(function(id) { return id !== m; });
    lab.selectedTool = null;
    lab.feedback = null;
    lab.showGuideHint = false;
    lab.lastSnapped = null;
    if (m === 1) {
      lab.m1Located = false;
      lab.m1RevealReady = false;
      lab.m1WrongFlash = null;
    } else if (m === 2) {
      lab.placedRegulatory = false;
    } else if (m === 3) {
      lab.placedTranscribed = false;
    } else if (m === 4) {
      lab.placedTermination = false;
    } else if (m === 5) {
      lab.m5Choice = null;
      lab.m5WrongFlash = false;
      lab.eukExon1 = false;
      lab.eukIntron1 = false;
      lab.eukExon2 = false;
    } else if (m === 6) {
      lab.m6Level = 1;
      lab.m6Visited = { 1: true, 2: false, 3: false, 4: false };
      lab.m6HierarchySolved = false;
      lab.m6WrongOption = null;
      lab.showFinalModel = false;
    }
  }

  function markMissionComplete(missionId, onCompleteStage) {
    if (lab.completedMissions.indexOf(missionId) === -1) {
      lab.completedMissions.push(missionId);
      lab.completedMissions.sort(function(a, b) { return a - b; });
    }
    var mObj = MISSIONS.find(function(x) { return x.id === missionId; });
    if (mObj) {
      lab.feedback = {
        type: 'success',
        textEn: mObj.successEn,
        textVi: mObj.successVi
      };
    }
    if (lab.completedMissions.length >= MISSIONS.length && typeof onCompleteStage === 'function') {
      onCompleteStage();
    }
  }

  function isMissionComplete(missionId) {
    if (missionId === 1) {
      return lab.m1Located && lab.m1RevealReady && lab.completedMissions.indexOf(1) !== -1;
    }
    return lab.completedMissions.indexOf(missionId) !== -1;
  }

  // --------------------------------------------------------------------------
  // SHARED 2.5D SVG DEFINITIONS (Clean lighting, gradients, depth shadows)
  // --------------------------------------------------------------------------
  function getSvgDefs(prefix) {
    return `
      <defs>
        <linearGradient id="${prefix}-bg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F8FFFE"/>
          <stop offset="100%" stop-color="#EEF6F5"/>
        </linearGradient>
        <linearGradient id="${prefix}-dna-rail" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#94A3B8"/>
          <stop offset="45%" stop-color="#64748B"/>
          <stop offset="100%" stop-color="#334155"/>
        </linearGradient>
        <linearGradient id="${prefix}-intergenic" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#F1F5F9"/>
          <stop offset="100%" stop-color="#CBD5E1"/>
        </linearGradient>
        <linearGradient id="${prefix}-reg" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FCD34D"/>
          <stop offset="55%" stop-color="#F59E0B"/>
          <stop offset="100%" stop-color="#B45309"/>
        </linearGradient>
        <linearGradient id="${prefix}-trans" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#2DD4BF"/>
          <stop offset="55%" stop-color="#0D9488"/>
          <stop offset="100%" stop-color="#0F5C5B"/>
        </linearGradient>
        <linearGradient id="${prefix}-intron" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#C4B5FD"/>
          <stop offset="55%" stop-color="#8B5CF6"/>
          <stop offset="100%" stop-color="#5B21B6"/>
        </linearGradient>
        <linearGradient id="${prefix}-term" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stop-color="#FCA5A5"/>
          <stop offset="55%" stop-color="#EF4444"/>
          <stop offset="100%" stop-color="#991B1B"/>
        </linearGradient>
        <linearGradient id="${prefix}-rna" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#38BDF8"/>
          <stop offset="100%" stop-color="#0284C7"/>
        </linearGradient>
        <linearGradient id="${prefix}-chr" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#2DD4BF"/>
          <stop offset="55%" stop-color="#0D7C7B"/>
          <stop offset="100%" stop-color="#134E4A"/>
        </linearGradient>
        <filter id="${prefix}-shadow" x="-10%" y="-15%" width="120%" height="140%">
          <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.16"/>
        </filter>
        <filter id="${prefix}-glow" x="-20%" y="-25%" width="140%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="7" flood-color="#0D9488" flood-opacity="0.45"/>
        </filter>
        <filter id="${prefix}-warn-glow" x="-20%" y="-25%" width="140%" height="150%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" flood-color="#EF4444" flood-opacity="0.45"/>
        </filter>
      </defs>
    `;
  }

  function renderHelixBackbone(xStart, xEnd, yTop, yBot, step, color) {
    var rungs = '';
    for (var x = xStart; x <= xEnd; x += step) {
      rungs += `<line x1="${x}" y1="${yTop}" x2="${x}" y2="${yBot}" stroke="${color}" stroke-width="2" opacity="0.55"/>`;
    }
    return rungs;
  }

  // --------------------------------------------------------------------------
  // MISSION 1 SCENE — LOCATE THE GENE ON DNA (Direct click A / B / C)
  // --------------------------------------------------------------------------
  function renderMission1Scene() {
    var found = lab.m1Located;
    var wrongA = lab.m1WrongFlash === 'A';
    var wrongC = lab.m1WrongFlash === 'C';
    var flankOpacity = found ? '0.22' : '1';
    // When found, gently zoom into Region B around its center (scale 1.12 keeps dimmed A/C fully inside the 900px viewBox — zero clipping)
    var safeZoomStyle = found
      ? 'transform: scale(1.12); transform-origin: 450px 175px; transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);'
      : 'transform: scale(1); transform-origin: 450px 175px; transition: transform 0.45s cubic-bezier(0.22, 1, 0.36, 1);';

    return `
      <svg viewBox="0 0 900 360" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA strand with Region A, Region B, and Region C">
        ${getSvgDefs('m1')}
        <rect x="0" y="0" width="900" height="360" rx="12" fill="url(#m1-bg)"/>

        <!-- Subtle 3D DNA Chromosome Track -->
        <g style="${safeZoomStyle}">
          <!-- Continuous DNA Backbone Rails -->
          <rect x="36" y="148" width="828" height="10" rx="5" fill="url(#m1-dna-rail)" opacity="${found ? '0.35' : '0.85'}"/>
          <rect x="36" y="196" width="828" height="10" rx="5" fill="url(#m1-dna-rail)" opacity="${found ? '0.35' : '0.85'}"/>
          ${renderHelixBackbone(56, 844, 158, 196, 16, '#94A3B8')}

          <!-- Strand Directionality -->
          <text x="44" y="140" font-size="12" font-weight="800" fill="#64748B" opacity="${found ? '0' : '1'}">5′</text>
          <text x="844" y="140" font-size="12" font-weight="800" fill="#64748B" opacity="${found ? '0' : '1'}">3′</text>
          <text x="44" y="224" font-size="12" font-weight="800" fill="#64748B" opacity="${found ? '0' : '1'}">3′</text>
          <text x="844" y="224" font-size="12" font-weight="800" fill="#64748B" opacity="${found ? '0' : '1'}">5′</text>

          <!-- REGION A (Intergenic DNA — Clickable) -->
          <g class="gsg-m1-region ${wrongA ? 'gsg-flash-wrong' : ''}"
             data-lab-action="m1-click-a"
             role="button"
             tabindex="0"
             aria-label="Region A"
             style="cursor:pointer; opacity:${flankOpacity}; transition: opacity 0.4s ease;">
            <rect x="74" y="128" width="190" height="98" rx="16"
                  fill="${wrongA ? '#FEE2E2' : 'url(#m1-intergenic)'}"
                  fill-opacity="${wrongA ? '0.92' : '0.72'}"
                  stroke="${wrongA ? '#EF4444' : '#94A3B8'}"
                  stroke-width="${wrongA ? '2.5' : '1.5'}"
                  filter="${wrongA ? 'url(#m1-warn-glow)' : 'url(#m1-shadow)'}"/>
            ${renderHelixBackbone(94, 244, 156, 198, 22, wrongA ? '#DC2626' : '#64748B')}
            <rect x="114" y="92" width="110" height="26" rx="13" fill="${wrongA ? '#DC2626' : '#475569'}"/>
            <text x="169" y="109" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Region A</text>
            ${wrongA ? `<text x="169" y="247" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Intergenic DNA</text>` : ''}
          </g>

          <!-- REGION B (THE GENE — Clickable) -->
          <g class="gsg-m1-region ${found ? 'gsg-m1-glow' : ''}"
             data-lab-action="m1-click-b"
             role="button"
             tabindex="0"
             aria-label="Region B"
             style="cursor:pointer;">
            <!-- Outer 2.5D Gene Capsule -->
            <rect x="292" y="122" width="316" height="110" rx="18"
                  fill="${found ? '#ECFEFF' : '#F0FDFA'}"
                  stroke="${found ? '#0D9488' : '#14B8A6'}"
                  stroke-width="${found ? '3' : '2'}"
                  filter="${found ? 'url(#m1-glow)' : 'url(#m1-shadow)'}"/>

            ${!found ? `
              <!-- Pre-click structural clues: Start arrow & Stop bar on DNA -->
              <rect x="310" y="146" width="68" height="62" rx="10" fill="url(#m1-reg)" opacity="0.88"/>
              <path d="M 344 134 L 344 114 L 368 114" fill="none" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
              <polygon points="368,108 380,114 368,120" fill="#D97706"/>

              <rect x="384" y="146" width="142" height="62" rx="10" fill="url(#m1-trans)" opacity="0.86"/>
              ${renderHelixBackbone(398, 514, 158, 196, 18, '#CCFBF1')}

              <rect x="532" y="146" width="58" height="62" rx="10" fill="url(#m1-term)" opacity="0.88"/>
              <line x1="561" y1="112" x2="561" y2="136" stroke="#DC2626" stroke-width="3"/>
              <rect x="553" y="106" width="16" height="9" rx="3" fill="#DC2626"/>

              <!-- Crisp pill badge -->
              <rect x="395" y="76" width="110" height="26" rx="13" fill="#0F766E"/>
              <text x="450" y="93" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Region B</text>
              <text x="450" y="254" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0F766E">Start &amp; stop signals present</text>
            ` : `
              <!-- Post-click REVEAL: 3 clear functional regions inside Region B -->
              <g class="gsg-zoom-reveal">
                <!-- 1. Regulatory region -->
                <rect x="306" y="144" width="84" height="64" rx="11" fill="url(#m1-reg)" filter="url(#m1-shadow)"/>
                <text x="348" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Regulatory</text>
                <text x="348" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FEF3C7">region</text>

                <!-- 2. Transcribed region -->
                <rect x="396" y="144" width="116" height="64" rx="11" fill="url(#m1-trans)" filter="url(#m1-shadow)"/>
                <text x="454" y="172" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Transcribed</text>
                <text x="454" y="187" text-anchor="middle" font-size="10.5" font-weight="700" fill="#CCFBF1">region</text>

                <!-- 3. Termination region -->
                <rect x="518" y="144" width="76" height="64" rx="11" fill="url(#m1-term)" filter="url(#m1-shadow)"/>
                <text x="556" y="172" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Termination</text>
                <text x="556" y="187" text-anchor="middle" font-size="10" font-weight="700" fill="#FEE2E2">region</text>

                <!-- Top Badge -->
                <rect x="380" y="84" width="140" height="26" rx="13" fill="#059669"/>
                <text x="450" y="101" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">✓ REGION B · GENE</text>

                <!-- Clean flow arrows beneath -->
                <text x="450" y="256" text-anchor="middle" font-size="11.5" font-weight="800" fill="#0F766E">
                  Regulatory region → Transcribed region → Termination region
                </text>
              </g>
            `}
          </g>

          <!-- REGION C (Intergenic DNA — Clickable) -->
          <g class="gsg-m1-region ${wrongC ? 'gsg-flash-wrong' : ''}"
             data-lab-action="m1-click-c"
             role="button"
             tabindex="0"
             aria-label="Region C"
             style="cursor:pointer; opacity:${flankOpacity}; transition: opacity 0.4s ease;">
            <rect x="636" y="128" width="190" height="98" rx="16"
                  fill="${wrongC ? '#FEE2E2' : 'url(#m1-intergenic)'}"
                  fill-opacity="${wrongC ? '0.92' : '0.72'}"
                  stroke="${wrongC ? '#EF4444' : '#94A3B8'}"
                  stroke-width="${wrongC ? '2.5' : '1.5'}"
                  filter="${wrongC ? 'url(#m1-warn-glow)' : 'url(#m1-shadow)'}"/>
            ${renderHelixBackbone(656, 806, 156, 198, 22, wrongC ? '#DC2626' : '#64748B')}
            <rect x="676" y="92" width="110" height="26" rx="13" fill="${wrongC ? '#DC2626' : '#475569'}"/>
            <text x="731" y="109" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Region C</text>
            ${wrongC ? `<text x="731" y="247" text-anchor="middle" font-size="11.5" font-weight="700" fill="#DC2626">Intergenic DNA</text>` : ''}
          </g>
        </g>

        <!-- Clean bottom title strip (never overlaps regions) -->
        <text x="450" y="332" text-anchor="middle" font-size="12.5" font-weight="700" fill="#475569">
          ${found ? 'Defined Gene Locus Revealed on Double-Stranded DNA' : 'Double-Stranded DNA Segment — Select the Functional Gene Region'}
        </text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // MISSIONS 2, 3, 4 SCENE — PROGRESSIVE 3-PART GENE MODEL BUILDER
  // --------------------------------------------------------------------------
  function renderGeneBuilderScene(missionId) {
    var hasReg = lab.placedRegulatory || missionId > 2;
    var hasTrans = lab.placedTranscribed || missionId > 3;
    var hasTerm = lab.placedTermination;
    var isComplete = hasReg && hasTrans && hasTerm;

    var activeSlot = missionId === 2 ? 'regulatory' : (missionId === 3 ? 'transcribed' : 'termination');
    var slot1Active = activeSlot === 'regulatory' && !hasReg;
    var slot2Active = activeSlot === 'transcribed' && !hasTrans;
    var slot3Active = activeSlot === 'termination' && !hasTerm;

    // Caption directly below the newly placed region (strictly concise, §3–§5)
    var sceneCaption = '';
    if (missionId === 2 && hasReg) {
      sceneCaption = 'Controls where and when transcription begins.';
    } else if (missionId === 3 && hasTrans) {
      sceneCaption = 'This DNA region is copied into an RNA transcript.';
    } else if (missionId === 4 && hasTerm) {
      sceneCaption = 'Complete gene model: Regulatory → Transcribed → Termination.';
    }

    return `
      <svg viewBox="0 0 900 370" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Progressive 3-part gene scaffold">
        ${getSvgDefs('gb')}
        <rect x="0" y="0" width="900" height="370" rx="12" fill="url(#gb-bg)"/>

        <!-- Top Stage Context Label -->
        <text x="450" y="34" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F766E" letter-spacing="0.4">
          ${isComplete ? 'COMPLETE GENERAL GENE MODEL (5′ → 3′ DIRECTION)' : 'ZOOMED GENE SCAFFOLD ON DNA'}
        </text>

        <!-- Continuous 2.5D DNA Rails underneath -->
        <rect x="42" y="168" width="816" height="10" rx="5" fill="url(#gb-dna-rail)" opacity="0.45"/>
        <rect x="42" y="216" width="816" height="10" rx="5" fill="url(#gb-dna-rail)" opacity="0.45"/>
        ${renderHelixBackbone(58, 842, 178, 216, 18, '#CBD5E1')}
        <text x="48" y="158" font-size="12" font-weight="800" fill="#64748B">5′</text>
        <text x="840" y="158" font-size="12" font-weight="800" fill="#64748B">3′</text>

        <!-- Complete model outer halo when Mission 4 finishes -->
        ${isComplete ? `
          <rect x="74" y="128" width="752" height="132" rx="22" fill="#ECFDF5" fill-opacity="0.55" stroke="#10B981" stroke-width="2.5" filter="url(#gb-glow)"/>
        ` : ''}

        <!-- ==================== SLOT 1: REGULATORY REGION ==================== -->
        <g data-lab-slot="regulatory" style="cursor:${slot1Active ? 'pointer' : 'default'};" role="button" tabindex="${slot1Active ? '0' : '-1'}" aria-label="Regulatory Region Slot">
          ${hasReg ? `
            <g class="${lab.lastSnapped === 'regulatory' ? 'gsg-snap-in' : ''}">
              <rect x="88" y="144" width="206" height="100" rx="16" fill="url(#gb-reg)" filter="url(#gb-shadow)"/>
              <rect x="100" y="152" width="182" height="16" rx="8" fill="#FFFFFF" opacity="0.22"/>
              <text x="191" y="189" text-anchor="middle" font-size="15" font-weight="800" fill="#FFFFFF">Regulatory Region</text>
              <text x="191" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FEF3C7">Promoter · Start Control</text>
              <!-- Transcription start arrow -->
              <path d="M 272 144 L 272 106 L 318 106" fill="none" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/>
              <polygon points="318,99 332,106 318,113" fill="#D97706"/>
              <text x="272" y="96" text-anchor="middle" font-size="11" font-weight="800" fill="#B45309">Start (+1)</text>
            </g>
          ` : `
            <rect x="88" y="144" width="206" height="100" rx="16"
                  class="${slot1Active ? 'gsg-slot-active' : ''}"
                  fill="${slot1Active ? '#FEF3C7' : '#F1F5F9'}"
                  stroke="${slot1Active ? '#D97706' : '#CBD5E1'}"
                  stroke-width="${slot1Active ? '2.5' : '1.5'}"/>
            <text x="191" y="188" text-anchor="middle" font-size="13.5" font-weight="800" fill="${slot1Active ? '#B45309' : '#94A3B8'}">
              ${slot1Active ? 'Start of Gene' : 'Region 1'}
            </text>
            <text x="191" y="208" text-anchor="middle" font-size="11.5" font-weight="600" fill="${slot1Active ? '#D97706' : '#94A3B8'}">
              ${slot1Active ? (lab.selectedTool === 'regulatoryRegion' ? 'Click here to place' : 'Drop Regulatory Region here') : ''}
            </text>
          `}
        </g>

        <!-- ==================== SLOT 2: TRANSCRIBED REGION ==================== -->
        <g data-lab-slot="transcribed" style="cursor:${slot2Active ? 'pointer' : 'default'};" role="button" tabindex="${slot2Active ? '0' : '-1'}" aria-label="Transcribed Region Slot">
          ${hasTrans ? `
            <g class="${lab.lastSnapped === 'transcribed' ? 'gsg-snap-in' : ''}">
              <!-- Emerging RNA transcript ribbon above DNA -->
              <path d="M 326 116 Q 402 90 478 110 T 602 104" fill="none" stroke="url(#gb-rna)" stroke-width="5.5" stroke-linecap="round"/>
              <polygon points="600,98 614,104 601,111" fill="#0284C7"/>
              <rect x="410" y="72" width="128" height="22" rx="11" fill="#E0F2FE" stroke="#7DD3FC"/>
              <text x="474" y="87" text-anchor="middle" font-size="11" font-weight="800" fill="#0369A1">RNA Transcript</text>

              <!-- 2.5D Transcribed Region block -->
              <rect x="308" y="144" width="318" height="100" rx="16" fill="url(#gb-trans)" filter="url(#gb-shadow)"/>
              <rect x="320" y="152" width="294" height="16" rx="8" fill="#FFFFFF" opacity="0.22"/>
              <text x="467" y="189" text-anchor="middle" font-size="15.5" font-weight="800" fill="#FFFFFF">Transcribed Region</text>
              <text x="467" y="211" text-anchor="middle" font-size="11.5" font-weight="700" fill="#CCFBF1">Copied into an RNA transcript</text>
            </g>
          ` : `
            <rect x="308" y="144" width="318" height="100" rx="16"
                  class="${slot2Active ? 'gsg-slot-active' : ''}"
                  fill="${slot2Active ? '#CCFBF1' : '#F1F5F9'}"
                  opacity="${slot2Active ? '1' : '0.65'}"
                  stroke="${slot2Active ? '#0D9488' : '#CBD5E1'}"
                  stroke-width="${slot2Active ? '2.5' : '1.5'}"/>
            <text x="467" y="188" text-anchor="middle" font-size="14" font-weight="800" fill="${slot2Active ? '#0F766E' : '#94A3B8'}">
              ${slot2Active ? 'After Regulatory Region' : 'Middle Region'}
            </text>
            <text x="467" y="208" text-anchor="middle" font-size="11.5" font-weight="600" fill="${slot2Active ? '#0D9488' : '#94A3B8'}">
              ${slot2Active ? (lab.selectedTool === 'transcribedRegion' ? 'Click here to place' : 'Drop Transcribed Region here') : 'Unlock in Mission 3'}
            </text>
          `}
        </g>

        <!-- ==================== SLOT 3: TERMINATION REGION ==================== -->
        <g data-lab-slot="termination" style="cursor:${slot3Active ? 'pointer' : 'default'};" role="button" tabindex="${slot3Active ? '0' : '-1'}" aria-label="Termination Region Slot">
          ${hasTerm ? `
            <g class="${lab.lastSnapped === 'termination' ? 'gsg-snap-in' : ''}">
              <rect x="640" y="144" width="172" height="100" rx="16" fill="url(#gb-term)" filter="url(#gb-shadow)"/>
              <rect x="652" y="152" width="148" height="16" rx="8" fill="#FFFFFF" opacity="0.22"/>
              <text x="726" y="188" text-anchor="middle" font-size="14.5" font-weight="800" fill="#FFFFFF">Termination</text>
              <text x="726" y="208" text-anchor="middle" font-size="11.5" font-weight="700" fill="#FEE2E2">Stop Signal</text>
              <line x1="726" y1="112" x2="726" y2="144" stroke="#DC2626" stroke-width="3.5"/>
              <rect x="712" y="102" width="28" height="13" rx="4" fill="#DC2626"/>
            </g>
          ` : `
            <rect x="640" y="144" width="172" height="100" rx="16"
                  class="${slot3Active ? 'gsg-slot-active' : ''}"
                  fill="${slot3Active ? '#FEE2E2' : '#F1F5F9'}"
                  opacity="${slot3Active ? '1' : '0.65'}"
                  stroke="${slot3Active ? '#DC2626' : '#CBD5E1'}"
                  stroke-width="${slot3Active ? '2.5' : '1.5'}"/>
            <text x="726" y="188" text-anchor="middle" font-size="13.5" font-weight="800" fill="${slot3Active ? '#B91C1C' : '#94A3B8'}">
              ${slot3Active ? 'End of Gene' : 'End Region'}
            </text>
            <text x="726" y="208" text-anchor="middle" font-size="11" font-weight="600" fill="${slot3Active ? '#DC2626' : '#94A3B8'}">
              ${slot3Active ? (lab.selectedTool === 'terminationRegion' ? 'Click here to place' : 'Drop Termination here') : 'Unlock in Mission 4'}
            </text>
          `}
        </g>

        <!-- Clean Caption Strip for Visible Change -->
        ${sceneCaption ? `
          <g class="gsg-zoom-reveal">
            <rect x="130" y="290" width="640" height="44" rx="22" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.5" filter="url(#gb-shadow)"/>
            <text x="450" y="317" text-anchor="middle" font-size="13.5" font-weight="800" fill="#0F766E">${sceneCaption}</text>
          </g>
        ` : `
          <text x="450" y="318" text-anchor="middle" font-size="12.5" font-weight="700" fill="#64748B">
            ${missionId === 2 ? 'Step 1 of 3: Place the upstream Regulatory Region.' : (missionId === 3 ? 'Step 2 of 3: Place the central Transcribed Region.' : 'Step 3 of 3: Place the downstream Termination Region.')}
          </text>
        `}
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // MISSION 5 SCENE — SPLIT-SCREEN PROKARYOTIC VS EUKARYOTIC COMPARISON
  // Task A: Choose which model contains introns
  // Task B: Drag/click-to-place Exon & Intron labels onto Eukaryotic model
  // --------------------------------------------------------------------------
  function renderMission5Scene(isBridge) {
    var taskADone = lab.m5Choice === 'eukaryotic';
    var allLabeled = lab.eukExon1 && lab.eukIntron1 && lab.eukExon2;

    return `
      <div class="gsg-m5-wrap" style="width:100%; padding:14px 16px 52px; box-sizing:border-box;">
        <!-- Split-Screen Header Prompt (Single clear step indicator) -->
        <div style="display:flex; justify-content:center; align-items:center; gap:10px; margin-bottom:12px; flex-wrap:wrap;">
          <span style="padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:800; ${!taskADone ? 'background:#0D7C7B; color:#FFFFFF;' : 'background:#DCFCE7; color:#166534;'}">
            ${taskADone ? '✓ Step 1: Model Selected' : 'Step 1 of 2: Choose which model contains introns'}
          </span>
          <span style="color:#94A3B8; font-weight:800;">→</span>
          <span style="padding:4px 12px; border-radius:999px; font-size:11.5px; font-weight:800; ${allLabeled ? 'background:#DCFCE7; color:#166534;' : (taskADone ? 'background:#7C3AED; color:#FFFFFF;' : 'background:#F1F5F9; color:#94A3B8;')}">
            ${allLabeled ? '✓ Step 2: Exon & Intron Labeled' : 'Step 2 of 2: Label Exon & Intron on Eukaryotic Model'}
          </span>
        </div>

        <!-- TRUE SPLIT-SCREEN: LEFT (Prokaryotic) vs RIGHT (Eukaryotic) -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:14px; align-items:stretch;">

          <!-- LEFT PANEL: PROKARYOTIC -->
          <div class="gsg-m5-panel ${lab.m5WrongFlash ? 'gsg-flash-wrong' : ''}"
               data-lab-action="${!taskADone ? 'm5-choose-prok' : ''}"
               role="${!taskADone ? 'button' : 'region'}"
               tabindex="${!taskADone ? '0' : '-1'}"
               style="background:#FFFFFF; border:2px solid ${lab.m5WrongFlash ? '#EF4444' : '#CBD5E1'}; border-radius:14px; padding:14px; display:flex; flex-direction:column; justify-content:space-between; cursor:${!taskADone ? 'pointer' : 'default'}; transition:all 0.2s ease; opacity:${taskADone ? '0.88' : '1'};">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
                <span style="font-size:10.5px; font-weight:800; padding:3px 9px; border-radius:999px; background:#E0F2FE; color:#0369A1;">PROKARYOTIC MODEL</span>
                ${!taskADone ? `<span style="font-size:11px; font-weight:700; color:#64748B;">Click to select</span>` : `<span style="font-size:11px; font-weight:700; color:#0369A1;">Continuous</span>`}
              </div>
              <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
                Typical prokaryotic protein-coding gene
              </div>

              <svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Typical prokaryotic protein-coding gene">
                ${getSvgDefs('m5p')}
                <rect x="0" y="0" width="420" height="155" rx="10" fill="#F8FAFC"/>
                <rect x="14" y="72" width="392" height="8" rx="4" fill="#94A3B8" opacity="0.5"/>

                <!-- Regulatory -->
                <rect x="24" y="46" width="76" height="60" rx="10" fill="url(#m5p-reg)" filter="url(#m5p-shadow)"/>
                <text x="62" y="80" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">Regulatory</text>

                <!-- Continuous Coding Region -->
                <rect x="106" y="46" width="212" height="60" rx="10" fill="url(#m5p-trans)" filter="url(#m5p-shadow)"/>
                <text x="212" y="73" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Continuous Coding</text>
                <text x="212" y="90" text-anchor="middle" font-size="10.5" font-weight="700" fill="#CCFBF1">Uninterrupted region</text>

                <!-- Termination -->
                <rect x="324" y="46" width="72" height="60" rx="10" fill="url(#m5p-term)" filter="url(#m5p-shadow)"/>
                <text x="360" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Term.</text>

                <text x="210" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#0F766E">No intervening introns</text>
              </svg>
            </div>

            <div style="margin-top:10px; font-size:12px; color:#334155; line-height:1.45; background:#F8FAFC; padding:9px 11px; border-radius:9px; border:1px solid #E2E8F0;">
              Many prokaryotic protein-coding genes have continuous coding regions.
              ${isBridge ? `<div style="color:#0D7C7B; margin-top:3px;">Nhiều gene mã hóa protein ở sinh vật nhân sơ có vùng mã hóa liên tục.</div>` : ''}
            </div>
          </div>

          <!-- RIGHT PANEL: EUKARYOTIC -->
          <div class="gsg-m5-panel ${taskADone ? 'gsg-m5-active' : ''}"
               data-lab-action="${!taskADone ? 'm5-choose-euk' : ''}"
               role="${!taskADone ? 'button' : 'region'}"
               tabindex="${!taskADone ? '0' : '-1'}"
               style="background:#FFFFFF; border:2px solid ${taskADone ? '#0D9488' : '#CBD5E1'}; border-radius:14px; padding:14px; display:flex; flex-direction:column; justify-content:space-between; cursor:${!taskADone ? 'pointer' : 'default'}; box-shadow:${taskADone ? '0 0 0 3px rgba(13,148,136,0.16)' : 'none'}; transition:all 0.2s ease;">
            <div>
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; margin-bottom:8px;">
                <span style="font-size:10.5px; font-weight:800; padding:3px 9px; border-radius:999px; background:#F3E8FF; color:#6D28D9;">EUKARYOTIC MODEL</span>
                ${!taskADone
                  ? `<span style="font-size:11px; font-weight:700; color:#64748B;">Click to select</span>`
                  : `<span style="font-size:11px; font-weight:800; color:#059669;">✓ Contains Introns</span>`}
              </div>
              <div style="font-size:14.5px; font-weight:800; color:#0F172A; margin-bottom:10px;">
                Typical eukaryotic protein-coding gene
              </div>

              <svg viewBox="0 0 420 155" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Typical eukaryotic protein-coding gene with Exon and Intron targets">
                ${getSvgDefs('m5e')}
                <rect x="0" y="0" width="420" height="155" rx="10" fill="${taskADone ? '#F0FDFA' : '#F8FAFC'}"/>
                <rect x="14" y="72" width="392" height="8" rx="4" fill="#94A3B8" opacity="0.5"/>

                <!-- Regulatory -->
                <rect x="20" y="46" width="66" height="60" rx="10" fill="url(#m5e-reg)" filter="url(#m5e-shadow)"/>
                <text x="53" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Reg.</text>

                <!-- EXON 1 SLOT -->
                <g data-lab-slot="${taskADone && !lab.eukExon1 ? 'euk-exon1' : ''}" style="cursor:${taskADone && !lab.eukExon1 ? 'pointer' : 'default'};">
                  ${lab.eukExon1 ? `
                    <g class="${lab.lastSnapped === 'euk-exon1' ? 'gsg-snap-in' : ''}">
                      <rect x="92" y="46" width="76" height="60" rx="10" fill="url(#m5e-trans)" filter="url(#m5e-shadow)"/>
                      <text x="130" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Exon 1</text>
                      <text x="130" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#CCFBF1">Retained</text>
                    </g>
                  ` : `
                    <rect x="92" y="46" width="76" height="60" rx="10"
                          class="${taskADone ? 'gsg-slot-active' : ''}"
                          fill="${taskADone ? '#CCFBF1' : '#E2E8F0'}"
                          stroke="${taskADone ? '#0D9488' : '#94A3B8'}"
                          stroke-width="${taskADone ? '2.2' : '1.5'}"/>
                    <text x="130" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="${taskADone ? '#0F766E' : '#475569'}">
                      ${taskADone ? 'Drop Label' : 'Segment 1'}
                    </text>
                  `}
                </g>

                <!-- INTRON SLOT -->
                <g data-lab-slot="${taskADone && !lab.eukIntron1 ? 'euk-intron1' : ''}" style="cursor:${taskADone && !lab.eukIntron1 ? 'pointer' : 'default'};">
                  ${lab.eukIntron1 ? `
                    <g class="${lab.lastSnapped === 'euk-intron1' ? 'gsg-snap-in' : ''}">
                      <rect x="174" y="52" width="72" height="48" rx="10" fill="url(#m5e-intron)" filter="url(#m5e-shadow)"/>
                      <text x="210" y="75" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Intron</text>
                      <text x="210" y="90" text-anchor="middle" font-size="9.5" font-weight="700" fill="#EDE9FE">Removed</text>
                    </g>
                  ` : `
                    <rect x="174" y="52" width="72" height="48" rx="10"
                          class="${taskADone ? 'gsg-slot-active' : ''}"
                          fill="${taskADone ? '#EDE9FE' : '#DDD6FE'}"
                          stroke="${taskADone ? '#7C3AED' : '#8B5CF6'}"
                          stroke-width="${taskADone ? '2.2' : '1.5'}"/>
                    <text x="210" y="79" text-anchor="middle" font-size="10.5" font-weight="800" fill="${taskADone ? '#6D28D9' : '#5B21B6'}">
                      ${taskADone ? 'Drop Label' : 'Intervening'}
                    </text>
                  `}
                </g>

                <!-- EXON 2 SLOT -->
                <g data-lab-slot="${taskADone && !lab.eukExon2 ? 'euk-exon2' : ''}" style="cursor:${taskADone && !lab.eukExon2 ? 'pointer' : 'default'};">
                  ${lab.eukExon2 ? `
                    <g class="${lab.lastSnapped === 'euk-exon2' ? 'gsg-snap-in' : ''}">
                      <rect x="252" y="46" width="76" height="60" rx="10" fill="url(#m5e-trans)" filter="url(#m5e-shadow)"/>
                      <text x="290" y="74" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Exon 2</text>
                      <text x="290" y="91" text-anchor="middle" font-size="9.5" font-weight="700" fill="#CCFBF1">Retained</text>
                    </g>
                  ` : `
                    <rect x="252" y="46" width="76" height="60" rx="10"
                          class="${taskADone ? 'gsg-slot-active' : ''}"
                          fill="${taskADone ? '#CCFBF1' : '#E2E8F0'}"
                          stroke="${taskADone ? '#0D9488' : '#94A3B8'}"
                          stroke-width="${taskADone ? '2.2' : '1.5'}"/>
                    <text x="290" y="79" text-anchor="middle" font-size="11" font-weight="800" fill="${taskADone ? '#0F766E' : '#475569'}">
                      ${taskADone ? 'Drop Label' : 'Segment 2'}
                    </text>
                  `}
                </g>

                <!-- Termination -->
                <rect x="334" y="46" width="66" height="60" rx="10" fill="url(#m5e-term)" filter="url(#m5e-shadow)"/>
                <text x="367" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">Term.</text>

                <!-- Splicing join arc once all 3 labeled -->
                ${allLabeled ? `
                  <path d="M 130 44 Q 210 10 290 44" fill="none" stroke="#059669" stroke-width="2.5"/>
                  <text x="210" y="21" text-anchor="middle" font-size="10.5" font-weight="800" fill="#059669">Exons joined in mature RNA</text>
                ` : ''}

                <text x="210" y="136" text-anchor="middle" font-size="11" font-weight="700" fill="#6D28D9">
                  ${allLabeled ? 'Split architecture: Exon — Intron — Exon' : (taskADone ? 'Place Exon on outer blocks and Intron in the middle' : 'Split segments with intervening region')}
                </text>
              </svg>
            </div>

            <div style="margin-top:10px; font-size:12px; color:#334155; line-height:1.45; background:#F5F3FF; padding:9px 11px; border-radius:9px; border:1px solid #DDD6FE;">
              Many eukaryotic genes contain exons interrupted by introns.
              ${isBridge ? `<div style="color:#6D28D9; margin-top:3px;">Nhiều gene ở sinh vật nhân thực chứa các exon bị gián đoạn bởi intron.</div>` : ''}
            </div>
          </div>

        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // MISSION 6 SCENE — FROM GENE TO GENOME (4-level interactive zoom-out + hierarchy)
  // Plus dedicated Final Complete Gene-to-Genome Model view after Mission 6 completes
  // --------------------------------------------------------------------------
  function renderFinalModelView(isBridge) {
    return `
      <div class="gsg-zoom-reveal" style="width:100%; padding:14px 18px 54px; box-sizing:border-box;">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:10px;">
          <div style="display:flex; align-items:center; gap:8px;">
            <span style="background:#059669; color:#FFFFFF; font-size:11px; font-weight:800; padding:4px 10px; border-radius:999px;">✓ LAB COMPLETE</span>
            <strong style="font-size:15px; color:#0F172A;">Final Model: Gene Structure &amp; Genome Hierarchy</strong>
          </div>
          <button type="button" class="btn btn-secondary btn-sm" data-lab-action="m6-toggle-final">
            🔭 Back to Zoom-Out Explorer
          </button>
        </div>

        <svg viewBox="0 0 900 320" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Final complete Gene to Genome model summary">
          ${getSvgDefs('fin')}
          <rect x="0" y="0" width="900" height="320" rx="14" fill="url(#fin-bg)"/>

          <!-- TOP BAND: Complete 3-Part Gene Model -->
          <text x="32" y="30" font-size="11.5" font-weight="800" fill="#0F766E" letter-spacing="0.4">1. GENERAL GENE ARCHITECTURE</text>
          <rect x="32" y="42" width="836" height="92" rx="14" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="1.5" filter="url(#fin-shadow)"/>
          <rect x="52" y="60" width="196" height="56" rx="11" fill="url(#fin-reg)"/>
          <text x="150" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">Regulatory Region</text>
          <text x="150" y="103" text-anchor="middle" font-size="10.5" font-weight="600" fill="#FEF3C7">Controls start</text>

          <polygon points="258,88 272,81 272,95" fill="#0D9488" transform="rotate(180 265 88)"/>

          <rect x="282" y="60" width="356" height="56" rx="11" fill="url(#fin-trans)"/>
          <text x="460" y="86" text-anchor="middle" font-size="13.5" font-weight="800" fill="#FFFFFF">Transcribed Region</text>
          <text x="460" y="103" text-anchor="middle" font-size="10.5" font-weight="600" fill="#CCFBF1">Copied into an RNA transcript</text>

          <polygon points="648,88 662,81 662,95" fill="#0D9488" transform="rotate(180 655 88)"/>

          <rect x="672" y="60" width="176" height="56" rx="11" fill="url(#fin-term)"/>
          <text x="760" y="86" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">Termination Region</text>
          <text x="760" y="103" text-anchor="middle" font-size="10.5" font-weight="600" fill="#FEE2E2">Signals stop</text>

          <!-- BOTTOM BAND: Biological Scale Hierarchy (Gene → DNA → Chromosome → Genome) -->
          <text x="32" y="164" font-size="11.5" font-weight="800" fill="#0F766E" letter-spacing="0.4">2. BIOLOGICAL HIERARCHY: GENE → CHROMOSOME → GENOME</text>

          <!-- Card 1: Gene -->
          <rect x="32" y="176" width="186" height="118" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.5" filter="url(#fin-shadow)"/>
          <rect x="52" y="198" width="42" height="24" rx="5" fill="url(#fin-reg)"/>
          <rect x="98" y="198" width="62" height="24" rx="5" fill="url(#fin-trans)"/>
          <rect x="164" y="198" width="34" height="24" rx="5" fill="url(#fin-term)"/>
          <text x="125" y="250" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">1. Gene</text>
          <text x="125" y="270" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Functional DNA unit</text>

          <text x="234" y="238" text-anchor="middle" font-size="22" font-weight="800" fill="#0D9488">→</text>

          <!-- Card 2: DNA Molecule -->
          <rect x="250" y="176" width="186" height="118" rx="14" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1.5" filter="url(#fin-shadow)"/>
          <rect x="268" y="204" width="150" height="10" rx="5" fill="#64748B"/>
          <rect x="282" y="198" width="30" height="22" rx="5" fill="url(#fin-trans)"/>
          <rect x="326" y="198" width="34" height="22" rx="5" fill="url(#fin-reg)"/>
          <rect x="374" y="198" width="28" height="22" rx="5" fill="url(#fin-intron)"/>
          <text x="343" y="250" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">2. DNA Molecule</text>
          <text x="343" y="270" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Carries many genes</text>

          <text x="452" y="238" text-anchor="middle" font-size="22" font-weight="800" fill="#0D9488">→</text>

          <!-- Card 3: Chromosome -->
          <rect x="468" y="176" width="186" height="118" rx="14" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.5" filter="url(#fin-shadow)"/>
          <path d="M 544 190 C 544 214 556 218 561 218 C 566 218 578 214 578 190" fill="none" stroke="url(#fin-chr)" stroke-width="10" stroke-linecap="round"/>
          <path d="M 544 236 C 544 218 556 218 561 218 C 566 218 578 218 578 236" fill="none" stroke="url(#fin-chr)" stroke-width="10" stroke-linecap="round"/>
          <circle cx="561" cy="214" r="5" fill="#F59E0B"/>
          <text x="561" y="254" text-anchor="middle" font-size="14" font-weight="800" fill="#0F172A">3. Chromosome</text>
          <text x="561" y="272" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">Packaged DNA + proteins</text>

          <text x="670" y="238" text-anchor="middle" font-size="22" font-weight="800" fill="#0D9488">→</text>

          <!-- Card 4: Genome -->
          <rect x="686" y="176" width="182" height="118" rx="14" fill="#ECFDF5" stroke="#10B981" stroke-width="2" filter="url(#fin-shadow)"/>
          <circle cx="777" cy="210" r="24" fill="#CCFBF1" stroke="#0D9488" stroke-width="2"/>
          <line x1="766" y1="200" x2="772" y2="218" stroke="#0F766E" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="777" y1="196" x2="777" y2="222" stroke="#D97706" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="788" y1="202" x2="784" y2="218" stroke="#7C3AED" stroke-width="3.5" stroke-linecap="round"/>
          <text x="777" y="254" text-anchor="middle" font-size="14" font-weight="800" fill="#065F46">4. Genome</text>
          <text x="777" y="272" text-anchor="middle" font-size="10.5" font-weight="700" fill="#047857">Complete genetic set</text>
        </svg>

        ${isBridge ? `<div style="margin-top:6px; text-align:center; font-size:12.5px; color:#0F766E; font-weight:600;">Mô hình hoàn chỉnh: Gene (3 vùng) → Phân tử DNA → Nhiễm sắc thể → Hệ gene (toàn bộ vật chất di truyền).</div>` : ''}
      </div>
    `;
  }

  function renderMission6Scene(isBridge) {
    if (lab.showFinalModel && lab.m6HierarchySolved) {
      return renderFinalModelView(isBridge);
    }

    var curLevel = ZOOM_LEVELS[lab.m6Level - 1] || ZOOM_LEVELS[0];
    var allLevelsExplored = lab.m6Visited[1] && lab.m6Visited[2] && lab.m6Visited[3] && lab.m6Visited[4];
    var showHierarchyCheck = allLevelsExplored || lab.m6Level === 4;

    var scaleSvgInner = '';
    if (lab.m6Level === 1) {
      // LEVEL 1: GENE
      scaleSvgInner = `
        <g class="gsg-zoom-reveal">
          <rect x="66" y="110" width="768" height="10" rx="5" fill="#94A3B8" opacity="0.45"/>
          <rect x="130" y="72" width="166" height="86" rx="14" fill="url(#m6-reg)" filter="url(#m6-shadow)"/>
          <text x="213" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">Regulatory</text>
          <text x="213" y="133" text-anchor="middle" font-size="11" font-weight="600" fill="#FEF3C7">Start control</text>

          <rect x="306" y="72" width="300" height="86" rx="14" fill="url(#m6-trans)" filter="url(#m6-shadow)"/>
          <text x="456" y="114" text-anchor="middle" font-size="15" font-weight="800" fill="#FFFFFF">Transcribed Region</text>
          <text x="456" y="133" text-anchor="middle" font-size="11" font-weight="600" fill="#CCFBF1">1 functional gene</text>

          <rect x="616" y="72" width="154" height="86" rx="14" fill="url(#m6-term)" filter="url(#m6-shadow)"/>
          <text x="693" y="114" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF">Termination</text>
          <text x="693" y="133" text-anchor="middle" font-size="11" font-weight="600" fill="#FEE2E2">Stop signal</text>

          <rect x="372" y="22" width="156" height="26" rx="13" fill="#0D9488"/>
          <text x="450" y="39" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">LEVEL 1 · GENE</text>
        </g>
      `;
    } else if (lab.m6Level === 2) {
      // LEVEL 2: DNA MOLECULE (Multiple genes along one DNA strand)
      scaleSvgInner = `
        <g class="gsg-zoom-reveal">
          <rect x="52" y="104" width="796" height="10" rx="5" fill="url(#m6-dna-rail)"/>
          <rect x="52" y="132" width="796" height="10" rx="5" fill="url(#m6-dna-rail)"/>
          ${renderHelixBackbone(68, 832, 114, 132, 18, '#94A3B8')}

          <!-- Gene 1 -->
          <rect x="108" y="92" width="136" height="62" rx="11" fill="url(#m6-trans)" filter="url(#m6-shadow)"/>
          <text x="176" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">Gene 1</text>

          <!-- Intergenic spacer -->
          <text x="294" y="176" text-anchor="middle" font-size="10.5" font-weight="700" fill="#64748B">Intergenic DNA</text>

          <!-- Gene 2 (highlighted) -->
          <rect x="344" y="88" width="176" height="70" rx="12" fill="url(#m6-reg)" stroke="#0D9488" stroke-width="2.5" filter="url(#m6-glow)"/>
          <text x="432" y="120" text-anchor="middle" font-size="13.5" font-weight="800" fill="#FFFFFF">Gene 2</text>
          <text x="432" y="138" text-anchor="middle" font-size="10" font-weight="700" fill="#FEF3C7">(Your model)</text>

          <!-- Gene 3 -->
          <rect x="580" y="92" width="128" height="62" rx="11" fill="url(#m6-intron)" filter="url(#m6-shadow)"/>
          <text x="644" y="128" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF">Gene 3</text>

          <!-- Gene 4 -->
          <rect x="742" y="96" width="84" height="54" rx="10" fill="url(#m6-trans)" opacity="0.85"/>
          <text x="784" y="127" text-anchor="middle" font-size="12" font-weight="800" fill="#FFFFFF">Gene 4</text>

          <rect x="352" y="22" width="196" height="26" rx="13" fill="#0284C7"/>
          <text x="450" y="39" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">LEVEL 2 · DNA MOLECULE</text>
        </g>
      `;
    } else if (lab.m6Level === 3) {
      // LEVEL 3: CHROMOSOME (DNA coiled with proteins)
      scaleSvgInner = `
        <g class="gsg-zoom-reveal">
          <!-- Zoom callout line from chromosome locus -->
          <rect x="116" y="76" width="212" height="82" rx="14" fill="#FFFFFF" stroke="#99F6E4" stroke-width="2" filter="url(#m6-shadow)"/>
          <rect x="136" y="102" width="172" height="14" rx="7" fill="url(#m6-dna-rail)"/>
          <rect x="176" y="96" width="76" height="26" rx="6" fill="url(#m6-trans)"/>
          <text x="222" y="143" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E">Coiled DNA + Genes</text>

          <path d="M 328 117 L 474 96" stroke="#0D9488" stroke-width="2.5" stroke-dasharray="5,4"/>

          <!-- 2.5D X-shaped Chromosome -->
          <g filter="url(#m6-shadow)">
            <path d="M 484 54 C 484 112 522 118 540 118 C 558 118 596 112 596 54" fill="none" stroke="url(#m6-chr)" stroke-width="24" stroke-linecap="round"/>
            <path d="M 484 190 C 484 128 522 122 540 122 C 558 122 596 128 596 190" fill="none" stroke="url(#m6-chr)" stroke-width="24" stroke-linecap="round"/>
            <circle cx="540" cy="120" r="12" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3"/>
            <!-- Highlighted gene band on chromatid -->
            <rect x="476" y="88" width="24" height="11" rx="4" fill="#FCD34D"/>
          </g>

          <rect x="642" y="84" width="194" height="68" rx="12" fill="#F0FDFA" stroke="#99F6E4"/>
          <text x="739" y="112" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F766E">1 Chromosome</text>
          <text x="739" y="133" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">Hundreds to thousands</text>
          <text x="739" y="147" text-anchor="middle" font-size="11" font-weight="600" fill="#334155">of genes packaged together</text>

          <rect x="358" y="16" width="184" height="26" rx="13" fill="#7C3AED"/>
          <text x="450" y="33" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">LEVEL 3 · CHROMOSOME</text>
        </g>
      `;
    } else {
      // LEVEL 4: GENOME (Complete genetic material inside cell nucleus + organelle DNA)
      scaleSvgInner = `
        <g class="gsg-zoom-reveal">
          <!-- Outer Cell Envelope -->
          <ellipse cx="450" cy="126" rx="344" ry="86" fill="#F0FDF4" stroke="#86EFAC" stroke-width="2.5"/>
          <!-- Nucleus containing complete chromosome set -->
          <ellipse cx="404" cy="126" rx="176" ry="66" fill="#ECFEFF" stroke="#0D9488" stroke-width="2.5" filter="url(#m6-glow)"/>
          <text x="404" y="79" text-anchor="middle" font-size="10.5" font-weight="800" fill="#0F766E">NUCLEAR CHROMOSOME SET</text>

          <!-- Multiple distinct chromosome pairs inside nucleus -->
          <g stroke-linecap="round">
            <line x1="296" y1="98" x2="306" y2="152" stroke="#0D9488" stroke-width="8"/>
            <line x1="316" y1="98" x2="306" y2="152" stroke="#14B8A6" stroke-width="8"/>

            <line x1="354" y1="94" x2="362" y2="156" stroke="#7C3AED" stroke-width="8"/>
            <line x1="372" y1="94" x2="364" y2="156" stroke="#8B5CF6" stroke-width="8"/>

            <line x1="412" y1="100" x2="420" y2="150" stroke="#D97706" stroke-width="8"/>
            <line x1="430" y1="100" x2="422" y2="150" stroke="#F59E0B" stroke-width="8"/>

            <line x1="468" y1="104" x2="474" y2="146" stroke="#0284C7" stroke-width="7"/>
            <line x1="484" y1="104" x2="478" y2="146" stroke="#38BDF8" stroke-width="7"/>

            <line x1="516" y1="108" x2="520" y2="142" stroke="#DC2626" stroke-width="7"/>
            <line x1="530" y1="108" x2="526" y2="142" stroke="#F87171" stroke-width="7"/>
          </g>

          <!-- Organelle DNA (Mitochondrion) -->
          <ellipse cx="672" cy="126" rx="74" ry="36" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2" filter="url(#m6-shadow)"/>
          <circle cx="672" cy="126" r="15" fill="none" stroke="#D97706" stroke-width="3"/>
          <text x="672" y="176" text-anchor="middle" font-size="10.5" font-weight="800" fill="#B45309">+ Organelle DNA</text>

          <rect x="366" y="14" width="168" height="26" rx="13" fill="#059669"/>
          <text x="450" y="31" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFFFFF">LEVEL 4 · GENOME</text>
        </g>
      `;
    }

    return `
      <div style="width:100%; padding:14px 16px 52px; box-sizing:border-box;">
        <!-- 4-Level Interactive Zoom-Out Bar -->
        <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            ${ZOOM_LEVELS.map(function(z) {
              var isCur = lab.m6Level === z.level;
              var isSeen = !!lab.m6Visited[z.level];
              return `
                <button type="button"
                        data-lab-action="m6-level-${z.level}"
                        style="padding:6px 12px; border-radius:999px; font-size:12px; font-weight:800; cursor:pointer; transition:all 0.15s ease; border:1.5px solid ${isCur ? '#0D7C7B' : (isSeen ? '#86EFAC' : '#CBD5E1')}; background:${isCur ? '#0D7C7B' : (isSeen ? '#ECFDF5' : '#FFFFFF')}; color:${isCur ? '#FFFFFF' : (isSeen ? '#065F46' : '#475569')};">
                  ${isSeen && !isCur ? '✓ ' : ''}${z.level}. ${z.label}
                </button>
              `;
            }).join('<span style="color:#94A3B8; font-weight:800;">→</span>')}
          </div>

          <div style="display:flex; gap:6px;">
            ${lab.m6Level < 4 ? `
              <button type="button" class="btn btn-primary btn-sm" data-lab-action="m6-zoom-out">
                Zoom Out →
              </button>
            ` : (lab.m6HierarchySolved ? `
              <button type="button" class="btn btn-primary btn-sm" data-lab-action="m6-toggle-final">
                ✨ View Final Model
              </button>
            ` : '')}
          </div>
        </div>

        <!-- Animated 2.5D Scale Visual -->
        <svg viewBox="0 0 900 226" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Zoom scale level ${curLevel.label}">
          ${getSvgDefs('m6')}
          <rect x="0" y="0" width="900" height="226" rx="12" fill="url(#m6-bg)"/>
          ${scaleSvgInner}
        </svg>

        <!-- Single concise 1-sentence explanation for current zoom level -->
        <div style="margin-top:10px; padding:10px 14px; border-radius:10px; background:#F0FDFA; border:1px solid #99F6E4; text-align:center;">
          <div style="font-size:13.5px; font-weight:700; color:#0F172A;">${curLevel.caption}</div>
          ${isBridge ? `<div style="font-size:12px; color:#0D7C7B; margin-top:3px;">${curLevel.captionVi}</div>` : ''}
        </div>

        <!-- End-of-Mission Hierarchy Choice (Unlocks once learner reaches Genome level) -->
        ${showHierarchyCheck ? `
          <div class="gsg-zoom-reveal" style="margin-top:12px; padding:12px 14px; border-radius:12px; background:#FFFFFF; border:2px solid ${lab.m6HierarchySolved ? '#10B981' : '#0D9488'};">
            <div style="font-size:12.5px; font-weight:800; color:#0F172A; margin-bottom:8px;">
              ${lab.m6HierarchySolved ? '✓ Biological Hierarchy Confirmed:' : 'Final Check — Select the correct hierarchy (smallest → largest):'}
              ${isBridge && !lab.m6HierarchySolved ? `<span style="font-weight:600; color:#0D7C7B; margin-left:6px;">(Chọn đúng thứ tự từ nhỏ đến lớn)</span>` : ''}
            </div>
            <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:8px;">
              ${HIERARCHY_OPTIONS.map(function(opt) {
                var isSelectedCorrect = lab.m6HierarchySolved && opt.correct;
                var isSelectedWrong = lab.m6WrongOption === opt.id;
                return `
                  <button type="button"
                          data-lab-action="m6-hierarchy-${opt.id}"
                          style="padding:10px 12px; border-radius:10px; font-size:12.5px; font-weight:800; cursor:pointer; transition:all 0.15s ease; border:2px solid ${isSelectedCorrect ? '#10B981' : (isSelectedWrong ? '#EF4444' : '#CBD5E1')}; background:${isSelectedCorrect ? '#ECFDF5' : (isSelectedWrong ? '#FEF2F2' : '#F8FAFC')}; color:${isSelectedCorrect ? '#065F46' : (isSelectedWrong ? '#991B1B' : '#1E293B')};">
                    ${isSelectedCorrect ? '✓ ' : ''}${opt.label}
                  </button>
                `;
              }).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderMissionScene(missionId, isBridge) {
    if (missionId === 1) return renderMission1Scene();
    if (missionId === 2 || missionId === 3 || missionId === 4) return renderGeneBuilderScene(missionId);
    if (missionId === 5) return renderMission5Scene(isBridge);
    return renderMission6Scene(isBridge);
  }

  // --------------------------------------------------------------------------
  // RIGHT SIDEBAR — TOOLKIT ONLY WHEN NEEDED, OTHERWISE MISSION GUIDE (§8 & §9)
  // --------------------------------------------------------------------------
  function renderRightSidebar(curMission, isBridge) {
    // Mission 5 shows Mission Guide during Task A, then Exon/Intron Toolkit during Task B
    var showTools = false;
    if (curMission.id === 2 || curMission.id === 3 || curMission.id === 4) {
      showTools = true;
    } else if (curMission.id === 5 && lab.m5Choice === 'eukaryotic') {
      showTools = true;
    }

    if (!showTools) {
      var g = curMission.guide;
      var stepAText = curMission.id === 5
        ? 'Click the gene model (Left or Right) that contains introns.'
        : g.whatToDo;
      var stepATextVi = curMission.id === 5
        ? 'Nhấp vào mô hình gene (Trái hoặc Phải) có chứa intron.'
        : g.whatToDoVi;

      return `
        <div class="v2-tool-tray-card" style="padding:16px;">
          <div class="v2-tray-header" style="margin-bottom:12px;">
            <div class="v2-tray-title" style="color:#0F766E;">MISSION GUIDE</div>
            <div class="v2-tray-subtitle">${isBridge ? 'Hướng dẫn nhiệm vụ' : 'Mission ' + curMission.id + ' of ' + MISSIONS.length}</div>
          </div>

          <div style="display:flex; flex-direction:column; gap:12px;">
            <div style="padding:10px 12px; border-radius:10px; background:#F0FDFA; border:1px solid #CCFBF1;">
              <div style="font-size:10.5px; font-weight:800; color:#0F766E; text-transform:uppercase; letter-spacing:0.4px; margin-bottom:4px;">What to do</div>
              <div style="font-size:12.5px; color:#0F172A; font-weight:600; line-height:1.45;">${stepAText}</div>
              ${isBridge ? `<div style="font-size:11.5px; color:#0D7C7B; margin-top:3px;">${stepATextVi}</div>` : ''}
            </div>

            <div style="padding:10px 12px; border-radius:10px; background:#F8FAFC; border:1px solid #E2E8F0;">
              <div style="font-size:10.5px; font-weight:800; color:#475569; text-transform:uppercase; letter-spacing:0.4px; margin-bottom:4px;">What to look for</div>
              <div style="font-size:12.5px; color:#334155; line-height:1.45;">${g.lookFor}</div>
              ${isBridge ? `<div style="font-size:11.5px; color:#64748B; margin-top:3px;">${g.lookForVi}</div>` : ''}
            </div>

            <div style="padding:10px 12px; border-radius:10px; background:#FFFBEB; border:1px solid #FDE68A;">
              <div style="display:flex; justify-content:space-between; align-items:center; gap:6px;">
                <span style="font-size:10.5px; font-weight:800; color:#B45309; text-transform:uppercase; letter-spacing:0.4px;">💡 Hint</span>
                <button type="button" data-lab-action="toggle-guide-hint" style="background:#FFFFFF; border:1px solid #FCD34D; border-radius:6px; padding:2px 8px; font-size:11px; font-weight:700; color:#B45309; cursor:pointer;">
                  ${lab.showGuideHint ? 'Hide' : 'Show Hint'}
                </button>
              </div>
              ${lab.showGuideHint ? `
                <div style="font-size:12px; color:#92400E; margin-top:6px; line-height:1.45;">${g.hint}</div>
                ${isBridge ? `<div style="font-size:11.5px; color:#B45309; margin-top:3px;">${g.hintVi}</div>` : ''}
              ` : `
                <div style="font-size:11.5px; color:#92400E; margin-top:4px; opacity:0.85;">Click “Show Hint” if you need a clue.</div>
              `}
            </div>
          </div>
        </div>
      `;
    }

    // Active drag/drop tool tray (ONLY the 1 tool for M2/M3/M4, or 2 labels for M5 Task B)
    var isToolPlaced = function(toolId) {
      if (toolId === 'regulatoryRegion') return lab.placedRegulatory;
      if (toolId === 'transcribedRegion') return lab.placedTranscribed;
      if (toolId === 'terminationRegion') return lab.placedTermination;
      if (toolId === 'exonLabel') return lab.eukExon1 && lab.eukExon2;
      if (toolId === 'intronLabel') return lab.eukIntron1;
      return false;
    };

    return `
      <div class="v2-tool-tray-card" style="padding:16px;">
        <div class="v2-tray-header" style="margin-bottom:10px;">
          <div class="v2-tray-title" style="color:#0F766E;">
            ${curMission.id === 5 ? 'EUKARYOTIC LABELS' : 'MISSION ' + curMission.id + ' TOOL'}
          </div>
          <div class="v2-tray-subtitle">
            ${isBridge ? 'Kéo thả hoặc nhấp chọn rồi nhấp vào ô sáng' : 'Drag to slot, or click tool → click slot'}
          </div>
        </div>

        <div class="v2-tool-list" style="display:flex; flex-direction:column; gap:10px;">
          ${curMission.tools.map(function(tool) {
            var placed = isToolPlaced(tool.id);
            var isSel = lab.selectedTool === tool.id && !placed;
            return `
              <div class="gsg-lab-tool-card ${isSel ? 'is-selected' : ''} ${placed ? 'is-placed' : ''}"
                   draggable="${placed ? 'false' : 'true'}"
                   data-lab-tool="${tool.id}"
                   role="button"
                   tabindex="${placed ? '-1' : '0'}"
                   aria-label="${tool.name}"
                   style="border:2px solid ${placed ? '#86EFAC' : (isSel ? tool.color : '#CBD5E1')}; background:${placed ? '#ECFDF5' : (isSel ? tool.bgSoft : '#FFFFFF')}; border-radius:12px; padding:12px; cursor:${placed ? 'default' : 'grab'}; opacity:${placed ? '0.82' : '1'}; box-shadow:${isSel ? '0 0 0 3px rgba(13,148,136,0.18)' : 'none'}; transition:all 0.15s ease;">
                <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:5px;">
                  <span style="font-size:18px;">${tool.icon}</span>
                  <span style="font-size:10px; font-weight:800; color:#FFFFFF; background:${placed ? '#059669' : tool.color}; padding:2px 8px; border-radius:10px;">
                    ${placed ? '✓ PLACED' : (isSel ? 'SELECTED' : tool.badge)}
                  </span>
                </div>
                <div style="font-size:14px; font-weight:800; color:#0F172A;">${tool.name}</div>
                ${isBridge ? `<div style="font-size:12px; font-weight:600; color:#0D7C7B;">${tool.nameVi}</div>` : ''}
                <div style="font-size:11.5px; color:#475569; margin-top:4px; line-height:1.4;">${tool.role}</div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Compact Hint toggle inside Tool Tray -->
        <div class="gsg-secondary-tip" style="margin-top:12px; padding-top:10px; border-top:1px solid #E2E8F0;">
          <button type="button" data-lab-action="toggle-guide-hint" style="width:100%; background:#FFFBEB; border:1px solid #FDE68A; border-radius:8px; padding:6px 10px; font-size:11.5px; font-weight:700; color:#B45309; cursor:pointer; text-align:left;">
            💡 ${lab.showGuideHint ? 'Hide Hint' : 'Need a Hint?'}
          </button>
          ${lab.showGuideHint ? `
            <div style="margin-top:6px; font-size:11.5px; color:#92400E; line-height:1.45;">
              ${curMission.guide.hint}
              ${isBridge ? `<div style="margin-top:2px;">${curMission.guide.hintVi}</div>` : ''}
            </div>
          ` : ''}
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // RENDER FULL VISUAL LAB UI SHELL (Shared DNA Visual Lab V2 Shell)
  // --------------------------------------------------------------------------
  function renderVisualLabHtml(topicState, mode, isReview) {
    hydrateFromTopicState(topicState, isReview);

    var isBridge = mode === 'bridge';
    var curMission = MISSIONS.find(function(m) { return m.id === lab.currentMission; }) || MISSIONS[0];
    var totalMissions = MISSIONS.length;
    var isCurrentDone = isMissionComplete(curMission.id);
    var allDone = lab.completedMissions.length >= totalMissions;

    // Single unambiguous instruction per mission (for Mission 5, dynamically reflects Step 1 vs Step 2)
    var activeInstruction = curMission.instruction;
    var activeInstructionVi = curMission.instructionVi;
    var activeActionBadge = isBridge ? curMission.actionBadgeVi : curMission.actionBadge;
    if (curMission.id === 5) {
      if (lab.m5Choice !== 'eukaryotic') {
        activeInstruction = 'Choose which model contains introns.';
        activeInstructionVi = 'Chọn mô hình gene có chứa intron.';
        activeActionBadge = isBridge ? '👆 Nhấp chọn mô hình' : '👆 Click a model';
      } else {
        activeInstruction = 'Drag Exon and Intron labels onto the eukaryotic model.';
        activeInstructionVi = 'Kéo nhãn Exon và Intron vào mô hình gene nhân thực.';
        activeActionBadge = isBridge ? '✋ Gắn nhãn Exon & Intron' : '✋ Label Exon & Intron';
      }
    }

    var sceneHtml = renderMissionScene(curMission.id, isBridge);

    return `
      <div class="v2-lab-container ${lab.isFullscreen ? 'is-fullscreen' : ''} ${allDone ? 'is-completed' : ''}" id="gsg-visual-lab-root">
        <!-- 1. COMPACT LAB HEADER -->
        <header class="v2-lab-header">
          <div class="v2-header-left">
            <div class="v2-stepper-dots" aria-label="Mission progress">
              ${MISSIONS.map(function(m) {
                var isDone = isMissionComplete(m.id);
                var isActive = lab.currentMission === m.id;
                var maxDone = lab.completedMissions.length > 0 ? Math.max.apply(null, lab.completedMissions) : 0;
                var isUnlocked = isDone || isActive || m.id <= maxDone + 1;
                var cls = 'v2-step-dot' + (isActive ? ' is-active' : '') + (isDone ? ' is-done' : '') + (!isUnlocked ? ' is-locked' : '');
                return `
                  <div class="${cls}" data-lab-mission="${m.id}" role="button" tabindex="${isUnlocked ? '0' : '-1'}" title="Mission ${m.id}: ${m.name}">
                    ${isDone ? '✓' : m.id}
                  </div>
                `;
              }).join('')}
            </div>
            <div class="v2-header-titles">
              <div class="v2-mission-tag">MISSION ${curMission.id} OF ${totalMissions}</div>
              <h1 class="v2-mission-title">${curMission.name}</h1>
              ${isBridge ? `<div class="v2-mission-sub-vi">${curMission.nameVi}</div>` : ''}
            </div>
          </div>

          <div class="v2-header-right">
            ${allDone ? `
              <button type="button" class="btn-v2-header-action" data-lab-action="replay-lab" title="Replay all 6 missions from scratch">
                🔄 Replay
              </button>
            ` : ''}
            <button type="button" class="btn-v2-header-action" data-lab-action="toggle-science-modal" title="Optional Science Lock Reference">
              📋 Science Check
            </button>
            <button type="button" class="btn-v2-header-action btn-v2-fullscreen" data-lab-action="toggle-fullscreen">
              ${lab.isFullscreen ? '✕ Exit Fullscreen' : '⛶ Fullscreen'}
            </button>
          </div>
        </header>

        <!-- 2. MAIN WORKSPACE GRID -->
        <div class="v2-lab-grid">
          <div class="v2-scene-col">
            <div class="v2-scene-card">
              <!-- SINGLE UNIFIED INSTRUCTION BAR -->
              <div class="v2-scene-goal-bar">
                <div class="v2-goal-text" style="font-size:14px;">
                  <strong>TASK:</strong> ${activeInstruction}
                  ${isBridge ? `<span class="v2-goal-vi">(${activeInstructionVi})</span>` : ''}
                </div>
                <div class="v2-action-pill">
                  ${activeActionBadge}
                </div>
              </div>

              <!-- SCIENTIFIC SCENE CANVAS -->
              <div class="v2-canvas-container ${lab.zoomLevel === 115 ? 'zoom-115' : (lab.zoomLevel === 130 ? 'zoom-130' : '')}">
                ${sceneHtml}

                <div class="v2-floating-controls">
                  <div class="v2-zoom-group">
                    <button type="button" class="v2-zoom-btn" data-lab-action="zoom-out" title="Zoom Out">−</button>
                    <button type="button" class="v2-zoom-btn" data-lab-action="zoom-reset" title="Reset Zoom">${lab.zoomLevel}%</button>
                    <button type="button" class="v2-zoom-btn" data-lab-action="zoom-in" title="Zoom In">+</button>
                  </div>
                  <button type="button" class="btn-v2-legend-toggle ${lab.isLegendOpen ? 'is-open' : ''}" data-lab-action="toggle-legend">
                    Legend ⓘ
                  </button>
                </div>

                <div class="v2-legend-popover ${lab.isLegendOpen ? 'is-open' : 'is-hidden'}">
                  <div class="v2-legend-title">DIAGRAM LEGEND</div>
                  <div class="v2-legend-grid">
                    ${LEGEND_ITEMS.map(function(leg) {
                      return `
                        <div class="v2-legend-item">
                          <span class="v2-legend-swatch" style="background:${leg.color};"></span>
                          <span><strong>${leg.label}</strong> ${isBridge ? `<small>(${leg.labelVi})</small>` : ''}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>

              <!-- SCIENCE FEEDBACK STRIP -->
              ${lab.feedback ? `
                <div class="gsg-lab-feedback-strip" role="status" style="padding:11px 16px; border-radius:10px; font-size:13.5px; font-weight:700; line-height:1.45; ${lab.feedback.type === 'success' ? 'background:#ECFDF5; color:#065F46; border:1px solid #6EE7B7;' : (lab.feedback.type === 'error' ? 'background:#FEF2F2; color:#991B1B; border:1px solid #FCA5A5;' : 'background:#EFF6FF; color:#1E40AF; border:1px solid #BFDBFE;')}">
                  <div>${lab.feedback.textEn}</div>
                  ${isBridge && lab.feedback.textVi ? `<div style="margin-top:3px; font-weight:500; opacity:0.92;">${lab.feedback.textVi}</div>` : ''}
                </div>
              ` : ''}

              <!-- 3. BOTTOM INTERACTION BAR -->
              <footer class="v2-interaction-bar">
                <div class="v2-bar-nav-left">
                  <button type="button" class="btn btn-secondary btn-sm" data-lab-action="prev-mission" ${lab.currentMission <= 1 ? 'disabled' : ''}>
                    ← Prev
                  </button>
                  <button type="button" class="btn btn-secondary btn-sm" data-lab-action="reset-mission">
                    Reset
                  </button>
                </div>

                <div style="font-size:12.5px; font-weight:700; color:#475569;">
                  Mission ${curMission.id} of ${totalMissions} · ${lab.completedMissions.length}/${totalMissions} done
                </div>

                <div style="display:flex; gap:8px; align-items:center;">
                  ${lab.currentMission < totalMissions ? `
                    <button type="button" class="btn btn-primary btn-sm" id="btn-gsg-lab-next" data-lab-action="next-mission" ${!isCurrentDone ? 'disabled' : ''}>
                      Next Mission →
                    </button>
                  ` : `
                    <a href="#/gene-structure-genome/practice${isReview ? '?review=1' : ''}" class="btn btn-primary btn-sm" id="btn-gsg-lab-continue" ${!allDone ? 'aria-disabled="true" style="opacity:0.48; pointer-events:none;"' : ''}>
                      ${isReview ? 'REVIEW PRACTICE & GAMES →' : 'CONTINUE TO PRACTICE & GAMES →'}
                    </a>
                  `}
                </div>
              </footer>
            </div>
          </div>

          <!-- RIGHT SIDEBAR: MISSION GUIDE OR CONTEXTUAL TOOLKIT -->
          <aside class="v2-tool-tray-col">
            ${renderRightSidebar(curMission, isBridge)}
          </aside>
        </div>

        <!-- OPTIONAL SCIENCE CHECK DRAWER (Never required to complete a mission) -->
        ${lab.isScienceModalOpen ? `
          <div class="gsg-science-drawer-backdrop" data-lab-action="toggle-science-modal" style="position:fixed; inset:0; background:rgba(15,23,42,0.42); display:flex; justify-content:flex-end; z-index:2000;">
            <div class="card" onclick="event.stopPropagation()" style="max-width:420px; width:100%; height:100%; border-radius:0; padding:24px; background:#FFFFFF; overflow-y:auto; box-shadow:-8px 0 30px rgba(15,23,42,0.18);">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px;">
                <h3 style="margin:0; font-size:17px; color:#0F766E;">📋 Science Check Reference</h3>
                <button type="button" class="btn btn-outline btn-sm" data-lab-action="toggle-science-modal">✕</button>
              </div>
              <p style="font-size:12.5px; color:#64748B; margin:0 0 14px 0;">Optional biology accuracy reference for your gene model.</p>
              <div style="display:flex; flex-direction:column; gap:10px;">
                ${SCIENCE_RULES.map(function(rule) {
                  return `
                    <div style="padding:11px 13px; border-radius:9px; background:#F0FDFA; border-left:4px solid #0D7C7B;">
                      <strong style="font-size:13px; color:#0F172A;">${rule.title}</strong>
                      <div style="font-size:12.5px; color:#334155; margin-top:3px; line-height:1.45;">${rule.text}</div>
                    </div>
                  `;
                }).join('')}
              </div>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // HANDLE DRAG / CLICK-TO-PLACE INTERACTIONS (Missions 2, 3, 4, 5B)
  // --------------------------------------------------------------------------
  function handleSlotDrop(slotId, toolId, onCompleteStage) {
    if (!slotId) return;

    if (!toolId) {
      lab.feedback = {
        type: 'info',
        textEn: 'Drag the block from the right panel onto the highlighted slot, or click the block first and then click the slot.',
        textVi: 'Kéo khối từ bảng bên phải vào ô đang sáng, hoặc nhấp chọn khối trước rồi nhấp vào ô.'
      };
      return;
    }

    // Mission 2: Regulatory Region
    if (lab.currentMission === 2) {
      if (slotId === 'regulatory' && toolId === 'regulatoryRegion') {
        lab.placedRegulatory = true;
        lab.lastSnapped = 'regulatory';
        lab.selectedTool = null;
        markMissionComplete(2, onCompleteStage);
      } else {
        lab.feedback = {
          type: 'error',
          textEn: 'Place the Regulatory Region at the start of the gene (first glowing slot).',
          textVi: 'Hãy đặt Vùng điều hòa vào vị trí đầu gene (ô sáng đầu tiên).'
        };
      }
      return;
    }

    // Mission 3: Transcribed Region
    if (lab.currentMission === 3) {
      if (slotId === 'transcribed' && toolId === 'transcribedRegion') {
        lab.placedTranscribed = true;
        lab.lastSnapped = 'transcribed';
        lab.selectedTool = null;
        markMissionComplete(3, onCompleteStage);
      } else {
        lab.feedback = {
          type: 'error',
          textEn: 'Place the Transcribed Region in the middle slot right after the Regulatory Region.',
          textVi: 'Hãy đặt Vùng được phiên mã vào ô ở giữa ngay sau Vùng điều hòa.'
        };
      }
      return;
    }

    // Mission 4: Termination Region
    if (lab.currentMission === 4) {
      if (slotId === 'termination' && toolId === 'terminationRegion') {
        lab.placedTermination = true;
        lab.lastSnapped = 'termination';
        lab.selectedTool = null;
        markMissionComplete(4, onCompleteStage);
      } else {
        lab.feedback = {
          type: 'error',
          textEn: 'Place the Termination Region at the downstream end of the gene.',
          textVi: 'Hãy đặt Vùng kết thúc vào vị trí cuối gene.'
        };
      }
      return;
    }

    // Mission 5 Task B: Exon & Intron labels on Eukaryotic model
    if (lab.currentMission === 5 && lab.m5Choice === 'eukaryotic') {
      if (slotId === 'euk-exon1' || slotId === 'euk-exon2') {
        if (toolId === 'exonLabel') {
          if (slotId === 'euk-exon1') lab.eukExon1 = true;
          if (slotId === 'euk-exon2') lab.eukExon2 = true;
          lab.lastSnapped = slotId;
          lab.selectedTool = null;
          if (lab.eukExon1 && lab.eukIntron1 && lab.eukExon2) {
            markMissionComplete(5, onCompleteStage);
          } else {
            lab.feedback = {
              type: 'success',
              textEn: '✓ Exon labeled! Exons are retained in mature RNA. Label the remaining eukaryotic segments.',
              textVi: '✓ Đã gắn nhãn Exon! Exon được giữ lại trong RNA trưởng thành. Hãy gắn nốt các đoạn còn lại.'
            };
          }
        } else {
          lab.feedback = {
            type: 'error',
            textEn: 'Not quite. Outer segments are Exons; the Intron sits in the middle between them.',
            textVi: 'Chưa đúng. Các đoạn hai bên là Exon; Intron nằm xen giữa hai Exon.'
          };
        }
        return;
      }

      if (slotId === 'euk-intron1') {
        if (toolId === 'intronLabel') {
          lab.eukIntron1 = true;
          lab.lastSnapped = 'euk-intron1';
          lab.selectedTool = null;
          if (lab.eukExon1 && lab.eukIntron1 && lab.eukExon2) {
            markMissionComplete(5, onCompleteStage);
          } else {
            lab.feedback = {
              type: 'success',
              textEn: '✓ Intron labeled! Introns sit between exons and are removed during RNA processing.',
              textVi: '✓ Đã gắn nhãn Intron! Intron nằm xen giữa các exon và bị loại bỏ khi hoàn thiện RNA.'
            };
          }
        } else {
          lab.feedback = {
            type: 'error',
            textEn: 'Not quite. The intervening segment between Exon 1 and Exon 2 is an Intron.',
            textVi: 'Chưa đúng. Đoạn xen giữa Exon 1 và Exon 2 là Intron.'
          };
        }
      }
    }
  }

  // --------------------------------------------------------------------------
  // EVENT BINDINGS
  // --------------------------------------------------------------------------
  function attachVisualLabEvents(container, rerender, onCompleteStage) {
    if (!container) return;

    // Stepper dots
    container.querySelectorAll('[data-lab-mission]').forEach(function(el) {
      el.addEventListener('click', function() {
        var targetId = Number(el.getAttribute('data-lab-mission'));
        var maxDone = lab.completedMissions.length > 0 ? Math.max.apply(null, lab.completedMissions) : 0;
        if (targetId <= maxDone + 1 || isMissionComplete(targetId)) {
          clearM1Timer();
          lab.currentMission = targetId;
          lab.selectedTool = null;
          lab.feedback = null;
          lab.showGuideHint = false;
          lab.lastSnapped = null;
          if (targetId !== 6) lab.showFinalModel = false;
          rerender();
        }
      });
    });

    // Tool cards (click-to-select + dragstart)
    container.querySelectorAll('[data-lab-tool]').forEach(function(el) {
      var tid = el.getAttribute('data-lab-tool');
      el.addEventListener('click', function() {
        if (el.classList.contains('is-placed')) return;
        lab.selectedTool = (lab.selectedTool === tid) ? null : tid;
        rerender();
      });
      el.addEventListener('dragstart', function(e) {
        if (el.classList.contains('is-placed')) {
          e.preventDefault();
          return;
        }
        lab.selectedTool = tid;
        if (e.dataTransfer) {
          e.dataTransfer.setData('text/plain', tid);
          e.dataTransfer.effectAllowed = 'copy';
        }
      });
    });

    // Drop slots (click-to-place + dragover + drop)
    container.querySelectorAll('[data-lab-slot]').forEach(function(el) {
      var slotId = el.getAttribute('data-lab-slot');
      if (!slotId) return;
      el.addEventListener('click', function(e) {
        e.stopPropagation();
        handleSlotDrop(slotId, lab.selectedTool, onCompleteStage);
        rerender();
      });
      el.addEventListener('dragover', function(e) {
        e.preventDefault();
      });
      el.addEventListener('drop', function(e) {
        e.preventDefault();
        e.stopPropagation();
        var droppedTool = (e.dataTransfer && e.dataTransfer.getData('text/plain')) || lab.selectedTool;
        handleSlotDrop(slotId, droppedTool, onCompleteStage);
        rerender();
      });
    });

    // Direct scene & control actions
    container.querySelectorAll('[data-lab-action]').forEach(function(el) {
      var act = el.getAttribute('data-lab-action');
      if (!act) return;
      el.addEventListener('click', function(e) {
        e.stopPropagation();

        // Mission 1: Direct click on Region A / B / C
        if (act === 'm1-click-a' || act === 'm1-click-c') {
          if (lab.m1Located) return;
          lab.m1WrongFlash = act === 'm1-click-a' ? 'A' : 'C';
          lab.feedback = {
            type: 'error',
            textEn: 'Not quite. This region is intergenic DNA.',
            textVi: 'Chưa đúng. Vùng này là DNA gian gene nằm ngoài gene.'
          };
          rerender();
          return;
        }
        if (act === 'm1-click-b') {
          if (lab.m1Located) return;
          lab.m1WrongFlash = null;
          lab.m1Located = true;
          lab.m1RevealReady = false;
          lab.feedback = {
            type: 'success',
            textEn: MISSIONS[0].successEn,
            textVi: MISSIONS[0].successVi
          };
          rerender();
          // Unlock Next right after the smooth zoom + 3-region reveal animation settles
          clearM1Timer();
          m1RevealTimer = setTimeout(function() {
            lab.m1RevealReady = true;
            markMissionComplete(1, onCompleteStage);
            rerender();
          }, 360);
          return;
        }

        // Mission 5 Task A: Choose which model contains introns
        if (act === 'm5-choose-prok') {
          lab.m5WrongFlash = true;
          lab.feedback = {
            type: 'error',
            textEn: 'Not quite. Many prokaryotic protein-coding genes have continuous coding regions without introns.',
            textVi: 'Chưa đúng. Nhiều gene mã hóa protein ở nhân sơ có vùng mã hóa liên tục, không có intron.'
          };
          rerender();
          return;
        }
        if (act === 'm5-choose-euk') {
          lab.m5WrongFlash = false;
          lab.m5Choice = 'eukaryotic';
          lab.feedback = {
            type: 'info',
            textEn: '✓ Correct! Many eukaryotic genes contain exons interrupted by introns. Now drag Exon and Intron labels onto the eukaryotic model.',
            textVi: '✓ Chính xác! Nhiều gene nhân thực chứa exon bị gián đoạn bởi intron. Bây giờ hãy gắn nhãn Exon và Intron.'
          };
          rerender();
          return;
        }

        // Mission 6: 4-level zoom-out
        if (act.indexOf('m6-level-') === 0) {
          var lvl = Number(act.replace('m6-level-', ''));
          if (lvl >= 1 && lvl <= 4) {
            lab.m6Level = lvl;
            lab.m6Visited[lvl] = true;
            lab.showFinalModel = false;
          }
          rerender();
          return;
        }
        if (act === 'm6-zoom-out') {
          if (lab.m6Level < 4) {
            lab.m6Level++;
            lab.m6Visited[lab.m6Level] = true;
          }
          rerender();
          return;
        }
        if (act === 'm6-toggle-final') {
          lab.showFinalModel = !lab.showFinalModel;
          rerender();
          return;
        }
        if (act.indexOf('m6-hierarchy-') === 0) {
          var optId = act.replace('m6-hierarchy-', '');
          if (optId === 'correct') {
            lab.m6WrongOption = null;
            lab.m6HierarchySolved = true;
            lab.m6Visited = { 1: true, 2: true, 3: true, 4: true };
            lab.showFinalModel = true;
            markMissionComplete(6, onCompleteStage);
          } else {
            lab.m6WrongOption = optId;
            lab.feedback = {
              type: 'error',
              textEn: 'Not quite. Order from smallest functional unit to complete genetic set: Gene → Chromosome → Genome.',
              textVi: 'Chưa đúng. Sắp xếp từ đơn vị chức năng nhỏ nhất đến toàn bộ vật chất di truyền: Gene → Nhiễm sắc thể → Hệ gene.'
            };
          }
          rerender();
          return;
        }

        // Shared Navigation & Shell Controls
        if (act === 'prev-mission') {
          if (lab.currentMission > 1) {
            clearM1Timer();
            lab.currentMission--;
            lab.selectedTool = null;
            lab.feedback = null;
            lab.showGuideHint = false;
            lab.lastSnapped = null;
          }
        } else if (act === 'next-mission') {
          if (lab.currentMission < MISSIONS.length && isMissionComplete(lab.currentMission)) {
            clearM1Timer();
            lab.currentMission++;
            lab.selectedTool = null;
            lab.feedback = null;
            lab.showGuideHint = false;
            lab.lastSnapped = null;
          }
        } else if (act === 'reset-mission') {
          resetCurrentMission();
        } else if (act === 'replay-lab') {
          resetAllLabForReplay();
        } else if (act === 'toggle-guide-hint') {
          lab.showGuideHint = !lab.showGuideHint;
        } else if (act === 'zoom-in') {
          lab.zoomLevel = lab.zoomLevel < 115 ? 115 : 130;
        } else if (act === 'zoom-out') {
          lab.zoomLevel = lab.zoomLevel > 115 ? 115 : 100;
        } else if (act === 'zoom-reset') {
          lab.zoomLevel = 100;
        } else if (act === 'toggle-legend') {
          lab.isLegendOpen = !lab.isLegendOpen;
        } else if (act === 'toggle-science-modal') {
          lab.isScienceModalOpen = !lab.isScienceModalOpen;
        } else if (act === 'toggle-fullscreen') {
          lab.isFullscreen = !lab.isFullscreen;
        }
        rerender();
      });
    });
  }

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneStructureLab = {
      MISSIONS: MISSIONS,
      render: renderVisualLabHtml,
      attachEvents: attachVisualLabEvents,
      getLabState: function() { return lab; },
      resetForReplay: resetAllLabForReplay
    };
  }
})();
