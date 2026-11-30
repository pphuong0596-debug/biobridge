// ==========================================================================
// BIOBRIDGE — TOPIC 8: CHROMOSOME (NHIỄM SẮC THỂ)
// COMPREHENSIVE 2.5D VISUAL ENGINE
// Includes: Hero Visual, Discover 3D Model, Stage 3 Packaging Hierarchy, Stage 4 Morphology & Function, BioLexicon Term Models
// Science Alignment: SGK Sinh học 12 — Bài 7: Cấu trúc và chức năng của nhiễm sắc thể (pp. 36–39)
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'chromosome';
  var currentPackTab = 'levels'; // 'levels', 'nucleosome', 'scaffold'
  var currentMorphTab = 'centromere'; // 'centromere', 'telomere', 'function'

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

  // Common SVG gradients and definitions
  var SVG_DEFS = `
    <defs>
      <linearGradient id="chrDnaGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#3B82F6"/>
        <stop offset="100%" stop-color="#1D4ED8"/>
      </linearGradient>
      <linearGradient id="chrHistoneGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F59E0B"/>
        <stop offset="100%" stop-color="#D97706"/>
      </linearGradient>
      <linearGradient id="chrChromatidGrad" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stop-color="#8B5CF6"/>
        <stop offset="100%" stop-color="#6D28D9"/>
      </linearGradient>
      <linearGradient id="chrCentromereGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#EC4899"/>
        <stop offset="100%" stop-color="#BE185D"/>
      </linearGradient>
      <linearGradient id="chrTelomereGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#10B981"/>
        <stop offset="100%" stop-color="#059669"/>
      </linearGradient>
      <filter id="chrShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.2"/>
      </filter>
    </defs>
  `;

  // ==========================================================================
  // 1. HERO VISUAL (Catalog & Platform Header)
  // ==========================================================================
  function renderHeroVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    return `
      <svg viewBox="0 0 340 210" width="100%" height="auto" style="display:block; max-width:320px; margin:0 auto;" role="img" aria-label="Chromosome Hero Visual">
        ${SVG_DEFS}
        <rect x="4" y="4" width="332" height="202" rx="14" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.5"/>

        <!-- Top Title Banner -->
        <g transform="translate(20, 20)">
          <rect x="0" y="0" width="300" height="26" rx="6" fill="#EDE9FE" stroke="#C4B5FD" stroke-width="1"/>
          <text x="150" y="17" text-anchor="middle" font-size="9" font-weight="900" fill="#6D28D9" letter-spacing="0.5">
            ${isImmersion ? 'CHROMOSOME PACKAGING & MORPHOLOGY' : 'CẤU TRÚC ĐÓNG GÓI & HÌNH THÁI NST'}
          </text>
        </g>

        <!-- Left: DNA Double Helix uncoiling into Nucleosome -->
        <g transform="translate(25, 60)" filter="url(#chrShadow)">
          <!-- Nucleosome Bead -->
          <circle cx="35" cy="50" r="26" fill="url(#chrHistoneGrad)" stroke="#B45309" stroke-width="1.5"/>
          <text x="35" y="46" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">OCTAMER</text>
          <text x="35" y="58" text-anchor="middle" font-size="7" font-weight="800" fill="#FEF3C7">8 Histones</text>

          <!-- DNA wrapped 1.75 turns around octamer -->
          <path d="M 12 36 C 22 20, 48 20, 58 36 C 65 48, 62 68, 50 74 C 38 78, 18 72, 14 56 C 10 40, 26 28, 45 28" fill="none" stroke="#2563EB" stroke-width="4" stroke-linecap="round"/>
          <text x="35" y="90" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1E40AF">Nucleosome ~10 nm</text>
          <text x="35" y="100" text-anchor="middle" font-size="6.5" font-weight="600" fill="#64748B">146 bp DNA · 1¾ turns</text>
        </g>

        <!-- Center arrow connecting Nucleosome to Metaphase Chromosome -->
        <g transform="translate(110, 100)">
          <path d="M 0 0 L 25 0" stroke="#8B5CF6" stroke-width="2.5" stroke-linecap="round" stroke-dasharray="3,3"/>
          <polygon points="25,-4 32,0 25,4" fill="#8B5CF6"/>
          <text x="14" y="-8" text-anchor="middle" font-size="7" font-weight="800" fill="#7C3AED">Compacts</text>
          <text x="14" y="14" text-anchor="middle" font-size="6.5" font-weight="700" fill="#6D28D9">~10,000x</text>
        </g>

        <!-- Right: Duplicated Metaphase Chromosome (1400 nm) -->
        <g transform="translate(160, 55)" filter="url(#chrShadow)">
          <rect x="0" y="0" width="150" height="135" rx="8" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.2"/>

          <!-- Sister Chromatid 1 -->
          <path d="M 45 20 C 40 20, 36 28, 36 50 C 36 60, 42 66, 46 70 C 42 74, 36 80, 36 100 C 36 122, 40 128, 46 128 C 52 128, 56 122, 56 100 C 56 80, 50 74, 46 70 C 50 66, 56 60, 56 50 C 56 28, 52 20, 45 20 Z" fill="url(#chrChromatidGrad)" opacity="0.9"/>

          <!-- Sister Chromatid 2 -->
          <path d="M 75 20 C 70 20, 66 28, 66 50 C 66 60, 72 66, 76 70 C 72 74, 66 80, 66 100 C 66 122, 70 128, 76 128 C 82 128, 86 122, 86 100 C 86 80, 80 74, 76 70 C 80 66, 86 60, 86 50 C 86 28, 82 20, 75 20 Z" fill="url(#chrChromatidGrad)" opacity="0.9"/>

          <!-- Centromere (Primary Constriction) connecting both -->
          <ellipse cx="61" cy="70" rx="14" ry="7" fill="url(#chrCentromereGrad)" stroke="#9D174D" stroke-width="1"/>
          <text x="61" y="73" text-anchor="middle" font-size="6" font-weight="900" fill="#FFFFFF">CENTROMERE</text>

          <!-- Telomeres (Caps) -->
          <rect x="40" y="18" width="11" height="5" rx="2" fill="url(#chrTelomereGrad)"/>
          <rect x="70" y="18" width="11" height="5" rx="2" fill="url(#chrTelomereGrad)"/>
          <rect x="41" y="125" width="11" height="5" rx="2" fill="url(#chrTelomereGrad)"/>
          <rect x="71" y="125" width="11" height="5" rx="2" fill="url(#chrTelomereGrad)"/>

          <!-- Annotations -->
          <text x="100" y="35" font-size="7" font-weight="800" fill="#059669">Telomere (Cap)</text>
          <text x="100" y="72" font-size="7" font-weight="800" fill="#BE185D">Centromere (70nm)</text>
          <text x="100" y="105" font-size="7" font-weight="800" fill="#6D28D9">Sister Chromatids</text>
          <text x="100" y="115" font-size="6.5" font-weight="600" fill="#4B5563">2 x 700 nm = 1400 nm</text>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // 2. DISCOVER VISUAL (Stage 1 Interactive Model: Nucleosome Architecture)
  // ==========================================================================
  function renderDiscoverVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';

    var headerText = isImmersion
      ? 'NUCLEOSOME: UNIT OF CHROMATIN'
      : (isBridge ? 'NUCLEOSOME: ĐƠN VỊ CƠ BẢN CỦA NHIỄM SẮC THỂ' : 'Nucleosome: Structural Unit of Chromatin');

    var labelOctamer = isImmersion
      ? 'Histone Octamer (8 units)'
      : (isBridge ? 'Octamer (8 phân tử Histone)' : 'Histone Octamer (8 proteins)');

    var labelDna = isImmersion
      ? 'DNA: 146 bp (1.75 turns)'
      : (isBridge ? 'DNA: 146 bp (1¾ vòng quấn)' : 'DNA: 146 bp (1.75 turns)');

    var labelH1 = isImmersion
      ? 'Histone H1 clamp'
      : (isBridge ? 'Khóa Histone H1' : 'Histone H1 clamp');

    var labelLinker = isImmersion
      ? 'Linker DNA (~50 bp)'
      : (isBridge ? 'DNA nối (~50 bp)' : 'Linker DNA (~50 bp)');

    var bottomText = isImmersion
      ? 'DNA (2 nm) ➔ Nucleosome (10 nm) ➔ Chromosome (1400 nm)'
      : (isBridge ? 'Mạch DNA (2 nm) ➔ Nucleosome (10 nm) ➔ NST kì giữa (1400 nm)' : 'DNA (2 nm) ➔ Nucleosome (10 nm) ➔ Metaphase (1400 nm)');

    return `
      <svg viewBox="0 0 340 280" width="100%" height="auto" style="display:block; max-width:340px; margin:0 auto;" role="img" aria-label="Nucleosome Structural Architecture">
        ${SVG_DEFS}

        <!-- Card Container with subtle lavender glow -->
        <rect x="2" y="2" width="336" height="276" rx="14" fill="#FAF5FF" stroke="#DDD6FE" stroke-width="1.5"/>

        <!-- Header Badge -->
        <rect x="14" y="12" width="312" height="26" rx="6" fill="#6D28D9" fill-opacity="0.12" stroke="#8B5CF6" stroke-width="1.2"/>
        <text x="170" y="29.5" fill="#5B21B6" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">${headerText}</text>

        <!-- Top Callout 1: Histone Octamer -->
        <rect x="14" y="46" width="144" height="24" rx="5" fill="#FFFFFF" fill-opacity="0.95" stroke="#F59E0B" stroke-width="1.2" filter="url(#chrShadow)"/>
        <text x="86" y="62.5" fill="#B45309" font-size="11.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${labelOctamer}</text>

        <!-- Top Callout 2: DNA 146 bp 1.75 turns -->
        <rect x="172" y="46" width="154" height="24" rx="5" fill="#FFFFFF" fill-opacity="0.95" stroke="#2563EB" stroke-width="1.2" filter="url(#chrShadow)"/>
        <text x="249" y="62.5" fill="#1D4ED8" font-size="11.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${labelDna}</text>

        <!-- Linker DNA coming in from adjacent bead on Left -->
        <circle cx="18" cy="162" r="12" fill="#F59E0B" opacity="0.4" stroke="#D97706" stroke-width="1"/>
        <text x="18" y="166" fill="#78350F" font-size="9" font-weight="800" text-anchor="middle">bead</text>

        <!-- Back Layer of Histone Octamer (2 subunits partially visible behind) -->
        <circle cx="118" cy="112" r="23" fill="#D97706" opacity="0.7"/>
        <circle cx="162" cy="112" r="23" fill="#D97706" opacity="0.7"/>

        <!-- DNA strand back curve (wrapping around rear) -->
        <path d="M 25 162 C 60 162, 80 190, 140 190 C 205 190, 208 95, 140 92 C 82 86, 78 165, 140 168 C 185 170, 210 135, 290 135" fill="none" stroke="#1D4ED8" stroke-width="7" stroke-linecap="round"/>
        <path d="M 25 162 C 60 162, 80 190, 140 190 C 205 190, 208 95, 140 92 C 82 86, 78 165, 140 168 C 185 170, 210 135, 290 135" fill="none" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/>

        <!-- Front Layer of Histone Octamer (4 prominent 3D subunits: H2A, H2B, H3, H4) -->
        <g filter="url(#chrShadow)">
          <!-- Subunit 1: H2A -->
          <circle cx="118" cy="126" r="23" fill="url(#chrHistoneGrad)" stroke="#B45309" stroke-width="1.2"/>
          <text x="118" y="130" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">H2A</text>

          <!-- Subunit 2: H2B -->
          <circle cx="162" cy="126" r="23" fill="url(#chrHistoneGrad)" stroke="#B45309" stroke-width="1.2"/>
          <text x="162" y="130" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">H2B</text>

          <!-- Subunit 3: H3 -->
          <circle cx="118" cy="165" r="23" fill="url(#chrHistoneGrad)" stroke="#B45309" stroke-width="1.2"/>
          <text x="118" y="169" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">H3</text>

          <!-- Subunit 4: H4 -->
          <circle cx="162" cy="165" r="23" fill="url(#chrHistoneGrad)" stroke="#B45309" stroke-width="1.2"/>
          <text x="162" y="169" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">H4</text>
        </g>

        <!-- Histone H1 Clamp (Locks entry/exit DNA) -->
        <g filter="url(#chrShadow)">
          <rect x="188" y="142" width="34" height="38" rx="8" fill="#BE185D" stroke="#FDA4AF" stroke-width="1.8"/>
          <circle cx="205" cy="154" r="5" fill="#FFE4E6"/>
          <text x="205" y="172" fill="#FFFFFF" font-size="12" font-weight="900" text-anchor="middle" font-family="sans-serif">H1</text>
        </g>

        <!-- Histone H1 Tag -->
        <rect x="228" y="152" width="98" height="22" rx="4" fill="#FFFFFF" stroke="#BE185D" stroke-width="1.2" filter="url(#chrShadow)"/>
        <text x="277" y="167" fill="#9D174D" font-size="11" font-weight="800" text-anchor="middle" font-family="sans-serif">${labelH1}</text>

        <!-- Linker DNA continuing to next bead on Right -->
        <circle cx="312" cy="135" r="12" fill="#F59E0B" opacity="0.4" stroke="#D97706" stroke-width="1"/>
        <text x="312" y="139" fill="#78350F" font-size="9" font-weight="800" text-anchor="middle">bead</text>

        <!-- Linker DNA Label on Left -->
        <rect x="20" y="202" width="115" height="20" rx="4" fill="#FFFFFF" fill-opacity="0.9" stroke="#3B82F6" stroke-width="1"/>
        <text x="77" y="216" fill="#1D4ED8" font-size="10.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${labelLinker}</text>

        <!-- 10 nm Nucleosome Dimension Callout Badge -->
        <rect x="175" y="202" width="145" height="20" rx="4" fill="#FFFFFF" fill-opacity="0.9" stroke="#7C3AED" stroke-width="1"/>
        <text x="247" y="216" fill="#6D28D9" font-size="10.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Nucleosome: 10 nm</text>

        <!-- Bottom Packaging Scale Bar -->
        <rect x="14" y="238" width="312" height="30" rx="7" fill="#6D28D9" fill-opacity="0.08" stroke="#C4B5FD" stroke-width="1"/>
        <text x="170" y="257.5" fill="#5B21B6" font-size="11.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${bottomText}</text>
      </svg>
    `;
  }

  // ==========================================================================
  // 3. STAGE 3: CHROMOSOME PACKAGING HIERARCHY (Mức độ cuộn xoắn siêu hiển vi)
  // ==========================================================================
  function renderStage3Visual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    return `
      <div class="mechanism-stage3-wrap" style="width:100%; box-sizing:border-box;">
        <!-- Header Mode Card -->
        <div style="background:#FAF5FF; border:1.5px solid #DDD6FE; border-radius:10px; padding:16px; margin-bottom:20px;">
          <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:18px; font-weight:800;">
            ${isImmersion ? 'SUPERMOLECULAR CHROMATIN PACKAGING HIERARCHY' : (isBridge ? 'CẤU TRÚC SIÊU HIỂN VI CỦA NHIỄM SẮC THỂ (SUPERMOLECULAR CHROMATIN PACKAGING)' : 'Supermolecular Chromatin Packaging Hierarchy')}
          </h3>
          ${!isImmersion ? `<p style="margin:0; font-size:14px; color:#4B5568; line-height:1.5;">Hàng mét phân tử DNA được thu gọn khoảng 10.000 lần nhờ 5 cấp độ đóng gói tuần tự để vừa vặn trong nhân tế bào hiển vi.</p>` : `<p style="margin:0; font-size:14px; color:#4B5568; line-height:1.5;">Genomic DNA compresses ~10,000-fold through five strict progressive compaction stages to fit neatly inside the nucleus.</p>`}
        </div>

        <!-- 3-Column Comparative Compaction Levels (Flex Grid Anti-Collision) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px; margin-bottom:20px;">

          <!-- Card 1: 2nm DNA -> 10nm Nucleosome (Sợi cơ bản) -->
          <div class="compaction-card" style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#FFFFFF; border:1.5px solid #FCD34D; border-radius:10px; padding:16px; min-height:420px; box-shadow:0 2px 4px rgba(0,0,0,0.05);">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; background:#FEF3C7; color:#B45309; font-weight:900; font-size:13px;">1</span>
              <div>
                <strong style="font-size:15px; color:#92400E; display:block;">${isImmersion ? 'NUCLEOSOME & 10 nm FIBER' : 'NUCLEOSOME & SỢI CƠ BẢN (10 nm)'}</strong>
                <span style="font-size:12px; color:#B45309; font-weight:600;">${isImmersion ? 'Basic structural unit' : 'Đơn vị cấu trúc cơ bản'}</span>
              </div>
            </div>

            <!-- SVG Model inside Card -->
            <svg viewBox="0 0 240 120" style="width:100%; height:110px; max-height:110px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="240" height="120" rx="6" fill="#FFFBEB"/>
              <!-- Octamer Core -->
              <circle cx="85" cy="60" r="32" fill="url(#chrHistoneGrad)" stroke="#B45309" stroke-width="1.5"/>
              <text x="85" y="55" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">8 HISTONES</text>
              <text x="85" y="68" text-anchor="middle" font-size="7.5" font-weight="700" fill="#FEF3C7">H2A·H2B·H3·H4</text>

              <!-- DNA Wrap around Octamer -->
              <path d="M 20 30 C 50 15, 120 15, 125 50 C 130 85, 80 105, 55 90 C 35 75, 45 40, 85 35 C 110 32, 125 45, 145 65 L 220 75" fill="none" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/>
              <text x="175" y="58" font-size="8" font-weight="800" fill="#1D4ED8">Linker DNA</text>
              <text x="175" y="90" font-size="7.5" font-weight="700" fill="#92400E">Histone H1</text>
              <circle cx="160" cy="72" r="7" fill="#F59E0B" stroke="#B45309"/>
            </svg>

            <!-- Detailed Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#374151;">
              <li><strong>${isImmersion ? 'Histone octamer' : 'Khối bát tử histone'}:</strong> ${isImmersion ? 'Consists of 8 histone molecules (2 molecules each of H2A, H2B, H3, and H4).' : 'Gồm 8 phân tử (mỗi loại H2A, H2B, H3, H4 gồm 2 phân tử).'}</li>
              <li><strong>${isImmersion ? 'DNA wrapping' : 'Đoạn DNA quấn'}:</strong> ${isImmersion ? '~146 base pairs of DNA wrap 1¾ turns (1.65–1.75 turns) around the histone core.' : 'Dài <strong>~146 cặp nucleotide</strong> quấn <strong>1¾ vòng</strong> (1,65 – 1,75 vòng) quanh khối histone.'}</li>
              <li><strong>${isImmersion ? 'Linker DNA & H1' : 'Đoạn nối & Histone H1'}:</strong> ${isImmersion ? 'Connects adjacent nucleosomes into a "beads-on-a-string" fiber with a diameter of 10–11 nm.' : 'Nối các nucleosome thành chuỗi hạt ngọc (beads-on-a-string) đường kính <strong>10 – 11 nm</strong>.'}</li>
            </ul>
          </div>

          <!-- Card 2: 30nm Fiber & 300nm Looped Domains (Sợi nhiễm sắc & Sợi siêu xoắn) -->
          <div class="compaction-card" style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#FFFFFF; border:1.5px solid #86EFAC; border-radius:10px; padding:16px; min-height:420px; box-shadow:0 2px 4px rgba(0,0,0,0.05);">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; background:#DCFCE7; color:#15803D; font-weight:900; font-size:13px;">2</span>
              <div>
                <strong style="font-size:15px; color:#166534; display:block;">${isImmersion ? '30 nm & 300 nm FIBERS' : 'SỢI NHIỄM SẮC & SIÊU XOẮN'}</strong>
                <span style="font-size:12px; color:#15803D; font-weight:600;">30 nm → 300 nm</span>
              </div>
            </div>

            <!-- SVG Model inside Card -->
            <svg viewBox="0 0 240 120" style="width:100%; height:110px; max-height:110px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="240" height="120" rx="6" fill="#F0FDF4"/>
              <!-- Central Scaffold Bar -->
              <rect x="110" y="10" width="16" height="100" rx="4" fill="#F59E0B" stroke="#B45309" stroke-width="1.2"/>
              <text x="118" y="65" text-anchor="middle" font-size="6" font-weight="900" fill="#78350F" transform="rotate(-90 118 65)">PROTEIN SCAFFOLD</text>

              <!-- Chromatin Loops attached to Scaffold -->
              <path d="M 110 30 C 40 10, 30 50, 110 45" fill="none" stroke="#16A34A" stroke-width="3"/>
              <path d="M 126 35 C 190 15, 200 55, 126 50" fill="none" stroke="#16A34A" stroke-width="3"/>
              <path d="M 110 65 C 40 45, 30 85, 110 80" fill="none" stroke="#16A34A" stroke-width="3"/>
              <path d="M 126 70 C 190 50, 200 90, 126 85" fill="none" stroke="#16A34A" stroke-width="3"/>

              <text x="45" y="105" text-anchor="middle" font-size="7.5" font-weight="800" fill="#15803D">${isImmersion ? '300 nm Loops' : 'Quai 300 nm'}</text>
              <text x="180" y="105" text-anchor="middle" font-size="7.5" font-weight="800" fill="#15803D">Condensin clamps</text>
            </svg>

            <!-- Detailed Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#374151;">
              <li><strong>${isImmersion ? '30 nm Chromatin Fiber' : 'Sợi nhiễm sắc (30 nm)'}:</strong> ${isImmersion ? 'Nucleosome string coils into a secondary dense solenoid fiber with a 30 nm diameter.' : 'Chuỗi nucleosome cuộn xoắn thứ cấp đặc khít (solenoid) tạo sợi đường kính 30 nm.'}</li>
              <li><strong>${isImmersion ? '300 nm Looped Domains' : 'Sợi siêu xoắn / Vùng xếp cuộn (300 nm)'}:</strong> ${isImmersion ? '30 nm fiber forms radial loops anchored to a non-histone protein scaffold.' : 'Sợi 30 nm uốn thành các quai (loops) gắn vào <strong>khung protein phi histone (scaffold)</strong>.'}</li>
              <li><strong>${isImmersion ? 'Condensin complexes' : 'Vai trò của Condensin'}:</strong> ${isImmersion ? 'Clamps and anchors chromatin loop bases to structurally stabilize the chromosome.' : 'Kẹp giữ và neo chặt các quai nhiễm sắc giúp định hình thể NST.'}</li>
            </ul>
          </div>

          <!-- Card 3: 700nm Chromatid -> 1400nm Metaphase Chromosome -->
          <div class="compaction-card" style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#FFFFFF; border:1.5px solid #C4B5FD; border-radius:10px; padding:16px; min-height:420px; box-shadow:0 2px 4px rgba(0,0,0,0.05);">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:26px; height:26px; border-radius:50%; background:#EDE9FE; color:#6D28D9; font-weight:900; font-size:13px;">3</span>
              <div>
                <strong style="font-size:15px; color:#6D28D9; display:block;">${isImmersion ? 'CHROMATID & METAPHASE' : 'CHROMATID & NST KÌ GIỮA'}</strong>
                <span style="font-size:12px; color:#7C3AED; font-weight:600;">700 nm → 1400 nm</span>
              </div>
            </div>

            <!-- SVG Model inside Card -->
            <svg viewBox="0 0 240 120" style="width:100%; height:110px; max-height:110px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="240" height="120" rx="6" fill="#FAF5FF"/>
              <!-- Chromosome Duplicated X-Shape -->
              <g transform="translate(60, 10)">
                <!-- Left Chromatid (700nm) -->
                <path d="M 25 5 C 20 5, 15 15, 15 35 C 15 45, 22 50, 25 55 C 22 60, 15 65, 15 85 C 15 95, 20 100, 25 100 C 30 100, 35 95, 35 85 C 35 65, 28 60, 25 55 C 28 50, 35 45, 35 35 C 35 15, 30 5, 25 5 Z" fill="url(#chrChromatidGrad)"/>
                <!-- Right Chromatid (700nm) -->
                <path d="M 55 5 C 50 5, 45 15, 45 35 C 45 45, 52 50, 55 55 C 52 60, 45 65, 45 85 C 45 95, 50 100, 55 100 C 60 100, 65 95, 65 85 C 65 65, 58 60, 55 55 C 58 50, 65 45, 65 35 C 65 15, 60 5, 55 5 Z" fill="url(#chrChromatidGrad)"/>
                <!-- Centromere -->
                <circle cx="40" cy="55" r="7" fill="url(#chrCentromereGrad)" stroke="#9D174D"/>
              </g>

              <!-- Dimension Annotations -->
              <text x="145" y="35" font-size="7.5" font-weight="800" fill="#6D28D9">Chromatid: 700 nm</text>
              <text x="145" y="55" font-size="7.5" font-weight="900" fill="#BE185D">${isImmersion ? 'Centromere' : 'Tâm động (Centromere)'}</text>
              <text x="145" y="75" font-size="8" font-weight="900" fill="#4C1D95">${isImmersion ? 'Duplicated: 1400 nm' : 'NST kép: 1400 nm'}</text>
              <text x="145" y="90" font-size="7" font-weight="600" fill="#64748B">${isImmersion ? 'Maximum Compaction' : 'Co xoắn cực đại'}</text>
            </svg>

            <!-- Detailed Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#374151;">
              <li><strong>${isImmersion ? 'Chromatid (700 nm)' : 'Chromatid (Sợi cromatit 700 nm)'}:</strong> ${isImmersion ? 'The 300 nm fiber coils further into an individual 700 nm chromatid arm.' : 'Sợi 300 nm cuộn xoắn tiếp tục tạo thành một chromatid đơn độc lập.'}</li>
              <li><strong>${isImmersion ? 'Metaphase chromosome (1400 nm)' : 'Nhiễm sắc thể kép kì giữa (1400 nm)'}:</strong> ${isImmersion ? 'Consists of 2 sister chromatids joined at the centromere at peak condensation.' : 'Gồm 2 chromatid chị em dính nhau tại tâm động, co xoắn tối đa.'}</li>
              <li><strong>${isImmersion ? 'Functional role' : 'Ý nghĩa sinh học'}:</strong> ${isImmersion ? 'Peak compaction ensures equal, orderly chromosome segregation without tangling or breakage during cell division.' : 'Co xoắn cực đại giúp NST phân li đồng đều, tránh bị đứt gãy hoặc rối vào nhau khi di chuyển.'}</li>
            </ul>
          </div>
        </div>

        <!-- Takeaway Callout Box (Anti-Collision Guardrail) -->
        <div style="clear:both; margin-top:24px; box-sizing:border-box; background:#ECFDF5; border:1.5px solid #6EE7B7; border-radius:8px; padding:16px;">
          <h4 style="margin:0 0 6px 0; color:#065F46; font-size:14px; font-weight:800;">
            ${isImmersion ? '💡 IMMUTABLE CHROMOSOME PACKAGING HIERARCHY (PACKAGING CONSTANTS):' : '💡 QUY TẮC BẤT BIẾN VỀ CẤP ĐỘ ĐÓNG GÓI NHIỄM SẮC THỂ (PACKAGING CONSTANTS):'}
          </h4>
          <p style="margin:0; font-size:13.5px; color:#047857; line-height:1.5;">
            ${isImmersion
              ? 'Standard mandatory diameter hierarchy: <strong>DNA Double Helix (2 nm) → Basic Fiber / Nucleosome (10 nm) → Chromatin Fiber (30 nm) → Looped Domains / Supercoil (300 nm) → Chromatid (700 nm) → Metaphase Chromosome (1400 nm)</strong>.'
              : 'Thứ tự đường kính chuẩn bắt buộc: <strong>DNA kép (2 nm) → Sợi cơ bản / Nucleosome (10 nm) → Sợi nhiễm sắc (30 nm) → Sợi siêu xoắn / Vùng xếp cuộn (300 nm) → Chromatid (700 nm) → Nhiễm sắc thể kép kì giữa (1400 nm)</strong>.'}
          </p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 4. STAGE 4: MORPHOLOGY, LOCUS & FUNCTION (Hình thái, Locus & Chức năng)
  // ==========================================================================
  function renderStage4Visual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    return `
      <div class="mechanism-stage4-wrap" style="width:100%; box-sizing:border-box;">
        <!-- Header Mode Card -->
        <div style="background:#FAF5FF; border:1.5px solid #DDD6FE; border-radius:10px; padding:16px; margin-bottom:20px;">
          <h3 style="margin:0 0 8px 0; color:#6D28D9; font-size:18px; font-weight:800;">
            ${isImmersion ? 'CHROMOSOME MORPHOLOGY, LOCI & BIOLOGICAL FUNCTIONS' : (isBridge ? 'HÌNH THÁI, VỊ TRÍ GENE (LOCUS) & CHỨC NĂNG CỦA NHIỄM SẮC THỂ' : 'Chromosome Morphology, Loci & Functions')}
          </h3>
          ${!isImmersion ? `<p style="margin:0; font-size:14px; color:#4B5568; line-height:1.5;">Khám phá các cấu trúc mốc then chốt: Tâm động (Centromere), Đầu mút (Telomere), Eo thứ cấp và cách các gene phân bố tuyến tính tại các locus trên cặp tương đồng.</p>` : `<p style="margin:0; font-size:14px; color:#4B5568; line-height:1.5;">Examine vital landmarks: Centromeres, Telomeres, Secondary constrictions, and linear gene distribution across homologous pairs.</p>`}
        </div>

        <!-- 2 Large Detailed Column Panels -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(320px, 1fr)); gap:20px; margin-bottom:20px;">

          <!-- Left Panel: Structural Landmarks (Centromere, Kinetochore, Telomere) -->
          <div style="display:flex; flex-direction:column; background:#FFFFFF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px; box-shadow:0 2px 4px rgba(0,0,0,0.05); min-height:460px;">
            <h4 style="margin:0 0 12px 0; font-size:16px; font-weight:800; color:#6D28D9;">
              ${isImmersion ? 'STRUCTURAL LANDMARKS OF A CHROMOSOME' : 'CÁC VÙNG CẤU TRÚC ĐẶC TRƯNG TRÊN NST'}
            </h4>

            <!-- SVG Landmark Illustration -->
            <svg viewBox="0 0 320 180" style="width:100%; height:150px; max-height:150px; display:block; margin-bottom:14px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="180" rx="8" fill="#FDF4FF"/>

              <!-- Chromosome Diagram with labeled landmarks -->
              <g transform="translate(60, 20)">
                <!-- Sister Chromatid 1 -->
                <path d="M 30 10 C 26 10, 22 20, 22 45 C 22 55, 27 62, 30 65 C 27 68, 22 75, 22 115 C 22 135, 26 145, 30 145 C 34 145, 38 135, 38 115 C 38 75, 33 68, 30 65 C 33 62, 38 55, 38 45 C 38 20, 34 10, 30 10 Z" fill="url(#chrChromatidGrad)"/>
                <!-- Sister Chromatid 2 -->
                <path d="M 60 10 C 56 10, 52 20, 52 45 C 52 55, 57 62, 60 65 C 57 68, 52 75, 52 115 C 52 135, 56 145, 60 145 C 64 145, 68 135, 68 115 C 68 75, 63 68, 60 65 C 63 62, 68 55, 68 45 C 68 20, 64 10, 60 10 Z" fill="url(#chrChromatidGrad)"/>

                <!-- Top Telomeres -->
                <rect x="25" y="8" width="10" height="6" rx="2" fill="url(#chrTelomereGrad)"/>
                <rect x="55" y="8" width="10" height="6" rx="2" fill="url(#chrTelomereGrad)"/>

                <!-- Bottom Telomeres -->
                <rect x="25" y="141" width="10" height="6" rx="2" fill="url(#chrTelomereGrad)"/>
                <rect x="55" y="141" width="10" height="6" rx="2" fill="url(#chrTelomereGrad)"/>

                <!-- Centromere (Primary Constriction) -->
                <ellipse cx="45" cy="65" rx="14" ry="7" fill="url(#chrCentromereGrad)" stroke="#9D174D" stroke-width="1.2"/>

                <!-- Kinetochore protein plates on both sides -->
                <rect x="17" y="60" width="5" height="10" rx="1" fill="#F59E0B" stroke="#B45309" stroke-width="0.8"/>
                <rect x="68" y="60" width="5" height="10" rx="1" fill="#F59E0B" stroke="#B45309" stroke-width="0.8"/>

                <!-- Spindle Fibers connecting to kinetochore -->
                <line x1="0" y1="65" x2="17" y2="65" stroke="#EC4899" stroke-width="2" stroke-dasharray="3,2"/>
                <line x1="73" y1="65" x2="90" y2="65" stroke="#EC4899" stroke-width="2" stroke-dasharray="3,2"/>
              </g>

              <!-- Annotations with callout lines -->
              <g transform="translate(160, 20)">
                <text x="0" y="15" font-size="8.5" font-weight="900" fill="#047857">${isImmersion ? '1. TELOMERE (Cap):' : '1. TELOMERE (Đầu mút):'}</text>
                <text x="10" y="27" font-size="7.5" fill="#374151">${isImmersion ? 'Protects chromosome ends from fusing' : 'Bảo vệ NST, tránh dính các đầu mút'}</text>
                <text x="10" y="37" font-size="7.5" fill="#374151">${isImmersion ? 'and stabilizes genomic integrity.' : 'và duy trì sự ổn định của hệ gene.'}</text>

                <text x="0" y="62" font-size="8.5" font-weight="900" fill="#BE185D">${isImmersion ? '2. CENTROMERE:' : '2. TÂM ĐỘNG (Centromere):'}</text>
                <text x="10" y="74" font-size="7.5" fill="#374151">${isImmersion ? 'Primary constriction dividing arm into' : 'Vùng eo thắt sơ cấp chia NST thành'}</text>
                <text x="10" y="84" font-size="7.5" fill="#374151">${isImmersion ? 'short arm (p) and long arm (q).' : 'cánh ngắn (p) và cánh dài (q).'}</text>

                <text x="0" y="105" font-size="8.5" font-weight="900" fill="#B45309">${isImmersion ? '3. KINETOCHORE:' : '3. THỂ ĐỘNG (Kinetochore):'}</text>
                <text x="10" y="117" font-size="7.5" fill="#374151">${isImmersion ? 'Protein disc where spindle fibers attach' : 'Đĩa protein nơi thoi vô sắc đính vào'}</text>
                <text x="10" y="127" font-size="7.5" fill="#374151">${isImmersion ? 'to segregate sister chromatids in Anaphase.' : 'để kéo 2 chromatid phân li ở kì sau.'}</text>

                <text x="0" y="148" font-size="8.5" font-weight="900" fill="#6D28D9">${isImmersion ? '4. SECONDARY CONSTRICTION:' : '4. EO THỨ CẤP (Secondary):'}</text>
                <text x="10" y="158" font-size="7.5" fill="#374151">${isImmersion ? 'Nucleolar Organizer Region (NOR).' : 'Vùng tổ chức hạch nhân (NOR).'}</text>
              </g>
            </svg>

            <!-- Text Explanation -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#374151;">
              <li><strong>${isImmersion ? 'Centromere' : 'Tâm động (Centromere)'}:</strong> ${isImmersion ? 'Contains specialized repetitive DNA sequences, serves as the attachment point between sister chromatids, and organizes the kinetochore.' : 'Chứa trình tự DNA lặp đặc thù, là điểm liên kết 2 chromatid chị em và là nơi hình thành thể động (kinetochore).'}</li>
              <li><strong>${isImmersion ? 'Telomere' : 'Đầu mút (Telomere)'}:</strong> ${isImmersion ? 'Repetitive non-coding sequences (e.g., 5′-TTAGGG-3′ in humans) preventing degradation by exonucleases and abnormal end-to-end fusions.' : 'Là các trình tự lặp lại (ví dụ ở người là 5′-TTAGGG-3′) bảo vệ NST không bị các enzyme phân hủy cắt ngắn và ngăn cản hiện tượng kết dính bất thường.'}</li>
            </ul>
          </div>

          <!-- Right Panel: Linear Loci & 3 Core Biological Functions -->
          <div style="display:flex; flex-direction:column; background:#FFFFFF; border:1.5px solid #E9D5FF; border-radius:10px; padding:18px; box-shadow:0 2px 4px rgba(0,0,0,0.05); min-height:460px;">
            <h4 style="margin:0 0 12px 0; font-size:16px; font-weight:800; color:#6D28D9;">
              ${isImmersion ? 'GENE LOCI & 3 CORE BIOLOGICAL FUNCTIONS' : 'LOCUS GENE & 3 CHỨC NĂNG SINH HỌC CỐT LÕI'}
            </h4>

            <!-- SVG Locus on Homologs Model -->
            <svg viewBox="0 0 320 180" style="width:100%; height:150px; max-height:150px; display:block; margin-bottom:14px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="180" rx="8" fill="#F0FDF4"/>

              <!-- Homologous Pair with matching loci -->
              <g transform="translate(40, 20)">
                <!-- Chromosome 1 (Paternal - Blue) -->
                <rect x="15" y="0" width="18" height="130" rx="9" fill="#93C5FD" stroke="#2563EB" stroke-width="1.2"/>
                <ellipse cx="24" cy="50" rx="9" ry="5" fill="#1D4ED8"/>

                <!-- Chromosome 2 (Maternal - Pink) -->
                <rect x="55" y="0" width="18" height="130" rx="9" fill="#FBCFE8" stroke="#DB2777" stroke-width="1.2"/>
                <ellipse cx="64" cy="50" rx="9" ry="5" fill="#BE185D"/>

                <!-- Locus A / a -->
                <rect x="15" y="20" width="18" height="12" fill="#2563EB"/>
                <text x="24" y="29" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">A</text>
                <rect x="55" y="20" width="18" height="12" fill="#DB2777"/>
                <text x="64" y="29" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">a</text>
                <line x1="33" y1="26" x2="55" y2="26" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>

                <!-- Locus B / B -->
                <rect x="15" y="80" width="18" height="12" fill="#2563EB"/>
                <text x="24" y="89" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">B</text>
                <rect x="55" y="80" width="18" height="12" fill="#DB2777"/>
                <text x="64" y="89" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">B</text>
                <line x1="33" y1="86" x2="55" y2="86" stroke="#475569" stroke-width="1" stroke-dasharray="2,2"/>
              </g>

              <!-- Annotations on Functions -->
              <g transform="translate(140, 20)">
                <text x="0" y="15" font-size="9" font-weight="900" fill="#166534">${isImmersion ? 'LOCUS & HOMOLOGOUS PAIRS:' : 'LOCUS & CẶP TƯƠNG ĐỒNG:'}</text>
                <text x="8" y="28" font-size="7.5" fill="#374151">${isImmersion ? 'Each gene occupies a specific physical' : 'Mỗi gene chiếm một vị trí xác định'}</text>
                <text x="8" y="38" font-size="7.5" fill="#374151">${isImmersion ? 'location (locus) arranged linearly.' : '(locus) sắp xếp tuyến tính trên NST.'}</text>

                <text x="0" y="62" font-size="8.5" font-weight="900" fill="#1E40AF">${isImmersion ? '3 CORE BIOLOGICAL FUNCTIONS:' : '3 CHỨC NĂNG CỐT LÕI (SGK):'}</text>
                <text x="8" y="76" font-size="8" font-weight="800" fill="#047857">${isImmersion ? '1. Storage of Genetic Information:' : '1. Lưu giữ thông tin di truyền:'}</text>
                <text x="14" y="86" font-size="7.5" fill="#475569">${isImmersion ? 'Each chromosome carries hundreds to thousands of genes.' : 'Mỗi NST mang hàng trăm đến hàng nghìn gene.'}</text>

                <text x="8" y="103" font-size="8" font-weight="800" fill="#047857">${isImmersion ? '2. Preservation of Genetic Information:' : '2. Bảo quản thông tin di truyền:'}</text>
                <text x="14" y="113" font-size="7.5" fill="#475569">${isImmersion ? 'Protected by histones and precise repair systems.' : 'Nhờ liên kết với histone và cơ chế sửa sai.'}</text>

                <text x="8" y="130" font-size="8" font-weight="800" fill="#047857">${isImmersion ? '3. Transmission of Genetic Information:' : '3. Truyền đạt thông tin di truyền:'}</text>
                <text x="14" y="140" font-size="7.5" fill="#475569">${isImmersion ? 'Through replication, coiling, and equal segregation.' : 'Qua nhân đôi, co xoắn và phân li đồng đều.'}</text>
              </g>
            </svg>

            <!-- Text Explanation -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#374151;">
              <li><strong>${isImmersion ? 'Linear gene arrangement' : 'Phân bố gene tuyến tính'}:</strong> ${isImmersion ? 'Genes are arranged linearly along the DNA; alleles of the same gene occupy identical loci on homologous chromosomes.' : 'Các gene nằm dọc theo chiều dài phân tử DNA; các allele của cùng một gene luôn nằm tại cùng một locus trên cặp tương đồng.'}</li>
              <li><strong>${isImmersion ? 'Expression regulation' : 'Điều hòa biểu hiện'}:</strong> ${isImmersion ? 'Decondensation during interphase allows transcription machinery access; condensation temporarily represses transcription for mitosis.' : 'Trạng thái dãn xoắn ở kì trung gian giúp enzyme phiên mã tiếp cận gene; đóng xoắn ức chế tạm thời phiên mã để phân bào.'}</li>
            </ul>
          </div>
        </div>

        <!-- Takeaway Callout Box -->
        <div style="clear:both; margin-top:24px; box-sizing:border-box; background:#EFF6FF; border:1.5px solid #93C5FD; border-radius:8px; padding:16px;">
          <h4 style="margin:0 0 6px 0; color:#1E40AF; font-size:14px; font-weight:800;">
            ${isImmersion ? '🧬 CORE BIOLOGY 12 TAKEAWAY:' : '🧬 GHI NHỚ TRỌNG TÂM SINH HỌC 12:'}
          </h4>
          <p style="margin:0; font-size:13.5px; color:#1E3A8A; line-height:1.5;">
            ${isImmersion
              ? 'Chromosomes serve both as <strong>protective frameworks for genomic DNA</strong> and as <strong>precision delivery vehicles for genetic material</strong>, ensuring exact, equal partitioning into daughter cells during mitosis and meiosis.'
              : 'Nhiễm sắc thể vừa là <strong>bộ khung bảo vệ phân tử DNA</strong> vừa là <strong>cỗ máy vận chuyển chính xác vật chất di truyền</strong> phân chia đồng đều về hai tế bào con trong nguyên phân và giảm phân.'}
          </p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 5. BIOLEXICON TERM VISUALS (13 High-Fidelity 2.5D Models, 460x180 ViewBox)
  // Anti-Collision & Zero-Overlap Standard: font-size >= 11px, spacious cards
  // ==========================================================================
  function renderTermVisual(termKey) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var showVi = mode === 'bridge' || mode === 'scaffold';
    var key = (termKey || '').trim();
    var lower = key.toLowerCase();

    function wrapSvg(inner, caption, label) {
      return `
        <svg class="term-schematic-svg" viewBox="0 0 460 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || caption}">
          <defs>
            <linearGradient id="tvChrCardBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FAF5FF"/>
              <stop offset="60%" stop-color="#F3E8FF"/>
              <stop offset="100%" stop-color="#E9D5FF"/>
            </linearGradient>
            <linearGradient id="tvChrDnaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="tvChrHistoneGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
            <linearGradient id="tvChrChromatidGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#8B5CF6"/>
              <stop offset="100%" stop-color="#6D28D9"/>
            </linearGradient>
            <linearGradient id="tvChrCentromereGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EC4899"/>
              <stop offset="100%" stop-color="#BE185D"/>
            </linearGradient>
            <filter id="tvChrDropSh" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
          </defs>
          <rect x="2" y="2" width="456" height="176" rx="14" fill="url(#tvChrCardBg)" stroke="#DDD6FE" stroke-width="1.2"/>
          ${inner}
        </svg>
        <div class="term-schematic-caption">${caption}</div>
      `;
    }

    switch (lower) {
      case 'chromosome':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <!-- Left: Duplicated Chromosome -->
            <g transform="translate(45, 15)">
              <!-- Chromatid 1 -->
              <path d="M 16 0 C 12 0, 7 8, 7 24 C 7 32, 13 37, 16 40 C 13 43, 7 48, 7 66 C 7 82, 12 90, 16 90 C 20 90, 25 82, 25 66 C 25 48, 19 43, 16 40 C 19 37, 25 32, 25 24 C 25 8, 20 0, 16 0 Z" fill="url(#tvChrChromatidGrad)"/>
              <!-- Chromatid 2 -->
              <path d="M 44 0 C 40 0, 35 8, 35 24 C 35 32, 41 37, 44 40 C 41 43, 35 48, 35 66 C 35 82, 40 90, 44 90 C 48 90, 53 82, 53 66 C 53 48, 47 43, 44 40 C 47 37, 53 32, 53 24 C 53 8, 48 0, 44 0 Z" fill="url(#tvChrChromatidGrad)"/>
              <!-- Centromere -->
              <circle cx="30" cy="40" r="8" fill="url(#tvChrCentromereGrad)"/>
              <!-- Telomere Caps -->
              <rect x="7" y="0" width="18" height="3" rx="1.5" fill="#10B981"/>
              <rect x="35" y="0" width="18" height="3" rx="1.5" fill="#10B981"/>
              <rect x="7" y="87" width="18" height="3" rx="1.5" fill="#10B981"/>
              <rect x="35" y="87" width="18" height="3" rx="1.5" fill="#10B981"/>
            </g>
            <!-- Right Info Panel -->
            <g transform="translate(145, 20)">
              <rect x="0" y="0" width="245" height="28" rx="6" fill="#F5F3FF" stroke="#8B5CF6" stroke-width="1.2"/>
              <text x="122" y="18" text-anchor="middle" font-size="12.5" font-weight="900" fill="#6D28D9">Duplicated Chromosome (1400 nm)</text>
              <rect x="0" y="36" width="118" height="26" rx="5" fill="#FAF5FF" stroke="#C4B5FD" stroke-width="1"/>
              <text x="59" y="53" text-anchor="middle" font-size="11.5" font-weight="800" fill="#5B21B6">2 Sister Chromatids</text>
              <rect x="126" y="36" width="118" height="26" rx="5" fill="#FDF2F8" stroke="#F472B6" stroke-width="1"/>
              <text x="185" y="53" text-anchor="middle" font-size="11.5" font-weight="800" fill="#BE185D">${showVi ? 'Tâm động (Centromere)' : 'Centromere'}</text>
              <rect x="0" y="70" width="244" height="26" rx="5" fill="#ECFDF5" stroke="#34D399" stroke-width="1"/>
              <text x="122" y="87" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">${showVi ? 'Đầu mút bảo vệ (Telomeres)' : 'Protective Telomeres'}</text>
            </g>
          </g>
        `, showVi ? 'Nhiễm sắc thể kép kì giữa gồm 2 chromatid chị em dính nhau tại tâm động, co xoắn 1400 nm.' : 'Metaphase duplicated chromosome composed of two sister chromatids joined at the centromere (1400 nm).', 'Chromosome');

      case 'chromatin':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.5"/>
            <!-- Left: Nucleus with loose chromatin -->
            <g transform="translate(20, 15)">
              <ellipse cx="60" cy="55" rx="55" ry="48" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2" stroke-dasharray="6 3"/>
              <!-- Chromatin wavy loops -->
              <path d="M 25 50 Q 45 25 70 55 T 100 40 T 80 80" fill="none" stroke="#2563EB" stroke-width="2.5" stroke-linecap="round"/>
              <circle cx="45" cy="38" r="5" fill="#F59E0B"/>
              <circle cx="75" cy="48" r="5" fill="#F59E0B"/>
              <circle cx="65" cy="70" r="5" fill="#F59E0B"/>
              <text x="60" y="94" text-anchor="middle" font-size="11" font-weight="800" fill="#1D4ED8">${showVi ? 'Nhân tế bào (Nucleus)' : 'Cell Nucleus'}</text>
            </g>
            <!-- Right: State Explanation -->
            <g transform="translate(160, 20)">
              <rect x="0" y="0" width="230" height="28" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.2"/>
              <text x="115" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#1E40AF">${showVi ? 'CHROMATIN (CHẤT NHIỄM SẮC)' : 'CHROMATIN FIBER'}</text>
              <rect x="0" y="36" width="230" height="30" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
              <text x="115" y="55" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Trạng thái dãn xoắn ở kì trung gian' : 'Decondensed state during interphase'}</text>
              <rect x="0" y="74" width="230" height="30" rx="5" fill="#ECFDF5" stroke="#34D399" stroke-width="1"/>
              <text x="115" y="93" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">${showVi ? 'Cho phép phiên mã &amp; nhân đôi DNA' : 'Enables transcription &amp; DNA replication'}</text>
            </g>
          </g>
        `, showVi ? 'Chất nhiễm sắc là dạng dãn xoắn của DNA và histone trong nhân ở kì trung gian, giúp gene hoạt động.' : 'Chromatin is the decondensed interphase complex of DNA and histones allowing gene transcription.', 'Chromatin');

      case 'nucleosome':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#FDE68A" stroke-width="1.5"/>
            <!-- Left: Nucleosome Core Model -->
            <g transform="translate(30, 20)">
              <circle cx="60" cy="50" r="32" fill="url(#tvChrHistoneGrad)" stroke="#B45309" stroke-width="1.5"/>
              <path d="M 10 50 C 35 15, 95 15, 105 50 C 112 85, 55 95, 30 78 C 15 65, 25 35, 60 30 C 85 28, 102 45, 120 75" fill="none" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
              <rect x="90" y="60" width="18" height="22" rx="4" fill="#BE185D" stroke="#FDA4AF" stroke-width="1.2"/>
              <text x="99" y="75" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">H1</text>
              <text x="60" y="47" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">8 HISTONES</text>
              <text x="60" y="60" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FEF3C7">~146 bp</text>
            </g>
            <!-- Right: Parameters -->
            <g transform="translate(175, 18)">
              <rect x="0" y="0" width="215" height="26" rx="6" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.2"/>
              <text x="107" y="17.5" text-anchor="middle" font-size="12" font-weight="900" fill="#92400E">NUCLEOSOME (10 nm)</text>
              <rect x="0" y="32" width="215" height="26" rx="5" fill="#FAF5FF" stroke="#C4B5FD" stroke-width="1"/>
              <text x="107" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">${showVi ? 'Lõi 8 phân tử Histone (Octamer)' : '8-Histone Core Octamer'}</text>
              <rect x="0" y="64" width="215" height="26" rx="5" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1"/>
              <text x="107" y="81" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1D4ED8">${showVi ? 'Đoạn DNA ~146 bp quấn 1¾ vòng' : '~146 bp DNA wrapped 1¾ turns'}</text>
            </g>
          </g>
        `, showVi ? 'Đơn vị cơ bản của chất nhiễm sắc: ~146 bp DNA quấn 1¾ vòng quanh khối 8 phân tử histone lõi.' : 'Fundamental repeating unit of chromatin: ~146 bp of DNA wrapped 1.75 turns around an octameric histone core.', 'Nucleosome');

      case 'histone':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
            <!-- Left: Positively charged protein & DNA (-) -->
            <g transform="translate(30, 20)">
              <circle cx="50" cy="48" r="30" fill="url(#tvChrHistoneGrad)" stroke="#B45309" stroke-width="1.5"/>
              <text x="50" y="44" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">HISTONE</text>
              <text x="50" y="58" text-anchor="middle" font-size="12" font-weight="900" fill="#FEF08A">(+ + +)</text>
              <!-- DNA backbone with negative charge -->
              <path d="M 90 20 C 110 40, 110 65, 90 85" fill="none" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
              <text x="118" y="53" text-anchor="middle" font-size="11.5" font-weight="900" fill="#1D4ED8">DNA (-)</text>
            </g>
            <!-- Right: Biochemical Properties -->
            <g transform="translate(180, 18)">
              <rect x="0" y="0" width="210" height="26" rx="6" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.2"/>
              <text x="105" y="17.5" text-anchor="middle" font-size="12" font-weight="900" fill="#92400E">PROTEIN HISTONE</text>
              <rect x="0" y="32" width="210" height="26" rx="5" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
              <text x="105" y="49" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Giàu Lysine &amp; Arginine kiềm tính' : 'Rich in basic Lysine &amp; Arginine'}</text>
              <rect x="0" y="64" width="210" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
              <text x="105" y="81" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E40AF">${showVi ? 'Tích điện dương (+) liên kết chặt DNA (-)' : 'Positively charged (+), binds DNA (-)'}</text>
            </g>
          </g>
        `, showVi ? 'Protein histone mang điện dương giàu amino acid kiềm, liên kết chặt với khung phosphate của DNA.' : 'Basic, positively charged proteins rich in Lys and Arg that bind tightly to the negatively charged DNA backbone.', 'Histone');

      case 'histoneoctamer':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#FCD34D" stroke-width="1.5"/>
            <!-- Left: 8 Subunits arranged 4x2 -->
            <g transform="translate(30, 20)">
              <rect x="0" y="0" width="115" height="100" rx="10" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1"/>
              <circle cx="32" cy="30" r="16" fill="#F59E0B"/><text x="32" y="35" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">H2A</text>
              <circle cx="82" cy="30" r="16" fill="#F59E0B"/><text x="82" y="35" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">H2B</text>
              <circle cx="32" cy="70" r="16" fill="#D97706"/><text x="32" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">H3</text>
              <circle cx="82" cy="70" r="16" fill="#D97706"/><text x="82" y="75" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">H4</text>
            </g>
            <!-- Right: Octamer Explanation -->
            <g transform="translate(170, 20)">
              <rect x="0" y="0" width="220" height="26" rx="6" fill="#FFFBEB" stroke="#D97706" stroke-width="1.2"/>
              <text x="110" y="17.5" text-anchor="middle" font-size="12" font-weight="900" fill="#78350F">${showVi ? 'BÁT TỬ HISTONE (OCTAMER)' : 'HISTONE OCTAMER CORE'}</text>
              <rect x="0" y="34" width="220" height="26" rx="5" fill="#FAF5FF" stroke="#DDD6FE" stroke-width="1"/>
              <text x="110" y="51" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">${showVi ? '4 loại histone lõi × 2 bản sao = 8' : '4 core histones × 2 copies = 8'}</text>
              <rect x="0" y="66" width="220" height="26" rx="5" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1"/>
              <text x="110" y="83" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1D4ED8">2(H2A) + 2(H2B) + 2(H3) + 2(H4)</text>
            </g>
          </g>
        `, showVi ? 'Bát tử histone gồm 8 phân tử thuộc 4 loại histone lõi (mỗi loại 2 phân tử), tạo khối cầu nucleosome.' : 'Core protein complex composed of two copies each of histones H2A, H2B, H3, and H4.', 'Histone Octamer');

      case 'linkerdna':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.5"/>
            <!-- Center: Linker DNA connecting two nucleosomes -->
            <g transform="translate(30, 30)">
              <circle cx="45" cy="40" r="26" fill="url(#tvChrHistoneGrad)" stroke="#B45309" stroke-width="1.2"/>
              <text x="45" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">Core 1</text>
              <!-- Linker line -->
              <line x1="71" y1="40" x2="169" y2="40" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
              <!-- Histone H1 lock -->
              <rect x="108" y="26" width="24" height="28" rx="5" fill="#BE185D" stroke="#FDA4AF" stroke-width="1.2"/>
              <text x="120" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">H1</text>
              <circle cx="195" cy="40" r="26" fill="url(#tvChrHistoneGrad)" stroke="#B45309" stroke-width="1.2"/>
              <text x="195" y="44" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">Core 2</text>
            </g>
            <!-- Callout Badges -->
            <g transform="translate(275, 25)">
              <rect x="0" y="0" width="120" height="26" rx="5" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.2"/>
              <text x="60" y="17.5" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1D4ED8">Linker DNA</text>
              <rect x="0" y="34" width="120" height="26" rx="5" fill="#FDF2F8" stroke="#EC4899" stroke-width="1"/>
              <text x="60" y="51" text-anchor="middle" font-size="11.5" font-weight="800" fill="#BE185D">${showVi ? 'Khóa Histone H1' : 'Histone H1 Clamp'}</text>
              <rect x="0" y="68" width="120" height="24" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
              <text x="60" y="84" text-anchor="middle" font-size="11" font-weight="700" fill="#475569">${showVi ? 'Dài ~50 bp' : 'Length ~50 bp'}</text>
            </g>
          </g>
        `, showVi ? 'Đoạn DNA nối liên kết hai nucleosome kế tiếp, gắn với protein histone H1 để ổn định cấu trúc.' : 'Segment of DNA connecting two adjacent nucleosomes, stabilized by linker histone H1.', 'Linker DNA');

      case 'chromatinfiber':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#BBF7D0" stroke-width="1.5"/>
            <!-- Left: 30 nm Solenoid fiber representation -->
            <g transform="translate(40, 20)">
              <rect x="0" y="0" width="90" height="100" rx="10" fill="#F0FDF4" stroke="#22C55E" stroke-width="1.2"/>
              <circle cx="30" cy="25" r="10" fill="#22C55E"/>
              <circle cx="60" cy="25" r="10" fill="#16A34A"/>
              <circle cx="30" cy="50" r="10" fill="#16A34A"/>
              <circle cx="60" cy="50" r="10" fill="#15803D"/>
              <circle cx="30" cy="75" r="10" fill="#15803D"/>
              <circle cx="60" cy="75" r="10" fill="#166534"/>
              <text x="45" y="96" text-anchor="middle" font-size="10" font-weight="900" fill="#14532D">30 nm</text>
            </g>
            <!-- Right: Details -->
            <g transform="translate(160, 20)">
              <rect x="0" y="0" width="230" height="28" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.2"/>
              <text x="115" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#14532D">${showVi ? 'SỢI NHIỄM SẮC (30 nm FIBER)' : '30 nm CHROMATIN FIBER'}</text>
              <rect x="0" y="34" width="230" height="28" rx="5" fill="#FAF5FF" stroke="#DDD6FE" stroke-width="1"/>
              <text x="115" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">${showVi ? 'Chuỗi nucleosome cuộn xoắn dày' : 'Densely coiled nucleosome array'}</text>
              <rect x="0" y="68" width="230" height="28" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
              <text x="115" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Đường kính 30 nm (Mức cuộn xoắn 2)' : '30 nm diameter (Compaction level 2)'}</text>
            </g>
          </g>
        `, showVi ? 'Sợi nhiễm sắc 30 nm hình thành do chuỗi nucleosome cuộn xoắn dày đặc kiểu lò xo (solenoid).' : 'Secondary 30 nm chromatin fiber formed by helical coiling of the 10 nm nucleosome string.', 'Chromatin Fiber');

      case 'condensin':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#C084FC" stroke-width="1.5"/>
            <!-- Left: Ring clamp holding DNA loop -->
            <g transform="translate(35, 15)">
              <ellipse cx="55" cy="55" rx="42" ry="48" fill="none" stroke="#7C3AED" stroke-width="4" stroke-dasharray="8 4"/>
              <!-- Chromatin loop inside -->
              <path d="M 55 10 C 20 30, 20 80, 55 95 C 90 80, 90 30, 55 10 Z" fill="#F3E8FF" stroke="#8B5CF6" stroke-width="2.5"/>
              <!-- Condensin ATPase heads -->
              <circle cx="55" cy="12" r="8" fill="#EC4899" stroke="#BE185D" stroke-width="1.5"/>
              <text x="55" y="60" text-anchor="middle" font-size="11" font-weight="900" fill="#5B21B6">${showVi ? 'Quai DNA' : 'DNA Loop'}</text>
            </g>
            <!-- Right: Molecular Function -->
            <g transform="translate(160, 20)">
              <rect x="0" y="0" width="230" height="28" rx="6" fill="#FAF5FF" stroke="#7C3AED" stroke-width="1.2"/>
              <text x="115" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#5B21B6">${showVi ? 'CONDENSIN (PROTEIN CO XOẮN)' : 'CONDENSIN COMPLEX'}</text>
              <rect x="0" y="34" width="230" height="28" rx="5" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
              <text x="115" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1D4ED8">${showVi ? 'Vòng kẹp tạo các quai nhiễm sắc' : 'Molecular clamp extruding chromatin loops'}</text>
              <rect x="0" y="68" width="230" height="28" rx="5" fill="#ECFDF5" stroke="#34D399" stroke-width="1"/>
              <text x="115" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">${showVi ? 'Thúc đẩy đóng xoắn cực đại ở kì đầu' : 'Drives peak chromosome condensation'}</text>
            </g>
          </g>
        `, showVi ? 'Condensin là phức hệ protein dạng vòng kẹp giúp nén và tổ chức các quai sợi nhiễm sắc khi phân bào.' : 'Multi-subunit protein ring complex that mediates chromosome condensation and loop extrusion.', 'Condensin');

      case 'chromosomescaffold':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#FED7AA" stroke-width="1.5"/>
            <!-- Left: Central Scaffold Axis with radial loops -->
            <g transform="translate(30, 20)">
              <!-- Central scaffold backbone -->
              <line x1="50" y1="5" x2="50" y2="95" stroke="#D97706" stroke-width="6" stroke-linecap="round"/>
              <!-- Chromatin loops branching out -->
              <path d="M 50 25 C 10 10, 10 40, 50 35" fill="none" stroke="#3B82F6" stroke-width="2.5"/>
              <path d="M 50 25 C 90 10, 90 40, 50 35" fill="none" stroke="#3B82F6" stroke-width="2.5"/>
              <path d="M 50 65 C 10 50, 10 80, 50 75" fill="none" stroke="#3B82F6" stroke-width="2.5"/>
              <path d="M 50 65 C 90 50, 90 80, 50 75" fill="none" stroke="#3B82F6" stroke-width="2.5"/>
              <text x="50" y="106" text-anchor="middle" font-size="10" font-weight="900" fill="#B45309">${showVi ? 'Trục Scaffold' : 'Scaffold Axis'}</text>
            </g>
            <!-- Right: Details -->
            <g transform="translate(160, 20)">
              <rect x="0" y="0" width="230" height="28" rx="6" fill="#FFFBEB" stroke="#D97706" stroke-width="1.2"/>
              <text x="115" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#92400E">${showVi ? 'KHUNG NHIỄM SẮC THỂ (SCAFFOLD)' : 'CHROMOSOME SCAFFOLD'}</text>
              <rect x="0" y="34" width="230" height="28" rx="5" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
              <text x="115" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Trục protein phi-histone trung tâm' : 'Central non-histone protein backbone'}</text>
              <rect x="0" y="68" width="230" height="28" rx="5" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1"/>
              <text x="115" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E40AF">${showVi ? 'Neo giữ quai sợi 300 nm (vùng xếp cuộn)' : 'Anchors 300 nm looped domains'}</text>
            </g>
          </g>
        `, showVi ? 'Trục protein phi histone trung tâm nơi các quai sợi siêu xoắn 300 nm bám vào để định hình NST.' : 'Non-histone protein core serving as the structural axis to which 300 nm chromatin loops anchor.', 'Chromosome Scaffold');

      case 'chromatid':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.5"/>
            <!-- Left: Single Chromatid (700 nm) -->
            <g transform="translate(50, 20)">
              <path d="M 20 0 C 14 0, 8 10, 8 30 C 8 40, 15 45, 18 48 C 15 51, 8 56, 8 75 C 8 92, 14 100, 20 100 C 26 100, 32 92, 32 75 C 32 56, 25 51, 22 48 C 25 45, 32 40, 32 30 C 32 10, 26 0, 20 0 Z" fill="url(#tvChrChromatidGrad)"/>
              <ellipse cx="20" cy="48" rx="7" ry="5" fill="#EC4899"/>
              <text x="20" y="112" text-anchor="middle" font-size="11" font-weight="900" fill="#6D28D9">700 nm</text>
            </g>
            <!-- Right: Identity -->
            <g transform="translate(150, 20)">
              <rect x="0" y="0" width="240" height="28" rx="6" fill="#FAF5FF" stroke="#8B5CF6" stroke-width="1.2"/>
              <text x="120" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#6D28D9">${showVi ? 'NHIỄM SẮC TỬ (CHROMATID)' : 'SISTER CHROMATID'}</text>
              <rect x="0" y="34" width="240" height="28" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
              <text x="120" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Một nửa của NST kép (đường kính 700 nm)' : 'One longitudinal half of duplicated chromosome (700 nm)'}</text>
              <rect x="0" y="68" width="240" height="28" rx="5" fill="#ECFDF5" stroke="#34D399" stroke-width="1"/>
              <text x="120" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#047857">${showVi ? 'Tách nhau ở kì sau thành NST đơn độc lập' : 'Separates in anaphase into daughter chromosomes'}</text>
            </g>
          </g>
        `, showVi ? 'Một trong hai nửa bản sao giống hệt nhau của NST sau nhân đôi, có đường kính khoảng 700 nm.' : 'One of the two identical copies of DNA making up a replicated chromosome, joined at centromere.', 'Chromatid');

      case 'centromere':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#FBCFE8" stroke-width="1.5"/>
            <!-- Left: Constriction with kinetochores -->
            <g transform="translate(40, 20)">
              <path d="M 15 5 C 10 5, 8 20, 15 45 C 15 55, 8 80, 15 95" fill="none" stroke="#8B5CF6" stroke-width="8" stroke-linecap="round"/>
              <path d="M 45 5 C 50 5, 52 20, 45 45 C 45 55, 52 80, 45 95" fill="none" stroke="#8B5CF6" stroke-width="8" stroke-linecap="round"/>
              <!-- Kinetochores -->
              <rect x="4" y="42" width="6" height="16" rx="2" fill="#DC2626"/>
              <rect x="50" y="42" width="6" height="16" rx="2" fill="#DC2626"/>
              <circle cx="30" cy="50" r="10" fill="url(#tvChrCentromereGrad)"/>
              <text x="30" y="112" text-anchor="middle" font-size="10.5" font-weight="900" fill="#BE185D">${showVi ? 'Eo sơ cấp' : 'Primary Constriction'}</text>
            </g>
            <!-- Right: Details -->
            <g transform="translate(150, 20)">
              <rect x="0" y="0" width="240" height="28" rx="6" fill="#FDF2F8" stroke="#EC4899" stroke-width="1.2"/>
              <text x="120" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#BE185D">${showVi ? 'TÂM ĐỘNG (CENTROMERE)' : 'CENTROMERE REGION'}</text>
              <rect x="0" y="34" width="240" height="28" rx="5" fill="#FAF5FF" stroke="#C4B5FD" stroke-width="1"/>
              <text x="120" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">${showVi ? 'Vị trí liên kết 2 chromatid chị em' : 'Attachment point of sister chromatids'}</text>
              <rect x="0" y="68" width="240" height="28" rx="5" fill="#FEF2F2" stroke="#F87171" stroke-width="1"/>
              <text x="120" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#991B1B">${showVi ? 'Nơi đính thể động (kinetochore) với thoi vô sắc' : 'Site of kinetochore assembly &amp; spindle attachment'}</text>
            </g>
          </g>
        `, showVi ? 'Vùng eo thắt hẹp trên NST nối 2 chromatid chị em và là nơi lắp ráp thể động để thoi phân bào bám vào.' : 'Specialized primary constriction connecting sister chromatids and organizing kinetochores.', 'Centromere');

      case 'locus':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#BBF7D0" stroke-width="1.5"/>
            <!-- Left: Chromosome with labeled bands -->
            <g transform="translate(45, 18)">
              <rect x="15" y="0" width="22" height="100" rx="10" fill="#DDD6FE" stroke="#8B5CF6" stroke-width="1.2"/>
              <rect x="15" y="20" width="22" height="12" fill="#DC2626"/><text x="48" y="30" font-size="11" font-weight="900" fill="#DC2626">Locus A</text>
              <rect x="15" y="48" width="22" height="8" fill="#EC4899"/>
              <rect x="15" y="68" width="22" height="12" fill="#2563EB"/><text x="48" y="78" font-size="11" font-weight="900" fill="#2563EB">Locus B</text>
            </g>
            <!-- Right: Details -->
            <g transform="translate(170, 20)">
              <rect x="0" y="0" width="220" height="28" rx="6" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.2"/>
              <text x="110" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#14532D">${showVi ? 'LOCUS GENE (TỌA ĐỘ VỊ TRÍ)' : 'GENE LOCUS'}</text>
              <rect x="0" y="34" width="220" height="28" rx="5" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
              <text x="110" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Vị trí vật lý xác định của gene trên NST' : 'Specific physical location of a gene on chromosome'}</text>
              <rect x="0" y="68" width="220" height="28" rx="5" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
              <text x="110" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E40AF">${showVi ? 'Các gene xếp dọc tuyến tính trên NST' : 'Genes are linearly ordered along chromosome'}</text>
            </g>
          </g>
        `, showVi ? 'Vị trí vật lý cố định, xác định của một gene hoặc đoạn chỉ thị DNA dọc theo chiều dài nhiễm sắc thể.' : 'Specific physical position of a gene or DNA marker along the length of a chromosome.', 'Locus');

      case 'homologouschromosomes':
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="1.5"/>
            <!-- Left: Homologous pair (Paternal + Maternal) -->
            <g transform="translate(35, 18)">
              <!-- Paternal (Blue) -->
              <rect x="10" y="0" width="20" height="96" rx="9" fill="#93C5FD" stroke="#2563EB" stroke-width="1.2"/>
              <circle cx="20" cy="45" r="5" fill="#1D4ED8"/>
              <rect x="10" y="22" width="20" height="12" fill="#2563EB"/><text x="20" y="31.5" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">A</text>
              <text x="20" y="108" text-anchor="middle" font-size="10.5" font-weight="900" fill="#1D4ED8">${showVi ? 'Bố (P)' : 'Paternal'}</text>

              <!-- Maternal (Pink) -->
              <rect x="46" y="0" width="20" height="96" rx="9" fill="#FBCFE8" stroke="#DB2777" stroke-width="1.2"/>
              <circle cx="56" cy="45" r="5" fill="#BE185D"/>
              <rect x="46" y="22" width="20" height="12" fill="#DB2777"/><text x="56" y="31.5" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">a</text>
              <text x="56" y="108" text-anchor="middle" font-size="10.5" font-weight="900" fill="#BE185D">${showVi ? 'Mẹ (M)' : 'Maternal'}</text>
            </g>
            <!-- Right: Details -->
            <g transform="translate(145, 20)">
              <rect x="0" y="0" width="245" height="28" rx="6" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2"/>
              <text x="122" y="18" text-anchor="middle" font-size="12" font-weight="900" fill="#1E40AF">${showVi ? 'CẶP NST TƯƠNG ĐỒNG (HOMOLOGS)' : 'HOMOLOGOUS CHROMOSOME PAIR'}</text>
              <rect x="0" y="34" width="245" height="28" rx="5" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1"/>
              <text x="122" y="52" text-anchor="middle" font-size="11.5" font-weight="800" fill="#334155">${showVi ? 'Giống nhau về hình thái &amp; trật tự locus' : 'Same size, shape, and gene loci sequence'}</text>
              <rect x="0" y="68" width="245" height="28" rx="5" fill="#FAF5FF" stroke="#DDD6FE" stroke-width="1"/>
              <text x="122" y="86" text-anchor="middle" font-size="11.5" font-weight="800" fill="#6D28D9">${showVi ? '1 có nguồn gốc từ Bố + 1 từ Mẹ' : 'One inherited from mother, one from father'}</text>
            </g>
          </g>
        `, showVi ? 'Cặp NST có cùng kích thước, hình thái và trình tự locus gene, một nhận từ bố và một từ mẹ.' : 'Pair of chromosomes of identical size and gene arrangement, one paternal and one maternal.', 'Homologous Chromosomes');

      default:
        return wrapSvg(`
          <g filter="url(#tvChrDropSh)" transform="translate(24, 20)">
            <rect width="412" height="140" rx="12" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.5"/>
            <text x="206" y="75" text-anchor="middle" font-size="14" font-weight="900" fill="#7C3AED">${termKey}</text>
          </g>
        `, showVi ? ('Biểu diễn khoa học cho thuật ngữ ' + termKey) : ('Scientific visualization for term: ' + termKey), termKey);
    }
  }

  // ==========================================================================
  // EXPORT VISUAL PACKAGE & ATTACH TO WINDOW
  // ==========================================================================
  var ChromosomeVisuals = {
    renderHeroVisual: renderHeroVisual,
    renderDiscoverVisual: renderDiscoverVisual,
    renderStage3Visual: renderStage3Visual,
    renderStage4Visual: renderStage4Visual,
    renderMechanism1: renderStage3Visual, // Canonical Topic Shell Alias
    renderMechanism2: renderStage4Visual, // Canonical Topic Shell Alias
    renderTermVisual: renderTermVisual
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeChromosomeVisuals = ChromosomeVisuals;
    window.BIOBRIDGE_TOPIC_CHROMOSOME_VISUALS = ChromosomeVisuals;
  }
})();
