// ==========================================================================
// BIOBRIDGE — TOPIC 10: MENDELIAN GENETICS (HỌC THUYẾT DI TRUYỀN CỦA MENDEL)
// COMPREHENSIVE 2.5D VISUAL ENGINE
// Includes: Hero Visual, Discover 3D Setup, Stage 3 Law of Segregation, Stage 4 Law of Independent Assortment, 18 BioLexicon 460x180 Term Models
// Science Alignment: SGK Sinh học 12 — Bài 8: Học thuyết di truyền của Mendel (pp. 40–45)
// Constitutional Quality Lock Compliant: Zero Fallback, Anti-A-Bias, Flexbox Anti-Collision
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

  var SVG_DEFS = `
    <defs>
      <linearGradient id="mgHeroBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#064E3B" />
        <stop offset="100%" stop-color="#022C22" />
      </linearGradient>
      <linearGradient id="mgPeaYellow" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FBBF24" />
        <stop offset="100%" stop-color="#D97706" />
      </linearGradient>
      <linearGradient id="mgPeaGreen" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#34D399" />
        <stop offset="100%" stop-color="#059669" />
      </linearGradient>
      <linearGradient id="mgFlowerPurple" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#A855F7" />
        <stop offset="100%" stop-color="#6B21A8" />
      </linearGradient>
      <linearGradient id="mgFlowerWhite" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F8FAFC" />
        <stop offset="100%" stop-color="#CBD5E1" />
      </linearGradient>
      <filter id="mgDropShadow" x="-10%" y="-10%" width="120%" height="120%">
        <feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-color="#000000" flood-opacity="0.3" />
      </filter>
    </defs>
  `;

  // ==========================================================================
  // 1. HERO VISUAL (340 x 210)
  // ==========================================================================
  function renderHeroVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    return `
      <svg viewBox="0 0 340 210" width="100%" height="auto" style="display:block; max-width:320px; margin:0 auto;" role="img" aria-label="Mendelian Genetics Hero">
        ${SVG_DEFS}
        <rect x="4" y="4" width="332" height="202" rx="14" fill="url(#mgHeroBg)" stroke="#10B981" stroke-width="1.5" />

        <!-- Title Pill -->
        <g transform="translate(20, 16)">
          <rect x="0" y="0" width="300" height="24" rx="6" fill="#065F46" stroke="#34D399" stroke-width="1" />
          <text x="150" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#A7F3D0" letter-spacing="0.5">
            ${isImmersion ? 'MENDELIAN INHERITANCE · 3:1 & 9:3:3:1' : 'QUY LUẬT DI TRUYỀN MENDEL · 3:1 & 9:3:3:1'}
          </text>
        </g>

        <!-- Monohybrid 3:1 Branch Left -->
        <g transform="translate(25, 52)">
          <rect x="0" y="0" width="135" height="130" rx="8" fill="#042F2E" stroke="#0D9488" stroke-width="1" />
          <text x="67" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#5EEAD4">Monohybrid (1-Trait)</text>
          
          <!-- P: Purple AA x White aa -->
          <circle cx="35" cy="40" r="14" fill="url(#mgFlowerPurple)" stroke="#E9D5FF" stroke-width="1.2" />
          <text x="35" y="44" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">AA</text>
          <text x="67" y="44" text-anchor="middle" font-size="12" font-weight="900" fill="#5EEAD4">×</text>
          <circle cx="100" cy="40" r="14" fill="url(#mgFlowerWhite)" stroke="#94A3B8" stroke-width="1.2" />
          <text x="100" y="44" text-anchor="middle" font-size="9" font-weight="900" fill="#1E293B">aa</text>

          <!-- F1: Aa -->
          <path d="M 67 56 L 67 68" stroke="#34D399" stroke-width="1.5" />
          <rect x="25" y="70" width="85" height="22" rx="4" fill="#065F46" stroke="#10B981" />
          <text x="67" y="85" text-anchor="middle" font-size="10" font-weight="800" fill="#FFF">F1: 100% Aa (Purple)</text>

          <!-- F2: 3:1 -->
          <text x="67" y="112" text-anchor="middle" font-size="11" font-weight="900" fill="#FDE047">F2 Ratio: 3 Purple : 1 White</text>
        </g>

        <!-- Dihybrid 9:3:3:1 Branch Right -->
        <g transform="translate(180, 52)">
          <rect x="0" y="0" width="135" height="130" rx="8" fill="#042F2E" stroke="#0D9488" stroke-width="1" />
          <text x="67" y="18" text-anchor="middle" font-size="11" font-weight="800" fill="#5EEAD4">Dihybrid (2-Traits)</text>
          
          <!-- 4 Phenotypes Icons -->
          <circle cx="30" cy="45" r="12" fill="url(#mgPeaYellow)" stroke="#FDE68A" stroke-width="1" />
          <circle cx="60" cy="45" r="12" fill="url(#mgPeaYellow)" stroke="#FDE68A" stroke-width="1" stroke-dasharray="2,2" />
          <circle cx="85" cy="45" r="12" fill="url(#mgPeaGreen)" stroke="#A7F3D0" stroke-width="1" />
          <circle cx="110" cy="45" r="12" fill="url(#mgPeaGreen)" stroke="#A7F3D0" stroke-width="1" stroke-dasharray="2,2" />

          <!-- Numbers -->
          <text x="30" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#FBBF24">9</text>
          <text x="60" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#FBBF24">3</text>
          <text x="85" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">3</text>
          <text x="110" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">1</text>

          <rect x="10" y="85" width="115" height="32" rx="4" fill="#064E3B" stroke="#059669" />
          <text x="67" y="100" text-anchor="middle" font-size="9" font-weight="700" fill="#CBD5E1">AaBb Self-Cross</text>
          <text x="67" y="112" text-anchor="middle" font-size="9.5" font-weight="800" fill="#A7F3D0">16-Box Punnett Grid</text>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // 2. DISCOVER VISUAL (340 x 280)
  // ==========================================================================
  function renderDiscoverVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    return `
      <svg viewBox="0 0 340 280" width="100%" height="auto" style="display:block; max-width:340px; margin:0 auto;" role="img" aria-label="Mendelian Discovery Model">
        ${SVG_DEFS}
        <rect x="4" y="4" width="332" height="272" rx="14" fill="#022C22" stroke="#059669" stroke-width="1.5" />

        <!-- Header Banner -->
        <rect x="20" y="16" width="300" height="28" rx="6" fill="#064E3B" stroke="#10B981" />
        <text x="170" y="34" text-anchor="middle" font-size="11" font-weight="900" fill="#A7F3D0">
          ${isImmersion ? 'MENDEL’S EXPERIMENTAL HYBRIDIZATION METHOD' : 'PHƯƠNG PHÁP LAI GIỐNG THỰC NGHIỆM CỦA MENDEL'}
        </text>

        <!-- 3 Step Progression -->
        <!-- Step 1: Pure-breeding parents -->
        <g transform="translate(25, 58)">
          <rect x="0" y="0" width="290" height="54" rx="6" fill="#042F2E" stroke="#0D9488" />
          <circle cx="28" cy="27" r="16" fill="url(#mgFlowerPurple)" stroke="#DDD6FE" stroke-width="1.5" />
          <text x="28" y="31" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">P₁</text>
          <text x="56" y="22" font-size="11.5" font-weight="800" fill="#F8FAFC">${isImmersion ? 'Step 1: Pure Lines' : (isBridge ? 'Step 1: Pure Lines (Dòng thuần chủng)' : 'Step 1: Pure Lines')}</text>
          <text x="56" y="38" font-size="10.5" fill="#94A3B8">Purple (AA) × White (aa) pea plants</text>
        </g>

        <!-- Step 2: F1 Generation -->
        <g transform="translate(25, 122)">
          <rect x="0" y="0" width="290" height="54" rx="6" fill="#042F2E" stroke="#0D9488" />
          <circle cx="28" cy="27" r="16" fill="url(#mgFlowerPurple)" stroke="#DDD6FE" stroke-width="1.5" />
          <text x="28" y="31" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">F₁</text>
          <text x="56" y="22" font-size="11.5" font-weight="800" fill="#F8FAFC">Step 2: 100% Dominant Hybrids (F₁)</text>
          <text x="56" y="38" font-size="10.5" fill="#94A3B8">All Aa (Purple); recessive white trait masked</text>
        </g>

        <!-- Step 3: F2 Generation -->
        <g transform="translate(25, 186)">
          <rect x="0" y="0" width="290" height="74" rx="6" fill="#064E3B" stroke="#10B981" />
          <circle cx="28" cy="37" r="16" fill="url(#mgPeaYellow)" stroke="#FDE68A" stroke-width="1.5" />
          <text x="28" y="41" text-anchor="middle" font-size="9" font-weight="900" fill="#1E293B">F₂</text>
          <text x="56" y="22" font-size="11.5" font-weight="800" fill="#FDE047">Step 3: F₂ Segregation &amp; 3:1 Ratio</text>
          <text x="56" y="40" font-size="10.5" fill="#A7F3D0">3/4 Purple (1 AA : 2 Aa) and 1/4 White (aa)</text>
          <text x="56" y="58" font-size="10" font-weight="700" fill="#38BDF8">Mathematical validation: Alleles stay intact</text>
        </g>
      </svg>
    `;
  }

  // ==========================================================================
  // 3. STAGE 3: LAW OF SEGREGATION (QUY LUẬT PHÂN LI)
  // ==========================================================================
  function renderStage3Visual(modeOrTopic) {
    var mode = resolveLearningMode(modeOrTopic);
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    return `
      <div class="mechanism-container" style="display:flex; flex-direction:column; gap:20px; box-sizing:border-box; width:100%;">
        <!-- Header Banner Card -->
        <div style="background:#0F172A; border:1.5px solid #10B981; border-radius:12px; padding:22px; color:#F8FAFC; box-shadow:0 4px 14px rgba(0,0,0,0.25);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <span style="background:#064E3B; color:#34D399; font-size:11.5px; font-weight:800; padding:5px 12px; border-radius:12px; border:1px solid #059669; letter-spacing:0.5px;">
              ${isImmersion ? 'STAGE 3 · LAW OF SEGREGATION' : (isBridge ? 'STAGE 3 · LAW OF SEGREGATION (QUY LUẬT PHÂN LI)' : 'STAGE 3 · LAW OF SEGREGATION')}
            </span>
            <span style="font-size:12.5px; color:#A7F3D0; font-weight:700;">
              ${isImmersion ? 'Monohybrid Cross (3:1) & Cellular Meiotic Mechanism' : (isBridge ? 'Lai 1 cặp tính trạng (3:1) & Cơ sở tế bào học ở giảm phân' : 'Monohybrid Cross (3:1) & Meiotic Basis')}
            </span>
          </div>

          <h3 style="margin:0 0 10px 0; font-size:20px; color:#34D399; font-weight:800;">
            ${isImmersion ? 'Mendel’s First Law: Allele Segregation in Meiosis' : (isBridge ? 'Quy luật Phân li: Sự phân li của cặp allele trong Giảm phân I' : 'Allele Segregation During Meiosis I')}
          </h3>
          <p style="margin:0; font-size:14px; color:#CBD5E1; line-height:1.6;">
            ${isImmersion
              ? 'Each diploid individual carries a pair of hereditary alleles for each character. During gamete formation in Anaphase I, homologous chromosomes separate, delivering exactly one allele of the pair into each haploid gamete with equal 50% probability.'
              : (isBridge
                ? 'Mỗi cơ thể lưỡng bội mang 1 cặp allele quy định tính trạng. Trong phát sinh giao tử ở kì sau I của giảm phân, cặp nhiễm sắc thể tương đồng phân li kéo theo các allele phân li đồng đều về các giao tử (50% A : 50% a).'
                : 'Each diploid individual carries a pair of alleles. In Anaphase I, homologous chromosomes separate so alleles segregate equally (Mỗi cơ thể mang 1 cặp allele; trong giảm phân các allele phân li đồng đều về giao tử).')}
          </p>
        </div>

        <!-- 3-Column Comparative Visual Cards (Flex Grid Anti-Collision) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:18px;">
          <!-- Pillar 1: Mendel's Monohybrid Cross -->
          <div style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#0F172A; border:1.5px solid #0D9488; border-radius:12px; padding:18px; min-height:460px; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#042F2E; color:#2DD4BF; font-weight:900; font-size:13px; border:1px solid #14B8A6;">1</span>
              <div>
                <strong style="font-size:15px; color:#F8FAFC; display:block;">
                  ${isImmersion ? 'Mendel’s Cross: P → F₁ → F₂' : (isBridge ? 'Thực nghiệm Lai 1 tính trạng (P → F₁ → F₂)' : 'Mendel’s Cross: P → F₁ → F₂')}
                </strong>
                <span style="font-size:11.5px; color:#2DD4BF; font-weight:700;">
                  ${isImmersion ? 'Complete dominance & 3:1 ratio' : (isBridge ? 'Tính trội hoàn toàn & tỉ lệ 3:1' : 'Complete dominance & 3:1 ratio')}
                </span>
              </div>
            </div>

            <!-- SVG Schematic Pillar 1 -->
            <svg viewBox="0 0 320 140" style="width:100%; height:130px; max-height:130px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="140" rx="8" fill="#022C22" stroke="#059669" stroke-width="1.2" />
              <!-- P -->
              <text x="25" y="28" font-size="11" font-weight="900" fill="#34D399">P:</text>
              <circle cx="65" cy="24" r="14" fill="url(#mgFlowerPurple)" stroke="#FFF" stroke-width="1.2" />
              <text x="65" y="28" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">AA</text>
              <text x="95" y="28" font-size="12" font-weight="900" fill="#A7F3D0">×</text>
              <circle cx="125" cy="24" r="14" fill="url(#mgFlowerWhite)" stroke="#CBD5E1" stroke-width="1.2" />
              <text x="125" y="28" text-anchor="middle" font-size="10" font-weight="900" fill="#1E293B">aa</text>
              <rect x="155" y="12" width="150" height="24" rx="4" fill="#042F2E" />
              <text x="230" y="28" text-anchor="middle" font-size="10" fill="#A7F3D0">${isImmersion ? 'Pure Lines' : (isBridge ? 'Pure Lines (Dòng thuần)' : 'Pure Lines')}</text>

              <!-- Arrow -->
              <path d="M 95 44 L 95 62" stroke="#10B981" stroke-width="2" marker-end="url(#arrow)" />

              <!-- F1 -->
              <text x="25" y="80" font-size="11" font-weight="900" fill="#38BDF8">F₁:</text>
              <circle cx="65" cy="76" r="15" fill="url(#mgFlowerPurple)" stroke="#38BDF8" stroke-width="1.5" />
              <text x="65" y="80" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">Aa</text>
              <rect x="95" y="64" width="210" height="24" rx="4" fill="#064E3B" />
              <text x="200" y="80" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFF">${isImmersion ? '100% Purple Flowers' : (isBridge ? '100% Purple (100% Hoa tím)' : '100% Purple Flowers')}</text>

              <!-- F2 -->
              <text x="25" y="122" font-size="11" font-weight="900" fill="#FDE047">F₂:</text>
              <rect x="55" y="105" width="250" height="26" rx="4" fill="#065F46" stroke="#34D399" />
              <text x="180" y="122" text-anchor="middle" font-size="11" font-weight="900" fill="#FEF08A">
                3/4 Purple (AA, Aa) : 1/4 White (aa) → 3:1
              </text>
            </svg>

            <!-- Key Takeaways Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#CBD5E1;">
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Particulate Nature' : (isBridge ? 'Bản chất hạt gián đoạn' : 'Particulate Nature')}:</strong>
                ${isImmersion ? 'Recessive allele a is not destroyed or blended in F1; it stays intact and re-emerges in F2.' : 'Allele lặn (a) không bị hòa lẫn hay mất đi ở F1 mà giữ nguyên vẹn bản chất để biểu hiện ở F2.'}
              </li>
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Historical Data' : (isBridge ? 'Số liệu thực nghiệm' : 'Historical Data')}:</strong>
                ${isImmersion ? 'Mendel counted 705 purple to 224 white flowers (3.15 : 1 ratio on 929 pea plants).' : 'Mendel đếm 705 hoa tím : 224 hoa trắng trên 929 cây đậu Hà Lan (tỉ lệ 3.15 : 1).'}
              </li>
            </ul>
          </div>

          <!-- Pillar 2: Cellular Basis in Anaphase I -->
          <div style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#0F172A; border:1.5px solid #3B82F6; border-radius:12px; padding:18px; min-height:460px; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#1E3A8A; color:#93C5FD; font-weight:900; font-size:13px; border:1px solid #3B82F6;">2</span>
              <div>
                <strong style="font-size:15px; color:#F8FAFC; display:block;">
                  ${isImmersion ? 'Cellular Basis: Meiosis I & II' : (isBridge ? 'Cơ sở tế bào học ở Giảm phân I & II' : 'Cellular Basis: Meiosis I & II')}
                </strong>
                <span style="font-size:11.5px; color:#60A5FA; font-weight:700;">
                  ${isImmersion ? 'Homolog separation pulling alleles' : (isBridge ? 'Sự phân li của cặp NST tương đồng' : 'Homolog separation pulling alleles')}
                </span>
              </div>
            </div>

            <!-- SVG Schematic Pillar 2 -->
            <svg viewBox="0 0 320 140" style="width:100%; height:130px; max-height:130px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="140" rx="8" fill="#022C22" stroke="#2563EB" stroke-width="1.2" />
              
              <!-- Cell boundary -->
              <ellipse cx="160" cy="70" rx="140" ry="60" fill="#0F172A" stroke="#38BDF8" stroke-dasharray="3,3" />
              <!-- Spindle fibers -->
              <line x1="40" y1="70" x2="130" y2="70" stroke="#F59E0B" stroke-dasharray="2,2" stroke-width="1.5" />
              <line x1="280" y1="70" x2="190" y2="70" stroke="#F59E0B" stroke-dasharray="2,2" stroke-width="1.5" />
              <circle cx="40" cy="70" r="5" fill="#F59E0B" />
              <circle cx="280" cy="70" r="5" fill="#F59E0B" />

              <!-- Left Chromosome Duplex A -->
              <rect x="110" y="38" width="16" height="64" rx="5" fill="#3B82F6" stroke="#93C5FD" stroke-width="1.2" />
              <circle cx="118" cy="70" r="4" fill="#FDE047" />
              <text x="118" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">A</text>
              <path d="M 90 70 L 70 70" stroke="#34D399" stroke-width="2" marker-end="url(#arrow)" />

              <!-- Right Chromosome Duplex a -->
              <rect x="194" y="38" width="16" height="64" rx="5" fill="#EC4899" stroke="#F472B6" stroke-width="1.2" />
              <circle cx="202" cy="70" r="4" fill="#FDE047" />
              <text x="202" y="55" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">a</text>
              <path d="M 230 70 L 250 70" stroke="#34D399" stroke-width="2" marker-end="url(#arrow)" />

              <!-- Badge below -->
              <rect x="50" y="112" width="220" height="22" rx="4" fill="#065F46" />
              <text x="160" y="127" text-anchor="middle" font-size="10.5" font-weight="800" fill="#A7F3D0">
                Anaphase I: 50% [A] : 50% [a]
              </text>
            </svg>

            <!-- Key Takeaways Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#CBD5E1;">
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Meiotic Vehicle' : (isBridge ? 'Cơ sở tế bào học' : 'Meiotic Vehicle')}:</strong>
                ${isImmersion ? 'Alleles reside at specific loci on homologous chromosomes; chromosome separation drives allele segregation.' : 'Mỗi gene nằm tại một locus trên NST; sự phân li của cặp NST tương đồng dẫn đến sự phân li của cặp allele.'}
              </li>
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Gamete Purity' : (isBridge ? 'Độ thuần khiết của giao tử' : 'Gamete Purity')}:</strong>
                ${isImmersion ? 'Each gamete is haploid (n) and contains only ONE allele of the pair (never both).' : 'Mỗi giao tử đơn bội (n) chỉ chứa duy nhất MỘT allele của cặp (không bao giờ chứa cả hai).'}
              </li>
            </ul>
          </div>

          <!-- Pillar 3: 2x2 Punnett Matrix & Mathematical Proof -->
          <div style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#0F172A; border:1.5px solid #F59E0B; border-radius:12px; padding:18px; min-height:460px; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#78350F; color:#FDE68A; font-weight:900; font-size:13px; border:1px solid #F59E0B;">3</span>
              <div>
                <strong style="font-size:15px; color:#F8FAFC; display:block;">
                  ${isImmersion ? '2×2 Punnett Matrix & Proof' : (isBridge ? 'Ma trận Punnett 2×2 & Chứng minh toán học' : '2×2 Punnett Matrix & Proof')}
                </strong>
                <span style="font-size:11.5px; color:#FBBF24; font-weight:700;">
                  ${isImmersion ? 'Random fertilization frequencies' : (isBridge ? 'Tần số thụ tinh ngẫu nhiên' : 'Random fertilization frequencies')}
                </span>
              </div>
            </div>

            <!-- SVG Schematic Pillar 3 -->
            <svg viewBox="0 0 320 140" style="width:100%; height:130px; max-height:130px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="140" rx="8" fill="#022C22" stroke="#CA8A04" stroke-width="1.2" />

              <!-- Punnett 2x2 Table -->
              <g transform="translate(60, 10)">
                <text x="25" y="18" text-anchor="middle" font-size="10.5" font-weight="900" fill="#93C5FD">1/2 A</text>
                <text x="75" y="18" text-anchor="middle" font-size="10.5" font-weight="900" fill="#F472B6">1/2 a</text>
                <text x="-15" y="48" font-size="10.5" font-weight="900" fill="#93C5FD">1/2 A</text>
                <text x="-15" y="88" font-size="10.5" font-weight="900" fill="#F472B6">1/2 a</text>

                <!-- Box 1,1 -->
                <rect x="0" y="24" width="48" height="38" rx="4" fill="#065F46" stroke="#10B981" />
                <text x="24" y="47" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">1/4 AA</text>

                <!-- Box 1,2 -->
                <rect x="52" y="24" width="48" height="38" rx="4" fill="#065F46" stroke="#10B981" />
                <text x="76" y="47" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">1/4 Aa</text>

                <!-- Box 2,1 -->
                <rect x="0" y="66" width="48" height="38" rx="4" fill="#065F46" stroke="#10B981" />
                <text x="24" y="89" text-anchor="middle" font-size="11" font-weight="900" fill="#FFF">1/4 Aa</text>

                <!-- Box 2,2 -->
                <rect x="52" y="66" width="48" height="38" rx="4" fill="#7F1D1D" stroke="#EF4444" />
                <text x="76" y="89" text-anchor="middle" font-size="11" font-weight="900" fill="#FECACA">1/4 aa</text>
              </g>

              <!-- Ratios summary right -->
              <g transform="translate(185, 20)">
                <rect x="0" y="0" width="125" height="95" rx="6" fill="#042F2E" stroke="#10B981" />
                <text x="62" y="22" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FDE047">Genotype (KG):</text>
                <text x="62" y="40" text-anchor="middle" font-size="10" font-weight="700" fill="#FFF">1 AA : 2 Aa : 1 aa</text>
                <line x1="10" y1="48" x2="115" y2="48" stroke="#065F46" />
                <text x="62" y="66" text-anchor="middle" font-size="10.5" font-weight="900" fill="#38BDF8">Phenotype (KH):</text>
                <text x="62" y="84" text-anchor="middle" font-size="11" font-weight="900" fill="#34D399">3 Purple : 1 White</text>
              </g>
            </svg>

            <!-- Key Takeaways Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#CBD5E1;">
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Genotype vs Phenotype' : (isBridge ? 'Tỉ lệ Kiểu gene vs Kiểu hình' : 'Genotype vs Phenotype')}:</strong>
                ${isImmersion ? 'Genotypic ratio 1 AA : 2 Aa : 1 aa (1:2:1) yields phenotypic ratio 3 Dominant : 1 Recessive (3:1).' : 'Tỉ lệ kiểu gene 1 AA : 2 Aa : 1 aa (1:2:1) quy định tỉ lệ kiểu hình 3 Trội : 1 Lặn (3:1).'}
              </li>
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Independent Fertilization' : (isBridge ? 'Thụ tinh độc lập' : 'Independent Fertilization')}:</strong>
                ${isImmersion ? 'Male and female gametes combine randomly (1/2 A + 1/2 a) × (1/2 A + 1/2 a).' : 'Giao tử đực và cái kết hợp ngẫu nhiên: (1/2 A + 1/2 a) × (1/2 A + 1/2 a).'}
              </li>
            </ul>
          </div>
        </div>

        <!-- Deep Science Callout & Misconception Alert Box -->
        <div style="background:#064E3B; border:1.5px solid #10B981; border-radius:10px; padding:16px 20px; box-sizing:border-box;">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
            <span style="font-size:18px;">💡</span>
            <strong style="color:#A7F3D0; font-size:14px; text-transform:uppercase; letter-spacing:0.5px;">
              ${isImmersion ? 'CRUCIAL SCIENTIFIC TAKEAWAY · LAW OF SEGREGATION' : 'ĐIỂM THEN CHỐT ÔN THI THPT · QUY LUẬT PHÂN LI MENDEL'}
            </strong>
          </div>
          <p style="margin:0; font-size:13.5px; color:#F0FDF4; line-height:1.6;">
            ${isImmersion
              ? 'Mendel did not know about chromosomes or DNA, yet his mathematical analysis perfectly predicted meiotic behavior. The law states that alleles segregate cleanly without altering one another. In heterozygotes (Aa), both alleles preserve their identity and segregate in equal numbers into gametes.'
              : (isBridge
                ? 'Mendel chưa biết về nhiễm sắc thể hay DNA, nhưng phương pháp toán học định lượng của ông đã tiên đoán chính xác hành vi giảm phân. Quy luật phân li khẳng định các allele phân li nguyên vẹn và độc lập, không hòa lẫn vào nhau. Trong cá thể dị hợp (Aa), cả hai allele đều giữ nguyên bản chất và phân li đồng đều về các giao tử (50% A : 50% a).'
                : 'Mendel mathematically predicted meiotic behavior: alleles segregate cleanly without altering one another, producing equal 1:1 gamete ratios (Các allele phân li nguyên vẹn và đồng đều về giao tử ở Kì sau I).')}
          </p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 4. STAGE 4: LAW OF INDEPENDENT ASSORTMENT (PHÂN LI ĐỘC LẬP)
  // ==========================================================================
  function renderStage4Visual(modeOrTopic) {
    var mode = resolveLearningMode(modeOrTopic);
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    return `
      <div class="mechanism-container" style="display:flex; flex-direction:column; gap:20px; box-sizing:border-box; width:100%;">
        <!-- Header Banner Card -->
        <div style="background:#0F172A; border:1.5px solid #10B981; border-radius:12px; padding:22px; color:#F8FAFC; box-shadow:0 4px 14px rgba(0,0,0,0.25);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px; flex-wrap:wrap; gap:8px;">
            <span style="background:#064E3B; color:#34D399; font-size:11.5px; font-weight:800; padding:5px 12px; border-radius:12px; border:1px solid #059669; letter-spacing:0.5px;">
              ${isImmersion ? 'STAGE 4 · LAW OF INDEPENDENT ASSORTMENT' : (isBridge ? 'STAGE 4 · LAW OF INDEPENDENT ASSORTMENT (PHÂN LI ĐỘC LẬP)' : 'STAGE 4 · LAW OF INDEPENDENT ASSORTMENT')}
            </span>
            <span style="font-size:12.5px; color:#A7F3D0; font-weight:700;">
              ${isImmersion ? 'Dihybrid Cross (9:3:3:1) & Non-Homologous Chromosome Assortment' : (isBridge ? 'Lai 2 tính trạng (9:3:3:1) & Sự phân li độc lập của các cặp NST' : 'Dihybrid Cross (9:3:3:1) & Meiotic Basis')}
            </span>
          </div>

          <h3 style="margin:0 0 10px 0; font-size:20px; color:#34D399; font-weight:800;">
            ${isImmersion ? 'Mendel’s Second Law: Independent Assortment of Non-Homologous Chromosomes' : (isBridge ? 'Quy luật Phân li độc lập: Sự phân li độc lập của các cặp NST không tương đồng' : 'Independent Assortment of Non-Homologous Chromosomes')}
          </h3>
          <p style="margin:0; font-size:14px; color:#CBD5E1; line-height:1.6;">
            ${isImmersion
              ? 'When two or more gene pairs reside on different homologous chromosome pairs, each pair segregates completely independently of the other during gamete formation. An F1 dihybrid (AaBb) generates 4 gamete variants (AB, Ab, aB, ab) in strictly equal 25% ratios (1:1:1:1), creating the classic 9:3:3:1 F2 phenotypic ratio.'
              : (isBridge
                ? 'Khi các cặp gene quy định các tính trạng khác nhau nằm trên các cặp nhiễm sắc thể tương đồng khác nhau, sự phân li của cặp allele này độc lập với sự phân li của cặp allele kia trong giảm phân. Cá thể dị hợp 2 cặp gene (AaBb) sinh ra 4 loại giao tử với tỉ lệ ngang nhau 1:1:1:1, tạo ra tỉ lệ kiểu hình 9:3:3:1 ở F2.'
                : 'Gene pairs on different chromosome pairs assort independently in meiosis, producing 4 gamete types in equal 25% ratios (1:1:1:1) and the 9:3:3:1 F2 matrix (Khi các cặp gene nằm trên các cặp NST khác nhau, chúng phân li độc lập tạo 4 loại giao tử ngang nhau).')}
          </p>
        </div>

        <!-- 3-Column Comparative Visual Cards (Flex Grid Anti-Collision) -->
        <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(290px, 1fr)); gap:18px;">
          <!-- Pillar 1: Dihybrid Cross Setup & Novel Recombinants -->
          <div style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#0F172A; border:1.5px solid #0D9488; border-radius:12px; padding:18px; min-height:460px; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#042F2E; color:#2DD4BF; font-weight:900; font-size:13px; border:1px solid #14B8A6;">1</span>
              <div>
                <strong style="font-size:15px; color:#F8FAFC; display:block;">
                  ${isImmersion ? 'Dihybrid Cross: P → F₁ → F₂' : (isBridge ? 'Lai 2 cặp tính trạng (P → F₁ → F₂)' : 'Dihybrid Cross: P → F₁ → F₂')}
                </strong>
                <span style="font-size:11.5px; color:#2DD4BF; font-weight:700;">
                  ${isImmersion ? 'Seed color (A/a) & Seed shape (B/b)' : (isBridge ? 'Màu hạt (A/a) & Vỏ hạt (B/b)' : 'Seed color (A/a) & Seed shape (B/b)')}
                </span>
              </div>
            </div>

            <!-- SVG Schematic Pillar 1 -->
            <svg viewBox="0 0 320 140" style="width:100%; height:130px; max-height:130px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="140" rx="8" fill="#022C22" stroke="#059669" stroke-width="1.2" />
              <!-- P -->
              <text x="25" y="26" font-size="11" font-weight="900" fill="#34D399">P:</text>
              <circle cx="65" cy="22" r="13" fill="url(#mgPeaYellow)" stroke="#FFF" stroke-width="1.2" />
              <text x="65" y="26" text-anchor="middle" font-size="8.5" font-weight="900" fill="#1E293B">AABB</text>
              <text x="95" y="26" font-size="12" font-weight="900" fill="#A7F3D0">×</text>
              <circle cx="125" cy="22" r="13" fill="url(#mgPeaGreen)" stroke="#CBD5E1" stroke-width="1.2" />
              <text x="125" y="26" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFF">aabb</text>
              <rect x="150" y="10" width="155" height="24" rx="4" fill="#042F2E" />
              <text x="225" y="26" text-anchor="middle" font-size="9.5" fill="#A7F3D0">Yellow Round × Green Wrinkled</text>

              <!-- F1 -->
              <text x="25" y="72" font-size="11" font-weight="900" fill="#38BDF8">F₁:</text>
              <circle cx="65" cy="68" r="14" fill="url(#mgPeaYellow)" stroke="#38BDF8" stroke-width="1.5" />
              <text x="65" y="72" text-anchor="middle" font-size="9" font-weight="900" fill="#1E293B">AaBb</text>
              <rect x="95" y="56" width="210" height="24" rx="4" fill="#064E3B" />
              <text x="200" y="72" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFF">${isImmersion ? '100% Yellow Round' : (isBridge ? '100% Yellow Round (Vàng, trơn)' : '100% Yellow Round')}</text>

              <!-- F2 Counts -->
              <g transform="translate(15, 96)">
                <rect x="0" y="0" width="70" height="32" rx="4" fill="#D97706" />
                <text x="35" y="14" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">9/16 (315)</text>
                <text x="35" y="26" text-anchor="middle" font-size="8.5" fill="#FEF3C7">Y-Round</text>

                <rect x="75" y="0" width="70" height="32" rx="4" fill="#B45309" />
                <text x="110" y="14" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">3/16 (108)</text>
                <text x="110" y="26" text-anchor="middle" font-size="8.5" fill="#FEF3C7">Y-Wrinkled*</text>

                <rect x="150" y="0" width="70" height="32" rx="4" fill="#059669" />
                <text x="185" y="14" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">3/16 (101)</text>
                <text x="185" y="26" text-anchor="middle" font-size="8.5" fill="#D1FAE5">G-Round*</text>

                <rect x="225" y="0" width="65" height="32" rx="4" fill="#047857" />
                <text x="257" y="14" text-anchor="middle" font-size="10" font-weight="900" fill="#FFF">1/16 (32)</text>
                <text x="257" y="26" text-anchor="middle" font-size="8.5" fill="#D1FAE5">G-Wrinkled</text>
              </g>
            </svg>

            <!-- Key Takeaways Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#CBD5E1;">
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Recombinant Offspring' : (isBridge ? 'Biến dị tổ hợp' : 'Recombinant Offspring')}:</strong>
                ${isImmersion ? 'Yellow Wrinkled (A_bb) and Green Round (aaB_) are novel combinations absent in P generation.' : 'Vàng nhăn (A_bb) và Xanh trơn (aaB_) là các biến dị tổ hợp mới lạ, không có ở đời P.'}
              </li>
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Mathematical Scale' : (isBridge ? 'Thống kê Mendel' : 'Mathematical Scale')}:</strong>
                ${isImmersion ? 'Mendel counted 556 total F2 seeds: 315 : 108 : 101 : 32 ≈ 9.84 : 3.38 : 3.16 : 1 ≈ 9:3:3:1.' : 'Tổng số 556 hạt F2: 315 : 108 : 101 : 32 xấp xỉ tỉ lệ lý thuyết 9:3:3:1.'}
              </li>
            </ul>
          </div>

          <!-- Pillar 2: Cellular Basis: 2 Random Metaphase I Alignments -->
          <div style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#0F172A; border:1.5px solid #3B82F6; border-radius:12px; padding:18px; min-height:460px; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#1E3A8A; color:#93C5FD; font-weight:900; font-size:13px; border:1px solid #3B82F6;">2</span>
              <div>
                <strong style="font-size:15px; color:#F8FAFC; display:block;">
                  ${isImmersion ? 'Cellular Basis: Metaphase I Orientations' : (isBridge ? 'Cơ sở tế bào học: 2 cách sắp xếp ở Kì giữa I' : 'Metaphase I Orientations')}
                </strong>
                <span style="font-size:11.5px; color:#60A5FA; font-weight:700;">
                  ${isImmersion ? 'Equal 50% probability each' : (isBridge ? 'Xác suất ngang nhau 50% - 50%' : 'Equal 50% probability each')}
                </span>
              </div>
            </div>

            <!-- SVG Schematic Pillar 2 -->
            <svg viewBox="0 0 320 140" style="width:100%; height:130px; max-height:130px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="140" rx="8" fill="#022C22" stroke="#2563EB" stroke-width="1.2" />

              <!-- Orientation 1 (Left 50%) -->
              <g transform="translate(10, 10)">
                <rect x="0" y="0" width="145" height="95" rx="6" fill="#042F2E" stroke="#10B981" />
                <text x="72" y="16" text-anchor="middle" font-size="9.5" font-weight="900" fill="#34D399">Orientation 1 (50%)</text>
                
                <!-- Pair 1 (A / a) -->
                <rect x="25" y="24" width="10" height="42" rx="3" fill="#3B82F6" />
                <text x="30" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">A</text>
                <rect x="42" y="24" width="10" height="42" rx="3" fill="#60A5FA" />
                <text x="47" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">a</text>

                <!-- Pair 2 (B / b) aligned parallel -->
                <rect x="75" y="30" width="10" height="30" rx="3" fill="#EC4899" />
                <text x="80" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">B</text>
                <rect x="92" y="30" width="10" height="30" rx="3" fill="#F472B6" />
                <text x="97" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">b</text>

                <rect x="10" y="72" width="125" height="18" rx="3" fill="#065F46" />
                <text x="72" y="85" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">→ Gametes: AB &amp; ab</text>
              </g>

              <!-- Orientation 2 (Right 50%) -->
              <g transform="translate(165, 10)">
                <rect x="0" y="0" width="145" height="95" rx="6" fill="#042F2E" stroke="#10B981" />
                <text x="72" y="16" text-anchor="middle" font-size="9.5" font-weight="900" fill="#FDE047">Orientation 2 (50%)</text>
                
                <!-- Pair 1 (A / a) -->
                <rect x="25" y="24" width="10" height="42" rx="3" fill="#3B82F6" />
                <text x="30" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">A</text>
                <rect x="42" y="24" width="10" height="42" rx="3" fill="#60A5FA" />
                <text x="47" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">a</text>

                <!-- Pair 2 (b / B) FLIPPED -->
                <rect x="75" y="30" width="10" height="30" rx="3" fill="#F472B6" />
                <text x="80" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">b</text>
                <rect x="92" y="30" width="10" height="30" rx="3" fill="#EC4899" />
                <text x="97" y="48" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">B</text>

                <rect x="10" y="72" width="125" height="18" rx="3" fill="#065F46" />
                <text x="72" y="85" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">→ Gametes: Ab &amp; aB</text>
              </g>

              <!-- Total Outcome Banner -->
              <rect x="30" y="112" width="260" height="22" rx="4" fill="#065F46" stroke="#34D399" />
              <text x="160" y="127" text-anchor="middle" font-size="10.5" font-weight="900" fill="#FFF">
                Total: 1/4 AB : 1/4 Ab : 1/4 aB : 1/4 ab (1:1:1:1)
              </text>
            </svg>

            <!-- Key Takeaways Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#CBD5E1;">
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Equatorial Randomness' : (isBridge ? 'Sắp xếp ngẫu nhiên' : 'Equatorial Randomness')}:</strong>
                ${isImmersion ? 'Pair 1 and Pair 2 align at the spindle equator independently, with no influence on each other.' : 'Cặp NST số 1 và số 2 sắp xếp độc lập tại mặt phẳng xích đạo, không ảnh hưởng lẫn nhau.'}
              </li>
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Equal Gamete Proportions' : (isBridge ? 'Tỉ lệ giao tử ngang nhau' : 'Equal Gamete Proportions')}:</strong>
                ${isImmersion ? 'Across many meiocytes, 4 gamete variants are produced in exactly equal 25% frequencies.' : 'Tổng hợp từ nhiều tế bào giảm phân, 4 loại giao tử được tạo ra với tỉ lệ ngang nhau 25% (1:1:1:1).'}
              </li>
            </ul>
          </div>

          <!-- Pillar 3: 16-Cell Punnett Matrix & Product Rule -->
          <div style="display:flex; flex-direction:column; justify-content:flex-start; box-sizing:border-box; background:#0F172A; border:1.5px solid #F59E0B; border-radius:12px; padding:18px; min-height:460px; box-shadow:0 4px 10px rgba(0,0,0,0.2);">
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
              <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:50%; background:#78350F; color:#FDE68A; font-weight:900; font-size:13px; border:1px solid #F59E0B;">3</span>
              <div>
                <strong style="font-size:15px; color:#F8FAFC; display:block;">
                  ${isImmersion ? '16-Cell Matrix & Product Rule' : (isBridge ? 'Ma trận 16 ô & Quy tắc nhân xác suất' : '16-Cell Matrix & Product Rule')}
                </strong>
                <span style="font-size:11.5px; color:#FBBF24; font-weight:700;">
                  ${isImmersion ? '(3:1) × (3:1) = 9:3:3:1' : (isBridge ? 'Tích của hai phép lai 1 tính trạng' : '(3:1) × (3:1) = 9:3:3:1')}
                </span>
              </div>
            </div>

            <!-- SVG Schematic Pillar 3 -->
            <svg viewBox="0 0 320 140" style="width:100%; height:130px; max-height:130px; display:block; margin-bottom:12px; flex-shrink:0;">
              ${SVG_DEFS}
              <rect x="0" y="0" width="320" height="140" rx="8" fill="#022C22" stroke="#CA8A04" stroke-width="1.2" />

              <!-- 4x4 Mini Matrix Grid -->
              <g transform="translate(15, 12)">
                <!-- 16 cells -->
                <rect x="0" y="0" width="22" height="18" fill="#D97706" rx="2" /><text x="11" y="13" text-anchor="middle" font-size="8" fill="#FFF">AABB</text>
                <rect x="25" y="0" width="22" height="18" fill="#D97706" rx="2" /><text x="36" y="13" text-anchor="middle" font-size="8" fill="#FFF">AABb</text>
                <rect x="50" y="0" width="22" height="18" fill="#D97706" rx="2" /><text x="61" y="13" text-anchor="middle" font-size="8" fill="#FFF">AaBB</text>
                <rect x="75" y="0" width="22" height="18" fill="#D97706" rx="2" /><text x="86" y="13" text-anchor="middle" font-size="8" fill="#FFF">AaBb</text>

                <rect x="0" y="21" width="22" height="18" fill="#D97706" rx="2" /><text x="11" y="34" text-anchor="middle" font-size="8" fill="#FFF">AABb</text>
                <rect x="25" y="21" width="22" height="18" fill="#B45309" rx="2" /><text x="36" y="34" text-anchor="middle" font-size="8" fill="#FFF">AAbb</text>
                <rect x="50" y="21" width="22" height="18" fill="#D97706" rx="2" /><text x="61" y="34" text-anchor="middle" font-size="8" fill="#FFF">AaBb</text>
                <rect x="75" y="21" width="22" height="18" fill="#B45309" rx="2" /><text x="86" y="34" text-anchor="middle" font-size="8" fill="#FFF">Aabb</text>

                <rect x="0" y="42" width="22" height="18" fill="#D97706" rx="2" /><text x="11" y="55" text-anchor="middle" font-size="8" fill="#FFF">AaBB</text>
                <rect x="25" y="42" width="22" height="18" fill="#D97706" rx="2" /><text x="36" y="55" text-anchor="middle" font-size="8" fill="#FFF">AaBb</text>
                <rect x="50" y="42" width="22" height="18" fill="#059669" rx="2" /><text x="61" y="55" text-anchor="middle" font-size="8" fill="#FFF">aaBB</text>
                <rect x="75" y="42" width="22" height="18" fill="#059669" rx="2" /><text x="86" y="55" text-anchor="middle" font-size="8" fill="#FFF">aaBb</text>

                <rect x="0" y="63" width="22" height="18" fill="#D97706" rx="2" /><text x="11" y="76" text-anchor="middle" font-size="8" fill="#FFF">AaBb</text>
                <rect x="25" y="63" width="22" height="18" fill="#B45309" rx="2" /><text x="36" y="76" text-anchor="middle" font-size="8" fill="#FFF">Aabb</text>
                <rect x="50" y="63" width="22" height="18" fill="#059669" rx="2" /><text x="61" y="76" text-anchor="middle" font-size="8" fill="#FFF">aaBb</text>
                <rect x="75" y="63" width="22" height="18" fill="#047857" rx="2" /><text x="86" y="76" text-anchor="middle" font-size="8" fill="#FFF">aabb</text>
              </g>

              <!-- Legend Right -->
              <g transform="translate(130, 12)">
                <rect x="0" y="0" width="175" height="85" rx="6" fill="#042F2E" stroke="#10B981" />
                <rect x="8" y="8" width="12" height="12" fill="#D97706" rx="2" />
                <text x="25" y="18" font-size="9.5" font-weight="900" fill="#FFF">9/16 Yellow Round (A_B_)</text>

                <rect x="8" y="26" width="12" height="12" fill="#B45309" rx="2" />
                <text x="25" y="36" font-size="9.5" font-weight="800" fill="#FFF">3/16 Yellow Wrinkled (A_bb)</text>

                <rect x="8" y="44" width="12" height="12" fill="#059669" rx="2" />
                <text x="25" y="54" font-size="9.5" font-weight="800" fill="#FFF">3/16 Green Round (aaB_)</text>

                <rect x="8" y="62" width="12" height="12" fill="#047857" rx="2" />
                <text x="25" y="72" font-size="9.5" font-weight="900" fill="#FFF">1/16 Green Wrinkled (aabb)</text>
              </g>

              <!-- Product Rule Formula -->
              <rect x="15" y="105" width="290" height="24" rx="4" fill="#065F46" stroke="#FDE047" />
              <text x="160" y="121" text-anchor="middle" font-size="11" font-weight="900" fill="#FEF08A">
                (3/4 Y + 1/4 G)(3/4 R + 1/4 W) = 9 : 3 : 3 : 1
              </text>
            </svg>

            <!-- Key Takeaways Bullets -->
            <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:13px; color:#CBD5E1;">
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? 'Product Rule' : (isBridge ? 'Quy tắc nhân xác suất' : 'Product Rule')}:</strong>
                ${isImmersion ? 'The probability of two independent events occurring together equals the product of their individual probabilities: (3:1) × (3:1).' : 'Tỉ lệ phân li chung của nhiều tính trạng bằng tích các tỉ lệ phân li riêng rẽ của từng tính trạng: (3:1) × (3:1).'}
              </li>
              <li style="margin-bottom:6px;">
                <strong>${isImmersion ? '16 Zygotic Boxes' : (isBridge ? '16 tổ hợp hợp tử' : '16 Zygotic Boxes')}:</strong>
                ${isImmersion ? '4 male gametes × 4 female gametes = 16 fertilizations, simplifying to 9 genotypes and 4 phenotypes.' : '4 giao tử đực × 4 giao tử cái = 16 tổ hợp giao tử, quy định 9 kiểu gene và 4 kiểu hình.'}
              </li>
            </ul>
          </div>
        </div>

        <!-- Deep Science Callout & Constitutional Condition Alert Box -->
        <div style="background:#064E3B; border:1.5px solid #10B981; border-radius:10px; padding:16px 20px; box-sizing:border-box;">
          <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
            <span style="font-size:18px;">⚠️</span>
            <strong style="color:#A7F3D0; font-size:14px; text-transform:uppercase; letter-spacing:0.5px;">
              ${isImmersion ? 'ESSENTIAL PREREQUISITE CONDITION · LAW OF INDEPENDENT ASSORTMENT' : 'ĐIỀU KIỆN NGHIỆM ĐÚNG BẮT BUỘC · PHÂN LI ĐỘC LẬP'}
            </strong>
          </div>
          <p style="margin:0; font-size:13.5px; color:#F0FDF4; line-height:1.6;">
            ${isImmersion
              ? 'STRICT BIOLOGICAL LOCK: Independent assortment ONLY occurs when the gene pairs reside on DIFFERENT non-homologous chromosome pairs. If two gene pairs are located on the same chromosome pair, they will be inherited together via genetic linkage, violating the 9:3:3:1 ratio.'
              : (isBridge
                ? 'ĐIỀU KIỆN TIÊN QUYẾT BẤT DI BẤT DỊCH: Quy luật phân li độc lập CHỈ nghiệm đúng khi các cặp gene quy định các tính trạng khác nhau nằm trên CÁC CẶP NHIỄM SẮC THỂ TƯƠNG ĐỒNG KHÁC NHAU. Nếu các gene cùng nằm trên một cặp nhiễm sắc thể, chúng sẽ di truyền liên kết với nhau và không tạo ra tỉ lệ 9:3:3:1.'
                : 'Mendel’s second law strictly requires genes to reside on DIFFERENT chromosome pairs; linked genes on the same chromosome violate 9:3:3:1 (Các gene bắt buộc phải nằm trên các cặp NST khác nhau).')}
          </p>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 5. BIOLEXICON TERM VISUALS (18 2.5D Models, 460 x 180 ViewBox)
  // Anti-Collision & Zero-Overlap: Label Font >= 11.5px, Zero Fallback
  // ==========================================================================
  function renderTermVisual(termKey) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var key = (termKey || '').trim();
    var lower = key.toLowerCase();

    function wrapSvg(inner, caption, label) {
      return `
        <svg class="term-schematic-svg" viewBox="0 0 460 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || caption}">
          ${SVG_DEFS}
          <rect x="2" y="2" width="456" height="176" rx="14" fill="#022C22" stroke="#059669" stroke-width="1.2" />
          ${inner}
        </svg>
        <div class="term-schematic-caption">${caption}</div>
      `;
    }

    switch (lower) {
      case 'mendel':
        return wrapSvg(`
          <g transform="translate(30, 20)">
            <circle cx="50" cy="50" r="38" fill="url(#mgFlowerPurple)" stroke="#E9D5FF" stroke-width="2" />
            <text x="50" y="55" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">G. Mendel</text>
            <text x="50" y="105" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">1822 — 1884</text>
          </g>
          <g transform="translate(160, 25)">
            <rect x="0" y="0" width="270" height="110" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="135" y="28" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FDE047">Father of Modern Genetics</text>
            <text x="135" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">• Pea-plant hybridization (Pisum sativum)</text>
            <text x="135" y="74" text-anchor="middle" font-size="11.5" fill="#F8FAFC">• Statistical mathematical analysis</text>
            <text x="135" y="96" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34D399">✓ Formulated Segregation &amp; Assortment</text>
          </g>
        `, isImmersion ? 'Gregor Mendel established the fundamental laws of heredity using quantitative pea breeding.' : 'Gregor Mendel – Cha đẻ của di truyền học hiện đại, phát hiện quy luật phân li và phân li độc lập.', 'Gregor Mendel');

      case 'pureline':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="100" height="95" rx="6" fill="#064E3B" stroke="#059669" />
            <text x="50" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34D399">Generation 1</text>
            <circle cx="50" cy="60" r="20" fill="url(#mgFlowerPurple)" stroke="#FFF" />
            <text x="50" y="65" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFF">AA</text>
          </g>
          <path d="M 140 70 L 175 70" stroke="#F59E0B" stroke-width="2" stroke-dasharray="3,3" />
          <g transform="translate(185, 25)">
            <rect x="0" y="0" width="100" height="95" rx="6" fill="#064E3B" stroke="#059669" />
            <text x="50" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34D399">Generation 2</text>
            <circle cx="50" cy="60" r="20" fill="url(#mgFlowerPurple)" stroke="#FFF" />
            <text x="50" y="65" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFF">AA</text>
          </g>
          <g transform="translate(305, 30)">
            <rect x="0" y="0" width="130" height="85" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="65" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">True-Breeding</text>
            <text x="65" y="52" text-anchor="middle" font-size="11.5" fill="#CBD5E1">Homozygous (AA)</text>
            <text x="65" y="72" text-anchor="middle" font-size="11.5" fill="#A7F3D0">100% Identical Offspring</text>
          </g>
        `, isImmersion ? 'Pure lines produce offspring identical to parents across generations of self-pollination.' : 'Dòng thuần chủng luôn sinh ra đời con đồng nhất về kiểu hình qua các thế hệ tự thụ phấn.', 'Pure line');

      case 'trait':
        return wrapSvg(`
          <g transform="translate(30, 20)">
            <rect x="0" y="0" width="120" height="110" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="60" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34D399">Flower Color</text>
            <circle cx="35" cy="65" r="16" fill="url(#mgFlowerPurple)" stroke="#FFF" />
            <circle cx="85" cy="65" r="16" fill="url(#mgFlowerWhite)" stroke="#CBD5E1" />
            <text x="60" y="100" text-anchor="middle" font-size="11" fill="#CBD5E1">Trait 1</text>
          </g>
          <g transform="translate(170, 20)">
            <rect x="0" y="0" width="120" height="110" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="60" y="24" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FDE047">Seed Shape</text>
            <circle cx="35" cy="65" r="16" fill="url(#mgPeaYellow)" stroke="#FFF" />
            <circle cx="85" cy="65" r="16" fill="url(#mgPeaYellow)" stroke="#FFF" stroke-dasharray="3,3" />
            <text x="60" y="100" text-anchor="middle" font-size="11" fill="#CBD5E1">Trait 2</text>
          </g>
          <g transform="translate(305, 30)">
            <rect x="0" y="0" width="130" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="65" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Biological Character</text>
            <text x="65" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Observable feature</text>
            <text x="65" y="74" text-anchor="middle" font-size="11.5" fill="#A7F3D0">Determined by genes</text>
          </g>
        `, isImmersion ? 'A trait is a specific observable physical or physiological characteristic of an organism.' : 'Tính trạng là đặc điểm hình thái, sinh lý hay sinh hóa xác định của sinh vật do gene quy định.', 'Trait');

      case 'contrastingtraits':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="100" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">Same Character (Flower)</text>
            <circle cx="50" cy="62" r="18" fill="url(#mgFlowerPurple)" stroke="#FFF" />
            <text x="50" y="67" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFF">Purple</text>
            <text x="90" y="66" text-anchor="middle" font-size="13" font-weight="900" fill="#34D399">vs</text>
            <circle cx="130" cy="62" r="18" fill="url(#mgFlowerWhite)" stroke="#CBD5E1" />
            <text x="130" y="67" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1E293B">White</text>
            <text x="90" y="94" text-anchor="middle" font-size="11" fill="#A7F3D0">Mutually Exclusive States</text>
          </g>
          <g transform="translate(235, 30)">
            <rect x="0" y="0" width="195" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Contrasting Traits</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Two opposite expressions</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" fill="#A7F3D0">Of the EXACT same character</text>
          </g>
        `, isImmersion ? 'Contrasting traits are two distinct observable expressions of the same biological character.' : 'Cặp tính trạng tương phản là hai trạng thái biểu hiện trái ngược nhau của cùng một loại tính trạng.', 'Contrasting traits');

      case 'hereditaryfactor':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="200" height="100" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="100" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">Mendel’s "Elemente"</text>
            <rect x="35" y="45" width="55" height="32" rx="4" fill="#1D4ED8" stroke="#60A5FA" />
            <text x="62" y="65" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">Factor A</text>
            <rect x="110" y="45" width="55" height="32" rx="4" fill="#BE185D" stroke="#F472B6" />
            <text x="137" y="65" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">Factor a</text>
            <text x="100" y="94" text-anchor="middle" font-size="11" fill="#CBD5E1">Discrete particulate units</text>
          </g>
          <g transform="translate(250, 30)">
            <rect x="0" y="0" width="180" height="90" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="90" y="30" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">Today: Gene</text>
            <text x="90" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Transmitted intact</text>
            <text x="90" y="74" text-anchor="middle" font-size="11.5" fill="#A7F3D0">Never blended or diluted</text>
          </g>
        `, isImmersion ? 'Hereditary factors are discrete physical units of inheritance (genes) postulated by Mendel.' : 'Nhân tố di truyền là đơn vị vật chất di truyền gián đoạn do Mendel giả định (ngày nay gọi là gene).', 'Hereditary factor');

      case 'allele':
        return wrapSvg(`
          <g transform="translate(40, 20)">
            <!-- Homologous Chromosome Pair -->
            <rect x="20" y="10" width="16" height="100" rx="8" fill="#3B82F6" stroke="#60A5FA" />
            <rect x="20" y="35" width="16" height="16" fill="#1D4ED8" />
            <text x="28" y="47" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFF">A</text>

            <rect x="70" y="10" width="16" height="100" rx="8" fill="#EC4899" stroke="#F472B6" />
            <rect x="70" y="35" width="16" height="16" fill="#BE185D" />
            <text x="78" y="47" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFF">a</text>

            <path d="M 36 43 L 70 43" stroke="#F59E0B" stroke-width="1.5" stroke-dasharray="2,2" />
            <text x="53" y="28" text-anchor="middle" font-size="11" font-weight="800" fill="#FDE047">Same Locus</text>
          </g>
          <g transform="translate(180, 25)">
            <rect x="0" y="0" width="245" height="100" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="122" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">Alternative Gene Forms</text>
            <text x="122" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Allele A (Dominant) vs Allele a (Recessive)</text>
            <text x="122" y="74" text-anchor="middle" font-size="11.5" fill="#CBD5E1">Occupy identical locus on homologs</text>
            <text x="122" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">Variants of the SAME gene</text>
          </g>
        `, isImmersion ? 'Alleles are alternative states of a gene occupying the same locus on homologous chromosomes.' : 'Allele là các trạng thái biểu hiện khác nhau của cùng một gene tại một locus trên NST tương đồng.', 'Allele');

      case 'dominant':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="170" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="85" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FDE047">Heterozygote (Aa)</text>
            <circle cx="85" cy="55" r="20" fill="url(#mgFlowerPurple)" stroke="#E9D5FF" stroke-width="1.5" />
            <text x="85" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">Purple</text>
            <text x="85" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#34D399">Allele A masks allele a</text>
          </g>
          <g transform="translate(225, 25)">
            <rect x="0" y="0" width="205" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="102" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Dominant Trait Expression</text>
            <text x="102" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Manifested in both AA and Aa</text>
            <text x="102" y="74" text-anchor="middle" font-size="11.5" fill="#CBD5E1">Completely conceals recessive phenotype</text>
          </g>
        `, isImmersion ? 'A dominant allele expresses its phenotype in heterozygotes, masking the recessive partner.' : 'Tính trạng trội biểu hiện ra kiểu hình ở trạng thái dị hợp tử (Aa), lấn át allele lặn.', 'Dominant');

      case 'recessive':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="170" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="85" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FCA5A5">Homozygote (aa) Only</text>
            <circle cx="85" cy="55" r="20" fill="url(#mgFlowerWhite)" stroke="#CBD5E1" stroke-width="1.5" />
            <text x="85" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#1E293B">White</text>
            <text x="85" y="88" text-anchor="middle" font-size="11" font-weight="800" fill="#CBD5E1">Expressed only in homozygote</text>
          </g>
          <g transform="translate(225, 25)">
            <rect x="0" y="0" width="205" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="102" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#F87171">Recessive Trait Concealment</text>
            <text x="102" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Masked in Aa heterozygote</text>
            <text x="102" y="74" text-anchor="middle" font-size="11.5" fill="#CBD5E1">Reappears intact in F2 (1/4 ratio)</text>
          </g>
        `, isImmersion ? 'A recessive allele is masked in heterozygotes and only visibly expressed in homozygotes (aa).' : 'Tính trạng lặn bị che khuất ở trạng thái dị hợp và chỉ biểu hiện khi ở trạng thái đồng hợp lặn (aa).', 'Recessive');

      case 'homozygous':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#34D399">Identical Alleles</text>
            <rect x="25" y="42" width="60" height="35" rx="4" fill="#1D4ED8" />
            <text x="55" y="64" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFF">AA</text>
            <rect x="95" y="42" width="60" height="35" rx="4" fill="#7F1D1D" />
            <text x="125" y="64" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFF">aa</text>
            <text x="90" y="90" text-anchor="middle" font-size="11" fill="#CBD5E1">Dominant / Recessive</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">True-Breeding State</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Carries two identical alleles</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" fill="#A7F3D0">Produces 1 single gamete type</text>
          </g>
        `, isImmersion ? 'Homozygous individuals carry two identical alleles for a particular gene locus (AA or aa).' : 'Đồng hợp tử mang hai allele giống hệt nhau của cùng một gene (AA hoặc aa), chỉ tạo 1 loại giao tử.', 'Homozygous');

      case 'heterozygous':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="11.5" font-weight="900" fill="#38BDF8">Different Alleles</text>
            <rect x="50" y="42" width="80" height="35" rx="4" fill="#0D9488" stroke="#5EEAD4" />
            <text x="90" y="64" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">Aa</text>
            <text x="90" y="90" text-anchor="middle" font-size="11" fill="#A7F3D0">One dominant + One recessive</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">Hybrid Genetic Makeup</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Produces two gamete types</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34D399">In equal 1:1 ratio (50% A : 50% a)</text>
          </g>
        `, isImmersion ? 'Heterozygous individuals carry two different alleles for a gene locus (Aa), producing 1:1 gamete ratios.' : 'Dị hợp tử mang hai allele khác nhau (Aa), tạo ra hai loại giao tử với tỉ lệ ngang nhau (50% A : 50% a).', 'Heterozygous');

      case 'genotype':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">Allele Combinations</text>
            <text x="45" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">AA</text>
            <text x="90" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">Aa</text>
            <text x="135" y="55" text-anchor="middle" font-size="14" font-weight="900" fill="#FFF">aa</text>
            <text x="90" y="85" text-anchor="middle" font-size="11.5" fill="#CBD5E1">Genetic Code Makeup</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">Genotype Definition</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Internal genetic constitution</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" fill="#A7F3D0">Dictates potential phenotype</text>
          </g>
        `, isImmersion ? 'Genotype represents the complete allele constitution of an individual organism (e.g. AA, Aa, aa).' : 'Kiểu gene là tổ hợp toàn bộ các allele của một cá thể sinh vật được ký hiệu bằng chữ cái.', 'Genotype');

      case 'phenotype':
        return wrapSvg(`
          <g transform="translate(30, 20)">
            <circle cx="50" cy="50" r="26" fill="url(#mgFlowerPurple)" stroke="#FFF" stroke-width="1.5" />
            <text x="50" y="95" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFF">Purple Flower</text>
            <circle cx="120" cy="50" r="26" fill="url(#mgPeaYellow)" stroke="#FFF" stroke-width="1.5" />
            <text x="120" y="95" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FDE047">Yellow Seed</text>
          </g>
          <g transform="translate(205, 25)">
            <rect x="0" y="0" width="225" height="100" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="112" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">Observable Expression</text>
            <text x="112" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Physical and physiological traits</text>
            <text x="112" y="74" text-anchor="middle" font-size="11.5" fill="#CBD5E1">Result of Genotype × Environment</text>
            <text x="112" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FDE047">Phenotype = Genotype + Env</text>
          </g>
        `, isImmersion ? 'Phenotype is the observable physical and biochemical manifestation resulting from genotype interaction.' : 'Kiểu hình là tập hợp các đặc điểm quan sát được do kiểu gene tương tác với môi trường.', 'Phenotype');

      case 'monohybridcross':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">1 Character Cross</text>
            <text x="90" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#FDE047">P: AA × aa ➜ F₁: Aa</text>
            <text x="90" y="80" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">F₂: 3 Dominant : 1 Recessive</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Monohybrid Inheritance</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Tracks ONE pair of traits</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">Genotype F2: 1 AA : 2 Aa : 1 aa</text>
          </g>
        `, isImmersion ? 'A monohybrid cross tracks inheritance of one pair of contrasting traits, yielding 3:1 F2 phenotype.' : 'Phép lai một tính trạng theo dõi một cặp tính trạng tương phản, cho tỉ lệ kiểu hình 3:1 ở F2.', 'Monohybrid cross');

      case 'dihybridcross':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">2 Characters Cross</text>
            <text x="90" y="50" text-anchor="middle" font-size="11.5" font-weight="900" fill="#FFF">P: AABB × aabb</text>
            <text x="90" y="72" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">F₂: 9 : 3 : 3 : 1</text>
            <text x="90" y="90" text-anchor="middle" font-size="10.5" fill="#CBD5E1">16-box Punnett Matrix</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Dihybrid Inheritance</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Tracks TWO trait pairs</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">Independent chromosome pairs</text>
          </g>
        `, isImmersion ? 'A dihybrid cross tracks two pairs of contrasting traits simultaneously, yielding a 9:3:3:1 F2 matrix.' : 'Phép lai hai tính trạng theo dõi hai cặp tính trạng tương phản, tạo tỉ lệ kiểu hình 9:3:3:1 ở F2.', 'Dihybrid cross');

      case 'lawofsegregation':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">Mendel’s 1st Law</text>
            <text x="90" y="52" text-anchor="middle" font-size="13" font-weight="900" fill="#FFF">Aa ➜ 50% A + 50% a</text>
            <text x="90" y="78" text-anchor="middle" font-size="11" fill="#CBD5E1">Equal gametic segregation</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">Cellular Mechanism</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Homologous chromosome</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38BDF8">Separation in Anaphase I</text>
          </g>
        `, isImmersion ? 'The Law of Segregation states allele pairs separate equally into gametes during meiosis.' : 'Quy luật phân li: mỗi tính trạng do 1 cặp allele quy định, phân li đồng đều về các giao tử khi giảm phân.', 'Law of segregation');

      case 'independentassortment':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#34D399">Mendel’s 2nd Law</text>
            <text x="90" y="52" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFF">AaBb ➜ 4 Gametes</text>
            <text x="90" y="78" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FDE047">1 AB : 1 Ab : 1 aB : 1 ab</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Non-Homologous Alignment</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Applies to separate chromosomes</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">(3:1) × (3:1) = 9:3:3:1</text>
          </g>
        `, isImmersion ? 'The Law of Independent Assortment: genes on different chromosome pairs assort independently.' : 'Quy luật phân li độc lập: các cặp allele trên các cặp NST khác nhau phân li độc lập khi tạo giao tử.', 'Independent assortment');

      case 'testcross':
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <rect x="0" y="0" width="180" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="90" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">Dominant (A_?) × aa</text>
            <text x="90" y="50" text-anchor="middle" font-size="11.5" fill="#FFF">If 100% Dominant ➜ AA</text>
            <text x="90" y="72" text-anchor="middle" font-size="11.5" font-weight="800" fill="#34D399">If 1 Dom : 1 Rec ➜ Aa</text>
          </g>
          <g transform="translate(235, 25)">
            <rect x="0" y="0" width="195" height="95" rx="8" fill="#042F2E" stroke="#10B981" />
            <text x="97" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#38BDF8">Genotype Detective</text>
            <text x="97" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">Cross with homozygous recessive</text>
            <text x="97" y="74" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">Offspring reveals parent genotype</text>
          </g>
        `, isImmersion ? 'A test cross mates an unknown dominant phenotype with homozygous recessive (aa) to deduce genotype.' : 'Phép lai phân tích: lai cá thể trội với cá thể đồng hợp lặn (aa) để xác định kiểu gene của cá thể trội.', 'Test cross');

      case 'gamete':
      default:
        return wrapSvg(`
          <g transform="translate(30, 25)">
            <circle cx="50" cy="50" r="32" fill="#064E3B" stroke="#34D399" stroke-width="2" />
            <circle cx="50" cy="50" r="14" fill="#1D4ED8" />
            <text x="50" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">n</text>
            <text x="50" y="98" text-anchor="middle" font-size="11.5" font-weight="800" fill="#A7F3D0">Haploid (n)</text>
          </g>
          <g transform="translate(140, 25)">
            <rect x="0" y="0" width="290" height="95" rx="8" fill="#064E3B" stroke="#10B981" />
            <text x="145" y="28" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FDE047">Reproductive Sex Cell</text>
            <text x="145" y="52" text-anchor="middle" font-size="11.5" fill="#F8FAFC">• Carries 1 set of chromosomes (n)</text>
            <text x="145" y="74" text-anchor="middle" font-size="11.5" fill="#CBD5E1">• Carries exactly 1 allele of each gene pair</text>
            <text x="145" y="94" text-anchor="middle" font-size="11.5" font-weight="800" fill="#38BDF8">Fusion (n + n) restores diploid (2n)</text>
          </g>
        `, isImmersion ? 'A gamete is a haploid sex cell carrying a single set of chromosomes and one allele per gene.' : 'Giao tử là tế bào sinh dục đơn bội (n), mang một bộ NST và một allele của mỗi cặp gene.', 'Gamete');
    }
  }

  function renderTermMiniVisual(termKey) {
    return renderTermVisual(termKey);
  }

  // ==========================================================================
  // MODULE EXPORT
  // ==========================================================================
  var MendelianGeneticsVisuals = {
    renderHeroVisual: renderHeroVisual,
    renderDiscoverVisual: renderDiscoverVisual,
    renderStage3Visual: renderStage3Visual,
    renderStage4Visual: renderStage4Visual,
    renderTermVisual: renderTermVisual,
    renderTermMiniVisual: renderTermMiniVisual
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeMendelianGeneticsVisuals = MendelianGeneticsVisuals;
    window.BIOBRIDGE_TOPIC_MENDELIAN_GENETICS_VISUALS = MendelianGeneticsVisuals;
  }
})();
