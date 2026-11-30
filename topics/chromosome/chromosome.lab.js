// ==========================================================================
// BIOBRIDGE — TOPIC 8: CHROMOSOME (NHIỄM SẮC THỂ)
// INTERACTIVE VISUAL LAB V2: Chromosome Architecture & Compaction Simulator
// 6 Missions: Karyotype Anatomy, Nucleosome Assembly, Compaction Hierarchy, Kinetochore Alignment, Telomere Protection, Locus Mapping
// Local-First Zero-Build Vanilla JS | Constitutional Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'chromosome';

  var LAB_STATE = {
    currentMission: 1,
    missionsCompleted: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    selectedAnswers: { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null },
    feedback: null,
    feedbackType: null // 'success' or 'error'
  };

  var MISSIONS = [
    {
      num: 1,
      id: 'm1',
      titleEn: 'Mission 1: Chromosome Anatomy & Primary Constriction',
      titleVi: 'Nhiệm vụ 1: Cấu trúc hình thái & Vị trí tâm động',
      instructionEn: 'A metaphase chromosome exhibits a characteristic constriction dividing it into two arms. Identify the primary constriction and its structural division:',
      instructionVi: 'Ở kì giữa, nhiễm sắc thể xuất hiện một eo thắt đặc trưng chia thành 2 cánh. Hãy xác định đúng eo thắt sơ cấp và các phần mà nó phân chia:',
      optionsEn: [
        { id: 'optA', text: 'Telomere: divides chromosome into RNA and DNA regions', correct: false, explain: 'Incorrect. Telomeres are end caps, not the central dividing constriction.' },
        { id: 'optB', text: 'Centromere (Primary constriction): divides chromosome into short arm (p) and long arm (q)', correct: true, explain: 'Correct! The centromere is the primary constriction that joins sister chromatids and defines the p (petite/short) and q (long) arms.' },
        { id: 'optC', text: 'Secondary constriction: divides chromosome into histone octamers', correct: false, explain: 'Incorrect. Secondary constrictions organize nucleoli (NOR), not arms p and q.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Đầu mút (Telomere): chia NST thành vùng RNA và vùng DNA', correct: false, explain: 'Chưa đúng. Telomere là vùng đầu mút bảo vệ, không phải eo thắt chia cánh.' },
        { id: 'optB', text: 'Tâm động (Eo thắt sơ cấp): chia NST thành cánh ngắn (p) và cánh dài (q)', correct: true, explain: 'Chính xác! Tâm động là eo thắt sơ cấp nối 2 chromatid và chia nhiễm sắc thể thành cánh ngắn (p) và cánh dài (q).' },
        { id: 'optC', text: 'Eo thứ cấp: chia NST thành các khối bát tử histone', correct: false, explain: 'Chưa đúng. Eo thứ cấp là vùng tổ chức hạch nhân (NOR), không chia cánh p và q.' }
      ]
    },
    {
      num: 2,
      id: 'm2',
      titleEn: 'Mission 2: Nucleosome Assembly Challenge',
      titleVi: 'Nhiệm vụ 2: Lắp ráp đơn vị cấu trúc Nucleosome',
      instructionEn: 'Assemble the fundamental chromatin building block: how many core histone molecules and what length of genomic DNA form a single nucleosome core?',
      instructionVi: 'Lắp ráp đơn vị cấu trúc cơ bản của chất nhiễm sắc: bao nhiêu phân tử histone lõi và đoạn DNA dài bao nhiêu tạo nên một nucleosome hoàn chỉnh?',
      optionsEn: [
        { id: 'optA', text: '4 histone molecules (1 each of H1, H2, H3, H4) wound by 50 bp DNA', correct: false, explain: 'Incorrect. The nucleosome core consists of an octamer of 8 histones, not 4.' },
        { id: 'optB', text: '16 histone molecules wound 3 full turns by 300 bp DNA', correct: false, explain: 'Incorrect. A nucleosome has exactly 8 core histones and ~146 bp of DNA.' },
        { id: 'optC', text: 'An octamer of 8 histones (2 copies each of H2A, H2B, H3, H4) wound ~1.75 turns by ~146 bp DNA', correct: true, explain: 'Correct! An octamer of 8 histones wrapped 1.65–1.75 turns by ~146 base pairs of DNA forms the ~10 nm nucleosome core.' }
      ],
      optionsVi: [
        { id: 'optA', text: '4 phân tử histone (mỗi loại H1, H2, H3, H4 có 1 phân tử) quấn bởi 50 bp DNA', correct: false, explain: 'Chưa đúng. Lõi nucleosome gồm 8 phân tử histone, không phải 4.' },
        { id: 'optB', text: '16 phân tử histone quấn 3 vòng tròn bởi 300 bp DNA', correct: false, explain: 'Chưa đúng. Nucleosome chỉ gồm 8 phân tử histone và khoảng 146 cặp nucleotide.' },
        { id: 'optC', text: 'Khối 8 histone (mỗi loại H2A, H2B, H3, H4 có 2 phân tử) quấn ~1¾ vòng bởi ~146 cặp nucleotide', correct: true, explain: 'Chính xác! Khối bát tử gồm 8 phân tử (mỗi loại H2A, H2B, H3, H4 có 2 phân tử) được quấn bởi ~146 cặp nucleotide (~1,75 vòng) tạo nên hạt nucleosome đường kính ~10 nm.' }
      ]
    },
    {
      num: 3,
      id: 'm3',
      titleEn: 'Mission 3: Chromatin Compaction Hierarchy',
      titleVi: 'Nhiệm vụ 3: Thang đo các cấp độ đóng xoắn',
      instructionEn: 'Determine the correct structural diameter progression for chromatin compaction from DNA to condensed chromatid:',
      instructionVi: 'Xác định thứ tự kích thước đường kính chính xác của các cấp độ đóng xoắn từ phân tử DNA đến chromatid co xoắn:',
      optionsEn: [
        { id: 'optA', text: 'DNA (2 nm) → Basic Nucleosome Fiber (10 nm) → Chromatin Fiber (30 nm) → Looped Domains / Supercoil (300 nm) → Chromatid (700 nm)', correct: true, explain: 'Correct! This is the canonical textbook packaging hierarchy: 2 nm → 10 nm → 30 nm → 300 nm → 700 nm (duplicated chromosome = 1400 nm).' },
        { id: 'optB', text: 'DNA (10 nm) → Nucleosome (30 nm) → Solenoid (300 nm) → Chromatid (1400 nm)', correct: false, explain: 'Incorrect. DNA double helix diameter is 2 nm, and basic nucleosome fiber is 10 nm.' },
        { id: 'optC', text: 'DNA (2 nm) → 300 nm Fiber → 30 nm Fiber → 10 nm Fiber → Chromatid (700 nm)', correct: false, explain: 'Incorrect. Packaging progresses from smaller to larger diameters, not backwards.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'DNA (2 nm) → Sợi cơ bản (10 nm) → Sợi nhiễm sắc (30 nm) → Sợi siêu xoắn (300 nm) → Chromatid (700 nm)', correct: true, explain: 'Chính xác! Chuẩn kiến thức SGK: DNA (2 nm) → Sợi cơ bản / nucleosome (10 nm) → Sợi nhiễm sắc (30 nm) → Vùng xếp cuộn / siêu xoắn (300 nm) → Chromatid (700 nm) → NST kép kì giữa (1400 nm).' },
        { id: 'optB', text: 'DNA (10 nm) → Nucleosome (30 nm) → Solenoid (300 nm) → Chromatid (1400 nm)', correct: false, explain: 'Chưa đúng. DNA kép có đường kính 2 nm, sợi nucleosome cơ bản là 10 nm.' },
        { id: 'optC', text: 'DNA (2 nm) → Sợi 300 nm → Sợi 30 nm → Sợi 10 nm → Chromatid (700 nm)', correct: false, explain: 'Chưa đúng. Trình tự đóng xoắn phải tăng dần kích thước từ bé đến lớn.' }
      ]
    },
    {
      num: 4,
      id: 'm4',
      titleEn: 'Mission 4: Centromere & Kinetochore Alignment',
      titleVi: 'Nhiệm vụ 4: Thể động và sự bám dính của thoi phân bào',
      instructionEn: 'During cell division, spindle fibers attach to the chromosome to separate sister chromatids. Where and how do they bind?',
      instructionVi: 'Trong phân bào, thoi vô sắc đính vào nhiễm sắc thể để kéo tách 2 chromatid chị em. Thoi vô sắc bám vào vị trí nào và theo cơ chế nào?',
      optionsEn: [
        { id: 'optA', text: 'They bind directly to the telomeres at the terminal chromosome tips', correct: false, explain: 'Incorrect. Spindle fibers bind at kinetochore plates at the centromere, never to telomeres.' },
        { id: 'optB', text: 'They bind randomly along any linker DNA segment between nucleosomes', correct: false, explain: 'Incorrect. Spindle attachment is strictly localized to the kinetochores.' },
        { id: 'optC', text: 'They bind to the protein kinetochore discs assembled on opposite sides of the centromere', correct: true, explain: 'Correct! Protein complexes called kinetochores assemble on either side of the centromere DNA, serving as anchoring sites for spindle microtubules.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Đính trực tiếp vào các telomere ở hai đầu mút của nhiễm sắc thể', correct: false, explain: 'Chưa đúng. Thoi vô sắc đính vào thể động tại tâm động, không bám vào đầu mút telomere.' },
        { id: 'optB', text: 'Đính ngẫu nhiên vào bất kỳ đoạn DNA nối nào giữa các nucleosome', correct: false, explain: 'Chưa đúng. Thoi vô sắc chỉ bám chuyên biệt vào thể động tại tâm động.' },
        { id: 'optC', text: 'Đính vào đĩa thể động (kinetochore) cấu tạo từ protein nằm ở hai bên tâm động', correct: true, explain: 'Chính xác! Thể động (kinetochore) là phức hệ protein định vị ở hai phía của tâm động, là điểm neo để vi ống thoi phân bào bám vào và kéo 2 chromatid về hai cực tế bào.' }
      ]
    },
    {
      num: 5,
      id: 'm5',
      titleEn: 'Mission 5: Telomere Protection & Genomic Stability',
      titleVi: 'Nhiệm vụ 5: Chức năng bảo vệ của Telomere',
      instructionEn: 'What vital biological role do telomeres perform at the terminal ends of eukaryotic chromosomes?',
      instructionVi: 'Telomere ở các đầu mút nhiễm sắc thể nhân thực đảm nhiệm vai trò sinh học tối quan trọng nào?',
      optionsEn: [
        { id: 'optA', text: 'They code for histone proteins and transcription factors', correct: false, explain: 'Incorrect. Telomeres consist of repetitive non-coding sequences (e.g. TTAGGG in humans).' },
        { id: 'optB', text: 'They protect chromosome ends from degradation and prevent chromosomes from fusing together', correct: true, explain: 'Correct! Telomeres cap the ends of linear chromosomes, shielding them from nucleases and preventing illegitimate end-to-end fusions.' },
        { id: 'optC', text: 'They replicate DNA in the 3′ → 5′ direction', correct: false, explain: 'Incorrect. DNA synthesis is always 5′ → 3′; telomeres do not reverse synthesis direction.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Mã hóa cho các protein histone và các yếu tố phiên mã', correct: false, explain: 'Chưa đúng. Telomere gồm các trình tự lặp lại không mã hóa protein (ở người là 5′-TTAGGG-3′).' },
        { id: 'optB', text: 'Bảo vệ đầu mút NST không bị enzyme thoái hóa và ngăn các NST dính vào nhau', correct: true, explain: 'Chính xác! Đầu mút telomere đóng vai trò như nắp chụp bảo vệ DNA không bị bào mòn và ngăn các đầu đứt gãy dính bất thường vào nhau.' },
        { id: 'optC', text: 'Thực hiện nhân đôi DNA theo chiều 3′ → 5′', correct: false, explain: 'Chưa đúng. Tổng hợp DNA luôn theo chiều 5′ → 3′.' }
      ]
    },
    {
      num: 6,
      id: 'm6',
      titleEn: 'Mission 6: Locus Mapping on Homologous Chromosomes',
      titleVi: 'Nhiệm vụ 6: Định vị Locus trên cặp tương đồng',
      instructionEn: 'In a diploid somatic cell, where are the two alleles of a heterozygous gene (Aa) located?',
      instructionVi: 'Trong tế bào sinh dưỡng lưỡng bội, hai allele của một gene dị hợp tử (Aa) nằm ở đâu trên bộ nhiễm sắc thể?',
      optionsEn: [
        { id: 'optA', text: 'Both alleles reside side-by-side on the exact same single chromatid', correct: false, explain: 'Incorrect. Alleles of a diploid gene are on separate homologous chromosomes.' },
        { id: 'optB', text: 'Allele A is on chromosome 1, while allele a is on chromosome 21', correct: false, explain: 'Incorrect. Alleles of the same gene must reside on the matching homologous pair.' },
        { id: 'optC', text: 'Allele A and allele a occupy the identical locus position on the two homologous chromosomes', correct: true, explain: 'Correct! In diploid cells, homologous chromosomes carry corresponding alleles at the exact same physical coordinates (locus).' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Cả hai allele nằm sát cạnh nhau trên cùng một chromatid đơn lẻ', correct: false, explain: 'Chưa đúng. Hai allele của cơ thể lưỡng bội nằm trên 2 chiếc của cặp tương đồng.' },
        { id: 'optB', text: 'Allele A nằm ở NST số 1, còn allele a nằm ở NST số 21', correct: false, explain: 'Chưa đúng. Các allele của cùng một gene luôn nằm trên cùng một cặp tương đồng.' },
        { id: 'optC', text: 'Allele A và allele a chiếm cùng một vị trí locus tương ứng trên hai chiếc NST tương đồng', correct: true, explain: 'Chính xác! Ở tế bào lưỡng bội, cặp NST tương đồng (1 từ bố, 1 từ mẹ) mang các allele của cùng một gene tại cùng một vị trí locus xác định.' }
      ]
    }
  ];

  function getLearningMode() {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m) return m.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return (window.PlatformPreferencesStore.getLearningMode() || '').toLowerCase();
    }
    return 'scaffold';
  }

  function getTopicState() {
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
      return window.BioBridgeTopicStateAdapter.load(TOPIC_ID) || {};
    }
    return {};
  }

  function saveTopicState(st) {
    if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
      window.BioBridgeTopicStateAdapter.save(TOPIC_ID, st);
    }
  }

  function renderVisualLabWorkspace() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    var currentM = MISSIONS[LAB_STATE.currentMission - 1];
    var title = isImmersion ? currentM.titleEn : (isBridge ? currentM.titleEn + ' · ' + currentM.titleVi : currentM.titleEn);
    var titleSubVi = isScaffold ? `<div style="font-size:12.5px; color:#6B7280; font-weight:600; margin-top:2px;">${currentM.titleVi}</div>` : '';
    var instruction = isImmersion ? currentM.instructionEn : (isBridge ? currentM.instructionEn + '<br><span style="color:#6D28D9; font-size:13.5px; font-weight:600;">' + currentM.instructionVi + '</span>' : currentM.instructionEn + '<br><span style="color:#6B7280; font-size:12.5px;">' + currentM.instructionVi + '</span>');

    var completedCount = Object.keys(LAB_STATE.missionsCompleted).filter(function(k) {
      return LAB_STATE.missionsCompleted[k];
    }).length;

    var tabsHtml = MISSIONS.map(function(m) {
      var isCur = m.num === LAB_STATE.currentMission;
      var isDone = LAB_STATE.missionsCompleted[m.num];
      var bg = isCur ? '#8B5CF6' : (isDone ? '#10B981' : '#EDE9FE');
      var color = (isCur || isDone) ? '#FFFFFF' : '#6D28D9';
      var border = isCur ? '#7C3AED' : '#DDD6FE';
      var icon = isDone ? '✓ ' : '';

      return `
        <button class="lab-mission-tab-btn" data-mission="${m.num}" style="padding:8px 14px; background:${bg}; color:${color}; border:1.5px solid ${border}; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer; transition:all 0.15s ease;">
          ${icon}M${m.num}
        </button>
      `;
    }).join('');

    var optionsHtml = currentM.optionsEn.map(function(optEn, idx) {
      var optVi = currentM.optionsVi[idx];
      var isSelected = LAB_STATE.selectedAnswers[LAB_STATE.currentMission] === optEn.id;
      var optBorder = isSelected ? '#8B5CF6' : '#E2E8F0';
      var optBg = isSelected ? '#F5F3FF' : '#FFFFFF';

      var textDisplay = '';
      if (isImmersion) {
        textDisplay = optEn.text;
      } else if (isBridge) {
        textDisplay = '<strong>' + optEn.text + '</strong><div style="font-size:12.5px; color:#6D28D9; margin-top:3px;">' + (optVi ? optVi.text : '') + '</div>';
      } else {
        // Scaffold: English primary with small Vietnamese hint
        textDisplay = optEn.text + (optVi ? '<div style="font-size:12px; color:#6B7280; margin-top:2px;">(' + optVi.text + ')</div>' : '');
      }

      return `
        <label style="display:flex; align-items:flex-start; gap:12px; padding:12px 14px; background:${optBg}; border:1.5px solid ${optBorder}; border-radius:8px; margin-bottom:10px; cursor:pointer;">
          <input type="radio" name="lab-mission-option" value="${optEn.id}" ${isSelected ? 'checked' : ''} style="margin-top:3px; accent-color:#8B5CF6; width:16px; height:16px;">
          <div style="font-size:14px; line-height:1.5; color:#1F2937;">
            ${textDisplay}
          </div>
        </label>
      `;
    }).join('');

    return `
      <div class="card visual-lab-card" style="padding:24px; margin-bottom:20px; border:1.5px solid #DDD6FE; border-radius:12px; background:#FFFFFF;">
        <!-- Top Lab Header -->
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px; border-bottom:1.5px solid #F3E8FF; padding-bottom:14px;">
          <div>
            <span style="display:inline-block; font-size:11px; font-weight:800; color:#8B5CF6; text-transform:uppercase; background:#F5F3FF; padding:4px 8px; border-radius:4px; margin-bottom:4px;">
              VISUAL LAB V2 · CHROMOSOME SIMULATOR
            </span>
            <h2 style="font-size:20px; font-weight:800; margin:0; color:#1F2937;">
              ${isImmersion ? 'Chromosome Architecture & Compaction Simulator' : (isBridge ? 'Chromosome Architecture & Compaction Simulator · Phòng thí nghiệm kiến trúc nhiễm sắc thể & đóng gói' : 'Chromosome Architecture & Compaction Simulator')}
            </h2>
          </div>
          <div style="font-size:13px; font-weight:700; color:#6D28D9; background:#EDE9FE; padding:6px 14px; border-radius:20px;">
            ${isImmersion ? 'Completed' : 'Tiến độ Lab'}: ${completedCount}/6 Missions
          </div>
        </div>

        <!-- Mission Tabs -->
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:20px;">
          ${tabsHtml}
        </div>

        <!-- Mission Content Workspace -->
        <div style="background:#FAF5FF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px; margin-bottom:20px;">
          <h3 style="font-size:16px; font-weight:800; color:#6D28D9; margin:0 0 8px 0;">${title}</h3>
          ${titleSubVi}
          <p style="font-size:14.5px; color:#374151; line-height:1.6; margin:0 0 16px 0;">${instruction}</p>

          <!-- Interactive Options Form -->
          <form id="form-lab-mission-options" style="margin-bottom:16px;">
            ${optionsHtml}
          </form>

          <!-- Verify Button -->
          <button id="btn-verify-mission" style="padding:10px 20px; background:#8B5CF6; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:13.5px; cursor:pointer; box-shadow:0 2px 4px rgba(139,92,246,0.3);">
            ${isImmersion ? 'Verify Scientific Prediction' : 'Kiểm tra dự đoán khoa học'}
          </button>
        </div>

        <!-- Live Scientific Feedback Box -->
        <div id="lab-feedback-box" style="display:${LAB_STATE.feedback ? 'block' : 'none'}; padding:14px; border-radius:8px; margin-bottom:20px; font-size:13.5px; line-height:1.5; background:${LAB_STATE.feedbackType === 'success' ? '#F0FDF4' : '#FEF2F2'}; border:1.5px solid ${LAB_STATE.feedbackType === 'success' ? '#86EFAC' : '#FCA5A5'}; color:${LAB_STATE.feedbackType === 'success' ? '#166534' : '#991B1B'};">
          ${LAB_STATE.feedback || ''}
        </div>

        <!-- Completion Callout & Next CTA -->
        ${completedCount === 6 ? `
          <div style="background:#ECFDF5; border:1.5px solid #6EE7B7; border-radius:10px; padding:18px; text-align:center;">
            <div style="font-size:24px; margin-bottom:6px;">🎉</div>
            <h4 style="margin:0 0 6px 0; color:#065F46; font-size:16px; font-weight:900;">
              ${isImmersion ? 'ALL 6 CHROMOSOME MISSIONS COMPLETED!' : 'CHÚC MỪNG! BẠN ĐÃ HOÀN THÀNH 6/6 NHIỆM VỤ LAB!'}
            </h4>
            <p style="margin:0 0 14px 0; font-size:13.5px; color:#047857;">
              ${isImmersion ? 'You have mastered chromosome packaging, landmarks, kinetochores, and loci distribution.' : 'Bạn đã làm chủ hoàn toàn các cấp độ đóng xoắn, mốc tâm động, thể động và phân bố locus gene.'}
            </p>
            <button id="btn-lab-continue-practice" style="padding:10px 24px; background:#10B981; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:14px; cursor:pointer; box-shadow:0 2px 4px rgba(16,185,129,0.3);">
              ${isImmersion ? 'CONTINUE TO PRACTICE & GAMES →' : 'TIẾP TỤC ĐẾN BƯỚC LUYỆN TẬP →'}
            </button>
          </div>
        ` : ''}
      </div>
    `;
  }

  function attachEvents(topicIdParam) {
    var activeTid = topicIdParam || TOPIC_ID;

    // Mission Tab Switching
    var tabs = document.querySelectorAll('.lab-mission-tab-btn');
    tabs.forEach(function(tab) {
      tab.addEventListener('click', function() {
        var num = parseInt(tab.getAttribute('data-mission'), 10);
        if (num && num >= 1 && num <= 6) {
          LAB_STATE.currentMission = num;
          LAB_STATE.feedback = null;
          LAB_STATE.feedbackType = null;
          rerenderLabWorkspace(activeTid);
        }
      });
    });

    // Option Radio Selection
    var radios = document.querySelectorAll('input[name="lab-mission-option"]');
    radios.forEach(function(radio) {
      radio.addEventListener('change', function() {
        LAB_STATE.selectedAnswers[LAB_STATE.currentMission] = radio.value;
      });
    });

    // Verify Prediction Button
    var verifyBtn = document.getElementById('btn-verify-mission');
    if (verifyBtn) {
      verifyBtn.addEventListener('click', function(e) {
        e.preventDefault();
        var mode = getLearningMode();
        var isImmersion = mode === 'immersion';
        var isBridge = mode === 'bridge';
        var selected = LAB_STATE.selectedAnswers[LAB_STATE.currentMission];
        if (!selected) {
          alert(isImmersion ? 'Please select a prediction option before verifying!' : 'Vui lòng chọn một phương án dự đoán trước khi kiểm tra!');
          return;
        }

        var currentM = MISSIONS[LAB_STATE.currentMission - 1];
        var chosenOptEn = currentM.optionsEn.find(function(o) { return o.id === selected; });
        var chosenOptVi = currentM.optionsVi.find(function(o) { return o.id === selected; });

        if (chosenOptEn && chosenOptEn.correct) {
          LAB_STATE.missionsCompleted[LAB_STATE.currentMission] = true;
          LAB_STATE.feedbackType = 'success';
          if (isImmersion) {
            LAB_STATE.feedback = '✓ ' + chosenOptEn.explain;
          } else if (isBridge) {
            LAB_STATE.feedback = '✓ ' + chosenOptEn.explain + '<br><span style="font-size:12.5px; opacity:0.9;">' + (chosenOptVi ? chosenOptVi.explain : '') + '</span>';
          } else {
            LAB_STATE.feedback = '✓ ' + chosenOptEn.explain + (chosenOptVi ? ' <span style="font-size:12px; opacity:0.85;">(' + chosenOptVi.explain + ')</span>' : '');
          }

          // Save state to adapter
          var st = getTopicState();
          if (!st.visualLab) st.visualLab = {};
          st.visualLab.missionsCompleted = LAB_STATE.missionsCompleted;
          if (Object.keys(LAB_STATE.missionsCompleted).filter(function(k) { return LAB_STATE.missionsCompleted[k]; }).length === 6) {
            if (!st.completedStages) st.completedStages = [];
            if (st.completedStages.indexOf('visualLab') === -1) {
              st.completedStages.push('visualLab');
            }
            st.progress = Math.max(st.progress || 0, 71);
          }
          saveTopicState(st);
        } else {
          LAB_STATE.feedbackType = 'error';
          var fallbackErr = isImmersion ? 'Incorrect. Re-evaluate the chromosome compaction mechanism.' : 'Chưa chính xác. Hãy suy nghĩ lại.';
          var explainEn = chosenOptEn ? chosenOptEn.explain : fallbackErr;
          var explainVi = chosenOptVi ? chosenOptVi.explain : fallbackErr;
          if (isImmersion) {
            LAB_STATE.feedback = '✗ ' + explainEn;
          } else if (isBridge) {
            LAB_STATE.feedback = '✗ ' + explainEn + '<br><span style="font-size:12.5px; opacity:0.9;">' + explainVi + '</span>';
          } else {
            LAB_STATE.feedback = '✗ ' + explainEn + (chosenOptVi ? ' <span style="font-size:12px; opacity:0.85;">(' + explainVi + ')</span>' : '');
          }
        }

        rerenderLabWorkspace(activeTid);
      });
    }

    // Continue to practice button
    var contBtn = document.getElementById('btn-lab-continue-practice');
    if (contBtn) {
      contBtn.addEventListener('click', function() {
        if (typeof window !== 'undefined' && window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') {
          window.BioBridgeRouter.navigate('#/chromosome/practice');
        } else {
          window.location.hash = '#/chromosome/practice';
        }
      });
    }
  }

  function rerenderLabWorkspace(topicId) {
    var container = document.querySelector('.stage-body-content') || document.getElementById('main-content');
    if (container) {
      container.innerHTML = renderVisualLabWorkspace();
      attachEvents(topicId);
    }
  }

  // Export Lab Package
  var ChromosomeLab = {
    renderVisualLabWorkspace: renderVisualLabWorkspace,
    renderVisualLab: renderVisualLabWorkspace,
    attachEvents: attachEvents,
    getMissionState: function() { return LAB_STATE; }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeChromosomeLab = ChromosomeLab;
    window.BIOBRIDGE_TOPIC_CHROMOSOME_LAB = ChromosomeLab;
  }
})();
