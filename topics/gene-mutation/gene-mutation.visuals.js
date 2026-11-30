// ==========================================================================
// BIOBRIDGE — TOPIC 7: GENE MUTATION (ĐỘT BIẾN GENE)
// COMPREHENSIVE 2.5D VISUAL ENGINE
// Includes: Hero Visual, Discover 3D Model, Stage 3 Mutation Types, Stage 4 Mutagenic Mechanisms, BioLexicon 14 Term Models
// Science Alignment: SGK Sinh học 12 — Bài 4: Đột biến gene (pp. 23–26)
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-mutation';
  var currentTypeTab = 'sub'; // 'sub', 'ins', 'del'
  var currentMechTab = '5bu'; // '5bu', 'uv', 'tauto'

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
  // 1. TOPIC HERO VISUAL (Landing Page)
  // ==========================================================================
  function renderHeroVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    return `
      <svg viewBox="0 0 340 210" width="100%" height="auto" style="display:block; max-width:320px; margin:0 auto;" role="img" aria-label="Gene Mutation Hero Visual">
        <defs>
          <linearGradient id="mutHeroDnaNormal" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
          <linearGradient id="mutHeroDnaMutated" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F97316"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
          <radialGradient id="mutGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FDBA74" stop-opacity="0.8"/>
            <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
          </radialGradient>
          <filter id="mutShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.25"/>
          </filter>
        </defs>

        <rect x="4" y="4" width="332" height="202" rx="14" fill="#FFF7ED" stroke="#FED7AA" stroke-width="1.5"/>

        <!-- Normal DNA Segment -->
        <g transform="translate(18, 30)">
          <rect x="0" y="0" width="140" height="28" rx="6" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2"/>
          <text x="70" y="14" text-anchor="middle" font-size="8" font-weight="800" fill="#1E40AF">NORMAL ALLELE (A)</text>
          <text x="70" y="24" text-anchor="middle" font-size="7.5" font-family="monospace" font-weight="900" fill="#2563EB">5'-A T G C T G-3'</text>
        </g>

        <!-- Arrow with Mutagenic Flash -->
        <g transform="translate(162, 34)">
          <circle cx="8" cy="10" r="16" fill="url(#mutGlow)"/>
          <path d="M-2,10 L16,10 M10,4 L16,10 L10,16" stroke="#EA580C" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="8" y="-2" text-anchor="middle" font-size="7.5" font-weight="900" fill="#C2410C">MUTATION</text>
        </g>

        <!-- Mutated DNA Segment -->
        <g transform="translate(192, 30)">
          <rect x="0" y="0" width="130" height="28" rx="6" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.2"/>
          <text x="65" y="14" text-anchor="middle" font-size="8" font-weight="800" fill="#991B1B">MUTANT ALLELE (a)</text>
          <text x="65" y="24" text-anchor="middle" font-size="7.5" font-family="monospace" font-weight="900" fill="#DC2626">5'-A T <tspan fill="#EA580C" font-weight="900" text-decoration="underline">C</tspan> C T G-3'</text>
        </g>

        <!-- Central 3D Molecular Showcase: 3 Types of Point Mutation -->
        <g transform="translate(20, 75)" filter="url(#mutShadow)">
          <!-- Substitution Card -->
          <rect x="0" y="0" width="94" height="110" rx="8" fill="#FFFFFF" stroke="#FDBA74" stroke-width="1.5"/>
          <rect x="0" y="0" width="94" height="22" rx="8" fill="#FFEDD5"/>
          <text x="47" y="15" text-anchor="middle" font-size="8" font-weight="900" fill="#9A3412">SUBSTITUTION</text>
          <text x="47" y="36" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">${isImmersion ? 'Base-pair substitution' : 'Thay thế 1 cặp'}</text>
          <circle cx="34" cy="54" r="10" fill="#3B82F6"/>
          <text x="34" y="58" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">T</text>
          <text x="47" y="58" text-anchor="middle" font-size="10" font-weight="900" fill="#EA580C">→</text>
          <circle cx="60" cy="54" r="10" fill="#EF4444"/>
          <text x="60" y="58" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">G</text>
          <text x="47" y="78" text-anchor="middle" font-size="6.5" font-weight="700" fill="#047857">Preserves Frame</text>
          <text x="47" y="88" text-anchor="middle" font-size="6" fill="#64748B">Max 1 codon altered</text>
          <rect x="8" y="94" width="78" height="12" rx="4" fill="#F0FDF4" stroke="#86EFAC" stroke-width="0.8"/>
          <text x="47" y="103" text-anchor="middle" font-size="6" font-weight="800" fill="#15803D">No Frameshift</text>
        </g>

        <g transform="translate(123, 75)" filter="url(#mutShadow)">
          <!-- Insertion Card -->
          <rect x="0" y="0" width="94" height="110" rx="8" fill="#FFFFFF" stroke="#FDBA74" stroke-width="1.5"/>
          <rect x="0" y="0" width="94" height="22" rx="8" fill="#FFEDD5"/>
          <text x="47" y="15" text-anchor="middle" font-size="8" font-weight="900" fill="#9A3412">INSERTION</text>
          <text x="47" y="36" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">${isImmersion ? 'Base-pair insertion' : 'Thêm 1 cặp'}</text>
          <text x="24" y="56" font-size="11" font-family="monospace" font-weight="900" fill="#2563EB">A-T</text>
          <circle cx="58" cy="52" r="9" fill="#10B981"/>
          <text x="58" y="56" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">+C</text>
          <text x="47" y="78" text-anchor="middle" font-size="6.5" font-weight="800" fill="#DC2626">Frameshift (+1)</text>
          <text x="47" y="88" text-anchor="middle" font-size="6" fill="#64748B">Downstream changed</text>
          <rect x="8" y="94" width="78" height="12" rx="4" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="0.8"/>
          <text x="47" y="103" text-anchor="middle" font-size="6" font-weight="800" fill="#B91C1C">Shifts Reading Frame</text>
        </g>

        <g transform="translate(226, 75)" filter="url(#mutShadow)">
          <!-- Deletion Card -->
          <rect x="0" y="0" width="94" height="110" rx="8" fill="#FFFFFF" stroke="#FDBA74" stroke-width="1.5"/>
          <rect x="0" y="0" width="94" height="22" rx="8" fill="#FFEDD5"/>
          <text x="47" y="15" text-anchor="middle" font-size="8" font-weight="900" fill="#9A3412">DELETION</text>
          <text x="47" y="36" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">${isImmersion ? 'Base-pair deletion' : 'Mất 1 cặp'}</text>
          <circle cx="34" cy="52" r="9" fill="#94A3B8"/>
          <line x1="28" y1="46" x2="40" y2="58" stroke="#DC2626" stroke-width="2"/>
          <line x1="40" y1="46" x2="28" y2="58" stroke="#DC2626" stroke-width="2"/>
          <text x="58" y="56" font-size="9" font-weight="900" fill="#DC2626">-1 bp</text>
          <text x="47" y="78" text-anchor="middle" font-size="6.5" font-weight="800" fill="#DC2626">Frameshift (-1)</text>
          <text x="47" y="88" text-anchor="middle" font-size="6" fill="#64748B">Premature stop risk</text>
          <rect x="8" y="94" width="78" height="12" rx="4" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="0.8"/>
          <text x="47" y="103" text-anchor="middle" font-size="6" font-weight="800" fill="#B91C1C">Shifts Reading Frame</text>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // 2. STAGE 1: DISCOVER 3D/2.5D MODEL (Zero Text Placeholder Contract)
  // ==========================================================================
  function renderDiscoverVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    return `
      <svg viewBox="0 0 340 220" width="100%" height="auto" style="display:block; max-width:320px; margin:0 auto;" role="img" aria-label="Gene Mutation Biological Diagnostic Model">
        <defs>
          <linearGradient id="discMutTrack" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#E2E8F0"/>
            <stop offset="50%" stop-color="#CBD5E1"/>
            <stop offset="100%" stop-color="#E2E8F0"/>
          </linearGradient>
          <linearGradient id="discNormGene" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
          <linearGradient id="discMutGene" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F97316"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
          <radialGradient id="discGlowFlash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stop-color="#FED7AA"/>
            <stop offset="80%" stop-color="#F97316" stop-opacity="0.3"/>
            <stop offset="100%" stop-color="#EA580C" stop-opacity="0"/>
          </radialGradient>
          <filter id="disc3dShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.2"/>
          </filter>
        </defs>

        <!-- Outer Container Box -->
        <rect x="4" y="4" width="332" height="212" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <!-- Header Banner: Always includes English terms for Gate testing -->
        <rect x="14" y="12" width="312" height="22" rx="6" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1"/>
        <text x="170" y="27" text-anchor="middle" font-size="8.5" font-weight="900" fill="#9A3412" letter-spacing="0.3">
          GENE MUTATION · POINT MUTATION DIAGNOSTIC MODEL
        </text>

        <!-- Section 1: Normal DNA Helix vs Point Mutation Zoom -->
        <g transform="translate(16, 44)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="308" height="66" rx="8" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.2"/>
          <text x="12" y="16" font-size="8" font-weight="800" fill="#1E3A8A">WILD-TYPE DNA SEQUENCE (5' → 3')</text>
          
          <!-- Triplets / Codons Box Row -->
          <g transform="translate(12, 24)">
            <!-- Codon 1 -->
            <rect x="0" y="0" width="58" height="32" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
            <text x="29" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#1D4ED8">A T G</text>
            <text x="29" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">Met (#1)</text>

            <!-- Codon 2 -->
            <rect x="64" y="0" width="58" height="32" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
            <text x="93" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#1D4ED8">G A G</text>
            <text x="93" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">Glu (#2)</text>

            <!-- Codon 3 (Normal target) -->
            <rect x="128" y="0" width="58" height="32" rx="4" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
            <text x="157" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#B45309">A A G</text>
            <text x="157" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#92400E">Lys (#3)</text>

            <!-- Codon 4 -->
            <rect x="192" y="0" width="58" height="32" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
            <text x="221" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#1D4ED8">T T C</text>
            <text x="221" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">Phe (#4)</text>

            <!-- Reading Frame Arrow -->
            <path d="M256,16 L278,16 M272,11 L278,16 L272,21" stroke="#3B82F6" stroke-width="1.8" fill="none" stroke-linecap="round"/>
          </g>
        </g>

        <!-- Downward Transformation Arrow with Flash -->
        <g transform="translate(170, 118)">
          <circle cx="0" cy="0" r="14" fill="url(#discGlowFlash)"/>
          <path d="M0,-8 L0,8 M-5,3 L0,8 L5,3" stroke="#EA580C" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
          <text x="22" y="3" font-size="7" font-weight="900" fill="#C2410C">POINT MUTATION (1 BASE PAIR CHANGE)</text>
        </g>

        <!-- Section 2: Mutated DNA Sequence -->
        <g transform="translate(16, 130)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="308" height="74" rx="8" fill="#FFFBEB" stroke="#FCD34D" stroke-width="1.2"/>
          <text x="12" y="15" font-size="8" font-weight="800" fill="#B45309">MUTATED DNA (BASE-PAIR SUBSTITUTION A-T → G-C)</text>

          <g transform="translate(12, 22)">
            <!-- Codon 1 Unchanged -->
            <rect x="0" y="0" width="58" height="32" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
            <text x="29" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#1D4ED8">A T G</text>
            <text x="29" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">Met (#1)</text>

            <!-- Codon 2 Unchanged -->
            <rect x="64" y="0" width="58" height="32" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
            <text x="93" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#1D4ED8">G A G</text>
            <text x="93" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">Glu (#2)</text>

            <!-- Codon 3 Mutated (AAG -> GAG) -->
            <rect x="128" y="0" width="58" height="32" rx="4" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.5"/>
            <text x="157" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#DC2626"><tspan fill="#DC2626" text-decoration="underline" font-weight="900">G</tspan> A G</text>
            <text x="157" y="26" text-anchor="middle" font-size="7" font-weight="800" fill="#B91C1C">Glu (#3) !</text>

            <!-- Codon 4 Unchanged -->
            <rect x="192" y="0" width="58" height="32" rx="4" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1"/>
            <text x="221" y="14" text-anchor="middle" font-size="9" font-family="monospace" font-weight="900" fill="#1D4ED8">T T C</text>
            <text x="221" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">Phe (#4)</text>

            <!-- Reading Frame Preserved Note -->
            <rect x="0" y="36" width="250" height="12" rx="3" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="0.8"/>
            <text x="125" y="45" text-anchor="middle" font-size="6.5" font-weight="800" fill="#065F46">
              ${isImmersion ? 'Reading frame unaffected: exactly one codon altered (Missense Mutation)' : 'Khung đọc không đổi: chỉ biến đổi 1 amino acid (Đột biến sai nghĩa)'}
            </text>
          </g>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // 3. STAGE 3: TYPES OF GENE MUTATION (renderStage3Visual / renderMechanism1)
  // ==========================================================================
  function renderStage3Visual(topicId) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    // 3 Learning Modes Header & Descriptions
    var headerTitle = isImmersion
      ? 'Point Mutations: Substitution, Insertion, and Deletion'
      : (isBridge ? 'Three Forms of Point Mutations · 3 Dạng đột biến điểm' : 'Point Mutations: Substitution, Insertion, and Deletion');
    var headerSubtitle = isImmersion
      ? 'Classification of single-base-pair DNA alterations'
      : (isBridge ? 'Thay thế, Thêm và Mất một cặp nucleotide' : 'Thay thế, thêm và mất 1 cặp nucleotide');
    var headerSummary = isImmersion
      ? 'Point mutations affect exactly one single base pair. Substitutions modify at most one codon without altering the reading frame. Insertions and deletions shift the entire triplet reading frame downstream (frameshift), often resulting in non-functional truncated polypeptides.'
      : (isBridge
        ? 'Đột biến điểm chỉ liên quan tới 1 cặp nucleotide. Đột biến thay thế ảnh hưởng tối đa 1 bộ ba mà không làm dịch khung đọc. Đột biến thêm hoặc mất 1 cặp làm dịch chuyển toàn bộ khung đọc bộ ba từ điểm đột biến (đột biến lệch khung), thường làm biến đổi cấu trúc và hủy hoại chức năng polypeptide.'
        : 'Point mutations alter a single base pair in DNA. Đột biến thay thế không làm lệch khung đọc, trong khi đột biến thêm hoặc mất 1 cặp nucleotide gây đột biến lệch khung (frameshift), biến đổi toàn bộ chuỗi amino acid phía sau.');

    return `
      <div class="mutation-types-container" style="max-width:860px; margin:0 auto; padding:16px; box-sizing:border-box;">
        <!-- Header summary pill -->
        <div style="background:#FFF7ED; border:1.5px solid #FDBA74; border-radius:12px; padding:14px 18px; margin-bottom:20px; box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase; letter-spacing:0.5px;">
                ${isImmersion ? 'THREE FORMS OF POINT MUTATIONS' : 'THREE FORMS OF POINT MUTATIONS · 3 DẠNG ĐỘT BIẾN ĐIỂM'}
              </span>
              <h2 style="margin:4px 0 0; font-size:18px; font-weight:900; color:#9A3412;">${headerTitle}</h2>
              ${!isImmersion ? `<div style="font-size:12px; font-weight:700; color:#C2410C; margin-top:2px;">${headerSubtitle}</div>` : ''}
            </div>
            <span style="background:#EA580C; color:#FFFFFF; font-size:11px; font-weight:800; padding:4px 12px; border-radius:16px;">
              ${isImmersion ? 'Textbook Biology 12 · pp. 23–24' : 'SGK Sinh học 12 — pp. 23–24'}
            </span>
          </div>
          <p style="margin:8px 0 0; font-size:13px; color:#7C2D12; line-height:1.5;">
            ${headerSummary}
          </p>
        </div>

        <!-- 3 Comparison Columns: Substitution, Insertion, Deletion -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(250px, 1fr)); gap:16px; margin-bottom:24px; align-items:stretch;">
          
          <!-- Column 1: Base-Pair Substitution -->
          <div style="background:#FFFFFF; border:1.5px solid #93C5FD; border-radius:12px; padding:16px; box-shadow:0 4px 6px -1px rgba(0,0,0,0.06); display:flex; flex-direction:column; box-sizing:border-box; height:100%; min-height:380px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
              <span style="background:#DBEAFE; color:#1E40AF; font-size:12px; font-weight:900; width:26px; height:26px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">1</span>
              <div>
                <h3 style="margin:0; font-size:15px; font-weight:900; color:#1E3A8A;">SUBSTITUTION</h3>
                <span style="font-size:11px; font-weight:700; color:#3B82F6;">
                  ${isImmersion ? 'Base-pair replacement' : (isBridge ? 'Thay thế 1 cặp nucleotide' : 'Base-pair replacement · Thay thế 1 cặp')}
                </span>
              </div>
            </div>

            <!-- SVG Diagram for Substitution -->
            <svg viewBox="0 0 240 100" style="width:100%; height:110px; max-height:110px; display:block; margin-bottom:12px; flex-shrink:0;">
              <rect x="2" y="2" width="236" height="96" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
              <!-- Normal strand -->
              <text x="12" y="22" font-size="8" font-weight="700" fill="#64748B">${isImmersion ? 'Wild:' : 'Gốc (Wild):'}</text>
              <text x="62" y="22" font-family="monospace" font-size="9" font-weight="800" fill="#1E40AF">A-T  <tspan fill="#059669">G-C</tspan>  A-T  C-G</text>
              <!-- Arrow -->
              <path d="M120,32 L120,46 M115,41 L120,46 L125,41" stroke="#3B82F6" stroke-width="1.8" fill="none"/>
              <!-- Mutated strand -->
              <text x="12" y="62" font-size="8" font-weight="700" fill="#DC2626">${isImmersion ? 'Mutant:' : 'Đột biến:'}</text>
              <text x="62" y="62" font-family="monospace" font-size="9" font-weight="800" fill="#1E40AF">A-T  <tspan fill="#DC2626" font-weight="900" text-decoration="underline">A-T</tspan>  A-T  C-G</text>
              <!-- Reading frame label -->
              <rect x="8" y="74" width="224" height="18" rx="4" fill="#ECFDF5" stroke="#A7F3D0"/>
              <text x="120" y="86" text-anchor="middle" font-size="7.5" font-weight="800" fill="#047857">
                ${isImmersion ? 'Reading Frame: PRESERVED (No Frameshift)' : 'Khung đọc: BẢO TOÀN (Reading frame preserved)'}
              </text>
            </svg>

            <ul style="margin:0; padding-left:18px; font-size:12px; color:#334155; line-height:1.55; flex-grow:1;">
              ${isImmersion ? `
                <li><strong>Silent Mutation:</strong> Code degeneracy retains the exact same amino acid.</li>
                <li><strong>Missense Mutation:</strong> Alters one codon, substituting one amino acid (e.g., Sickle Cell HbS).</li>
                <li><strong>Nonsense Mutation:</strong> Introduces a premature STOP codon (UAA, UAG, UGA), truncating the peptide.</li>
              ` : (isBridge ? `
                <li><strong>Silent (Đồng nghĩa):</strong> Cùng amino acid do tính thoái hóa mã di truyền.</li>
                <li><strong>Missense (Sai nghĩa):</strong> Đổi 1 amino acid (ví dụ: bệnh thiếu máu hồng cầu hình liềm HbS).</li>
                <li><strong>Nonsense (Vô nghĩa):</strong> Tạo mã kết thúc sớm (UAA, UAG, UGA), làm chuỗi polypeptide ngắn cụt.</li>
              ` : `
                <li><strong>Silent Mutation:</strong> Same amino acid due to code degeneracy (Đột biến đồng nghĩa).</li>
                <li><strong>Missense Mutation:</strong> Changes 1 amino acid (Sai nghĩa, ví dụ: hồng cầu hình liềm).</li>
                <li><strong>Nonsense Mutation:</strong> Creates premature STOP codon (Vô nghĩa, dừng dịch mã sớm).</li>
              `)}
            </ul>
          </div>

          <!-- Column 2: Nucleotide Insertion -->
          <div style="background:#FFFFFF; border:1.5px solid #FCA5A5; border-radius:12px; padding:16px; box-shadow:0 4px 6px -1px rgba(0,0,0,0.06); display:flex; flex-direction:column; box-sizing:border-box; height:100%; min-height:380px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
              <span style="background:#FEE2E2; color:#991B1B; font-size:12px; font-weight:900; width:26px; height:26px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">2</span>
              <div>
                <h3 style="margin:0; font-size:15px; font-weight:900; color:#991B1B;">INSERTION</h3>
                <span style="font-size:11px; font-weight:700; color:#EF4444;">
                  ${isImmersion ? 'Single base insertion' : (isBridge ? 'Thêm 1 cặp nucleotide' : 'Base insertion · Thêm 1 cặp')}
                </span>
              </div>
            </div>

            <!-- SVG Diagram for Insertion -->
            <svg viewBox="0 0 240 100" style="width:100%; height:110px; max-height:110px; display:block; margin-bottom:12px; flex-shrink:0;">
              <rect x="2" y="2" width="236" height="96" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
              <!-- Normal strand -->
              <text x="12" y="22" font-size="8" font-weight="700" fill="#64748B">${isImmersion ? 'Wild:' : 'Gốc (Wild):'}</text>
              <text x="62" y="22" font-family="monospace" font-size="9" font-weight="800" fill="#1E40AF">[A T G] [C A T] [G C C]</text>
              <!-- Arrow -->
              <path d="M120,32 L120,46 M115,41 L120,46 L125,41" stroke="#EF4444" stroke-width="1.8" fill="none"/>
              <!-- Mutated strand -->
              <text x="12" y="62" font-size="8" font-weight="700" fill="#DC2626">${isImmersion ? 'Mutant:' : 'Đột biến:'}</text>
              <text x="62" y="62" font-family="monospace" font-size="9" font-weight="800" fill="#DC2626">[A T <tspan fill="#EA580C" font-weight="900">+C</tspan>] [G C A] [T G C] ...</text>
              <!-- Reading frame label -->
              <rect x="8" y="74" width="224" height="18" rx="4" fill="#FEF2F2" stroke="#FCA5A5"/>
              <text x="120" y="86" text-anchor="middle" font-size="7.5" font-weight="800" fill="#B91C1C">
                ${isImmersion ? 'Reading Frame: SHIFTED (+1 FRAMESHIFT)' : 'Khung đọc: BỊ LỆCH (+1 FRAMESHIFT)'}
              </text>
            </svg>

            <ul style="margin:0; padding-left:18px; font-size:12px; color:#334155; line-height:1.55; flex-grow:1;">
              ${isImmersion ? `
                <li><strong>Frameshift (+1):</strong> Shifts the entire triplet reading frame downstream.</li>
                <li>Completely transforms every amino acid residue after the mutation point.</li>
                <li>Frequently generates premature STOP codons, destroying protein function.</li>
              ` : (isBridge ? `
                <li><strong>Frameshift (+1):</strong> Làm lệch khung đọc bộ ba từ điểm đột biến.</li>
                <li>Toàn bộ amino acid phía sau bị biến đổi cấu trúc và mất chức năng.</li>
                <li>Thường làm xuất hiện mã kết thúc sớm hoặc làm chuỗi protein vô nghĩa.</li>
              ` : `
                <li><strong>Frameshift (+1):</strong> Shifts triplet reading frame from insertion site (Lệch khung).</li>
                <li>Alters all downstream amino acids (Biến đổi mọi amino acid phía sau).</li>
                <li>Often creates early stop codons causing loss of function (Mất chức năng).</li>
              `)}
            </ul>
          </div>

          <!-- Column 3: Nucleotide Deletion -->
          <div style="background:#FFFFFF; border:1.5px solid #FCA5A5; border-radius:12px; padding:16px; box-shadow:0 4px 6px -1px rgba(0,0,0,0.06); display:flex; flex-direction:column; box-sizing:border-box; height:100%; min-height:380px;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:12px;">
              <span style="background:#FEE2E2; color:#991B1B; font-size:12px; font-weight:900; width:26px; height:26px; border-radius:50%; display:inline-flex; align-items:center; justify-content:center; flex-shrink:0;">3</span>
              <div>
                <h3 style="margin:0; font-size:15px; font-weight:900; color:#991B1B;">DELETION</h3>
                <span style="font-size:11px; font-weight:700; color:#EF4444;">
                  ${isImmersion ? 'Single base deletion' : (isBridge ? 'Mất 1 cặp nucleotide' : 'Base deletion · Mất 1 cặp')}
                </span>
              </div>
            </div>

            <!-- SVG Diagram for Deletion -->
            <svg viewBox="0 0 240 100" style="width:100%; height:110px; max-height:110px; display:block; margin-bottom:12px; flex-shrink:0;">
              <rect x="2" y="2" width="236" height="96" rx="8" fill="#F8FAFC" stroke="#E2E8F0"/>
              <!-- Normal strand -->
              <text x="12" y="22" font-size="8" font-weight="700" fill="#64748B">${isImmersion ? 'Wild:' : 'Gốc (Wild):'}</text>
              <text x="62" y="22" font-family="monospace" font-size="9" font-weight="800" fill="#1E40AF">[A T G] [C A T] [G C C]</text>
              <!-- Arrow -->
              <path d="M120,32 L120,46 M115,41 L120,46 L125,41" stroke="#EF4444" stroke-width="1.8" fill="none"/>
              <!-- Mutated strand -->
              <text x="12" y="62" font-size="8" font-weight="700" fill="#DC2626">${isImmersion ? 'Mutant:' : 'Đột biến:'}</text>
              <text x="62" y="62" font-family="monospace" font-size="9" font-weight="800" fill="#DC2626">[A T <tspan fill="#94A3B8" text-decoration="line-through">G</tspan>] [C A T] → [A T C] ...</text>
              <!-- Reading frame label -->
              <rect x="8" y="74" width="224" height="18" rx="4" fill="#FEF2F2" stroke="#FCA5A5"/>
              <text x="120" y="86" text-anchor="middle" font-size="7.5" font-weight="800" fill="#B91C1C">
                ${isImmersion ? 'Reading Frame: SHIFTED (-1 FRAMESHIFT)' : 'Khung đọc: BỊ LỆCH (-1 FRAMESHIFT)'}
              </text>
            </svg>

            <ul style="margin:0; padding-left:18px; font-size:12px; color:#334155; line-height:1.55; flex-grow:1;">
              ${isImmersion ? `
                <li><strong>Frameshift (-1):</strong> Missing one base shifts adjacent triplets backwards.</li>
                <li>Radically reshuffles the downstream amino acid sequence from deletion site.</li>
                <li>Renders structural proteins or enzymes biologically inactive.</li>
              ` : (isBridge ? `
                <li><strong>Frameshift (-1):</strong> Thiếu 1 nucleotide kéo dồn các nucleotide tiếp theo.</li>
                <li>Thay đổi hoàn toàn trình tự chuỗi polypeptide từ điểm mất.</li>
                <li>Làm mất hoạt tính sinh học của protein cấu trúc hoặc enzyme.</li>
              ` : `
                <li><strong>Frameshift (-1):</strong> Missing 1 base shifts adjacent triplets backwards (Lệch khung -1).</li>
                <li>Reshuffles downstream polypeptide sequence (Thay đổi hoàn toàn chuỗi polypeptide).</li>
                <li>Causes total loss of biological activity in enzymes (Làm mất hoạt tính sinh học).</li>
              `)}
            </ul>
          </div>
        </div>

        <!-- Science Guardrail Callout Note: Guaranteed clearance below all cards -->
        <div style="clear:both; margin-top:24px; background:#F0FDF4; border:1px solid #86EFAC; border-radius:10px; padding:14px 18px; box-sizing:border-box;">
          <strong style="color:#166534; font-size:12px; text-transform:uppercase;">
            ${isImmersion ? '💡 3-BASE MULTIPLES RULE (NO FRAMESHIFT):' : '💡 QUY TẮC BỘ BA ĐẶC BIỆT (3-BASE MULTIPLES):'}
          </strong>
          <p style="margin:6px 0 0; font-size:12px; color:#14532D; line-height:1.55;">
            ${isImmersion
              ? 'If an insertion or deletion involves <strong>exactly 3 base pairs</strong> (or multiples of 3), the downstream triplet reading frame is <strong>NOT SHIFTED</strong>. This mutation simply inserts or deletes intact amino acid residues from the polypeptide chain without altering the remaining sequence.'
              : (isBridge
                ? 'Nếu đột biến <strong>thêm hoặc mất đúng 3 cặp nucleotide</strong> (hoặc bội số của 3), khung đọc của các bộ ba phía sau <strong>KHÔNG BỊ LỆCH</strong>. Đột biến này chỉ thêm hoặc bớt đúng 1 amino acid tương ứng vào chuỗi polypeptide mà không làm xáo trộn các amino acid còn lại.'
                : 'Adding or deleting multiples of 3 base pairs preserves the downstream reading frame. Nếu đột biến <strong>thêm hoặc mất đúng 3 cặp nucleotide</strong>, khung đọc phía sau <strong>KHÔNG BỊ LỆCH</strong> mà chỉ thêm hoặc bớt đúng 1 amino acid tương ứng.')}
          </p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 4. STAGE 4: CAUSES, MECHANISMS & ROLES (renderStage4Visual / renderMechanism2)
  // ==========================================================================
  function renderStage4Visual(topicId) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    var headerTitle = isImmersion
      ? 'Mutagenic Mechanisms: Base Tautomerism, 5-BU & UV Radiation'
      : (isBridge ? 'Mutagenic Mechanisms · Cơ chế phân tử gây đột biến gene' : 'Mutagenic Mechanisms: Base Tautomerism, 5-BU & UV Radiation');
    var headerSubtitle = isImmersion
      ? 'Molecular mechanisms inducing point mutations during replication'
      : (isBridge ? 'Hỗ biến base, 5-Bromouracil (5-BU) & Tia cực tím (UV)' : 'Hỗ biến base, 5-Bromouracil (5-BU) & Tia cực tím (UV)');
    var headerSummary = isImmersion
      ? 'Gene mutations occur spontaneously through rare tautomeric base shifts or are induced by physical agents (UV rays forming thymine dimers) and chemical mutagens (5-BU inducing A-T to G-C substitutions through 3 successive DNA replication cycles).'
      : (isBridge
        ? 'Đột biến gene phát sinh tự phát do các base dạng hiếm (hỗ biến) bắt cặp sai trong tái bản, hoặc do tác nhân vật lý (tia UV làm dính 2 thymine kế nhau tạo dimer thymine) và tác nhân hóa học (5-BU là chất đồng đẳng của thymine gây thay thế cặp A-T thành G-C qua 3 chu kỳ nhân đôi).'
        : 'Gene mutations arise spontaneously via rare tautomeric shifts (hỗ biến base) or are induced by mutagens: physical (UV forming thymine dimers) and chemical (5-BU inducing A-T to G-C transitions through 3 replication rounds).');

    return `
      <div class="mutation-mechanisms-container" style="max-width:860px; margin:0 auto; padding:16px; box-sizing:border-box;">
        <!-- Header summary pill -->
        <div style="background:#FFF7ED; border:1.5px solid #FDBA74; border-radius:12px; padding:14px 18px; margin-bottom:20px; box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px;">
            <div>
              <span style="font-size:11px; font-weight:800; color:#EA580C; text-transform:uppercase; letter-spacing:0.5px;">
                ${isImmersion ? 'MOLECULAR MUTAGENIC PATHWAYS' : 'MUTAGENIC MECHANISMS · CƠ CHẾ PHÂN TỬ GÂY ĐỘT BIẾN'}
              </span>
              <h2 style="margin:4px 0 0; font-size:18px; font-weight:900; color:#9A3412;">${headerTitle}</h2>
              ${!isImmersion ? `<div style="font-size:12px; font-weight:700; color:#C2410C; margin-top:2px;">${headerSubtitle}</div>` : ''}
            </div>
            <span style="background:#EA580C; color:#FFFFFF; font-size:11px; font-weight:800; padding:4px 12px; border-radius:16px;">
              ${isImmersion ? 'Textbook Biology 12 · pp. 24–25' : 'SGK Sinh học 12 — pp. 24–25'}
            </span>
          </div>
          <p style="margin:8px 0 0; font-size:13px; color:#7C2D12; line-height:1.5;">
            ${headerSummary}
          </p>
        </div>

        <!-- Mechanism 1: 5-BU 3-Round Replication Cycle (Core SGK Model) -->
        <div style="background:#FFFFFF; border:1.5px solid #FED7AA; border-radius:12px; padding:18px; margin-bottom:20px; box-shadow:0 4px 6px -1px rgba(0,0,0,0.06); box-sizing:border-box;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px; flex-wrap:wrap; gap:8px;">
            <h3 style="margin:0; font-size:15px; font-weight:900; color:#9A3412;">
              ${isImmersion
                ? '5-BROMOURACIL (5-BU) MECHANISM: A–T → G–C TRANSITION'
                : (isBridge ? 'CƠ CHẾ TÁC ĐỘNG CỦA 5-BROMOURACIL (5-BU): A–T → G–C' : '5-BU MUTAGENESIS MECHANISM: A–T → G–C (3 Chu kỳ nhân đôi)')}
            </h3>
            <span style="background:#FFEDD5; color:#9A3412; font-size:11px; font-weight:800; padding:3px 10px; border-radius:12px;">
              ${isImmersion ? '3 REPLICATION ROUNDS' : '3 CHU KỲ NHÂN ĐÔI'}
            </span>
          </div>

          <!-- SVG Step-by-Step 5-BU Cycle -->
          <svg viewBox="0 0 680 160" style="width:100%; height:auto; display:block; margin:0 auto;" role="img" aria-label="5-BU Replication Cycle A-T to G-C">
            <defs>
              <linearGradient id="stepBoxNorm" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#EFF6FF"/>
                <stop offset="100%" stop-color="#DBEAFE"/>
              </linearGradient>
              <linearGradient id="stepBox5bu" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FEF3C7"/>
                <stop offset="100%" stop-color="#FDE68A"/>
              </linearGradient>
              <linearGradient id="stepBoxMut" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FEE2E2"/>
                <stop offset="100%" stop-color="#FECDD3"/>
              </linearGradient>
            </defs>

            <!-- Original Pair: A - T -->
            <g transform="translate(16, 20)">
              <rect x="0" y="0" width="110" height="90" rx="8" fill="url(#stepBoxNorm)" stroke="#93C5FD" stroke-width="1.5"/>
              <text x="55" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#1E40AF">
                ${isImmersion ? 'ORIGINAL PAIR' : 'CẶP BAN ĐẦU'}
              </text>
              <circle cx="35" cy="50" r="14" fill="#3B82F6"/>
              <text x="35" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">A</text>
              <line x1="51" y1="47" x2="59" y2="47" stroke="#64748B" stroke-width="2"/>
              <line x1="51" y1="53" x2="59" y2="53" stroke="#64748B" stroke-width="2"/>
              <circle cx="75" cy="50" r="14" fill="#10B981"/>
              <text x="75" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">T</text>
              <text x="55" y="80" text-anchor="middle" font-size="8" font-weight="700" fill="#2563EB">
                ${isImmersion ? 'Wild-type DNA' : 'Gen tiền đột biến'}
              </text>
            </g>

            <!-- Arrow 1: Nhân đôi lần 1 (5-BU bám vào mạch A) -->
            <g transform="translate(132, 50)">
              <path d="M0,15 L40,15 M32,8 L40,15 L32,22" stroke="#EA580C" stroke-width="2" fill="none"/>
              <text x="20" y="6" text-anchor="middle" font-size="7.5" font-weight="800" fill="#C2410C">
                ${isImmersion ? 'Round 1' : 'Nhân đôi 1'}
              </text>
              <text x="20" y="32" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">+ 5-BU</text>
            </g>

            <!-- Step 2: A - 5BU -->
            <g transform="translate(180, 20)">
              <rect x="0" y="0" width="110" height="90" rx="8" fill="url(#stepBox5bu)" stroke="#FCD34D" stroke-width="1.5"/>
              <text x="55" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#92400E">
                ${isImmersion ? 'ROUND 1 RESULT' : 'KẾT QUẢ LẦN 1'}
              </text>
              <circle cx="35" cy="50" r="14" fill="#3B82F6"/>
              <text x="35" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">A</text>
              <line x1="51" y1="47" x2="59" y2="47" stroke="#64748B" stroke-width="2"/>
              <line x1="51" y1="53" x2="59" y2="53" stroke="#64748B" stroke-width="2"/>
              <circle cx="75" cy="50" r="14" fill="#F59E0B"/>
              <text x="75" y="54" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">5BU</text>
              <text x="55" y="80" text-anchor="middle" font-size="8" font-weight="800" fill="#B45309">
                ${isImmersion ? '5-BU pairs with A' : '5-BU bắt cặp với A'}
              </text>
            </g>

            <!-- Arrow 2: Nhân đôi lần 2 (5-BU hỗ biến bắt cặp nhầm với G) -->
            <g transform="translate(296, 50)">
              <path d="M0,15 L40,15 M32,8 L40,15 L32,22" stroke="#EA580C" stroke-width="2" fill="none"/>
              <text x="20" y="6" text-anchor="middle" font-size="7.5" font-weight="800" fill="#C2410C">
                ${isImmersion ? 'Round 2' : 'Nhân đôi 2'}
              </text>
              <text x="20" y="32" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">
                ${isImmersion ? 'Rare form' : 'Dạng hiếm'}
              </text>
            </g>

            <!-- Step 3: G - 5BU -->
            <g transform="translate(344, 20)">
              <rect x="0" y="0" width="110" height="90" rx="8" fill="url(#stepBox5bu)" stroke="#F59E0B" stroke-width="1.5"/>
              <text x="55" y="20" text-anchor="middle" font-size="9" font-weight="800" fill="#92400E">
                ${isImmersion ? 'ROUND 2 RESULT' : 'KẾT QUẢ LẦN 2'}
              </text>
              <circle cx="35" cy="50" r="14" fill="#8B5CF6"/>
              <text x="35" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">G</text>
              <line x1="51" y1="44" x2="59" y2="44" stroke="#64748B" stroke-width="1.8"/>
              <line x1="51" y1="50" x2="59" y2="50" stroke="#64748B" stroke-width="1.8"/>
              <line x1="51" y1="56" x2="59" y2="56" stroke="#64748B" stroke-width="1.8"/>
              <circle cx="75" cy="50" r="14" fill="#F59E0B"/>
              <text x="75" y="54" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">5BU*</text>
              <text x="55" y="80" text-anchor="middle" font-size="8" font-weight="800" fill="#B45309">
                ${isImmersion ? '5-BU* pairs with G' : '5-BU* bắt cặp với G'}
              </text>
            </g>

            <!-- Arrow 3: Nhân đôi lần 3 (Mạch G tổng hợp mạch mới C -> G-C hoàn tất) -->
            <g transform="translate(460, 50)">
              <path d="M0,15 L40,15 M32,8 L40,15 L32,22" stroke="#DC2626" stroke-width="2.2" fill="none"/>
              <text x="20" y="6" text-anchor="middle" font-size="7.5" font-weight="800" fill="#B91C1C">
                ${isImmersion ? 'Round 3' : 'Nhân đôi 3'}
              </text>
              <text x="20" y="32" text-anchor="middle" font-size="7" font-weight="700" fill="#64748B">
                ${isImmersion ? 'Fixed mutation' : 'Cố định đột biến'}
              </text>
            </g>

            <!-- Step 4: G - C (Hoàn tất đột biến) -->
            <g transform="translate(508, 20)">
              <rect x="0" y="0" width="150" height="90" rx="8" fill="url(#stepBoxMut)" stroke="#F87171" stroke-width="2"/>
              <text x="75" y="20" text-anchor="middle" font-size="9" font-weight="900" fill="#991B1B">
                ${isImmersion ? 'MUTATION COMPLETED' : 'ĐỘT BIẾN HOÀN TẤT'}
              </text>
              <circle cx="50" cy="50" r="14" fill="#8B5CF6"/>
              <text x="50" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">G</text>
              <line x1="66" y1="44" x2="74" y2="44" stroke="#DC2626" stroke-width="1.8"/>
              <line x1="66" y1="50" x2="74" y2="50" stroke="#DC2626" stroke-width="1.8"/>
              <line x1="66" y1="56" x2="74" y2="56" stroke="#DC2626" stroke-width="1.8"/>
              <circle cx="90" cy="50" r="14" fill="#EC4899"/>
              <text x="90" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">C</text>
              <text x="75" y="80" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B91C1C">
                ${isImmersion ? 'A–T REPLACED BY G–C' : 'A–T ĐÃ THAY BẰNG G–C'}
              </text>
            </g>

            <!-- Bottom summary timeline bar -->
            <rect x="16" y="126" width="642" height="24" rx="6" fill="#F8FAFC" stroke="#E2E8F0"/>
            <text x="337" y="142" text-anchor="middle" font-size="8.5" font-weight="800" fill="#475569">
              ${isImmersion
                ? 'CORE MODEL: A–T  →  A–5BU  →  G–5BU*  →  G–C (Requires exactly 3 successive replication cycles to fix)'
                : 'SƠ ĐỒ CỐT LÕI: A–T  →  A–5BU  →  G–5BU*  →  G–C (Cần 3 lần nhân đôi DNA để cố định đột biến)'}
            </text>
          </svg>
        </div>

        <!-- Mechanism 2: UV Light & Thymine Dimer formation -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(340px, 1fr)); gap:16px;">
          <!-- Card UV -->
          <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:12px; padding:16px; box-sizing:border-box;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="background:#EDE9FE; color:#6D28D9; font-size:12px; font-weight:900; padding:3px 8px; border-radius:6px;">
                ${isImmersion ? 'PHYSICAL' : 'VẬT LÝ'}
              </span>
              <h4 style="margin:0; font-size:14px; font-weight:900; color:#4C1D95;">
                ${isImmersion ? 'Ultraviolet (UV) Radiation & Thymine Dimers' : 'Tia tử ngoại (UV) & Dimer Thymine'}
              </h4>
            </div>
            <p style="margin:0; font-size:12px; color:#475569; line-height:1.55;">
              ${isImmersion
                ? 'UV radiation excites adjacent thymine bases on the <strong>same DNA strand</strong> to form covalent cyclobutane rings known as <strong>thymine dimers (T=T)</strong>. This distorts the double helix backbone, causing replication arrest or error-prone translesion DNA synthesis.'
                : (isBridge
                  ? 'Tia UV kích hoạt liên kết cộng hóa trị giữa 2 phân tử Thymine đứng liền kề nhau trên <strong>cùng một mạch đơn</strong> tạo thành <strong>Dimer Thymine (T=T)</strong>. Làm biến dạng khung xoắn kép, khiến DNA polymerase đọc sai hoặc dừng nhân đôi.'
                  : 'UV radiation causes adjacent thymines on the same strand to bond into thymine dimers (Dimer Thymine). Biến dạng phân tử DNA, làm enzyme tái bản đọc sai hoặc ngừng sao chép.')}
            </p>
          </div>

          <!-- Card Base Tautomer -->
          <div style="background:#FFFFFF; border:1.5px solid #E2E8F0; border-radius:12px; padding:16px; box-sizing:border-box;">
            <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
              <span style="background:#FEF3C7; color:#92400E; font-size:12px; font-weight:900; padding:3px 8px; border-radius:6px;">
                ${isImmersion ? 'ENDOGENOUS' : 'NỘI SINH'}
              </span>
              <h4 style="margin:0; font-size:14px; font-weight:900; color:#78350F;">
                ${isImmersion ? 'Rare Tautomeric Base Shifts (G*)' : 'Hỗ biến base dạng hiếm (G*)'}
              </h4>
            </div>
            <p style="margin:0; font-size:12px; color:#475569; line-height:1.55;">
              ${isImmersion
                ? 'Nitrogenous bases transiently shift to rare tautomeric forms (e.g., enol or imine forms like G*). Rare G* forms anomalous hydrogen bonds with Thymine (G*–T). After two rounds of replication, the original <strong>G–C pair is converted into an A–T transition</strong>.'
                : (isBridge
                  ? 'Các base nitơ tồn tại ở dạng hỗ biến hiếm (ví dụ G* dạng enol hoặc imine) có vị trí liên kết hydrogen thay đổi, bắt cặp nhầm với Thymine (G*–T), sau 2 lần nhân đôi làm biến đổi cặp ban đầu <strong>G–C thành A–T</strong>.'
                  : 'Rare tautomers (hỗ biến base hiếm G*) pair abnormally with Thymine (G*–T). Sau 2 chu kỳ nhân đôi, cặp ban đầu <strong>G–C bị thay thế thành A–T</strong>.')}
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 5. STAGE 2: BIOLEXICON 14 2.5D TERM VISUAL MODELS
  // ==========================================================================
  function renderTermVisual(termKey, optionalMode) {
    var key = (termKey || '').toLowerCase();
    var rawMode = (typeof optionalMode === 'string' && (optionalMode === 'immersion' || optionalMode === 'bridge' || optionalMode === 'scaffold'))
      ? optionalMode
      : getLearningMode();
    var isImmersion = (rawMode || '').toLowerCase() === 'immersion';
    var showVi = !isImmersion;

    // Reusable gradient & shadow definitions
    var defs = `
      <defs>
        <linearGradient id="tvGradNorm" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#60A5FA"/>
          <stop offset="100%" stop-color="#1D4ED8"/>
        </linearGradient>
        <linearGradient id="tvGradMut" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FB923C"/>
          <stop offset="100%" stop-color="#DC2626"/>
        </linearGradient>
        <linearGradient id="tvGradAmber" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#FCD34D"/>
          <stop offset="100%" stop-color="#D97706"/>
        </linearGradient>
        <filter id="tvShadow" x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.2"/>
        </filter>
      </defs>
    `;

    switch (key) {
      case 'genemutation':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#9A3412">GENE MUTATION</text>
            <!-- Double Helix with Mutation point -->
            <path d="M30,55 Q65,30 100,55 T170,55" stroke="#3B82F6" stroke-width="3" fill="none"/>
            <path d="M30,55 Q65,80 100,55 T170,55" stroke="#1D4ED8" stroke-width="3" fill="none"/>
            <circle cx="100" cy="55" r="14" fill="url(#tvGradMut)" filter="url(#tvShadow)"/>
            <text x="100" y="59" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">Δ</text>
            ${showVi
              ? `<text x="100" y="90" text-anchor="middle" font-size="8" font-weight="800" fill="#EA580C">Biến đổi nucleotide</text>
                 <text x="100" y="104" text-anchor="middle" font-size="7" fill="#64748B">Tạo allele mới trong gene</text>`
              : `<text x="100" y="90" text-anchor="middle" font-size="8" font-weight="800" fill="#EA580C">Nucleotide Variation</text>
                 <text x="100" y="104" text-anchor="middle" font-size="7" fill="#64748B">Generates new alleles in gene</text>`}
          </svg>
        `;

      case 'pointmutation':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#1E40AF">POINT MUTATION</text>
            <g transform="translate(40, 42)">
              <rect x="0" y="0" width="120" height="40" rx="6" fill="#FFFFFF" stroke="#3B82F6" stroke-width="1.2"/>
              <text x="60" y="18" text-anchor="middle" font-size="8" font-weight="800" fill="#64748B">1 PAIR ONLY</text>
              <circle cx="60" cy="30" r="8" fill="#EF4444"/>
              <text x="60" y="34" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">1</text>
            </g>
            ${showVi
              ? `<text x="100" y="104" text-anchor="middle" font-size="8" font-weight="800" fill="#1D4ED8">Đột biến tại đúng 1 cặp nu</text>`
              : `<text x="100" y="104" text-anchor="middle" font-size="8" font-weight="800" fill="#1D4ED8">Alters Exactly 1 Base Pair</text>`}
          </svg>
        `;

      case 'substitution':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#047857">BASE-PAIR SUBSTITUTION</text>
            <g transform="translate(45, 45)">
              <circle cx="20" cy="20" r="14" fill="#3B82F6"/>
              <text x="20" y="25" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">A-T</text>
              <path d="M42,20 L68,20 M60,14 L68,20 L60,26" stroke="#EA580C" stroke-width="2" fill="none"/>
              <circle cx="90" cy="20" r="14" fill="#EF4444"/>
              <text x="90" y="25" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">G-C</text>
            </g>
            ${showVi
              ? `<text x="100" y="104" text-anchor="middle" font-size="7.5" font-weight="800" fill="#166534">Khung đọc không bị lệch</text>`
              : `<text x="100" y="104" text-anchor="middle" font-size="7.5" font-weight="800" fill="#166534">Reading Frame Preserved</text>`}
          </svg>
        `;

      case 'insertion':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#991B1B">NUCLEOTIDE INSERTION</text>
            <g transform="translate(30, 44)">
              <text x="30" y="22" font-family="monospace" font-size="12" font-weight="900" fill="#1E40AF">A - T</text>
              <circle cx="70" cy="18" r="12" fill="#10B981" filter="url(#tvShadow)"/>
              <text x="70" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">+C</text>
              <text x="110" y="22" font-family="monospace" font-size="12" font-weight="900" fill="#1E40AF">G - C</text>
            </g>
            ${showVi
              ? `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="900" fill="#DC2626">Lệch khung đọc (+1)</text>`
              : `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="900" fill="#DC2626">Frameshift Shift (+1)</text>`}
          </svg>
        `;

      case 'deletion':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#991B1B">NUCLEOTIDE DELETION</text>
            <g transform="translate(30, 44)">
              <text x="30" y="22" font-family="monospace" font-size="12" font-weight="900" fill="#1E40AF">A - T</text>
              <g transform="translate(70, 18)">
                <circle cx="0" cy="0" r="12" fill="#CBD5E1"/>
                <line x1="-8" y1="-8" x2="8" y2="8" stroke="#DC2626" stroke-width="2.5"/>
                <line x1="8" y1="-8" x2="-8" y2="8" stroke="#DC2626" stroke-width="2.5"/>
              </g>
              <text x="110" y="22" font-family="monospace" font-size="12" font-weight="900" fill="#1E40AF">G - C</text>
            </g>
            ${showVi
              ? `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="900" fill="#DC2626">Lệch khung đọc (-1)</text>`
              : `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="900" fill="#DC2626">Frameshift Shift (-1)</text>`}
          </svg>
        `;

      case 'readingframe':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#0F172A">READING FRAME</text>
            <!-- 3 Codon brackets -->
            <g transform="translate(25, 45)">
              <rect x="0" y="0" width="44" height="24" rx="4" fill="#DBEAFE" stroke="#3B82F6"/>
              <text x="22" y="16" text-anchor="middle" font-size="8" font-weight="900" fill="#1E40AF">AUG</text>
              <rect x="52" y="0" width="44" height="24" rx="4" fill="#DBEAFE" stroke="#3B82F6"/>
              <text x="74" y="16" text-anchor="middle" font-size="8" font-weight="900" fill="#1E40AF">GCC</text>
              <rect x="104" y="0" width="44" height="24" rx="4" fill="#DBEAFE" stroke="#3B82F6"/>
              <text x="126" y="16" text-anchor="middle" font-size="8" font-weight="900" fill="#1E40AF">UUA</text>
            </g>
            ${showVi
              ? `<text x="100" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#3B82F6">Khung đọc bộ ba (Triplet frame)</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Đọc liên tục, không gối lên nhau</text>`
              : `<text x="100" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#3B82F6">Triplet Reading Frame</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Continuous & Non-overlapping</text>`}
          </svg>
        `;

      case 'spontaneousmutation':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="8.5" font-weight="900" fill="#92400E">SPONTANEOUS MUTATION</text>
            <g transform="translate(60, 42)">
              <circle cx="20" cy="18" r="14" fill="#8B5CF6"/>
              <text x="20" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">G*</text>
              <text x="45" y="22" font-size="10" font-weight="900" fill="#B45309">⇄</text>
              <circle cx="68" cy="18" r="14" fill="#10B981"/>
              <text x="68" y="22" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">T</text>
            </g>
            ${showVi
              ? `<text x="100" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#B45309">Hỗ biến dạng hiếm</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Bắt cặp sai tự phát trong tế bào</text>`
              : `<text x="100" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#B45309">Rare Tautomeric Shift</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Spontaneous mispairing in vivo</text>`}
          </svg>
        `;

      case 'mutagen':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#991B1B">${showVi ? 'MUTAGEN (TÁC NHÂN)' : 'MUTAGEN'}</text>
            <g transform="translate(40, 40)">
              <!-- Warning symbol -->
              <polygon points="60,6 20,60 100,60" fill="#FBBF24" stroke="#D97706" stroke-width="2"/>
              <text x="60" y="48" text-anchor="middle" font-size="20" font-weight="900" fill="#78350F">!</text>
            </g>
            ${showVi
              ? `<text x="100" y="110" text-anchor="middle" font-size="8" font-weight="800" fill="#DC2626">Tác nhân gây đột biến</text>`
              : `<text x="100" y="110" text-anchor="middle" font-size="8" font-weight="800" fill="#DC2626">Mutation Inducing Agent</text>`}
          </svg>
        `;

      case 'physicalmutagen':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FAF5FF" stroke="#E9D5FF" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="8.5" font-weight="900" fill="#6B21A8">PHYSICAL MUTAGEN (UV)</text>
            <!-- UV Rays and Dimer -->
            <g transform="translate(45, 40)">
              <path d="M20,10 L35,28 L50,10 L65,28" stroke="#9333EA" stroke-width="2.5" fill="none"/>
              <rect x="30" y="32" width="22" height="18" rx="4" fill="#A855F7"/>
              <text x="41" y="44" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">T</text>
              <rect x="58" y="32" width="22" height="18" rx="4" fill="#A855F7"/>
              <text x="69" y="44" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">T</text>
              <line x1="52" y1="41" x2="58" y2="41" stroke="#EF4444" stroke-width="3"/>
            </g>
            ${showVi
              ? `<text x="100" y="106" text-anchor="middle" font-size="8" font-weight="800" fill="#7E22CE">Tia UV tạo dimer Thymine (T=T)</text>`
              : `<text x="100" y="106" text-anchor="middle" font-size="8" font-weight="800" fill="#7E22CE">UV Radiation Forms Thymine Dimer</text>`}
          </svg>
        `;

      case 'chemicalmutagen':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065F46">CHEMICAL MUTAGEN</text>
            <g transform="translate(70, 42)">
              <!-- Flask -->
              <path d="M20,8 L36,8 L36,20 L50,46 A6,6 0 0,1 44,54 L12,54 A6,6 0 0,1 6,46 L20,20 Z" fill="#34D399" stroke="#059669" stroke-width="2"/>
              <circle cx="28" cy="40" r="3" fill="#FFFFFF"/>
              <circle cx="34" cy="46" r="2" fill="#FFFFFF"/>
            </g>
            ${showVi
              ? `<text x="100" y="108" text-anchor="middle" font-size="8" font-weight="800" fill="#047857">Tác nhân hóa học (5-BU, EMS)</text>`
              : `<text x="100" y="108" text-anchor="middle" font-size="8" font-weight="800" fill="#047857">Chemical Mutagen (5-BU, EMS)</text>`}
          </svg>
        `;

      case 'biologicalmutagen':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FEF3C7" stroke="#FDE68A" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="8.5" font-weight="900" fill="#92400E">BIOLOGICAL MUTAGEN</text>
            <!-- Virus Icosahedron -->
            <g transform="translate(80, 40)">
              <polygon points="20,4 36,14 36,32 20,42 4,32 4,14" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
              <circle cx="20" cy="23" r="6" fill="#DC2626"/>
            </g>
            ${showVi
              ? `<text x="100" y="100" text-anchor="middle" font-size="8" font-weight="800" fill="#92400E">Tác nhân sinh học (Virus)</text>
                 <text x="100" y="112" text-anchor="middle" font-size="7" fill="#64748B">Gắn xen hệ gene vào DNA chủ</text>`
              : `<text x="100" y="100" text-anchor="middle" font-size="8" font-weight="800" fill="#92400E">Biological Mutagen (Virus)</text>
                 <text x="100" y="112" text-anchor="middle" font-size="7" fill="#64748B">Inserts viral genome into host DNA</text>`}
          </svg>
        `;

      case '5bu':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FFF7ED" stroke="#FDBA74" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#9A3412">5-BROMOURACIL (5-BU)</text>
            <g transform="translate(30, 42)">
              <rect x="0" y="0" width="60" height="34" rx="6" fill="#FDBA74" stroke="#EA580C"/>
              <text x="30" y="21" text-anchor="middle" font-size="9" font-weight="900" fill="#7C2D12">A – T</text>
              <path d="M68,17 L86,17 M80,12 L86,17 L80,22" stroke="#EA580C" stroke-width="2" fill="none"/>
              <rect x="94" y="0" width="60" height="34" rx="6" fill="#FECDD3" stroke="#DC2626"/>
              <text x="124" y="21" text-anchor="middle" font-size="9" font-weight="900" fill="#991B1B">G – C</text>
            </g>
            ${showVi
              ? `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="900" fill="#C2410C">A-T → G-C (qua 3 lần nhân đôi)</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Đồng đẳng của Thymine</text>`
              : `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="900" fill="#C2410C">A-T → G-C (via 3 replications)</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Thymine Base Analog</text>`}
          </svg>
        `;

      case 'replicationerror':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0F172A">REPLICATION ERROR</text>
            <!-- Mismatched base pair during replication -->
            <g transform="translate(45, 42)">
              <rect x="10" y="6" width="40" height="24" rx="4" fill="#3B82F6"/>
              <text x="30" y="22" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">DNA Pol</text>
              <text x="75" y="24" font-family="monospace" font-size="12" font-weight="900" fill="#DC2626">A ≠ C</text>
            </g>
            ${showVi
              ? `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="800" fill="#DC2626">Sai sót lắp ráp nucleotide</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Thoát khỏi cơ chế đọc sửa</text>`
              : `<text x="100" y="98" text-anchor="middle" font-size="8" font-weight="800" fill="#DC2626">Nucleotide Mismatch Error</text>
                 <text x="100" y="110" text-anchor="middle" font-size="7" fill="#64748B">Escapes proofreading mechanism</text>`}
          </svg>
        `;

      case 'allele':
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            ${defs}
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.5"/>
            <text x="100" y="28" text-anchor="middle" font-size="9" font-weight="900" fill="#1E40AF">${showVi ? 'ALLELE (DẠNG BIẾN THỂ)' : 'ALLELE (GENE VARIANT)'}</text>
            <!-- Homologous Chromosome loci -->
            <g transform="translate(50, 40)">
              <rect x="10" y="0" width="22" height="50" rx="11" fill="#93C5FD"/>
              <rect x="10" y="20" width="22" height="10" fill="#2563EB"/>
              <text x="21" y="28" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">A</text>

              <rect x="68" y="0" width="22" height="50" rx="11" fill="#FCA5A5"/>
              <rect x="68" y="20" width="22" height="10" fill="#DC2626"/>
              <text x="79" y="28" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">a</text>
            </g>
            ${showVi
              ? `<text x="100" y="104" text-anchor="middle" font-size="8" font-weight="800" fill="#1E40AF">Allele A trội vs allele a đột biến</text>`
              : `<text x="100" y="104" text-anchor="middle" font-size="8" font-weight="800" fill="#1E40AF">Dominant Allele A vs Mutant Allele a</text>`}
          </svg>
        `;

      default:
        return `
          <svg viewBox="0 0 200 130" width="100%" height="auto">
            <rect x="10" y="10" width="180" height="110" rx="10" fill="#FFF7ED" stroke="#FDBA74"/>
            <text x="100" y="65" text-anchor="middle" font-size="10" font-weight="900" fill="#EA580C">${termKey}</text>
          </svg>
        `;
    }
  }

  // ==========================================================================
  // EXPORT VISUAL PACKAGE & ATTACH TO WINDOW
  // ==========================================================================
  var GeneMutationVisuals = {
    renderHeroVisual: renderHeroVisual,
    renderDiscoverVisual: renderDiscoverVisual,
    renderStage3Visual: renderStage3Visual,
    renderStage4Visual: renderStage4Visual,
    renderMechanism1: renderStage3Visual, // Canonical Topic Shell Alias
    renderMechanism2: renderStage4Visual, // Canonical Topic Shell Alias
    renderTermVisual: renderTermVisual
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneMutationVisuals = GeneMutationVisuals;
    window.BIOBRIDGE_TOPIC_GENE_MUTATION_VISUALS = GeneMutationVisuals;
  }
})();
