/**
 * BIOBRIDGE — STEP 27E24
 * GENE & GENETIC INFORMATION FLOW CLUSTER: VISUAL LAB V2 CONFIGURATIONS & SCENES
 * Mechanism-First Progressive Scientific Interactive Simulations:
 * - Topic A: genetic-information-flow
 * - Topic B: transcription
 * - Topic C: translation
 * - Topic D: gene-to-trait
 */
(function() {
  'use strict';

  // Helper to determine drop zone state
  function createZoneHelpers(state, config, currentMissionId, placed, completedMissions, isCompleted) {
    var hintTier = state.hintTier || 0;
    var isReplaySandbox = !!state.isReplaySandbox;

    function isDropZoneActive(zoneId) {
      if (isCompleted && !isReplaySandbox) return false;
      var mission = (config.missions || []).find(function(m) { return m.id === currentMissionId; });
      if (!mission || !mission.targetMapping) return false;
      for (var tool in mission.targetMapping) {
        if (mission.targetMapping[tool] === zoneId && !placed[tool]) {
          return true;
        }
      }
      return false;
    }

    function isHighlighted(zoneId) {
      return hintTier >= 2 && isDropZoneActive(zoneId);
    }

    function isGhosted(zoneId) {
      return hintTier >= 3 && isDropZoneActive(zoneId);
    }

    return {
      isDropZoneActive: isDropZoneActive,
      isHighlighted: isHighlighted,
      isGhosted: isGhosted
    };
  }

  // ==========================================================================
  // 1. TOPIC A: GENETIC INFORMATION FLOW (CENTRAL DOGMA LAB)
  // ==========================================================================
  var TopicA_LabConfig = {
    topicId: 'genetic-information-flow',
    topicName: 'Genetic Information Flow',
    topicNameVi: 'Dòng thông tin di truyền',
    practiceRoute: '#/genetic-information-flow/practice',
    progressRoute: '#/my-progress/genetic-information-flow',
    journeyRoute: '#/genetic-information-flow/journey?review=1',

    tools: [
      {
        id: 'geneDna',
        name: 'Nuclear DNA Gene',
        nameVi: 'Gene DNA trong nhân',
        icon: '🧬🏛️',
        badge: 'GENE',
        color: '#1e3a8a',
        role: 'Original storage of triplet genetic instructions'
      },
      {
        id: 'transcriptionMachine',
        name: 'Transcription Process',
        nameVi: 'Cơ chế Phiên mã (DNA➔RNA)',
        icon: '🫧📜',
        badge: 'PROCESS',
        color: '#0284c7',
        role: 'Synthesis of single-stranded mRNA transcript'
      },
      {
        id: 'cytoplasmicRibosome',
        name: 'Translation Machine',
        nameVi: 'Cơ chế Dịch mã (Ribosome)',
        icon: '🍔⚙️',
        badge: 'PROCESS',
        color: '#7c3aed',
        role: 'Ribosome decodes mRNA triplets into polypeptide'
      },
      {
        id: 'traitProduct',
        name: 'Protein Folding & Trait',
        nameVi: 'Gấp cuộn Protein & Tính trạng',
        icon: '⭐🌱',
        badge: 'PHENOTYPE',
        color: '#059669',
        role: 'Folded protein manifests observable phenotype'
      }
    ],

    missions: [
      {
        id: 1,
        name: 'Identify Nuclear Gene',
        nameVi: 'Xác định Gene DNA trong nhân tế bào',
        goal: 'Place the DNA gene within the nuclear compartment as the genetic blueprint.',
        goalVi: 'Đưa gene DNA vào nhân tế bào để làm bản thiết kế di truyền gốc.',
        action: 'Locate the nuclear chromosome locus for gene storage.',
        actionVi: 'Xác định vị trí gene trên nhiễm sắc thể trong nhân tế bào.',
        requiredTools: ['geneDna'],
        targetMapping: { geneDna: 'zone-cd-dna' },
        scienceRule: 'Genetic information is stored as contiguous triplet sequences within nuclear DNA.',
        scienceRuleVi: 'Thông tin di truyền được lưu trữ dưới dạng các bộ ba nucleotide kế tiếp trong DNA nhân.',
        hintText: 'Place the Nuclear DNA Gene into the nucleus chamber on the left.',
        hintTextVi: 'Gắn Gene DNA vào khoang nhân tế bào phía bên trái.',
        hintHighlight: 'The nucleus DNA locus is highlighted.',
        hintGhost: 'Drop the DNA Gene into the nucleus locus.',
        successMessage: '✓ Nuclear DNA gene identified and secured in the nucleus.'
      },
      {
        id: 2,
        name: 'Trigger Transcription',
        nameVi: 'Kích hoạt Phiên mã tổng hợp mRNA',
        goal: 'Activate transcription to copy the genetic code into a mobile mRNA transcript.',
        goalVi: 'Khởi động phiên mã để sao chép thông tin từ DNA sang phân tử mRNA.',
        action: 'Trigger RNA synthesis and export mRNA transcript through nuclear pore.',
        actionVi: 'Tổng hợp mRNA và vận chuyển qua lỗ nhân ra tế bào chất.',
        requiredTools: ['transcriptionMachine'],
        targetMapping: { transcriptionMachine: 'zone-cd-transcription' },
        scienceRule: 'Transcription produces mRNA, which acts as the intermediary messenger exported to cytoplasm.',
        scienceRuleVi: 'Phiên mã tạo ra mRNA, phân tử trung gian mang thông tin ra ngoài tế bào chất.',
        hintText: 'Trigger transcription at the DNA template to generate mRNA.',
        hintTextVi: 'Kích hoạt phiên mã trên mạch khuôn để tổng hợp mRNA.',
        hintHighlight: 'The nuclear transcription zone is highlighted.',
        hintGhost: 'Drop the Transcription Process onto the template.',
        successMessage: '✓ Transcription completed. mRNA transcript synthesized and exported.'
      },
      {
        id: 3,
        name: 'Engage Cytoplasmic Translation',
        nameVi: 'Khởi động Dịch mã tại Ribosome',
        goal: 'Direct the mRNA to a cytoplasmic ribosome to translate the code into a polypeptide.',
        goalVi: 'Đưa mRNA vào ribosome trong tế bào chất để dịch mã thành chuỗi polypeptide.',
        action: 'Assemble ribosome machine to decode mRNA codons into amino acids.',
        actionVi: 'Lắp ráp ribosome để giải mã các codon trên mRNA thành chuỗi amino acid.',
        requiredTools: ['cytoplasmicRibosome'],
        targetMapping: { cytoplasmicRibosome: 'zone-cd-ribosome' },
        scienceRule: 'Ribosomes decode mRNA triplet codons in the 5′➔3′ direction to link amino acids.',
        scienceRuleVi: 'Ribosome dịch mã các codon theo chiều 5′➔3′ để nối các amino acid thành chuỗi.',
        hintText: 'Place the Translation Machine onto the cytoplasmic mRNA.',
        hintTextVi: 'Đặt cỗ máy dịch mã lên phân tử mRNA trong tế bào chất.',
        hintHighlight: 'The cytoplasmic translation site is highlighted.',
        hintGhost: 'Drop Translation Machine onto the cytoplasmic mRNA.',
        successMessage: '✓ Translation in progress: Polypeptide chain elongated at the ribosome.'
      },
      {
        id: 4,
        name: 'Express Cellular Trait',
        nameVi: 'Gấp cuộn Protein và Biểu hiện Tính trạng',
        goal: 'Fold the newly synthesized polypeptide into a 3D functional protein that manifests the trait.',
        goalVi: 'Gấp cuộn chuỗi polypeptide thành protein 3D chức năng để biểu hiện tính trạng.',
        action: 'Complete folding to form functional protein and observe phenotypic trait expression.',
        actionVi: 'Hoàn tất gấp cuộn tạo protein chức năng và quan sát tính trạng kiểu hình.',
        requiredTools: ['traitProduct'],
        targetMapping: { traitProduct: 'zone-cd-trait' },
        scienceRule: 'Central Dogma: Gene determines protein structure, and proteins directly perform cellular functions to express traits.',
        scienceRuleVi: 'Luận thuyết trung tâm: Gene quy định cấu trúc protein; protein trực tiếp thực hiện chức năng tạo nên tính trạng.',
        hintText: 'Fold the polypeptide to manifest the active phenotypic trait.',
        hintTextVi: 'Gấp cuộn polypeptide để biểu hiện tính trạng kiểu hình hoàn chỉnh.',
        hintHighlight: 'The cellular phenotype outcome zone is highlighted.',
        hintGhost: 'Drop Protein & Trait into the outcome zone.',
        successMessage: '✓ Central Dogma pathway completed: DNA ➔ RNA ➔ Protein ➔ Phenotypic Trait!'
      }
    ]
  };

  var TopicA_LabScene = {
    render: function(state, config, currentMode) {
      if (!state || !config) return '<div class="v2-scene-error">Scene data unavailable</div>';
      var currentMissionId = state.currentMission || 1;
      var placed = state.placedComponents || {};
      var completedMissions = state.completedMissions || [];
      var isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview' || (completedMissions.length >= 4);

      var isM1Done = isCompleted || completedMissions.indexOf(1) !== -1 || placed.geneDna;
      var isM2Done = isCompleted || completedMissions.indexOf(2) !== -1 || placed.transcriptionMachine;
      var isM3Done = isCompleted || completedMissions.indexOf(3) !== -1 || placed.cytoplasmicRibosome;
      var isM4Done = isCompleted || completedMissions.indexOf(4) !== -1 || placed.traitProduct;

      var z = createZoneHelpers(state, config, currentMissionId, placed, completedMissions, isCompleted);

      return `
        <svg class="v2-scene-svg" viewBox="0 0 1000 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topic A: Central Dogma Simulation">
          <defs>
            <filter id="labA-shadow" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
            <linearGradient id="labA-dna" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#1E3A8A"/><stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
            <linearGradient id="labA-rna" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0284C7"/><stop offset="100%" stop-color="#38BDF8"/>
            </linearGradient>
          </defs>

          <!-- COMPARTMENT 1: NUCLEUS -->
          <rect x="30" y="30" width="420" height="460" rx="16" fill="#F8FAFC" stroke="#94A3B8" stroke-width="2" stroke-dasharray="8,5"/>
          <text x="50" y="65" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#334155" letter-spacing="1">NUCLEUS (Nhân tế bào)</text>

          <!-- COMPARTMENT 2: CYTOPLASM -->
          <rect x="490" y="30" width="480" height="460" rx="16" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
          <text x="510" y="65" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#334155" letter-spacing="1">CYTOPLASM (Tế bào chất)</text>

          <!-- Nuclear Membrane & Pore -->
          <path d="M 460 210 C 480 210, 480 290, 460 290" fill="none" stroke="#64748B" stroke-width="8" stroke-linecap="round"/>
          <text x="470" y="320" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#64748B" text-anchor="middle">Nuclear Pore</text>

          <!-- STAGE 1: DNA Storage in Nucleus -->
          <g transform="translate(60, 130)">
            ${isM1Done ? `
              <g filter="url(#labA-shadow)">
                <rect x="0" y="0" width="160" height="220" rx="12" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="2.5"/>
                <path d="M 25 35 Q 80 65 135 35" stroke="url(#labA-dna)" stroke-width="6" fill="none" stroke-linecap="round"/>
                <path d="M 25 75 Q 80 45 135 75" stroke="url(#labA-dna)" stroke-width="6" fill="none" stroke-linecap="round"/>
                <line x1="50" y1="45" x2="50" y2="65" stroke="#0284C7" stroke-width="3"/>
                <line x1="80" y1="52" x2="80" y2="58" stroke="#0284C7" stroke-width="3"/>
                <line x1="110" y1="45" x2="110" y2="65" stroke="#0284C7" stroke-width="3"/>
                
                <text x="80" y="145" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#1E3A8A" text-anchor="middle">DNA GENE</text>
                <text x="80" y="165" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#0284C7" text-anchor="middle">Triplet Storage</text>
                <rect x="25" y="180" width="110" height="24" rx="6" fill="#EFF6FF"/>
                <text x="80" y="196" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#1D4ED8" text-anchor="middle">3′— TAC • CTC —5′</text>
              </g>
            ` : `
              <rect x="0" y="0" width="160" height="220" rx="12" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,4"/>
              <text x="80" y="115" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#94A3B8" text-anchor="middle">Chờ gắn Gene DNA</text>
            `}
          </g>

          <!-- STAGE 2: Transcription Machine & mRNA -->
          <g transform="translate(250, 150)">
            ${isM2Done ? `
              <g filter="url(#labA-shadow)">
                <ellipse cx="80" cy="80" rx="70" ry="55" fill="#0284C7" opacity="0.9"/>
                <text x="80" y="65" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#FFFFFF" text-anchor="middle">RNA Polymerase</text>
                <text x="80" y="80" font-family="Inter,sans-serif" font-size="9" font-weight="700" fill="#BAE6FD" text-anchor="middle">Phiên mã (Transcription)</text>

                <!-- Emerging mRNA Transcript (5' -> 3') -->
                <path d="M 120 100 Q 170 120 220 100" stroke="#DC2626" stroke-width="5" fill="none" stroke-linecap="round"/>
                <text x="225" y="105" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#DC2626">mRNA 5′➔3′</text>
              </g>
            ` : `
              <rect x="10" y="20" width="140" height="130" rx="12" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,4"/>
              <text x="80" y="90" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle">Vùng Phiên mã</text>
            `}
          </g>

          <!-- STAGE 3: Cytoplasmic Translation Machine -->
          <g transform="translate(520, 130)">
            ${isM3Done ? `
              <g filter="url(#labA-shadow)">
                <ellipse cx="90" cy="80" rx="75" ry="45" fill="#7C3AED" opacity="0.9"/>
                <ellipse cx="90" cy="140" rx="85" ry="32" fill="#A855F7" opacity="0.95"/>
                <text x="90" y="85" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">RIBOSOME</text>
                <text x="90" y="102" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#F3E8FF" text-anchor="middle">Dịch mã (Translation)</text>

                <!-- Growing polypeptide chain -->
                <line x1="90" y1="40" x2="90" y2="10" stroke="#059669" stroke-width="4"/>
                <circle cx="90" cy="25" r="8" fill="#10B981"/>
                <circle cx="80" cy="15" r="8" fill="#34D399"/>
                <circle cx="100" cy="8" r="8" fill="#059669"/>
                <text x="120" y="16" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#059669">Polypeptide Chain</text>
              </g>
            ` : `
              <rect x="10" y="20" width="170" height="180" rx="12" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,4"/>
              <text x="95" y="115" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#94A3B8" text-anchor="middle">Vùng Dịch mã Ribosome</text>
            `}
          </g>

          <!-- STAGE 4: Protein Folding & Trait Expression -->
          <g transform="translate(740, 120)">
            ${isM4Done ? `
              <g filter="url(#labA-shadow)">
                <rect x="0" y="0" width="200" height="240" rx="14" fill="#FFFFFF" stroke="#059669" stroke-width="2.5"/>
                <ellipse cx="100" cy="70" rx="50" ry="40" fill="#10B981" opacity="0.85"/>
                <ellipse cx="100" cy="70" rx="25" ry="18" fill="#FFFFFF" opacity="0.4"/>
                <text x="100" y="130" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#065F46" text-anchor="middle">FUNCTIONAL PROTEIN</text>
                
                <rect x="20" y="145" width="160" height="75" rx="8" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1"/>
                <text x="100" y="165" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#047857" text-anchor="middle">PHENOTYPIC TRAIT</text>
                <text x="100" y="183" font-family="Inter,sans-serif" font-size="9" font-weight="700" fill="#065F46" text-anchor="middle">Hồng cầu mang oxy / Enzyme</text>
                <text x="100" y="202" font-family="Inter,sans-serif" font-size="8.5" font-weight="600" fill="#047857" text-anchor="middle">Tính trạng hoàn chỉnh</text>
              </g>
            ` : `
              <rect x="0" y="0" width="200" height="240" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="4,4"/>
              <text x="100" y="125" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#94A3B8" text-anchor="middle">Chờ hình thành Tính trạng</text>
            `}
          </g>

          <!-- INTERACTIVE DROP TARGETS -->
          <g id="labA-drop-targets">
            ${z.isDropZoneActive('zone-cd-dna') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-cd-dna') ? 'is-highlighted' : ''} ${z.isGhosted('zone-cd-dna') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-cd-dna" tabindex="0" role="button" aria-label="Drop Nuclear DNA Gene"
                 transform="translate(60, 130)">
                <rect x="0" y="0" width="160" height="220" rx="12" fill="rgba(30,58,138,0.12)" stroke="#1E3A8A" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="80" y="115" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#1E3A8A">GẮN GENE DNA</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-cd-transcription') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-cd-transcription') ? 'is-highlighted' : ''} ${z.isGhosted('zone-cd-transcription') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-cd-transcription" tabindex="0" role="button" aria-label="Drop Transcription Process"
                 transform="translate(250, 150)">
                <rect x="0" y="0" width="160" height="150" rx="14" fill="rgba(2,132,199,0.15)" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="80" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#0369A1">KÍCH HOẠT PHIÊN MÃ</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-cd-ribosome') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-cd-ribosome') ? 'is-highlighted' : ''} ${z.isGhosted('zone-cd-ribosome') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-cd-ribosome" tabindex="0" role="button" aria-label="Drop Translation Machine"
                 transform="translate(520, 130)">
                <rect x="0" y="0" width="190" height="200" rx="14" fill="rgba(124,58,237,0.15)" stroke="#7C3AED" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="95" y="105" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#6D28D9">LẮP RÁP DỊCH MÃ</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-cd-trait') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-cd-trait') ? 'is-highlighted' : ''} ${z.isGhosted('zone-cd-trait') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-cd-trait" tabindex="0" role="button" aria-label="Drop Protein & Trait"
                 transform="translate(740, 120)">
                <rect x="0" y="0" width="200" height="240" rx="14" fill="rgba(5,150,105,0.15)" stroke="#059669" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="100" y="125" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#047857">TẠO TÍNH TRẠNG</text>
              </g>
            ` : ''}
          </g>
        </svg>
      `;
    }
  };

  // ==========================================================================
  // 2. TOPIC B: TRANSCRIPTION (TRANSCRIPTION BUBBLE LAB)
  // ==========================================================================
  var TopicB_LabConfig = {
    topicId: 'transcription',
    topicName: 'Transcription Lab',
    topicNameVi: 'Phòng thí nghiệm Phiên mã',
    practiceRoute: '#/transcription/practice',
    progressRoute: '#/my-progress/transcription',
    journeyRoute: '#/transcription/journey?review=1',

    tools: [
      {
        id: 'promoterTemplate',
        name: 'Template Strand (3′➔5′)',
        nameVi: 'Mạch khuôn (3′➔5′)',
        icon: '3′══5′',
        badge: 'TEMPLATE',
        color: '#0284c7',
        role: '3′ to 5′ non-coding strand read by RNA Polymerase'
      },
      {
        id: 'rnaPolymeraseEnzyme',
        name: 'RNA Polymerase',
        nameVi: 'RNA Polymerase',
        icon: '🧬🫧',
        badge: 'ENZYME',
        color: '#0891b2',
        role: 'Binds promoter de novo and unzips DNA bubble (~14bp)'
      },
      {
        id: 'ribonucleotidesU',
        name: 'RNA Ribonucleotides (U)',
        nameVi: 'Ribonucleotide (Uracil)',
        icon: '💎✨',
        badge: 'RNA NTPS',
        color: '#dc2626',
        role: 'Complementary base pairing (A-U, T-A, G-C, C-G) in 5′➔3′ elongation'
      },
      {
        id: 'terminatorRelease',
        name: 'Terminator & Release',
        nameVi: 'Vùng kết thúc & Giải phóng',
        icon: '🛑📜',
        badge: 'TERMINATOR',
        color: '#7c3aed',
        role: 'Signals completion and releases completed mRNA transcript'
      }
    ],

    missions: [
      {
        id: 1,
        name: 'Choose 3′➔5′ Template Strand',
        nameVi: 'Chọn mạch khuôn 3′➔5′ cho phiên mã',
        goal: 'Identify and designate the 3′➔5′ DNA strand as the template.',
        goalVi: 'Xác định và chọn mạch DNA 3′➔5′ làm khuôn cho phiên mã.',
        action: 'Designate the 3′➔5′ DNA strand for RNA Polymerase reading.',
        actionVi: 'Xác định mạch 3′➔5′ để RNA Polymerase đọc.',
        requiredTools: ['promoterTemplate'],
        targetMapping: { promoterTemplate: 'zone-tr-template' },
        scienceRule: 'RNA Polymerase transcribes exclusively from the 3′➔5′ template strand.',
        scienceRuleVi: 'RNA Polymerase chỉ sử dụng mạch khuôn có chiều 3′➔5′ để tổng hợp mRNA.',
        hintText: 'Only the 3′→5′ DNA strand can serve as the template for transcription.',
        hintTextVi: 'Chỉ có mạch DNA có chiều 3′→5′ mới đóng vai trò làm mạch khuôn cho phiên mã.',
        hintHighlight: 'The bottom 3′→5′ DNA strand is highlighted.',
        hintGhost: 'Drop the Template Strand onto the bottom 3′→5′ track.',
        successMessage: '✓ 3′➔5′ template strand verified. RNA Polymerase will read in this direction.'
      },
      {
        id: 2,
        name: 'Dock RNA Polymerase at Promoter',
        nameVi: 'Gắn RNA Polymerase vào Promoter',
        goal: 'Place RNA Polymerase at the promoter to open the localized transcription bubble.',
        goalVi: 'Đặt RNA Polymerase vào vùng promoter để mở bóng phiên mã cục bộ.',
        action: 'Dock RNA Polymerase onto the promoter sequence to unzip ~12-14 base pairs.',
        actionVi: 'Gắn RNA Polymerase vào promoter để mở xoắn 12-14 cặp nucleotide.',
        requiredTools: ['rnaPolymeraseEnzyme'],
        targetMapping: { rnaPolymeraseEnzyme: 'zone-tr-enzyme' },
        scienceRule: 'RNA Polymerase binds to the promoter sequence without requiring an RNA primer.',
        scienceRuleVi: 'RNA Polymerase tự liên kết với promoter mà không cần đoạn mồi RNA.',
        hintText: 'Attach RNA Polymerase at the promoter locus.',
        hintTextVi: 'Gắn RNA Polymerase vào vùng khởi động promoter.',
        hintHighlight: 'The promoter bubble locus is highlighted.',
        hintGhost: 'Place RNA Polymerase inside the transcription bubble.',
        successMessage: '✓ RNA Polymerase bound and opened the transcription bubble (~14 bp).'
      },
      {
        id: 3,
        name: 'Elongate mRNA with Uracil',
        nameVi: 'Kéo dài chuỗi mRNA với Uracil',
        goal: 'Synthesize the complementary mRNA strand incorporating Uracil (U) opposite Adenine (A).',
        goalVi: 'Tổng hợp chuỗi mRNA bổ sung với Uracil (U) liên kết với Adenine (A).',
        action: 'Elongate the transcript 5′➔3′ with ribonucleotides.',
        actionVi: 'Kéo dài chuỗi mRNA theo chiều 5′➔3′ với các ribonucleotide tự do.',
        requiredTools: ['ribonucleotidesU'],
        targetMapping: { ribonucleotidesU: 'zone-tr-elongation' },
        scienceRule: 'In RNA synthesis, Adenine on template pairs with Uracil (A-U), and transcript grows strictly 5′➔3′.',
        scienceRuleVi: 'Trong phiên mã, Adenine trên mạch khuôn liên kết với Uracil (A-U); chuỗi mRNA kéo dài theo chiều 5′➔3′.',
        hintText: 'Add complementary ribonucleotides (A-U, T-A, G-C, C-G) to the 3′-OH end.',
        hintTextVi: 'Gắn các ribonucleotide bổ sung có Uracil vào đầu 3′-OH.',
        hintHighlight: 'The growing mRNA transcript zone is highlighted.',
        hintGhost: 'Drop Ribonucleotides onto the transcription active site.',
        successMessage: '✓ mRNA elongated 5′➔3′ with Uracil successfully incorporated!'
      },
      {
        id: 4,
        name: 'Terminate & Release Transcript',
        nameVi: 'Tín hiệu kết thúc & Giải phóng mRNA',
        goal: 'Encounter the terminator sequence, release the mRNA transcript, and close the DNA bubble.',
        goalVi: 'Gặp trình tự kết thúc, giải phóng phân tử mRNA và đóng xoắn DNA.',
        action: 'Signal transcription termination and release the primary mRNA transcript.',
        actionVi: 'Báo hiệu kết thúc phiên mã và giải phóng chuỗi mRNA.',
        requiredTools: ['terminatorRelease'],
        targetMapping: { terminatorRelease: 'zone-tr-terminator' },
        scienceRule: 'Terminator sequences signal RNA Polymerase detachment, releasing mature single-stranded mRNA.',
        scienceRuleVi: 'Vùng kết thúc báo hiệu RNA Polymerase tách rời, giải phóng phân tử mRNA đơn mạch.',
        hintText: 'Trigger termination at the end of the gene.',
        hintTextVi: 'Kích hoạt kết thúc ở cuối vùng mã hóa của gene.',
        hintHighlight: 'The terminator site is highlighted.',
        hintGhost: 'Drop Terminator & Release onto the terminal DNA segment.',
        successMessage: '✓ Transcription terminated! mRNA transcript ready for export.'
      }
    ]
  };

  var TopicB_LabScene = {
    render: function(state, config, currentMode) {
      if (!state || !config) return '<div class="v2-scene-error">Scene data unavailable</div>';
      var currentMissionId = state.currentMission || 1;
      var placed = state.placedComponents || {};
      var completedMissions = state.completedMissions || [];
      var isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview' || (completedMissions.length >= 4);

      var isM1Done = isCompleted || completedMissions.indexOf(1) !== -1 || placed.promoterTemplate;
      var isM2Done = isCompleted || completedMissions.indexOf(2) !== -1 || placed.rnaPolymeraseEnzyme;
      var isM3Done = isCompleted || completedMissions.indexOf(3) !== -1 || placed.ribonucleotidesU;
      var isM4Done = isCompleted || completedMissions.indexOf(4) !== -1 || placed.terminatorRelease;

      var z = createZoneHelpers(state, config, currentMissionId, placed, completedMissions, isCompleted);

      return `
        <svg class="v2-scene-svg" viewBox="0 0 1000 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topic B: Transcription Simulation">
          <defs>
            <radialGradient id="labB-pol" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#38BDF8"/><stop offset="60%" stop-color="#0284C7"/><stop offset="100%" stop-color="#075985"/>
            </radialGradient>
          </defs>

          <!-- DNA Background Tracks -->
          <rect x="40" y="30" width="920" height="460" rx="16" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5"/>

          <!-- Coding Strand Label (5' -> 3') -->
          <text x="60" y="80" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#64748B">5′ Coding Strand (Mạch mã hóa 5′➔3′)</text>
          <text x="920" y="80" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#64748B">3′</text>
          <path d="M 60 95 L 300 95 Q 500 50 700 95 L 920 95" stroke="#94A3B8" stroke-width="5" fill="none" stroke-linecap="round"/>

          <!-- Template Strand Label (3' -> 5') -->
          <text x="60" y="380" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#0369A1">3′ Template Strand (Mạch khuôn 3′➔5′)</text>
          <text x="920" y="380" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#0369A1">5′</text>
          
          <path d="M 60 350 L 300 350 Q 500 400 700 350 L 920 350" stroke="${isM1Done ? '#0284C7' : '#CBD5E1'}" stroke-width="${isM1Done ? '6' : '3'}" fill="none" stroke-linecap="round"/>

          <!-- M1 Done: Template Strand Bases Revealed -->
          ${isM1Done ? `
            <g font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#0369A1" text-anchor="middle">
              <rect x="360" y="355" width="280" height="26" rx="4" fill="#E0F2FE"/>
              <text x="390" y="373">3′— T</text>
              <text x="440" y="373">A</text>
              <text x="490" y="373">C</text>
              <text x="540" y="373">G</text>
              <text x="590" y="373">A —5′</text>
            </g>
          ` : ''}

          <!-- M2 Done: RNA Polymerase Docked & Transcription Bubble Opened -->
          ${isM2Done ? `
            <g transform="translate(320, 110)">
              <ellipse cx="180" cy="110" rx="150" ry="95" fill="url(#labB-pol)" opacity="0.94"/>
              <ellipse cx="140" cy="70" rx="80" ry="35" fill="#FFFFFF" opacity="0.25"/>
              <text x="180" y="90" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF" text-anchor="middle">RNA POLYMERASE</text>
              <text x="180" y="112" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#BAE6FD" text-anchor="middle">Trượt dọc mạch khuôn theo chiều 3′➔5′</text>
            </g>
          ` : ''}

          <!-- M3 Done: mRNA Elongation with Uracil -->
          ${isM3Done ? `
            <g transform="translate(350, 240)">
              <path d="M 0 0 L 260 0" stroke="#EA580C" stroke-width="6" stroke-linecap="round"/>
              <text x="-30" y="6" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#EA580C">5′</text>
              <text x="275" y="6" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#EA580C">3′-OH</text>
              
              <!-- Ribonucleotides with Uracil -->
              <circle cx="40" cy="0" r="14" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
              <text x="40" y="5" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#B45309" text-anchor="middle">A</text>

              <!-- URACIL HIGHLIGHT -->
              <circle cx="90" cy="0" r="16" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.5"/>
              <text x="90" y="5" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#991B1B" text-anchor="middle">U</text>

              <circle cx="140" cy="0" r="14" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
              <text x="140" y="5" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#15803D" text-anchor="middle">G</text>

              <circle cx="190" cy="0" r="14" fill="#EFF6FF" stroke="#2563EB" stroke-width="2"/>
              <text x="190" y="5" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#1D4ED8" text-anchor="middle">C</text>

              <!-- Callout: Uracil rule -->
              <rect x="50" y="30" width="160" height="24" rx="4" fill="#FEF2F2" stroke="#F87171" stroke-width="1"/>
              <text x="130" y="46" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#991B1B" text-anchor="middle">A (khuôn) ➔ U (mRNA)</text>
            </g>
          ` : ''}

          <!-- M4 Done: Termination & Completed mRNA Transcript -->
          ${isM4Done ? `
            <g transform="translate(680, 220)">
              <rect x="0" y="0" width="220" height="120" rx="12" fill="#FFFFFF" stroke="#16A34A" stroke-width="2"/>
              <text x="110" y="30" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#15803D" text-anchor="middle">TRANSCRIPTION COMPLETE</text>
              <rect x="20" y="45" width="180" height="28" rx="6" fill="#F0FDF4"/>
              <text x="110" y="63" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#166534" text-anchor="middle">mRNA (5′➔3′) Released</text>
              <text x="110" y="95" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#475569" text-anchor="middle">Sẵn sàng đưa ra tế bào chất</text>
            </g>
          ` : ''}

          <!-- DROP TARGETS -->
          <g id="labB-drop-targets">
            ${z.isDropZoneActive('zone-tr-template') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tr-template') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tr-template') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tr-template" tabindex="0" role="button" aria-label="Drop 3'-5' Template Strand"
                 transform="translate(350, 320)">
                <rect x="0" y="0" width="300" height="60" rx="12" fill="rgba(2,132,199,0.15)" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="150" y="36" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#0369A1">CHỌN MẠCH KHUÔN (3′➔5′)</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-tr-enzyme') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tr-enzyme') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tr-enzyme') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tr-enzyme" tabindex="0" role="button" aria-label="Drop RNA Polymerase"
                 transform="translate(360, 140)">
                <rect x="0" y="0" width="260" height="150" rx="16" fill="rgba(8,145,178,0.15)" stroke="#0891B2" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="130" y="70" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#0E7490">GẮN RNA POLYMERASE</text>
                <text x="130" y="92" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#155E75">Tại vùng Promoter</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-tr-elongation') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tr-elongation') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tr-elongation') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tr-elongation" tabindex="0" role="button" aria-label="Drop Ribonucleotides with Uracil"
                 transform="translate(380, 215)">
                <rect x="0" y="0" width="220" height="65" rx="12" fill="rgba(220,38,38,0.15)" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="110" y="32" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#B91C1C">KÉO DÀI mRNA (5′➔3′)</text>
                <text x="110" y="48" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#DC2626">Nguyên tắc bổ sung Uracil</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-tr-terminator') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tr-terminator') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tr-terminator') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tr-terminator" tabindex="0" role="button" aria-label="Drop Terminator & Release"
                 transform="translate(680, 220)">
                <rect x="0" y="0" width="220" height="120" rx="12" fill="rgba(124,58,237,0.15)" stroke="#7C3AED" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="110" y="60" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#6D28D9">KẾT THÚC PHIÊN MÃ</text>
                <text x="110" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#7C3AED">Giải phóng mRNA</text>
              </g>
            ` : ''}
          </g>
        </svg>
      `;
    }
  };

  // ==========================================================================
  // 3. TOPIC C: TRANSLATION (RIBOSOME TRANSLATION MACHINE LAB)
  // ==========================================================================
  var TopicC_LabConfig = {
    topicId: 'translation',
    topicName: 'Translation Machine Lab',
    topicNameVi: 'Cỗ máy Dịch mã Ribosome',
    practiceRoute: '#/translation/practice',
    progressRoute: '#/my-progress/translation',
    journeyRoute: '#/translation/journey?review=1',

    tools: [
      {
        id: 'smallSubunitRibosome',
        name: 'Small Subunit (30S/40S)',
        nameVi: 'Tiểu đơn vị bé',
        icon: '🍞🔬',
        badge: 'RIBOSOME',
        color: '#6366f1',
        role: 'Binds mRNA leader sequence and locates 5′-AUG-3′ start codon'
      },
      {
        id: 'initiatorTrnaMet',
        name: 'Initiator tRNA (UAC-Met)',
        nameVi: 'tRNA mở đầu (UAC-Met)',
        icon: '🌱🔑',
        badge: 'tRNA',
        color: '#d97706',
        role: 'Anticodon 3′-UAC-5′ pairs antiparallel with 5′-AUG-3′ codon at P site'
      },
      {
        id: 'largeSubunitPeptide',
        name: 'Large Subunit & Peptide Bond',
        nameVi: 'Tiểu đơn vị lớn & Liên kết Peptide',
        icon: '🍔⚡',
        badge: 'COMPLEX',
        color: '#7c3aed',
        role: 'Assembles A, P, E sites and catalyzes peptide bond formation'
      },
      {
        id: 'stopReleaseFactor',
        name: 'Release Factor (RF)',
        nameVi: 'Yếu tố giải phóng (RF)',
        icon: '🛑⛓️',
        badge: 'FACTOR',
        color: '#dc2626',
        role: 'Binds Stop Codon (UAA/UAG/UGA) and releases polypeptide chain'
      }
    ],

    missions: [
      {
        id: 1,
        name: 'Bind Small Subunit at AUG',
        nameVi: 'Gắn tiểu đơn vị bé vào codon mở đầu AUG',
        goal: 'Position the small ribosomal subunit onto the mRNA transcript at the start codon.',
        goalVi: 'Đặt tiểu đơn vị bé của ribosome lên mRNA ngay tại codon mở đầu AUG.',
        action: 'Lock the small subunit onto 5′-AUG-3′ reading frame.',
        actionVi: 'Khóa tiểu đơn vị bé vào khung đọc 5′-AUG-3′.',
        requiredTools: ['smallSubunitRibosome'],
        targetMapping: { smallSubunitRibosome: 'zone-tl-small' },
        scienceRule: 'Translation initiates when the small ribosomal subunit recognizes the 5′ cap/leader and binds the AUG start codon.',
        scienceRuleVi: 'Dịch mã bắt đầu khi tiểu đơn vị bé nhận biết đầu 5′ và định vị đúng codon mở đầu AUG.',
        hintText: 'Place the small subunit onto the 5′-AUG-3′ start codon.',
        hintTextVi: 'Gắn tiểu đơn vị bé lên vị trí codon mở đầu 5′-AUG-3′.',
        hintHighlight: 'The mRNA AUG start site is highlighted.',
        hintGhost: 'Drop the Small Subunit onto the start site.',
        successMessage: '✓ Small subunit bound to mRNA at 5′-AUG-3′ start codon.'
      },
      {
        id: 2,
        name: 'Dock Initiator tRNA (UAC-Met)',
        nameVi: 'Khớp tRNA mở đầu mang Methionine',
        goal: 'Deliver initiator tRNA with 3′-UAC-5′ anticodon to pair with the AUG codon.',
        goalVi: 'Đưa tRNA mở đầu mang anticodon 3′-UAC-5′ khớp bổ sung với AUG.',
        action: 'Base-pair initiator tRNA carrying Methionine to the start codon.',
        actionVi: 'Khớp bổ sung tRNA mở đầu mang Met vào codon mở đầu.',
        requiredTools: ['initiatorTrnaMet'],
        targetMapping: { initiatorTrnaMet: 'zone-tl-trna' },
        scienceRule: 'Initiator tRNA carries Methionine and pairs its 3′-UAC-5′ anticodon antiparallel to 5′-AUG-3′.',
        scienceRuleVi: 'tRNA mở đầu mang Methionine có anticodon 3′-UAC-5′ khớp đối song bổ sung với 5′-AUG-3′.',
        hintText: 'Pair initiator tRNA with AUG codon.',
        hintTextVi: 'Khớp tRNA mở đầu vào vị trí codon AUG.',
        hintHighlight: 'The P-site start codon is highlighted.',
        hintGhost: 'Drop Initiator tRNA into the P-site locus.',
        successMessage: '✓ Initiator tRNA (UAC-Met) successfully paired at the P site.'
      },
      {
        id: 3,
        name: 'Assemble Large Subunit & Bond',
        nameVi: 'Lắp ráp tiểu phần lớn & Tạo liên kết Peptide',
        goal: 'Assemble the large subunit to create functional A, P, E sites and catalyze the first peptide bond.',
        goalVi: 'Lắp ráp tiểu phần lớn tạo các vị trí A, P, E và xúc tác hình thành liên kết peptide.',
        action: 'Form the complete 70S/80S ribosome complex and catalyze peptide bond.',
        actionVi: 'Tạo phức hệ ribosome hoàn chỉnh và xúc tác liên kết peptide.',
        requiredTools: ['largeSubunitPeptide'],
        targetMapping: { largeSubunitPeptide: 'zone-tl-large' },
        scienceRule: 'Peptidyl transferase center in the large subunit catalyzes peptide bond formation between amino acids.',
        scienceRuleVi: 'Trung tâm peptidyl transferase trên tiểu phần lớn xúc tác tạo liên kết peptide giữa các amino acid.',
        hintText: 'Attach the large ribosomal subunit over the initiator tRNA.',
        hintTextVi: 'Gắn tiểu phần lớn lên phía trên phức hệ mở đầu.',
        hintHighlight: 'The large subunit dome is highlighted.',
        hintGhost: 'Drop Large Subunit over the assembly.',
        successMessage: '✓ Large subunit assembled! Peptide bond catalyzed between amino acids.'
      },
      {
        id: 4,
        name: 'Recognize Stop Codon with RF',
        nameVi: 'Nhận diện mã kết thúc với Yếu tố Giải phóng',
        goal: 'Recognize the Stop Codon (UAA) with Release Factor, releasing the finished polypeptide chain.',
        goalVi: 'Nhận diện codon kết thúc (UAA) bằng yếu tố giải phóng, tách chuỗi polypeptide.',
        action: 'Bind Release Factor at stop codon to terminate translation.',
        actionVi: 'Gắn yếu tố giải phóng vào codon kết thúc để ngừng dịch mã.',
        requiredTools: ['stopReleaseFactor'],
        targetMapping: { stopReleaseFactor: 'zone-tl-stop' },
        scienceRule: 'Stop codons (UAA, UAG, UGA) do not code for amino acids; Release Factor binds and hydrolyzes the polypeptide.',
        scienceRuleVi: 'Các codon kết thúc (UAA, UAG, UGA) không mang amino acid; Release Factor liên kết làm giải phóng chuỗi polypeptide.',
        hintText: 'Deploy Release Factor at the Stop Codon (UAA) in the A site.',
        hintTextVi: 'Đưa yếu tố giải phóng vào vị trí codon kết thúc UAA.',
        hintHighlight: 'The stop codon at A site is highlighted.',
        hintGhost: 'Drop Release Factor onto the Stop Codon.',
        successMessage: '✓ Translation terminated! Polypeptide chain released for protein folding.'
      }
    ]
  };

  var TopicC_LabScene = {
    render: function(state, config, currentMode) {
      if (!state || !config) return '<div class="v2-scene-error">Scene data unavailable</div>';
      var currentMissionId = state.currentMission || 1;
      var placed = state.placedComponents || {};
      var completedMissions = state.completedMissions || [];
      var isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview' || (completedMissions.length >= 4);

      var isM1Done = isCompleted || completedMissions.indexOf(1) !== -1 || placed.smallSubunitRibosome;
      var isM2Done = isCompleted || completedMissions.indexOf(2) !== -1 || placed.initiatorTrnaMet;
      var isM3Done = isCompleted || completedMissions.indexOf(3) !== -1 || placed.largeSubunitPeptide;
      var isM4Done = isCompleted || completedMissions.indexOf(4) !== -1 || placed.stopReleaseFactor;

      var z = createZoneHelpers(state, config, currentMissionId, placed, completedMissions, isCompleted);

      return `
        <svg class="v2-scene-svg" viewBox="0 0 1000 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topic C: Translation Simulation">
          <defs>
            <radialGradient id="labC-large" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stop-color="#C084FC"/><stop offset="50%" stop-color="#9333EA"/><stop offset="100%" stop-color="#581C87"/>
            </radialGradient>
            <radialGradient id="labC-small" cx="40%" cy="40%" r="65%">
              <stop offset="0%" stop-color="#DDD6FE"/><stop offset="60%" stop-color="#A78BFA"/><stop offset="100%" stop-color="#7C3AED"/>
            </radialGradient>
          </defs>

          <!-- Lab Background -->
          <rect x="40" y="30" width="920" height="460" rx="16" fill="#FAF5FF" stroke="#E9D5FF" stroke-width="1.5"/>

          <!-- mRNA Track across scene (5' -> 3') -->
          <rect x="60" y="310" width="880" height="36" rx="8" fill="#0284C7" stroke="#0369A1" stroke-width="2"/>
          <text x="80" y="334" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#FFFFFF">5′</text>
          <text x="915" y="334" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#FFFFFF">3′</text>

          <!-- mRNA Codons -->
          <g font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#FFFFFF" text-anchor="middle">
            <rect x="360" y="315" width="60" height="26" rx="4" fill="#0369A1"/>
            <text x="390" y="333">AUG</text>
            <text x="390" y="365" font-size="9" font-weight="700" fill="#0369A1">Start</text>

            <rect x="470" y="315" width="60" height="26" rx="4" fill="#0369A1"/>
            <text x="500" y="333">GAG</text>
            <text x="500" y="365" font-size="9" font-weight="700" fill="#0369A1">Glu</text>

            <rect x="580" y="315" width="60" height="26" rx="4" fill="#0369A1"/>
            <text x="610" y="333">UUC</text>
            <text x="610" y="365" font-size="9" font-weight="700" fill="#0369A1">Phe</text>

            <rect x="690" y="315" width="60" height="26" rx="4" fill="#DC2626"/>
            <text x="720" y="333">UAA</text>
            <text x="720" y="365" font-size="9" font-weight="800" fill="#DC2626">Stop</text>
          </g>

          <!-- M1 Done: Small Ribosomal Subunit bound -->
          ${isM1Done ? `
            <g transform="translate(250, 360)">
              <ellipse cx="250" cy="40" rx="260" ry="45" fill="url(#labC-small)" opacity="0.95"/>
              <text x="250" y="46" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle">TIỂU ĐƠN VỊ BÉ (30S / 40S)</text>
              <text x="250" y="65" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#DDD6FE" text-anchor="middle">Định vị chính xác tại Codon mở đầu 5′-AUG-3′</text>
            </g>
          ` : ''}

          <!-- M2 Done: Initiator tRNA (UAC-Met) at P site -->
          ${isM2Done ? `
            <g transform="translate(365, 160)">
              <rect x="0" y="30" width="50" height="110" rx="10" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
              <circle cx="25" cy="18" r="16" fill="#10B981" stroke="#047857" stroke-width="2.5"/>
              <text x="25" y="23" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#FFFFFF" text-anchor="middle">Met</text>
              
              <!-- Anticodon -->
              <rect x="6" y="112" width="38" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
              <text x="25" y="127" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#B45309" text-anchor="middle">UAC</text>
              <line x1="25" y1="135" x2="25" y2="150" stroke="#D97706" stroke-width="2" stroke-dasharray="2,2"/>
              <text x="25" y="170" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#059669" text-anchor="middle">P Site</text>
            </g>
          ` : ''}

          <!-- M3 Done: Large Subunit & Peptide Bond Formation -->
          ${isM3Done ? `
            <g transform="translate(260, 60)">
              <path d="M 0 150 C 0 30, 480 30, 480 150 Z" fill="url(#labC-large)" opacity="0.92"/>
              <text x="240" y="80" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#FFFFFF" text-anchor="middle">TIỂU ĐƠN VỊ LỚN (50S / 60S)</text>
              <text x="240" y="100" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#F5D0FE" text-anchor="middle">Tạo liên kết Peptide & Dịch chuyển Ribosome</text>

              <!-- Second tRNA in A site -->
              <g transform="translate(210, 100)">
                <rect x="0" y="30" width="50" height="110" rx="10" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
                <circle cx="25" cy="18" r="16" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2.5"/>
                <text x="25" y="23" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#FFFFFF" text-anchor="middle">Glu</text>
                <rect x="6" y="112" width="38" height="22" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
                <text x="25" y="127" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#B45309" text-anchor="middle">CUC</text>
              </g>

              <!-- Peptide Bond Arrow -->
              <path d="M 130 115 Q 170 95 210 115" stroke="#DC2626" stroke-width="3" fill="none" stroke-linecap="round"/>
              <polygon points="208,111 216,116 209,120" fill="#DC2626"/>
              <text x="170" y="88" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#FEE2E2" text-anchor="middle">Liên kết Peptide</text>
            </g>
          ` : ''}

          <!-- M4 Done: Stop Codon Recognized & Released Polypeptide -->
          ${isM4Done ? `
            <g transform="translate(680, 110)">
              <!-- Release Factor -->
              <rect x="15" y="80" width="60" height="110" rx="12" fill="#DC2626" stroke="#991B1B" stroke-width="2"/>
              <text x="45" y="125" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#FFFFFF" text-anchor="middle">RELEASE</text>
              <text x="45" y="142" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#FEE2E2" text-anchor="middle">FACTOR</text>

              <!-- Polypeptide chain floating free -->
              <g transform="translate(10, -50)">
                <circle cx="20" cy="30" r="12" fill="#10B981"/>
                <circle cx="45" cy="22" r="12" fill="#3B82F6"/>
                <circle cx="70" cy="28" r="12" fill="#F59E0B"/>
                <circle cx="95" cy="20" r="14" fill="#059669"/>
                <text x="60" y="60" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#065F46" text-anchor="middle">Chuỗi Polypeptide giải phóng!</text>
              </g>
            </g>
          ` : ''}

          <!-- DROP TARGETS -->
          <g id="labC-drop-targets">
            ${z.isDropZoneActive('zone-tl-small') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tl-small') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tl-small') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tl-small" tabindex="0" role="button" aria-label="Drop Small Subunit"
                 transform="translate(280, 360)">
                <rect x="0" y="0" width="440" height="70" rx="14" fill="rgba(99,102,241,0.15)" stroke="#6366F1" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="220" y="42" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#4338CA">GẮN TIỂU ĐƠN VỊ BÉ (30S/40S)</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-tl-trna') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tl-trna') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tl-trna') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tl-trna" tabindex="0" role="button" aria-label="Drop Initiator tRNA"
                 transform="translate(360, 160)">
                <rect x="0" y="0" width="60" height="145" rx="12" fill="rgba(217,119,6,0.15)" stroke="#D97706" stroke-width="2.5" stroke-dasharray="6,4"/>
                <text x="30" y="70" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#B45309">tRNA</text>
                <text x="30" y="86" text-anchor="middle" font-family="Inter,sans-serif" font-size="9.5" font-weight="700" fill="#92400E">UAC-Met</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-tl-large') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tl-large') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tl-large') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tl-large" tabindex="0" role="button" aria-label="Drop Large Subunit"
                 transform="translate(260, 50)">
                <rect x="0" y="0" width="480" height="150" rx="16" fill="rgba(124,58,237,0.15)" stroke="#7C3AED" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="240" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#6D28D9">LẮP TIỂU ĐƠN VỊ LỚN (50S/60S)</text>
                <text x="240" y="100" text-anchor="middle" font-family="Inter,sans-serif" font-size="10.5" font-weight="700" fill="#7C3AED">Xúc tác liên kết Peptide</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-tl-stop') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-tl-stop') ? 'is-highlighted' : ''} ${z.isGhosted('zone-tl-stop') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-tl-stop" tabindex="0" role="button" aria-label="Drop Release Factor"
                 transform="translate(685, 170)">
                <rect x="0" y="0" width="80" height="135" rx="12" fill="rgba(220,38,38,0.15)" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="6,4"/>
                <text x="40" y="65" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#B91C1C">RELEASE</text>
                <text x="40" y="82" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#DC2626">FACTOR</text>
              </g>
            ` : ''}
          </g>
        </svg>
      `;
    }
  };

  // ==========================================================================
  // 4. TOPIC D: FROM GENE TO TRAIT (COMPARATIVE PHENOTYPE LAB)
  // ==========================================================================
  var TopicD_LabConfig = {
    topicId: 'gene-to-trait',
    topicName: 'Gene to Trait Lab',
    topicNameVi: 'Mô phỏng Từ Gene đến Tính trạng',
    practiceRoute: '#/gene-to-trait/practice',
    progressRoute: '#/my-progress/gene-to-trait',
    journeyRoute: '#/gene-to-trait/journey?review=1',

    tools: [
      {
        id: 'dnaAlleleCompare',
        name: 'Normal vs Variant DNA (CTC/CAC)',
        nameVi: 'Alen DNA Chuẩn vs Đột biến',
        icon: '🧬⚖️',
        badge: 'GENOTYPE',
        color: '#1e3a8a',
        role: 'Compare normal CTC triplet with mutant CAC triplet'
      },
      {
        id: 'transcribedCodonCompare',
        name: 'mRNA Codon (GAG vs GUG)',
        nameVi: 'Codon mRNA (GAG vs GUG)',
        icon: '📜✨',
        badge: 'TRANSCRIPT',
        color: '#0284c7',
        role: 'Observe transcription result: A replaced by U'
      },
      {
        id: 'aminoAcidCompare',
        name: 'Amino Acid (Glu vs Val)',
        nameVi: 'Amino acid (Glu vs Val)',
        icon: '🟢🔴',
        badge: 'RESIDUE',
        color: '#d97706',
        role: 'Glutamic acid (hydrophilic) substituted by Valine (hydrophobic)'
      },
      {
        id: 'traitPhenotypeCompare',
        name: 'Phenotype (Normal vs Sickle RBC)',
        nameVi: 'Tính trạng (Hồng cầu thường vs Liềm)',
        icon: '🩸⭐',
        badge: 'PHENOTYPE',
        color: '#dc2626',
        role: 'Compare cell morphology and oxygen transport capacity'
      }
    ],

    missions: [
      {
        id: 1,
        name: 'Compare DNA Triplets',
        nameVi: 'Đối chiếu bộ ba DNA chuẩn và biến đổi',
        goal: 'Examine normal DNA triplet CTC (HbA) vs mutant triplet CAC (HbS).',
        goalVi: 'Khảo sát bộ ba DNA bình thường CTC (HbA) và đột biến CAC (HbS).',
        action: 'Place the comparative DNA triplets into the analysis dock.',
        actionVi: 'Đưa các bộ ba DNA vào khung đối chiếu.',
        requiredTools: ['dnaAlleleCompare'],
        targetMapping: { dnaAlleleCompare: 'zone-gt-dna' },
        scienceRule: 'A single nucleotide change in DNA alters the corresponding template code.',
        scienceRuleVi: 'Thay đổi một nucleotide trên DNA làm biến đổi thông tin mã hóa tương ứng.',
        hintText: 'Place the DNA Allele comparison into the first analysis column.',
        hintTextVi: 'Gắn bộ ba DNA vào cột đối chiếu thứ nhất.',
        hintHighlight: 'The DNA triplet comparison zone is highlighted.',
        hintGhost: 'Drop DNA Alleles into the dock.',
        successMessage: '✓ DNA triplets compared: CTC (HbA) vs CAC (HbS).'
      },
      {
        id: 2,
        name: 'Transcribe mRNA Codons',
        nameVi: 'Phiên mã sang các Codon mRNA',
        goal: 'Transcribe both triplets: CTC ➔ GAG and CAC ➔ GUG.',
        goalVi: 'Phiên mã cả hai bộ ba: CTC ➔ GAG và CAC ➔ GUG.',
        action: 'Generate complementary mRNA codons for both alleles.',
        actionVi: 'Tạo các codon mRNA bổ sung cho cả hai alen.',
        requiredTools: ['transcribedCodonCompare'],
        targetMapping: { transcribedCodonCompare: 'zone-gt-mrna' },
        scienceRule: 'Transcription preserves base fidelity: CTC yields GAG; CAC yields GUG.',
        scienceRuleVi: 'Phiên mã đúng nguyên tắc bổ sung: CTC tạo GAG; CAC tạo GUG.',
        hintText: 'Transcribe the comparative mRNA codons.',
        hintTextVi: 'Phiên mã để tạo codon mRNA tương ứng.',
        hintHighlight: 'The mRNA codon column is highlighted.',
        hintGhost: 'Drop Transcribed Codons into the second column.',
        successMessage: '✓ mRNA codons compared: GAG (Normal) vs GUG (Variant).'
      },
      {
        id: 3,
        name: 'Translate to Amino Acids',
        nameVi: 'Dịch mã sang các Amino acid',
        goal: 'Translate GAG ➔ Glutamic acid (Glu) and GUG ➔ Valine (Val).',
        goalVi: 'Dịch mã GAG ➔ Acid Glutamic (Glu) và GUG ➔ Valine (Val).',
        action: 'Identify amino acid substitution resulting from codon difference.',
        actionVi: 'Xác định sự thay thế amino acid bắt nguồn từ biến đổi codon.',
        requiredTools: ['aminoAcidCompare'],
        targetMapping: { aminoAcidCompare: 'zone-gt-aa' },
        scienceRule: 'GAG codes for hydrophilic Glutamic acid; GUG codes for hydrophobic Valine at position 6 of β-globin.',
        scienceRuleVi: 'GAG quy định Glutamic acid ưa nước; GUG quy định Valine kỵ nước tại vị trí số 6 của chuỗi β-globin.',
        hintText: 'Translate the codons to amino acids.',
        hintTextVi: 'Dịch mã codon thành các amino acid tương ứng.',
        hintHighlight: 'The amino acid column is highlighted.',
        hintGhost: 'Drop Amino Acids into the third column.',
        successMessage: '✓ Amino acid substitution verified: Glu ➔ Val.'
      },
      {
        id: 4,
        name: 'Evaluate Phenotypic Trait',
        nameVi: 'Đánh giá Tính trạng Kiểu hình sinh vật',
        goal: 'Observe how altered protein folding causes sickle-shaped red blood cells vs normal biconcave cells.',
        goalVi: 'Quan sát cấu trúc protein thay đổi dẫn đến hồng cầu hình liềm so với hồng cầu bình thường.',
        action: 'Complete the pathway from gene to protein to cellular phenotypic trait.',
        actionVi: 'Hoàn tất chuỗi liên hệ từ gene đến protein và tính trạng tế bào.',
        requiredTools: ['traitPhenotypeCompare'],
        targetMapping: { traitPhenotypeCompare: 'zone-gt-trait' },
        scienceRule: 'Genes do not directly produce traits; gene mutations alter protein structure and function, which manifests as altered traits.',
        scienceRuleVi: 'Gene không trực tiếp tạo ra tính trạng mà quy định protein; protein trực tiếp biểu hiện thành tính trạng.',
        hintText: 'Link protein structure to the observable phenotypic trait.',
        hintTextVi: 'Nối cấu trúc protein với tính trạng kiểu hình quan sát được.',
        hintHighlight: 'The final phenotype column is highlighted.',
        hintGhost: 'Drop Trait & Phenotype into the last column.',
        successMessage: '✓ Gene-to-Trait pathway completed! Normal HbA vs Sickle HbS fully mapped.'
      }
    ]
  };

  var TopicD_LabScene = {
    render: function(state, config, currentMode) {
      if (!state || !config) return '<div class="v2-scene-error">Scene data unavailable</div>';
      var currentMissionId = state.currentMission || 1;
      var placed = state.placedComponents || {};
      var completedMissions = state.completedMissions || [];
      var isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview' || (completedMissions.length >= 4);

      var isM1Done = isCompleted || completedMissions.indexOf(1) !== -1 || placed.dnaAlleleCompare;
      var isM2Done = isCompleted || completedMissions.indexOf(2) !== -1 || placed.transcribedCodonCompare;
      var isM3Done = isCompleted || completedMissions.indexOf(3) !== -1 || placed.aminoAcidCompare;
      var isM4Done = isCompleted || completedMissions.indexOf(4) !== -1 || placed.traitPhenotypeCompare;

      var z = createZoneHelpers(state, config, currentMissionId, placed, completedMissions, isCompleted);

      return `
        <svg class="v2-scene-svg" viewBox="0 0 1000 520" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Topic D: Gene to Trait Simulation">
          <!-- Background Panel -->
          <rect x="40" y="30" width="920" height="460" rx="16" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>

          <!-- Column Titles -->
          <g font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#64748B" text-anchor="middle">
            <text x="140" y="65">1. DNA TRIPLET</text>
            <text x="340" y="65">2. mRNA CODON</text>
            <text x="540" y="65">3. AMINO ACID</text>
            <text x="780" y="65">4. PROTEIN & TRAIT</text>
          </g>

          <!-- ROW 1: NORMAL HbA (Green) -->
          <g transform="translate(60, 90)">
            <rect x="0" y="0" width="880" height="170" rx="14" fill="#FFFFFF" stroke="#10B981" stroke-width="2"/>
            <rect x="0" y="0" width="16" height="170" rx="6" fill="#10B981"/>
            <text x="35" y="28" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#065F46">HbA (BÌNH THƯỜNG)</text>

            <!-- Column 1: DNA -->
            ${isM1Done ? `
              <g transform="translate(40, 50)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="80" height="50" rx="8" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.5"/>
                <text x="40" y="30" font-size="16" font-weight="900" fill="#166534">CTC</text>
                <text x="40" y="72" font-size="10" font-weight="700" fill="#15803D">DNA khuôn</text>
              </g>
            ` : ''}

            <!-- Column 2: mRNA -->
            ${isM2Done ? `
              <g transform="translate(240, 50)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="80" height="50" rx="8" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.5"/>
                <text x="40" y="30" font-size="16" font-weight="900" fill="#166534">GAG</text>
                <text x="40" y="72" font-size="10" font-weight="700" fill="#15803D">Codon</text>
              </g>
            ` : ''}

            <!-- Column 3: Amino Acid -->
            ${isM3Done ? `
              <g transform="translate(440, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <circle cx="40" cy="30" r="24" fill="#10B981"/>
                <text x="40" y="35" font-size="13" font-weight="900" fill="#FFFFFF">Glu</text>
                <text x="40" y="77" font-size="10" font-weight="700" fill="#15803D">Ưa nước</text>
              </g>
            ` : ''}

            <!-- Column 4: Protein & Trait -->
            ${isM4Done ? `
              <g transform="translate(640, 30)" font-family="Inter,sans-serif">
                <!-- Normal Biconcave RBC -->
                <ellipse cx="60" cy="45" rx="36" ry="26" fill="#EF4444"/>
                <ellipse cx="60" cy="45" rx="18" ry="12" fill="#DC2626" opacity="0.6"/>
                <text x="120" y="40" font-size="12" font-weight="900" fill="#991B1B">HỒNG CẦU ĐĨA LÕM</text>
                <text x="120" y="60" font-size="10" font-weight="600" fill="#475569">Protein tan tốt, vận chuyển O₂</text>
              </g>
            ` : ''}
          </g>

          <!-- ROW 2: VARIANT HbS (Red) -->
          <g transform="translate(60, 290)">
            <rect x="0" y="0" width="880" height="170" rx="14" fill="#FFFFFF" stroke="#EF4444" stroke-width="2"/>
            <rect x="0" y="0" width="16" height="170" rx="6" fill="#EF4444"/>
            <text x="35" y="28" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#991B1B">HbS (ĐỘT BIẾN / HỒNG CẦU HÌNH LIỀM)</text>

            <!-- Column 1: DNA -->
            ${isM1Done ? `
              <g transform="translate(40, 50)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="80" height="50" rx="8" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
                <text x="40" y="30" font-size="16" font-weight="900" fill="#991B1B">CAC</text>
                <text x="40" y="72" font-size="10" font-weight="700" fill="#B91C1C">T thay bằng A</text>
              </g>
            ` : ''}

            <!-- Column 2: mRNA -->
            ${isM2Done ? `
              <g transform="translate(240, 50)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="80" height="50" rx="8" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
                <text x="40" y="30" font-size="16" font-weight="900" fill="#991B1B">GUG</text>
                <text x="40" y="72" font-size="10" font-weight="700" fill="#B91C1C">A thay bằng U</text>
              </g>
            ` : ''}

            <!-- Column 3: Amino Acid -->
            ${isM3Done ? `
              <g transform="translate(440, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <circle cx="40" cy="30" r="24" fill="#EF4444"/>
                <text x="40" y="35" font-size="13" font-weight="900" fill="#FFFFFF">Val</text>
                <text x="40" y="77" font-size="10" font-weight="700" fill="#B91C1C">Kỵ nước</text>
              </g>
            ` : ''}

            <!-- Column 4: Protein & Trait -->
            ${isM4Done ? `
              <g transform="translate(640, 30)" font-family="Inter,sans-serif">
                <!-- Sickle RBC -->
                <path d="M 35 25 C 85 5, 85 75, 35 65 C 65 55, 65 35, 35 25 Z" fill="#DC2626"/>
                <text x="120" y="40" font-size="12" font-weight="900" fill="#991B1B">HỒNG CẦU HÌNH LIỀM</text>
                <text x="120" y="60" font-size="10" font-weight="600" fill="#DC2626">Biến dạng, kết tủa sợi, dễ vỡ</text>
              </g>
            ` : ''}
          </g>

          <!-- DROP TARGETS -->
          <g id="labD-drop-targets">
            ${z.isDropZoneActive('zone-gt-dna') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-gt-dna') ? 'is-highlighted' : ''} ${z.isGhosted('zone-gt-dna') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-gt-dna" tabindex="0" role="button" aria-label="Drop DNA Triplets"
                 transform="translate(90, 130)">
                <rect x="0" y="0" width="100" height="260" rx="14" fill="rgba(30,58,138,0.15)" stroke="#1E3A8A" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="50" y="135" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#1E3A8A">ĐỐI CHIẾU DNA</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-gt-mrna') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-gt-mrna') ? 'is-highlighted' : ''} ${z.isGhosted('zone-gt-mrna') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-gt-mrna" tabindex="0" role="button" aria-label="Drop mRNA Codons"
                 transform="translate(290, 130)">
                <rect x="0" y="0" width="100" height="260" rx="14" fill="rgba(2,132,199,0.15)" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="50" y="135" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#0369A1">PHIÊN MÃ CODON</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-gt-aa') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-gt-aa') ? 'is-highlighted' : ''} ${z.isGhosted('zone-gt-aa') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-gt-aa" tabindex="0" role="button" aria-label="Drop Amino Acids"
                 transform="translate(490, 130)">
                <rect x="0" y="0" width="100" height="260" rx="14" fill="rgba(217,119,6,0.15)" stroke="#D97706" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="50" y="135" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#B45309">DỊCH MÃ AMINO ACID</text>
              </g>
            ` : ''}

            ${z.isDropZoneActive('zone-gt-trait') ? `
              <g class="v2-drop-zone ${z.isHighlighted('zone-gt-trait') ? 'is-highlighted' : ''} ${z.isGhosted('zone-gt-trait') ? 'is-ghosted' : ''}"
                 data-zone-id="zone-gt-trait" tabindex="0" role="button" aria-label="Drop Trait Comparison"
                 transform="translate(680, 130)">
                <rect x="0" y="0" width="240" height="260" rx="14" fill="rgba(220,38,38,0.15)" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="8,5"/>
                <text x="120" y="135" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#B91C1C">SO SÁNH TÍNH TRẠNG</text>
              </g>
            ` : ''}
          </g>
        </svg>
      `;
    }
  };

  // Registry map
  var ClusterLabs = {
    'genetic-information-flow': { config: TopicA_LabConfig, scene: TopicA_LabScene },
    'transcription': { config: TopicB_LabConfig, scene: TopicB_LabScene },
    'translation': { config: TopicC_LabConfig, scene: TopicC_LabScene },
    'gene-to-trait': { config: TopicD_LabConfig, scene: TopicD_LabScene }
  };

  function getLab(topicId) {
    return ClusterLabs[topicId] || null;
  }

  // Export to global scope
  if (typeof window !== 'undefined') {
    window.BioBridgeGeneClusterLabs = {
      getLab: getLab,
      TopicA: ClusterLabs['genetic-information-flow'],
      TopicB: ClusterLabs['transcription'],
      TopicC: ClusterLabs['translation'],
      TopicD: ClusterLabs['gene-to-trait']
    };
  }
})();
