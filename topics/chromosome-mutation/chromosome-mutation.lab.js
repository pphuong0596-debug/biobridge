// ==========================================================================
// BIOBRIDGE — TOPIC 9: CHROMOSOME MUTATION (ĐỘT BIẾN NHIỄM SẮC THỂ)
// INTERACTIVE VISUAL LAB V2: Chromosome Rearrangement & Karyotype Simulator
// 6 Missions: Normal Karyotype, Deletion & Duplication, Inversion & Translocation, Meiosis I Nondisjunction, Meiosis II Nondisjunction, Colchicine Polyploidy
// Local-First Zero-Build Vanilla JS | Constitutional Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'chromosome-mutation';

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
      titleEn: 'Mission 1: Diploid Karyotype & Genome Architecture',
      titleVi: 'Nhiệm vụ 1: Khảo sát bộ NST lưỡng bội & Cấu trúc hệ gene',
      instructionEn: 'A somatic cell of a diploid organism possesses pairs of homologous chromosomes. Identify the baseline chromosomal constitution before any mutation occurs:',
      instructionVi: 'Một tế bào sinh dưỡng của sinh vật lưỡng bội mang các cặp nhiễm sắc thể tương đồng. Hãy xác định đặc điểm cấu trúc chuẩn của bộ NST trước khi xảy ra đột biến:',
      optionsEn: [
        { id: 'optA', text: 'All chromosomes are fused into a single giant circular plasmid ring', correct: false, explain: 'Incorrect. Eukaryotes have multiple linear chromosomes, not circular plasmids.' },
        { id: 'optB', text: 'Each somatic cell contains 2n linear chromosomes arranged in homologous pairs with identical locus maps', correct: true, explain: 'Correct! Baseline diploid somatic cells contain 2n chromosomes in matching homologous pairs inherited from both parents.' },
        { id: 'optC', text: 'Chromosomes vary randomly in count from 1n to 10n in every cell cycle phase', correct: false, explain: 'Incorrect. Healthy somatic cells maintain a strictly stable diploid (2n) count.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Tất cả các nhiễm sắc thể đều dính liền nhau thành một vòng plasmid khổng lồ', correct: false, explain: 'Chưa đúng. Sinh vật nhân thực có nhiều NST mạch thẳng, không phải plasmid vòng.' },
        { id: 'optB', text: 'Mỗi tế bào sinh dưỡng chứa 2n nhiễm sắc thể mạch thẳng tồn tại thành các cặp tương đồng với các locus đối ứng', correct: true, explain: 'Chính xác! Tế bào sinh dưỡng lưỡng bội bình thường chứa 2n nhiễm sắc thể chia thành các cặp tương đồng nhận từ bố và mẹ với trật tự locus ổn định.' },
        { id: 'optC', text: 'Số lượng nhiễm sắc thể thay đổi ngẫu nhiên từ 1n đến 10n qua mỗi lần phân bào', correct: false, explain: 'Chưa đúng. Tế bào khỏe mạnh luôn duy trì ổn định bộ NST lưỡng bội 2n đặc trưng cho loài.' }
      ]
    },
    {
      num: 2,
      id: 'm2',
      titleEn: 'Mission 2: Deletion & Duplication Diagnostic',
      titleVi: 'Nhiệm vụ 2: Chẩn đoán Mất đoạn & Lặp đoạn',
      instructionEn: 'Ionizing radiation causes two double-strand breaks on a chromosome arm. Unequal rejoining occurs. What biological outcome distinguishes a deletion from a duplication?',
      instructionVi: 'Tia phóng xạ gây đứt gãy kép trên một cánh nhiễm sắc thể. Quá trình hàn gắn không cân diễn ra. Điểm khác biệt sinh học mấu chốt nào phân biệt mất đoạn với lặp đoạn?',
      optionsEn: [
        { id: 'optA', text: 'Deletion increases gene copies; duplication deletes all genes from the nucleus', correct: false, explain: 'Incorrect. Deletion removes genes; duplication increases gene copies.' },
        { id: 'optB', text: 'Both mutations convert diploid autosomes directly into haploid sex chromosomes', correct: false, explain: 'Incorrect. Structural mutations rearrange segments, they do not change ploidy.' },
        { id: 'optC', text: 'Deletion causes loss of essential gene loci (often lethal or severe like Cri-du-chat 5p-); duplication increases copy number and gene dosage (like Bar eye in flies)', correct: true, explain: 'Correct! Deletions remove genetic material (loss of function), while duplications add redundant copies (altering gene dosage and providing evolutionary raw material).' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Mất đoạn làm tăng số lượng gene; lặp đoạn làm biến mất hoàn toàn các gene trong nhân', correct: false, explain: 'Chưa đúng. Mất đoạn làm mất gene; lặp đoạn làm tăng bản sao gene.' },
        { id: 'optB', text: 'Cả hai đột biến này đều biến đổi NST thường thành NST giới tính đơn bội', correct: false, explain: 'Chưa đúng. Đột biến cấu trúc sắp xếp lại đoạn, không thay đổi mức bội thể.' },
        { id: 'optC', text: 'Mất đoạn làm mất các locus gene thiết yếu (thường gây chết hoặc bệnh nặng như 5p-); lặp đoạn làm tăng số bản sao và liều lượng gene (như mắt dẹt Bar ở ruồi giấm)', correct: true, explain: 'Chính xác! Mất đoạn làm mất vật chất di truyền dẫn đến suy giảm sức sống hoặc tử vong; lặp đoạn làm tăng số bản sao gene, thay đổi liều lượng gene và cung cấp vật liệu cho tiến hóa.' }
      ]
    },
    {
      num: 3,
      id: 'm3',
      titleEn: 'Mission 3: Inversion vs Translocation Mechanism',
      titleVi: 'Nhiệm vụ 3: Cơ chế Đảo đoạn vs Chuyển đoạn',
      instructionEn: 'Evaluate a patient presenting with chronic myeloid leukemia (CML) carrying the Philadelphia chromosome. What structural mutation mechanism generates this diagnostic abnormality?',
      instructionVi: 'Khảo sát người bệnh ung thư máu ác tính (CML) mang nhiễm sắc thể Philadelphia. Cơ chế đột biến cấu trúc nào đã tạo ra bất thường chẩn đoán này?',
      optionsEn: [
        { id: 'optA', text: 'Paracentric inversion inside chromosome 21 without any partner chromosome', correct: false, explain: 'Incorrect. The Philadelphia chromosome involves chromosomes 9 and 22, not an inversion in 21.' },
        { id: 'optB', text: 'Reciprocal translocation between non-homologous chromosomes 9 and 22, creating a BCR-ABL oncogenic fusion gene', correct: true, explain: 'Correct! Translocation t(9;22)(q34;q11) exchanges segments between non-homologous chromosomes 9 and 22, generating the shortened Philadelphia chromosome (22q-) and BCR-ABL fusion.' },
        { id: 'optC', text: 'Complete failure of spindle microtubule assembly at telophase', correct: false, explain: 'Incorrect. That would cause polyploidy, not a specific reciprocal translocation.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Đảo đoạn ngoài tâm động xảy ra bên trong NST số 21 mà không cần NST đối tác', correct: false, explain: 'Chưa đúng. NST Philadelphia liên quan đến sự trao đổi giữa NST 9 và 22, không phải đảo đoạn NST 21.' },
        { id: 'optB', text: 'Chuyển đoạn tương hỗ giữa 2 NST không tương đồng số 9 và số 22, hình thành gene tổ hợp sinh ung thư BCR-ABL', correct: true, explain: 'Chính xác! Đột biến chuyển đoạn tương hỗ t(9;22) giữa hai NST không tương đồng đã chuyển đoạn mang gene ABL từ NST 9 sang ghép với gene BCR trên NST 22, tạo nên NST Philadelphia (22 ngắn lại) gây bệnh bạch cầu mạn tính.' },
        { id: 'optC', text: 'Sự cố tê liệt hoàn toàn của thoi phân bào ở kì cuối của quá trình nguyên phân', correct: false, explain: 'Chưa đúng. Tê liệt thoi phân bào sẽ gây ra hiện tượng đa bội hóa, không tạo ra NST chuyển đoạn tương hỗ.' }
      ]
    },
    {
      num: 4,
      id: 'm4',
      titleEn: 'Mission 4: Meiosis I Nondisjunction Simulator',
      titleVi: 'Nhiệm vụ 4: Mô phỏng không phân li trong Giảm phân I',
      instructionEn: 'A primary spermatocyte undergoes meiosis. One homologous chromosome pair fails to separate during Anaphase I. Predict the chromosomal composition of the 4 resulting sperm cells:',
      instructionVi: 'Một tế bào sinh tinh tiến hành giảm phân. Một cặp nhiễm sắc thể tương đồng không phân li ở kì sau I. Hãy dự đoán tỉ lệ và thành phần số lượng NST của 4 tinh trùng tạo thành:',
      optionsEn: [
        { id: 'optA', text: 'All 4 gametes are completely normal haploid (n)', correct: false, explain: 'Incorrect. Meiosis I nondisjunction causes abnormal segregation in all daughter cells.' },
        { id: 'optB', text: '2 normal gametes (n), 1 gamete (n + 1), and 1 gamete (n − 1)', correct: false, explain: 'Incorrect. That 2:1:1 pattern occurs during Meiosis II nondisjunction, not Meiosis I.' },
        { id: 'optC', text: '100% abnormal gametes: two gametes have (n + 1) and two gametes have (n − 1)', correct: true, explain: 'Correct! Both homologs travel to the same pole in Meiosis I. Following normal Meiosis II, two sperm receive an extra chromosome (n + 1) and two lack that chromosome (n − 1).' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Cả 4 giao tử tạo ra đều hoàn toàn bình thường mang bộ đơn bội (n)', correct: false, explain: 'Chưa đúng. Không phân li ở giảm phân I ảnh hưởng đến toàn bộ các tế bào con.' },
        { id: 'optB', text: '2 giao tử bình thường (n), 1 giao tử (n + 1) và 1 giao tử (n − 1)', correct: false, explain: 'Chưa đúng. Tỉ lệ 50% bình thường : 25% (n+1) : 25% (n-1) là do không phân li ở Giảm phân II.' },
        { id: 'optC', text: '100% giao tử bất thường: hai giao tử mang (n + 1) và hai giao tử mang (n − 1)', correct: true, explain: 'Chính xác! Do cặp tương đồng không phân li ở giảm phân I nên một tế bào con nhận cả 2 chiếc, tế bào kia không nhận chiếc nào; sau giảm phân II bình thường tạo ra 2 giao tử (n + 1) và 2 giao tử (n − 1).' }
      ]
    },
    {
      num: 5,
      id: 'm5',
      titleEn: 'Mission 5: Meiosis II Nondisjunction Simulator',
      titleVi: 'Nhiệm vụ 5: Mô phỏng không phân li trong Giảm phân II',
      instructionEn: 'Meiosis I finishes normally. In Anaphase II, sister chromatids of one chromosome fail to disjoin in one secondary oocyte. Predict the resulting gamete proportions:',
      instructionVi: 'Giảm phân I diễn ra bình thường. Ở kì sau II, hai chromatid của một nhiễm sắc thể không phân li ở một tế bào con. Hãy dự đoán tỉ lệ các giao tử tạo thành:',
      optionsEn: [
        { id: 'optA', text: '50% normal haploid gametes (n), 25% with (n + 1), and 25% with (n − 1)', correct: true, explain: 'Correct! The unaffected secondary cell divides normally to produce two normal (n) gametes. The affected secondary cell produces one (n + 1) and one (n − 1) gamete.' },
        { id: 'optB', text: '100% abnormal gametes with double chromosome counts (2n)', correct: false, explain: 'Incorrect. Only one of the two secondary cells experienced nondisjunction.' },
        { id: 'optC', text: '100% normal gametes because DNA polymerase repairs chromosome separation', correct: false, explain: 'Incorrect. DNA polymerase replicates DNA, it cannot reverse physical nondisjunction.' }
      ],
      optionsVi: [
        { id: 'optA', text: '50% giao tử đơn bội bình thường (n), 25% mang (n + 1) và 25% mang (n − 1)', correct: true, explain: 'Chính xác! Tế bào con không bị rối loạn phân chia bình thường tạo 2 giao tử (n) [50%]; tế bào con bị rối loạn không phân li 1 chromatid tạo 1 giao tử (n + 1) [25%] và 1 giao tử (n − 1) [25%].' },
        { id: 'optB', text: '100% giao tử đều bị đột biến mang bộ nhiễm sắc thể lưỡng bội (2n)', correct: false, explain: 'Chưa đúng. Chỉ có một trong hai tế bào con bị sự cố không phân li ở giảm phân II.' },
        { id: 'optC', text: '100% giao tử bình thường vì enzyme DNA polymerase tự động sửa chữa sự phân li', correct: false, explain: 'Chưa đúng. DNA polymerase nhân đôi DNA, không thể can thiệp kéo tách nhiễm sắc thể.' }
      ]
    },
    {
      num: 6,
      id: 'm6',
      titleEn: 'Mission 6: Colchicine & Polyploidy Induction',
      titleVi: 'Nhiệm vụ 6: Đa bội hóa thực nghiệm với Colchicine',
      instructionEn: 'A plant breeder treats diploid watermelon seedlings (2n = 22) with colchicine to double chromosome sets, then crosses the resulting tetraploid (4n) with a diploid (2n). What is the ploidy and phenotype of the progeny?',
      instructionVi: 'Một nhà chọn giống xử lý cây dưa hấu lưỡng bội (2n = 22) bằng colchicine để tứ bội hóa (4n), sau đó cho lai cây tứ bội (4n) với cây lưỡng bội (2n). Cây con lai có mức bội thể và đặc điểm gì?',
      optionsEn: [
        { id: 'optA', text: 'Haploid (n = 11), sterile with extremely miniature seeds', correct: false, explain: 'Incorrect. Crossing 4n (gamete 2n) with 2n (gamete n) produces triploid (3n), not haploid.' },
        { id: 'optB', text: 'Autotriploid (3n = 33), vigorous vegetative growth, sterile and seedless fruit', correct: true, explain: 'Correct! 2n gamete (from 4n) + 1n gamete (from 2n) = 3n triploid. Odd polyploids cannot pair homologous chromosomes evenly in meiosis, rendering them sterile and seedless.' },
        { id: 'optC', text: 'Allopolyploid amphidiploid (2nA + 2nB = 44) with fertile black seeds', correct: false, explain: 'Incorrect. This cross is within the same species (autopolyploid), not an interspecific hybrid.' }
      ],
      optionsVi: [
        { id: 'optA', text: 'Cây đơn bội (n = 11), bất thụ và quả mang các hạt kích thước siêu nhỏ', correct: false, explain: 'Chưa đúng. Lai 4n (giao tử 2n) với 2n (giao tử n) tạo hợp tử tam bội 3n, không phải đơn bội.' },
        { id: 'optB', text: 'Cây tam bội (3n = 33), cơ quan sinh dưỡng phát triển to khỏe, quả bất thụ không có hạt', correct: true, explain: 'Chính xác! Giao tử 2n kết hợp giao tử n tạo thể tam bội 3n = 33. Thể đa bội lẻ không thể bắt cặp tương đồng bình thường trong giảm phân nên không tạo hạt, sinh ra quả dưa hấu không hạt có giá trị kinh tế cao.' },
        { id: 'optC', text: 'Thể dị đa bội song nhị bội (2nA + 2nB = 44) sinh sản hữu tính tốt cho hạt đen', correct: false, explain: 'Chưa đúng. Đây là phép lai trong cùng một loài dưa hấu (tự đa bội), không phải lai xa khác loài.' }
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
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return window.LearningModeEngine.getCurrentMode();
    }
    return 'scaffold';
  }

  // ==========================================================================
  // 2.5D INTERACTIVE MISSION SCHEMATICS (SVG ENGINES)
  // ==========================================================================
  function renderMissionDiagram(mNum, mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';

    if (mNum === 1) {
      // Mission 1: Homologous Karyotype Architecture (2n = 4 baseline)
      return `
        <div style="background:#0F172A; border:1.5px solid #334155; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
            <span style="font-size:11px; font-weight:800; color:#38BDF8; text-transform:uppercase; letter-spacing:0.5px;">
              ${isImmersion ? 'CANONICAL DIPLOID HOMOLOGOUS PAIR (2n)' : 'BỘ NST LƯỠNG BỘI CHUẨN: CẶP TƯƠNG ĐỒNG (2n)'}
            </span>
            <span style="font-size:11px; background:#1E293B; color:#94A3B8; padding:3px 8px; border-radius:10px; border:1px solid #475569;">
              ${isImmersion ? 'Locus Map: A — B — C · D — E — F' : 'Bản đồ Locus: A — B — C · D — E — F'}
            </span>
          </div>
          <svg viewBox="0 0 680 140" width="100%" height="auto" style="display:block; max-width:680px; margin:0 auto;" role="img" aria-label="Homologous Chromosome Diagram">
            <defs>
              <linearGradient id="cm-m1-paternal" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#38BDF8" />
                <stop offset="100%" stop-color="#1D4ED8" />
              </linearGradient>
              <linearGradient id="cm-m1-maternal" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stop-color="#F472B6" />
                <stop offset="100%" stop-color="#BE185D" />
              </linearGradient>
            </defs>

            <!-- Background grid lines -->
            <line x1="50" y1="70" x2="630" y2="70" stroke="#1E293B" stroke-dasharray="4 4" />

            <!-- Paternal Chromosome 1 -->
            <g transform="translate(140, 20)">
              <!-- Arms -->
              <rect x="0" y="5" width="32" height="42" rx="8" fill="url(#cm-m1-paternal)" stroke="#60A5FA" stroke-width="1.5" />
              <circle cx="16" cy="50" r="7" fill="#F59E0B" stroke="#FDE68A" stroke-width="1.5" />
              <rect x="0" y="53" width="32" height="42" rx="8" fill="url(#cm-m1-paternal)" stroke="#60A5FA" stroke-width="1.5" />
              <!-- Bands with loci -->
              <rect x="2" y="12" width="28" height="6" fill="#1E3A8A" opacity="0.8" />
              <text x="16" y="18" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">A</text>
              <rect x="2" y="24" width="28" height="6" fill="#1E3A8A" opacity="0.8" />
              <text x="16" y="30" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">B</text>
              <rect x="2" y="36" width="28" height="6" fill="#1E3A8A" opacity="0.8" />
              <text x="16" y="42" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">C</text>
              <rect x="2" y="62" width="28" height="6" fill="#1E3A8A" opacity="0.8" />
              <text x="16" y="68" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">D</text>
              <rect x="2" y="74" width="28" height="6" fill="#1E3A8A" opacity="0.8" />
              <text x="16" y="80" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">E</text>
              <rect x="2" y="86" width="28" height="6" fill="#1E3A8A" opacity="0.8" />
              <text x="16" y="92" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">F</text>
            </g>
            <text x="156" y="126" fill="#93C5FD" font-size="11.5" font-weight="800" text-anchor="middle">Paternal Homolog (n)</text>

            <!-- Matching indicator line -->
            <path d="M 185 45 L 295 45" stroke="#38BDF8" stroke-width="1.5" stroke-dasharray="3 3" />
            <text x="240" y="40" fill="#38BDF8" font-size="10.5" font-weight="700" text-anchor="middle">Identical Loci Coordinates</text>

            <path d="M 185 95 L 295 95" stroke="#F472B6" stroke-width="1.5" stroke-dasharray="3 3" />
            <text x="240" y="108" fill="#F472B6" font-size="10.5" font-weight="700" text-anchor="middle">Allelic Correspondence</text>

            <!-- Maternal Chromosome 1 -->
            <g transform="translate(305, 20)">
              <!-- Arms -->
              <rect x="0" y="5" width="32" height="42" rx="8" fill="url(#cm-m1-maternal)" stroke="#F472B6" stroke-width="1.5" />
              <circle cx="16" cy="50" r="7" fill="#F59E0B" stroke="#FDE68A" stroke-width="1.5" />
              <rect x="0" y="53" width="32" height="42" rx="8" fill="url(#cm-m1-maternal)" stroke="#F472B6" stroke-width="1.5" />
              <!-- Bands with loci -->
              <rect x="2" y="12" width="28" height="6" fill="#831843" opacity="0.8" />
              <text x="16" y="18" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">A</text>
              <rect x="2" y="24" width="28" height="6" fill="#831843" opacity="0.8" />
              <text x="16" y="30" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">B</text>
              <rect x="2" y="36" width="28" height="6" fill="#831843" opacity="0.8" />
              <text x="16" y="42" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">C</text>
              <rect x="2" y="62" width="28" height="6" fill="#831843" opacity="0.8" />
              <text x="16" y="68" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">D</text>
              <rect x="2" y="74" width="28" height="6" fill="#831843" opacity="0.8" />
              <text x="16" y="80" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">E</text>
              <rect x="2" y="86" width="28" height="6" fill="#831843" opacity="0.8" />
              <text x="16" y="92" fill="#FFFFFF" font-size="8" font-weight="900" text-anchor="middle">F</text>
            </g>
            <text x="321" y="126" fill="#F472B6" font-size="11.5" font-weight="800" text-anchor="middle">Maternal Homolog (n)</text>

            <!-- Karyotype summary card right -->
            <rect x="400" y="20" width="250" height="95" rx="8" fill="#1E293B" stroke="#334155" />
            <text x="415" y="40" fill="#38BDF8" font-size="12" font-weight="800">2n = 2x Baseline Karyotype</text>
            <text x="415" y="60" fill="#CBD5E1" font-size="11">• Two matching homologs per pair</text>
            <text x="415" y="78" fill="#CBD5E1" font-size="11">• Centromere (p / q arms partition)</text>
            <text x="415" y="96" fill="#34D399" font-size="11" font-weight="700">✓ Stable somatic diploid inheritance</text>
          </svg>
        </div>
      `;
    } else if (mNum === 2) {
      // Mission 2: Deletion vs Duplication
      return `
        <div style="background:#0F172A; border:1.5px solid #334155; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#EC4899; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'STRUCTURAL DIAGNOSTIC: DELETION (5p-) vs DUPLICATION (BAR EYE)' : 'CHẨN ĐOÁN CẤU TRÚC: MẤT ĐOẠN (5p-) vs LẶP ĐOẠN (MẮT DẸT)'}
          </div>
          <svg viewBox="0 0 680 140" width="100%" height="auto" style="display:block; max-width:680px; margin:0 auto;" role="img" aria-label="Deletion vs Duplication Diagram">
            <!-- Normal Chromosome -->
            <g transform="translate(40, 25)">
              <text x="60" y="-8" fill="#94A3B8" font-size="11" font-weight="800">Wild-Type [A B C · D E F]</text>
              <rect x="0" y="0" width="130" height="24" rx="6" fill="#334155" stroke="#64748B" />
              <circle cx="65" cy="12" r="5" fill="#F59E0B" />
              <text x="12" y="16" fill="#FFF" font-size="10" font-weight="800">A</text>
              <text x="32" y="16" fill="#38BDF8" font-size="10" font-weight="900">B</text>
              <text x="50" y="16" fill="#38BDF8" font-size="10" font-weight="900">C</text>
              <text x="80" y="16" fill="#FFF" font-size="10" font-weight="800">D</text>
              <text x="100" y="16" fill="#FFF" font-size="10" font-weight="800">E</text>
              <text x="118" y="16" fill="#FFF" font-size="10" font-weight="800">F</text>
            </g>

            <!-- Deletion outcome -->
            <g transform="translate(40, 75)">
              <text x="60" y="-6" fill="#EF4444" font-size="11" font-weight="800">DELETION [A C · D E F] (Segment B Lost)</text>
              <rect x="0" y="0" width="108" height="24" rx="6" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5" />
              <circle cx="48" cy="12" r="5" fill="#F59E0B" />
              <text x="12" y="16" fill="#FFF" font-size="10" font-weight="800">A</text>
              <text x="32" y="16" fill="#FCA5A5" font-size="10" font-weight="900">C</text>
              <text x="62" y="16" fill="#FFF" font-size="10" font-weight="800">D</text>
              <text x="80" y="16" fill="#FFF" font-size="10" font-weight="800">E</text>
              <text x="96" y="16" fill="#FFF" font-size="10" font-weight="800">F</text>
              <!-- Lost fragment dashed -->
              <rect x="118" y="0" width="22" height="24" rx="4" fill="none" stroke="#EF4444" stroke-width="1.5" stroke-dasharray="3 3" />
              <text x="129" y="16" fill="#EF4444" font-size="10" font-weight="900" text-anchor="middle">B✗</text>
            </g>

            <!-- Duplication outcome right -->
            <g transform="translate(370, 45)">
              <text x="90" y="-12" fill="#10B981" font-size="11.5" font-weight="800">DUPLICATION [A B C B C · D E F]</text>
              <rect x="0" y="0" width="260" height="28" rx="6" fill="#064E3B" stroke="#10B981" stroke-width="1.5" />
              <circle cx="160" cy="14" r="5" fill="#F59E0B" />
              <text x="12" y="18" fill="#FFF" font-size="10" font-weight="800">A</text>
              <rect x="26" y="4" width="40" height="20" rx="3" fill="#047857" />
              <text x="35" y="18" fill="#A7F3D0" font-size="10" font-weight="900">B C</text>
              <rect x="70" y="4" width="40" height="20" rx="3" fill="#059669" stroke="#6EE7B7" stroke-width="1" />
              <text x="76" y="18" fill="#FFF" font-size="10" font-weight="900">+B C</text>
              <text x="180" y="18" fill="#FFF" font-size="10" font-weight="800">D</text>
              <text x="210" y="18" fill="#FFF" font-size="10" font-weight="800">E</text>
              <text x="240" y="18" fill="#FFF" font-size="10" font-weight="800">F</text>
              <text x="130" y="48" fill="#6EE7B7" font-size="11" text-anchor="middle">Tandem Repeat: Gene Dosage Increased</text>
            </g>
          </svg>
        </div>
      `;
    } else if (mNum === 3) {
      // Mission 3: Inversion vs Translocation (Philadelphia chromosome t(9;22))
      return `
        <div style="background:#0F172A; border:1.5px solid #334155; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#F59E0B; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'ONCOGENIC TRANSLATION: PHILADELPHIA CHROMOSOME t(9;22)(q34;q11)' : 'CHUYỂN ĐOẠN TƯƠNG HỖ: NHIỄM SẮC THỂ PHILADELPHIA t(9;22)'}
          </div>
          <svg viewBox="0 0 680 140" width="100%" height="auto" style="display:block; max-width:680px; margin:0 auto;" role="img" aria-label="Translocation Diagram">
            <!-- Non-homolog Chromosome 9 -->
            <g transform="translate(30, 25)">
              <rect x="0" y="0" width="110" height="22" rx="5" fill="#1E3A8A" stroke="#3B82F6" />
              <rect x="80" y="0" width="30" height="22" rx="4" fill="#EF4444" />
              <text x="35" y="15" fill="#93C5FD" font-size="10" font-weight="700">Chr 9</text>
              <text x="85" y="15" fill="#FFF" font-size="9" font-weight="900">ABL</text>
            </g>

            <!-- Non-homolog Chromosome 22 -->
            <g transform="translate(30, 65)">
              <rect x="0" y="0" width="80" height="22" rx="5" fill="#831843" stroke="#EC4899" />
              <rect x="50" y="0" width="30" height="22" rx="4" fill="#10B981" />
              <text x="20" y="15" fill="#F472B6" font-size="10" font-weight="700">Chr 22</text>
              <text x="54" y="15" fill="#FFF" font-size="9" font-weight="900">BCR</text>
            </g>

            <!-- Swap arrows -->
            <path d="M 160 40 C 200 20, 200 70, 230 50" stroke="#F59E0B" stroke-width="2" fill="none" marker-end="url(#arrow)" />
            <text x="195" y="32" fill="#F59E0B" font-size="10" font-weight="800">Swap</text>

            <!-- Der(9) chromosome -->
            <g transform="translate(250, 25)">
              <rect x="0" y="0" width="110" height="22" rx="5" fill="#1E3A8A" stroke="#3B82F6" />
              <rect x="80" y="0" width="30" height="22" rx="4" fill="#10B981" />
              <text x="25" y="15" fill="#93C5FD" font-size="9.5">Der(9)</text>
              <text x="85" y="15" fill="#FFF" font-size="8.5" font-weight="800">BCR seg</text>
            </g>

            <!-- Shortened Philadelphia Chromosome 22q- with BCR-ABL fusion -->
            <g transform="translate(250, 65)">
              <rect x="0" y="0" width="80" height="22" rx="5" fill="#831843" stroke="#F43F5E" stroke-width="2" />
              <rect x="40" y="0" width="20" height="22" fill="#10B981" />
              <rect x="60" y="0" width="20" height="22" rx="3" fill="#EF4444" />
              <text x="12" y="15" fill="#FFF" font-size="9" font-weight="900">Ph¹ (22q-)</text>
              <text x="43" y="36" fill="#F43F5E" font-size="10.5" font-weight="900">BCR-ABL Oncogenic Fusion</text>
            </g>

            <!-- Clinical note box -->
            <rect x="420" y="20" width="230" height="90" rx="8" fill="#1E293B" stroke="#334155" />
            <text x="435" y="42" fill="#F59E0B" font-size="11.5" font-weight="800">Reciprocal Translocation t(9;22)</text>
            <text x="435" y="62" fill="#CBD5E1" font-size="10.5">• Exchanges segments between non-homologs</text>
            <text x="435" y="80" fill="#CBD5E1" font-size="10.5">• Constitutive tyrosine kinase activity</text>
            <text x="435" y="98" fill="#EF4444" font-size="10.5" font-weight="700">➜ Chronic Myeloid Leukemia (CML)</text>
          </svg>
        </div>
      `;
    } else if (mNum === 4) {
      // Mission 4: Meiosis I Nondisjunction Simulator (100% abnormal: 2x n+1, 2x n-1)
      return `
        <div style="background:#0F172A; border:1.5px solid #334155; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#EF4444; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'ANAPHASE I NONDISJUNCTION: 100% ABNORMAL GAMETES [2(n+1) : 2(n-1)]' : 'KHÔNG PHÂN LI GIẢM PHÂN I: 100% GIAO TỬ ĐỘT BIẾN [2(n+1) : 2(n-1)]'}
          </div>
          <svg viewBox="0 0 680 140" width="100%" height="auto" style="display:block; max-width:680px; margin:0 auto;" role="img" aria-label="Meiosis I Nondisjunction">
            <!-- Cell 1 Anaphase I failure -->
            <g transform="translate(30, 20)">
              <circle cx="50" cy="50" r="45" fill="#1E293B" stroke="#EF4444" stroke-width="2" />
              <text x="50" y="24" fill="#FCA5A5" font-size="9.5" font-weight="800" text-anchor="middle">Primary Cell</text>
              <!-- Both pairs pull to top pole -->
              <rect x="35" y="32" width="12" height="18" rx="2" fill="#3B82F6" />
              <rect x="52" y="32" width="12" height="18" rx="2" fill="#EC4899" />
              <text x="50" y="66" fill="#EF4444" font-size="9" font-weight="900" text-anchor="middle">Both Homologs ➜</text>
              <text x="50" y="78" fill="#94A3B8" font-size="8.5" text-anchor="middle">0 to lower pole</text>
            </g>

            <!-- Arrow to Meiosis II -->
            <path d="M 140 70 L 190 70" stroke="#EF4444" stroke-width="2" marker-end="url(#arrow)" />
            <text x="165" y="62" fill="#EF4444" font-size="10" font-weight="800" text-anchor="middle">M-II</text>

            <!-- 4 Gametes rendered -->
            <g transform="translate(210, 15)">
              <!-- Gamete 1: n+1 -->
              <circle cx="40" cy="22" r="18" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5" />
              <rect x="34" y="14" width="5" height="14" fill="#3B82F6" />
              <rect x="42" y="14" width="5" height="14" fill="#EC4899" />
              <text x="70" y="26" fill="#FCA5A5" font-size="11" font-weight="900">n + 1 (Trisomy precursor)</text>

              <!-- Gamete 2: n+1 -->
              <circle cx="40" cy="52" r="18" fill="#7F1D1D" stroke="#EF4444" stroke-width="1.5" />
              <rect x="34" y="44" width="5" height="14" fill="#3B82F6" />
              <rect x="42" y="44" width="5" height="14" fill="#EC4899" />
              <text x="70" y="56" fill="#FCA5A5" font-size="11" font-weight="900">n + 1 (Trisomy precursor)</text>

              <!-- Gamete 3: n-1 -->
              <circle cx="40" cy="82" r="18" fill="#450A0A" stroke="#B91C1C" stroke-width="1.5" />
              <text x="40" y="86" fill="#EF4444" font-size="11" font-weight="900" text-anchor="middle">∅</text>
              <text x="70" y="86" fill="#F87171" font-size="11" font-weight="900">n − 1 (Monosomy precursor)</text>

              <!-- Gamete 4: n-1 -->
              <circle cx="40" cy="112" r="18" fill="#450A0A" stroke="#B91C1C" stroke-width="1.5" />
              <text x="40" y="116" fill="#EF4444" font-size="11" font-weight="900" text-anchor="middle">∅</text>
              <text x="70" y="116" fill="#F87171" font-size="11" font-weight="900">n − 1 (Monosomy precursor)</text>
            </g>

            <!-- Summary callout -->
            <rect x="470" y="25" width="180" height="85" rx="8" fill="#1E293B" stroke="#EF4444" />
            <text x="560" y="50" fill="#EF4444" font-size="12" font-weight="900" text-anchor="middle">100% ABNORMAL</text>
            <text x="560" y="70" fill="#FCA5A5" font-size="11" text-anchor="middle">50% (n + 1) Gametes</text>
            <text x="560" y="90" fill="#FCA5A5" font-size="11" text-anchor="middle">50% (n − 1) Gametes</text>
          </svg>
        </div>
      `;
    } else if (mNum === 5) {
      // Mission 5: Meiosis II Nondisjunction Simulator (50% normal, 25% n+1, 25% n-1)
      return `
        <div style="background:#0F172A; border:1.5px solid #334155; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#38BDF8; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'ANAPHASE II NONDISJUNCTION: 50% NORMAL (n) : 25% (n+1) : 25% (n-1)' : 'KHÔNG PHÂN LI GIẢM PHÂN II: 50% BÌNH THƯỜNG (n) : 25% (n+1) : 25% (n-1)'}
          </div>
          <svg viewBox="0 0 680 140" width="100%" height="auto" style="display:block; max-width:680px; margin:0 auto;" role="img" aria-label="Meiosis II Nondisjunction">
            <!-- Normal Meiosis I separation -->
            <g transform="translate(30, 20)">
              <rect x="0" y="0" width="120" height="95" rx="8" fill="#1E293B" stroke="#334155" />
              <text x="60" y="24" fill="#38BDF8" font-size="10" font-weight="800" text-anchor="middle">Meiosis I Normal ✓</text>
              <circle cx="35" cy="58" r="18" fill="#064E3B" stroke="#10B981" />
              <text x="35" y="62" fill="#A7F3D0" font-size="9" text-anchor="middle">Cell A</text>
              <circle cx="85" cy="58" r="18" fill="#450A0A" stroke="#EF4444" />
              <text x="85" y="62" fill="#FCA5A5" font-size="9" text-anchor="middle">Cell B*</text>
            </g>

            <!-- Gamete splits -->
            <g transform="translate(180, 15)">
              <!-- From Cell A (Normal) -->
              <rect x="0" y="0" width="220" height="50" rx="6" fill="#064E3B" stroke="#10B981" />
              <circle cx="25" cy="25" r="14" fill="#047857" />
              <circle cx="70" cy="25" r="14" fill="#047857" />
              <text x="25" y="29" fill="#FFF" font-size="10" font-weight="900" text-anchor="middle">n</text>
              <text x="70" y="29" fill="#FFF" font-size="10" font-weight="900" text-anchor="middle">n</text>
              <text x="110" y="30" fill="#A7F3D0" font-size="11" font-weight="800">50% Normal Gametes (n)</text>

              <!-- From Cell B (Nondisjunction) -->
              <rect x="0" y="58" width="220" height="50" rx="6" fill="#450A0A" stroke="#EF4444" />
              <circle cx="25" cy="83" r="14" fill="#7F1D1D" />
              <text x="25" y="87" fill="#FFF" font-size="9" font-weight="900" text-anchor="middle">n+1</text>
              <circle cx="70" cy="83" r="14" fill="#3B0764" />
              <text x="70" y="87" fill="#F472B6" font-size="9" font-weight="900" text-anchor="middle">n−1</text>
              <text x="95" y="78" fill="#FCA5A5" font-size="10.5" font-weight="800">25% (n + 1)</text>
              <text x="95" y="96" fill="#FCA5A5" font-size="10.5" font-weight="800">25% (n − 1)</text>
            </g>

            <!-- Ratio card right -->
            <rect x="430" y="20" width="220" height="95" rx="8" fill="#1E293B" stroke="#38BDF8" />
            <text x="445" y="42" fill="#38BDF8" font-size="12" font-weight="800">Classic Meiosis II Pattern:</text>
            <text x="445" y="65" fill="#34D399" font-size="11.5" font-weight="700">✓ 2 Normal Gametes (n) [50%]</text>
            <text x="445" y="84" fill="#EF4444" font-size="11.5" font-weight="700">✗ 1 Gamete (n + 1) [25%]</text>
            <text x="445" y="102" fill="#EF4444" font-size="11.5" font-weight="700">✗ 1 Gamete (n − 1) [25%]</text>
          </svg>
        </div>
      `;
    } else {
      // Mission 6: Colchicine & Polyploidy Induction (4n x 2n -> 3n seedless)
      return `
        <div style="background:#0F172A; border:1.5px solid #334155; border-radius:12px; padding:16px; margin-bottom:16px; box-sizing:border-box;">
          <div style="font-size:11px; font-weight:800; color:#10B981; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:10px;">
            ${isImmersion ? 'COLCHICINE POLYPLOIDY: 4n x 2n ➜ AUTOTRIPLOID (3n) SEEDLESS WATERMELON' : 'ỨNG DỤNG COLCHICINE: 4n x 2n ➜ DƯA HẤU TAM BỘI (3n) KHÔNG HẠT'}
          </div>
          <svg viewBox="0 0 680 140" width="100%" height="auto" style="display:block; max-width:680px; margin:0 auto;" role="img" aria-label="Colchicine Polyploidy Diagram">
            <!-- Step 1: 2n treated with Colchicine -->
            <g transform="translate(20, 25)">
              <rect x="0" y="0" width="120" height="42" rx="6" fill="#1E293B" stroke="#334155" />
              <text x="60" y="18" fill="#CBD5E1" font-size="10" text-anchor="middle">Diploid (2n = 22)</text>
              <text x="60" y="34" fill="#F59E0B" font-size="10" font-weight="800" text-anchor="middle">+ Colchicine (C₂₂H₂₅NO₆)</text>
            </g>

            <path d="M 145 46 L 180 46" stroke="#F59E0B" stroke-width="2" marker-end="url(#arrow)" />

            <!-- Step 2: Tetraploid 4n -->
            <g transform="translate(185, 25)">
              <rect x="0" y="0" width="120" height="42" rx="6" fill="#064E3B" stroke="#10B981" />
              <text x="60" y="18" fill="#A7F3D0" font-size="10" font-weight="800" text-anchor="middle">Tetraploid (4n = 44)</text>
              <text x="60" y="34" fill="#6EE7B7" font-size="9.5" text-anchor="middle">Produces 2n gametes</text>
            </g>

            <!-- Cross symbol -->
            <text x="325" y="52" fill="#EC4899" font-size="18" font-weight="900" text-anchor="middle">×</text>

            <!-- Diploid pollen parent -->
            <g transform="translate(345, 25)">
              <rect x="0" y="0" width="110" height="42" rx="6" fill="#1E293B" stroke="#38BDF8" />
              <text x="55" y="18" fill="#93C5FD" font-size="10" font-weight="800" text-anchor="middle">Diploid (2n = 22)</text>
              <text x="55" y="34" fill="#38BDF8" font-size="9.5" text-anchor="middle">Produces n gametes</text>
            </g>

            <path d="M 465 46 L 495 46" stroke="#10B981" stroke-width="2" marker-end="url(#arrow)" />

            <!-- Progeny Triploid 3n -->
            <g transform="translate(500, 15)">
              <rect x="0" y="0" width="165" height="105" rx="8" fill="#064E3B" stroke="#34D399" stroke-width="2" />
              <text x="82" y="24" fill="#FFFFFF" font-size="11.5" font-weight="900" text-anchor="middle">Autotriploid (3n = 33)</text>
              <text x="82" y="44" fill="#A7F3D0" font-size="10.5" text-anchor="middle">• 3 homolog sets</text>
              <text x="82" y="62" fill="#A7F3D0" font-size="10.5" text-anchor="middle">• Meiotic pairing failure</text>
              <text x="82" y="80" fill="#FDE047" font-size="10.5" font-weight="800" text-anchor="middle">➜ Sterile (Bất thụ)</text>
              <text x="82" y="98" fill="#6EE7B7" font-size="10.5" font-weight="900" text-anchor="middle">🍉 Seedless Watermelon</text>
            </g>

            <!-- Colchicine mechanism note -->
            <text x="235" y="95" fill="#94A3B8" font-size="10.5" text-anchor="middle">Mechanism: Colchicine depolymerizes spindle microtubules (tê liệt thoi phân bào)</text>
            <text x="235" y="112" fill="#CBD5E1" font-size="10.5" text-anchor="middle">Chromosomes replicate but cannot segregate into daughter cells</text>
          </svg>
        </div>
      `;
    }
  }

  // ==========================================================================
  // CHROMOSOME MUTATION LAB CONTROLLER
  // ==========================================================================
  var ChromosomeMutationLab = {
    getMissionState: function() {
      return LAB_STATE;
    },

    getState: function() {
      return LAB_STATE;
    },

    selectMission: function(mNum) {
      if (mNum >= 1 && mNum <= MISSIONS.length) {
        LAB_STATE.currentMission = mNum;
        LAB_STATE.feedback = null;
        LAB_STATE.feedbackType = null;
        this.renderWorkspace();
      }
    },

    answerMission: function(optId) {
      var mNum = LAB_STATE.currentMission;
      var mission = MISSIONS[mNum - 1];
      LAB_STATE.selectedAnswers[mNum] = optId;

      var mode = getLearningMode();
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var optEn = mission.optionsEn.find(function(o) { return o.id === optId; });
      var optVi = mission.optionsVi.find(function(o) { return o.id === optId; });

      if (optEn && optEn.correct) {
        LAB_STATE.missionsCompleted[mNum] = true;
        LAB_STATE.feedbackType = 'success';
        if (isImmersion) {
          LAB_STATE.feedback = optEn.explain;
        } else if (isBridge) {
          LAB_STATE.feedback = optEn.explain + '<br><span style="font-size:12.5px; opacity:0.9;">' + (optVi ? optVi.explain : '') + '</span>';
        } else {
          LAB_STATE.feedback = optEn.explain + (optVi ? ' <span style="font-size:12px; opacity:0.85;">(' + optVi.explain + ')</span>' : '');
        }
      } else {
        LAB_STATE.missionsCompleted[mNum] = false;
        LAB_STATE.feedbackType = 'error';
        var fallbackErr = isImmersion ? 'Incorrect. Re-evaluate the chromosome mutation mechanism.' : 'Chưa đúng. Hãy phân tích lại cơ chế biến đổi NST.';
        var explainEn = optEn ? optEn.explain : fallbackErr;
        var explainVi = optVi ? optVi.explain : fallbackErr;
        if (isImmersion) {
          LAB_STATE.feedback = explainEn;
        } else if (isBridge) {
          LAB_STATE.feedback = explainEn + '<br><span style="font-size:12.5px; opacity:0.9;">' + explainVi + '</span>';
        } else {
          LAB_STATE.feedback = explainEn + (optVi ? ' <span style="font-size:12px; opacity:0.85;">(' + explainVi + ')</span>' : '');
        }
      }

      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    syncProgressToAdapter: function() {
      if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
        var st = window.BioBridgeTopicStateAdapter.load(TOPIC_ID) || {};
        if (!st.visualLab) st.visualLab = {};
        st.visualLab.missionsCompleted = LAB_STATE.missionsCompleted;
        var completedCount = Object.keys(LAB_STATE.missionsCompleted).filter(function(k) { return LAB_STATE.missionsCompleted[k]; }).length;
        if (completedCount >= 6) {
          if (!st.completedStages) st.completedStages = [];
          if (st.completedStages.indexOf('visualLab') === -1) {
            st.completedStages.push('visualLab');
          }
          st.progress = Math.max(st.progress || 0, 71);
        }
        window.BioBridgeTopicStateAdapter.save(TOPIC_ID, st);
      }
    },

    resetLab: function() {
      LAB_STATE.currentMission = 1;
      LAB_STATE.missionsCompleted = { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false };
      LAB_STATE.selectedAnswers = { 1: null, 2: null, 3: null, 4: null, 5: null, 6: null };
      LAB_STATE.feedback = null;
      LAB_STATE.feedbackType = null;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    renderWorkspace: function() {
      // Primary: replace root element to maintain all event binds and state seamlessly
      var root = document.getElementById('chromosome-mutation-lab-root');
      if (root) {
        root.outerHTML = this.renderVisualLab();
        return;
      }
      // Fallback: search main workspace container or standard stage body
      var container = document.querySelector('.visual-lab-main-workspace') ||
                      document.querySelector('.stage-body-content') ||
                      document.getElementById('main-content');
      if (container) {
        container.innerHTML = this.renderVisualLab();
      }
    },

    renderVisualLabWorkspace: function(topicId) {
      return this.renderVisualLab(topicId);
    },

    renderVisualLab: function() {
      var mode = getLearningMode();
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var isScaffold = mode === 'scaffold';

      var mNum = LAB_STATE.currentMission;
      var mission = MISSIONS[mNum - 1];
      var selectedOpt = LAB_STATE.selectedAnswers[mNum];

      var tabsHtml = MISSIONS.map(function(m) {
        var isCur = m.num === mNum;
        var isDone = !!LAB_STATE.missionsCompleted[m.num];
        var bg = isCur ? '#EC4899' : (isDone ? '#10B981' : '#1E293B');
        var color = '#FFFFFF';
        var border = isCur ? '#DB2777' : (isDone ? '#059669' : '#334155');
        var checkIcon = isDone ? '✓ ' : '';
        return `
          <button type="button" class="lab-tab-btn" onclick="BioBridgeChromosomeMutationLab.selectMission(${m.num})" style="padding:8px 14px; border-radius:6px; border:1px solid ${border}; background:${bg}; color:${color}; font-weight:${isCur ? '800' : '600'}; cursor:pointer; font-size:12.5px; transition:all 0.2s;">
            ${checkIcon}M${m.num}
          </button>
        `;
      }).join('');

      var diagramHtml = renderMissionDiagram(mNum, mode);

      var optionsHtml = mission.optionsEn.map(function(opt, idx) {
        var viOpt = mission.optionsVi[idx];
        var isSelected = selectedOpt === opt.id;
        var btnBorder = isSelected ? (opt.correct ? '#10B981' : '#EF4444') : '#334155';
        var btnBg = isSelected ? (opt.correct ? 'rgba(16, 185, 129, 0.18)' : 'rgba(239, 68, 68, 0.18)') : '#1E293B';
        var letter = opt.id.replace('opt', '');

        var subViHtml = '';
        if (isBridge && viOpt) {
          subViHtml = `<div style="font-size:12.5px; color:#94A3B8; padding-left:32px; margin-top:3px;">${viOpt.text}</div>`;
        } else if (isScaffold && viOpt) {
          subViHtml = `<div style="font-size:12px; color:#64748B; padding-left:32px; margin-top:2px;">(${viOpt.text})</div>`;
        }

        return `
          <button type="button" class="lab-option-btn" onclick="BioBridgeChromosomeMutationLab.answerMission('${opt.id}')" style="display:flex; flex-direction:column; align-items:flex-start; text-align:left; width:100%; padding:14px 16px; margin-bottom:12px; background:${btnBg}; border:1.5px solid ${btnBorder}; border-radius:8px; cursor:pointer; color:#F8FAFC; transition:all 0.15s ease;">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:4px;">
              <span style="background:${isSelected ? (opt.correct ? '#10B981' : '#EF4444') : '#3B82F6'}; color:#FFF; font-weight:800; font-size:12px; width:22px; height:22px; border-radius:50%; display:flex; align-items:center; justify-content:center; flex-shrink:0;">${letter}</span>
              <strong style="font-size:13.5px; color:#F1F5F9; line-height:1.4;">${opt.text}</strong>
            </div>
            ${subViHtml}
          </button>
        `;
      }).join('');

      var feedbackBox = '';
      if (LAB_STATE.feedback) {
        var isSuccess = LAB_STATE.feedbackType === 'success';
        feedbackBox = `
          <div style="margin-top:16px; padding:14px 18px; border-radius:8px; background:${isSuccess ? '#064E3B' : '#7F1D1D'}; border-left:4px solid ${isSuccess ? '#10B981' : '#EF4444'}; color:#FFF;">
            <strong style="font-size:14px;">${isSuccess ? '✓ SCIENTIFIC VERIFICATION PASSED' : '✗ MECHANISM MISMATCH'}</strong>
            <p style="margin:6px 0 0 0; font-size:13px; line-height:1.5; color:${isSuccess ? '#A7F3D0' : '#FECACA'};">
              ${LAB_STATE.feedback}
            </p>
          </div>
        `;
      }

      var completedCount = Object.values(LAB_STATE.missionsCompleted).filter(Boolean).length;

      var completionBanner = '';
      if (completedCount === 6) {
        completionBanner = `
          <div style="margin-top:20px; background:#064E3B; border:1.5px solid #10B981; border-radius:10px; padding:20px; text-align:center; color:#FFFFFF;">
            <div style="font-size:28px; margin-bottom:6px;">🎉</div>
            <h4 style="margin:0 0 6px 0; font-size:17px; font-weight:900; color:#A7F3D0;">
              ${isImmersion ? 'ALL 6 CHROMOSOME MUTATION MISSIONS COMPLETED!' : 'CHÚC MỪNG! BẠN ĐÃ HOÀN THÀNH 6/6 NHIỆM VỤ LAB ĐỘT BIẾN NST!'}
            </h4>
            <p style="margin:0 0 16px 0; font-size:13.5px; color:#D1FAE5; line-height:1.5;">
              ${isImmersion ? 'You have successfully diagnosed structural rearrangements (Cri-du-chat, Bar eye, Philadelphia BCR-ABL) and simulated aneuploidy / polyploidy induction.' : 'Bạn đã làm chủ cơ chế mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn t(9;22) và các tỉ lệ phân li giao tử lệch bội cũng như ứng dụng đa bội hóa colchicine.'}
            </p>
            <button type="button" onclick="if (window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') { window.BioBridgeRouter.navigate('#/chromosome-mutation/practice'); } else { window.location.hash = '#/chromosome-mutation/practice'; }" style="padding:10px 24px; background:#10B981; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:14px; cursor:pointer; box-shadow:0 2px 8px rgba(16,185,129,0.4);">
              ${isImmersion ? 'CONTINUE TO PRACTICE & GAMES (STAGE 6) →' : 'TIẾP TỤC ĐẾN BƯỚC LUYỆN TẬP (STAGE 6) →'}
            </button>
          </div>
        `;
      }

      return `
        <div id="chromosome-mutation-lab-root" class="visual-lab-wrapper" style="box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <div>
              <h3 style="margin:0; font-size:18px; color:#FDF2F8;">VISUAL LAB V2: CHROMOSOME MUTATION SIMULATOR</h3>
              <p style="margin:4px 0 0 0; font-size:13px; color:#CBD5E1;">
                ${isImmersion ? 'Diagnose microscopic structural variations and meiotic segregation ratios' : (isBridge ? 'Diagnose microscopic structural variations and meiotic segregation ratios<br><span style="color:#F472B6; font-size:12px;">Chẩn đoán biến đổi cấu trúc hiển vi và tỉ lệ phân li bộ nhiễm sắc thể</span>' : 'Diagnose microscopic structural variations and meiotic segregation ratios')}
              </p>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              <span style="background:#371B44; color:#F472B6; padding:6px 12px; border-radius:14px; font-size:12.5px; font-weight:700; border:1px solid #EC4899;">
                Progress: ${completedCount} / 6 Missions
              </span>
              <button type="button" onclick="BioBridgeChromosomeMutationLab.resetLab()" style="background:#1E293B; color:#94A3B8; border:1px solid #334155; padding:6px 12px; border-radius:6px; font-size:12px; cursor:pointer;">Reset</button>
            </div>
          </div>

          <!-- Mission Tabs -->
          <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap;">
            ${tabsHtml}
          </div>

          <!-- Active Mission Card -->
          <div style="background:#111827; border:1px solid #374151; border-radius:12px; padding:20px; box-sizing:border-box;">
            <div style="margin-bottom:16px; border-bottom:1px solid #1F2937; padding-bottom:14px;">
              <span style="color:#EC4899; font-weight:800; font-size:12px; text-transform:uppercase; letter-spacing:0.5px;">Mission ${mission.num} of 6</span>
              <h4 style="margin:4px 0; font-size:16px; color:#F8FAFC;">${mission.titleEn}</h4>
              ${isBridge ? `<p style="margin:2px 0 8px 0; font-size:13px; color:#94A3B8;">${mission.titleVi}</p>` : (isScaffold ? `<p style="margin:2px 0 6px 0; font-size:12px; color:#64748B;">(${mission.titleVi})</p>` : '')}
              <div style="background:#1F2937; padding:10px 14px; border-radius:6px; font-size:13px; color:#E5E7EB; line-height:1.5;">
                <strong>Instruction:</strong> ${mission.instructionEn}<br/>
                ${isBridge ? `<span style="color:#9CA3AF;"><strong>Yêu cầu:</strong> ${mission.instructionVi}</span>` : (isScaffold ? `<span style="color:#64748B; font-size:12px;">(Yêu cầu: ${mission.instructionVi})</span>` : '')}
              </div>
            </div>

            <!-- Interactive 2.5D Mission Diagram -->
            ${diagramHtml}

            <!-- Options -->
            <div style="margin-top:16px;">
              <strong style="display:block; margin-bottom:10px; font-size:13px; color:#CBD5E1;">Select the scientifically verified outcome:</strong>
              ${optionsHtml}
            </div>

            ${feedbackBox}

            ${completionBanner}

            <!-- Navigation Buttons -->
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; padding-top:14px; border-top:1px solid #1F2937;">
              <button type="button" onclick="BioBridgeChromosomeMutationLab.selectMission(${Math.max(1, mNum - 1)})" ${mNum === 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : 'style="cursor:pointer;"'} class="lab-nav-btn" style="background:#1E293B; color:#FFF; padding:8px 16px; border-radius:6px; border:1px solid #334155; font-size:13px;">
                ← Previous Mission
              </button>
              <button type="button" onclick="BioBridgeChromosomeMutationLab.selectMission(${Math.min(6, mNum + 1)})" ${mNum === 6 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : 'style="cursor:pointer;"'} class="lab-nav-btn" style="background:#EC4899; color:#FFF; padding:8px 16px; border-radius:6px; border:none; font-weight:700; font-size:13px;">
                Next Mission →
              </button>
            </div>
          </div>
        </div>
      `;
    },

    attachEvents: function() {
      // Inline onclick handlers are used for maximum reactivity and zero-build stability
    }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeChromosomeMutationLab = ChromosomeMutationLab;
    window.BIOBRIDGE_TOPIC_CHROMOSOME_MUTATION_LAB = ChromosomeMutationLab;
  }
})();
