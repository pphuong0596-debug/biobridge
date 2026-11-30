/**
 * BIOBRIDGE — STEP 27E33
 * TOPIC 2: RNA & TRANSCRIPTION
 * Visual Lab V2: "Build an RNA Transcript"
 *
 * Design Contract:
 *   ONE GOAL · ONE ACTION · ONE PRIMARY INTERACTION · ONE VISIBLE BIOLOGICAL CHANGE · ONE SCIENCE FEEDBACK
 *   Next stays disabled until the mission's primary interaction is completed.
 *   Toolkit appears ONLY when interactive tool/nucleotide selection is needed.
 *   Reuses the shared DNA Replication Visual Lab V2 shell (.v2-lab-container).
 */
(function() {
  'use strict';

  var MISSIONS = [
    {
      id: 1,
      name: 'Compare DNA and RNA',
      nameVi: 'Phân biệt đặc điểm cấu tạo DNA và RNA',
      instruction: 'Select the 3 chemical and structural features that characterize RNA.',
      instructionVi: 'Chọn đúng 3 đặc điểm hóa học và cấu trúc đặc trưng của phân tử RNA.',
      actionBadge: '👆 Select 3 RNA features',
      actionBadgeVi: '👆 Chọn 3 đặc điểm của RNA',
      hasToolkit: false,
      guide: {
        whatToDo: 'Click the cards that correctly describe RNA sugar, nitrogenous base, and strand organization.',
        whatToDoVi: 'Nhấp chọn các thẻ mô tả đúng loại đường, base đặc trưng và cấu trúc mạch của RNA.',
        lookFor: 'Look for Ribose (2′-OH), Uracil (replacing Thymine), and Single-stranded structure.',
        lookForVi: 'Tìm đường Ribose (2′-OH), base Uracil (thay cho Thymine) và cấu trúc mạch đơn.',
        hint: 'DNA has deoxyribose and thymine; RNA contains ribose, uracil, and is typically single-stranded.',
        hintVi: 'DNA có deoxyribose và thymine; còn RNA có ribose, uracil và thường là mạch đơn.'
      },
      successEn: '✓ Perfect. RNA contains ribose sugar (2′-OH), uses uracil instead of thymine, and exists primarily as a single strand.',
      successVi: '✓ Chính xác. RNA chứa đường ribose (2′-OH), sử dụng base uracil thay cho thymine và tồn tại chủ yếu ở dạng mạch đơn.',
      tools: []
    },
    {
      id: 2,
      name: 'Identify the Template Strand',
      nameVi: 'Xác định mạch khuôn phiên mã (3′ ➔ 5′)',
      instruction: 'Click the DNA strand that RNA polymerase reads to synthesize RNA in the 5′ ➔ 3′ direction.',
      instructionVi: 'Nhấp vào mạch DNA được RNA polymerase đọc để tổng hợp RNA theo chiều 5′ ➔ 3′.',
      actionBadge: '👆 Click the Template Strand',
      actionBadgeVi: '👆 Nhấp chọn mạch khuôn',
      hasToolkit: false,
      guide: {
        whatToDo: 'Examine both DNA strands and click the one that runs 3′ ➔ 5′ relative to transcription.',
        whatToDoVi: 'Quan sát 2 mạch DNA và nhấp vào mạch có chiều 3′ ➔ 5′ theo hướng phiên mã.',
        lookFor: 'Notice the strand orientations: 5′ ➔ 3′ (Coding) vs 3′ ➔ 5′ (Template).',
        lookForVi: 'Phân biệt: Mạch 5′ ➔ 3′ là mạch mã hóa; mạch 3′ ➔ 5′ là mạch khuôn.',
        hint: 'Since RNA is synthesized 5′ ➔ 3′, RNA polymerase must read the antiparallel 3′ ➔ 5′ template strand.',
        hintVi: 'Vì RNA được tổng hợp 5′ ➔ 3′, enzyme bắt buộc phải đọc mạch khuôn đối song song 3′ ➔ 5′.'
      },
      successEn: '✓ Template strand identified. RNA polymerase reads 3′ ➔ 5′ so the new RNA grows 5′ ➔ 3′.',
      successVi: '✓ Đã xác định mạch khuôn. RNA polymerase đọc chiều 3′ ➔ 5′ để tổng hợp RNA mới theo chiều 5′ ➔ 3′.',
      tools: []
    },
    {
      id: 3,
      name: 'Place RNA Polymerase at Promoter',
      nameVi: 'Đặt RNA Polymerase vào Promoter',
      instruction: 'Place RNA Polymerase onto the promoter sequence to open the transcription bubble.',
      instructionVi: 'Đặt RNA Polymerase vào vùng khởi động (promoter) để mở chạc phiên mã.',
      actionBadge: '✋ Place RNA Polymerase',
      actionBadgeVi: '✋ Đặt RNA Polymerase',
      hasToolkit: true,
      guide: {
        whatToDo: 'Click or drag RNA Polymerase to the highlighted Promoter slot on the upstream DNA.',
        whatToDoVi: 'Nhấp hoặc kéo thả RNA Polymerase vào vị trí Promoter đang phát sáng trên DNA.',
        lookFor: 'Locate the glowing yellow Promoter region before the transcription start site.',
        lookForVi: 'Tìm vùng Promoter màu vàng phát sáng trước điểm bắt đầu phiên mã.',
        hint: 'RNA polymerase does not need a primer; binding the promoter is sufficient to initiate unwinding.',
        hintVi: 'RNA polymerase không cần mồi; chỉ cần liên kết với promoter là có thể tự mở xoắn DNA.'
      },
      successEn: '✓ RNA Polymerase bound to promoter! DNA locally unwinds into an active transcription bubble.',
      successVi: '✓ RNA Polymerase đã liên kết promoter! DNA tháo xoắn cục bộ tạo bóng phiên mã hoạt động.',
      tools: [
        {
          id: 'rnaPolymerase',
          name: 'RNA Polymerase',
          nameVi: 'Enzyme RNA Polymerase',
          icon: '⚙️',
          desc: 'Primary transcription enzyme that unwinds DNA and links ribonucleotides.'
        }
      ]
    },
    {
      id: 4,
      name: 'Build the RNA Transcript (Elongation)',
      nameVi: 'Kéo dài bản phiên mã RNA (Elongation)',
      instruction: 'Select complementary ribonucleotides to elongate the nascent RNA strand 5′ ➔ 3′.',
      instructionVi: 'Chọn đúng các ribonucleotide bổ sung để kéo dài chuỗi RNA theo chiều 5′ ➔ 3′.',
      actionBadge: '🔤 Add complementary bases',
      actionBadgeVi: '🔤 Thêm nucleotide bổ sung',
      hasToolkit: true,
      guide: {
        whatToDo: 'Look at the highlighted DNA template base and click the matching ribonucleotide from the toolkit.',
        whatToDoVi: 'Nhìn base đang được đọc trên mạch khuôn và nhấp vào ribonucleotide bổ sung tương ứng.',
        lookFor: 'Rules: Template T ➔ A; Template A ➔ U (NOT T!); Template C ➔ G; Template G ➔ C.',
        lookForVi: 'Quy tắc: Khuôn T ➔ A; Khuôn A ➔ U (KHÔNG PHẢI T!); Khuôn C ➔ G; Khuôn G ➔ C.',
        hint: 'Remember that RNA uses Uracil (U) instead of Thymine (T) when pairing with Adenine (A).',
        hintVi: 'Ghi nhớ RNA dùng Uracil (U) thay cho Thymine (T) khi liên kết bổ sung với Adenine (A).'
      },
      successEn: '✓ All ribonucleotides incorporated! RNA transcript has elongated 5′ ➔ 3′ following base-pairing rules.',
      successVi: '✓ Hoàn thành kéo dài! Bản phiên mã RNA kéo dài 5′ ➔ 3′ chính xác theo nguyên tắc bổ sung.',
      tools: [
        { id: 'base-A', name: 'Adenine (A)', nameVi: 'Ribonucleotide A', icon: '🅰️', base: 'A' },
        { id: 'base-U', name: 'Uracil (U)', nameVi: 'Ribonucleotide U', icon: '🆄', base: 'U' },
        { id: 'base-G', name: 'Guanine (G)', nameVi: 'Ribonucleotide G', icon: '🅶', base: 'G' },
        { id: 'base-C', name: 'Cytosine (C)', nameVi: 'Ribonucleotide C', icon: '🅲', base: 'C' }
      ]
    },
    {
      id: 5,
      name: 'Complete Transcription (Termination)',
      nameVi: 'Kết thúc phiên mã (Termination)',
      instruction: 'Signal termination to release the completed RNA transcript and rewind the DNA duplex.',
      instructionVi: 'Kích hoạt tín hiệu kết thúc để giải phóng phân tử RNA hoàn chỉnh và đóng xoắn DNA.',
      actionBadge: '🏁 Trigger Termination',
      actionBadgeVi: '🏁 Kích hoạt kết thúc',
      hasToolkit: false,
      guide: {
        whatToDo: 'Click the "Release Transcript" button when RNA polymerase reaches the termination sequence.',
        whatToDoVi: 'Nhấp vào nút "Giải phóng bản phiên mã" khi RNA polymerase chạm tới tín hiệu kết thúc.',
        lookFor: 'Notice the red Terminator sequence at the downstream end of the gene.',
        lookForVi: 'Quan sát vùng tín hiệu kết thúc (Terminator) màu đỏ ở cuối gene.',
        hint: 'Termination signals cause RNA polymerase and the newly synthesized RNA transcript to detach.',
        hintVi: 'Tín hiệu kết thúc làm enzyme và phân tử RNA tách rời khỏi mạch khuôn DNA.'
      },
      successEn: '✓ Transcription complete! RNA transcript released, RNA polymerase detached, DNA duplex restored.',
      successVi: '✓ Hoàn thành phiên mã! Bản RNA được giải phóng, enzyme tách rời, phân tử DNA đóng xoắn trở lại.',
      tools: []
    },
    {
      id: 6,
      name: 'Reverse Transcription (RNA ➔ cDNA)',
      nameVi: 'Phiên mã ngược (RNA ➔ cDNA)',
      instruction: 'Place Reverse Transcriptase on the viral RNA template to synthesize complementary cDNA.',
      instructionVi: 'Đặt Reverse Transcriptase lên mạch khuôn RNA để tổng hợp phân tử cDNA bổ sung.',
      actionBadge: '🔄 Synthesize cDNA',
      actionBadgeVi: '🔄 Tổng hợp cDNA',
      hasToolkit: true,
      guide: {
        whatToDo: 'Place Reverse Transcriptase onto the single-stranded RNA template, then click "Synthesize cDNA".',
        whatToDoVi: 'Đặt enzyme Reverse Transcriptase lên mạch khuôn RNA rồi nhấp "Tổng hợp cDNA".',
        lookFor: 'Notice the flow of genetic information reversing: RNA is used as template to build DNA.',
        lookForVi: 'Quan sát dòng thông tin di truyền đảo ngược: dùng RNA làm khuôn để tổng hợp DNA.',
        hint: 'Reverse transcriptase is an RNA-dependent DNA polymerase essential for retroviruses and RT-PCR.',
        hintVi: 'Reverse transcriptase là DNA polymerase phụ thuộc RNA, là cốt lõi ở retrovirus và kỹ thuật RT-PCR.'
      },
      successEn: '✓ Reverse transcription successful! Information copied from RNA into complementary DNA (cDNA).',
      successVi: '✓ Phiên mã ngược thành công! Thông tin di truyền được truyền từ RNA sang DNA bổ sung (cDNA).',
      tools: [
        {
          id: 'reverseTranscriptase',
          name: 'Reverse Transcriptase',
          nameVi: 'Enzyme phiên mã ngược',
          icon: '🔄',
          desc: 'Synthesizes complementary DNA from an RNA template.'
        }
      ]
    }
  ];

  // Lab runtime state
  var lab = {
    currentMission: 1,
    zoomLevel: 100,
    isFullscreen: false,
    isLegendOpen: false,
    isScienceModalOpen: false,
    selectedTool: null,
    showGuideHint: false,
    feedback: null,

    // Mission 1 State: Compare DNA vs RNA
    m1Selected: [],

    // Mission 2 State: Identify Template Strand
    m2SelectedStrand: null,

    // Mission 3 State: Place RNA Pol
    m3Placed: false,

    // Mission 4 State: Elongation
    // Template sequence: 3' - T - A - C - G - 5'
    // Expected RNA transcript: 5' - A - U - G - C - 3'
    m4Template: ['T', 'A', 'C', 'G'],
    m4Expected: ['A', 'U', 'G', 'C'],
    m4Built: [],

    // Mission 5 State: Termination
    m5Terminated: false,

    // Mission 6 State: Reverse Transcription
    m6RtPlaced: false,
    m6CdnaBuilt: false
  };

  function isMissionComplete(mId) {
    switch (mId) {
      case 1:
        // Must select ribose, uracil, singleStrand
        return lab.m1Selected.indexOf('ribose') !== -1 &&
               lab.m1Selected.indexOf('uracil') !== -1 &&
               lab.m1Selected.indexOf('singleStrand') !== -1;
      case 2:
        return lab.m2SelectedStrand === 'template';
      case 3:
        return lab.m3Placed === true;
      case 4:
        return lab.m4Built.length === 4 &&
               lab.m4Built.join('') === 'AUGC';
      case 5:
        return lab.m5Terminated === true;
      case 6:
        return lab.m6RtPlaced === true && lab.m6CdnaBuilt === true;
      default:
        return false;
    }
  }

  function resetCurrentMission() {
    lab.feedback = null;
    lab.selectedTool = null;
    lab.showGuideHint = false;
    switch (lab.currentMission) {
      case 1:
        lab.m1Selected = [];
        break;
      case 2:
        lab.m2SelectedStrand = null;
        break;
      case 3:
        lab.m3Placed = false;
        break;
      case 4:
        lab.m4Built = [];
        break;
      case 5:
        lab.m5Terminated = false;
        break;
      case 6:
        lab.m6RtPlaced = false;
        lab.m6CdnaBuilt = false;
        break;
    }
  }

  function resetAllLabForReplay() {
    lab.currentMission = 1;
    lab.zoomLevel = 100;
    lab.feedback = null;
    lab.selectedTool = null;
    lab.showGuideHint = false;
    lab.m1Selected = [];
    lab.m2SelectedStrand = null;
    lab.m3Placed = false;
    lab.m4Built = [];
    lab.m5Terminated = false;
    lab.m6RtPlaced = false;
    lab.m6CdnaBuilt = false;
  }

  // --------------------------------------------------------------------------
  // SVG CANVAS RENDERERS PER MISSION
  // --------------------------------------------------------------------------
  function renderCanvasSvg(mode) {
    var showVi = mode === 'bridge';
    var m = lab.currentMission;

    switch (m) {
      case 1:
        return renderM1Canvas(showVi);
      case 2:
        return renderM2Canvas(showVi);
      case 3:
        return renderM3Canvas(showVi);
      case 4:
        return renderM4Canvas(showVi);
      case 5:
        return renderM5Canvas(showVi);
      case 6:
        return renderM6Canvas(showVi);
      default:
        return '<svg viewBox="0 0 600 320" width="100%" height="320"></svg>';
    }
  }

  // Mission 1: 6 Feature Choice Cards (Step 27E65 Choice Grid)
  function renderM1ChoiceGrid(showVi) {
    var sel = lab.m1Selected;
    var cards = [
      { id: 'ribose', name: 'Ribose Sugar (2′-OH)', nameVi: 'Đường Ribose (có nhóm 2′-OH)', isCorrect: true },
      { id: 'deoxyribose', name: 'Deoxyribose (2′-H)', nameVi: 'Đường Deoxyribose (thiếu O ở 2′)', isCorrect: false },
      { id: 'uracil', name: 'Uracil (U) Base', nameVi: 'Base Uracil (U)', isCorrect: true },
      { id: 'thymine', name: 'Thymine (T) Base', nameVi: 'Base Thymine (T)', isCorrect: false },
      { id: 'singleStrand', name: 'Typically Single-Stranded', nameVi: 'Cấu trúc mạch đơn linh hoạt', isCorrect: true },
      { id: 'doubleHelix', name: 'Double Helix Duplex', nameVi: 'Mạch xoắn kép cố định', isCorrect: false }
    ];

    var cardsHtml = cards.map(function(c) {
      var isChosen = sel.indexOf(c.id) !== -1;
      var strokeColor = isChosen ? (c.isCorrect ? '#10B981' : '#EF4444') : '#CBD5E1';
      var fillColor = isChosen ? (c.isCorrect ? '#ECFDF5' : '#FEF2F2') : '#FFFFFF';
      var badgeIcon = isChosen ? (c.isCorrect ? '✓ RNA Feature' : '✗ DNA Feature') : '○ Click to pick';
      var badgeBg = isChosen ? (c.isCorrect ? '#10B981' : '#EF4444') : '#F1F5F9';
      var badgeCol = isChosen ? '#FFFFFF' : '#64748B';

      return `
        <button type="button" class="card rnat-m1-choice-card ${isChosen ? (c.isCorrect ? 'is-correct' : 'is-wrong') : ''}" data-card-id="${c.id}" aria-pressed="${isChosen}" style="width:100%; min-height:108px; border-radius:12px; border:2px solid ${strokeColor}; background:${fillColor}; padding:14px; display:flex; flex-direction:column; align-items:center; justify-content:center; text-align:center; cursor:pointer; box-sizing:border-box; transition:all 0.18s ease; font-family:inherit;">
          <div style="font-size:14px; font-weight:800; color:#0F172A; margin-bottom:4px;">${c.name}</div>
          ${showVi ? `<div style="font-size:12px; font-weight:600; color:#0284C7; margin-bottom:10px;">${c.nameVi}</div>` : '<div style="margin-bottom:10px;"></div>'}
          <div style="font-size:11px; font-weight:800; padding:4px 12px; border-radius:6px; background:${badgeBg}; color:${badgeCol};">
            ${badgeIcon}
          </div>
        </button>
      `;
    }).join('');

    var countText = `Selected: ${sel.length}/3 RNA Features`;
    var countColor = sel.length === 3 ? (isMissionComplete(1) ? '#059669' : '#DC2626') : '#0284C7';

    return `
      <div style="width:100%; box-sizing:border-box;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; padding-bottom:8px; border-bottom:1px solid #E2E8F0;">
          <span style="font-size:13.5px; font-weight:800; color:${countColor};">${countText}</span>
          <span style="font-size:12px; color:#64748B; font-weight:600;">
            ${showVi ? 'Chọn đúng 3 đặc điểm thuộc về RNA' : 'Select all 3 distinctive RNA hallmarks'}
          </span>
        </div>
        <div class="rnat-m1-choice-grid" style="display:grid; grid-template-columns:repeat(3, minmax(0, 1fr)); gap:16px; width:100%; box-sizing:border-box;">
          ${cardsHtml}
        </div>
      </div>
    `;
  }

  // Mission 1 Canvas: 6 Feature Cards to select 3
  function renderM1Canvas(showVi) {
    return renderM1ChoiceGrid(showVi);
  }

  // Mission 2 Canvas: DNA duplex with clickable Template strand
  function renderM2Canvas(showVi) {
    var isDone = lab.m2SelectedStrand === 'template';
    var isCodingPick = lab.m2SelectedStrand === 'coding';

    return `
      <svg viewBox="0 0 590 280" width="100%" height="280" xmlns="http://www.w3.org/2000/svg">
        <rect width="590" height="280" rx="12" fill="#F8FAFC"/>

        <!-- Direction indicator -->
        <g transform="translate(195, 20)">
          <rect width="200" height="24" rx="12" fill="#E0F2FE" stroke="#7DD3FC"/>
          <text x="100" y="16" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0369A1">Direction of Transcription ➔</text>
        </g>

        <!-- Coding Strand (Top, 5' -> 3') -->
        <g class="rnat-m2-strand" data-strand-id="coding" style="cursor:pointer;" transform="translate(40, 70)">
          <rect width="510" height="52" rx="10" fill="${isCodingPick ? '#FEF2F2' : '#FFFFFF'}" stroke="${isCodingPick ? '#EF4444' : '#94A3B8'}" stroke-width="${isCodingPick ? 2.5 : 1.5}"/>
          <text x="20" y="24" font-size="11" font-weight="900" fill="#1E3A8A">5′</text>
          <text x="490" y="24" font-size="11" font-weight="900" fill="#1E3A8A">3′</text>
          <line x1="45" y1="20" x2="475" y2="20" stroke="#1E3A8A" stroke-width="4.5" stroke-linecap="round"/>
          <text x="255" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="#1E3A8A">
            Strand A (5′ ➔ 3′): Coding Strand${showVi ? ' (Mạch mã hóa)' : ''}
          </text>
          ${isCodingPick ? '<text x="255" y="50" text-anchor="middle" font-size="8" font-weight="700" fill="#EF4444">Incorrect! Coding strand is NOT read by RNA Pol.</text>' : ''}
        </g>

        <!-- Base pair lines between strands -->
        <line x1="120" y1="122" x2="120" y2="160" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="200" y1="122" x2="200" y2="160" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="280" y1="122" x2="280" y2="160" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="360" y1="122" x2="360" y2="160" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="440" y1="122" x2="440" y2="160" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>

        <!-- Template Strand (Bottom, 3' -> 5') -->
        <g class="rnat-m2-strand" data-strand-id="template" style="cursor:pointer;" transform="translate(40, 160)">
          <rect width="510" height="52" rx="10" fill="${isDone ? '#ECFDF5' : '#FFFFFF'}" stroke="${isDone ? '#10B981' : '#0D9488'}" stroke-width="${isDone ? 2.8 : 1.8}"/>
          <text x="20" y="24" font-size="11" font-weight="900" fill="#0D9488">3′</text>
          <text x="490" y="24" font-size="11" font-weight="900" fill="#0D9488">5′</text>
          <line x1="45" y1="20" x2="475" y2="20" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round"/>
          <text x="255" y="42" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F766E">
            Strand B (3′ ➔ 5′): Template Strand${showVi ? ' (Mạch khuôn)' : ''} ${isDone ? '✓ SELECTED' : ''}
          </text>
        </g>

        <rect x="60" y="235" width="470" height="30" rx="8" fill="#FFFFFF" stroke="#BAE6FD"/>
        <text x="295" y="254" text-anchor="middle" font-size="9" font-weight="700" fill="#0369A1">
          ${showVi ? 'Nhấp vào mạch 3′ ➔ 5′ để chọn làm mạch khuôn cho enzyme tổng hợp RNA 5′ ➔ 3′.' : 'Click the 3′ ➔ 5′ strand to serve as template for 5′ ➔ 3′ RNA synthesis.'}
        </text>
      </svg>
    `;
  }

  // Mission 3 Canvas: Drag/Click RNA Pol onto Promoter slot
  function renderM3Canvas(showVi) {
    var placed = lab.m3Placed;

    return `
      <svg viewBox="0 0 590 280" width="100%" height="280" xmlns="http://www.w3.org/2000/svg">
        <rect width="590" height="280" rx="12" fill="#F0F9FF"/>

        <!-- DNA Duplex rails -->
        <line x1="30" y1="120" x2="560" y2="120" stroke="#1E3A8A" stroke-width="4"/>
        <line x1="30" y1="160" x2="560" y2="160" stroke="#0D9488" stroke-width="4"/>
        <text x="15" y="124" font-size="10" font-weight="900" fill="#1E3A8A">5′</text>
        <text x="15" y="164" font-size="10" font-weight="900" fill="#0D9488">3′</text>

        <!-- Promoter Landing Slot -->
        <g class="rnat-m3-slot" style="cursor:pointer;" transform="translate(100, 95)">
          <rect width="130" height="90" rx="12" fill="${placed ? '#CCFBF1' : '#FEF3C7'}" stroke="${placed ? '#0D9488' : '#F59E0B'}" stroke-width="2.5" stroke-dasharray="${placed ? 'none' : '5 4'}"/>
          <text x="65" y="24" text-anchor="middle" font-size="10" font-weight="800" fill="#92400E">PROMOTER SLOT</text>
          <text x="65" y="40" text-anchor="middle" font-size="8.5" font-weight="700" fill="#B45309">Binding Site</text>

          ${placed ? `
            <ellipse cx="65" cy="58" rx="42" ry="24" fill="#14B8A6" stroke="#0F766E" stroke-width="2"/>
            <text x="65" y="61" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">RNAP BOUND</text>
          ` : `
            <text x="65" y="66" text-anchor="middle" font-size="8" font-weight="800" fill="#D97706">Drop / Click RNAP Here</text>
          `}
        </g>

        <!-- Unwound bubble graphic if placed -->
        ${placed ? `
          <g transform="translate(240, 100)">
            <path d="M 0 20 Q 50 -10, 100 20" fill="none" stroke="#1E3A8A" stroke-width="3.5"/>
            <path d="M 0 60 Q 50 90, 100 60" fill="none" stroke="#0D9488" stroke-width="3.5"/>
            <rect x="15" y="25" width="70" height="28" rx="6" fill="#0284C7" fill-opacity="0.15"/>
            <text x="50" y="42" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284C7">Open Bubble</text>
          </g>
        ` : ''}

        <!-- Gene body downstream -->
        <rect x="360" y="110" width="180" height="60" rx="8" fill="#F1F5F9" stroke="#94A3B8"/>
        <text x="450" y="145" text-anchor="middle" font-size="9.5" font-weight="800" fill="#475569">Transcribed Region (Gene Body)</text>

        <rect x="50" y="235" width="490" height="30" rx="8" fill="#FFFFFF" stroke="#BAE6FD"/>
        <text x="295" y="254" text-anchor="middle" font-size="9" font-weight="700" fill="#0369A1">
          ${placed ? '✓ Promoter bound! Local DNA opened into a transcription bubble ready for elongation.' : 'Click the RNA Polymerase tool in the sidebar, then click the glowing Promoter slot.'}
        </text>
      </svg>
    `;
  }

  // Mission 4 Canvas: Elongation building 5' -> 3'
  // Template: T, A, C, G
  // Built: A, U, G, C
  function renderM4Canvas(showVi) {
    var tmpl = lab.m4Template;
    var built = lab.m4Built;
    var nextIdx = built.length;

    var slotsHtml = tmpl.map(function(tBase, idx) {
      var isAdded = idx < built.length;
      var addedBase = isAdded ? built[idx] : null;
      var isCurrent = idx === nextIdx;

      return `
        <g transform="translate(${90 + idx * 105}, 60)">
          <!-- Template base (Bottom) -->
          <rect x="0" y="90" width="85" height="45" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>
          <text x="42" y="112" text-anchor="middle" font-size="12" font-weight="900" fill="#0F766E">${tBase}</text>
          <text x="42" y="126" text-anchor="middle" font-size="8" font-weight="700" fill="#14B8A6">DNA Template</text>

          <!-- Hydrogen bond dashes -->
          <line x1="42" y1="75" x2="42" y2="90" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 2"/>

          <!-- RNA slot (Top) -->
          <rect x="0" y="25" width="85" height="50" rx="8"
                fill="${isAdded ? '#E0F2FE' : (isCurrent ? '#FEF3C7' : '#F1F5F9')}"
                stroke="${isAdded ? '#0284C7' : (isCurrent ? '#F59E0B' : '#CBD5E1')}"
                stroke-width="${isCurrent ? 2.5 : 1.5}"
                stroke-dasharray="${isAdded ? 'none' : '4 3'}"/>

          ${isAdded ? `
            <text x="42" y="52" text-anchor="middle" font-size="14" font-weight="900" fill="#0369A1">${addedBase}</text>
            <text x="42" y="66" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0284C7">RNA (5′➔3′)</text>
          ` : (isCurrent ? `
            <text x="42" y="52" text-anchor="middle" font-size="8.5" font-weight="800" fill="#D97706">NEED COMP</text>
            <text x="42" y="65" text-anchor="middle" font-size="7.5" font-weight="700" fill="#B45309">FOR ${tBase}</text>
          ` : `
            <text x="42" y="54" text-anchor="middle" font-size="8" font-weight="600" fill="#94A3B8">Waiting...</text>
          `)}
        </g>
      `;
    }).join('');

    return `
      <svg viewBox="0 0 590 280" width="100%" height="280" xmlns="http://www.w3.org/2000/svg">
        <rect width="590" height="280" rx="12" fill="#F8FAFC"/>

        <!-- RNA direction banner -->
        <g transform="translate(60, 20)">
          <text x="0" y="16" font-size="10.5" font-weight="900" fill="#0284C7">5′ End</text>
          <line x1="45" y1="12" x2="440" y2="12" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="4 2"/>
          <text x="460" y="16" font-size="10.5" font-weight="900" fill="#0284C7">3′-OH</text>
        </g>

        <!-- Slots -->
        ${slotsHtml}

        <rect x="50" y="235" width="490" height="30" rx="8" fill="#FFFFFF" stroke="#BAE6FD"/>
        <text x="295" y="254" text-anchor="middle" font-size="9" font-weight="700" fill="#0369A1">
          ${built.length === 4 ? '✓ Complete! Transcript sequence 5′-A-U-G-C-3′ assembled correctly.' : `Add base #${nextIdx + 1} from toolkit complementary to template '${tmpl[nextIdx]}'.`}
        </text>
      </svg>
    `;
  }

  // Mission 5 Canvas: Termination & Release
  function renderM5Canvas(showVi) {
    var term = lab.m5Terminated;

    return `
      <svg viewBox="0 0 590 280" width="100%" height="280" xmlns="http://www.w3.org/2000/svg">
        <rect width="590" height="280" rx="12" fill="#F0FDF4"/>

        <!-- DNA duplex -->
        <line x1="30" y1="80" x2="560" y2="80" stroke="#1E3A8A" stroke-width="4"/>
        <line x1="30" y1="110" x2="560" y2="110" stroke="#0D9488" stroke-width="4"/>
        <text x="15" y="84" font-size="9" font-weight="900" fill="#1E3A8A">5′</text>
        <text x="15" y="114" font-size="9" font-weight="900" fill="#0D9488">3′</text>

        <!-- Terminator region marker -->
        <rect x="380" y="70" width="110" height="50" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2"/>
        <text x="435" y="94" text-anchor="middle" font-size="9.5" font-weight="800" fill="#991B1B">TERMINATOR</text>
        <text x="435" y="108" text-anchor="middle" font-size="7.5" font-weight="700" fill="#DC2626">Stop Signal</text>

        ${term ? `
          <!-- RNA Transcript floating freely below -->
          <g transform="translate(100, 140)">
            <rect width="390" height="45" rx="10" fill="#E0F2FE" stroke="#0284C7" stroke-width="2"/>
            <text x="25" y="27" font-size="11" font-weight="900" fill="#0284C7">5′</text>
            <text x="365" y="27" font-size="11" font-weight="900" fill="#0284C7">3′-OH</text>
            <line x1="45" y1="23" x2="345" y2="23" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
            <text x="195" y="38" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0369A1">
              RELEASED FUNCTIONAL RNA TRANSCRIPT
            </text>
          </g>

          <text x="295" y="215" text-anchor="middle" font-size="9.5" font-weight="800" fill="#047857">
            ✓ RNA Polymerase detached · DNA double helix restored completely
          </text>
        ` : `
          <!-- Button to trigger termination in center -->
          <g class="rnat-m5-btn" style="cursor:pointer;" transform="translate(195, 145)">
            <rect width="200" height="46" rx="10" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
            <text x="100" y="27" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF">
              🏁 Release Transcript
            </text>
          </g>
          <text x="295" y="215" text-anchor="middle" font-size="9" font-weight="700" fill="#475569">
            Click the button above to signal termination at the end of the gene.
          </text>
        `}

        <rect x="50" y="235" width="490" height="30" rx="8" fill="#FFFFFF" stroke="#86EFAC"/>
        <text x="295" y="254" text-anchor="middle" font-size="9" font-weight="700" fill="#065F46">
          ${term ? '✓ Termination complete. RNA is released to perform its cellular role.' : 'Transcription reaches the terminator sequence.'}
        </text>
      </svg>
    `;
  }

  // Mission 6 Canvas: Reverse Transcription (RNA -> cDNA)
  function renderM6Canvas(showVi) {
    var placed = lab.m6RtPlaced;
    var built = lab.m6CdnaBuilt;

    return `
      <svg viewBox="0 0 590 280" width="100%" height="280" xmlns="http://www.w3.org/2000/svg">
        <rect width="590" height="280" rx="12" fill="#FFF1F2"/>

        <text x="295" y="26" text-anchor="middle" font-size="11" font-weight="800" fill="#BE123C">
          REVERSE TRANSCRIPTION${showVi ? ' (Phiên mã ngược: RNA ➔ cDNA)' : ''}
        </text>

        <!-- RNA Template Strand -->
        <g transform="translate(50, 60)">
          <line x1="20" y1="20" x2="470" y2="20" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
          <text x="0" y="24" font-size="11" font-weight="900" fill="#0284C7">3′</text>
          <text x="480" y="24" font-size="11" font-weight="900" fill="#0284C7">5′</text>
          <text x="245" y="10" text-anchor="middle" font-size="9" font-weight="800" fill="#0284C7">RNA Template Strand${showVi ? ' (Mẫu RNA)' : ''}</text>
        </g>

        <!-- RT Landing Slot or Placed Enzyme -->
        <g class="rnat-m6-rt-slot" style="cursor:pointer;" transform="translate(230, 45)">
          ${placed ? `
            <ellipse cx="65" cy="50" rx="55" ry="32" fill="#F43F5E" stroke="#BE123C" stroke-width="2.5"/>
            <text x="65" y="47" text-anchor="middle" font-size="9.5" font-weight="900" fill="#FFFFFF">REVERSE</text>
            <text x="65" y="60" text-anchor="middle" font-size="9" font-weight="800" fill="#FFE4E6">TRANSCRIPTASE</text>
          ` : `
            <rect width="130" height="70" rx="12" fill="#FFE4E6" stroke="#F43F5E" stroke-width="2" stroke-dasharray="4 3"/>
            <text x="65" y="32" text-anchor="middle" font-size="9" font-weight="800" fill="#9F1239">Place RT Enzyme</text>
            <text x="65" y="48" text-anchor="middle" font-size="7.5" font-weight="600" fill="#BE123C">Click from toolkit</text>
          `}
        </g>

        <!-- cDNA Synthesized Strand -->
        ${built ? `
          <g transform="translate(50, 135)">
            <line x1="20" y1="20" x2="470" y2="20" stroke="#E11D48" stroke-width="4.5" stroke-linecap="round"/>
            <text x="0" y="24" font-size="11" font-weight="900" fill="#BE123C">5′</text>
            <text x="480" y="24" font-size="11" font-weight="900" fill="#BE123C">3′-OH</text>
            <text x="245" y="42" text-anchor="middle" font-size="9" font-weight="800" fill="#BE123C">Complementary DNA (cDNA) Strand</text>
          </g>

          <text x="295" y="215" text-anchor="middle" font-size="9.5" font-weight="800" fill="#9F1239">
            ✓ RNA:DNA hybrid formed ➔ cDNA synthesized in 5′ ➔ 3′ direction!
          </text>
        ` : (placed ? `
          <g class="rnat-m6-synth-btn" style="cursor:pointer;" transform="translate(200, 150)">
            <rect width="190" height="42" rx="10" fill="#E11D48" stroke="#9F1239" stroke-width="2"/>
            <text x="95" y="26" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF">
              ⚡ Synthesize cDNA
            </text>
          </g>
        ` : '')}

        <rect x="50" y="235" width="490" height="30" rx="8" fill="#FFFFFF" stroke="#FECDD3"/>
        <text x="295" y="254" text-anchor="middle" font-size="9" font-weight="700" fill="#9F1239">
          ${built ? '✓ Reverse transcription complete. Information copied from RNA into DNA.' : 'Place Reverse Transcriptase on the RNA template.'}
        </text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // MAIN RENDER HTML
  // --------------------------------------------------------------------------
  function renderVisualLabHtml(modeOrState, optionalMode) {
    var rawMode = (typeof modeOrState === 'string')
      ? modeOrState
      : (typeof optionalMode === 'string'
          ? optionalMode
          : (window.BioBridgeState && window.BioBridgeState.getLearningMode ? window.BioBridgeState.getLearningMode() : 'scaffold'));
    var normalizedMode = (rawMode || 'scaffold').toLowerCase();
    var cur = MISSIONS[lab.currentMission - 1];
    var isDone = isMissionComplete(lab.currentMission);
    var isBridge = normalizedMode === 'bridge';
    var isScaffold = normalizedMode === 'scaffold';
    var isImmersion = normalizedMode === 'immersion';

    // Step tracker 1 to 6
    var stepsHtml = MISSIONS.map(function(m, idx) {
      var num = idx + 1;
      var active = num === lab.currentMission;
      var completed = isMissionComplete(num);
      var cls = active ? 'step-bubble active' : (completed ? 'step-bubble completed' : 'step-bubble');
      return `
        <div class="${cls}" data-mission-step="${num}" style="cursor:pointer; padding:0 14px; border-radius:20px; font-size:12px; font-weight:800; display:inline-flex; align-items:center; justify-content:center; height:32px; box-sizing:border-box; gap:6px; margin-right:8px; background:${active ? '#0284C7' : (completed ? '#E0F2FE' : '#F1F5F9')}; color:${active ? '#FFFFFF' : (completed ? '#0369A1' : '#64748B')};">
          <span>${completed ? '✓' : num}</span>
          <span>M${num}</span>
        </div>
      `;
    }).join('');

    // Toolkit or Mission Guide
    var sidePanelHtml = '';
    if (cur.hasToolkit) {
      var toolsHtml = cur.tools.map(function(t) {
        var isSel = lab.selectedTool === t.id;
        var toolVi = isBridge ? `<div style="font-size:11px; color:#0284C7; font-style:italic;">${t.nameVi}</div>` : '';
        return `
          <div class="rnat-tool-card" data-tool-id="${t.id}" style="cursor:pointer; padding:10px 12px; margin-bottom:8px; border-radius:10px; border:2px solid ${isSel ? '#0284C7' : '#E2E8F0'}; background:${isSel ? '#E0F2FE' : '#FFFFFF'}; transition:all 0.15s ease;">
            <div style="display:flex; align-items:center; gap:8px;">
              <span style="font-size:20px;">${t.icon || '🧬'}</span>
              <div>
                <div style="font-weight:800; font-size:12.5px; color:#0F172A;">${t.name}</div>
                ${toolVi}
              </div>
            </div>
            ${t.desc ? `<div style="font-size:10.5px; color:#64748B; margin-top:4px;">${t.desc}</div>` : ''}
          </div>
        `;
      }).join('');

      var guideHint = isImmersion ? cur.guide.hint : (isBridge ? `${cur.guide.hint}<br><span style="color:#0284C7; font-style:italic;">${cur.guide.hintVi}</span>` : `${cur.guide.hint} <span style="color:#0284C7; font-size:10.5px;">(${cur.guide.hintVi})</span>`);

      sidePanelHtml = `
        <div class="v2-lab-sidebar" style="width:100%; max-width:320px; min-width:280px; background:#F8FAFC; border-radius:12px; border:1.5px solid #E2E8F0; padding:16px; box-sizing:border-box;">
          <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:10px;">
            TOOLKIT ${isBridge ? '(Hộp công cụ)' : ''}
          </div>
          ${toolsHtml}
          <div style="margin-top:14px; font-size:11px; color:#64748B; line-height:1.4;">
            💡 ${guideHint}
          </div>
        </div>
      `;
    } else {
      var actionText = isImmersion ? cur.guide.whatToDo : (isBridge ? `${cur.guide.whatToDo}<div style="color:#0284C7; font-style:italic; margin-top:2px;">${cur.guide.whatToDoVi}</div>` : `${cur.guide.whatToDo}`);
      var lookForText = isImmersion ? cur.guide.lookFor : (isBridge ? `${cur.guide.lookFor}<div style="color:#0284C7; font-style:italic; margin-top:2px;">${cur.guide.lookForVi}</div>` : `${cur.guide.lookFor}`);
      var sideHint = isImmersion ? cur.guide.hint : (isBridge ? `${cur.guide.hint}<div style="color:#0369A1; font-style:italic; margin-top:2px;">${cur.guide.hintVi}</div>` : `${cur.guide.hint}`);

      sidePanelHtml = `
        <div class="v2-lab-sidebar" style="width:100%; max-width:320px; min-width:280px; background:#F8FAFC; border-radius:12px; border:1.5px solid #E2E8F0; padding:16px; box-sizing:border-box;">
          <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:10px;">
            MISSION GUIDE ${isBridge ? '(Hướng dẫn)' : ''}
          </div>
          <div style="margin-bottom:10px;">
            <div style="font-size:11px; font-weight:800; color:#334155;">ACTION:</div>
            <div style="font-size:12px; color:#0F172A; margin-top:2px;">${actionText}</div>
          </div>
          <div style="margin-bottom:10px;">
            <div style="font-size:11px; font-weight:800; color:#334155;">LOOK FOR:</div>
            <div style="font-size:12px; color:#0F172A; margin-top:2px;">${lookForText}</div>
          </div>
          <div style="padding:8px 10px; background:#E0F2FE; border-radius:8px; border-left:3px solid #0284C7; font-size:11px; color:#0369A1;">
            💡 ${sideHint}
          </div>
        </div>
      `;
    }

    var feedbackHtml = '';
    if (isDone) {
      var successMsg = isImmersion ? cur.successEn : (isBridge ? `${cur.successEn}<br><span style="font-style:italic;">${cur.successVi}</span>` : `${cur.successEn} <span style="font-size:11.5px; opacity:0.9;">(${cur.successVi})</span>`);
      feedbackHtml = `
        <div style="margin-top:12px; padding:10px 14px; background:#ECFDF5; border:1.5px solid #10B981; border-radius:10px; color:#065F46; font-size:12.5px; font-weight:700;">
          ${successMsg}
        </div>
      `;
    } else if (lab.feedback) {
      feedbackHtml = `
        <div style="margin-top:12px; padding:10px 14px; background:#FEF2F2; border:1.5px solid #EF4444; border-radius:10px; color:#991B1B; font-size:12.5px; font-weight:700;">
          ${lab.feedback}
        </div>
      `;
    }

    var subTitleHtml = isImmersion ? '' : (isBridge ? `<div style="font-size:13px; color:#0284C7; font-style:italic;">${cur.nameVi}</div>` : `<div style="font-size:12px; color:#64748B;"><span style="font-size:10px; font-weight:700; background:#E0F2FE; color:#0369A1; padding:1px 5px; border-radius:3px; margin-right:4px;">VN</span>${cur.nameVi}</div>`);
    var instructionHtml = isImmersion ? cur.instruction : (isBridge ? `${cur.instruction} <span style="color:#0284C7; font-style:italic; display:block; margin-top:2px;">${cur.instructionVi}</span>` : `${cur.instruction}`);

    return `
      <div class="v2-lab-container card" style="background:#FFFFFF; border-radius:16px; border:1.5px solid #CBD5E1; padding:24px; box-sizing:border-box; width:100%; height:auto; min-height:0;">
        <!-- Top Mission Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px; border-bottom:1.5px solid #F1F5F9; padding-bottom:14px;">
          <div>
            <div style="font-size:11.5px; font-weight:800; color:#0284C7; text-transform:uppercase; letter-spacing:0.8px;">
              STAGE 5 · VISUAL LAB V2 · MISSION ${cur.id} OF 6
            </div>
            <h2 style="font-size:18px; font-weight:900; color:#0F172A; margin:4px 0 0 0;">
              ${cur.name}
            </h2>
            ${subTitleHtml}
          </div>
          <div style="display:flex; align-items:center; flex-wrap:wrap;">
            ${stepsHtml}
          </div>
        </div>

        <!-- Instruction Strip -->
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; background:#F8FAFC; border-radius:10px; padding:10px 14px; margin-bottom:16px;">
          <div>
            <span style="display:inline-block; padding:4px 8px; border-radius:6px; background:#0284C7; color:#FFFFFF; font-size:11px; font-weight:800; margin-right:8px;">
              ${isImmersion ? cur.actionBadge : cur.actionBadge}
            </span>
            <span style="font-size:13px; font-weight:700; color:#1E293B;">
              ${instructionHtml}
            </span>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button type="button" class="btn btn-utility rnat-lab-btn" data-act="reset-mission" style="min-height:44px; height:44px; border-radius:10px; padding:0 18px; font-weight:600; display:inline-flex; align-items:center; gap:8px;">↺ Reset Mission</button>
            <button type="button" class="btn btn-utility rnat-lab-btn" data-act="replay-lab" style="min-height:44px; height:44px; border-radius:10px; padding:0 18px; font-weight:600; display:inline-flex; align-items:center; gap:8px;">🔄 Replay All</button>
          </div>
        </div>

        <!-- Main Body: 70/30 Grid (Step 27E65 Contract) -->
        <div class="visual-lab-body" style="display:grid; grid-template-columns:minmax(0, 1fr) minmax(280px, 320px); gap:20px; align-items:start; width:100%; box-sizing:border-box;">
          <div class="visual-lab-main-panel v2-lab-canvas-wrap" style="min-width:0; height:auto; min-height:0; width:100%; border-radius:12px; border:1.5px solid #E2E8F0; padding:18px; background:#FFFFFF; position:relative; box-sizing:border-box;">
            ${lab.currentMission === 1 ? renderM1ChoiceGrid(!isImmersion) : `
              <div style="transform:scale(${lab.zoomLevel / 100}); transform-origin:center top; transition:transform 0.2s ease;">
                ${renderCanvasSvg(normalizedMode)}
              </div>
            `}
          </div>
          <div class="visual-lab-guide-panel" style="width:100%; max-width:320px; min-width:280px; box-sizing:border-box;">
            ${sidePanelHtml}
          </div>
        </div>

        ${feedbackHtml}

        <!-- Bottom Controls -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; border-top:1.5px solid #F1F5F9; padding-top:16px;">
          <button type="button" class="btn btn-secondary rnat-lab-btn" data-act="prev-mission" ${lab.currentMission === 1 ? 'disabled' : ''} style="min-height:46px; height:46px; border-radius:10px; font-size:13.5px; font-weight:700; padding:0 20px; border:2px solid #0284C7; color:#0284C7; background:#FFFFFF;">
            ← Previous Mission
          </button>

          <div>
            ${lab.currentMission < MISSIONS.length ? `
              <button type="button" class="btn btn-primary rnat-lab-btn" data-act="next-mission" ${!isDone ? 'disabled' : ''} style="min-height:46px; height:46px; border-radius:10px; font-size:13.5px; font-weight:700; padding:0 24px; background:${isDone ? '#0284C7' : '#94A3B8'}; border:2px solid ${isDone ? '#0284C7' : '#94A3B8'}; color:#FFFFFF; opacity:${isDone ? '1' : '0.65'}; cursor:${isDone ? 'pointer' : 'not-allowed'};">
                Next Mission (${lab.currentMission + 1}/6) →
              </button>
            ` : `
              <a href="#/rna-transcription/practice" class="btn btn-primary btn-cta-lg" style="min-height:46px; height:46px; border-radius:10px; font-size:14px; font-weight:800; background:#10B981; border-color:#10B981; text-decoration:none;">
                Complete Visual Lab &amp; Continue →
              </a>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // --------------------------------------------------------------------------
  // EVENT ATTACHMENT
  // --------------------------------------------------------------------------
  function attachVisualLabEvents(mode, rerender) {
    if (typeof document === 'undefined') return;

    // Step bubble navigation
    document.querySelectorAll('[data-mission-step]').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var step = parseInt(el.getAttribute('data-mission-step'), 10);
        if (step >= 1 && step <= MISSIONS.length) {
          lab.currentMission = step;
          lab.feedback = null;
          lab.selectedTool = null;
          rerender();
        }
      });
      el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Tool click
    document.querySelectorAll('.rnat-tool-card').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var tid = el.getAttribute('data-tool-id');
        lab.selectedTool = (lab.selectedTool === tid) ? null : tid;
        rerender();
      });
      el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Mission 1: Card clicks (HTML choice cards or SVG fallback)
    document.querySelectorAll('.rnat-m1-choice-card, .rnat-m1-card').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var cid = el.getAttribute('data-card-id');
        var idx = lab.m1Selected.indexOf(cid);
        if (idx !== -1) {
          lab.m1Selected.splice(idx, 1);
        } else {
          if (lab.m1Selected.length < 3) {
            lab.m1Selected.push(cid);
          }
        }
        rerender();
      });
      el.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Mission 2: Strand clicks
    document.querySelectorAll('.rnat-m2-strand').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var sid = el.getAttribute('data-strand-id');
        lab.m2SelectedStrand = sid;
        rerender();
      });
    });

    // Mission 3: Promoter slot click
    document.querySelectorAll('.rnat-m3-slot').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        lab.m3Placed = true;
        rerender();
      });
    });

    // Mission 4: Click tool base to elongate
    if (lab.currentMission === 4 && lab.selectedTool) {
      var baseMatch = lab.selectedTool.replace('base-', '');
      var nextIdx = lab.m4Built.length;
      if (nextIdx < 4) {
        var exp = lab.m4Expected[nextIdx];
        if (baseMatch === exp) {
          lab.m4Built.push(baseMatch);
          lab.feedback = null;
        } else {
          lab.feedback = `Incorrect nucleotide '${baseMatch}'. The template base is '${lab.m4Template[nextIdx]}'. In RNA, Adenine pairs with Uracil (A-U), and Thymine pairs with Adenine (T-A).`;
        }
        lab.selectedTool = null;
        rerender();
      }
    }

    // Mission 5: Termination button
    document.querySelectorAll('.rnat-m5-btn').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        lab.m5Terminated = true;
        rerender();
      });
    });

    // Mission 6: RT slot and cDNA synthesis
    document.querySelectorAll('.rnat-m6-rt-slot').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        lab.m6RtPlaced = true;
        rerender();
      });
    });

    document.querySelectorAll('.rnat-m6-synth-btn').forEach(function(el) {
      el.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        lab.m6CdnaBuilt = true;
        rerender();
      });
    });

    // General button actions
    document.querySelectorAll('.rnat-lab-btn').forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var act = btn.getAttribute('data-act');
        if (act === 'prev-mission') {
          if (lab.currentMission > 1) {
            lab.currentMission--;
            lab.feedback = null;
            lab.selectedTool = null;
          }
        } else if (act === 'next-mission') {
          if (lab.currentMission < MISSIONS.length && isMissionComplete(lab.currentMission)) {
            lab.currentMission++;
            lab.feedback = null;
            lab.selectedTool = null;
          }
        } else if (act === 'reset-mission') {
          resetCurrentMission();
        } else if (act === 'replay-lab') {
          resetAllLabForReplay();
        }
        rerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });
  }

  // --------------------------------------------------------------------------
  // EXPORT MODULE
  // --------------------------------------------------------------------------
  if (typeof window !== 'undefined') {
    window.BioBridgeRnaTranscriptionLab = {
      MISSIONS: MISSIONS,
      render: renderVisualLabHtml,
      attachEvents: attachVisualLabEvents,
      getLabState: function() { return lab; },
      resetForReplay: resetAllLabForReplay
    };
  }
})();
