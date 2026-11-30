// ==========================================================================
// BIOBRIDGE — STEP 27E27
// TOPIC 1: GENE STRUCTURE & GENOME — 3D / 2.5D SCIENTIFIC VISUAL ASSETS
// Zero clipping | Crisp SVG gradients & depth | Interactive click hitboxes
// ==========================================================================

(function() {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. HERO 3D VISUAL (Topic Landing)
  // --------------------------------------------------------------------------
  function renderHeroVisual() {
    return `
      <svg viewBox="0 0 420 260" width="100%" height="100%" style="max-width:420px; display:block;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Gene Structure on DNA within a Genome">
        <defs>
          <linearGradient id="gsgHeroBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E6F7F6"/>
            <stop offset="55%" stop-color="#F0FDFA"/>
            <stop offset="100%" stop-color="#E0F2FE"/>
          </linearGradient>
          <linearGradient id="gsgReg3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="gsgTrans3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#14B8A6"/>
            <stop offset="100%" stop-color="#0F766E"/>
          </linearGradient>
          <linearGradient id="gsgTerm3d" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F87171"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
          <linearGradient id="gsgHelixA" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#0284C7"/>
            <stop offset="100%" stop-color="#0D9488"/>
          </linearGradient>
          <filter id="gsgSoftShadow" x="-12%" y="-12%" width="124%" height="135%">
            <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.14"/>
          </filter>
        </defs>

        <rect x="6" y="6" width="408" height="248" rx="18" fill="url(#gsgHeroBg)" stroke="#99F6E4" stroke-width="1.5"/>

        <!-- Subtle genome backdrop ring -->
        <circle cx="345" cy="54" r="36" fill="none" stroke="#99F6E4" stroke-width="2" stroke-dasharray="5 4"/>
        <circle cx="345" cy="54" r="22" fill="#CCFBF1" opacity="0.65"/>
        <text x="345" y="51" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F766E" font-family="system-ui,sans-serif">GENOME</text>
        <text x="345" y="63" text-anchor="middle" font-size="8" font-weight="600" fill="#0369A1" font-family="system-ui,sans-serif">Full DNA Set</text>

        <!-- Chromatin DNA Ribbon Context (Top) -->
        <path d="M 28 54 Q 72 28, 116 54 T 204 54 T 290 54" fill="none" stroke="url(#gsgHelixA)" stroke-width="4.5" stroke-linecap="round"/>
        <path d="M 28 54 Q 72 80, 116 54 T 204 54 T 290 54" fill="none" stroke="#38BDF8" stroke-width="3.2" stroke-linecap="round" opacity="0.85"/>
        <!-- Highlighted locus box on DNA -->
        <rect x="108" y="34" width="102" height="40" rx="10" fill="#0D9488" fill-opacity="0.13" stroke="#0D9488" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="159" y="25" text-anchor="middle" font-size="9.5" font-weight="800" fill="#0F766E" font-family="system-ui,sans-serif">HIGHLIGHTED GENE LOCUS</text>

        <!-- Zoom Connector Lines -->
        <line x1="108" y1="74" x2="40" y2="122" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.7"/>
        <line x1="210" y1="74" x2="380" y2="122" stroke="#0D9488" stroke-width="1.4" stroke-dasharray="4 3" opacity="0.7"/>

        <!-- 3D Zoomed Gene Architecture Card -->
        <g filter="url(#gsgSoftShadow)">
          <rect x="24" y="114" width="372" height="122" rx="14" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
        </g>

        <!-- DNA Rails inside Zoom Card -->
        <line x1="38" y1="166" x2="382" y2="166" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
        <line x1="38" y1="184" x2="382" y2="184" stroke="#94A3B8" stroke-width="3.2" stroke-linecap="round"/>
        <text x="36" y="159" font-size="9" font-weight="800" fill="#475569" font-family="monospace">5′</text>
        <text x="374" y="159" font-size="9" font-weight="800" fill="#475569" font-family="monospace">3′</text>

        <!-- 3D Block 1: Regulatory Region -->
        <g filter="url(#gsgSoftShadow)">
          <rect x="52" y="148" width="90" height="46" rx="9" fill="url(#gsgReg3d)"/>
          <rect x="56" y="152" width="82" height="12" rx="5" fill="#FEF3C7" opacity="0.35"/>
          <text x="97" y="169" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF" font-family="system-ui,sans-serif">REGULATORY</text>
          <text x="97" y="183" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FEF3C7" font-family="system-ui,sans-serif">Promoter</text>
        </g>

        <!-- 3D Block 2: Transcribed Region (with subtle exon/intron segments) -->
        <g filter="url(#gsgSoftShadow)">
          <rect x="148" y="144" width="144" height="54" rx="10" fill="url(#gsgTrans3d)"/>
          <rect x="154" y="149" width="132" height="12" rx="5" fill="#CCFBF1" opacity="0.28"/>
          <text x="220" y="168" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFFFFF" font-family="system-ui,sans-serif">TRANSCRIBED REGION</text>
          <text x="220" y="183" text-anchor="middle" font-size="8.5" font-weight="600" fill="#CCFBF1" font-family="system-ui,sans-serif">Information copied to RNA</text>
        </g>

        <!-- 3D Block 3: Termination Region -->
        <g filter="url(#gsgSoftShadow)">
          <rect x="298" y="148" width="76" height="46" rx="9" fill="url(#gsgTerm3d)"/>
          <rect x="302" y="152" width="68" height="12" rx="5" fill="#FEE2E2" opacity="0.32"/>
          <text x="336" y="169" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFFFFF" font-family="system-ui,sans-serif">TERMINATOR</text>
          <text x="336" y="183" text-anchor="middle" font-size="8.5" font-weight="700" fill="#FEE2E2" font-family="system-ui,sans-serif">End signal</text>
        </g>

        <!-- Caption strip -->
        <text x="210" y="220" text-anchor="middle" font-size="10" font-weight="700" fill="#0F766E" font-family="system-ui,sans-serif">
          Functional product: RNA or Polypeptide/Protein (via RNA)
        </text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 2. STAGE 1 DISCOVER: 3D / 2.5D SCALE ZOOM (Cell → Nucleus → Chromosome → DNA → Gene)
  // --------------------------------------------------------------------------
  function renderDiscoverZoomVisual(activeScaleId) {
    var active = activeScaleId || 'gene';
    var mode = (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function')
      ? window.LearningModeEngine.getCurrentMode()
      : (window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function' ? window.BioBridgeState.getLearningMode() : 'scaffold');
    var isImmersion = mode === 'immersion';
    var ring = function(id) {
      return active === id ? '#0D7C7B' : '#CBD5E1';
    };
    var fillBg = function(id) {
      return active === id ? '#E6F7F6' : '#FFFFFF';
    };
    var strokeW = function(id) {
      return active === id ? '2.6' : '1.3';
    };

    return `
      <svg viewBox="0 0 860 220" width="100%" style="display:block; max-height:240px;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive zoom from Cell to Nucleus to Chromosome to DNA to Gene Region">
        <defs>
          <radialGradient id="gsgCellGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#E0F2FE"/>
            <stop offset="70%" stop-color="#BAE6FD"/>
            <stop offset="100%" stop-color="#7DD3FC"/>
          </radialGradient>
          <radialGradient id="gsgNucGrad" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#DDD6FE"/>
            <stop offset="100%" stop-color="#7C3AED"/>
          </radialGradient>
          <linearGradient id="gsgChromGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#2DD4BF"/>
            <stop offset="100%" stop-color="#0F766E"/>
          </linearGradient>
          <filter id="gsgCardSh" x="-10%" y="-10%" width="120%" height="125%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.1"/>
          </filter>
        </defs>

        <!-- Background panel -->
        <rect x="4" y="4" width="852" height="212" rx="16" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.2"/>

        <!-- Connecting zoom arrows -->
        <path d="M 164 106 L 184 106" stroke="#0D9488" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="184,101 193,106 184,111" fill="#0D9488"/>

        <path d="M 332 106 L 352 106" stroke="#0D9488" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="352,101 361,106 352,111" fill="#0D9488"/>

        <path d="M 500 106 L 520 106" stroke="#0D9488" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="520,101 529,106 520,111" fill="#0D9488"/>

        <path d="M 668 106 L 688 106" stroke="#0D9488" stroke-width="2.4" stroke-linecap="round"/>
        <polygon points="688,101 697,106 688,111" fill="#0D9488"/>

        <!-- LEVEL 1: CELL -->
        <g data-zoom-scale="cell" style="cursor:pointer;" filter="url(#gsgCardSh)">
          <rect x="18" y="24" width="144" height="168" rx="14" fill="${fillBg('cell')}" stroke="${ring('cell')}" stroke-width="${strokeW('cell')}"/>
          <circle cx="90" cy="92" r="44" fill="url(#gsgCellGrad)" stroke="#0284C7" stroke-width="2"/>
          <circle cx="90" cy="92" r="18" fill="url(#gsgNucGrad)" opacity="0.92"/>
          <circle cx="70" cy="70" r="4" fill="#FFFFFF" opacity="0.7"/>
          <text x="90" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A" font-family="system-ui,sans-serif">1. Cell</text>
          ${!isImmersion ? `<text x="90" y="175" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" font-family="system-ui,sans-serif">Tế bào</text>` : ''}
        </g>

        <!-- LEVEL 2: NUCLEUS -->
        <g data-zoom-scale="nucleus" style="cursor:pointer;" filter="url(#gsgCardSh)">
          <rect x="195" y="24" width="136" height="168" rx="14" fill="${fillBg('nucleus')}" stroke="${ring('nucleus')}" stroke-width="${strokeW('nucleus')}"/>
          <circle cx="263" cy="92" r="40" fill="url(#gsgNucGrad)" stroke="#5B21B6" stroke-width="2"/>
          <!-- Nuclear pores & chromatin threads -->
          <path d="M 244 82 Q 263 68 282 84 M 242 100 Q 263 114 284 96" stroke="#EDE9FE" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <circle cx="249" cy="72" r="5" fill="#FFFFFF" opacity="0.3"/>
          <text x="263" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A" font-family="system-ui,sans-serif">2. Nucleus</text>
          ${!isImmersion ? `<text x="263" y="175" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" font-family="system-ui,sans-serif">Nhân tế bào</text>` : ''}
        </g>

        <!-- LEVEL 3: CHROMOSOME -->
        <g data-zoom-scale="chromosome" style="cursor:pointer;" filter="url(#gsgCardSh)">
          <rect x="363" y="24" width="136" height="168" rx="14" fill="${fillBg('chromosome')}" stroke="${ring('chromosome')}" stroke-width="${strokeW('chromosome')}"/>
          <!-- 3D X Chromosome -->
          <path d="M 412 52 C 420 72, 424 84, 431 92 C 424 100, 420 112, 412 132" stroke="url(#gsgChromGrad)" stroke-width="14" stroke-linecap="round" fill="none"/>
          <path d="M 450 52 C 442 72, 438 84, 431 92 C 438 100, 442 112, 450 132" stroke="url(#gsgChromGrad)" stroke-width="14" stroke-linecap="round" fill="none"/>
          <circle cx="431" cy="92" r="7" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2"/>
          <!-- Highlighted band -->
          <rect x="438" y="106" width="16" height="7" rx="3" fill="#FEF08A"/>
          <text x="431" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A" font-family="system-ui,sans-serif">3. Chromosome</text>
          ${!isImmersion ? `<text x="431" y="175" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" font-family="system-ui,sans-serif">Nhiễm sắc thể</text>` : ''}
        </g>

        <!-- LEVEL 4: DNA HELIX -->
        <g data-zoom-scale="dna" style="cursor:pointer;" filter="url(#gsgCardSh)">
          <rect x="531" y="24" width="136" height="168" rx="14" fill="${fillBg('dna')}" stroke="${ring('dna')}" stroke-width="${strokeW('dna')}"/>
          <path d="M 550 74 Q 575 46, 600 74 T 650 74" fill="none" stroke="#0284C7" stroke-width="4.2" stroke-linecap="round"/>
          <path d="M 550 110 Q 575 138, 600 110 T 650 110" fill="none" stroke="#0D9488" stroke-width="4.2" stroke-linecap="round"/>
          <line x1="564" y1="64" x2="564" y2="120" stroke="#94A3B8" stroke-width="2.2"/>
          <line x1="582" y1="62" x2="582" y2="122" stroke="#94A3B8" stroke-width="2.2"/>
          <line x1="600" y1="74" x2="600" y2="110" stroke="#94A3B8" stroke-width="2.2"/>
          <line x1="618" y1="84" x2="618" y2="100" stroke="#94A3B8" stroke-width="2.2"/>
          <line x1="636" y1="84" x2="636" y2="100" stroke="#94A3B8" stroke-width="2.2"/>
          <text x="599" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F172A" font-family="system-ui,sans-serif">4. DNA Helix</text>
          ${!isImmersion ? `<text x="599" y="175" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" font-family="system-ui,sans-serif">Phân tử DNA</text>` : ''}
        </g>

        <!-- LEVEL 5: GENE REGION -->
        <g data-zoom-scale="gene" style="cursor:pointer;" filter="url(#gsgCardSh)">
          <rect x="699" y="24" width="144" height="168" rx="14" fill="${fillBg('gene')}" stroke="${ring('gene')}" stroke-width="${strokeW('gene')}"/>
          <line x1="712" y1="92" x2="830" y2="92" stroke="#64748B" stroke-width="4" stroke-linecap="round"/>
          <rect x="718" y="76" width="28" height="32" rx="5" fill="#F59E0B"/>
          <rect x="750" y="72" width="46" height="40" rx="6" fill="#0D9488"/>
          <rect x="800" y="76" width="24" height="32" rx="5" fill="#EF4444"/>
          <text x="732" y="96" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFF" font-family="system-ui,sans-serif">REG</text>
          <text x="773" y="96" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFF" font-family="system-ui,sans-serif">INFO</text>
          <text x="812" y="96" text-anchor="middle" font-size="8" font-weight="800" fill="#FFF" font-family="system-ui,sans-serif">END</text>
          <text x="771" y="158" text-anchor="middle" font-size="12.5" font-weight="800" fill="#0F766E" font-family="system-ui,sans-serif">5. Gene Region</text>
          ${!isImmersion ? `<text x="771" y="175" text-anchor="middle" font-size="10.5" font-weight="600" fill="#0D7C7B" font-family="system-ui,sans-serif">Vùng Gene</text>` : ''}
        </g>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 3. BIOLEXICON MINI VISUALS FOR ALL 13 TERMS (Step 27E38 Standard)
  // --------------------------------------------------------------------------
  function renderTermMiniVisual(visualKey, options) {
    var hideCaption = options && options.hideCaption;
    function wrapSvg(inner, caption, label) {
      return `
        <svg class="term-schematic-svg" viewBox="0 0 360 140" width="100%" height="auto" style="display:block; max-height:100%;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || caption}">
          <defs>
            <linearGradient id="gsgCardBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F8FAFC"/>
              <stop offset="100%" stop-color="#F0FDFA"/>
            </linearGradient>
            <linearGradient id="gsgGeneGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#0F766E"/>
              <stop offset="100%" stop-color="#0D9488"/>
            </linearGradient>
            <linearGradient id="gsgExonGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#14B8A6"/>
              <stop offset="50%" stop-color="#0D9488"/>
              <stop offset="100%" stop-color="#042F2E"/>
            </linearGradient>
            <linearGradient id="gsgIntronGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#A78BFA"/>
              <stop offset="50%" stop-color="#7C3AED"/>
              <stop offset="100%" stop-color="#4C1D95"/>
            </linearGradient>
            <linearGradient id="gsgRegGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FBBF24"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <linearGradient id="gsgTermGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F87171"/>
              <stop offset="50%" stop-color="#EF4444"/>
              <stop offset="100%" stop-color="#991B1B"/>
            </linearGradient>
            <linearGradient id="gsgChromGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#14B8A6"/>
              <stop offset="50%" stop-color="#0D9488"/>
              <stop offset="100%" stop-color="#042F2E"/>
            </linearGradient>
            <filter id="gsgDropSh" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.10"/>
            </filter>
          </defs>
          <rect x="2" y="2" width="356" height="136" rx="12" fill="url(#gsgCardBg)" stroke="#99F6E4" stroke-width="1.2"/>
          ${inner}
        </svg>
        ${hideCaption ? '' : `<div class="term-schematic-caption">${caption}</div>`}
      `;
    }

    switch (visualKey) {
      case 'gene':
        return wrapSvg(`
          <g transform="translate(15, 12)">
            <line x1="10" y1="56" x2="320" y2="56" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
            <text x="12" y="44" font-size="9" font-weight="900" fill="#64748B">5′</text>
            <text x="312" y="44" font-size="9" font-weight="900" fill="#64748B">3′</text>
            <g filter="url(#gsgDropSh)">
              <rect x="25" y="36" width="60" height="40" rx="8" fill="url(#gsgRegGrad)" stroke="#B45309" stroke-width="1.5"/>
              <text x="55" y="56" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">REG</text>
              <text x="55" y="68" font-size="7" font-weight="700" fill="#FEF3C7" text-anchor="middle">Promoter</text>

              <rect x="92" y="32" width="145" height="48" rx="8" fill="url(#gsgExonGrad)" stroke="#042F2E" stroke-width="1.8"/>
              <text x="164" y="54" font-size="10.5" font-weight="900" fill="#FFF" text-anchor="middle">TRANSCRIBED REGION</text>
              <text x="164" y="68" font-size="8" font-weight="700" fill="#CCFBF1" text-anchor="middle">Coding + UTRs (RNA Copied)</text>

              <rect x="244" y="36" width="55" height="40" rx="8" fill="url(#gsgTermGrad)" stroke="#991B1B" stroke-width="1.5"/>
              <text x="271" y="56" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">TERM</text>
              <text x="271" y="68" font-size="7" font-weight="700" fill="#FEE2E2" text-anchor="middle">Stop</text>
            </g>
            <rect x="50" y="94" width="230" height="20" rx="10" fill="#FFFFFF" stroke="#0D9488" stroke-width="1.2"/>
            <text x="165" y="108" font-size="8.5" font-weight="800" fill="#0F766E" text-anchor="middle">Functional Unit: DNA ➔ RNA / Polypeptide</text>
          </g>
        `, 'An organized segment of DNA that carries genetic information for a functional product (RNA or polypeptide).', 'Gene Structure Schematic');

      case 'genome':
        return wrapSvg(`
          <g transform="translate(20, 12)">
            <g transform="translate(10, 8)" filter="url(#gsgDropSh)">
              <rect x="0" y="0" width="180" height="96" rx="10" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
              <text x="90" y="20" font-size="9.5" font-weight="900" fill="#1E40AF" text-anchor="middle">1. NUCLEAR CHROMOSOMES</text>
              <g transform="translate(25, 30)">
                <line x1="12" y1="0" x2="12" y2="44" stroke="#0D9488" stroke-width="7" stroke-linecap="round"/>
                <line x1="24" y1="0" x2="24" y2="44" stroke="#14B8A6" stroke-width="7" stroke-linecap="round"/>
                <line x1="50" y1="4" x2="50" y2="44" stroke="#2563EB" stroke-width="7" stroke-linecap="round"/>
                <line x1="62" y1="4" x2="62" y2="44" stroke="#60A5FA" stroke-width="7" stroke-linecap="round"/>
                <line x1="88" y1="10" x2="88" y2="44" stroke="#7C3AED" stroke-width="7" stroke-linecap="round"/>
                <line x1="100" y1="10" x2="100" y2="44" stroke="#A78BFA" stroke-width="7" stroke-linecap="round"/>
              </g>
              <text x="90" y="88" font-size="7.5" font-weight="700" fill="#1E3A8A" text-anchor="middle">All Linear Chromosomes</text>
            </g>
            <g transform="translate(202, 8)" filter="url(#gsgDropSh)">
              <rect x="0" y="0" width="110" height="96" rx="10" fill="#FFFBEB" stroke="#F59E0B" stroke-width="1.5"/>
              <text x="55" y="20" font-size="9" font-weight="900" fill="#B45309" text-anchor="middle">2. ORGANELLES</text>
              <circle cx="55" cy="50" r="18" fill="none" stroke="#D97706" stroke-width="3" stroke-dasharray="4 2"/>
              <text x="55" y="53" font-size="7.5" font-weight="900" fill="#92400E" text-anchor="middle">mtDNA</text>
              <text x="55" y="88" font-size="7.5" font-weight="700" fill="#78350F" text-anchor="middle">Circular DNA</text>
            </g>
          </g>
        `, 'The complete set of genetic material in a cell or organism, including nuclear chromosomes and organellar DNA.', 'Genome Hierarchy Schematic');

      case 'chromosome':
        return wrapSvg(`
          <g transform="translate(40, 10)">
            <g filter="url(#gsgDropSh)">
              <path d="M 105 18 C 115 44, 120 54, 130 62 C 120 70, 115 80, 105 106" stroke="url(#gsgChromGrad)" stroke-width="16" stroke-linecap="round" fill="none"/>
              <path d="M 155 18 C 145 44, 140 54, 130 62 C 140 70, 145 80, 155 106" stroke="url(#gsgChromGrad)" stroke-width="16" stroke-linecap="round" fill="none"/>
              <circle cx="130" cy="62" r="8" fill="#F59E0B" stroke="#FFFFFF" stroke-width="2"/>
              <rect x="136" y="80" width="18" height="8" rx="2" fill="#FEF08A" stroke="#CA8A04" stroke-width="1"/>
            </g>
            <g transform="translate(170, 24)">
              <rect x="0" y="0" width="95" height="20" rx="5" fill="#E0F2FE" stroke="#0284C7" stroke-width="1"/>
              <text x="47" y="14" font-size="8" font-weight="800" fill="#0369A1" text-anchor="middle">Sister Chromatids</text>
            </g>
            <g transform="translate(170, 52)">
              <rect x="0" y="0" width="85" height="20" rx="5" fill="#FEF3C7" stroke="#D97706" stroke-width="1"/>
              <text x="42" y="14" font-size="8" font-weight="800" fill="#92400E" text-anchor="middle">Centromere</text>
            </g>
            <g transform="translate(170, 80)">
              <rect x="0" y="0" width="95" height="20" rx="5" fill="#DCFCE7" stroke="#10B981" stroke-width="1"/>
              <text x="47" y="14" font-size="8" font-weight="800" fill="#065F46" text-anchor="middle">Gene Locus (Band)</text>
            </g>
          </g>
        `, 'A tightly packaged nuclear structure consisting of a single long double-stranded DNA molecule wound around histone proteins.', 'Chromosome Structure Schematic');

      case 'dna':
        return wrapSvg(`
          <g transform="translate(20, 14)">
            <g filter="url(#gsgDropSh)">
              <path d="M 20 48 Q 55 14, 95 48 T 175 48 T 255 48 T 310 48" fill="none" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>
              <path d="M 20 84 Q 55 118, 95 84 T 175 84 T 255 84 T 310 84" fill="none" stroke="#0D9488" stroke-width="5" stroke-linecap="round"/>
              <g stroke="#64748B" stroke-width="2.5" stroke-linecap="round">
                <line x1="55" y1="31" x2="55" y2="101"/>
                <line x1="80" y1="40" x2="80" y2="92"/>
                <line x1="135" y1="31" x2="135" y2="101"/>
                <line x1="160" y1="40" x2="160" y2="92"/>
                <line x1="215" y1="31" x2="215" y2="101"/>
                <line x1="240" y1="40" x2="240" y2="92"/>
                <line x1="290" y1="44" x2="290" y2="88"/>
              </g>
            </g>
            <rect x="65" y="104" width="200" height="20" rx="10" fill="#FFFFFF" stroke="#0284C7" stroke-width="1.2"/>
            <text x="165" y="118" font-size="8.5" font-weight="800" fill="#0369A1" text-anchor="middle">Antiparallel Double Helix (B-DNA)</text>
          </g>
        `, 'Deoxyribonucleic acid: the double-helical polymer of deoxyribonucleotides storing genetic information.', 'DNA Double Helix Schematic');

      case 'regulatoryRegion':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="62" x2="320" y2="62" stroke="#CBD5E1" stroke-width="4"/>
            <g filter="url(#gsgDropSh)">
              <rect x="25" y="32" width="130" height="58" rx="10" fill="url(#gsgRegGrad)" stroke="#B45309" stroke-width="2"/>
              <text x="90" y="54" font-size="10.5" font-weight="900" fill="#FFF" text-anchor="middle">REGULATORY REGION</text>
              <rect x="36" y="60" width="50" height="20" rx="4" fill="#FEF3C7"/>
              <text x="61" y="74" font-size="7.5" font-weight="800" fill="#92400E" text-anchor="middle">Enhancer</text>
              <rect x="92" y="60" width="52" height="20" rx="4" fill="#FEF3C7"/>
              <text x="118" y="74" font-size="7.5" font-weight="800" fill="#92400E" text-anchor="middle">Promoter</text>
            </g>
            <rect x="168" y="42" width="105" height="38" rx="6" fill="#E2E8F0"/>
            <text x="220" y="65" font-size="9" font-weight="700" fill="#64748B" text-anchor="middle">Transcribed Gene</text>
            <text x="165" y="112" font-size="8.5" font-weight="800" fill="#B45309" text-anchor="middle">Controls transcription initiation, timing, and tissue rate</text>
          </g>
        `, 'DNA region upstream of the transcribed region that controls the rate, timing, and tissue-specificity of gene transcription.', 'Regulatory Region Schematic');

      case 'promoter':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="62" x2="320" y2="62" stroke="#CBD5E1" stroke-width="4"/>
            <g filter="url(#gsgDropSh)">
              <rect x="20" y="38" width="135" height="48" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2"/>
              <rect x="30" y="46" width="55" height="32" rx="6" fill="#D97706"/>
              <text x="57" y="66" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">-35 Box</text>
              <rect x="92" y="46" width="55" height="32" rx="6" fill="#D97706"/>
              <text x="119" y="66" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">-10 TATA</text>
              <text x="87" y="30" font-size="9" font-weight="800" fill="#B45309" text-anchor="middle">CORE PROMOTER</text>
            </g>
            <path d="M 165 62 L 165 38 L 195 38" fill="none" stroke="#0D9488" stroke-width="2.6" stroke-linecap="round"/>
            <polygon points="195,33 205,38 195,43" fill="#0D9488"/>
            <text x="175" y="30" font-size="9" font-weight="900" fill="#0F766E">+1 TSS</text>
            <rect x="215" y="42" width="100" height="40" rx="6" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.5"/>
            <text x="265" y="66" font-size="9" font-weight="800" fill="#0F766E" text-anchor="middle">Coding Segment</text>
            <text x="165" y="112" font-size="8.5" font-weight="700" fill="#475569" text-anchor="middle">Sits within Regulatory Region • Binds RNA Polymerase</text>
          </g>
        `, 'Specific DNA sequence within the regulatory region that binds RNA polymerase and transcription factors to initiate transcription.', 'Promoter Region Schematic');

      case 'transcribedRegion':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="58" x2="320" y2="58" stroke="#CBD5E1" stroke-width="4"/>
            <rect x="20" y="44" width="46" height="28" rx="6" fill="#FDE68A"/>
            <text x="43" y="62" font-size="7.5" font-weight="800" fill="#92400E" text-anchor="middle">Promoter</text>
            <g filter="url(#gsgDropSh)">
              <rect x="74" y="32" width="180" height="52" rx="9" fill="url(#gsgExonGrad)" stroke="#042F2E" stroke-width="2"/>
              <text x="164" y="54" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">TRANSCRIBED REGION</text>
              <text x="164" y="70" font-size="8" font-weight="700" fill="#CCFBF1" text-anchor="middle">5′ UTR + Exons/Introns + 3′ UTR</text>
            </g>
            <rect x="262" y="44" width="48" height="28" rx="6" fill="#FECACA"/>
            <text x="286" y="62" font-size="7.5" font-weight="800" fill="#991B1B" text-anchor="middle">Terminator</text>
            <text x="165" y="110" font-size="8.5" font-weight="800" fill="#0F766E" text-anchor="middle">Information copied into mature/pre-mRNA by RNA Polymerase</text>
          </g>
        `, 'The portion of a gene from the start site to the terminator that is transcribed by RNA polymerase into an RNA molecule.', 'Transcribed Region Schematic');

      case 'terminator':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="58" x2="320" y2="58" stroke="#CBD5E1" stroke-width="4"/>
            <rect x="20" y="42" width="180" height="32" rx="6" fill="#E2E8F0"/>
            <text x="110" y="62" font-size="9" font-weight="700" fill="#64748B" text-anchor="middle">Transcribed Gene Body</text>
            <g filter="url(#gsgDropSh)">
              <rect x="210" y="30" width="105" height="56" rx="9" fill="url(#gsgTermGrad)" stroke="#991B1B" stroke-width="2"/>
              <text x="262" y="52" font-size="10.5" font-weight="900" fill="#FFF" text-anchor="middle">TERMINATOR</text>
              <text x="262" y="68" font-size="7.5" font-weight="800" fill="#FEE2E2" text-anchor="middle">Halts RNAP</text>
              <text x="262" y="78" font-size="7" font-weight="700" fill="#FEE2E2" text-anchor="middle">Releases RNA</text>
            </g>
            <text x="165" y="112" font-size="8.5" font-weight="800" fill="#B91C1C" text-anchor="middle">Downstream End Boundary: Signals dissociation of transcription complex</text>
          </g>
        `, 'DNA sequence at the downstream end of a gene signaling RNA polymerase to halt transcription and release the transcript.', 'Terminator Sequence Schematic');

      case 'exon':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="58" x2="320" y2="58" stroke="#94A3B8" stroke-width="4"/>
            <g filter="url(#gsgDropSh)">
              <rect x="25" y="34" width="75" height="48" rx="8" fill="url(#gsgExonGrad)" stroke="#042F2E" stroke-width="2"/>
              <text x="62" y="58" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">EXON 1</text>
              <text x="62" y="72" font-size="7.5" font-weight="700" fill="#CCFBF1" text-anchor="middle">Coding</text>

              <rect x="180" y="34" width="75" height="48" rx="8" fill="url(#gsgExonGrad)" stroke="#042F2E" stroke-width="2"/>
              <text x="217" y="58" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">EXON 2</text>
              <text x="217" y="72" font-size="7.5" font-weight="700" fill="#CCFBF1" text-anchor="middle">Coding</text>
            </g>
            <rect x="108" y="46" width="64" height="24" rx="5" fill="#F1F5F9" stroke="#94A3B8" stroke-dasharray="3 2"/>
            <text x="140" y="62" font-size="8" font-weight="700" fill="#64748B" text-anchor="middle">Intron (spliced)</text>
            <text x="165" y="110" font-size="8.5" font-weight="800" fill="#0F766E" text-anchor="middle">Retained in Mature mRNA • Directly code for amino acids</text>
          </g>
        `, 'Segments of a eukaryotic gene that are retained in the mature RNA transcript after pre-mRNA splicing.', 'Exon Structure Schematic');

      case 'intron':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="58" x2="320" y2="58" stroke="#94A3B8" stroke-width="4"/>
            <rect x="20" y="44" width="60" height="28" rx="6" fill="#99F6E4"/>
            <text x="50" y="62" font-size="8.5" font-weight="800" fill="#0F766E" text-anchor="middle">Exon 1</text>
            <g filter="url(#gsgDropSh)">
              <rect x="88" y="32" width="75" height="52" rx="8" fill="url(#gsgIntronGrad)" stroke="#4C1D95" stroke-width="2"/>
              <text x="125" y="56" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">INTRON 1</text>
              <text x="125" y="70" font-size="7" font-weight="700" fill="#E9D5FF" text-anchor="middle">Non-coding</text>

              <rect x="220" y="32" width="75" height="52" rx="8" fill="url(#gsgIntronGrad)" stroke="#4C1D95" stroke-width="2"/>
              <text x="257" y="56" font-size="10" font-weight="900" fill="#FFF" text-anchor="middle">INTRON 2</text>
              <text x="257" y="70" font-size="7" font-weight="700" fill="#E9D5FF" text-anchor="middle">Non-coding</text>
            </g>
            <rect x="170" y="44" width="44" height="28" rx="6" fill="#99F6E4"/>
            <text x="192" y="62" font-size="8.5" font-weight="800" fill="#0F766E" text-anchor="middle">Exon 2</text>
            <text x="165" y="112" font-size="8.5" font-weight="800" fill="#6D28D9" text-anchor="middle">Intervening Non-Coding Sequences: Excised by spliceosome</text>
          </g>
        `, 'Non-coding intervening sequences in eukaryotic genes that are transcribed into pre-mRNA and excised during splicing.', 'Intron Structure Schematic');

      case 'codingSequence':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <g filter="url(#gsgDropSh)">
              <rect x="15" y="28" width="300" height="56" rx="10" fill="#CCFBF1" stroke="#0D9488" stroke-width="1.8"/>
              <rect x="25" y="36" width="38" height="40" rx="6" fill="#E2E8F0"/>
              <text x="44" y="60" font-size="8" font-weight="800" fill="#475569" text-anchor="middle">5′UTR</text>

              <rect x="70" y="34" width="190" height="44" rx="8" fill="#0284C7" stroke="#0369A1" stroke-width="1.5"/>
              <text x="165" y="56" font-size="11" font-weight="900" fill="#FFF" text-anchor="middle">CODING SEQUENCE (CDS)</text>
              <text x="165" y="70" font-size="8" font-weight="700" fill="#BAE6FD" text-anchor="middle">Start Codon (ATG) ➔ Stop Codon</text>

              <rect x="267" y="36" width="38" height="40" rx="6" fill="#E2E8F0"/>
              <text x="286" y="60" font-size="8" font-weight="800" fill="#475569" text-anchor="middle">3′UTR</text>
            </g>
            <text x="165" y="110" font-size="8.5" font-weight="800" fill="#0369A1" text-anchor="middle">Portion of transcribed region translated into protein</text>
          </g>
        `, 'The specific portion of a gene\'s transcribed region that encodes the amino acid sequence of a polypeptide.', 'Coding Sequence (CDS) Schematic');

      case 'prokaryoticGene':
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="56" x2="320" y2="56" stroke="#64748B" stroke-width="4"/>
            <g filter="url(#gsgDropSh)">
              <rect x="20" y="36" width="55" height="40" rx="7" fill="url(#gsgRegGrad)" stroke="#B45309" stroke-width="1.5"/>
              <text x="47" y="60" font-size="8.5" font-weight="900" fill="#FFF" text-anchor="middle">Promoter</text>

              <rect x="82" y="30" width="180" height="52" rx="8" fill="url(#gsgExonGrad)" stroke="#042F2E" stroke-width="2"/>
              <text x="172" y="52" font-size="10.5" font-weight="900" fill="#FFF" text-anchor="middle">CONTINUOUS CODING REGION</text>
              <text x="172" y="68" font-size="8" font-weight="700" fill="#CCFBF1" text-anchor="middle">No Introns • Colinear with Protein</text>

              <rect x="268" y="36" width="50" height="40" rx="7" fill="url(#gsgTermGrad)" stroke="#991B1B" stroke-width="1.5"/>
              <text x="293" y="60" font-size="8" font-weight="900" fill="#FFF" text-anchor="middle">Term</text>
            </g>
            <text x="165" y="110" font-size="8.5" font-weight="800" fill="#0F766E" text-anchor="middle">Bacterial Gene Architecture: Compact, continuous, no RNA splicing</text>
          </g>
        `, 'Continuous, uninterrupted coding sequence typically lacking introns, often organized in multi-gene operons.', 'Prokaryotic Gene Schematic');

      case 'eukaryoticGene':
      default:
        return wrapSvg(`
          <g transform="translate(15, 14)">
            <line x1="10" y1="56" x2="320" y2="56" stroke="#64748B" stroke-width="4"/>
            <g filter="url(#gsgDropSh)">
              <rect x="15" y="40" width="40" height="32" rx="6" fill="url(#gsgRegGrad)" stroke="#B45309" stroke-width="1.2"/>
              <text x="35" y="60" font-size="7.5" font-weight="900" fill="#FFF" text-anchor="middle">TATA</text>

              <rect x="60" y="34" width="45" height="44" rx="6" fill="url(#gsgExonGrad)"/>
              <text x="82" y="60" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">E1</text>

              <rect x="110" y="40" width="35" height="32" rx="5" fill="url(#gsgIntronGrad)"/>
              <text x="127" y="60" font-size="8.5" font-weight="900" fill="#FFF" text-anchor="middle">I1</text>

              <rect x="150" y="34" width="45" height="44" rx="6" fill="url(#gsgExonGrad)"/>
              <text x="172" y="60" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">E2</text>

              <rect x="200" y="40" width="35" height="32" rx="5" fill="url(#gsgIntronGrad)"/>
              <text x="217" y="60" font-size="8.5" font-weight="900" fill="#FFF" text-anchor="middle">I2</text>

              <rect x="240" y="34" width="45" height="44" rx="6" fill="url(#gsgExonGrad)"/>
              <text x="262" y="60" font-size="9" font-weight="900" fill="#FFF" text-anchor="middle">E3</text>

              <rect x="290" y="40" width="30" height="32" rx="6" fill="url(#gsgTermGrad)"/>
              <text x="305" y="60" font-size="7" font-weight="900" fill="#FFF" text-anchor="middle">PolyA</text>
            </g>
            <text x="165" y="110" font-size="8.5" font-weight="800" fill="#6D28D9" text-anchor="middle">Split Architecture: Exons (E1, E2, E3) + Introns (I1, I2)</text>
          </g>
        `, 'Split gene architecture featuring a complex regulatory promoter and alternating coding exons and non-coding introns.', 'Eukaryotic Gene Schematic');
    }
  }
  // --------------------------------------------------------------------------
  // 4. STAGE 3: INTERACTIVE 3D GENE STRUCTURE (Long DNA + Clickable 3 Regions)
  // --------------------------------------------------------------------------
  function renderGeneStructure3D(selectedRegion, showVi) {
    var sel = selectedRegion || 'regulatory';
    var isSel = function(id) { return sel === id; };

    return `
      <svg viewBox="0 0 860 310" width="100%" style="display:block; max-height:330px;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Interactive 3D diagram of general gene structure with Regulatory, Transcribed, and Termination regions">
        <defs>
          <linearGradient id="gsgS3Bg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#F8FAFC"/>
            <stop offset="100%" stop-color="#F0FDFA"/>
          </linearGradient>
          <linearGradient id="gsgS3Reg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="gsgS3Trans" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#14B8A6"/>
            <stop offset="100%" stop-color="#0F766E"/>
          </linearGradient>
          <linearGradient id="gsgS3Term" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F87171"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
          <filter id="gsgS3Glow" x="-15%" y="-15%" width="130%" height="140%">
            <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#0F172A" flood-opacity="0.18"/>
          </filter>
        </defs>

        <rect x="4" y="4" width="852" height="302" rx="16" fill="url(#gsgS3Bg)" stroke="#CBD5E1" stroke-width="1.2"/>

        <!-- TOP: LONG DNA MOLECULE CONTEXT -->
        <text x="28" y="30" font-size="11.5" font-weight="800" fill="#475569" font-family="system-ui,sans-serif">LONG DNA MOLECULE (CHROMOSOME SEGMENT)</text>
        <path d="M 30 62 Q 65 40, 100 62 T 170 62 T 240 62 T 310 62 T 380 62 T 450 62 T 520 62 T 590 62 T 660 62 T 730 62 T 830 62" fill="none" stroke="#94A3B8" stroke-width="3.2"/>
        <path d="M 30 62 Q 65 84, 100 62 T 170 62 T 240 62 T 310 62 T 380 62 T 450 62 T 520 62 T 590 62 T 660 62 T 730 62 T 830 62" fill="none" stroke="#CBD5E1" stroke-width="2.6"/>

        <!-- Flanking intergenic DNA labels -->
        <text x="125" y="92" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" font-family="system-ui,sans-serif">Intergenic DNA</text>
        <text x="735" y="92" text-anchor="middle" font-size="10.5" font-weight="600" fill="#64748B" font-family="system-ui,sans-serif">Intergenic DNA</text>

        <!-- Highlighted Gene Segment on Long DNA -->
        <rect x="275" y="40" width="310" height="44" rx="12" fill="#0D9488" fill-opacity="0.14" stroke="#0D9488" stroke-width="2.2" stroke-dasharray="5 3"/>
        <rect x="292" y="51" width="66" height="22" rx="6" fill="#F59E0B"/>
        <rect x="364" y="51" width="150" height="22" rx="6" fill="#0D9488"/>
        <rect x="520" y="51" width="52" height="22" rx="6" fill="#EF4444"/>
        <text x="430" y="34" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E" font-family="system-ui,sans-serif">ONE GENE ON DNA (ZOOMED BELOW)</text>

        <!-- Zoom Cone -->
        <line x1="275" y1="84" x2="54" y2="132" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>
        <line x1="585" y1="84" x2="806" y2="132" stroke="#0D9488" stroke-width="1.5" stroke-dasharray="4 4" opacity="0.7"/>

        <!-- ZOOMED 3D GENE STAGE -->
        <rect x="36" y="128" width="788" height="162" rx="16" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.6"/>
        <text x="56" y="150" font-size="11" font-weight="700" fill="#0F766E" font-family="system-ui,sans-serif">Click any region below to inspect its structure &amp; role:</text>

        <!-- Double-stranded DNA Backbone inside Zoom Box -->
        <line x1="58" y1="202" x2="802" y2="202" stroke="#475569" stroke-width="5" stroke-linecap="round"/>
        <line x1="58" y1="224" x2="802" y2="224" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
        <text x="54" y="194" font-size="11" font-weight="800" fill="#334155" font-family="monospace">5′</text>
        <text x="790" y="194" font-size="11" font-weight="800" fill="#334155" font-family="monospace">3′</text>
        <text x="54" y="242" font-size="11" font-weight="800" fill="#64748B" font-family="monospace">3′</text>
        <text x="790" y="242" font-size="11" font-weight="800" fill="#64748B" font-family="monospace">5′</text>

        <!-- CLICKABLE REGION 1: REGULATORY -->
        <g data-gene-region="regulatory" style="cursor:pointer;" filter="url(#gsgS3Glow)">
          <rect x="84" y="176" width="194" height="72" rx="12" fill="url(#gsgS3Reg)" stroke="${isSel('regulatory') ? '#1E293B' : '#B45309'}" stroke-width="${isSel('regulatory') ? '3.5' : '1.4'}"/>
          <rect x="92" y="182" width="178" height="14" rx="6" fill="#FEF3C7" opacity="0.32"/>
          <text x="181" y="207" text-anchor="middle" font-size="13.5" font-weight="800" fill="#FFFFFF" font-family="system-ui,sans-serif">1. REGULATORY REGION</text>
          <text x="181" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#FEF3C7" font-family="system-ui,sans-serif">${showVi ? 'Vùng điều hòa (Promoter)' : 'Contains Promoter & Controls'}</text>
          ${isSel('regulatory') ? '<circle cx="264" cy="189" r="7" fill="#FFFFFF"/><text x="264" y="193" text-anchor="middle" font-size="10" font-weight="900" fill="#D97706">✓</text>' : ''}
        </g>

        <!-- CLICKABLE REGION 2: TRANSCRIBED -->
        <g data-gene-region="transcribed" style="cursor:pointer;" filter="url(#gsgS3Glow)">
          <rect x="292" y="170" width="318" height="84" rx="13" fill="url(#gsgS3Trans)" stroke="${isSel('transcribed') ? '#1E293B' : '#0F766E'}" stroke-width="${isSel('transcribed') ? '3.5' : '1.4'}"/>
          <rect x="302" y="177" width="298" height="14" rx="6" fill="#CCFBF1" opacity="0.28"/>
          <text x="451" y="206" text-anchor="middle" font-size="14" font-weight="800" fill="#FFFFFF" font-family="system-ui,sans-serif">2. TRANSCRIBED REGION</text>
          <text x="451" y="225" text-anchor="middle" font-size="11" font-weight="700" fill="#CCFBF1" font-family="system-ui,sans-serif">${showVi ? 'Vùng được phiên mã (Mang thông tin)' : 'Information copied into RNA'}</text>
          <text x="451" y="242" text-anchor="middle" font-size="9.5" font-weight="600" fill="#E6FFFA" font-family="system-ui,sans-serif">Coding + non-coding parts OR functional RNA</text>
          ${isSel('transcribed') ? '<circle cx="595" cy="184" r="7" fill="#FFFFFF"/><text x="595" y="188" text-anchor="middle" font-size="10" font-weight="900" fill="#0F766E">✓</text>' : ''}
        </g>

        <!-- CLICKABLE REGION 3: TERMINATION -->
        <g data-gene-region="termination" style="cursor:pointer;" filter="url(#gsgS3Glow)">
          <rect x="624" y="176" width="154" height="72" rx="12" fill="url(#gsgS3Term)" stroke="${isSel('termination') ? '#1E293B' : '#B91C1C'}" stroke-width="${isSel('termination') ? '3.5' : '1.4'}"/>
          <rect x="632" y="182" width="138" height="14" rx="6" fill="#FEE2E2" opacity="0.3"/>
          <text x="701" y="207" text-anchor="middle" font-size="13" font-weight="800" fill="#FFFFFF" font-family="system-ui,sans-serif">3. TERMINATION</text>
          <text x="701" y="226" text-anchor="middle" font-size="11" font-weight="700" fill="#FEE2E2" font-family="system-ui,sans-serif">${showVi ? 'Vùng kết thúc' : 'Terminator Signal'}</text>
          ${isSel('termination') ? '<circle cx="764" cy="189" r="7" fill="#FFFFFF"/><text x="764" y="193" text-anchor="middle" font-size="10" font-weight="900" fill="#DC2626">✓</text>' : ''}
        </g>

        <!-- Direction hint -->
        <text x="430" y="276" text-anchor="middle" font-size="11" font-weight="700" fill="#475569" font-family="system-ui,sans-serif">
          Upstream (Start) ────────────────────────────────────────▶ Downstream (End)
        </text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 5. STAGE 4: SPLIT-SCREEN 3D / 2.5D PROKARYOTIC VS EUKARYOTIC GENES
  // --------------------------------------------------------------------------
  function renderProkVsEukSplit3D(opts) {
    var o = opts || {};
    var showLabels = o.showLabels !== false;
    var selectedPart = o.selectedPart || 'exon';
    var showVi = !!o.showVi;

    return `
      <svg viewBox="0 0 880 275" width="100%" style="display:block; max-height:295px;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Split-screen 3D comparison of Prokaryotic and Eukaryotic gene architecture">
        <defs>
          <linearGradient id="gsgProkCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F0FDFA"/>
            <stop offset="100%" stop-color="#FFFFFF"/>
          </linearGradient>
          <linearGradient id="gsgEukCard" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F5F3FF"/>
            <stop offset="100%" stop-color="#FFFFFF"/>
          </linearGradient>
          <filter id="gsgSplitSh" x="-10%" y="-10%" width="120%" height="130%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.12"/>
          </filter>
        </defs>

        <!-- LEFT PANEL: PROKARYOTIC GENE -->
        <rect x="8" y="8" width="420" height="258" rx="16" fill="url(#gsgProkCard)" stroke="#5EEAD4" stroke-width="1.6"/>
        <rect x="24" y="22" width="190" height="24" rx="12" fill="#CCFBF1"/>
        <text x="119" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#0F766E" font-family="system-ui,sans-serif">PROKARYOTIC GENE (TYPICAL)</text>
        <text x="24" y="64" font-size="12" font-weight="700" fill="#334155" font-family="system-ui,sans-serif">
          ${showVi ? 'Nhân sơ · Gọn nhẹ, nhiều gene mã hóa liên tục' : 'Compact · Many protein-coding genes are continuous'}
        </text>

        <!-- Circular Nucleoid Icon -->
        <circle cx="386" cy="42" r="18" fill="none" stroke="#0D9488" stroke-width="2.5" stroke-dasharray="4 2"/>
        <circle cx="386" cy="42" r="10" fill="none" stroke="#14B8A6" stroke-width="1.8"/>

        <!-- Prokaryotic Gene Track -->
        <line x1="28" y1="138" x2="408" y2="138" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>
        <g data-arch-part="prok-reg" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="38" y="112" width="72" height="52" rx="9" fill="#F59E0B" stroke="${selectedPart === 'prok-reg' ? '#1E293B' : '#B45309'}" stroke-width="${selectedPart === 'prok-reg' ? '3' : '1.2'}"/>
          ${showLabels ? '<text x="74" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#FFF">REG / P</text><text x="74" y="151" text-anchor="middle" font-size="8.5" font-weight="600" fill="#FEF3C7">Promoter</text>' : ''}
        </g>

        <g data-arch-part="continuous" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="118" y="106" width="204" height="64" rx="10" fill="#0D9488" stroke="${selectedPart === 'continuous' ? '#1E293B' : '#0F766E'}" stroke-width="${selectedPart === 'continuous' ? '3' : '1.2'}"/>
          <rect x="126" y="112" width="188" height="11" rx="5" fill="#CCFBF1" opacity="0.28"/>
          ${showLabels ? '<text x="220" y="138" text-anchor="middle" font-size="11.5" font-weight="800" fill="#FFF">CONTINUOUS CODING</text><text x="220" y="155" text-anchor="middle" font-size="9.5" font-weight="600" fill="#CCFBF1">No interrupting introns</text>' : ''}
        </g>

        <g data-arch-part="prok-term" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="330" y="112" width="66" height="52" rx="9" fill="#EF4444" stroke="${selectedPart === 'prok-term' ? '#1E293B' : '#B91C1C'}" stroke-width="${selectedPart === 'prok-term' ? '3' : '1.2'}"/>
          ${showLabels ? '<text x="363" y="136" text-anchor="middle" font-size="10" font-weight="800" fill="#FFF">TERM</text><text x="363" y="151" text-anchor="middle" font-size="8.5" font-weight="600" fill="#FEE2E2">End</text>' : ''}
        </g>

        <rect x="28" y="196" width="380" height="52" rx="10" fill="#FFFFFF" stroke="#CCFBF1" stroke-width="1.2"/>
        <text x="42" y="217" font-size="11" font-weight="800" fill="#0F766E" font-family="system-ui,sans-serif">Key Feature:</text>
        <text x="42" y="235" font-size="10.5" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">Many protein-coding prokaryotic genes have a continuous coding region.</text>

        <!-- RIGHT PANEL: EUKARYOTIC GENE -->
        <rect x="444" y="8" width="428" height="258" rx="16" fill="url(#gsgEukCard)" stroke="#C4B5FD" stroke-width="1.6"/>
        <rect x="460" y="22" width="194" height="24" rx="12" fill="#EDE9FE"/>
        <text x="557" y="38" text-anchor="middle" font-size="11" font-weight="800" fill="#6D28D9" font-family="system-ui,sans-serif">EUKARYOTIC GENE (TYPICAL)</text>
        <text x="460" y="64" font-size="12" font-weight="700" fill="#334155" font-family="system-ui,sans-serif">
          ${showVi ? 'Nhân thực · Nhiều gene phân mảnh (Exon + Intron)' : 'Split Architecture · Click Exon or Intron to inspect'}
        </text>

        <!-- Nucleus icon -->
        <circle cx="830" cy="42" r="18" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
        <path d="M822 36 L838 48 M838 36 L822 48" stroke="#6D28D9" stroke-width="2.4" stroke-linecap="round"/>

        <!-- Eukaryotic Gene Track -->
        <line x1="458" y1="138" x2="858" y2="138" stroke="#64748B" stroke-width="4.5" stroke-linecap="round"/>

        <!-- Reg -->
        <rect x="464" y="114" width="48" height="48" rx="8" fill="#F59E0B"/>
        ${showLabels ? '<text x="488" y="142" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFF">REG</text>' : ''}

        <!-- Exon 1 -->
        <g data-arch-part="exon" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="518" y="106" width="56" height="64" rx="8" fill="#0D9488" stroke="${selectedPart === 'exon' ? '#1E293B' : '#0F766E'}" stroke-width="${selectedPart === 'exon' ? '3.2' : '1.2'}"/>
          ${showLabels ? '<text x="546" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFF">EXON</text><text x="546" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="#CCFBF1">1</text>' : ''}
        </g>

        <!-- Intron 1 -->
        <g data-arch-part="intron" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="579" y="116" width="50" height="44" rx="7" fill="#7C3AED" stroke="${selectedPart === 'intron' ? '#1E293B' : '#5B21B6'}" stroke-width="${selectedPart === 'intron' ? '3.2' : '1.2'}"/>
          ${showLabels ? '<text x="604" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFF">INTRON</text><text x="604" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="#EDE9FE">1</text>' : ''}
        </g>

        <!-- Exon 2 -->
        <g data-arch-part="exon" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="634" y="106" width="56" height="64" rx="8" fill="#0D9488" stroke="${selectedPart === 'exon' ? '#1E293B' : '#0F766E'}" stroke-width="${selectedPart === 'exon' ? '3.2' : '1.2'}"/>
          ${showLabels ? '<text x="662" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFF">EXON</text><text x="662" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="#CCFBF1">2</text>' : ''}
        </g>

        <!-- Intron 2 -->
        <g data-arch-part="intron" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="695" y="116" width="50" height="44" rx="7" fill="#7C3AED" stroke="${selectedPart === 'intron' ? '#1E293B' : '#5B21B6'}" stroke-width="${selectedPart === 'intron' ? '3.2' : '1.2'}"/>
          ${showLabels ? '<text x="720" y="136" text-anchor="middle" font-size="9.5" font-weight="800" fill="#FFF">INTRON</text><text x="720" y="150" text-anchor="middle" font-size="8.5" font-weight="700" fill="#EDE9FE">2</text>' : ''}
        </g>

        <!-- Exon 3 -->
        <g data-arch-part="exon" style="cursor:pointer;" filter="url(#gsgSplitSh)">
          <rect x="750" y="106" width="52" height="64" rx="8" fill="#0D9488" stroke="${selectedPart === 'exon' ? '#1E293B' : '#0F766E'}" stroke-width="${selectedPart === 'exon' ? '3.2' : '1.2'}"/>
          ${showLabels ? '<text x="776" y="136" text-anchor="middle" font-size="10.5" font-weight="800" fill="#FFF">EXON</text><text x="776" y="152" text-anchor="middle" font-size="9" font-weight="700" fill="#CCFBF1">3</text>' : ''}
        </g>

        <!-- Term -->
        <rect x="807" y="114" width="46" height="48" rx="8" fill="#EF4444"/>
        ${showLabels ? '<text x="830" y="142" text-anchor="middle" font-size="9" font-weight="800" fill="#FFF">TERM</text>' : ''}

        <rect x="462" y="196" width="392" height="52" rx="10" fill="#FFFFFF" stroke="#DDD6FE" stroke-width="1.2"/>
        <text x="476" y="217" font-size="11" font-weight="800" fill="#6D28D9" font-family="system-ui,sans-serif">Key Feature:</text>
        <text x="476" y="235" font-size="10.5" font-weight="600" fill="#334155" font-family="system-ui,sans-serif">Many eukaryotic genes contain exons (retained) &amp; introns (removed).</text>
      </svg>
    `;
  }

  // --------------------------------------------------------------------------
  // 6. STAGE 4 GENOME CONTEXT 2.5D VISUAL
  // --------------------------------------------------------------------------
  function renderGenomeContext3D(showVi) {
    return `
      <svg viewBox="0 0 860 185" width="100%" style="display:block; max-height:195px;" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Genome scale diagram comparing Gene, Chromosome, and Complete Genome">
        <rect x="4" y="4" width="852" height="177" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>

        <!-- Box 1: 1 Gene -->
        <rect x="22" y="22" width="220" height="140" rx="12" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1.6"/>
        <text x="132" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">1. ONE GENE</text>
        <line x1="42" y1="88" x2="222" y2="88" stroke="#64748B" stroke-width="3.5"/>
        <rect x="58" y="72" width="34" height="32" rx="5" fill="#F59E0B"/>
        <rect x="96" y="68" width="72" height="40" rx="6" fill="#0D9488"/>
        <rect x="172" y="72" width="34" height="32" rx="5" fill="#EF4444"/>
        <text x="132" y="134" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">${showVi ? 'Một đoạn chức năng trên DNA' : 'One functional DNA segment'}</text>

        <!-- Arrow -->
        <text x="266" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#0D9488">⊂</text>

        <!-- Box 2: 1 Chromosome -->
        <rect x="290" y="22" width="240" height="140" rx="12" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1.6"/>
        <text x="410" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#0369A1">2. ONE CHROMOSOME</text>
        <path d="M 392 58 C 400 76, 404 84, 410 89 C 404 94, 400 102, 392 118" stroke="#0284C7" stroke-width="11" stroke-linecap="round" fill="none"/>
        <path d="M 428 58 C 420 76, 416 84, 410 89 C 416 94, 420 102, 428 118" stroke="#0EA5E9" stroke-width="11" stroke-linecap="round" fill="none"/>
        <circle cx="410" cy="89" r="5.5" fill="#F59E0B"/>
        <rect x="416" y="99" width="14" height="5" rx="2" fill="#FEF08A"/>
        <text x="410" y="138" text-anchor="middle" font-size="10.5" font-weight="600" fill="#475569">${showVi ? 'Mang hàng trăm – hàng nghìn gene' : 'Packages DNA with 100s–1,000s of genes'}</text>

        <!-- Arrow -->
        <text x="554" y="96" text-anchor="middle" font-size="22" font-weight="900" fill="#0D9488">⊂</text>

        <!-- Box 3: Entire Genome -->
        <rect x="578" y="22" width="260" height="140" rx="12" fill="#E6F7F6" stroke="#0D9488" stroke-width="2"/>
        <text x="708" y="44" text-anchor="middle" font-size="12" font-weight="800" fill="#0F766E">3. COMPLETE GENOME${showVi ? ' (HỆ GENE)' : ''}</text>
        <!-- Full karyotype-like set + organelle ring -->
        <g transform="translate(612, 60)">
          <line x1="8" y1="4" x2="8" y2="48" stroke="#0D9488" stroke-width="6" stroke-linecap="round"/>
          <line x1="18" y1="4" x2="18" y2="48" stroke="#14B8A6" stroke-width="6" stroke-linecap="round"/>
          <line x1="36" y1="8" x2="36" y2="48" stroke="#0284C7" stroke-width="6" stroke-linecap="round"/>
          <line x1="46" y1="8" x2="46" y2="48" stroke="#38BDF8" stroke-width="6" stroke-linecap="round"/>
          <line x1="64" y1="14" x2="64" y2="48" stroke="#7C3AED" stroke-width="6" stroke-linecap="round"/>
          <line x1="74" y1="14" x2="74" y2="48" stroke="#A78BFA" stroke-width="6" stroke-linecap="round"/>
          <line x1="92" y1="20" x2="92" y2="48" stroke="#D97706" stroke-width="6" stroke-linecap="round"/>
          <line x1="102" y1="20" x2="102" y2="48" stroke="#FBBF24" stroke-width="6" stroke-linecap="round"/>
          <circle cx="144" cy="28" r="16" fill="none" stroke="#0F766E" stroke-width="2.6" stroke-dasharray="4 2"/>
          <text x="144" y="31" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0F766E">mtDNA</text>
        </g>
        <text x="708" y="136" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0F766E">${showVi ? 'Toàn bộ vật chất di truyền của tế bào/cơ thể' : 'Complete genetic material of cell/organism'}</text>
        <text x="708" y="151" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">(NOT just a single chromosome!)</text>
      </svg>
    `;
  }

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneStructureVisuals = {
      renderHeroVisual: renderHeroVisual,
      renderDiscoverZoomVisual: renderDiscoverZoomVisual,
      renderTermMiniVisual: renderTermMiniVisual,
      renderTermVisual: renderTermMiniVisual,
      renderGeneStructure3D: renderGeneStructure3D,
      renderProkVsEukSplit3D: renderProkVsEukSplit3D,
      renderGenomeContext3D: renderGenomeContext3D
    };
  }
})();
