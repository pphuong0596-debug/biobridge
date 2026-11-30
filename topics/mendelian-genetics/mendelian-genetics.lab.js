// ==========================================================================
// BIOBRIDGE — TOPIC 10: MENDELIAN GENETICS (HỌC THUYẾT DI TRUYỀN CỦA MENDEL)
// VISUAL LAB V3: COMPREHENSIVE INTERACTIVE 3D/2.5D EXPERIMENTAL SIMULATOR
// Features:
// 1. Full Mendelian Hybridization Protocol (Parent Selection, Emasculation, Pollination, F1, F2)
// 2. Interactive 1-Gene Cellular Meiosis Simulator (Homolog separation -> 50% A : 50% a)
// 3. Interactive 2x2 Punnett Matrix Engine (F1 x F1 -> 3:1 Purple : White)
// 4. Interactive 2-Gene Dihybrid Meiosis & 16-Cell Punnett Matrix (AaBb -> 4 gametes 1:1:1:1 -> 9:3:3:1)
// 5. Test Cross Detective Lab (Deducing Unknown Genotype AA vs Aa)
// 6. Whitelist Learning Mode Compliant (Zero-Vietnamese in Immersion)
// Local-First Zero-Build Vanilla JS | Constitutional Quality Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'mendelian-genetics';

  function resolveLearningMode(candidate) {
    var valid = ['immersion', 'bridge', 'scaffold'];
    if (typeof candidate === 'string' && valid.indexOf(candidate.toLowerCase()) !== -1) {
      return candidate.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m && valid.indexOf(m.toLowerCase()) !== -1) return m.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      var pm = window.PlatformPreferencesStore.getLearningMode();
      if (pm && valid.indexOf(pm.toLowerCase()) !== -1) return pm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      var em = window.LearningModeEngine.getCurrentMode();
      if (em && valid.indexOf(em.toLowerCase()) !== -1) return em.toLowerCase();
    }
    return 'scaffold';
  }

  function getLearningMode() {
    return resolveLearningMode();
  }

  // Persistent lab state
  var LAB_STATE = {
    currentMission: 1,
    missionsCompleted: { 1: false, 2: false, 3: false, 4: false, 5: false, 6: false },
    activeView: 'greenhouse', // 'greenhouse', 'meiosis', 'punnett'
    // Mission 1: Parental Selection & Emasculation
    m1: {
      selectedP: 'AA_x_aa',
      emasculated: false,
      bagged: false
    },
    // Mission 2: Cross pollination & F1
    m2: {
      pollinated: false,
      podHarvested: false,
      germinated: false
    },
    // Mission 3: 1-Gene Meiosis
    m3: {
      step: 1 // 1: Interphase, 2: S-Replication, 3: Metaphase I, 4: Anaphase I, 5: Gametes
    },
    // Mission 4: Punnett 2x2
    m4: {
      slots: { r1c1: false, r1c2: false, r2c1: false, r2c2: false },
      computed: false
    },
    // Mission 5: Test cross (Verification of Monohybrid Segregation)
    m5: {
      unknownGenotype: 'Aa', // mystery parent
      tested: false
    },
    // Mission 6: 2-Gene Dihybrid Cross (Full 4-Step Interactive Engine)
    m6: {
      step: 1, // 1: P -> F1, 2: F1 Meiosis Gametes, 3: 16-Cell Punnett Matrix, 4: 9:3:3:1 Phenotype Analysis
      alignment: 1, // 1: AB / ab, 2: Ab / aB
      punnettComputed: true,
      filterPheno: 'all' // 'all', 'yellowRound', 'yellowWrinkled', 'greenRound', 'greenWrinkled'
    },
    feedback: null,
    feedbackType: null // 'success', 'error', 'info'
  };

  var MISSIONS = [
    {
      num: 1,
      id: 'm1',
      titleEn: 'Mission 1: True-Breeding Selection & Emasculation',
      titleVi: 'Nhiệm vụ 1: Chọn dòng thuần chủng & Khử đực hoa mẹ',
      descEn: 'Mendel selected true-breeding parental varieties (P) displaying contrasting traits, then surgically removed immature anthers (emasculation) to eliminate self-pollination.',
      descVi: 'Mendel tuyển chọn các dòng bố mẹ thuần chủng (P) mang tính trạng tương phản, sau đó phẫu thuật cắt bỏ bao phấn non (khử đực) để ngăn ngừa tự thụ phấn.'
    },
    {
      num: 2,
      id: 'm2',
      titleEn: 'Mission 2: Artificial Cross-Pollination (P → F₁)',
      titleVi: 'Nhiệm vụ 2: Thụ phấn chéo nhân tạo & Thu F₁',
      descEn: 'Transfer pollen from the white father (aa) onto the stigma of the emasculated purple mother (AA). Harvest seeds and observe the uniform F1 phenotype.',
      descVi: 'Chuyển phấn hoa từ cây bố hoa trắng (aa) sang đầu nhụy hoa mẹ hoa tím đã khử đực (AA). Thu hoạch hạt và quan sát kiểu hình đồng tính ở F1.'
    },
    {
      num: 3,
      id: 'm3',
      titleEn: 'Mission 3: Cellular Basis of Segregation (Meiosis I & II)',
      titleVi: 'Nhiệm vụ 3: Cơ sở tế bào học của phân li giao tử (Giảm phân I & II)',
      descEn: 'Explore step-by-step why an F1 hybrid (Aa) generates exactly 50% A and 50% a gametes through homologous chromosome separation in Anaphase I.',
      descVi: 'Khám phá từng bước vì sao cá thể lai F1 (Aa) lại tạo ra chính xác 50% giao tử A và 50% giao tử a nhờ sự phân li của cặp NST tương đồng ở kì sau I.'
    },
    {
      num: 4,
      id: 'm4',
      titleEn: 'Mission 4: Interactive 2×2 Punnett Matrix (F₁ × F₁ → F₂)',
      titleVi: 'Nhiệm vụ 4: Ma trận Punnett 2×2 tương tác (F₁ tự thụ phấn)',
      descEn: 'Cross F1 purple hybrids (Aa × Aa). Combine male and female gametes in the 2x2 Punnett matrix to reveal the classic 3:1 phenotypic segregation ratio.',
      descVi: 'Cho các cây F1 hoa tím tự thụ phấn (Aa × Aa). Kết hợp các giao tử đực và cái trong bảng Punnett 2x2 để xác lập tỉ lệ phân li kiểu hình 3 trội : 1 lặn.'
    },
    {
      num: 5,
      id: 'm5',
      titleEn: 'Mission 5: The Test Cross Detective (Proving Allele Segregation)',
      titleVi: 'Nhiệm vụ 5: Thám tử Phép lai phân tích chẩn đoán kiểu gene',
      descEn: 'After observing 3:1 in F2, Mendel designed the Test Cross to determine if a purple pea is AA or Aa by crossing with homozygous recessive (aa). Proves allele segregation before expanding.',
      descVi: 'Sau khi quan sát tỉ lệ 3:1 ở F2, Mendel làm phép lai phân tích với cây đồng hợp lặn (aa) để xác định cây hoa tím là AA hay Aa, kiểm chứng trọn vẹn quy luật phân li.'
    },
    {
      num: 6,
      id: 'm6',
      titleEn: 'Mission 6: Dihybrid Meiosis & 16-Cell Matrix (AaBb × AaBb)',
      titleVi: 'Nhiệm vụ 6: Lai 2 cặp tính trạng & Ma trận 16 ô (9:3:3:1)',
      descEn: 'Having proven single-gene segregation, advance to 2 simultaneous traits (Seed color A/a & Shape B/b). Investigate 2 Metaphase I alignments and the 16-cell 9:3:3:1 matrix.',
      descVi: 'Tiếp nối thành công của 1 tính trạng, mở rộng sang nghiên cứu đồng thời 2 tính trạng độc lập (Màu hạt A/a & Vỏ hạt B/b). Khám phá 2 cách xếp kì giữa I và ma trận 16 ô 9:3:3:1.'
    }
  ];

  // ==========================================================================
  // 3D SIMULATION RENDERERS FOR EACH MISSION
  // ==========================================================================

  // --- MISSION 1: Parental Selection & Emasculation ---
  function renderMission1Sim(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var m1 = LAB_STATE.m1;

    var antherDisplay = m1.emasculated ? 'display:none;' : 'display:inline;';
    var bagDisplay = m1.bagged ? 'display:inline;' : 'display:none;';

    return `
      <div style="background:#022C22; border:1.5px solid #059669; border-radius:12px; padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <span style="background:#064E3B; color:#34D399; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:12px; border:1px solid #10B981;">
            ${isImmersion ? '3D EXPERIMENTAL GREENHOUSE · PARENTAL SELECTION' : 'VƯỜN ƯƠM THỰC NGHIỆM 3D · TUYỂN CHỌN BỐ MẸ'}
          </span>
          <span style="font-size:12px; color:#A7F3D0; font-weight:700;">
            ${m1.bagged ? (isImmersion ? '✓ Ready for Hybridization' : '✓ Đã sẵn sàng lai giống') : (m1.emasculated ? (isImmersion ? '✂️ Anthers Emasculated' : '✂️ Đã cắt bao phấn') : (isImmersion ? 'Intact Flower (Self-fertile)' : 'Hoa nguyên vẹn (Tự thụ phấn)'))}
          </span>
        </div>

        <!-- 3D Flower Graphic Viewport (Anti-Collision Architecture) -->
        <svg viewBox="0 0 700 260" width="100%" height="auto" style="display:block; max-width:700px; margin:0 auto; background:linear-gradient(180deg, #064E3B 0%, #022C22 100%); border-radius:10px; border:1px solid #047857;" role="img" aria-label="3D Pea Flower Emasculation">
          <defs>
            <radialGradient id="gradPurpleFlower" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stop-color="#C084FC" />
              <stop offset="60%" stop-color="#9333EA" />
              <stop offset="100%" stop-color="#581C87" />
            </radialGradient>
            <radialGradient id="gradWhiteFlower" cx="50%" cy="40%" r="55%">
              <stop offset="0%" stop-color="#FFFFFF" />
              <stop offset="70%" stop-color="#E2E8F0" />
              <stop offset="100%" stop-color="#94A3B8" />
            </radialGradient>
            <radialGradient id="gradPollen" cx="40%" cy="40%" r="50%">
              <stop offset="0%" stop-color="#FEF08A" />
              <stop offset="100%" stop-color="#EAB308" />
            </radialGradient>
            <filter id="shadow3d" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000000" flood-opacity="0.5" />
            </filter>
          </defs>

          <!-- Mother Plant: Purple Flower AA -->
          <g transform="translate(50, 15)">
            <rect x="0" y="0" width="275" height="230" rx="8" fill="#042F2E" stroke="#0D9488" stroke-width="1.5" />
            <text x="137" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#F8FAFC">
              ${isImmersion ? 'Mother Plant (♀) · Pure Line AA' : (isBridge ? 'Mother Plant (♀) · Cây mẹ (♀) AA' : 'Mother Plant (♀) · Pure Line AA')}
            </text>
            <text x="137" y="38" text-anchor="middle" font-size="10.5" fill="#34D399">
              ${isImmersion ? 'Purple Flower' : (isBridge ? 'Purple Flower (Hoa tím)' : 'Purple Flower')}
            </text>

            <!-- Separate Stigma Callout Pill (Above Flower, Zero Overlap) -->
            <rect x="87" y="46" width="100" height="20" rx="4" fill="#065F46" stroke="#34D399" stroke-width="1" />
            <text x="137" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#A7F3D0">
              ${isImmersion ? 'Stigma (Pistil)' : (isBridge ? 'Stigma (Đầu nhụy)' : 'Stigma')}
            </text>
            <line x1="137" y1="66" x2="137" y2="98" stroke="#34D399" stroke-width="1.5" stroke-dasharray="2,2" />

            <!-- 3D Flower Stem & Petals (Shifted Down for Zero Overlap) -->
            <path d="M 137 205 Q 135 175 137 142" stroke="#10B981" stroke-width="6" stroke-linecap="round" fill="none" />
            <!-- Sepal -->
            <path d="M 122 150 Q 137 160 152 150 Q 137 142 122 150" fill="#059669" />
            <!-- Standard Petal (Banner) -->
            <path d="M 87 114 Q 137 72 187 114 Q 137 158 87 114" fill="url(#gradPurpleFlower)" filter="url(#shadow3d)" />
            <!-- Wing Petals -->
            <ellipse cx="115" cy="132" rx="22" ry="14" fill="#7E22CE" opacity="0.9" />
            <ellipse cx="159" cy="132" rx="22" ry="14" fill="#7E22CE" opacity="0.9" />
            <!-- Keel (Carina) -->
            <path d="M 125 136 Q 137 154 149 136 Z" fill="#6B21A8" />
            
            <!-- Stigma / Pistil (Center Dot) -->
            <path d="M 137 136 L 137 106" stroke="#4ADE80" stroke-width="3" stroke-linecap="round" />
            <circle cx="137" cy="103" r="4" fill="#86EFAC" stroke="#166534" />

            <!-- Anthers (Immature Stamens) - toggled by emasculation -->
            <g style="${antherDisplay}">
              <path d="M 128 134 L 126 118" stroke="#CA8A04" stroke-width="2" />
              <circle cx="126" cy="116" r="3.5" fill="url(#gradPollen)" />
              <path d="M 146 134 L 148 118" stroke="#CA8A04" stroke-width="2" />
              <circle cx="148" cy="116" r="3.5" fill="url(#gradPollen)" />
              
              <!-- Anthers Callout Pill (Left Outside Petal, Zero Collision) -->
              <rect x="8" y="106" width="66" height="20" rx="4" fill="#78350F" stroke="#FBBF24" stroke-width="1" />
              <text x="41" y="120" text-anchor="middle" font-size="9" font-weight="800" fill="#FEF08A">
                ${isImmersion ? 'Anthers' : (isBridge ? 'Nhị (Bao phấn)' : 'Anthers')}
              </text>
              <line x1="74" y1="116" x2="120" y2="116" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="2,2" />
            </g>

            <!-- Isolation Bag (if applied) -->
            <g style="${bagDisplay}">
              <path d="M 92 88 Q 137 72 182 88 L 177 165 Q 137 175 97 165 Z" fill="#F8FAFC" fill-opacity="0.3" stroke="#F8FAFC" stroke-dasharray="3,3" stroke-width="1.5" />
              <rect x="107" y="176" width="60" height="18" rx="3" fill="#D97706" />
              <text x="137" y="188" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">BAGGED 🛡️</text>
            </g>
          </g>

          <!-- Cross Symbol -->
          <text x="350" y="130" text-anchor="middle" font-size="28" font-weight="900" fill="#FDE047">×</text>

          <!-- Father Plant: White Flower aa -->
          <g transform="translate(375, 15)">
            <rect x="0" y="0" width="275" height="230" rx="8" fill="#042F2E" stroke="#0D9488" stroke-width="1.5" />
            <text x="137" y="22" text-anchor="middle" font-size="12" font-weight="900" fill="#F8FAFC">
              ${isImmersion ? 'Father Plant (♂) · Pure Line aa' : (isBridge ? 'Father Plant (♂) · Cây bố (♂) aa' : 'Father Plant (♂) · Pure Line aa')}
            </text>
            <text x="137" y="38" text-anchor="middle" font-size="10.5" fill="#CBD5E1">
              ${isImmersion ? 'White Flower' : (isBridge ? 'White Flower (Hoa trắng)' : 'White Flower')}
            </text>

            <!-- Separate Pollen Callout Pill (Above Flower, Zero Overlap) -->
            <rect x="77" y="46" width="120" height="20" rx="4" fill="#78350F" stroke="#FBBF24" stroke-width="1" />
            <text x="137" y="60" text-anchor="middle" font-size="10" font-weight="800" fill="#FEF08A">
              ${isImmersion ? 'Mature Pollen [a]' : (isBridge ? 'Hạt phấn chín [a]' : 'Mature Pollen [a]')}
            </text>
            <line x1="137" y1="66" x2="137" y2="100" stroke="#FBBF24" stroke-width="1.5" stroke-dasharray="2,2" />

            <!-- 3D White Flower (Shifted Down for Zero Overlap) -->
            <path d="M 137 205 Q 135 175 137 142" stroke="#10B981" stroke-width="6" stroke-linecap="round" fill="none" />
            <path d="M 92 114 Q 137 72 182 114 Q 137 158 92 114" fill="url(#gradWhiteFlower)" filter="url(#shadow3d)" />
            <ellipse cx="115" cy="132" rx="20" ry="12" fill="#F1F5F9" />
            <ellipse cx="159" cy="132" rx="20" ry="12" fill="#F1F5F9" />
            
            <!-- Mature Pollen Producer -->
            <path d="M 128 134 L 126 118" stroke="#CA8A04" stroke-width="2" />
            <circle cx="126" cy="116" r="4" fill="url(#gradPollen)" />
            <path d="M 146 134 L 148 118" stroke="#CA8A04" stroke-width="2" />
            <circle cx="148" cy="116" r="4" fill="url(#gradPollen)" />

            <rect x="52" y="190" width="170" height="24" rx="4" fill="#065F46" />
            <text x="137" y="206" text-anchor="middle" font-size="10" font-weight="700" fill="#A7F3D0">
              ${isImmersion ? 'Pollen Donor (Produces [a])' : (isBridge ? 'Cung cấp hạt phấn (Giao tử a)' : 'Pollen Donor [a]')}
            </text>
          </g>
        </svg>

        <!-- Interactive Workbench Controls -->
        <div style="margin-top:16px; display:flex; gap:12px; flex-wrap:wrap; justify-content:center;">
          <button type="button" onclick="BioBridgeMendelianGeneticsLab.triggerEmasculation()" style="padding:10px 18px; background:${m1.emasculated ? '#047857' : '#D97706'}; color:#FFF; border:none; border-radius:8px; font-weight:800; font-size:13px; cursor:pointer; box-shadow:0 2px 6px rgba(0,0,0,0.3); transition:all 0.2s;">
            ${m1.emasculated ? '✓ ' + (isImmersion ? 'Anthers Emasculated' : 'Đã cắt bao phấn thành công') : '✂️ ' + (isImmersion ? 'Emasculate Mother (Cut Anthers)' : 'Khử đực hoa mẹ (Cắt bao phấn non)')}
          </button>
          <button type="button" onclick="BioBridgeMendelianGeneticsLab.triggerBagging()" ${!m1.emasculated ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} style="padding:10px 18px; background:${m1.bagged ? '#059669' : '#2563EB'}; color:#FFF; border:none; border-radius:8px; font-weight:800; font-size:13px; cursor:pointer; box-shadow:0 2px 6px rgba(0,0,0,0.3); transition:all 0.2s;">
            ${m1.bagged ? '✓ ' + (isImmersion ? 'Bagged & Protected' : 'Đã bọc túi bảo vệ nhụy') : '🛡️ ' + (isImmersion ? 'Bag Flower (Prevent Wild Pollen)' : 'Bọc túi cách ly chống thụ phấn tự do')}
          </button>
          <button type="button" onclick="BioBridgeMendelianGeneticsLab.resetMission1()" style="padding:10px 14px; background:#1E293B; color:#CBD5E1; border:1px solid #475569; border-radius:8px; font-size:12px; cursor:pointer;">
            ${isImmersion ? 'Reset Setup' : 'Làm lại'}
          </button>
        </div>
      </div>
    `;
  }

  // --- MISSION 2: Artificial Cross-Pollination & F1 Hybrids ---
  function renderMission2Sim(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var m2 = LAB_STATE.m2;

    var pollenPath = m2.pollinated ? '<path d="M 440 85 Q 350 40 260 82" stroke="#FBBF24" stroke-width="2.5" stroke-dasharray="4,4" fill="none" /><circle cx="260" cy="82" r="5" fill="#F59E0B" />' : '';

    return `
      <div style="background:#022C22; border:1.5px solid #059669; border-radius:12px; padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <span style="background:#064E3B; color:#38BDF8; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:12px; border:1px solid #0284C7;">
            ${isImmersion ? 'ARTIFICIAL CROSS-POLLINATION (P → F₁)' : 'THỤ PHẤN CHÉO NHÂN TẠO (P → F₁)'}
          </span>
          <span style="font-size:12px; color:#A7F3D0; font-weight:700;">
            ${m2.germinated ? (isImmersion ? '✓ 100% Purple Hybrids (Aa)' : '✓ 100% Cây lai hoa tím (Aa)') : (m2.podHarvested ? (isImmersion ? 'Seeds Ready to Germinate' : 'Hạt sẵn sàng nảy mầm') : (m2.pollinated ? (isImmersion ? 'Fertilization In Progress' : 'Đang thụ tinh tạo hạt') : (isImmersion ? 'Ready for Pollen Transfer' : 'Chờ chuyển hạt phấn')))}
          </span>
        </div>

        <svg viewBox="0 0 700 230" width="100%" height="auto" style="display:block; max-width:700px; margin:0 auto; background:linear-gradient(180deg, #064E3B 0%, #022C22 100%); border-radius:10px; border:1px solid #047857;" role="img" aria-label="Cross-pollination and F1 Seeds">
          <!-- Step 1: Pollination vector -->
          <g transform="translate(40, 20)">
            <rect x="0" y="0" width="220" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
            <circle cx="35" cy="45" r="20" fill="url(#gradPurpleFlower)" />
            <text x="35" y="50" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">AA</text>
            <text x="70" y="38" font-size="12" font-weight="800" fill="#F8FAFC">Emasculated ♀</text>
            <text x="70" y="55" font-size="10.5" fill="#34D399">Purple Flower (No Anthers)</text>
            <text x="70" y="70" font-size="10" font-weight="700" fill="#FDE047">Gamete: [A]</text>
          </g>

          <g transform="translate(440, 20)">
            <rect x="0" y="0" width="220" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
            <circle cx="35" cy="45" r="20" fill="url(#gradWhiteFlower)" />
            <text x="35" y="50" text-anchor="middle" font-size="12" font-weight="900" fill="#1E293B">aa</text>
            <text x="70" y="38" font-size="12" font-weight="800" fill="#F8FAFC">Pollen Donor ♂</text>
            <text x="70" y="55" font-size="10.5" fill="#CBD5E1">White Flower Pollen</text>
            <text x="70" y="70" font-size="10" font-weight="700" fill="#FDE047">Gamete: [a]</text>
          </g>

          ${pollenPath}

          <!-- Pod & F1 Seeds -->
          <g transform="translate(180, 125)">
            <rect x="0" y="0" width="340" height="90" rx="8" fill="${m2.germinated ? '#065F46' : '#064E3B'}" stroke="#34D399" stroke-width="1.5" />
            ${m2.podHarvested ? `
              <!-- Open Pea Pod -->
              <path d="M 30 45 Q 80 20 150 45 Q 80 70 30 45 Z" fill="#15803D" stroke="#4ADE80" stroke-width="2" />
              <!-- Seeds inside pod -->
              <circle cx="65" cy="45" r="8" fill="#FBBF24" stroke="#FFF" stroke-width="1" />
              <circle cx="95" cy="45" r="8" fill="#FBBF24" stroke="#FFF" stroke-width="1" />
              <circle cx="125" cy="45" r="8" fill="#FBBF24" stroke="#FFF" stroke-width="1" />
              <text x="210" y="36" font-size="12.5" font-weight="900" fill="#FDE047">F₁ Generation Outcome:</text>
              <text x="210" y="54" font-size="11.5" font-weight="800" fill="#FFF">100% Purple Flowers (Aa)</text>
              <text x="210" y="70" font-size="10" fill="#A7F3D0">Allele A is completely dominant</text>
            ` : `
              <text x="170" y="45" text-anchor="middle" font-size="12" font-weight="700" fill="#94A3B8">
                ${isImmersion ? 'Click "Transfer Pollen" then "Harvest Pod" below' : 'Bấm "Chuyển phấn hoa" rồi "Thu hoạch quả đậu"'}
              </text>
            `}
          </g>
        </svg>

        <div style="margin-top:16px; display:flex; gap:12px; flex-wrap:wrap; justify-content:center;">
          <button type="button" onclick="BioBridgeMendelianGeneticsLab.triggerPollination()" style="padding:10px 18px; background:${m2.pollinated ? '#059669' : '#D97706'}; color:#FFF; border:none; border-radius:8px; font-weight:800; font-size:13px; cursor:pointer;">
            ${m2.pollinated ? '✓ ' + (isImmersion ? 'Pollen Transferred' : 'Đã thụ phấn nhân tạo') : '🖌️ ' + (isImmersion ? 'Brush Pollen from Father (aa) → Mother' : 'Quét hạt phấn từ cây bố (aa) sang đầu nhụy mẹ')}
          </button>
          <button type="button" onclick="BioBridgeMendelianGeneticsLab.triggerHarvestPod()" ${!m2.pollinated ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} style="padding:10px 18px; background:${m2.podHarvested ? '#047857' : '#2563EB'}; color:#FFF; border:none; border-radius:8px; font-weight:800; font-size:13px; cursor:pointer;">
            ${m2.podHarvested ? '✓ ' + (isImmersion ? 'Seeds Harvested & Germinated' : 'Đã thu hạt lai F1') : '🌱 ' + (isImmersion ? 'Harvest Pod & Germinate F₁ Seeds' : 'Thu quả đậu & Gieo hạt F1')}
          </button>
        </div>
      </div>
    `;
  }

  // --- MISSION 3: Interactive 1-Gene Cellular Meiosis Simulator ---
  function renderMission3Sim(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var step = LAB_STATE.m3.step;

    var stepTitles = [
      { en: 'Step 1: Interphase Cell (2n = 2, Genotype Aa)', vi: 'Bước 1: Tế bào mẹ trước nhân đôi (2n = 2, Kiểu gene Aa)' },
      { en: 'Step 2: S-Phase DNA Replication (Duplicated Sister Chromatids)', vi: 'Bước 2: Kì trung gian nhân đôi DNA (Mỗi NST thành 2 chromatid)' },
      { en: 'Step 3: Metaphase I Alignment along Spindle Equator', vi: 'Bước 3: Kì giữa I - Cặp NST xếp thành 2 hàng trên thoi vô sắc' },
      { en: 'Step 4: Anaphase I Segregation - Homologous Chromosomes Separate!', vi: 'Bước 4: Kì sau I - Cặp NST tương đồng phân li độc lập về 2 cực!' },
      { en: 'Step 5: Meiosis II & 4 Haploid Gametes (50% A : 50% a)', vi: 'Bước 5: Kết thúc giảm phân II - 4 giao tử: đúng 50% A : 50% a' }
    ];

    var curStepInfo = stepTitles[step - 1];

    return `
      <div style="background:#022C22; border:1.5px solid #059669; border-radius:12px; padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <span style="background:#064E3B; color:#FDE047; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:12px; border:1px solid #CA8A04;">
            ${isImmersion ? '3D CELLULAR MEIOSIS ENGINE · 1-GENE SEGREGATION' : 'CƠ SỞ TẾ BÀO HỌC 3D · GIẢM PHÂN TẠO GIAO TỬ 1 CẶP GENE'}
          </span>
          <span style="font-size:12px; color:#A7F3D0; font-weight:700;">
            ${isImmersion ? 'Stage ' + step + ' of 5' : 'Giai đoạn ' + step + '/5'}
          </span>
        </div>

        <div style="background:#042F2E; padding:10px 14px; border-radius:8px; margin-bottom:12px; border-left:4px solid #10B981;">
          <strong style="color:#FDE047; font-size:13px;">${isImmersion ? curStepInfo.en : curStepInfo.vi}</strong>
        </div>

        <!-- 3D Meiosis Visual Canvas -->
        <svg viewBox="0 0 700 240" width="100%" height="auto" style="display:block; max-width:700px; margin:0 auto; background:#0F172A; border-radius:10px; border:1px solid #334155;" role="img" aria-label="3D Meiosis Chromosome Segregation">
          <defs>
            <radialGradient id="cellBg" cx="50%" cy="50%" r="50%">
              <stop offset="70%" stop-color="#1E293B" />
              <stop offset="100%" stop-color="#0F172A" />
            </radialGradient>
            <linearGradient id="chromA" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#3B82F6" />
              <stop offset="100%" stop-color="#1D4ED8" />
            </linearGradient>
            <linearGradient id="chroma" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#EC4899" />
              <stop offset="100%" stop-color="#BE185D" />
            </linearGradient>
          </defs>

          ${step === 1 ? `
            <!-- Step 1: Interphase 2n single chromatids -->
            <ellipse cx="350" cy="120" rx="180" ry="90" fill="url(#cellBg)" stroke="#38BDF8" stroke-dasharray="4,4" stroke-width="2" />
            <text x="350" y="50" text-anchor="middle" font-size="11" font-weight="800" fill="#94A3B8">Diploid Meiocyte (2n = 2)</text>
            
            <!-- Chromosome carrying A -->
            <rect x="310" y="80" width="16" height="70" rx="6" fill="url(#chromA)" stroke="#93C5FD" stroke-width="1.5" />
            <text x="318" y="120" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">A</text>

            <!-- Homologous chromosome carrying a -->
            <rect x="374" y="80" width="16" height="70" rx="6" fill="url(#chroma)" stroke="#F472B6" stroke-width="1.5" />
            <text x="382" y="120" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">a</text>
            <text x="350" y="185" text-anchor="middle" font-size="11" font-weight="700" fill="#38BDF8">Homologous Pair: 1 Allele A + 1 Allele a</text>
          ` : step === 2 ? `
            <!-- Step 2: S-Phase Replication (Duplicated Sister Chromatids) -->
            <ellipse cx="350" cy="120" rx="190" ry="95" fill="url(#cellBg)" stroke="#38BDF8" stroke-width="2" />
            <text x="350" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#FDE047">DNA Replicated into Sister Chromatids (AA and aa)</text>
            
            <!-- Replicated Duplex A -->
            <g transform="translate(290, 75)">
              <rect x="0" y="0" width="14" height="80" rx="5" fill="url(#chromA)" />
              <rect x="18" y="0" width="14" height="80" rx="5" fill="url(#chromA)" />
              <circle cx="16" cy="40" r="5" fill="#FBBF24" />
              <text x="7" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">A</text>
              <text x="25" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">A</text>
            </g>

            <!-- Replicated Duplex a -->
            <g transform="translate(370, 75)">
              <rect x="0" y="0" width="14" height="80" rx="5" fill="url(#chroma)" />
              <rect x="18" y="0" width="14" height="80" rx="5" fill="url(#chroma)" />
              <circle cx="16" cy="40" r="5" fill="#FBBF24" />
              <text x="7" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">a</text>
              <text x="25" y="45" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">a</text>
            </g>
            <text x="350" y="195" text-anchor="middle" font-size="11" fill="#A7F3D0">Identical Sister Chromatids linked at centromere</text>
          ` : step === 3 ? `
            <!-- Step 3: Metaphase I Alignment -->
            <ellipse cx="350" cy="120" rx="200" ry="95" fill="url(#cellBg)" stroke="#10B981" stroke-width="2" />
            <!-- Spindle fibers -->
            <line x1="160" y1="120" x2="330" y2="120" stroke="#F59E0B" stroke-dasharray="3,3" stroke-width="1.5" />
            <line x1="540" y1="120" x2="370" y2="120" stroke="#F59E0B" stroke-dasharray="3,3" stroke-width="1.5" />
            <circle cx="160" cy="120" r="6" fill="#F59E0B" />
            <circle cx="540" cy="120" r="6" fill="#F59E0B" />

            <g transform="translate(320, 80)">
              <rect x="0" y="0" width="12" height="70" rx="4" fill="url(#chromA)" />
              <rect x="15" y="0" width="12" height="70" rx="4" fill="url(#chromA)" />
              <text x="13" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">A</text>
            </g>
            <g transform="translate(360, 80)">
              <rect x="0" y="0" width="12" height="70" rx="4" fill="url(#chroma)" />
              <rect x="15" y="0" width="12" height="70" rx="4" fill="url(#chroma)" />
              <text x="13" y="40" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">a</text>
            </g>
            <text x="350" y="45" text-anchor="middle" font-size="11" font-weight="800" fill="#38BDF8">
              ${isImmersion ? 'Equatorial Plate Alignment' : (isBridge ? 'Equatorial Plate Alignment (Mặt phẳng xích đạo)' : 'Equatorial Plate Alignment')}
            </text>
          ` : step === 4 ? `
            <!-- Step 4: Anaphase I Segregation -->
            <ellipse cx="350" cy="120" rx="230" ry="95" fill="url(#cellBg)" stroke="#EF4444" stroke-width="2" />
            <!-- Spindle pull arrows -->
            <path d="M 270 120 L 220 120" stroke="#34D399" stroke-width="3" marker-end="url(#arrow)" />
            <path d="M 430 120 L 480 120" stroke="#34D399" stroke-width="3" marker-end="url(#arrow)" />

            <!-- Duplex A pulled to left pole -->
            <g transform="translate(240, 80)">
              <rect x="0" y="0" width="12" height="70" rx="4" fill="url(#chromA)" />
              <rect x="15" y="0" width="12" height="70" rx="4" fill="url(#chromA)" />
              <text x="13" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">A</text>
            </g>

            <!-- Duplex a pulled to right pole -->
            <g transform="translate(440, 80)">
              <rect x="0" y="0" width="12" height="70" rx="4" fill="url(#chroma)" />
              <rect x="15" y="0" width="12" height="70" rx="4" fill="url(#chroma)" />
              <text x="13" y="40" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">a</text>
            </g>
            <text x="350" y="45" text-anchor="middle" font-size="12" font-weight="900" fill="#EF4444">ANAPHASE I: HOMOLOGS SEPARATE TO OPPOSITE POLES</text>
            <text x="350" y="195" text-anchor="middle" font-size="11" font-weight="700" fill="#FDE047">Allele A moves to Pole 1 · Allele a moves to Pole 2</text>
          ` : `
            <!-- Step 5: 4 Gametes Result (2 with A, 2 with a) -->
            <g transform="translate(80, 50)">
              <circle cx="50" cy="50" r="45" fill="#042F2E" stroke="#3B82F6" stroke-width="2" />
              <rect x="44" y="25" width="12" height="50" rx="4" fill="url(#chromA)" />
              <text x="50" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">A</text>
              <text x="50" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#93C5FD">Gamete 1 (A)</text>
            </g>
            <g transform="translate(210, 50)">
              <circle cx="50" cy="50" r="45" fill="#042F2E" stroke="#3B82F6" stroke-width="2" />
              <rect x="44" y="25" width="12" height="50" rx="4" fill="url(#chromA)" />
              <text x="50" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">A</text>
              <text x="50" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#93C5FD">Gamete 2 (A)</text>
            </g>
            <g transform="translate(370, 50)">
              <circle cx="50" cy="50" r="45" fill="#042F2E" stroke="#EC4899" stroke-width="2" />
              <rect x="44" y="25" width="12" height="50" rx="4" fill="url(#chroma)" />
              <text x="50" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">a</text>
              <text x="50" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#F472B6">Gamete 3 (a)</text>
            </g>
            <g transform="translate(500, 50)">
              <circle cx="50" cy="50" r="45" fill="#042F2E" stroke="#EC4899" stroke-width="2" />
              <rect x="44" y="25" width="12" height="50" rx="4" fill="url(#chroma)" />
              <text x="50" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">a</text>
              <text x="50" y="112" text-anchor="middle" font-size="10.5" font-weight="800" fill="#F472B6">Gamete 4 (a)</text>
            </g>
            <rect x="200" y="185" width="300" height="30" rx="6" fill="#065F46" stroke="#34D399" />
            <text x="350" y="205" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">RATIO: 2 A : 2 a = 50% A : 50% a (1/2 A : 1/2 a)</text>
          `}
        </svg>

        <!-- Step Navigation Controls -->
        <div style="margin-top:16px; display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
          <div style="display:flex; gap:6px;">
            ${[1, 2, 3, 4, 5].map(function(s) {
              return `
                <button type="button" onclick="BioBridgeMendelianGeneticsLab.setMeiosisStep(${s})" style="padding:6px 12px; border-radius:6px; font-weight:800; font-size:12px; border:1px solid ${s === step ? '#34D399' : '#334155'}; background:${s === step ? '#10B981' : '#1E293B'}; color:#FFF; cursor:pointer;">
                  ${s}
                </button>
              `;
            }).join('')}
          </div>
          <div style="display:flex; gap:8px;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.prevMeiosisStep()" ${step === 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} style="padding:8px 14px; background:#1E293B; color:#FFF; border:1px solid #334155; border-radius:6px; font-size:12px; cursor:pointer;">
              ← ${isImmersion ? 'Prev Step' : 'Bước trước'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.nextMeiosisStep()" ${step === 5 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : ''} style="padding:8px 14px; background:#10B981; color:#FFF; border:none; border-radius:6px; font-weight:800; font-size:12px; cursor:pointer;">
              ${isImmersion ? 'Next Step →' : 'Bước tiếp →'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // --- MISSION 4: Interactive 2x2 Punnett Matrix ---
  function renderMission4Sim(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var m4 = LAB_STATE.m4;

    return `
      <div style="background:#022C22; border:1.5px solid #059669; border-radius:12px; padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <span style="background:#064E3B; color:#34D399; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:12px; border:1px solid #10B981;">
            ${isImmersion ? 'INTERACTIVE 2×2 PUNNETT MATRIX · F₁ × F₁' : 'MA TRẬN PUNNETT 2×2 TƯƠNG TÁC · F₁ × F₁'}
          </span>
          <span style="font-size:12px; color:#A7F3D0; font-weight:700;">
            ${m4.computed ? (isImmersion ? '✓ Ratio: 3 Purple : 1 White' : '✓ Tỉ lệ: 3 Tím : 1 Trắng') : (isImmersion ? 'Click Slots to Combine Alleles' : 'Nhấp vào các ô để kết hợp giao tử')}
          </span>
        </div>

        <div style="display:flex; gap:20px; flex-wrap:wrap; justify-content:center; align-items:flex-start;">
          <!-- 2x2 Punnett Grid -->
          <div style="background:#0F172A; padding:16px; border-radius:10px; border:1.5px solid #334155; min-width:320px;">
            <div style="display:grid; grid-template-columns: 60px 100px 100px; grid-template-rows: 40px 80px 80px; gap:8px; align-items:center; text-align:center;">
              <!-- Header corner -->
              <div style="font-weight:900; color:#94A3B8; font-size:11px;">♀ \\ ♂</div>
              <!-- Male gametes -->
              <div style="background:#1E3A8A; color:#93C5FD; font-weight:900; border-radius:6px; padding:6px; font-size:13px;">1/2 A</div>
              <div style="background:#831843; color:#F472B6; font-weight:900; border-radius:6px; padding:6px; font-size:13px;">1/2 a</div>

              <!-- Female Row 1: A -->
              <div style="background:#1E3A8A; color:#93C5FD; font-weight:900; border-radius:6px; padding:6px; font-size:13px;">1/2 A</div>
              <!-- Cell 1,1: AA -->
              <div onclick="BioBridgeMendelianGeneticsLab.togglePunnettSlot('r1c1')" style="background:${m4.slots.r1c1 ? '#065F46' : '#1E293B'}; border:1.5px dashed ${m4.slots.r1c1 ? '#34D399' : '#64748B'}; border-radius:8px; height:74px; display:flex; flex-direction:column; justify-content:center; align-items:center; cursor:pointer;">
                ${m4.slots.r1c1 ? '<span style="font-size:15px; font-weight:900; color:#FFF;">1/4 AA</span><span style="font-size:11px; color:#A7F3D0;">🟣 Purple</span>' : '<span style="color:#64748B; font-size:11px;">[ Click A×A ]</span>'}
              </div>
              <!-- Cell 1,2: Aa -->
              <div onclick="BioBridgeMendelianGeneticsLab.togglePunnettSlot('r1c2')" style="background:${m4.slots.r1c2 ? '#065F46' : '#1E293B'}; border:1.5px dashed ${m4.slots.r1c2 ? '#34D399' : '#64748B'}; border-radius:8px; height:74px; display:flex; flex-direction:column; justify-content:center; align-items:center; cursor:pointer;">
                ${m4.slots.r1c2 ? '<span style="font-size:15px; font-weight:900; color:#FFF;">1/4 Aa</span><span style="font-size:11px; color:#A7F3D0;">🟣 Purple</span>' : '<span style="color:#64748B; font-size:11px;">[ Click A×a ]</span>'}
              </div>

              <!-- Female Row 2: a -->
              <div style="background:#831843; color:#F472B6; font-weight:900; border-radius:6px; padding:6px; font-size:13px;">1/2 a</div>
              <!-- Cell 2,1: Aa -->
              <div onclick="BioBridgeMendelianGeneticsLab.togglePunnettSlot('r2c1')" style="background:${m4.slots.r2c1 ? '#065F46' : '#1E293B'}; border:1.5px dashed ${m4.slots.r2c1 ? '#34D399' : '#64748B'}; border-radius:8px; height:74px; display:flex; flex-direction:column; justify-content:center; align-items:center; cursor:pointer;">
                ${m4.slots.r2c1 ? '<span style="font-size:15px; font-weight:900; color:#FFF;">1/4 Aa</span><span style="font-size:11px; color:#A7F3D0;">🟣 Purple</span>' : '<span style="color:#64748B; font-size:11px;">[ Click a×A ]</span>'}
              </div>
              <!-- Cell 2,2: aa -->
              <div onclick="BioBridgeMendelianGeneticsLab.togglePunnettSlot('r2c2')" style="background:${m4.slots.r2c2 ? '#7F1D1D' : '#1E293B'}; border:1.5px dashed ${m4.slots.r2c2 ? '#F87171' : '#64748B'}; border-radius:8px; height:74px; display:flex; flex-direction:column; justify-content:center; align-items:center; cursor:pointer;">
                ${m4.slots.r2c2 ? '<span style="font-size:15px; font-weight:900; color:#FFF;">1/4 aa</span><span style="font-size:11px; color:#FECACA;">⚪ White</span>' : '<span style="color:#64748B; font-size:11px;">[ Click a×a ]</span>'}
              </div>
            </div>
          </div>

          <!-- Phenotype & Genotype Summary Panel -->
          <div style="flex:1; min-width:260px; background:#0F172A; padding:16px; border-radius:10px; border:1px solid #334155;">
            <h4 style="margin:0 0 10px 0; font-size:14px; color:#34D399;">
              ${isImmersion ? 'MATHEMATICAL F₂ RATIOS' : 'TỈ LỆ TOÁN HỌC ĐỜI CON F₂'}
            </h4>
            <div style="margin-bottom:12px; padding:10px; background:#1E293B; border-radius:6px;">
              <strong style="color:#FDE047; font-size:12.5px;">${isImmersion ? 'Genotypic Ratio:' : (isBridge ? 'Genotypic Ratio (Tỉ lệ Kiểu gene):' : 'Genotypic Ratio:')}</strong>
              <div style="font-size:13px; color:#F8FAFC; margin-top:4px;">
                1/4 AA : 2/4 Aa : 1/4 aa <span style="color:#A7F3D0; font-weight:700;">(1 : 2 : 1)</span>
              </div>
            </div>
            <div style="margin-bottom:14px; padding:10px; background:#1E293B; border-radius:6px;">
              <strong style="color:#38BDF8; font-size:12.5px;">${isImmersion ? 'Phenotypic Ratio:' : (isBridge ? 'Phenotypic Ratio (Tỉ lệ Kiểu hình):' : 'Phenotypic Ratio:')}</strong>
              <div style="font-size:14px; font-weight:900; color:#F8FAFC; margin-top:4px;">
                ${isImmersion ? '3/4 Purple : 1/4 White' : '3/4 Purple (Hoa tím) : 1/4 White (Hoa trắng)'}
              </div>
              <div style="font-size:12px; color:#A7F3D0; font-weight:800; margin-top:2px;">
                ${isImmersion ? '= 3 Dominant : 1 Recessive' : '= 3 Dominant : 1 Recessive (3 Trội : 1 Lặn)'}
              </div>
            </div>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.autoFillPunnett2x2()" style="width:100%; padding:9px; background:#10B981; color:#FFF; font-weight:800; border:none; border-radius:6px; font-size:12.5px; cursor:pointer;">
              ⚡ ${isImmersion ? 'Auto-Fill & Calculate 3:1' : 'Tự động tính & Xác nhận 3:1'}
            </button>
          </div>
        </div>
      </div>
    `;
  }

  // --- MISSION 5: Test Cross Detective (Proving Allele Segregation) ---
  function renderMission5Sim(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var m5 = LAB_STATE.m5;

    return `
      <div style="background:#022C22; border:1.5px solid #059669; border-radius:12px; padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
          <span style="background:#064E3B; color:#38BDF8; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:12px; border:1px solid #0284C7;">
            ${isImmersion ? 'TEST CROSS DETECTIVE · PROVING ALLELE SEGREGATION' : 'THÁM TỬ LAI PHÂN TÍCH · CHẨN ĐOÁN KIỂU GENE'}
          </span>
          <span style="font-size:12px; color:#A7F3D0; font-weight:700;">
            ${m5.tested ? (isImmersion ? '✓ Diagnostic Completed' : '✓ Đã hoàn thành chẩn đoán') : (isImmersion ? 'Ready for Test Cross' : 'Sẵn sàng tiến hành lai phân tích')}
          </span>
        </div>

        <!-- Pedagogical Bridge Callout -->
        <div style="background:#064E3B; border-left:4px solid #34D399; padding:10px 14px; border-radius:6px; margin-bottom:14px; font-size:12.5px; color:#E2E8F0; line-height:1.5;">
          ${isImmersion
            ? '<strong>Scientific Deduction:</strong> In F2, 3/4 are purple flowers. Are they true-breeding (AA) or heterozygous carriers (Aa)? Mendel designed the <em>Test Cross</em> with homozygous recessive (aa) to verify that alleles segregate cleanly before investigating multiple genes.'
            : '<strong>Mắt xích Sư phạm then chốt:</strong> Ở F2 có 3/4 hoa tím. Làm sao biết cây nào là thuần chủng (AA) và cây nào là dị hợp (Aa)? Mendel đã thực hiện <em>Phép lai phân tích</em> với cây đồng hợp lặn (aa) để kiểm chứng trọn vẹn quy luật phân li trước khi mở rộng sang nhiều cặp tính trạng.'}
        </div>

        <div style="display:flex; gap:16px; flex-wrap:wrap; justify-content:center;">
          <!-- Unknown Parent Card -->
          <div style="background:#0F172A; padding:16px; border-radius:10px; border:1.5px solid #A855F7; flex:1; min-width:260px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#C084FC; text-transform:uppercase;">
              ${isImmersion ? 'Mystery Dominant Plant' : (isBridge ? 'Mystery Dominant Plant (Cây hoa tím bí ẩn)' : 'Mystery Dominant Plant')}
            </div>
            <div style="font-size:32px; margin:10px 0;">🟣</div>
            <div style="font-size:16px; font-weight:900; color:#FFF;">${isImmersion ? 'Phenotype: Purple Flower' : 'Kiểu hình: Hoa tím'}</div>
            <div style="font-size:13px; color:#E9D5FF; margin-top:4px;">${isImmersion ? 'Genotype: A_ (AA or Aa?)' : 'Kiểu gene: A_ (AA hay Aa?)'}</div>
          </div>

          <div style="display:flex; align-items:center; font-size:24px; font-weight:900; color:#FDE047;">×</div>

          <!-- Tester Card: Always homozygous recessive (aa) -->
          <div style="background:#0F172A; padding:16px; border-radius:10px; border:1.5px solid #10B981; flex:1; min-width:260px; text-align:center;">
            <div style="font-size:11px; font-weight:800; color:#34D399; text-transform:uppercase;">
              ${isImmersion ? 'Tester Parent' : (isBridge ? 'Tester Parent (Cá thể đem lai)' : 'Tester Parent')}
            </div>
            <div style="font-size:32px; margin:10px 0;">⚪</div>
            <div style="font-size:16px; font-weight:900; color:#FFF;">${isImmersion ? 'Phenotype: White Flower' : 'Kiểu hình: Hoa trắng'}</div>
            <div style="font-size:13px; color:#A7F3D0; margin-top:4px;">${isImmersion ? 'Genotype: Homozygous aa (100% [a] gametes)' : 'Kiểu gene: Đồng hợp lặn aa (100% giao tử a)'}</div>
          </div>
        </div>

        <!-- Diagnostic Execution & Result -->
        <div style="margin-top:16px; background:#0F172A; padding:16px; border-radius:10px; border:1px solid #334155;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; margin-bottom:12px;">
            <strong style="color:#FDE047; font-size:13px;">
              ${isImmersion ? 'Select Hypothesized Genotype to Test:' : 'Chọn giả thuyết kiểu gene để thử nghiệm:'}
            </strong>
            <div style="display:flex; gap:8px;">
              <button type="button" onclick="BioBridgeMendelianGeneticsLab.setTestCrossGenotype('AA')" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid ${m5.unknownGenotype === 'AA' ? '#10B981' : '#475569'}; background:${m5.unknownGenotype === 'AA' ? '#059669' : '#1E293B'}; color:#FFF; cursor:pointer;">
                ${isImmersion ? 'Case 1: AA (Homozygous)' : 'Trường hợp 1: AA (Đồng hợp)'}
              </button>
              <button type="button" onclick="BioBridgeMendelianGeneticsLab.setTestCrossGenotype('Aa')" style="padding:6px 14px; font-size:12px; font-weight:800; border-radius:6px; border:1px solid ${m5.unknownGenotype === 'Aa' ? '#10B981' : '#475569'}; background:${m5.unknownGenotype === 'Aa' ? '#059669' : '#1E293B'}; color:#FFF; cursor:pointer;">
                ${isImmersion ? 'Case 2: Aa (Heterozygous)' : 'Trường hợp 2: Aa (Dị hợp)'}
              </button>
            </div>
          </div>

          <!-- Outcome Box -->
          <div style="padding:12px; background:#1E293B; border-radius:8px; border-left:4px solid #38BDF8;">
            ${m5.unknownGenotype === 'AA' ? `
              <strong style="color:#38BDF8; font-size:13px;">${isImmersion ? 'If Mystery Plant is AA:' : 'Nếu cây hoa tím là AA:'}</strong>
              <div style="font-size:13px; color:#F8FAFC; margin-top:4px;">
                Parents: AA × aa → Gametes: [A] × [a] → Offspring: <strong>100% Aa (100% Purple Flowers)</strong>
              </div>
              <div style="font-size:12px; color:#A7F3D0; margin-top:2px;">
                ${isImmersion ? '→ Zero white flowers appear in progeny.' : '→ Đời con đồng loạt 100% hoa tím, không xuất hiện hoa trắng.'}
              </div>
            ` : `
              <strong style="color:#38BDF8; font-size:13px;">${isImmersion ? 'If Mystery Plant is Aa:' : 'Nếu cây hoa tím là Aa:'}</strong>
              <div style="font-size:13px; color:#F8FAFC; margin-top:4px;">
                Parents: Aa × aa → Gametes: (1/2 A : 1/2 a) × [a] → Offspring: <strong>50% Purple (Aa) : 50% White (aa)</strong>
              </div>
              <div style="font-size:12px; color:#A7F3D0; margin-top:2px;">
                ${isImmersion ? '→ A 1:1 phenotype ratio proves the parent produced 2 gamete variants, confirming Aa.' : '→ Tỉ lệ 1 tím : 1 trắng chứng minh cây mẹ tạo 2 loại giao tử ngang nhau, xác nhận kiểu gene Aa.'}
              </div>
            `}
          </div>
        </div>
      </div>
    `;
  }

  // --- MISSION 6: Dihybrid Cross: Meiosis & 16-Cell Punnett Matrix (4-Step Engine) ---
  function renderMission6Sim(mode) {
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var m6 = LAB_STATE.m6 || { step: 1, alignment: 1, filterPheno: 'all' };
    var step = m6.step || 1;
    var currentFilter = m6.filterPheno || 'all';

    // 16-cell Punnett table data
    var gametes = ['AB', 'Ab', 'aB', 'ab'];
    var gridCells = [];
    for (var r = 0; r < 4; r++) {
      for (var c = 0; c < 4; c++) {
        var g1 = gametes[r];
        var g2 = gametes[c];
        var aAlleles = (g1[0] + g2[0]).split('').sort().reverse().join('');
        var bAlleles = (g1[1] + g2[1]).split('').sort().reverse().join('');
        var geno = aAlleles + bAlleles;
        var hasA = geno.indexOf('A') !== -1;
        var hasB = geno.indexOf('B') !== -1;
        var phenoClass = hasA && hasB ? 'yellowRound' : (hasA ? 'yellowWrinkled' : (hasB ? 'greenRound' : 'greenWrinkled'));
        var phenoLabel = hasA && hasB ? 'Y-Round' : (hasA ? 'Y-Wrinkled' : (hasB ? 'G-Round' : 'G-Wrinkled'));
        var phenoColor = hasA && hasB ? '#D97706' : (hasA ? '#B45309' : (hasB ? '#059669' : '#047857'));
        gridCells.push({ geno: geno, pheno: phenoClass, label: phenoLabel, color: phenoColor });
      }
    }

    var stepLabels = [
      { num: 1, en: '1. P → F₁ Cross', vi: '1. Lai P → F₁' },
      { num: 2, en: '2. F₁ Meiosis Gametes', vi: '2. Giảm phân tạo giao tử' },
      { num: 3, en: '3. 16-Cell Punnett Grid', vi: '3. Ma trận Punnett 16 ô' },
      { num: 4, en: '4. 9:3:3:1 Phenotype Ratios', vi: '4. Tỉ lệ kiểu hình 9:3:3:1' }
    ];

    var stepperNav = `
      <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap;">
        ${stepLabels.map(function(s) {
          var isCur = s.num === step;
          var isDone = s.num < step || LAB_STATE.missionsCompleted[6];
          var bg = isCur ? '#10B981' : (isDone ? '#065F46' : '#1E293B');
          var border = isCur ? '#34D399' : (isDone ? '#059669' : '#475569');
          return `
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(${s.num})" style="flex:1; min-width:130px; padding:8px 10px; border-radius:6px; border:1px solid ${border}; background:${bg}; color:#FFF; font-weight:${isCur ? '900' : '700'}; font-size:12px; cursor:pointer; transition:all 0.2s;">
              ${isDone ? '✓ ' : ''}${isImmersion ? s.en : (isBridge ? s.vi : s.en)}
            </button>
          `;
        }).join('')}
      </div>
    `;

    var stepContent = '';

    // --- STEP 1: P Cross & F1 Generation ---
    if (step === 1) {
      stepContent = `
        <div style="background:#0F172A; padding:18px; border-radius:10px; border:1.5px solid #0D9488;">
          <h4 style="margin:0 0 12px 0; color:#34D399; font-size:15px; font-weight:800;">
            ${isImmersion ? 'Step 1: Pure-Breeding Parental Cross (P → F₁)' : 'Bước 1: Phép lai bố mẹ thuần chủng 2 cặp tính trạng (P → F₁)'}
          </h4>
          <p style="margin:0 0 16px 0; font-size:13px; color:#CBD5E1; line-height:1.55;">
            ${isImmersion
              ? 'Mendel crossed true-breeding Yellow Round peas (AABB) with true-breeding Green Wrinkled peas (aabb). Each parent produces one uniform gamete type ([AB] and [ab]), resulting in 100% heterozygous Yellow Round F1 hybrids (AaBb).'
              : 'Mendel lai hai dòng đậu thuần chủng khác nhau về 2 cặp tính trạng: Hạt Vàng, Trơn (AABB) × Hạt Xanh, Nhăn (aabb). Mỗi bên bố mẹ chỉ sinh ra 1 loại giao tử thuần nhất ([AB] và [ab]), tạo ra thế hệ lai F1 đồng tính 100% Hạt Vàng, Trơn dị hợp (AaBb).'}
          </p>

          <svg viewBox="0 0 640 180" style="width:100%; height:auto; display:block; margin:0 auto 16px auto; background:#022C22; border-radius:8px; border:1px solid #059669;">
            <!-- Mother P -->
            <g transform="translate(60, 20)">
              <rect x="0" y="0" width="180" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
              <circle cx="35" cy="45" r="20" fill="url(#mgPeaYellow)" stroke="#FFF" stroke-width="1.5" />
              <text x="70" y="36" font-size="12" font-weight="900" fill="#FDE047">${isImmersion ? 'Mother P (♀)' : 'Cây mẹ P (♀)'}</text>
              <text x="70" y="52" font-size="10.5" font-weight="800" fill="#FFF">AABB (Y-Round)</text>
              <text x="70" y="68" font-size="10" font-weight="700" fill="#34D399">Gamete: [AB]</text>
            </g>

            <text x="270" y="68" text-anchor="middle" font-size="24" font-weight="900" fill="#FDE047">×</text>

            <!-- Father P -->
            <g transform="translate(300, 20)">
              <rect x="0" y="0" width="180" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
              <circle cx="35" cy="45" r="20" fill="url(#mgPeaGreen)" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2,2" />
              <text x="70" y="36" font-size="12" font-weight="900" fill="#A7F3D0">${isImmersion ? 'Father P (♂)' : 'Cây bố P (♂)'}</text>
              <text x="70" y="52" font-size="10.5" font-weight="800" fill="#FFF">aabb (G-Wrinkled)</text>
              <text x="70" y="68" font-size="10" font-weight="700" fill="#34D399">Gamete: [ab]</text>
            </g>

            <!-- Arrow Down to F1 -->
            <path d="M 270 95 L 270 120" stroke="#34D399" stroke-width="2.5" marker-end="url(#arrow)" />

            <!-- F1 Outcome -->
            <g transform="translate(140, 122)">
              <rect x="0" y="0" width="260" height="46" rx="6" fill="#065F46" stroke="#34D399" stroke-width="1.2" />
              <circle cx="28" cy="23" r="14" fill="url(#mgPeaYellow)" stroke="#FFF" stroke-width="1.5" />
              <text x="52" y="22" font-size="11.5" font-weight="900" fill="#FFF">F₁ Generation: 100% AaBb</text>
              <text x="52" y="36" font-size="10" font-weight="800" fill="#FEF08A">
                ${isImmersion ? '100% Yellow Round (Complete Dominance)' : '100% Hạt Vàng, Trơn (Trội hoàn toàn)'}
              </text>
            </g>
          </svg>

          <div style="display:flex; justify-content:flex-end;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(2)" style="padding:10px 18px; background:#10B981; color:#FFF; font-weight:800; border:none; border-radius:6px; font-size:13px; cursor:pointer;">
              ${isImmersion ? 'Proceed to Step 2: F₁ Meiosis Gametes ⏩' : 'Tiếp tục sang Bước 2: Giảm phân F₁ ⏩'}
            </button>
          </div>
        </div>
      `;
    }
    // --- STEP 2: F1 Meiosis & 4 Gamete Variants ---
    else if (step === 2) {
      stepContent = `
        <div style="background:#0F172A; padding:18px; border-radius:10px; border:1.5px solid #2563EB;">
          <h4 style="margin:0 0 10px 0; color:#38BDF8; font-size:15px; font-weight:800;">
            ${isImmersion ? 'Step 2: Cellular Basis of Gametogenesis in F₁ (AaBb Meiocyte)' : 'Bước 2: Cơ sở giảm phân phát sinh giao tử ở cơ thể lai F₁ (AaBb)'}
          </h4>
          <p style="margin:0 0 14px 0; font-size:13px; color:#CBD5E1; line-height:1.55;">
            ${isImmersion
              ? 'Because the gene pair A/a and gene pair B/b reside on DIFFERENT non-homologous chromosome pairs, they align independently at the Metaphase I equator with equal 50% probability.'
              : 'Vì cặp gene A/a và cặp gene B/b nằm trên HAI CẶP NST TƯƠNG ĐỒNG KHÁC NHAU, chúng sắp xếp ngẫu nhiên và độc lập trên mặt phẳng xích đạo ở kì giữa I với xác suất ngang nhau 50% - 50%.'}
          </p>

          <div style="display:flex; justify-content:center; gap:10px; margin-bottom:14px;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridAlignment(1)" style="padding:8px 16px; font-size:12px; font-weight:800; border-radius:6px; border:1.5px solid ${m6.alignment === 1 ? '#34D399' : '#475569'}; background:${m6.alignment === 1 ? '#059669' : '#1E293B'}; color:#FFF; cursor:pointer;">
              ${isImmersion ? 'Orientation 1 (50% Alignment)' : 'Cấu hình 1 (Xác suất 50%)'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridAlignment(2)" style="padding:8px 16px; font-size:12px; font-weight:800; border-radius:6px; border:1.5px solid ${m6.alignment === 2 ? '#34D399' : '#475569'}; background:${m6.alignment === 2 ? '#059669' : '#1E293B'}; color:#FFF; cursor:pointer;">
              ${isImmersion ? 'Orientation 2 (50% Alignment)' : 'Cấu hình 2 (Xác suất 50%)'}
            </button>
          </div>

          <!-- Meiosis Visual Diagram -->
          <svg viewBox="0 0 640 160" style="width:100%; height:auto; display:block; margin:0 auto 14px auto; background:#022C22; border-radius:8px; border:1px solid #1D4ED8;">
            <ellipse cx="320" cy="80" rx="280" ry="65" fill="#0F172A" stroke="#38BDF8" stroke-dasharray="3,3" />
            <line x1="80" y1="80" x2="250" y2="80" stroke="#F59E0B" stroke-dasharray="2,2" stroke-width="1.5" />
            <line x1="560" y1="80" x2="390" y2="80" stroke="#F59E0B" stroke-dasharray="2,2" stroke-width="1.5" />

            ${m6.alignment === 1 ? `
              <!-- Orientation 1: A with B; a with b -->
              <rect x="230" y="45" width="16" height="70" rx="4" fill="#3B82F6" /><text x="238" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">A</text>
              <rect x="260" y="55" width="14" height="50" rx="4" fill="#EC4899" /><text x="267" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">B</text>

              <rect x="366" y="45" width="16" height="70" rx="4" fill="#60A5FA" /><text x="374" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">a</text>
              <rect x="396" y="55" width="14" height="50" rx="4" fill="#F472B6" /><text x="403" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">b</text>

              <rect x="180" y="125" width="280" height="26" rx="4" fill="#065F46" />
              <text x="320" y="142" text-anchor="middle" font-size="11" font-weight="900" fill="#A7F3D0">
                Orientation 1 Gametes: 50% [AB] and 50% [ab]
              </text>
            ` : `
              <!-- Orientation 2: A with b; a with B -->
              <rect x="230" y="45" width="16" height="70" rx="4" fill="#3B82F6" /><text x="238" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">A</text>
              <rect x="260" y="55" width="14" height="50" rx="4" fill="#F472B6" /><text x="267" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">b</text>

              <rect x="366" y="45" width="16" height="70" rx="4" fill="#60A5FA" /><text x="374" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">a</text>
              <rect x="396" y="55" width="14" height="50" rx="4" fill="#EC4899" /><text x="403" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">B</text>

              <rect x="180" y="125" width="280" height="26" rx="4" fill="#065F46" />
              <text x="320" y="142" text-anchor="middle" font-size="11" font-weight="900" fill="#FDE047">
                Orientation 2 Gametes: 50% [Ab] and 50% [aB]
              </text>
            `}
          </svg>

          <!-- Overall Population Gametes Ratio Banner -->
          <div style="background:#064E3B; border:1px solid #10B981; border-radius:6px; padding:10px; text-align:center; margin-bottom:14px;">
            <strong style="color:#FEF08A; font-size:13px;">
              ${isImmersion ? 'Total Gamete Ratio of F₁ (AaBb):' : 'Tỉ lệ các loại giao tử của cơ thể dị hợp 2 cặp gene F₁ (AaBb):'}
            </strong>
            <div style="font-size:14px; font-weight:900; color:#FFF; margin-top:4px;">
              1/4 AB : 1/4 Ab : 1/4 aB : 1/4 ab <span style="color:#A7F3D0;">(Equal 1 : 1 : 1 : 1 ratio — 25% each)</span>
            </div>
          </div>

          <div style="display:flex; justify-content:space-between;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(1)" style="padding:9px 16px; background:#1E293B; color:#CBD5E1; border:1px solid #475569; border-radius:6px; font-size:12px; cursor:pointer;">
              ${isImmersion ? '⏪ Back to Step 1' : '⏪ Quay lại Bước 1'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(3)" style="padding:9px 16px; background:#10B981; color:#FFF; font-weight:800; border:none; border-radius:6px; font-size:12.5px; cursor:pointer;">
              ${isImmersion ? 'Proceed to Step 3: 16-Cell Punnett Matrix ⏩' : 'Tiếp tục sang Bước 3: Lập Ma trận Punnett 16 ô ⏩'}
            </button>
          </div>
        </div>
      `;
    }
    // --- STEP 3: F1 x F1 16-Cell Punnett Matrix Assembly ---
    else if (step === 3) {
      stepContent = `
        <div style="background:#0F172A; padding:18px; border-radius:10px; border:1.5px solid #CA8A04;">
          <h4 style="margin:0 0 10px 0; color:#FDE047; font-size:15px; font-weight:800;">
            ${isImmersion ? 'Step 3: 16-Cell Punnett Matrix Assembly (F₁ × F₁)' : 'Bước 3: Lập ma trận Punnett 16 ô khi cho F₁ tự thụ phấn (F₁ × F₁)'}
          </h4>
          <p style="margin:0 0 14px 0; font-size:13px; color:#CBD5E1; line-height:1.55;">
            ${isImmersion
              ? 'Random fertilization between 4 male gamete types (1/4 AB, 1/4 Ab, 1/4 aB, 1/4 ab) and 4 female gamete types generates exactly 4 × 4 = 16 zygotic combinations.'
              : 'Sự kết hợp ngẫu nhiên giữa 4 loại giao tử đực (1/4 AB, 1/4 Ab, 1/4 aB, 1/4 ab) và 4 loại giao tử cái tạo ra chính xác 4 × 4 = 16 tổ hợp hợp tử.'}
          </p>

          <!-- 4x4 Grid Display with Gamete Headers -->
          <div style="background:#022C22; padding:14px; border-radius:8px; border:1px solid #059669; margin-bottom:14px;">
            <div style="display:grid; grid-template-columns: 50px repeat(4, 1fr); gap:6px; text-align:center; align-items:center;">
              <div style="font-weight:900; color:#94A3B8; font-size:11px;">♀ \\ ♂</div>
              <div style="background:#1E3A8A; color:#93C5FD; font-weight:900; padding:6px; border-radius:4px; font-size:12px;">1/4 AB</div>
              <div style="background:#1E3A8A; color:#93C5FD; font-weight:900; padding:6px; border-radius:4px; font-size:12px;">1/4 Ab</div>
              <div style="background:#1E3A8A; color:#93C5FD; font-weight:900; padding:6px; border-radius:4px; font-size:12px;">1/4 aB</div>
              <div style="background:#1E3A8A; color:#93C5FD; font-weight:900; padding:6px; border-radius:4px; font-size:12px;">1/4 ab</div>

              <!-- 4 Rows -->
              ${['1/4 AB', '1/4 Ab', '1/4 aB', '1/4 ab'].map(function(fg, rowIdx) {
                var rowCells = gridCells.slice(rowIdx * 4, rowIdx * 4 + 4);
                return `
                  <div style="background:#831843; color:#F472B6; font-weight:900; padding:6px; border-radius:4px; font-size:12px;">${fg}</div>
                  ${rowCells.map(function(c) {
                    return `
                      <div style="background:${c.color}; color:#FFF; padding:8px 2px; border-radius:6px; border:1px solid rgba(255,255,255,0.25);">
                        <strong style="display:block; font-size:12px;">${c.geno}</strong>
                        <span style="font-size:10px; opacity:0.9;">${c.label}</span>
                      </div>
                    `;
                  }).join('')}
                `;
              }).join('')}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(2)" style="padding:9px 16px; background:#1E293B; color:#CBD5E1; border:1px solid #475569; border-radius:6px; font-size:12px; cursor:pointer;">
              ${isImmersion ? '⏪ Back to Step 2' : '⏪ Quay lại Bước 2'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(4)" style="padding:9px 16px; background:#10B981; color:#FFF; font-weight:800; border:none; border-radius:6px; font-size:12.5px; cursor:pointer;">
              ${isImmersion ? 'Proceed to Step 4: 9:3:3:1 Phenotype Analysis ⏩' : 'Tiếp tục sang Bước 4: Phân tích Tỉ lệ Kiểu hình 9:3:3:1 ⏩'}
            </button>
          </div>
        </div>
      `;
    }
    // --- STEP 4: 9:3:3:1 Phenotype Analysis & Interactive Highlights ---
    else {
      stepContent = `
        <div style="background:#0F172A; padding:18px; border-radius:10px; border:1.5px solid #10B981;">
          <h4 style="margin:0 0 10px 0; color:#34D399; font-size:15px; font-weight:800;">
            ${isImmersion ? 'Step 4: F₂ Phenotype Ratios (9:3:3:1) & Product Rule' : 'Bước 4: Phân tích Tỉ lệ Kiểu hình F₂ (9:3:3:1) & Quy tắc nhân xác suất'}
          </h4>
          <p style="margin:0 0 12px 0; font-size:13px; color:#CBD5E1; line-height:1.55;">
            ${isImmersion
              ? 'Click any phenotype category below to dynamically highlight its corresponding boxes in the 16-cell matrix. Notice the two novel recombinant phenotypes (Yellow Wrinkled and Green Round) that did not exist in P!'
              : 'Bấm vào bất kỳ nhóm kiểu hình nào bên dưới để làm sáng các ô tương ứng trên ma trận 16 ô. Đặc biệt chú ý 2 nhóm biến dị tổ hợp mới (Vàng Nhăn và Xanh Trơn) hoàn toàn không có ở thế hệ bố mẹ P!'}
          </p>

          <!-- Interactive Highlight Filter Pills -->
          <div style="display:flex; gap:6px; flex-wrap:wrap; margin-bottom:12px; justify-content:center;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridFilter('all')" style="padding:6px 12px; font-size:11.5px; font-weight:800; border-radius:6px; border:1.5px solid ${currentFilter === 'all' ? '#FDE047' : '#475569'}; background:${currentFilter === 'all' ? '#78350F' : '#1E293B'}; color:#FFF; cursor:pointer;">
              ${isImmersion ? '🌟 All 16 Boxes' : '🌟 Tất cả 16 ô'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridFilter('yellowRound')" style="padding:6px 12px; font-size:11.5px; font-weight:800; border-radius:6px; border:1.5px solid ${currentFilter === 'yellowRound' ? '#FFF' : '#475569'}; background:#D97706; color:#FFF; cursor:pointer;">
              ${isImmersion ? '🟡 9/16 Yellow Round (A_B_)' : '🟡 9/16 Vàng Trơn (A_B_)'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridFilter('yellowWrinkled')" style="padding:6px 12px; font-size:11.5px; font-weight:800; border-radius:6px; border:1.5px solid ${currentFilter === 'yellowWrinkled' ? '#FFF' : '#475569'}; background:#B45309; color:#FFF; cursor:pointer;">
              ${isImmersion ? '🔶 3/16 Yellow Wrinkled (A_bb)*' : '🔶 3/16 Vàng Nhăn (A_bb)*'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridFilter('greenRound')" style="padding:6px 12px; font-size:11.5px; font-weight:800; border-radius:6px; border:1.5px solid ${currentFilter === 'greenRound' ? '#FFF' : '#475569'}; background:#059669; color:#FFF; cursor:pointer;">
              ${isImmersion ? '🟢 3/16 Green Round (aaB_)*' : '🟢 3/16 Xanh Trơn (aaB_)*'}
            </button>
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridFilter('greenWrinkled')" style="padding:6px 12px; font-size:11.5px; font-weight:800; border-radius:6px; border:1.5px solid ${currentFilter === 'greenWrinkled' ? '#FFF' : '#475569'}; background:#047857; color:#FFF; cursor:pointer;">
              ${isImmersion ? '🟤 1/16 Green Wrinkled (aabb)' : '🟤 1/16 Xanh Nhăn (aabb)'}
            </button>
          </div>

          <!-- 4x4 Grid Display with Dynamic Highlight Opacity -->
          <div style="display:grid; grid-template-columns: repeat(4, 1fr); gap:6px; margin-bottom:14px;">
            ${gridCells.map(function(cell) {
              var matches = currentFilter === 'all' || currentFilter === cell.pheno;
              var opacity = matches ? '1.0' : '0.22';
              var borderStyle = matches && currentFilter !== 'all' ? '2px solid #FDE047' : '1px solid rgba(255,255,255,0.2)';
              var shadow = matches && currentFilter !== 'all' ? 'box-shadow: 0 0 10px rgba(253,224,71,0.6);' : '';
              return `
                <div style="background:${cell.color}; color:#FFF; padding:8px 4px; border-radius:6px; text-align:center; font-size:11.5px; border:${borderStyle}; opacity:${opacity}; ${shadow} transition:all 0.25s;">
                  <strong style="display:block; font-size:12px;">${cell.geno}</strong>
                  <span style="font-size:10px; opacity:0.9;">${cell.label}</span>
                </div>
              `;
            }).join('')}
          </div>

          <!-- Product Rule Formula Box -->
          <div style="background:#064E3B; border:1px solid #FDE047; border-radius:8px; padding:12px; text-align:center; margin-bottom:14px;">
            <strong style="color:#FDE047; font-size:13px; text-transform:uppercase;">
              ${isImmersion ? 'MATHEMATICAL PROOF · THE PRODUCT RULE OF PROBABILITY' : 'CHỨNG MINH TOÁN HỌC · QUY TẮC NHÂN XÁC SUẤT'}
            </strong>
            <div style="font-size:14.5px; font-weight:900; color:#FFF; margin-top:4px;">
              (3/4 Yellow + 1/4 Green) × (3/4 Round + 1/4 Wrinkled) = 9 : 3 : 3 : 1
            </div>
            <div style="font-size:12px; color:#A7F3D0; margin-top:4px;">
              ${isImmersion
                ? '9/16 Yellow Round : 3/16 Yellow Wrinkled : 3/16 Green Round : 1/16 Green Wrinkled'
                : '9/16 Vàng Trơn : 3/16 Vàng Nhăn (Biến dị tổ hợp) : 3/16 Xanh Trơn (Biến dị tổ hợp) : 1/16 Xanh Nhăn'}
            </div>
          </div>

          <div style="display:flex; justify-content:space-between; align-items:center;">
            <button type="button" onclick="BioBridgeMendelianGeneticsLab.setDihybridStep(3)" style="padding:9px 16px; background:#1E293B; color:#CBD5E1; border:1px solid #475569; border-radius:6px; font-size:12px; cursor:pointer;">
              ${isImmersion ? '⏪ Back to Step 3' : '⏪ Quay lại Bước 3'}
            </button>
            <span style="color:#34D399; font-weight:800; font-size:12.5px;">
              ✓ ${isImmersion ? 'Dihybrid Investigation Complete' : 'Đã hoàn thành toàn diện thí nghiệm Lai 2 cặp tính trạng'}
            </span>
          </div>
        </div>
      `;
    }

    return `
      <div style="background:#022C22; border:1.5px solid #059669; border-radius:12px; padding:18px; margin-bottom:16px;">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
          <span style="background:#064E3B; color:#FDE047; font-size:11.5px; font-weight:800; padding:4px 10px; border-radius:12px; border:1px solid #CA8A04;">
            ${isImmersion ? 'MISSION 6 · DIHYBRID CROSS & INDEPENDENT ASSORTMENT' : 'NHIỆM VỤ 6 · PHÉP LAI 2 CẶP TÍNH TRẠNG & PHÂN LI ĐỘC LẬP'}
          </span>
          <span style="font-size:12px; color:#A7F3D0; font-weight:700;">
            ${isImmersion ? '4-Step Interactive Investigation' : 'Quy trình nghiên cứu tương tác 4 bước'}
          </span>
        </div>

        ${stepperNav}
        ${stepContent}
      </div>
    `;
  }

  function renderMissionDiagram(mNum, mode) {
    if (mNum === 1) return renderMission1Sim(mode);
    if (mNum === 2) return renderMission2Sim(mode);
    if (mNum === 3) return renderMission3Sim(mode);
    if (mNum === 4) return renderMission4Sim(mode);
    if (mNum === 5) return renderMission5Sim(mode);
    if (mNum === 6) return renderMission6Sim(mode);
    return '';
  }

  // ==========================================================================
  // LAB CONTROLLER
  // ==========================================================================
  var MendelianGeneticsLab = {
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

    // --- Interactive Action Handlers ---
    triggerEmasculation: function() {
      LAB_STATE.m1.emasculated = true;
      LAB_STATE.missionsCompleted[1] = true;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    triggerBagging: function() {
      LAB_STATE.m1.bagged = true;
      LAB_STATE.missionsCompleted[1] = true;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    resetMission1: function() {
      LAB_STATE.m1.emasculated = false;
      LAB_STATE.m1.bagged = false;
      this.renderWorkspace();
    },

    triggerPollination: function() {
      LAB_STATE.m2.pollinated = true;
      this.renderWorkspace();
    },

    triggerHarvestPod: function() {
      LAB_STATE.m2.podHarvested = true;
      LAB_STATE.m2.germinated = true;
      LAB_STATE.missionsCompleted[2] = true;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    setMeiosisStep: function(s) {
      LAB_STATE.m3.step = s;
      if (s === 5) {
        LAB_STATE.missionsCompleted[3] = true;
        this.syncProgressToAdapter();
      }
      this.renderWorkspace();
    },

    nextMeiosisStep: function() {
      if (LAB_STATE.m3.step < 5) {
        this.setMeiosisStep(LAB_STATE.m3.step + 1);
      }
    },

    prevMeiosisStep: function() {
      if (LAB_STATE.m3.step > 1) {
        this.setMeiosisStep(LAB_STATE.m3.step - 1);
      }
    },

    togglePunnettSlot: function(slotKey) {
      LAB_STATE.m4.slots[slotKey] = !LAB_STATE.m4.slots[slotKey];
      var allFilled = Object.values(LAB_STATE.m4.slots).every(Boolean);
      if (allFilled) {
        LAB_STATE.m4.computed = true;
        LAB_STATE.missionsCompleted[4] = true;
        this.syncProgressToAdapter();
      }
      this.renderWorkspace();
    },

    autoFillPunnett2x2: function() {
      LAB_STATE.m4.slots = { r1c1: true, r1c2: true, r2c1: true, r2c2: true };
      LAB_STATE.m4.computed = true;
      LAB_STATE.missionsCompleted[4] = true;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    setTestCrossGenotype: function(geno) {
      LAB_STATE.m5.unknownGenotype = geno;
      LAB_STATE.m5.tested = true;
      LAB_STATE.missionsCompleted[5] = true;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    setDihybridStep: function(s) {
      if (!LAB_STATE.m6) LAB_STATE.m6 = {};
      LAB_STATE.m6.step = Math.max(1, Math.min(4, s));
      if (s === 4) {
        LAB_STATE.missionsCompleted[6] = true;
        this.syncProgressToAdapter();
      }
      this.renderWorkspace();
    },

    nextDihybridStep: function() {
      var cur = (LAB_STATE.m6 && LAB_STATE.m6.step) || 1;
      if (cur < 4) this.setDihybridStep(cur + 1);
    },

    prevDihybridStep: function() {
      var cur = (LAB_STATE.m6 && LAB_STATE.m6.step) || 1;
      if (cur > 1) this.setDihybridStep(cur - 1);
    },

    setDihybridAlignment: function(alignNum) {
      if (!LAB_STATE.m6) LAB_STATE.m6 = {};
      LAB_STATE.m6.alignment = alignNum;
      this.renderWorkspace();
    },

    setDihybridFilter: function(filterPheno) {
      if (!LAB_STATE.m6) LAB_STATE.m6 = {};
      LAB_STATE.m6.filterPheno = filterPheno;
      this.renderWorkspace();
    },

    syncProgressToAdapter: function() {
      if (typeof window !== 'undefined' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
        var st = window.BioBridgeTopicStateAdapter.load(TOPIC_ID) || {};
        var doneCount = Object.values(LAB_STATE.missionsCompleted).filter(Boolean).length;
        if (doneCount >= 3) {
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
      LAB_STATE.m1 = { selectedP: 'AA_x_aa', emasculated: false, bagged: false };
      LAB_STATE.m2 = { pollinated: false, podHarvested: false, germinated: false };
      LAB_STATE.m3 = { step: 1 };
      LAB_STATE.m4 = { slots: { r1c1: false, r1c2: false, r2c1: false, r2c2: false }, computed: false };
      LAB_STATE.m5 = { unknownGenotype: 'Aa', tested: false };
      LAB_STATE.m6 = { step: 1, alignment: 1, filterPheno: 'all' };
      LAB_STATE.feedback = null;
      LAB_STATE.feedbackType = null;
      this.syncProgressToAdapter();
      this.renderWorkspace();
    },

    renderWorkspace: function() {
      var root = document.getElementById('mendelian-genetics-lab-root');
      if (root) {
        root.outerHTML = this.renderVisualLab();
        return;
      }
      var container = document.querySelector('.visual-lab-main-workspace') ||
                      document.querySelector('.stage-body-content') ||
                      document.getElementById('main-content');
      if (container) {
        container.innerHTML = this.renderVisualLab();
      }
    },

    renderVisualLabWorkspace: function(topicOrMode) {
      return this.renderVisualLab(topicOrMode);
    },

    renderVisualLab: function(topicOrMode) {
      var mode = resolveLearningMode(topicOrMode);
      var isImmersion = mode === 'immersion';
      var isBridge = mode === 'bridge';
      var isScaffold = mode === 'scaffold';

      var mNum = LAB_STATE.currentMission;
      var mission = MISSIONS[mNum - 1];

      var tabsHtml = MISSIONS.map(function(m) {
        var isCur = m.num === mNum;
        var isDone = !!LAB_STATE.missionsCompleted[m.num];
        var bg = isCur ? '#10B981' : (isDone ? '#047857' : '#1E293B');
        var color = '#FFFFFF';
        var border = isCur ? '#34D399' : (isDone ? '#059669' : '#334155');
        var checkIcon = isDone ? '✓ ' : '';
        return `
          <button type="button" class="lab-tab-btn" onclick="BioBridgeMendelianGeneticsLab.selectMission(${m.num})" style="padding:8px 14px; border-radius:6px; border:1px solid ${border}; background:${bg}; color:${color}; font-weight:${isCur ? '800' : '600'}; cursor:pointer; font-size:12.5px; transition:all 0.2s;">
            ${checkIcon}M${m.num}
          </button>
        `;
      }).join('');

      var diagramHtml = renderMissionDiagram(mNum, mode);
      var completedCount = Object.values(LAB_STATE.missionsCompleted).filter(Boolean).length;

      var completionBanner = '';
      if (completedCount === 6) {
        completionBanner = `
          <div style="margin-top:20px; background:#064E3B; border:1.5px solid #10B981; border-radius:10px; padding:20px; text-align:center; color:#FFFFFF;">
            <div style="font-size:28px; margin-bottom:6px;">🎉</div>
            <h4 style="margin:0 0 6px 0; font-size:17px; font-weight:900; color:#A7F3D0;">
              ${isImmersion ? 'ALL 6 MENDELIAN GENETICS MISSIONS COMPLETED!' : 'CHÚC MỪNG! BẠN ĐÃ HOÀN THÀNH 6/6 NHIỆM VỤ LAB DI TRUYỀN MENDEL!'}
            </h4>
            <p style="margin:0 0 16px 0; font-size:13.5px; color:#D1FAE5; line-height:1.5;">
              ${isImmersion ? 'You have mastered true-breeding selection, emasculation, meiotic segregation, 2x2 Punnett computation, dihybrid independent assortment, and test cross deduction.' : 'Bạn đã làm chủ quy trình chọn giống thuần chủng, khử đực nhụy hoa, phân li giao tử trong giảm phân, ma trận Punnett 2x2, phân li độc lập 16 ô và phép lai phân tích.'}
            </p>
            <button type="button" onclick="if (window.BioBridgeRouter && typeof window.BioBridgeRouter.navigate === 'function') { window.BioBridgeRouter.navigate('#/mendelian-genetics/practice'); } else { window.location.hash = '#/mendelian-genetics/practice'; }" style="padding:10px 24px; background:#10B981; color:#FFFFFF; border:none; border-radius:6px; font-weight:800; font-size:14px; cursor:pointer; box-shadow:0 2px 8px rgba(16,185,129,0.4);">
              ${isImmersion ? 'CONTINUE TO PRACTICE & GAMES (STAGE 6) →' : 'TIẾP TỤC ĐẾN BƯỚC LUYỆN TẬP (STAGE 6) →'}
            </button>
          </div>
        `;
      }

      return `
        <div id="mendelian-genetics-lab-root" class="visual-lab-wrapper" style="box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px; margin-bottom:16px;">
            <div>
              <h3 style="margin:0; font-size:18px; color:#FDF2F8;">VISUAL LAB V3: COMPREHENSIVE 3D MENDELIAN SIMULATOR</h3>
              <p style="margin:4px 0 0 0; font-size:13px; color:#CBD5E1;">
                ${isImmersion ? 'Interactive 3D pea breeding, meiotic chromosome segregation & Punnett matrix engines' : (isBridge ? 'Interactive 3D pea breeding, meiotic chromosome segregation & Punnett matrix engines<br><span style="color:#34D399; font-size:12px;">Mô phỏng 3D lai đậu Hà Lan, phân li NST giảm phân và ma trận Punnett</span>' : 'Interactive 3D pea breeding, meiotic chromosome segregation & Punnett matrix engines')}
              </p>
            </div>
            <div style="display:flex; align-items:center; gap:12px;">
              <span style="background:#064E3B; color:#34D399; padding:6px 12px; border-radius:14px; font-size:12.5px; font-weight:700; border:1px solid #10B981;">
                Progress: ${completedCount} / 6 Missions
              </span>
              <button type="button" onclick="BioBridgeMendelianGeneticsLab.resetLab()" style="background:#1E293B; color:#94A3B8; border:1px solid #334155; padding:6px 12px; border-radius:6px; font-size:12px; cursor:pointer;">Reset</button>
            </div>
          </div>

          <!-- Mission Tabs -->
          <div style="display:flex; gap:8px; margin-bottom:16px; flex-wrap:wrap;">
            ${tabsHtml}
          </div>

          <!-- Active Mission Card -->
          <div style="background:#111827; border:1px solid #374151; border-radius:12px; padding:20px; box-sizing:border-box;">
            <div style="margin-bottom:16px; border-bottom:1px solid #1F2937; padding-bottom:14px;">
              <span style="color:#10B981; font-weight:800; font-size:12px; text-transform:uppercase; letter-spacing:0.5px;">Mission ${mission.num} of 6</span>
              <h4 style="margin:4px 0; font-size:16px; color:#F8FAFC;">${mission.titleEn}</h4>
              ${isBridge ? `<p style="margin:2px 0 8px 0; font-size:13px; color:#94A3B8;">${mission.titleVi}</p>` : (isScaffold ? `<p style="margin:2px 0 6px 0; font-size:12px; color:#64748B;">(${mission.titleVi})</p>` : '')}
              <div style="background:#1F2937; padding:10px 14px; border-radius:6px; font-size:13px; color:#E5E7EB; line-height:1.5;">
                <strong>Instruction:</strong> ${mission.descEn}<br/>
                ${isBridge ? `<span style="color:#9CA3AF;"><strong>Hướng dẫn:</strong> ${mission.descVi}</span>` : (isScaffold ? `<span style="color:#64748B; font-size:12px;">(Hướng dẫn: ${mission.descVi})</span>` : '')}
              </div>
            </div>

            <!-- Interactive 3D Mission Simulation Body -->
            ${diagramHtml}

            ${completionBanner}

            <!-- Navigation Buttons -->
            <div style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; padding-top:14px; border-top:1px solid #1F2937;">
              <button type="button" onclick="BioBridgeMendelianGeneticsLab.selectMission(${Math.max(1, mNum - 1)})" ${mNum === 1 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : 'style="cursor:pointer;"'} class="lab-nav-btn" style="background:#1E293B; color:#FFF; padding:8px 16px; border-radius:6px; border:1px solid #334155; font-size:13px;">
                ← ${isImmersion ? 'Previous Mission' : 'Nhiệm vụ trước'}
              </button>
              <button type="button" onclick="BioBridgeMendelianGeneticsLab.selectMission(${Math.min(6, mNum + 1)})" ${mNum === 6 ? 'disabled style="opacity:0.4; cursor:not-allowed;"' : 'style="cursor:pointer;"'} class="lab-nav-btn" style="background:#10B981; color:#FFF; padding:8px 16px; border-radius:6px; border:none; font-weight:700; font-size:13px;">
                ${isImmersion ? 'Next Mission →' : 'Nhiệm vụ tiếp theo →'}
              </button>
            </div>
          </div>
        </div>
      `;
    },

    attachEvents: function() {
      // Handlers are bound inline for instant reactivity & zero-build resilience
    }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeMendelianGeneticsLab = MendelianGeneticsLab;
    window.BIOBRIDGE_TOPIC_MENDELIAN_GENETICS_LAB = MendelianGeneticsLab;
  }
})();
