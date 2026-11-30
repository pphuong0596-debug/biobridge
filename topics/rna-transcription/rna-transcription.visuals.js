// ==========================================================================
// BIOBRIDGE — STEP 27E33
// TOPIC 2: RNA & TRANSCRIPTION — 3D / 2.5D SCIENTIFIC VISUAL ASSETS
// Zero clipping | Science-First | Readable 5′/3′ | Crisp SVG Gradients
// ==========================================================================

(function() {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. HERO 3D VISUAL (Topic Landing & Overview)
  // --------------------------------------------------------------------------
  function renderHeroVisual() {
    return `
      <svg viewBox="0 0 460 250" width="100%" height="100%" style="max-width:460px; display:block;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Transcription Bubble: RNA Polymerase synthesizing RNA 5' to 3' from DNA Template">
        <defs>
          <linearGradient id="rnatHeroBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E0F2FE"/>
            <stop offset="60%" stop-color="#F0F9FF"/>
            <stop offset="100%" stop-color="#E0F7FA"/>
          </linearGradient>
          <linearGradient id="rnatDnaCoding" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#1E3A8A"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </linearGradient>
          <linearGradient id="rnatDnaTemplate" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0369A1"/>
            <stop offset="100%" stop-color="#0E7490"/>
          </linearGradient>
          <linearGradient id="rnatPol3d" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#14B8A6"/>
            <stop offset="45%" stop-color="#0D9488"/>
            <stop offset="100%" stop-color="#0F766E"/>
          </linearGradient>
          <linearGradient id="rnatRnaTranscript" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#06B6D4"/>
            <stop offset="50%" stop-color="#0EA5E9"/>
            <stop offset="100%" stop-color="#38BDF8"/>
          </linearGradient>
          <filter id="rnatHeroShadow" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0369A1" flood-opacity="0.18"/>
          </filter>
          <filter id="rnatGlow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feComposite in="SourceGraphic" in2="blur" operator="over"/>
          </filter>
        </defs>

        <rect x="6" y="6" width="448" height="238" rx="18" fill="url(#rnatHeroBg)" stroke="#BAE6FD" stroke-width="1.6"/>

        <!-- Top Badge: Transcription Direction of Synthesis -->
        <g transform="translate(145, 18)">
          <rect x="0" y="0" width="170" height="22" rx="11" fill="#E0F2FE" stroke="#7DD3FC" stroke-width="1.2"/>
          <text x="85" y="15" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369A1">Synthesis Direction: 5′ ➔ 3′</text>
        </g>

        <!-- DNA Coding Strand (Top, 5' -> 3') -->
        <path d="M 32 86 C 110 86, 150 62, 225 62 C 300 62, 340 86, 428 86" fill="none" stroke="url(#rnatDnaCoding)" stroke-width="4.5" stroke-linecap="round"/>
        <text x="20" y="82" font-size="11" font-weight="900" fill="#1E3A8A" font-family="monospace">5′</text>
        <text x="432" y="82" font-size="11" font-weight="900" fill="#1E3A8A" font-family="monospace">3′</text>
        <text x="44" y="70" font-size="9" font-weight="700" fill="#1E3A8A">Coding Strand (5′ ➔ 3′)</text>

        <!-- RNA Polymerase 3D Enzyme Blob (Center over bubble) -->
        <g filter="url(#rnatHeroShadow)">
          <path d="M 160 128 C 160 80, 205 56, 265 60 C 325 64, 345 106, 340 154 C 335 198, 275 212, 215 198 C 170 188, 160 162, 160 128 Z"
                fill="url(#rnatPol3d)" stroke="#0D9488" stroke-width="2.5" opacity="0.94"/>
          <!-- Enzyme Channel Opening -->
          <ellipse cx="230" cy="132" rx="40" ry="22" fill="#042F2E" opacity="0.32"/>
          <text x="250" y="106" text-anchor="middle" font-size="11" font-weight="800" fill="#FFFFFF" letter-spacing="0.5">RNA POLYMERASE</text>
          <text x="250" y="122" text-anchor="middle" font-size="8.5" font-weight="600" fill="#CCFBF1">Reads template 3′ ➔ 5′</text>
        </g>

        <!-- DNA Template Strand (Bottom, 3' -> 5') -->
        <path d="M 32 172 C 110 172, 150 198, 225 198 C 300 198, 340 172, 428 172" fill="none" stroke="url(#rnatDnaTemplate)" stroke-width="4.5" stroke-linecap="round"/>
        <text x="20" y="182" font-size="11" font-weight="900" fill="#0E7490" font-family="monospace">3′</text>
        <text x="432" y="182" font-size="11" font-weight="900" fill="#0E7490" font-family="monospace">5′</text>
        <text x="44" y="210" font-size="9" font-weight="700" fill="#0E7490">Template Strand (3′ ➔ 5′)</text>

        <!-- Hydrogen bond rungs before and after bubble -->
        <line x1="52" y1="86" x2="52" y2="172" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="82" y1="86" x2="82" y2="172" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="112" y1="86" x2="112" y2="172" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="382" y1="86" x2="382" y2="172" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3"/>
        <line x1="408" y1="86" x2="408" y2="172" stroke="#94A3B8" stroke-width="2" stroke-dasharray="3 3"/>

        <!-- Transient DNA-RNA Hybrid base pairs inside bubble -->
        <line x1="218" y1="168" x2="218" y2="190" stroke="#06B6D4" stroke-width="2.4"/>
        <line x1="238" y1="162" x2="238" y2="194" stroke="#06B6D4" stroke-width="2.4"/>
        <line x1="258" y1="158" x2="258" y2="195" stroke="#06B6D4" stroke-width="2.4"/>

        <!-- Nascent RNA Transcript (Cyan, 5' -> 3') -->
        <g filter="url(#rnatGlow)">
          <path d="M 115 128 C 145 142, 185 166, 268 156" fill="none" stroke="url(#rnatRnaTranscript)" stroke-width="4.8" stroke-linecap="round"/>
        </g>
        <circle cx="115" cy="128" r="5" fill="#0284C7"/>
        <text x="96" y="132" font-size="10" font-weight="900" fill="#0284C7" font-family="monospace">5′</text>
        <circle cx="268" cy="156" r="5" fill="#38BDF8"/>
        <text x="276" y="160" font-size="10" font-weight="900" fill="#0284C7" font-family="monospace">3′-OH</text>
        <text x="96" y="116" font-size="8.5" font-weight="800" fill="#0284C7">RNA Transcript</text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 1B. LEARNING MODE RESOLVER
  // --------------------------------------------------------------------------
  function getLearningMode(optionalMode) {
    if (typeof optionalMode === 'string' && (optionalMode === 'immersion' || optionalMode === 'bridge' || optionalMode === 'scaffold')) {
      return optionalMode.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      var pm = window.PlatformPreferencesStore.getLearningMode();
      if (pm && ['bridge', 'scaffold', 'immersion'].indexOf(pm.toLowerCase()) !== -1) return pm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      var lm = window.LearningModeEngine.getCurrentMode();
      if (lm && ['bridge', 'scaffold', 'immersion'].indexOf(lm.toLowerCase()) !== -1) return lm.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var sm = window.BioBridgeState.getLearningMode();
      if (sm && ['bridge', 'scaffold', 'immersion'].indexOf(sm.toLowerCase()) !== -1) return sm.toLowerCase();
    }
    return 'scaffold';
  }

  // --------------------------------------------------------------------------
  // 2. DISCOVER VISUAL (Stage 1 — Step 27E62 2.5D Semi-3D Standard)
  // --------------------------------------------------------------------------
  function renderDiscoverVisual(modeOrTopic) {
    var rawMode = getLearningMode(modeOrTopic);
    var isImmersion = (rawMode || '').toLowerCase() === 'immersion';
    return `
      <svg class="rnat-discover-hero-svg" viewBox="0 0 500 360" width="100%" height="auto" style="display:block; max-width:500px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="From Permanent DNA Archive to Dynamic RNA Working Molecules">
        <defs>
          <linearGradient id="rnatDiscBg" x1="0" y1="0" x2="500" y2="360" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0A1E3F"/>
            <stop offset="50%" stop-color="#0E2A54"/>
            <stop offset="100%" stop-color="#081830"/>
          </linearGradient>
          <radialGradient id="rnatDiscGlow" cx="250" cy="180" r="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0284C7" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#0284C7" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="rnatDnaStrand1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
          <linearGradient id="rnatDnaStrand2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="100%" stop-color="#3B82F6"/>
          </linearGradient>
          <linearGradient id="rnatMrnaGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#0284C7"/>
          </linearGradient>
          <linearGradient id="rnatTrnaGrad" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
        </defs>

        <rect width="500" height="360" rx="16" fill="url(#rnatDiscBg)"/>
        <rect width="500" height="360" rx="16" fill="url(#rnatDiscGlow)"/>
        <rect width="500" height="360" rx="16" fill="none" stroke="#1E3A8A" stroke-width="1.5"/>

        <!-- Top Badge: Cellular Environment -->
        <rect x="20" y="16" width="168" height="26" rx="6" fill="#082F49" fill-opacity="0.85" stroke="#38BDF8" stroke-width="1.2"/>
        <text x="104" y="33" fill="#E0F2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">${isImmersion ? 'Nucleus' : 'Nucleus · Nhân tế bào'}</text>

        <!-- Left: DNA Double Helix in Nucleus -->
        <g transform="translate(24, 56)">
          <rect x="0" y="0" width="144" height="280" rx="12" fill="#0F172A" fill-opacity="0.65" stroke="#334155" stroke-width="1.5"/>
          
          <rect x="10" y="12" width="124" height="26" rx="6" fill="#1E3A8A" stroke="#60A5FA" stroke-width="1.2"/>
          <text x="72" y="29.5" fill="#DBEAFE" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">DNA Archive</text>
          <text x="72" y="52" fill="#94A3B8" font-size="12.5" font-weight="700" text-anchor="middle" font-family="sans-serif">${isImmersion ? 'Stable Genomic Repository' : 'Kho lưu trữ bền vững'}</text>

          <!-- 3D Helix Curves -->
          <path d="M 32 72 C 60 72, 80 108, 112 108 C 140 108, 140 144, 112 144 C 80 144, 60 180, 32 180 C 4 180, 4 216, 32 216 C 60 216, 80 252, 112 252" fill="none" stroke="url(#rnatDnaStrand1)" stroke-width="4.5" stroke-linecap="round"/>
          <path d="M 112 72 C 80 72, 60 108, 32 108 C 4 108, 4 144, 32 144 C 60 144, 80 180, 112 180 C 140 180, 140 216, 112 216 C 80 216, 60 252, 32 252" fill="none" stroke="url(#rnatDnaStrand2)" stroke-width="4.5" stroke-linecap="round"/>

          <!-- Base Pair Rungs -->
          <line x1="45" y1="90" x2="95" y2="90" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="40" y1="126" x2="100" y2="126" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="45" y1="162" x2="95" y2="162" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="40" y1="198" x2="100" y2="198" stroke="#60A5FA" stroke-width="2.2" stroke-linecap="round"/>
          <line x1="45" y1="234" x2="95" y2="234" stroke="#93C5FD" stroke-width="2.2" stroke-linecap="round"/>
        </g>

        <!-- Center: Transcription Conversion Bridge -->
        <g transform="translate(176, 146)">
          <circle cx="26" cy="38" r="24" fill="#0369A1" fill-opacity="0.5" stroke="#38BDF8" stroke-width="2"/>
          <circle cx="26" cy="38" r="16" fill="#0284C7"/>
          <path d="M 20 38 L 32 38 M 27 33 L 33 38 L 27 43" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" fill="none"/>
          
          <rect x="-14" y="72" width="80" height="24" rx="6" fill="#082F49" stroke="#38BDF8" stroke-width="1.2"/>
          <text x="26" y="88.5" fill="#E0F2FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Transcription</text>
        </g>

        <!-- Right: 3 Specialized RNA Functional Branches -->
        <g transform="translate(248, 56)">
          <!-- Branch 1: mRNA -->
          <g transform="translate(0, 0)">
            <rect x="0" y="0" width="232" height="82" rx="10" fill="#0F172A" fill-opacity="0.8" stroke="#0284C7" stroke-width="1.5"/>
            <rect x="10" y="10" width="56" height="22" rx="4" fill="#0369A1"/>
            <text x="38" y="25.5" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">mRNA</text>
            <text x="74" y="26" fill="#7DD3FC" font-size="12.5" font-weight="800" font-family="sans-serif">Message Carrier</text>

            <path d="M 14 56 L 210 56" stroke="url(#rnatMrnaGrad)" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="36" y="46" width="34" height="20" rx="3" fill="#1E293B" stroke="#38BDF8" stroke-width="1.2"/>
            <text x="53" y="60.5" fill="#E0F2FE" font-size="12.5" font-weight="900" text-anchor="middle" font-family="monospace">AUG</text>
            <rect x="80" y="46" width="34" height="20" rx="3" fill="#1E293B" stroke="#38BDF8" stroke-width="1.2"/>
            <text x="97" y="60.5" fill="#E0F2FE" font-size="12.5" font-weight="900" text-anchor="middle" font-family="monospace">CUG</text>
            <rect x="124" y="46" width="34" height="20" rx="3" fill="#1E293B" stroke="#F43F5E" stroke-width="1.2"/>
            <text x="141" y="60.5" fill="#FFE4E6" font-size="12.5" font-weight="900" text-anchor="middle" font-family="monospace">UAA</text>
          </g>

          <!-- Branch 2: tRNA -->
          <g transform="translate(0, 98)">
            <rect x="0" y="0" width="232" height="82" rx="10" fill="#0F172A" fill-opacity="0.8" stroke="#D97706" stroke-width="1.5"/>
            <rect x="10" y="10" width="56" height="22" rx="4" fill="#B45309"/>
            <text x="38" y="25.5" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">tRNA</text>
            <text x="74" y="26" fill="#FCD34D" font-size="12.5" font-weight="800" font-family="sans-serif">Amino Acid Adaptor</text>

            <circle cx="34" cy="56" r="9" fill="#F59E0B" stroke="#FEF3C7" stroke-width="1.2"/>
            <text x="34" y="60" fill="#78350F" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">Met</text>
            <path d="M 44 56 C 66 44, 86 68, 116 56" stroke="url(#rnatTrnaGrad)" stroke-width="4" stroke-linecap="round"/>
            <rect x="120" y="46" width="98" height="20" rx="4" fill="#451A03" stroke="#FBBF24" stroke-width="1.2"/>
            <text x="169" y="60.5" fill="#FEF3C7" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Anticodon: UAC</text>
          </g>

          <!-- Branch 3: rRNA -->
          <g transform="translate(0, 196)">
            <rect x="0" y="0" width="232" height="84" rx="10" fill="#0F172A" fill-opacity="0.8" stroke="#7C3AED" stroke-width="1.5"/>
            <rect x="10" y="10" width="56" height="22" rx="4" fill="#6D28D9"/>
            <text x="38" y="25.5" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">rRNA</text>
            <text x="74" y="26" fill="#DDD6FE" font-size="12.5" font-weight="800" font-family="sans-serif">Ribosome Core</text>

            <ellipse cx="44" cy="56" rx="22" ry="14" fill="#4C1D95" stroke="#A78BFA" stroke-width="1.5"/>
            <text x="44" y="60.5" fill="#EDE9FE" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Subunits</text>
            <rect x="76" y="46" width="144" height="20" rx="4" fill="#2E1065" stroke="#C084FC" stroke-width="1.2"/>
            <text x="148" y="60.5" fill="#F5F3FF" font-size="12.5" font-weight="800" text-anchor="middle" font-family="sans-serif">Catalytic Peptidyl Core</text>
          </g>
        </g>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 3. BIOLEXICON MINI VISUALS (16 Terms — Step 27E38 2.5D Semi-3D Standard)
  // --------------------------------------------------------------------------
  function renderTermMiniVisual(termId) {
    function wrapSvg(inner, caption, label) {
      return `
        <svg class="term-schematic-svg" viewBox="0 0 460 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || caption}">
          <defs>
            <linearGradient id="rnatCardBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F8FAFC"/>
              <stop offset="60%" stop-color="#F0F9FF"/>
              <stop offset="100%" stop-color="#E0F2FE"/>
            </linearGradient>
            <linearGradient id="rnatDnaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#1E3A8A"/>
              <stop offset="50%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="rnatRnaGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0284C7"/>
              <stop offset="60%" stop-color="#0D9488"/>
              <stop offset="100%" stop-color="#059669"/>
            </linearGradient>
            <linearGradient id="rnatPolGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#14B8A6"/>
              <stop offset="45%" stop-color="#0D9488"/>
              <stop offset="85%" stop-color="#0F766E"/>
              <stop offset="100%" stop-color="#042F2E"/>
            </linearGradient>
            <linearGradient id="rnatTrnaGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#A78BFA"/>
              <stop offset="45%" stop-color="#7C3AED"/>
              <stop offset="85%" stop-color="#6D28D9"/>
              <stop offset="100%" stop-color="#4C1D95"/>
            </linearGradient>
            <linearGradient id="rnatRibLg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#A855F7"/>
              <stop offset="50%" stop-color="#7E22CE"/>
              <stop offset="100%" stop-color="#581C87"/>
            </linearGradient>
            <linearGradient id="rnatRibSm" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#818CF8"/>
              <stop offset="50%" stop-color="#4F46E5"/>
              <stop offset="100%" stop-color="#312E81"/>
            </linearGradient>
            <linearGradient id="rnatAmber" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FCD34D"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
            <linearGradient id="rnatRose" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDA4AF"/>
              <stop offset="50%" stop-color="#F43F5E"/>
              <stop offset="100%" stop-color="#BE123C"/>
            </linearGradient>
            <linearGradient id="rnatEmerald" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#6EE7B7"/>
              <stop offset="50%" stop-color="#10B981"/>
              <stop offset="100%" stop-color="#047857"/>
            </linearGradient>
            <radialGradient id="rnatPhosSphere" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="40%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </radialGradient>
            <radialGradient id="rnatAaSphere" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="45%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </radialGradient>
            <filter id="rnatDropSh" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="3.5" stdDeviation="3.5" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
            <filter id="rnatCardSh" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.08"/>
            </filter>
          </defs>
          <rect x="2" y="2" width="456" height="176" rx="14" fill="url(#rnatCardBg)" stroke="#BAE6FD" stroke-width="1.2"/>
          ${inner}
        </svg>
        <div class="term-schematic-caption">${caption}</div>
      `;
    }

    switch (termId) {
      case 'rnaMolecule':
      case 'rna':
        return wrapSvg(`
          <!-- 2.5D Single-Stranded RNA Ribbon -->
          <g filter="url(#rnatDropSh)">
            <!-- Backbone Depth Underlay -->
            <path d="M 46 94 C 95 46, 150 134, 215 78 C 280 22, 345 138, 414 74" fill="none" stroke="#042F2E" stroke-width="7" stroke-linecap="round" opacity="0.35"/>
            <!-- Main Phosphodiester Ribbon -->
            <path d="M 46 92 C 95 44, 150 132, 215 76 C 280 20, 345 136, 414 72" fill="none" stroke="url(#rnatRnaGrad)" stroke-width="5.5" stroke-linecap="round"/>
            <!-- Specular Highlight Ribbon -->
            <path d="M 46 91 C 95 43, 150 131, 215 75 C 280 19, 345 135, 414 71" fill="none" stroke="#CCFBF1" stroke-width="1.6" stroke-linecap="round" opacity="0.65"/>
          </g>

          <!-- 2.5D Protruding Nitrogenous Bases -->
          <g stroke-linecap="round">
            <!-- Base 1: U -->
            <line x1="88" y1="67" x2="98" y2="44" stroke="#DC2626" stroke-width="3"/>
            <g filter="url(#rnatCardSh)">
              <rect x="86" y="26" width="24" height="20" rx="5" fill="#EF4444" stroke="#B91C1C" stroke-width="1.2"/>
              <text x="98" y="40" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">U</text>
            </g>

            <!-- Base 2: A -->
            <line x1="152" y1="120" x2="152" y2="140" stroke="#1D4ED8" stroke-width="3"/>
            <g filter="url(#rnatCardSh)">
              <rect x="140" y="138" width="24" height="20" rx="5" fill="#2563EB" stroke="#1E40AF" stroke-width="1.2"/>
              <text x="152" y="152" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">A</text>
            </g>

            <!-- Base 3: G -->
            <line x1="216" y1="76" x2="216" y2="52" stroke="#B45309" stroke-width="3"/>
            <g filter="url(#rnatCardSh)">
              <rect x="204" y="34" width="24" height="20" rx="5" fill="#D97706" stroke="#92400E" stroke-width="1.2"/>
              <text x="216" y="48" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">G</text>
            </g>

            <!-- Base 4: C -->
            <line x1="278" y1="40" x2="278" y2="20" stroke="#6D28D9" stroke-width="3"/>
            <g filter="url(#rnatCardSh)">
              <rect x="266" y="10" width="24" height="20" rx="5" fill="#7C3AED" stroke="#5B21B6" stroke-width="1.2"/>
              <text x="278" y="24" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">C</text>
            </g>

            <!-- Base 5: U -->
            <line x1="352" y1="128" x2="352" y2="146" stroke="#DC2626" stroke-width="3"/>
            <g filter="url(#rnatCardSh)">
              <rect x="340" y="142" width="24" height="20" rx="5" fill="#EF4444" stroke="#B91C1C" stroke-width="1.2"/>
              <text x="352" y="156" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">U</text>
            </g>
          </g>

          <!-- 5′ End Pill Badge -->
          <g filter="url(#rnatCardSh)">
            <rect x="22" y="80" width="48" height="24" rx="12" fill="#0284C7" stroke="#0369A1" stroke-width="1.4"/>
            <text x="46" y="96" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">5′ End</text>
          </g>

          <!-- 3′-OH End Pill Badge -->
          <g filter="url(#rnatCardSh)">
            <rect x="388" y="60" width="58" height="24" rx="12" fill="#0D9488" stroke="#0F766E" stroke-width="1.4"/>
            <text x="417" y="76" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">3′-OH</text>
          </g>

          <!-- Central Descriptive Badge (No line cut) -->
          <g filter="url(#rnatCardSh)">
            <rect x="110" y="86" width="240" height="26" rx="8" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.3"/>
            <text x="230" y="103" font-size="10.5" font-weight="800" fill="#0369A1" text-anchor="middle">Single-Stranded Polynucleotide (A, U, G, C)</text>
          </g>
        `, 'Single-stranded polymer of ribonucleotides linked by 3′–5′ phosphodiester bonds, containing ribose and uracil.', 'RNA Molecule Schematic');

      case 'ribonucleotide':
        return wrapSvg(`
          <!-- Exploded 2.5D Architecture: Phosphate + Ribose (with 2'-OH) + Nitrogenous Base -->
          <!-- Top Title Badge -->
          <g filter="url(#rnatCardSh)">
            <rect x="135" y="12" width="190" height="22" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.2"/>
            <text x="230" y="27" font-size="10" font-weight="800" fill="#0369A1" text-anchor="middle">Ribonucleotide Monomer Architecture</text>
          </g>

          <!-- Component 1: 5'-Phosphate (3D Sphere) -->
          <g transform="translate(32, 48)">
            <g filter="url(#rnatDropSh)">
              <!-- Shading Underlay -->
              <circle cx="36" cy="48" r="26" fill="#92400E" opacity="0.3"/>
              <!-- Volumetric Sphere -->
              <circle cx="36" cy="46" r="25" fill="url(#rnatPhosSphere)" stroke="#B45309" stroke-width="2"/>
              <!-- Specular Light -->
              <circle cx="28" cy="38" r="7" fill="#FFFFFF" opacity="0.6"/>
              <text x="36" y="47" font-size="15" font-weight="900" fill="#FFF" text-anchor="middle">P</text>
              <text x="36" y="61" font-size="7.5" font-weight="800" fill="#78350F" text-anchor="middle">PO₄³⁻</text>
            </g>
            <g filter="url(#rnatCardSh)">
              <rect x="-4" y="82" width="80" height="20" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1.1"/>
              <text x="36" y="96" font-size="8.5" font-weight="800" fill="#92400E" text-anchor="middle">5′-Phosphate</text>
            </g>
          </g>

          <!-- Phosphoester Connector to 5' Carbon -->
          <line x1="94" y1="94" x2="152" y2="94" stroke="#64748B" stroke-width="3.5" stroke-linecap="round"/>
          <text x="123" y="88" font-size="8" font-weight="800" fill="#64748B" text-anchor="middle">Ester bond</text>

          <!-- Component 2: 2.5D Ribose Sugar Ring -->
          <g transform="translate(156, 42)">
            <g filter="url(#rnatDropSh)">
              <!-- 2.5D Extruded Furanose Shadow -->
              <polygon points="68,26 122,50 105,94 35,94 18,50" fill="#0284C7" opacity="0.25" transform="translate(0, 4)"/>
              <!-- 2.5D Pentose Body -->
              <polygon points="68,26 122,50 105,94 35,94 18,50" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.2"/>
              <!-- Oxygen Apex Sphere -->
              <circle cx="68" cy="26" r="10" fill="#FFFFFF" stroke="#0284C7" stroke-width="2"/>
              <text x="68" y="30" font-size="11" font-weight="900" fill="#0369A1" text-anchor="middle">O</text>
              <!-- Carbon labels -->
              <text x="126" y="48" font-size="8.5" font-weight="900" fill="#0F766E">C1′</text>
              <text x="109" y="106" font-size="9" font-weight="900" fill="#DC2626">C2′</text>
              <text x="25" y="106" font-size="8.5" font-weight="900" fill="#0284C7">C3′</text>
              <text x="8" y="48" font-size="8.5" font-weight="800" fill="#64748B">C4′</text>
              <text x="68" y="62" font-size="10.5" font-weight="900" fill="#0369A1" text-anchor="middle">Ribose</text>
              <text x="68" y="74" font-size="7.5" font-weight="700" fill="#0284C7" text-anchor="middle">C₅H₁₀O₅</text>
            </g>

            <!-- Distinct 2'-OH Hydroxyl Group Badge -->
            <circle cx="105" cy="94" r="7" fill="#EF4444" stroke="#FFF" stroke-width="1.5" filter="url(#rnatDropSh)"/>
            <g filter="url(#rnatCardSh)">
              <rect x="76" y="108" width="86" height="22" rx="6" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.4"/>
              <text x="119" y="123" font-size="9" font-weight="900" fill="#DC2626" text-anchor="middle">★ 2′-OH Group</text>
            </g>
          </g>

          <!-- Glycosidic Connector to Base -->
          <line x1="278" y1="92" x2="330" y2="92" stroke="#10B981" stroke-width="3.5" stroke-linecap="round"/>
          <text x="304" y="86" font-size="8" font-weight="800" fill="#047857" text-anchor="middle">Glycosidic</text>

          <!-- Component 3: 2.5D Nitrogenous Base Prism -->
          <g transform="translate(330, 52)" filter="url(#rnatDropSh)">
            <!-- Prismatic Base Body -->
            <rect x="0" y="0" width="100" height="64" rx="10" fill="#DCFCE7" stroke="#10B981" stroke-width="2"/>
            <rect x="4" y="4" width="92" height="14" rx="4" fill="#BBF7D0" opacity="0.6"/>
            <text x="50" y="32" font-size="11" font-weight="900" fill="#065F46" text-anchor="middle">Base (A/U/G/C)</text>
            <text x="50" y="48" font-size="8.5" font-weight="700" fill="#047857" text-anchor="middle">Attached at 1′</text>
          </g>
          <g filter="url(#rnatCardSh)" transform="translate(336, 126)">
            <rect x="0" y="0" width="88" height="20" rx="5" fill="#FFFFFF" stroke="#10B981" stroke-width="1.1"/>
            <text x="44" y="14" font-size="8.5" font-weight="800" fill="#065F46" text-anchor="middle">Nitrogenous Base</text>
          </g>
        `, 'Building block of RNA: phosphate group + ribose sugar (with 2′-OH) + nitrogenous base (A, U, G, or C).', 'Ribonucleotide Monomer Schematic');

      case 'ribose':
        return wrapSvg(`
          <!-- 2.5D Furanose Ring with Highlighted 2'-OH and Carbons -->
          <g transform="translate(70, 20)">
            <!-- Extruded 3D Base Shadow -->
            <polygon points="160,26 226,56 204,106 116,106 94,56" fill="#0284C7" opacity="0.22" transform="translate(0, 4)"/>
            <!-- Pentose Ring Face -->
            <polygon points="160,26 226,56 204,106 116,106 94,56" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5" filter="url(#rnatDropSh)"/>
            
            <!-- Ring Oxygen Apex Sphere -->
            <circle cx="160" cy="26" r="12" fill="#FFFFFF" stroke="#0284C7" stroke-width="2.4" filter="url(#rnatCardSh)"/>
            <text x="160" y="31" font-size="13" font-weight="900" fill="#0369A1" text-anchor="middle">O</text>
            
            <!-- Center Ring Label -->
            <text x="160" y="68" font-size="12" font-weight="900" fill="#0369A1" text-anchor="middle">Ribose</text>
            <text x="160" y="82" font-size="9" font-weight="700" fill="#0284C7" text-anchor="middle">C₅H₁₀O₅</text>

            <!-- 5'-CH2OH Branch & Callout -->
            <line x1="94" y1="56" x2="60" y2="34" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
            <g filter="url(#rnatCardSh)">
              <rect x="-8" y="16" width="76" height="24" rx="6" fill="#DBEAFE" stroke="#3B82F6" stroke-width="1.3"/>
              <text x="30" y="32" font-size="9.5" font-weight="800" fill="#1E40AF" text-anchor="middle">5′-CH₂OH</text>
            </g>

            <!-- 1' to Base Branch & Callout -->
            <line x1="226" y1="56" x2="258" y2="38" stroke="#10B981" stroke-width="3" stroke-linecap="round"/>
            <g filter="url(#rnatCardSh)">
              <rect x="256" y="20" width="84" height="24" rx="6" fill="#DCFCE7" stroke="#10B981" stroke-width="1.3"/>
              <text x="298" y="36" font-size="9" font-weight="800" fill="#065F46" text-anchor="middle">1′ (to Base)</text>
            </g>

            <!-- 3'-OH Branch & Callout -->
            <line x1="116" y1="106" x2="98" y2="128" stroke="#0284C7" stroke-width="2.5" stroke-linecap="round"/>
            <g filter="url(#rnatCardSh)">
              <rect x="52" y="122" width="76" height="22" rx="6" fill="#F1F5F9" stroke="#64748B" stroke-width="1.2"/>
              <text x="90" y="137" font-size="9" font-weight="800" fill="#334155" text-anchor="middle">3′-OH End</text>
            </g>

            <!-- 2'-OH Distinct Branch & Special Callout -->
            <line x1="204" y1="106" x2="222" y2="128" stroke="#EF4444" stroke-width="3" stroke-linecap="round"/>
            <circle cx="204" cy="106" r="7" fill="#EF4444" stroke="#FFF" stroke-width="1.6" filter="url(#rnatDropSh)"/>
            <g filter="url(#rnatCardSh)">
              <rect x="180" y="120" width="135" height="26" rx="8" fill="#FEF2F2" stroke="#EF4444" stroke-width="1.6"/>
              <text x="247" y="137" font-size="10" font-weight="900" fill="#DC2626" text-anchor="middle">★ 2′-OH Hydroxyl</text>
            </g>
          </g>
        `, '5-carbon pentose sugar in RNA with a 2′-OH hydroxyl group, conferring chemical versatility and susceptibility to hydrolysis.', 'Ribose Pentose Ring Schematic');

      case 'uracil':
        return wrapSvg(`
          <!-- Uracil (U) vs Adenine (A) Base Pairing Structure -->
          <g transform="translate(24, 18)">
            <!-- Left Card: Uracil 2.5D Pyrimidine -->
            <g filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="156" height="114" rx="12" fill="#FEF2F2" stroke="#EF4444" stroke-width="2"/>
              <g filter="url(#rnatCardSh)">
                <rect x="16" y="10" width="124" height="22" rx="5" fill="#EF4444"/>
                <text x="78" y="25" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">URACIL (U)</text>
              </g>
              <!-- Pyrimidine Hexagon 2.5D -->
              <polygon points="78,42 108,58 108,90 78,106 48,90 48,58" fill="#FEE2E2" stroke="#DC2626" stroke-width="2.4"/>
              <text x="78" y="80" font-size="20" font-weight="900" fill="#991B1B" text-anchor="middle">U</text>
            </g>

            <!-- Center: 2 Hydrogen Bonds Callout -->
            <g transform="translate(162, 38)">
              <line x1="4" y1="18" x2="48" y2="18" stroke="#EF4444" stroke-width="2.8" stroke-dasharray="4 3"/>
              <line x1="4" y1="34" x2="48" y2="34" stroke="#EF4444" stroke-width="2.8" stroke-dasharray="4 3"/>
              <g filter="url(#rnatCardSh)">
                <rect x="-2" y="44" width="56" height="20" rx="5" fill="#FFFFFF" stroke="#EF4444" stroke-width="1.2"/>
                <text x="26" y="58" font-size="8" font-weight="800" fill="#DC2626" text-anchor="middle">2 H-bonds</text>
              </g>
            </g>

            <!-- Right Card: Adenine 2.5D Purine Docking -->
            <g transform="translate(224, 0)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="180" height="114" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
              <g filter="url(#rnatCardSh)">
                <rect x="28" y="10" width="124" height="22" rx="5" fill="#2563EB"/>
                <text x="90" y="25" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">ADENINE (A)</text>
              </g>
              <rect x="35" y="44" width="110" height="56" rx="8" fill="#DBEAFE" stroke="#1D4ED8" stroke-width="1.8"/>
              <text x="90" y="80" font-size="20" font-weight="900" fill="#1E40AF" text-anchor="middle">A</text>
            </g>

            <!-- Bottom Shared Science Fact Pill -->
            <g filter="url(#rnatCardSh)" transform="translate(30, 124)">
              <rect x="0" y="0" width="350" height="22" rx="6" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.2"/>
              <text x="175" y="15" font-size="9" font-weight="800" fill="#92400E" text-anchor="middle">Replaces Thymine in RNA · Lacks C5 methyl (-CH₃) group · Pairs A = U</text>
            </g>
          </g>
        `, 'Pyrimidine base unique to RNA that replaces thymine, pairing specifically with adenine via two hydrogen bonds.', 'Uracil Base Schematic');

      case 'messengerRna':
      case 'mrna':
        return wrapSvg(`
          <!-- Eukaryotic mRNA Anatomy 2.5D -->
          <g transform="translate(18, 22)">
            <!-- 5' Cap (m7G) Block -->
            <g filter="url(#rnatDropSh)">
              <rect x="0" y="30" width="56" height="42" rx="8" fill="url(#rnatAmber)" stroke="#B45309" stroke-width="1.8"/>
              <rect x="4" y="34" width="48" height="10" rx="3" fill="#FEF3C7" opacity="0.6"/>
              <text x="28" y="48" font-size="9" font-weight="900" fill="#78350F" text-anchor="middle">5′ CAP</text>
              <text x="28" y="62" font-size="7.5" font-weight="800" fill="#92400E" text-anchor="middle">m⁷G</text>
            </g>

            <!-- 5' UTR Connector -->
            <rect x="58" y="42" width="32" height="18" rx="4" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.2"/>
            <text x="74" y="55" font-size="8" font-weight="800" fill="#475569" text-anchor="middle">5′UTR</text>

            <!-- Coding Sequence (CDS) Main Banner -->
            <g transform="translate(94, 20)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="226" height="62" rx="10" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
              <text x="113" y="16" font-size="9.5" font-weight="800" fill="#065F46" text-anchor="middle">CODING SEQUENCE (CDS)</text>
              
              <!-- Codon 1: START AUG -->
              <rect x="10" y="24" width="48" height="30" rx="5" fill="#10B981"/>
              <text x="34" y="40" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">AUG</text>
              <text x="34" y="50" font-size="6.5" font-weight="700" fill="#D1FAE5" text-anchor="middle">START</text>

              <!-- Codon 2: GCA -->
              <rect x="64" y="24" width="44" height="30" rx="5" fill="#0D9488"/>
              <text x="86" y="44" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">GCA</text>

              <!-- Codon 3: UUC -->
              <rect x="114" y="24" width="44" height="30" rx="5" fill="#0D9488"/>
              <text x="136" y="44" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">UUC</text>

              <!-- Codon 4: STOP UAA -->
              <rect x="164" y="24" width="52" height="30" rx="5" fill="#EF4444"/>
              <text x="190" y="40" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">UAA</text>
              <text x="190" y="50" font-size="6.5" font-weight="700" fill="#FEE2E2" text-anchor="middle">STOP</text>
            </g>

            <!-- 3' UTR Connector -->
            <rect x="324" y="42" width="30" height="18" rx="4" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.2"/>
            <text x="339" y="55" font-size="8" font-weight="800" fill="#475569" text-anchor="middle">3′UTR</text>

            <!-- Poly(A) Tail -->
            <g transform="translate(358, 30)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="66" height="42" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.8"/>
              <text x="33" y="18" font-size="9" font-weight="900" fill="#1E40AF" text-anchor="middle">POLY(A)</text>
              <text x="33" y="32" font-size="8" font-weight="700" fill="#2563EB" text-anchor="middle">~200 A</text>
            </g>

            <!-- Bottom Instruction Card -->
            <g filter="url(#rnatCardSh)" transform="translate(42, 98)">
              <rect x="0" y="0" width="340" height="24" rx="6" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.2"/>
              <text x="170" y="16" font-size="9.5" font-weight="700" fill="#0F172A" text-anchor="middle">Translational Template: Read 5′ ➔ 3′ by Ribosome into Polypeptide</text>
            </g>
          </g>
        `, 'Linear single-stranded transcript carrying genetic instructions from DNA to ribosomes for translation.', 'Messenger RNA (mRNA) Schematic');

      case 'transferRna':
      case 'trna':
        return wrapSvg(`
          <!-- Step 27E51 tRNA Standard: 2.5D Volumetric Cloverleaf / L-Fold with Clean Callouts -->
          <!-- Amino Acid Sphere at 3' CCA End -->
          <g filter="url(#rnatDropSh)">
            <!-- Carried Amino Acid Sphere -->
            <circle cx="230" cy="24" r="16" fill="url(#rnatAaSphere)" stroke="#B45309" stroke-width="2"/>
            <circle cx="224" cy="18" r="5" fill="#FFFFFF" opacity="0.65"/>
            <text x="230" y="28" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">Met</text>
          </g>

          <!-- Callout Chip: 3' CCA Acceptor End -->
          <g filter="url(#rnatCardSh)">
            <line x1="248" y1="24" x2="276" y2="24" stroke="#D97706" stroke-width="1.4" stroke-dasharray="3 2"/>
            <rect x="276" y="12" width="162" height="26" rx="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1.3"/>
            <text x="357" y="29" font-size="9.5" font-weight="800" fill="#B45309" text-anchor="middle">3′-CCA Acceptor End (Met)</text>
          </g>

          <!-- 2.5D Volumetric tRNA Cloverleaf Body -->
          <g filter="url(#rnatDropSh)">
            <!-- 3D Shadow Tube -->
            <path d="M 224 40 L 224 54 C 204 50, 162 52, 162 72 C 162 90, 204 90, 218 76 L 218 98 C 202 104, 202 128, 230 128 C 258 128, 258 104, 242 98 L 242 76 C 256 90, 298 90, 298 72 C 298 52, 256 50, 236 54 L 236 40 Z"
                  fill="#4C1D95" opacity="0.35" transform="translate(0, 3)"/>
            <!-- Main Volumetric Gradient Body -->
            <path d="M 224 40 L 224 54 C 204 50, 162 52, 162 72 C 162 90, 204 90, 218 76 L 218 98 C 202 104, 202 128, 230 128 C 258 128, 258 104, 242 98 L 242 76 C 256 90, 298 90, 298 72 C 298 52, 256 50, 236 54 L 236 40 Z"
                  fill="url(#rnatTrnaGrad)" stroke="#5B21B6" stroke-width="2.2"/>
            <!-- Specular 3D Highlight Loop -->
            <path d="M 226 42 L 226 53 C 208 50, 168 53, 168 70 C 168 84, 204 84, 218 73 L 218 99 C 206 104, 206 124, 230 124 C 254 124, 254 104, 242 99 L 242 73 C 256 84, 292 84, 292 70 C 292 53, 252 50, 234 53 L 234 42"
                  fill="none" stroke="#DDD6FE" stroke-width="1.4" opacity="0.55"/>
          </g>

          <!-- D Loop Callout (Left) -->
          <g filter="url(#rnatCardSh)">
            <line x1="160" y1="72" x2="114" y2="72" stroke="#7C3AED" stroke-width="1.3" stroke-dasharray="3 2"/>
            <rect x="24" y="60" width="90" height="24" rx="6" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.2"/>
            <text x="69" y="76" font-size="9" font-weight="800" fill="#6D28D9" text-anchor="middle">D Loop</text>
          </g>

          <!-- TΨC Loop Callout (Right) -->
          <g filter="url(#rnatCardSh)">
            <line x1="300" y1="72" x2="346" y2="72" stroke="#7C3AED" stroke-width="1.3" stroke-dasharray="3 2"/>
            <rect x="346" y="60" width="94" height="24" rx="6" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.2"/>
            <text x="393" y="76" font-size="9" font-weight="800" fill="#6D28D9" text-anchor="middle">TΨC Loop</text>
          </g>

          <!-- Anticodon Loop (Bottom) & Triplet Callout -->
          <g transform="translate(145, 134)" filter="url(#rnatCardSh)">
            <rect x="0" y="0" width="170" height="34" rx="8" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.6"/>
            <text x="85" y="16" font-size="8.5" font-weight="800" fill="#6D28D9" text-anchor="middle">Anticodon Loop (3′ ➔ 5′)</text>
            <rect x="55" y="19" width="60" height="13" rx="3" fill="#EDE9FE"/>
            <text x="85" y="29" font-size="10.5" font-weight="900" fill="#5B21B6" text-anchor="middle">3′-UAC-5′</text>
          </g>
        `, 'Adapter molecule with cloverleaf/L-shaped fold, carrying a specific amino acid at 3′-CCA and an anticodon loop.', 'Transfer RNA (tRNA) Schematic');

      case 'ribosomalRna':
      case 'rrna':
        return wrapSvg(`
          <!-- Step 27E51 rRNA & Ribosome Standard: 2.5D Volumetric Subunits, Safe mRNA Groove & Ribozyme Emphasis -->
          <!-- Top Left Callout: Large Subunit -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="22" width="148" height="26" rx="6" fill="#FFFFFF" stroke="#7C3AED" stroke-width="1.3"/>
            <text x="98" y="39" font-size="9.5" font-weight="800" fill="#6B21A8" text-anchor="middle">Large Subunit (50S / 60S)</text>
          </g>

          <!-- Top Right Callout: Peptidyl Transferase Center -->
          <g filter="url(#rnatCardSh)">
            <rect x="286" y="22" width="152" height="26" rx="6" fill="#FEF3C7" stroke="#D97706" stroke-width="1.4"/>
            <text x="362" y="39" font-size="9.5" font-weight="900" fill="#92400E" text-anchor="middle">PTC (Ribozyme Catalyst)</text>
          </g>

          <!-- Large Ribosomal Subunit (2.5D Dome) -->
          <g filter="url(#rnatDropSh)">
            <!-- Volumetric Shadow Underlay -->
            <ellipse cx="230" cy="54" rx="95" ry="36" fill="#4C1D95" opacity="0.3"/>
            <!-- Main Dome -->
            <ellipse cx="230" cy="50" rx="92" ry="34" fill="url(#rnatRibLg)" stroke="#581C87" stroke-width="2.2"/>
            <!-- Specular Highlight Ellipse -->
            <ellipse cx="230" cy="38" rx="72" ry="16" fill="#C084FC" opacity="0.35"/>
            <!-- Peptidyl Transferase Active Pocket -->
            <circle cx="230" cy="56" r="14" fill="#F59E0B" stroke="#FFF" stroke-width="1.5" filter="url(#rnatCardSh)"/>
            <text x="230" y="60" font-size="8.5" font-weight="900" fill="#FFF" text-anchor="middle">rRNA</text>
          </g>

          <!-- mRNA Strand (Running safely through inter-subunit cleft - NO text collision!) -->
          <g filter="url(#rnatDropSh)">
            <line x1="28" y1="88" x2="432" y2="88" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="28" y1="88" x2="432" y2="88" stroke="#38BDF8" stroke-width="1.8" stroke-linecap="round" opacity="0.7"/>
          </g>
          <!-- 5' and 3' mRNA end badges -->
          <g filter="url(#rnatCardSh)">
            <rect x="18" y="78" width="46" height="20" rx="10" fill="#0284C7"/>
            <text x="41" y="92" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">5′ mRNA</text>
            <rect x="396" y="78" width="46" height="20" rx="10" fill="#0D9488"/>
            <text x="419" y="92" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">3′ mRNA</text>
          </g>

          <!-- Small Ribosomal Subunit (2.5D Base) -->
          <g filter="url(#rnatDropSh)">
            <!-- Volumetric Shadow Underlay -->
            <ellipse cx="230" cy="120" rx="78" ry="26" fill="#1E1B4B" opacity="0.3"/>
            <!-- Main Small Subunit Body -->
            <ellipse cx="230" cy="118" rx="76" ry="24" fill="url(#rnatRibSm)" stroke="#312E81" stroke-width="2"/>
            <!-- Specular Highlight -->
            <ellipse cx="230" cy="110" rx="58" ry="11" fill="#A5B4FC" opacity="0.3"/>
            <text x="230" y="122" font-size="10" font-weight="900" fill="#FFFFFF" text-anchor="middle">Decoding Center</text>
          </g>

          <!-- Bottom Left Callout: Small Subunit -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="132" width="148" height="26" rx="6" fill="#FFFFFF" stroke="#4338CA" stroke-width="1.3"/>
            <text x="98" y="149" font-size="9.5" font-weight="800" fill="#312E81" text-anchor="middle">Small Subunit (30S / 40S)</text>
          </g>

          <!-- Bottom Right Callout: Catalytic Ribozyme -->
          <g filter="url(#rnatCardSh)">
            <rect x="286" y="132" width="152" height="26" rx="6" fill="#EEF2FF" stroke="#4F46E5" stroke-width="1.3"/>
            <text x="362" y="149" font-size="9" font-weight="800" fill="#3730A3" text-anchor="middle">rRNA acts as Ribozyme</text>
          </g>
        `, 'Structural and catalytic RNA component of ribosomes, functioning as a ribozyme to catalyze peptide bond formation.', 'Ribosomal RNA (rRNA) & Ribosome Schematic');

      case 'transcription':
        return wrapSvg(`
          <!-- Step 27E51 Transcription Standard: 2.5D RNA Polymerase, Clear Bubble, Separate Strands & Nascent RNA -->
          <!-- Top Callout: Coding Strand (5' -> 3') -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="16" width="150" height="24" rx="6" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.2"/>
            <text x="99" y="32" font-size="9" font-weight="800" fill="#1E40AF" text-anchor="middle">Coding Strand (5′ ➔ 3′)</text>
          </g>

          <!-- Top-Center Callout: RNA Polymerase Enzyme -->
          <g filter="url(#rnatCardSh)">
            <rect x="188" y="12" width="168" height="26" rx="7" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.5"/>
            <text x="272" y="29" font-size="10" font-weight="900" fill="#0F766E" text-anchor="middle">RNA Polymerase (2.5D)</text>
          </g>

          <!-- DNA Coding Strand (Non-template, 5' -> 3') -->
          <path d="M 24 52 C 110 52, 140 32, 230 32 C 320 32, 350 52, 436 52" fill="none" stroke="url(#rnatDnaGrad)" stroke-width="4.5" stroke-linecap="round"/>
          <text x="14" y="56" font-size="10" font-weight="900" fill="#1E3A8A">5′</text>
          <text x="442" y="56" font-size="10" font-weight="900" fill="#1E3A8A">3′</text>

          <!-- 2.5D Volumetric RNA Polymerase Enzyme Complex -->
          <g filter="url(#rnatDropSh)">
            <!-- Base Shadow -->
            <path d="M 180 84 C 180 44, 225 28, 290 30 C 350 32, 370 70, 362 114 C 354 148, 290 154, 230 144 C 190 136, 180 114, 180 84 Z"
                  fill="#042F2E" opacity="0.32" transform="translate(0, 4)"/>
            <!-- Main Enzyme Body -->
            <path d="M 180 84 C 180 44, 225 28, 290 30 C 350 32, 370 70, 362 114 C 354 148, 290 154, 230 144 C 190 136, 180 114, 180 84 Z"
                  fill="url(#rnatPolGrad)" stroke="#047857" stroke-width="2.4"/>
            <!-- Active Site Cleft Specular Highlight -->
            <ellipse cx="275" cy="88" rx="55" ry="24" fill="#0D9488" opacity="0.5"/>
            <ellipse cx="270" cy="74" rx="42" ry="12" fill="#5EEAD4" opacity="0.3"/>
          </g>

          <!-- DNA Template Strand (3' -> 5', read by enzyme) -->
          <path d="M 24 116 C 110 116, 140 136, 230 136 C 320 136, 350 116, 436 116" fill="none" stroke="url(#rnatDnaGrad)" stroke-width="4.5" stroke-linecap="round"/>
          <text x="14" y="120" font-size="10" font-weight="900" fill="#1E3A8A">3′</text>
          <text x="442" y="120" font-size="10" font-weight="900" fill="#1E3A8A">5′</text>

          <!-- Nascent RNA Transcript (5' -> 3' Emerging from Enzyme) -->
          <g filter="url(#rnatDropSh)">
            <path d="M 104 84 C 145 92, 190 110, 275 104" fill="none" stroke="#06B6D4" stroke-width="4.8" stroke-linecap="round"/>
            <path d="M 104 84 C 145 92, 190 110, 275 104" fill="none" stroke="#67E8F9" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
          </g>

          <!-- Nascent RNA Exit Callout -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="74" width="134" height="22" rx="6" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.3"/>
            <text x="91" y="89" font-size="9" font-weight="800" fill="#0369A1" text-anchor="middle">Nascent RNA (5′ ➔ 3′)</text>
          </g>

          <!-- Bottom Left Callout: Template Strand -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="138" width="156" height="24" rx="6" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.2"/>
            <text x="102" y="154" font-size="9" font-weight="800" fill="#0F766E" text-anchor="middle">Template Strand (3′ ➔ 5′)</text>
          </g>

          <!-- Bottom Right Callout: Reading Direction -->
          <g filter="url(#rnatCardSh)">
            <rect x="248" y="138" width="188" height="24" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.2"/>
            <text x="342" y="154" font-size="8.5" font-weight="800" fill="#047857" text-anchor="middle">Reads 3′ ➔ 5′ · Synthesizes 5′ ➔ 3′</text>
          </g>
        `, 'Enzymatic synthesis of an RNA transcript from a DNA template strand by RNA polymerase (5′ → 3′).', 'Transcription Mechanism Schematic');

      case 'rnaPolymerase':
        return wrapSvg(`
          <!-- 2.5D RNA Polymerase Holoenzyme Architecture -->
          <!-- Top Left Callout: No Primer Required -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="16" width="168" height="26" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.4"/>
            <text x="108" y="33" font-size="9.5" font-weight="900" fill="#92400E" text-anchor="middle">NO PRIMER REQUIRED</text>
          </g>

          <!-- Top Right Callout: Holoenzyme Active Site -->
          <g filter="url(#rnatCardSh)">
            <rect x="268" y="16" width="168" height="26" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.3"/>
            <text x="352" y="33" font-size="9.5" font-weight="800" fill="#0F766E" text-anchor="middle">Holoenzyme Active Cleft</text>
          </g>

          <!-- 2.5D Volumetric Multi-Subunit Enzyme Body -->
          <g filter="url(#rnatDropSh)">
            <path d="M 120 78 C 120 38, 175 22, 255 24 C 330 26, 350 64, 345 106 C 340 138, 270 148, 195 140 C 135 132, 120 110, 120 78 Z"
                  fill="#042F2E" opacity="0.35" transform="translate(0, 4)"/>
            <path d="M 120 78 C 120 38, 175 22, 255 24 C 330 26, 350 64, 345 106 C 340 138, 270 148, 195 140 C 135 132, 120 110, 120 78 Z"
                  fill="url(#rnatPolGrad)" stroke="#047857" stroke-width="2.6"/>
            <!-- Active Site Depression -->
            <ellipse cx="235" cy="84" rx="65" ry="28" fill="#042F2E" opacity="0.4"/>
            <ellipse cx="230" cy="74" rx="46" ry="14" fill="#2DD4BF" opacity="0.3"/>
            <text x="235" y="80" font-size="12" font-weight="900" fill="#FFFFFF" text-anchor="middle">RNA POLYMERASE</text>
            <text x="235" y="94" font-size="9" font-weight="700" fill="#CCFBF1" text-anchor="middle">Catalytic Center (Mg²⁺)</text>
          </g>

          <!-- Bottom Left Callout: Reads Template 3' -> 5' -->
          <g filter="url(#rnatCardSh)">
            <rect x="24" y="134" width="180" height="26" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.3"/>
            <text x="114" y="151" font-size="9.5" font-weight="800" fill="#0F766E" text-anchor="middle">Reads Template: 3′ ➔ 5′</text>
          </g>

          <!-- Bottom Right Callout: Synthesizes RNA 5' -> 3' -->
          <g filter="url(#rnatCardSh)">
            <rect x="256" y="134" width="180" height="26" rx="6" fill="#ECFDF5" stroke="#10B981" stroke-width="1.3"/>
            <text x="346" y="151" font-size="9.5" font-weight="800" fill="#065F46" text-anchor="middle">Synthesizes RNA: 5′ ➔ 3′</text>
          </g>
        `, 'Core enzyme complex that unwinds DNA and synthesizes RNA 5′ → 3′ complementary to the template strand without a primer.', 'RNA Polymerase Complex Schematic');

      case 'templateStrand':
        return wrapSvg(`
          <!-- DNA Duplex with Highlighted 3' -> 5' Template Strand -->
          <g transform="translate(24, 20)">
            <!-- Top Coding Strand (Muted / Non-template) -->
            <line x1="40" y1="36" x2="380" y2="36" stroke="#94A3B8" stroke-width="3.5" stroke-linecap="round" stroke-dasharray="5 4"/>
            <text x="20" y="40" font-size="11" font-weight="800" fill="#94A3B8">5′</text>
            <text x="388" y="40" font-size="11" font-weight="800" fill="#94A3B8">3′</text>
            <g filter="url(#rnatCardSh)">
              <rect x="130" y="10" width="160" height="20" rx="5" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
              <text x="210" y="24" font-size="8.5" font-weight="700" fill="#64748B" text-anchor="middle">Coding (Non-template) Strand</text>
            </g>

            <!-- Base Pair Hydrogen Rungs -->
            <g stroke="#CBD5E1" stroke-width="2.2" stroke-linecap="round">
              <line x1="80" y1="36" x2="80" y2="76"/><line x1="130" y1="36" x2="130" y2="76"/>
              <line x1="180" y1="36" x2="180" y2="76"/><line x1="230" y1="36" x2="230" y2="76"/>
              <line x1="280" y1="36" x2="280" y2="76"/><line x1="330" y1="36" x2="330" y2="76"/>
            </g>

            <!-- Bottom Highlighted Template Strand (3' -> 5') -->
            <g filter="url(#rnatDropSh)">
              <line x1="40" y1="76" x2="380" y2="76" stroke="url(#rnatDnaGrad)" stroke-width="7" stroke-linecap="round"/>
              <line x1="40" y1="75" x2="380" y2="75" stroke="#93C5FD" stroke-width="2" stroke-linecap="round" opacity="0.7"/>
              <text x="18" y="81" font-size="13" font-weight="900" fill="#1E3A8A">3′</text>
              <text x="388" y="81" font-size="13" font-weight="900" fill="#1E3A8A">5′</text>
            </g>

            <!-- Bottom Callout Pill -->
            <g filter="url(#rnatCardSh)">
              <rect x="90" y="98" width="240" height="28" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.6"/>
              <text x="210" y="116" font-size="10.5" font-weight="900" fill="#0369A1" text-anchor="middle">TEMPLATE STRAND (READ 3′ ➔ 5′)</text>
            </g>
          </g>
        `, 'The 3′ → 5′ DNA strand read by RNA polymerase to synthesize a complementary 5′ → 3′ RNA molecule.', 'Template Strand Schematic');

      case 'codingStrand':
        return wrapSvg(`
          <!-- Coding Strand vs mRNA Comparison 2.5D -->
          <g transform="translate(20, 16)">
            <!-- Top Card: Coding Strand (5' -> 3') -->
            <g filter="url(#rnatDropSh)">
              <rect x="18" y="14" width="384" height="38" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
              <text x="32" y="38" font-size="12" font-weight="900" fill="#1E3A8A">5′</text>
              <text x="90" y="38" font-size="12" font-weight="900" fill="#1E40AF">A  -  <tspan fill="#D97706" font-weight="900">T</tspan>  -  G  -  C  -  C  -  A</text>
              <text x="380" y="38" font-size="12" font-weight="900" fill="#1E3A8A">3′</text>
            </g>
            <g filter="url(#rnatCardSh)">
              <rect x="80" y="2" width="260" height="20" rx="5" fill="#FFFFFF" stroke="#2563EB" stroke-width="1.1"/>
              <text x="210" y="16" font-size="9" font-weight="800" fill="#1E40AF" text-anchor="middle">Coding Strand (Sense / Non-template, 5′ ➔ 3′)</text>
            </g>

            <!-- Alignment Arrows -->
            <g stroke="#0D9488" stroke-width="2" stroke-linecap="round" stroke-dasharray="2 2">
              <line x1="90" y1="54" x2="90" y2="72"/>
              <line x1="140" y1="54" x2="140" y2="72"/>
              <line x1="190" y1="54" x2="190" y2="72"/>
              <line x1="240" y1="54" x2="240" y2="72"/>
              <line x1="290" y1="54" x2="290" y2="72"/>
              <line x1="340" y1="54" x2="340" y2="72"/>
            </g>

            <!-- Bottom Card: mRNA Transcript (5' -> 3') -->
            <g filter="url(#rnatDropSh)" transform="translate(0, 72)">
              <rect x="18" y="0" width="384" height="38" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.8"/>
              <text x="32" y="24" font-size="12" font-weight="900" fill="#0F766E">5′</text>
              <text x="90" y="24" font-size="12" font-weight="900" fill="#0F766E">A  -  <tspan fill="#DC2626" font-weight="900">U</tspan>  -  G  -  C  -  C  -  A</text>
              <text x="380" y="24" font-size="12" font-weight="900" fill="#0F766E">3′</text>
            </g>

            <!-- Bottom Summary Pill -->
            <g filter="url(#rnatCardSh)" transform="translate(24, 122)">
              <rect x="0" y="0" width="372" height="24" rx="6" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.2"/>
              <text x="186" y="16" font-size="9" font-weight="800" fill="#0D9488" text-anchor="middle">Exact same sequence, with Uracil (U) replacing Thymine (T)</text>
            </g>
          </g>
        `, 'The non-template 5′ → 3′ DNA strand whose sequence matches the RNA transcript, substituting thymine for uracil.', 'Coding Strand Schematic');

      case 'promoter':
        return wrapSvg(`
          <!-- Promoter Architecture 2.5D: -35 Box, -10 TATA Box, +1 TSS -->
          <g transform="translate(20, 16)">
            <!-- DNA Duplex Backbone Axis -->
            <line x1="16" y1="68" x2="404" y2="68" stroke="#94A3B8" stroke-width="4.5" stroke-linecap="round"/>

            <!-- Promoter Main Card Block -->
            <g filter="url(#rnatDropSh)">
              <rect x="36" y="40" width="180" height="56" rx="10" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
              <!-- -35 Box -->
              <rect x="48" y="48" width="58" height="40" rx="6" fill="#F59E0B"/>
              <text x="77" y="68" font-size="9.5" font-weight="900" fill="#FFF" text-anchor="middle">-35 Box</text>
              <text x="77" y="80" font-size="7" font-weight="700" fill="#FEF3C7" text-anchor="middle">TTGACA</text>
              <!-- -10 TATA Box -->
              <rect x="114" y="48" width="88" height="40" rx="6" fill="#D97706"/>
              <text x="158" y="68" font-size="9.5" font-weight="900" fill="#FFF" text-anchor="middle">-10 TATA</text>
              <text x="158" y="80" font-size="7" font-weight="700" fill="#FEF3C7" text-anchor="middle">Pribnow / TATA</text>
            </g>
            <g filter="url(#rnatCardSh)">
              <rect x="68" y="18" width="116" height="20" rx="5" fill="#FFFFFF" stroke="#D97706" stroke-width="1.1"/>
              <text x="126" y="32" font-size="9" font-weight="900" fill="#B45309" text-anchor="middle">PROMOTER REGION</text>
            </g>

            <!-- +1 TSS Transcription Start Site Arrow -->
            <g transform="translate(236, 32)">
              <path d="M 0 36 L 0 10 L 28 10" fill="none" stroke="#0D9488" stroke-width="3" stroke-linecap="round"/>
              <polygon points="28,5 38,10 28,15" fill="#0D9488"/>
              <g filter="url(#rnatCardSh)">
                <rect x="-8" y="-12" width="56" height="20" rx="5" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.2"/>
                <text x="20" y="2" font-size="9.5" font-weight="900" fill="#0F766E" text-anchor="middle">+1 TSS</text>
              </g>
            </g>

            <!-- Transcribed Gene Region -->
            <g transform="translate(284, 44)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="124" height="48" rx="8" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.8"/>
              <text x="62" y="24" font-size="10" font-weight="800" fill="#0369A1" text-anchor="middle">Transcribed Region</text>
              <text x="62" y="38" font-size="8" font-weight="600" fill="#0284C7" text-anchor="middle">Copied into RNA ➔</text>
            </g>

            <!-- Bottom Docking Note -->
            <g filter="url(#rnatCardSh)" transform="translate(40, 116)">
              <rect x="0" y="0" width="340" height="22" rx="6" fill="#FFFFFF" stroke="#94A3B8" stroke-width="1.1"/>
              <text x="170" y="15" font-size="8.5" font-weight="700" fill="#475569" text-anchor="middle">RNA Polymerase Docking Platform: Directs where transcription starts</text>
            </g>
          </g>
        `, 'Specific DNA sequence upstream of a gene where RNA polymerase binds to initiate transcription.', 'Promoter Region Schematic');

      case 'rnaTranscript':
      case 'transcript':
        return wrapSvg(`
          <!-- RNA Transcript Product 2.5D -->
          <g transform="translate(20, 18)">
            <!-- Top DNA Template Rail -->
            <line x1="30" y1="30" x2="390" y2="30" stroke="#1E3A8A" stroke-width="3.5" stroke-linecap="round" opacity="0.35"/>
            <text x="30" y="20" font-size="9" font-weight="800" fill="#64748B">3′ DNA Template Strand 5′</text>

            <!-- 2.5D Growing RNA Transcript Ribbon -->
            <g filter="url(#rnatDropSh)">
              <path d="M 44 56 C 100 62, 160 108, 250 80 C 300 65, 340 82, 376 82" fill="none" stroke="url(#rnatRnaGrad)" stroke-width="6" stroke-linecap="round"/>
              <path d="M 44 55 C 100 61, 160 107, 250 79 C 300 64, 340 81, 376 81" fill="none" stroke="#CCFBF1" stroke-width="1.8" stroke-linecap="round" opacity="0.6"/>
            </g>

            <!-- 5' Beginning End Spherical Badge -->
            <g filter="url(#rnatDropSh)">
              <circle cx="44" cy="56" r="14" fill="#0284C7" stroke="#0369A1" stroke-width="1.8"/>
              <text x="44" y="61" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">5′</text>
            </g>
            <g filter="url(#rnatCardSh)">
              <rect x="6" y="78" width="76" height="20" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1"/>
              <text x="44" y="92" font-size="8.5" font-weight="800" fill="#0369A1" text-anchor="middle">5′ Beginning</text>
            </g>

            <!-- 3'-OH Growing Tip Spherical Badge -->
            <g filter="url(#rnatDropSh)">
              <circle cx="376" cy="82" r="14" fill="#0D9488" stroke="#0F766E" stroke-width="1.8"/>
              <text x="376" y="87" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">3′</text>
            </g>
            <g filter="url(#rnatCardSh)">
              <rect x="338" y="104" width="76" height="20" rx="5" fill="#CCFBF1" stroke="#0D9488" stroke-width="1"/>
              <text x="376" y="118" font-size="8.5" font-weight="800" fill="#0D9488" text-anchor="middle">3′-OH Growing</text>
            </g>

            <!-- Directional Synthesis Badge -->
            <g transform="translate(130, 110)" filter="url(#rnatCardSh)">
              <rect x="0" y="0" width="160" height="24" rx="8" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.3"/>
              <text x="80" y="16" font-size="9.5" font-weight="800" fill="#0369A1" text-anchor="middle">Synthesis: 5′ ➔ 3′ Direction</text>
            </g>
          </g>
        `, 'Single-stranded RNA product synthesized 5′ → 3′ by transcription from a specific gene sequence.', 'RNA Transcript Schematic');

      case 'complementaryBasePairing':
        return wrapSvg(`
          <!-- Strict Base Pairing Rules in Transcription 2.5D -->
          <g transform="translate(20, 14)">
            <!-- Pair 1: A(DNA) = U(RNA) -->
            <g transform="translate(0, 0)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="198" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
              <rect x="12" y="12" width="42" height="28" rx="6" fill="#1E40AF"/>
              <text x="33" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">A<tspan font-size="7" dy="-4">DNA</tspan></text>
              <line x1="62" y1="22" x2="132" y2="22" stroke="#EF4444" stroke-width="2.2" stroke-dasharray="3 2"/>
              <line x1="62" y1="30" x2="132" y2="30" stroke="#EF4444" stroke-width="2.2" stroke-dasharray="3 2"/>
              <rect x="76" y="14" width="44" height="14" rx="4" fill="#FEE2E2"/>
              <text x="98" y="24" font-size="7.5" font-weight="900" fill="#DC2626" text-anchor="middle">2 H-bonds</text>
              <rect x="144" y="12" width="42" height="28" rx="6" fill="#EF4444"/>
              <text x="165" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">U<tspan font-size="7" dy="-4">RNA</tspan></text>
            </g>

            <!-- Pair 2: T(DNA) = A(RNA) -->
            <g transform="translate(222, 0)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="198" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
              <rect x="12" y="12" width="42" height="28" rx="6" fill="#D97706"/>
              <text x="33" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">T<tspan font-size="7" dy="-4">DNA</tspan></text>
              <line x1="62" y1="22" x2="132" y2="22" stroke="#EF4444" stroke-width="2.2" stroke-dasharray="3 2"/>
              <line x1="62" y1="30" x2="132" y2="30" stroke="#EF4444" stroke-width="2.2" stroke-dasharray="3 2"/>
              <rect x="76" y="14" width="44" height="14" rx="4" fill="#FEE2E2"/>
              <text x="98" y="24" font-size="7.5" font-weight="900" fill="#DC2626" text-anchor="middle">2 H-bonds</text>
              <rect x="144" y="12" width="42" height="28" rx="6" fill="#10B981"/>
              <text x="165" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">A<tspan font-size="7" dy="-4">RNA</tspan></text>
            </g>

            <!-- Pair 3: G(DNA) ≡ C(RNA) -->
            <g transform="translate(0, 64)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="198" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
              <rect x="12" y="12" width="42" height="28" rx="6" fill="#D97706"/>
              <text x="33" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">G<tspan font-size="7" dy="-4">DNA</tspan></text>
              <line x1="62" y1="20" x2="132" y2="20" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 2"/>
              <line x1="62" y1="26" x2="132" y2="26" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 2"/>
              <line x1="62" y1="32" x2="132" y2="32" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 2"/>
              <rect x="76" y="14" width="44" height="14" rx="4" fill="#CCFBF1"/>
              <text x="98" y="24" font-size="7.5" font-weight="900" fill="#0F766E" text-anchor="middle">3 H-bonds</text>
              <rect x="144" y="12" width="42" height="28" rx="6" fill="#7C3AED"/>
              <text x="165" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">C<tspan font-size="7" dy="-4">RNA</tspan></text>
            </g>

            <!-- Pair 4: C(DNA) ≡ G(RNA) -->
            <g transform="translate(222, 64)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="198" height="52" rx="10" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
              <rect x="12" y="12" width="42" height="28" rx="6" fill="#7C3AED"/>
              <text x="33" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">C<tspan font-size="7" dy="-4">DNA</tspan></text>
              <line x1="62" y1="20" x2="132" y2="20" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 2"/>
              <line x1="62" y1="26" x2="132" y2="26" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 2"/>
              <line x1="62" y1="32" x2="132" y2="32" stroke="#0D9488" stroke-width="2" stroke-dasharray="3 2"/>
              <rect x="76" y="14" width="44" height="14" rx="4" fill="#CCFBF1"/>
              <text x="98" y="24" font-size="7.5" font-weight="900" fill="#0F766E" text-anchor="middle">3 H-bonds</text>
              <rect x="144" y="12" width="42" height="28" rx="6" fill="#D97706"/>
              <text x="165" y="31" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">G<tspan font-size="7" dy="-4">RNA</tspan></text>
            </g>

            <!-- Bottom Note -->
            <g filter="url(#rnatCardSh)" transform="translate(40, 126)">
              <rect x="0" y="0" width="340" height="20" rx="5" fill="#FFFFFF" stroke="#0284C7" stroke-width="1"/>
              <text x="170" y="14" font-size="8.5" font-weight="800" fill="#0369A1" text-anchor="middle">Strict Rule: Adenine pairs with Uracil (A–U), Guanine pairs with Cytosine (G–C)</text>
            </g>
          </g>
        `, 'Strict base-pairing during transcription: DNA Adenine pairs with Uracil (A–U), and Guanine pairs with Cytosine (G–C).', 'Transcription Base Pairing Rules');

      case 'reverseTranscription':
        return wrapSvg(`
          <!-- Reverse Transcription: RNA -> cDNA 2.5D -->
          <g transform="translate(20, 16)">
            <!-- Viral RNA Template Strand (5' -> 3') -->
            <g filter="url(#rnatDropSh)">
              <rect x="20" y="8" width="380" height="30" rx="8" fill="#F0FDFA" stroke="#0D9488" stroke-width="1.6"/>
              <text x="36" y="27" font-size="11" font-weight="900" fill="#0F766E">5′</text>
              <text x="210" y="27" font-size="10" font-weight="800" fill="#0F766E" text-anchor="middle">Viral RNA Template Strand</text>
              <text x="384" y="27" font-size="11" font-weight="900" fill="#0F766E">3′</text>
            </g>

            <!-- Reverse Transcriptase Enzyme Block -->
            <g transform="translate(130, 48)" filter="url(#rnatDropSh)">
              <rect x="0" y="0" width="160" height="28" rx="14" fill="url(#rnatRose)" stroke="#BE123C" stroke-width="1.5"/>
              <text x="80" y="18" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">REVERSE TRANSCRIPTASE</text>
            </g>

            <!-- Direction Arrows -->
            <g stroke="#BE123C" stroke-width="2" stroke-linecap="round">
              <line x1="80" y1="42" x2="80" y2="80" stroke-dasharray="3 2"/>
              <line x1="340" y1="42" x2="340" y2="80" stroke-dasharray="3 2"/>
            </g>

            <!-- Complementary DNA (cDNA) Strand (3' -> 5') -->
            <g filter="url(#rnatDropSh)" transform="translate(0, 84)">
              <rect x="20" y="0" width="380" height="30" rx="8" fill="#FFF1F2" stroke="#E11D48" stroke-width="1.8"/>
              <text x="36" y="19" font-size="11" font-weight="900" fill="#BE123C">3′</text>
              <text x="210" y="19" font-size="10" font-weight="900" fill="#BE123C" text-anchor="middle">Complementary DNA (cDNA) Strand</text>
              <text x="384" y="19" font-size="11" font-weight="900" fill="#BE123C">5′</text>
            </g>

            <!-- Biological Context Pill -->
            <g filter="url(#rnatCardSh)" transform="translate(25, 126)">
              <rect x="0" y="0" width="370" height="22" rx="6" fill="#FFFFFF" stroke="#BE123C" stroke-width="1.2"/>
              <text x="185" y="15" font-size="8.5" font-weight="800" fill="#9F1239" text-anchor="middle">Flow of Information: RNA ➔ DNA (Retroviruses e.g. HIV &amp; RT-PCR Tech)</text>
            </g>
          </g>
        `, 'Synthesis of complementary DNA (cDNA) from an RNA template, catalyzed by reverse transcriptase in retroviruses.', 'Reverse Transcription Schematic');

      case 'reverseTranscriptase':
        return wrapSvg(`
          <!-- Reverse Transcriptase Multi-Domain Enzyme 2.5D -->
          <g transform="translate(24, 16)">
            <!-- Volumetric Enzyme Multi-Domain Complex -->
            <g filter="url(#rnatDropSh)">
              <!-- Polymerase Domain -->
              <path d="M 50 60 C 50 20, 110 14, 180 18 C 230 22, 255 54, 248 94 C 242 120, 175 130, 120 122 C 70 115, 50 92, 50 60 Z"
                    fill="url(#rnatRose)" stroke="#BE123C" stroke-width="2.2"/>
              <text x="145" y="48" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">REVERSE TRANSCRIPTASE</text>
              <text x="145" y="64" font-size="8.5" font-weight="700" fill="#FFE4E6" text-anchor="middle">RNA-dependent DNA Polymerase</text>

              <!-- RNase H Domain Sphere -->
              <circle cx="270" cy="80" r="32" fill="#F43F5E" stroke="#9F1239" stroke-width="2"/>
              <circle cx="260" cy="70" r="8" fill="#FFFFFF" opacity="0.4"/>
              <text x="270" y="78" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">RNase H</text>
              <text x="270" y="90" font-size="7" font-weight="700" fill="#FFF" text-anchor="middle">Degrades RNA</text>
            </g>

            <!-- Callout: Dual Catalytic Activity -->
            <g filter="url(#rnatCardSh)" transform="translate(28, 128)">
              <rect x="0" y="0" width="356" height="24" rx="6" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.2"/>
              <text x="178" y="16" font-size="9" font-weight="800" fill="#9F1239" text-anchor="middle">Dual Catalytic Activities: Polymerase (RNA➔DNA) + RNase H (RNA Degrader)</text>
            </g>
          </g>
        `, 'Multifunctional enzyme with RNA-dependent DNA polymerase and RNase H activities used by retroviruses and in RT-PCR.', 'Reverse Transcriptase Enzyme Schematic');

      default:
        return wrapSvg(`
          <g transform="translate(100, 50)">
            <rect x="0" y="0" width="260" height="50" rx="10" fill="#F0F9FF" stroke="#0284C7" stroke-width="1.5" filter="url(#rnatDropSh)"/>
            <text x="130" y="30" font-size="12" font-weight="800" fill="#0369A1" text-anchor="middle">RNA Transcription Term</text>
          </g>
        `, 'Scientific representation for biological term.', 'RNA Term');
    }
  }
  // --------------------------------------------------------------------------
  // 4. STAGE 3: DNA vs RNA & 3 TYPES OF RNA INTERACTIVE DIAGRAMS (Step 27E62 2.5D Standard)
  // --------------------------------------------------------------------------
  function renderDnaVsRnaVisual(subview, activePart) {
    if (subview === 'dnaVsRna') {
      return `
        <svg class="rnat-dna-vs-rna-svg" viewBox="0 0 760 256" width="100%" height="auto" style="display:block; max-width:760px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chemical and Structural Comparison: DNA vs RNA">
          <defs>
            <linearGradient id="rnatDnaBoxGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EFF6FF"/>
              <stop offset="100%" stop-color="#DBEAFE"/>
            </linearGradient>
            <linearGradient id="rnatRnaBoxGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F0FDFA"/>
              <stop offset="100%" stop-color="#CCFBF1"/>
            </linearGradient>
            <linearGradient id="rnatDnaStrandGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="rnatRnaStrandGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0D9488"/>
              <stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
          </defs>

          <!-- Left: DNA Card -->
          <g transform="translate(16, 10)">
            <rect width="344" height="236" rx="14" fill="url(#rnatDnaBoxGrad)" stroke="#93C5FD" stroke-width="1.8"/>
            
            <rect x="14" y="12" width="200" height="28" rx="6" fill="#1E3A8A"/>
            <text x="114" y="31" fill="#FFFFFF" font-size="13.5" font-weight="900" text-anchor="middle" font-family="sans-serif">DNA · Deoxyribonucleic Acid</text>
            <text x="330" y="31" fill="#1E40AF" font-size="12.5" font-weight="800" text-anchor="end" font-family="sans-serif">Stable Archive</text>

            <!-- 3D Helix Segment -->
            <g transform="translate(18, 52)">
              <rect width="308" height="66" rx="8" fill="#FFFFFF" fill-opacity="0.85" stroke="#BFDBFE" stroke-width="1.2"/>
              <path d="M 20 22 C 55 22, 75 44, 110 44 C 145 44, 165 22, 200 22 C 235 22, 255 44, 290 44" fill="none" stroke="url(#rnatDnaStrandGrad)" stroke-width="4" stroke-linecap="round"/>
              <path d="M 20 44 C 55 44, 75 22, 110 22 C 145 22, 165 44, 200 44 C 235 44, 255 22, 290 22" fill="none" stroke="#60A5FA" stroke-width="4" stroke-linecap="round"/>
              <line x1="42" y1="28" x2="42" y2="38" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="88" y1="28" x2="88" y2="38" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="132" y1="28" x2="132" y2="38" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="178" y1="28" x2="178" y2="38" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="222" y1="28" x2="222" y2="38" stroke="#2563EB" stroke-width="2.2" stroke-linecap="round"/>
              <line x1="268" y1="28" x2="268" y2="38" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
            </g>

            <!-- 3 Key Features -->
            <g transform="translate(18, 128)">
              <rect x="0" y="0" width="308" height="28" rx="6" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="1"/>
              <text x="12" y="19" fill="#1E40AF" font-size="12.5" font-weight="800" font-family="sans-serif">Sugar: Deoxyribose (2′-H, Lacks Oxygen)</text>
            </g>
            <g transform="translate(18, 162)">
              <rect x="0" y="0" width="308" height="28" rx="6" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="1"/>
              <text x="12" y="19" fill="#1E40AF" font-size="12.5" font-weight="800" font-family="sans-serif">Bases: A, T, G, C (Thymine present)</text>
            </g>
            <g transform="translate(18, 196)">
              <rect x="0" y="0" width="308" height="28" rx="6" fill="#FFFFFF" stroke="#DBEAFE" stroke-width="1"/>
              <text x="12" y="19" fill="#1E40AF" font-size="12.5" font-weight="800" font-family="sans-serif">Structure: Double Helix (2 antiparallel strands)</text>
            </g>
          </g>

          <!-- Center Divider VS -->
          <g transform="translate(365, 110)">
            <circle cx="15" cy="15" r="16" fill="#0284C7" stroke="#FFFFFF" stroke-width="2.5"/>
            <text x="15" y="20" fill="#FFFFFF" font-size="13" font-weight="900" text-anchor="middle" font-family="sans-serif">VS</text>
          </g>

          <!-- Right: RNA Card -->
          <g transform="translate(400, 10)">
            <rect width="344" height="236" rx="14" fill="url(#rnatRnaBoxGrad)" stroke="#5EEAD4" stroke-width="1.8"/>

            <rect x="14" y="12" width="200" height="28" rx="6" fill="#0F766E"/>
            <text x="114" y="31" fill="#FFFFFF" font-size="13.5" font-weight="900" text-anchor="middle" font-family="sans-serif">RNA · Ribonucleic Acid</text>
            <text x="330" y="31" fill="#0D9488" font-size="12.5" font-weight="800" text-anchor="end" font-family="sans-serif">Active Worker</text>

            <!-- Flexible Single Strand Ribbon -->
            <g transform="translate(18, 52)">
              <rect width="308" height="66" rx="8" fill="#FFFFFF" fill-opacity="0.85" stroke="#99F6E4" stroke-width="1.2"/>
              <path d="M 20 33 C 65 14, 105 52, 155 33 C 205 14, 245 52, 290 33" fill="none" stroke="url(#rnatRnaStrandGrad)" stroke-width="4.5" stroke-linecap="round"/>
              <circle cx="45" cy="27" r="5" fill="#0284C7"/>
              <circle cx="95" cy="42" r="5" fill="#EF4444"/>
              <text x="95" y="58" fill="#DC2626" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">U</text>
              <circle cx="155" cy="33" r="5" fill="#10B981"/>
              <circle cx="215" cy="24" r="5" fill="#F59E0B"/>
              <circle cx="265" cy="42" r="5" fill="#EF4444"/>
              <text x="265" y="58" fill="#DC2626" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">U</text>
            </g>

            <!-- 3 Key Features -->
            <g transform="translate(18, 128)">
              <rect x="0" y="0" width="308" height="28" rx="6" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="1"/>
              <text x="12" y="19" fill="#0F766E" font-size="12.5" font-weight="800" font-family="sans-serif">Sugar: Ribose (2′-OH Active Hydroxyl)</text>
            </g>
            <g transform="translate(18, 162)">
              <rect x="0" y="0" width="308" height="28" rx="6" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="1"/>
              <text x="12" y="19" fill="#0F766E" font-size="12.5" font-weight="800" font-family="sans-serif">Bases: A, U, G, C (Uracil replaces Thymine)</text>
            </g>
            <g transform="translate(18, 196)">
              <rect x="0" y="0" width="308" height="28" rx="6" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="1"/>
              <text x="12" y="19" fill="#0F766E" font-size="12.5" font-weight="800" font-family="sans-serif">Structure: Single Strand (Flexible & Foldable)</text>
            </g>
          </g>
        </svg>
      `;
    } else {
      // Three RNA Types Gallery
      return `
        <svg class="rnat-three-types-svg" viewBox="0 0 760 250" width="100%" height="auto" style="display:block; max-width:760px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Three Main RNA Types: mRNA, tRNA, and rRNA Working Together">
          <!-- mRNA Panel -->
          <g transform="translate(14, 12)">
            <rect width="232" height="226" rx="12" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.6"/>
            <rect x="12" y="12" width="70" height="24" rx="5" fill="#0284C7"/>
            <text x="47" y="28.5" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">mRNA</text>
            <text x="90" y="29" font-size="12.5" font-weight="800" fill="#0369A1" font-family="sans-serif">Message Carrier</text>

            <g transform="translate(12, 46)">
              <rect width="208" height="64" rx="6" fill="#FFFFFF" stroke="#E0F2FE" stroke-width="1"/>
              <path d="M 12 32 L 196 32" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
              <rect x="22" y="20" width="36" height="24" rx="4" fill="#0369A1"/>
              <text x="40" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFFFFF" font-family="monospace">AUG</text>
              <rect x="66" y="20" width="36" height="24" rx="4" fill="#0284C7"/>
              <text x="84" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFFFFF" font-family="monospace">CUG</text>
              <rect x="110" y="20" width="36" height="24" rx="4" fill="#E11D48"/>
              <text x="128" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFFFFF" font-family="monospace">UAA</text>
              <text x="175" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#0284C7" font-family="sans-serif">3′</text>
            </g>

            <g transform="translate(12, 118)">
              <rect width="208" height="96" rx="6" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1"/>
              <text x="12" y="24" font-size="12.5" font-weight="800" fill="#0F172A" font-family="sans-serif">Structure: Linear ribbon</text>
              <text x="12" y="46" font-size="12.5" font-weight="800" fill="#0369A1" font-family="sans-serif">Function: Carries codons</text>
              <text x="12" y="68" font-size="12.5" font-weight="800" fill="#047857" font-family="sans-serif">Why shape fits function:</text>
              <text x="12" y="88" font-size="12.5" font-weight="700" fill="#475569" font-family="sans-serif">Linear for ribosome sliding</text>
            </g>
          </g>

          <!-- tRNA Panel -->
          <g transform="translate(264, 12)">
            <rect width="232" height="226" rx="12" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.6"/>
            <rect x="12" y="12" width="70" height="24" rx="5" fill="#D97706"/>
            <text x="47" y="28.5" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">tRNA</text>
            <text x="90" y="29" font-size="12.5" font-weight="800" fill="#B45309" font-family="sans-serif">Adaptor Molecule</text>

            <g transform="translate(12, 46)">
              <rect width="208" height="64" rx="6" fill="#FFFFFF" stroke="#FEF3C7" stroke-width="1"/>
              <!-- tRNA L-shape schematic with amino acid, CCA-3' arm, and anticodon loop -->
              <!-- 3' CCA End with Met Amino Acid -->
              <circle cx="28" cy="22" r="12" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
              <text x="28" y="26.5" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FFFFFF" font-family="sans-serif">Met</text>
              <text x="46" y="20" font-size="12.5" font-weight="800" fill="#B45309" font-family="sans-serif">3′ CCA</text>
              <!-- Folded backbone -->
              <path d="M 38 32 C 60 32, 75 42, 95 42 C 115 42, 125 28, 145 28" stroke="#D97706" stroke-width="3.5" fill="none" stroke-linecap="round"/>
              <!-- Anticodon Loop at opposite end -->
              <rect x="145" y="16" width="54" height="24" rx="4" fill="#78350F"/>
              <text x="172" y="32.5" text-anchor="middle" font-size="12.5" font-weight="900" fill="#FEF3C7" font-family="monospace">UAC</text>
              <text x="172" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#92400E" font-family="sans-serif">Anticodon</text>
            </g>

            <g transform="translate(12, 118)">
              <rect width="208" height="96" rx="6" fill="#FFFFFF" stroke="#FDE68A" stroke-width="1"/>
              <text x="12" y="24" font-size="12.5" font-weight="800" fill="#0F172A" font-family="sans-serif">Structure: Folded cloverleaf/L</text>
              <text x="12" y="46" font-size="12.5" font-weight="800" fill="#B45309" font-family="sans-serif">Function: Transports amino acid</text>
              <text x="12" y="68" font-size="12.5" font-weight="800" fill="#047857" font-family="sans-serif">Why shape fits function:</text>
              <text x="12" y="88" font-size="12.5" font-weight="700" fill="#475569" font-family="sans-serif">Anticodon &amp; Met at 2 arms</text>
            </g>
          </g>

          <!-- rRNA Panel -->
          <g transform="translate(514, 12)">
            <rect width="232" height="226" rx="12" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.6"/>
            <rect x="12" y="12" width="70" height="24" rx="5" fill="#7C3AED"/>
            <text x="47" y="28.5" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">rRNA</text>
            <text x="90" y="29" font-size="12.5" font-weight="800" fill="#6D28D9" font-family="sans-serif">Ribosomal Catalyst</text>

            <g transform="translate(12, 46)">
              <rect width="208" height="64" rx="6" fill="#FFFFFF" stroke="#EDE9FE" stroke-width="1"/>
              <!-- Ribosome Subunits: Large + Small Subunits with Catalytic Core -->
              <ellipse cx="50" cy="24" rx="34" ry="14" fill="#DDD6FE" stroke="#7C3AED" stroke-width="1.4"/>
              <text x="50" y="28" text-anchor="middle" font-size="12.5" font-weight="800" fill="#5B21B6" font-family="sans-serif">Large Subunit</text>
              <ellipse cx="50" cy="48" rx="26" ry="10" fill="#EDE9FE" stroke="#8B5CF6" stroke-width="1.2"/>
              <text x="50" y="52" text-anchor="middle" font-size="12.5" font-weight="800" fill="#6D28D9" font-family="sans-serif">Small Subunit</text>
              <!-- Catalytic Core Badge -->
              <rect x="98" y="20" width="102" height="26" rx="5" fill="#4C1D95"/>
              <text x="149" y="37" text-anchor="middle" font-size="12.5" font-weight="900" fill="#EDE9FE" font-family="sans-serif">Peptidyl Core</text>
            </g>

            <g transform="translate(12, 118)">
              <rect width="208" height="96" rx="6" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1"/>
              <text x="12" y="24" font-size="12.5" font-weight="800" fill="#0F172A" font-family="sans-serif">Structure: Ribosomal core</text>
              <text x="12" y="46" font-size="12.5" font-weight="800" fill="#6D28D9" font-family="sans-serif">Function: Peptidyl ribozyme</text>
              <text x="12" y="68" font-size="12.5" font-weight="800" fill="#047857" font-family="sans-serif">Why shape fits function:</text>
              <text x="12" y="88" font-size="12.5" font-weight="700" fill="#475569" font-family="sans-serif">Catalyzes peptide bond</text>
            </g>
          </g>
        </svg>
      `;
    }
  }

  function renderMrnaCardVisual() {
    return `
      <svg class="rnat-card-mrna-svg" viewBox="0 0 320 160" width="100%" height="160" style="display:block; width:100%; max-width:320px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" rx="12" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.6"/>
        <rect x="14" y="12" width="140" height="24" rx="5" fill="#0284C7"/>
        <text x="84" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" font-family="sans-serif">mRNA · Linear Transcript</text>
        <text x="306" y="28" text-anchor="end" font-size="12" font-weight="800" fill="#0369A1" font-family="sans-serif">Codon Carrier</text>

        <!-- Main Focal Molecule: Polynucleotide Strand spanning 78% of card width -->
        <g transform="translate(16, 46)">
          <rect width="288" height="60" rx="8" fill="#FFFFFF" stroke="#E0F2FE" stroke-width="1"/>
          <!-- 5' Cap and 3' Poly-A markers -->
          <circle cx="20" cy="30" r="11" fill="#0369A1"/>
          <text x="20" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" font-family="sans-serif">5′</text>
          <line x1="32" y1="30" x2="252" y2="30" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>
          <circle cx="266" cy="30" r="11" fill="#0369A1"/>
          <text x="266" y="34" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" font-family="sans-serif">3′</text>

          <!-- Large Codon Triplet Blocks -->
          <rect x="46" y="14" width="56" height="32" rx="5" fill="#0369A1"/>
          <text x="74" y="35" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF" font-family="monospace">AUG</text>

          <rect x="114" y="14" width="56" height="32" rx="5" fill="#0284C7"/>
          <text x="142" y="35" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF" font-family="monospace">CUG</text>

          <rect x="182" y="14" width="56" height="32" rx="5" fill="#E11D48"/>
          <text x="210" y="35" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF" font-family="monospace">UAA</text>
        </g>

        <!-- Reading Direction & Ribosome Binding -->
        <rect x="16" y="118" width="288" height="28" rx="6" fill="#082F49"/>
        <text x="160" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#BAE6FD" font-family="sans-serif">Reading Direction: 5′ → 3′ Unidirectional</text>
      </svg>
    `;
  }

  function renderTrnaCardVisual() {
    return `
      <svg class="rnat-card-trna-svg" viewBox="0 0 320 160" width="100%" height="160" style="display:block; width:100%; max-width:320px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" rx="12" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.6"/>
        <rect x="14" y="12" width="140" height="24" rx="5" fill="#D97706"/>
        <text x="84" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" font-family="sans-serif">tRNA · Adaptor Molecule</text>
        <text x="306" y="28" text-anchor="end" font-size="12" font-weight="800" fill="#B45309" font-family="sans-serif">Dual-End Adaptor</text>

        <!-- Main Focal Molecule: Cloverleaf L-shape fold with CCA-3' & Anticodon loop -->
        <g transform="translate(16, 46)">
          <rect width="288" height="60" rx="8" fill="#FFFFFF" stroke="#FEF3C7" stroke-width="1"/>
          <!-- 3' CCA End with Met Amino Acid -->
          <circle cx="38" cy="30" r="15" fill="#F59E0B" stroke="#B45309" stroke-width="2"/>
          <text x="38" y="35" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF" font-family="sans-serif">Met</text>
          <text x="64" y="23" font-size="12" font-weight="900" fill="#B45309" font-family="sans-serif">3′ CCA</text>

          <!-- Folded Double-Stranded Arm Loop -->
          <path d="M 60 36 C 90 36, 120 48, 150 48 C 180 48, 195 24, 215 24" stroke="#D97706" stroke-width="4.5" fill="none" stroke-linecap="round"/>

          <!-- Anticodon Loop at opposite functional pole -->
          <rect x="215" y="14" width="62" height="32" rx="6" fill="#78350F"/>
          <text x="246" y="35" text-anchor="middle" font-size="14" font-weight="900" fill="#FEF3C7" font-family="monospace">UAC</text>
        </g>

        <!-- Functional Mapping Footer -->
        <rect x="16" y="118" width="288" height="28" rx="6" fill="#451A03"/>
        <text x="160" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#FEF3C7" font-family="sans-serif">Anticodon (3′-UAC-5′) pairs with Codon (5′-AUG-3′)</text>
      </svg>
    `;
  }

  function renderRrnaCardVisual() {
    return `
      <svg class="rnat-card-rrna-svg" viewBox="0 0 320 160" width="100%" height="160" style="display:block; width:100%; max-width:320px; margin:0 auto;" xmlns="http://www.w3.org/2000/svg">
        <rect width="320" height="160" rx="12" fill="#F5F3FF" stroke="#DDD6FE" stroke-width="1.6"/>
        <rect x="14" y="12" width="150" height="24" rx="5" fill="#7C3AED"/>
        <text x="89" y="28" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" font-family="sans-serif">rRNA · Catalytic Ribozyme</text>
        <text x="306" y="28" text-anchor="end" font-size="12" font-weight="800" fill="#6D28D9" font-family="sans-serif">80% Cellular RNA</text>

        <!-- Main Focal Molecule: Large Subunit (50S/60S) + Small Subunit (30S/40S) + Peptidyl Transferase Core -->
        <g transform="translate(16, 46)">
          <rect width="288" height="60" rx="8" fill="#FFFFFF" stroke="#EDE9FE" stroke-width="1"/>
          <!-- Large Subunit block (50S) -->
          <ellipse cx="68" cy="22" rx="54" ry="15" fill="#8B5CF6" stroke="#6D28D9" stroke-width="1.8"/>
          <text x="68" y="26" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" font-family="sans-serif">Large Subunit (50S)</text>

          <!-- Small Subunit block (30S) -->
          <ellipse cx="68" cy="45" rx="44" ry="11" fill="#C4B5FD" stroke="#7C3AED" stroke-width="1.5"/>
          <text x="68" y="49" text-anchor="middle" font-size="12" font-weight="800" fill="#4C1D95" font-family="sans-serif">Small Subunit (30S)</text>

          <!-- Peptidyl Transferase Catalytic Center -->
          <rect x="140" y="14" width="138" height="32" rx="6" fill="#4C1D95"/>
          <text x="209" y="35" text-anchor="middle" font-size="12" font-weight="900" fill="#EDE9FE" font-family="sans-serif">Peptidyl Transferase Core</text>
        </g>

        <!-- Catalytic Role Footer -->
        <rect x="16" y="118" width="288" height="28" rx="6" fill="#2E1065"/>
        <text x="160" y="136" text-anchor="middle" font-size="12" font-weight="800" fill="#EDE9FE" font-family="sans-serif">Ribozyme catalyzes peptide bond formation directly</text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. STAGE 4: TRANSCRIPTION PHASES & REVERSE TRANSCRIPTION VISUAL
  // --------------------------------------------------------------------------
  function renderTranscriptionBubbleVisual(phaseId) {
    var showVi = getLearningMode() !== 'immersion';
    if (phaseId === 'initiation') {
      return `
        <svg viewBox="0 0 480 230" width="100%" height="100%" style="max-width:480px; display:block;" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="230" rx="14" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5"/>
          <text x="240" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#0369A1">PHASE 1: INITIATION${showVi ? ' (Khởi đầu)' : ''}</text>
          <!-- Promoter highlighted on DNA -->
          <line x1="40" y1="90" x2="440" y2="90" stroke="#1E3A8A" stroke-width="4"/>
          <line x1="40" y1="140" x2="440" y2="140" stroke="#0E7490" stroke-width="4"/>
          <text x="24" y="94" font-size="10" font-weight="900" fill="#1E3A8A">5′</text><text x="446" y="94" font-size="10" font-weight="900" fill="#1E3A8A">3′</text>
          <text x="24" y="144" font-size="10" font-weight="900" fill="#0E7490">3′</text><text x="446" y="144" font-size="10" font-weight="900" fill="#0E7490">5′</text>

          <rect x="80" y="80" width="80" height="70" rx="8" fill="#FBBF24" fill-opacity="0.3" stroke="#D97706" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="120" y="74" text-anchor="middle" font-size="9" font-weight="800" fill="#B45309">PROMOTER</text>

          <!-- RNA Pol binding at promoter -->
          <path d="M 85 115 C 85 75, 120 55, 160 55 C 200 55, 215 90, 215 125 C 215 160, 185 175, 140 175 C 95 175, 85 145, 85 115 Z" fill="#14B8A6" stroke="#0F766E" stroke-width="2"/>
          <text x="150" y="112" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">RNA POLYMERASE</text>
          <text x="150" y="126" text-anchor="middle" font-size="8" font-weight="700" fill="#CCFBF1">Recognizes Promoter</text>

          <rect x="40" y="186" width="400" height="30" rx="8" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1"/>
          <text x="240" y="205" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0369A1">RNA Polymerase binds to the promoter sequence and locally unwinds the DNA duplex.</text>
        </svg>
      `;
    } else if (phaseId === 'termination') {
      return `
        <svg viewBox="0 0 480 230" width="100%" height="100%" style="max-width:480px; display:block;" xmlns="http://www.w3.org/2000/svg">
          <rect width="480" height="230" rx="14" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="1.5"/>
          <text x="240" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#047857">PHASE 3: TERMINATION${showVi ? ' (Kết thúc)' : ''}</text>
          <!-- DNA rewound -->
          <line x1="40" y1="90" x2="440" y2="90" stroke="#1E3A8A" stroke-width="4"/>
          <line x1="40" y1="120" x2="440" y2="120" stroke="#0E7490" stroke-width="4"/>
          <!-- Terminator site -->
          <rect x="340" y="80" width="70" height="50" rx="6" fill="#F87171" fill-opacity="0.25" stroke="#EF4444" stroke-width="1.8"/>
          <text x="375" y="74" text-anchor="middle" font-size="9" font-weight="800" fill="#B91C1C">TERMINATOR</text>

          <!-- RNA Pol dissociating -->
          <path d="M 360 80 C 375 60, 410 60, 420 80 C 430 100, 410 115, 390 115 Z" fill="#6EE7B7" stroke="#047857" stroke-width="1.5" stroke-dasharray="3 2"/>
          <text x="400" y="95" text-anchor="middle" font-size="8" font-weight="700" fill="#064E3B">RNAP releases</text>

          <!-- Free full RNA transcript released -->
          <path d="M 60 160 C 140 140, 220 180, 310 155" fill="none" stroke="#0284C7" stroke-width="4.5" stroke-linecap="round"/>
          <circle cx="60" cy="160" r="4.5" fill="#0369A1"/><text x="48" y="164" font-size="9" font-weight="900" fill="#0369A1">5′</text>
          <circle cx="310" cy="155" r="4.5" fill="#38BDF8"/><text x="320" y="160" font-size="9" font-weight="900" fill="#0369A1">3′-OH</text>
          <text x="180" y="180" text-anchor="middle" font-size="9" font-weight="800" fill="#0284C7">Released Complete RNA Transcript</text>

          <rect x="40" y="188" width="400" height="28" rx="8" fill="#FFFFFF" stroke="#86EFAC" stroke-width="1"/>
          <text x="240" y="206" text-anchor="middle" font-size="9" font-weight="700" fill="#065F46">Transcription reaches terminator; RNA transcript is released and DNA closes back into a double helix.</text>
        </svg>
      `;
    } else {
      // Default: Elongation Phase (most important)
      return renderHeroVisual();
    }
  }

  function renderReverseTranscriptionVisual() {
    var showVi = getLearningMode() !== 'immersion';
    return `
      <svg viewBox="0 0 480 240" width="100%" height="100%" style="max-width:480px; display:block;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Reverse Transcription: RNA to cDNA catalyzed by Reverse Transcriptase">
        <rect width="480" height="240" rx="14" fill="#FFF1F2" stroke="#FECDD3" stroke-width="1.5"/>
        <text x="240" y="26" text-anchor="middle" font-size="12" font-weight="800" fill="#BE123C">REVERSE TRANSCRIPTION${showVi ? ' (Phiên mã ngược: RNA ➔ DNA)' : ''}</text>

        <!-- RNA Template Strand (Cyan) -->
        <g transform="translate(40, 60)">
          <line x1="0" y1="20" x2="380" y2="20" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
          <text x="-16" y="24" font-size="10" font-weight="900" fill="#0284C7">3′</text>
          <text x="388" y="24" font-size="10" font-weight="900" fill="#0284C7">5′</text>
          <text x="190" y="8" text-anchor="middle" font-size="8.5" font-weight="800" fill="#0284C7">RNA Template Strand${showVi ? ' (Mẫu RNA)' : ''}</text>
        </g>

        <!-- Reverse Transcriptase Enzyme -->
        <g transform="translate(200, 50)">
          <ellipse cx="45" cy="40" rx="42" ry="26" fill="#F43F5E" stroke="#BE123C" stroke-width="2"/>
          <text x="45" y="37" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">REVERSE</text>
          <text x="45" y="49" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFE4E6">TRANSCRIPTASE</text>
          <text x="45" y="60" text-anchor="middle" font-size="7" font-weight="700" fill="#FFF1F2">RNA-dependent DNA Pol</text>
        </g>

        <!-- cDNA Growing Strand (Red/Rose) -->
        <g transform="translate(40, 115)">
          <line x1="0" y1="20" x2="220" y2="20" stroke="#E11D48" stroke-width="4" stroke-linecap="round"/>
          <text x="-16" y="24" font-size="10" font-weight="900" fill="#BE123C">5′</text>
          <text x="228" y="24" font-size="10" font-weight="900" fill="#BE123C">3′-OH</text>
          <text x="110" y="38" text-anchor="middle" font-size="8.5" font-weight="800" fill="#BE123C">Synthesized cDNA Strand (5′ ➔ 3′)</text>
        </g>

        <!-- Hybrid Hydrogen Bonds -->
        <g transform="translate(60, 80)">
          <line x1="20" y1="0" x2="20" y2="55" stroke="#FDA4AF" stroke-width="2" stroke-dasharray="3 3"/>
          <line x1="60" y1="0" x2="60" y2="55" stroke="#FDA4AF" stroke-width="2" stroke-dasharray="3 3"/>
          <line x1="100" y1="0" x2="100" y2="55" stroke="#FDA4AF" stroke-width="2" stroke-dasharray="3 3"/>
          <line x1="140" y1="0" x2="140" y2="55" stroke="#FDA4AF" stroke-width="2" stroke-dasharray="3 3"/>
        </g>

        <!-- Context Badges -->
        <g transform="translate(40, 175)">
          <rect x="0" y="0" width="190" height="42" rx="8" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.2"/>
          <text x="95" y="18" text-anchor="middle" font-size="8.5" font-weight="800" fill="#9F1239">Biological Context:</text>
          <text x="95" y="32" text-anchor="middle" font-size="8" font-weight="600" fill="#4C0519">Retroviruses (e.g., HIV), Telomerase</text>
        </g>

        <g transform="translate(250, 175)">
          <rect x="0" y="0" width="190" height="42" rx="8" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.2"/>
          <text x="95" y="18" text-anchor="middle" font-size="8.5" font-weight="800" fill="#9F1239">Biotech Application:</text>
          <text x="95" y="32" text-anchor="middle" font-size="8" font-weight="600" fill="#4C0519">RT-PCR diagnostic tests, cDNA libraries</text>
        </g>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // EXPORT VISUAL MODULE ON WINDOW
  // --------------------------------------------------------------------------
  if (typeof window !== 'undefined') {
    window.BioBridgeRnaTranscriptionVisuals = {
      renderHeroVisual: renderHeroVisual,
      renderDiscoverVisual: renderDiscoverVisual,
      renderTermMiniVisual: renderTermMiniVisual,
      renderTermVisual: renderTermMiniVisual,
      renderDnaVsRnaVisual: renderDnaVsRnaVisual,
      renderMrnaCardVisual: renderMrnaCardVisual,
      renderTrnaCardVisual: renderTrnaCardVisual,
      renderRrnaCardVisual: renderRrnaCardVisual,
      renderTranscriptionBubbleVisual: renderTranscriptionBubbleVisual,
      renderReverseTranscriptionVisual: renderReverseTranscriptionVisual
    };
  }
})();
