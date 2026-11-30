// ==========================================================================
// BIOBRIDGE — DNA REPLICATION SCIENTIFIC VISUAL MODULE (2.5D / SEMI-3D)
// Step 27E15 – Global Scientific Visual Standard Implementation
// Source of truth: docs/27E15_GLOBAL_SCIENTIFIC_VISUAL_STANDARD.md (§14, §15, §16)
// Zero external images – Pure responsive SVG with volumetric depth & lighting
// ==========================================================================

(function() {
  'use strict';

  const BioBridgeDnaVisuals = {
    // ------------------------------------------------------------------------
    // 1. REPLICATION FORK & HELIX MOTIF (2.5D TOPIC BRAND VISUAL)
    // ------------------------------------------------------------------------
    renderForkMotif: function(options) {
      const opts = options || {};
      const width = opts.width || 420;
      const height = opts.height || 110;

      return `
        <svg class="dna-fork-motif-svg" viewBox="0 0 420 110" width="${width}" height="${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA Replication Fork Semi-3D Overview">
          <defs>
            <linearGradient id="dnaMotifHelix" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22C55E"/>
              <stop offset="60%" stop-color="#16A34A"/>
              <stop offset="100%" stop-color="#14532D"/>
            </linearGradient>
            <linearGradient id="dnaMotifHeli" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <linearGradient id="dnaMotifPol" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#93C5FD"/>
              <stop offset="50%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#1E40AF"/>
            </linearGradient>
            <filter id="dnaMotifShadow" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
          </defs>

          <!-- Intact Double Helix (Left to Fork) -->
          <g filter="url(#dnaMotifShadow)">
            <!-- Major/Minor Groove Ribbon Strands -->
            <path d="M 15 45 Q 40 32 65 55 T 115 55 T 165 55" stroke="url(#dnaMotifHelix)" stroke-width="4.5" stroke-linecap="round"/>
            <path d="M 15 65 Q 40 78 65 55 T 115 55 T 165 55" stroke="url(#dnaMotifHelix)" stroke-width="4.5" stroke-linecap="round"/>
            <!-- Hydrogen Bond Base Pairs -->
            <line x1="25" y1="42" x2="25" y2="68" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="50" y1="40" x2="50" y2="70" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="85" y1="46" x2="85" y2="64" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="120" y1="44" x2="120" y2="66" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="145" y1="48" x2="145" y2="62" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
          </g>

          <!-- Topoisomerase Ahead of Fork -->
          <g transform="translate(60, 14)">
            <ellipse cx="16" cy="10" rx="14" ry="8" fill="#F1F5F9" stroke="#64748B" stroke-width="1.2"/>
            <text x="16" y="13" font-size="6.5" font-weight="700" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">TOPOISOMERASE</text>
          </g>

          <!-- Helicase Toroidal Hexamer at Fork Apex -->
          <g transform="translate(170, 32)" filter="url(#dnaMotifShadow)">
            <ellipse cx="24" cy="23" rx="20" ry="18" fill="url(#dnaMotifHeli)" stroke="#D97706" stroke-width="1.8"/>
            <ellipse cx="24" cy="23" rx="8" ry="7" fill="#FFFFFF" stroke="#D97706" stroke-width="1.2"/>
            <path d="M 12 14 Q 24 8 36 14" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
            <text x="24" y="26" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
          </g>

          <!-- Unwinding Indicator -->
          <path d="M 194 18 L 225 18" stroke="#D97706" stroke-width="1.8" stroke-linecap="round" stroke-dasharray="2 2"/>
          <polygon points="225,15 231,18 225,21" fill="#D97706"/>
          <text x="212" y="12" font-size="7" font-weight="800" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">Unwinding ➔</text>

          <!-- Upper Leading Strand Branch (3' -> 5' template) -->
          <g filter="url(#dnaMotifShadow)">
            <path d="M 215 45 Q 260 40 395 20" stroke="#16A34A" stroke-width="4.2" stroke-linecap="round"/>
            <!-- Synthesized leading strand (5' -> 3' towards fork) -->
            <path d="M 360 30 Q 300 46 255 50" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="252,50 259,47 259,53" fill="#2563EB"/>
            <!-- DNA Pol III clamp on leading strand -->
            <rect x="268" y="36" width="34" height="20" rx="6" fill="url(#dnaMotifPol)" stroke="#1D4ED8" stroke-width="1.2"/>
            <text x="285" y="49" font-size="6.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">POL III</text>
            <!-- Polarity Labels -->
            <text x="350" y="16" font-size="7.5" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">Leading strand (5′ → 3′)</text>
            <text x="402" y="23" font-size="8" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">5′ (Template)</text>
            <text x="238" y="60" font-size="7.5" font-weight="800" fill="#1D4ED8" font-family="Inter, sans-serif">3′ ➔</text>
          </g>

          <!-- Lower Lagging Strand Branch (5' -> 3' template) -->
          <g filter="url(#dnaMotifShadow)">
            <path d="M 215 65 Q 260 70 395 90" stroke="#16A34A" stroke-width="4.2" stroke-linecap="round"/>
            <text x="350" y="105" font-size="7.5" font-weight="800" fill="#92400E" font-family="Inter, sans-serif">Lagging strand (Okazaki)</text>
            <!-- Okazaki Fragments synthesized away from fork (5' -> 3') -->
            <path d="M 285 76 L 330 82" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="334,83 327,80 327,86" fill="#2563EB"/>
            <!-- RNA primer block (Orange) -->
            <rect x="272" y="72" width="13" height="8" rx="2" fill="#EA580C" stroke="#C2410C" stroke-width="1"/>
            <text x="278" y="78.5" font-size="5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">RNA</text>
            <!-- Second fragment -->
            <path d="M 345 84 L 380 89" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/>
            <polygon points="384,90 377,87 377,93" fill="#2563EB"/>
            <rect x="337" y="81" width="10" height="7" rx="2" fill="#EA580C" stroke="#C2410C" stroke-width="1"/>

            <!-- DNA Ligase sealing nick -->
            <g transform="translate(320, 88)">
              <ellipse cx="12" cy="8" rx="11" ry="7" fill="#FAF5FF" stroke="#9333EA" stroke-width="1.2"/>
              <text x="12" y="11" font-size="6" font-weight="800" fill="#7E22CE" text-anchor="middle" font-family="Inter, sans-serif">LIGASE</text>
            </g>
            <text x="402" y="93" font-size="8" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">3′ (Template)</text>
          </g>
        </svg>
      `;
    },

    // ------------------------------------------------------------------------
    // 2. STAGE 3: UNZIP & COPY SCIENTIFIC SIMULATION DIAGRAM (SEMI-3D)
    // ------------------------------------------------------------------------
    renderUnzipLeftFork: function(activeStep) {
      const step = activeStep || 1;
      const isStep1 = step === 1;
      const isStep2 = step === 2;

      return `
        <svg class="unzip-interactive-svg" viewBox="0 0 260 210" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Replication Fork Semi-3D Model">
          <defs>
            <linearGradient id="forkStrandGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#22C55E"/>
              <stop offset="60%" stop-color="#16A34A"/>
              <stop offset="100%" stop-color="#14532D"/>
            </linearGradient>
            <linearGradient id="forkHeliGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <filter id="forkShadow" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
          </defs>

          <!-- Intact DNA Helix entering from left -->
          <g filter="url(#forkShadow)">
            <path d="M 15 90 Q 40 78 65 90 T 115 90" stroke="url(#forkStrandGrad)" stroke-width="4" stroke-linecap="round"/>
            <path d="M 15 110 Q 40 122 65 110 T 115 110" stroke="url(#forkStrandGrad)" stroke-width="4" stroke-linecap="round"/>
            <line x1="25" y1="87" x2="25" y2="113" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="48" y1="83" x2="48" y2="117" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="72" y1="90" x2="72" y2="110" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="95" y1="84" x2="95" y2="116" stroke="#94A3B8" stroke-width="2.2" stroke-linecap="round"/>
          </g>

          <text x="55" y="66" font-size="9" font-weight="800" fill="#14532D" text-anchor="middle" font-family="Inter, sans-serif">Intact DNA Duplex</text>

          <!-- Topoisomerase ahead of fork -->
          <g transform="translate(40, 28)">
            <rect x="0" y="0" width="62" height="18" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1"/>
            <text x="31" y="12" font-size="7" font-weight="700" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Topoisomerase</text>
          </g>

          <!-- 3D Helicase at Fork Apex -->
          <g transform="translate(100, 72)" filter="url(#forkShadow)">
            <ellipse cx="25" cy="25" rx="20" ry="19" fill="url(#forkHeliGrad)" stroke="#D97706" stroke-width="2"/>
            <ellipse cx="25" cy="25" rx="8" ry="7" fill="#FFFFFF" stroke="#D97706" stroke-width="1.2"/>
            <path d="M 13 15 Q 25 9 37 15" stroke="#FFFFFF" stroke-width="1.4" stroke-linecap="round" opacity="0.8"/>
            <text x="25" y="28.5" font-size="7.5" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
          </g>

          <!-- Unwinding motion arrow -->
          <text x="125" y="60" font-size="8.5" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">Unwinding ➔</text>
          <path d="M 105 64 L 145 64" stroke="#D97706" stroke-width="1.8" stroke-dasharray="2 2"/>
          <polygon points="145,61 150,64 145,67" fill="#D97706"/>

          <!-- Separated Parental / Template Strands with Volumetric Width -->
          <g filter="url(#forkShadow)">
            <path d="M 142 80 Q 180 75 235 34" stroke="${isStep2 ? '#15803D' : '#16A34A'}" stroke-width="${isStep2 ? '4.8' : '3.8'}" stroke-linecap="round"/>
            <line x1="165" y1="73" x2="172" y2="87" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="190" y1="62" x2="197" y2="76" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="215" y1="47" x2="222" y2="61" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>

            <path d="M 142 120 Q 180 125 235 166" stroke="${isStep2 ? '#15803D' : '#16A34A'}" stroke-width="${isStep2 ? '4.8' : '3.8'}" stroke-linecap="round"/>
            <line x1="165" y1="127" x2="172" y2="113" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="190" y1="138" x2="197" y2="124" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="215" y1="153" x2="222" y2="139" stroke="#16A34A" stroke-width="2.2" stroke-linecap="round"/>
          </g>

          <!-- Single-Strand Binding Proteins (SSB) -->
          <circle cx="160" cy="62" r="5" fill="#60A5FA" stroke="#2563EB" stroke-width="1"/>
          <circle cx="178" cy="52" r="5" fill="#60A5FA" stroke="#2563EB" stroke-width="1"/>
          <circle cx="160" cy="138" r="5" fill="#60A5FA" stroke="#2563EB" stroke-width="1"/>
          <circle cx="178" cy="148" r="5" fill="#60A5FA" stroke="#2563EB" stroke-width="1"/>
          <text x="145" y="52" font-size="6.5" font-weight="700" fill="#2563EB" font-family="Inter, sans-serif">SSB</text>

          <!-- Strand Polarities -->
          <g transform="translate(175, 18)">
            <rect x="0" y="0" width="62" height="18" rx="9" fill="#DCFCE7" stroke="#16A34A" stroke-width="1"/>
            <text x="31" y="12" font-size="7.5" font-weight="800" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">3′ Template</text>
          </g>
          <g transform="translate(175, 172)">
            <rect x="0" y="0" width="62" height="18" rx="9" fill="#DCFCE7" stroke="#16A34A" stroke-width="1"/>
            <text x="31" y="12" font-size="7.5" font-weight="800" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">5′ Template</text>
          </g>
        </svg>
      `;
    },

    // ------------------------------------------------------------------------
    // 3. STAGE 3 RIGHT DETAIL: STEP-BY-STEP PROGRESSIVE SIMULATION (§16)
    // ------------------------------------------------------------------------
    renderUnzipRightDetail: function(activeStep) {
      const step = activeStep || 1;

      if (step === 1) {
        // STEP 1: HELICASE UNWINDS DNA
        return `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Step 1: Helicase Unwinds DNA">
            <defs>
              <linearGradient id="u1CardBg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FFFFFF"/>
                <stop offset="100%" stop-color="#F8FAFC"/>
              </linearGradient>
              <linearGradient id="u1HeliGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#FDE68A"/>
                <stop offset="50%" stop-color="#F59E0B"/>
                <stop offset="100%" stop-color="#B45309"/>
              </linearGradient>
              <filter id="u1Shadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.10"/>
              </filter>
            </defs>

            <rect x="12" y="12" width="356" height="176" rx="14" fill="url(#u1CardBg)" stroke="#CBD5E1" stroke-width="1.2" filter="url(#u1Shadow)"/>

            <!-- Step Chip -->
            <g transform="translate(28, 26)">
              <rect x="0" y="0" width="168" height="24" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
              <text x="84" y="16" font-size="9" font-weight="800" fill="#92400E" text-anchor="middle" font-family="Inter, sans-serif">STEP 1 • HELICASE UNWINDING</text>
            </g>

            <!-- 2.5D Helicase Icon Representation -->
            <g transform="translate(295, 22)" filter="url(#u1Shadow)">
              <ellipse cx="22" cy="22" rx="18" ry="17" fill="url(#u1HeliGrad)" stroke="#D97706" stroke-width="1.8"/>
              <ellipse cx="22" cy="22" rx="7" ry="6" fill="#FFFFFF" stroke="#D97706" stroke-width="1"/>
              <text x="22" y="25" font-size="6.5" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            </g>

            <text x="28" y="74" font-size="16" font-weight="800" fill="#0F172A" font-family="Inter, sans-serif">Helicase opens the DNA</text>
            <text x="28" y="96" font-size="11.5" font-weight="500" fill="#334155" font-family="Inter, sans-serif">Helicase unwinds the double helix and breaks hydrogen bonds</text>
            <text x="28" y="114" font-size="11.5" font-weight="500" fill="#334155" font-family="Inter, sans-serif">between paired bases to separate the two parental strands.</text>

            <!-- Status Pill Cards -->
            <g transform="translate(28, 134)">
              <rect x="0" y="0" width="150" height="36" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.2"/>
              <text x="14" y="15" font-size="9.5" font-weight="800" fill="#065F46" font-family="Inter, sans-serif">✓ Helicase active</text>
              <text x="14" y="27" font-size="8.5" font-weight="600" fill="#047857" font-family="Inter, sans-serif">Hydrogen bonds broken</text>
            </g>

            <g transform="translate(192, 134)">
              <rect x="0" y="0" width="162" height="36" rx="8" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.2"/>
              <text x="14" y="15" font-size="9.5" font-weight="800" fill="#475569" font-family="Inter, sans-serif">⏳ Next: Template exposure</text>
              <text x="14" y="27" font-size="8.5" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">No new DNA synthesized yet</text>
            </g>
          </svg>
        `;
      } else if (step === 2) {
        // STEP 2: TEMPLATE STRANDS EXPOSED
        return `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Step 2: Template Strands Exposed">
            <defs>
              <linearGradient id="u2StrandGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#14532D"/>
                <stop offset="50%" stop-color="#16A34A"/>
                <stop offset="100%" stop-color="#22C55E"/>
              </linearGradient>
              <filter id="u2Shadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="2.5" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.10"/>
              </filter>
            </defs>

            <!-- Template Header -->
            <text x="190" y="20" font-size="11" font-weight="800" fill="#0F172A" text-anchor="middle" font-family="Inter, sans-serif">Original Parental Template Strand (3′ → 5′)</text>
            <line x1="30" y1="32" x2="340" y2="32" stroke="url(#u2StrandGrad)" stroke-width="5" stroke-linecap="round"/>
            <text x="14" y="36" font-size="11" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">3′</text>
            <text x="350" y="36" font-size="11" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">5′</text>

            <!-- 6 Volumetric 2.5D Nucleotide Template Bases: A T G C C A -->
            <g transform="translate(36, 42)" filter="url(#u2Shadow)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#16A34A" stroke="#15803D" stroke-width="1.8"/>
              <path d="M 4 5 Q 18 2 32 5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/>
              <text x="18" y="20" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            <g transform="translate(86, 42)" filter="url(#u2Shadow)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#D97706" stroke="#B45309" stroke-width="1.8"/>
              <path d="M 4 5 Q 18 2 32 5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/>
              <text x="18" y="20" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            <g transform="translate(136, 42)" filter="url(#u2Shadow)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.8"/>
              <path d="M 4 5 Q 18 2 32 5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/>
              <text x="18" y="20" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(186, 42)" filter="url(#u2Shadow)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.8"/>
              <path d="M 4 5 Q 18 2 32 5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/>
              <text x="18" y="20" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(236, 42)" filter="url(#u2Shadow)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.8"/>
              <path d="M 4 5 Q 18 2 32 5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/>
              <text x="18" y="20" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(286, 42)" filter="url(#u2Shadow)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#16A34A" stroke="#15803D" stroke-width="1.8"/>
              <path d="M 4 5 Q 18 2 32 5" stroke="#FFFFFF" stroke-width="1.2" opacity="0.75"/>
              <text x="18" y="20" font-size="14" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>

            <!-- Guide dashed lines awaiting pairing -->
            <line x1="54" y1="74" x2="54" y2="100" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="104" y1="74" x2="104" y2="100" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="154" y1="74" x2="154" y2="100" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="204" y1="74" x2="204" y2="100" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="254" y1="74" x2="254" y2="100" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="304" y1="74" x2="304" y2="100" stroke="#CBD5E1" stroke-width="1.8" stroke-dasharray="2 2"/>

            <!-- Dashed Placeholder Slots for Complementary Bases -->
            <g transform="translate(36, 104)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="18" y="19" font-size="12" font-weight="800" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(86, 104)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="18" y="19" font-size="12" font-weight="800" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(136, 104)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="18" y="19" font-size="12" font-weight="800" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(186, 104)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="18" y="19" font-size="12" font-weight="800" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(236, 104)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="18" y="19" font-size="12" font-weight="800" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(286, 104)">
              <rect x="0" y="0" width="36" height="30" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="18" y="19" font-size="12" font-weight="800" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>

            <!-- Future Complementary Backbone Line -->
            <line x1="30" y1="144" x2="340" y2="144" stroke="#CBD5E1" stroke-width="2.5" stroke-dasharray="3 3"/>
            <text x="14" y="148" font-size="11" font-weight="800" fill="#94A3B8" font-family="Inter, sans-serif">5′</text>
            <text x="350" y="148" font-size="11" font-weight="800" fill="#94A3B8" font-family="Inter, sans-serif">3′</text>

            <text x="190" y="172" font-size="9.5" font-weight="800" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">Each exposed template base determines its complementary partner</text>
            <text x="190" y="188" font-size="8.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">Each original strand acts as a template • New strand awaiting synthesis</text>
          </svg>
        `;
      } else if (step === 3) {
        // STEP 3: COMPLEMENTARY BASE PAIRING (A-T, G-C)
        return `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Step 3: Complementary Base Pairing">
            <defs>
              <linearGradient id="u3StrandGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#14532D"/>
                <stop offset="100%" stop-color="#16A34A"/>
              </linearGradient>
              <filter id="u3Shadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="2.5" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.10"/>
              </filter>
            </defs>

            <!-- Template Strand Top -->
            <text x="190" y="16" font-size="10" font-weight="800" fill="#0F172A" text-anchor="middle" font-family="Inter, sans-serif">Template Strand (3′ → 5′)</text>
            <line x1="30" y1="26" x2="340" y2="26" stroke="url(#u3StrandGrad)" stroke-width="4.5" stroke-linecap="round"/>
            <text x="14" y="30" font-size="11" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">3′</text>
            <text x="350" y="30" font-size="11" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">5′</text>

            <!-- Template Bases -->
            <g transform="translate(36, 32)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#16A34A" stroke="#15803D" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">A</text></g>
            <g transform="translate(86, 32)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#D97706" stroke="#B45309" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">T</text></g>
            <g transform="translate(136, 32)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">G</text></g>
            <g transform="translate(186, 32)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">C</text></g>
            <g transform="translate(236, 32)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">C</text></g>
            <g transform="translate(286, 32)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#16A34A" stroke="#15803D" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">A</text></g>

            <!-- Hydrogen bonds (2 bonds for A-T, 3 bonds for G-C) -->
            <g stroke="#64748B" stroke-width="1.8" stroke-dasharray="1.5 1.5">
              <line x1="50" y1="58" x2="50" y2="76"/><line x1="58" y1="58" x2="58" y2="76"/>
              <line x1="100" y1="58" x2="100" y2="76"/><line x1="108" y1="58" x2="108" y2="76"/>
              <line x1="148" y1="58" x2="148" y2="76"/><line x1="154" y1="58" x2="154" y2="76"/><line x1="160" y1="58" x2="160" y2="76"/>
              <line x1="198" y1="58" x2="198" y2="76"/><line x1="204" y1="58" x2="204" y2="76"/><line x1="210" y1="58" x2="210" y2="76"/>
              <line x1="248" y1="58" x2="248" y2="76"/><line x1="254" y1="58" x2="254" y2="76"/><line x1="260" y1="58" x2="260" y2="76"/>
              <line x1="300" y1="58" x2="300" y2="76"/><line x1="308" y1="58" x2="308" y2="76"/>
            </g>

            <!-- Complementary Bases Synthesized (5' -> 3') -->
            <g transform="translate(36, 76)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#D97706" stroke="#B45309" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">T</text></g>
            <g transform="translate(86, 76)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#16A34A" stroke="#15803D" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">A</text></g>
            <g transform="translate(136, 76)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">C</text></g>
            <g transform="translate(186, 76)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">G</text></g>
            <g transform="translate(236, 76)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">G</text></g>
            <g transform="translate(286, 76)" filter="url(#u3Shadow)"><rect x="0" y="0" width="36" height="26" rx="5" fill="#D97706" stroke="#B45309" stroke-width="1.5"/><text x="18" y="18" font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">T</text></g>

            <!-- Complementary New Strand Backbone -->
            <line x1="30" y1="110" x2="340" y2="110" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
            <text x="14" y="114" font-size="11" font-weight="800" fill="#1D4ED8" font-family="Inter, sans-serif">5′</text>
            <text x="350" y="114" font-size="11" font-weight="800" fill="#1D4ED8" font-family="Inter, sans-serif">3′</text>

            <!-- Rule Badges -->
            <g transform="translate(40, 132)">
              <rect x="0" y="0" width="140" height="22" rx="11" fill="#DCFCE7" stroke="#16A34A" stroke-width="1"/>
              <text x="70" y="15" font-size="8.5" font-weight="800" fill="#15803D" text-anchor="middle">A–T (2 hydrogen bonds)</text>
            </g>
            <g transform="translate(196, 132)">
              <rect x="0" y="0" width="140" height="22" rx="11" fill="#EFF6FF" stroke="#2563EB" stroke-width="1"/>
              <text x="70" y="15" font-size="8.5" font-weight="800" fill="#1D4ED8" text-anchor="middle">G–C (3 hydrogen bonds)</text>
            </g>

            <text x="190" y="174" font-size="9" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">Complementary Base Pairing: A pairs with T • G pairs with C • No Uracil (U)</text>
            <text x="190" y="190" font-size="8.5" font-weight="600" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">New strand is antiparallel and complementary to the template (5′ → 3′)</text>
          </svg>
        `;
      } else {
        // STEP 4: POLYMERASE & TWO COMPLETED DUPLEXES (SEMI-CONSERVATIVE)
        return `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Step 4: Semi-conservative Outcome">
            <defs>
              <linearGradient id="u4PolGrad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#93C5FD"/>
                <stop offset="50%" stop-color="#2563EB"/>
                <stop offset="100%" stop-color="#1E40AF"/>
              </linearGradient>
              <filter id="u4Shadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.12"/>
              </filter>
            </defs>

            <!-- Upper Duplex Result (1 Parental + 1 New) -->
            <text x="32" y="22" font-size="10.5" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">Duplex A (Semi-Conservative)</text>
            <g filter="url(#u4Shadow)">
              <!-- Parental strand (Green) -->
              <line x1="30" y1="34" x2="320" y2="34" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round"/>
              <text x="14" y="38" font-size="10" font-weight="800" fill="#15803D">3′</text>
              <text x="330" y="38" font-size="10" font-weight="800" fill="#15803D">5′</text>
              <!-- Base rungs -->
              <line x1="80" y1="36" x2="80" y2="52" stroke="#94A3B8" stroke-width="2"/>
              <line x1="140" y1="36" x2="140" y2="52" stroke="#94A3B8" stroke-width="2"/>
              <line x1="200" y1="36" x2="200" y2="52" stroke="#94A3B8" stroke-width="2"/>
              <line x1="260" y1="36" x2="260" y2="52" stroke="#94A3B8" stroke-width="2"/>
              <!-- New daughter strand (Blue) -->
              <line x1="30" y1="54" x2="320" y2="54" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
              <text x="14" y="58" font-size="10" font-weight="800" fill="#1D4ED8">5′</text>
              <text x="330" y="58" font-size="10" font-weight="800" fill="#1D4ED8">3′</text>
            </g>

            <!-- Lower Duplex Result (1 Parental + 1 New) -->
            <text x="32" y="100" font-size="10.5" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">Duplex B (Semi-Conservative)</text>
            <g filter="url(#u4Shadow)">
              <!-- New daughter strand (Blue) -->
              <line x1="30" y1="112" x2="320" y2="112" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round"/>
              <text x="14" y="116" font-size="10" font-weight="800" fill="#1D4ED8">3′</text>
              <text x="330" y="116" font-size="10" font-weight="800" fill="#1D4ED8">5′</text>
              <!-- Base rungs -->
              <line x1="80" y1="114" x2="80" y2="130" stroke="#94A3B8" stroke-width="2"/>
              <line x1="140" y1="114" x2="140" y2="130" stroke="#94A3B8" stroke-width="2"/>
              <line x1="200" y1="114" x2="200" y2="130" stroke="#94A3B8" stroke-width="2"/>
              <line x1="260" y1="114" x2="260" y2="130" stroke="#94A3B8" stroke-width="2"/>
              <!-- Parental strand (Green) -->
              <line x1="30" y1="132" x2="320" y2="132" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round"/>
              <text x="14" y="136" font-size="10" font-weight="800" fill="#15803D">5′</text>
              <text x="330" y="136" font-size="10" font-weight="800" fill="#15803D">3′</text>
            </g>

            <!-- Bottom Semi-conservative callout bar -->
            <g transform="translate(15, 155)">
              <rect x="0" y="0" width="350" height="34" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="1.2"/>
              <text x="175" y="14" font-size="8.5" font-weight="800" fill="#065F46" text-anchor="middle" font-family="Inter, sans-serif">DNA Polymerase adds complementary nucleotides (Direction: 5′ → 3′ only)</text>
              <text x="175" y="26" font-size="7.5" font-weight="700" fill="#047857" text-anchor="middle" font-family="Inter, sans-serif">New DNA is synthesized only in the 5′ → 3′ direction • Semi-conservative outcome.</text>
            </g>
          </svg>
        `;
      }
    },

    // ------------------------------------------------------------------------
    // 4. STAGE 4: TWO STRANDS MECHANISM DIAGRAMS (LEADING & LAGGING SEMI-3D)
    // ------------------------------------------------------------------------
    renderLeadingStrand: function(isBridge) {
      return `
        <svg class="two-strands-svg" viewBox="0 0 540 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Leading Strand Semi-3D Mechanism">
          <defs>
            <linearGradient id="leadBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#F8FAFC"/>
            </linearGradient>
            <linearGradient id="leadPolGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#93C5FD"/>
              <stop offset="45%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="leadHeliGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <filter id="leadShadow" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.10"/>
            </filter>
          </defs>

          <!-- Background panel -->
          <rect x="0" y="0" width="540" height="260" rx="14" fill="url(#leadBg)" stroke="#CBD5E1" stroke-width="1.2"/>

          <!-- Direction Banner -->
          <g transform="translate(16, 12)">
            <rect x="0" y="0" width="320" height="26" rx="13" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
            <text x="160" y="17" font-size="10" font-weight="800" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">➔ 5′ → 3′ CONTINUOUS SYNTHESIS TOWARD FORK</text>
          </g>

          <g transform="translate(385, 12)">
            <rect x="0" y="0" width="140" height="26" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
            <text x="70" y="17" font-size="9" font-weight="700" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Fork movement ➔➔</text>
          </g>

          <!-- Template Strand (Top Track): 3' on left, 5' on right into fork -->
          <text x="20" y="66" font-size="11" font-weight="800" fill="#14532D" font-family="Inter, sans-serif">Template Strand ${isBridge ? '<tspan fill="#15803D" font-size="9.5" font-weight="600">(Mạch khuôn / Mạch dẫn đầu)</tspan>' : '(3′ → 5′)'}</text>

          <!-- 3' label left -->
          <circle cx="28" cy="105" r="14" fill="#14532D" filter="url(#leadShadow)"/>
          <text x="28" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

          <!-- Template Backbone Line -->
          <line x1="45" y1="105" x2="440" y2="105" stroke="#16A34A" stroke-width="6" stroke-linecap="round"/>

          <!-- Base Stubs -->
          <g stroke="#15803D" stroke-width="3">
            <line x1="80" y1="105" x2="80" y2="117"/><line x1="120" y1="105" x2="120" y2="117"/><line x1="160" y1="105" x2="160" y2="117"/>
            <line x1="200" y1="105" x2="200" y2="117"/><line x1="240" y1="105" x2="240" y2="117"/><line x1="280" y1="105" x2="280" y2="117"/>
            <line x1="320" y1="105" x2="320" y2="117"/><line x1="360" y1="105" x2="360" y2="117"/><line x1="400" y1="105" x2="400" y2="117"/>
          </g>

          <!-- 5' label right near fork -->
          <circle cx="455" cy="105" r="14" fill="#14532D" filter="url(#leadShadow)"/>
          <text x="455" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

          <!-- Hydrogen bonds -->
          <g stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2">
            <line x1="80" y1="117" x2="80" y2="138"/><line x1="120" y1="117" x2="120" y2="138"/>
            <line x1="160" y1="117" x2="160" y2="138"/><line x1="200" y1="117" x2="200" y2="138"/>
            <line x1="240" y1="117" x2="240" y2="138"/><line x1="280" y1="117" x2="280" y2="138"/>
            <line x1="320" y1="117" x2="320" y2="138"/><line x1="360" y1="117" x2="360" y2="138"/>
          </g>

          <!-- Helicase Enzyme at the Fork Apex -->
          <g transform="translate(470, 78)" filter="url(#leadShadow)">
            <ellipse cx="25" cy="25" rx="20" ry="19" fill="url(#leadHeliGrad)" stroke="#D97706" stroke-width="1.8"/>
            <ellipse cx="25" cy="25" rx="8" ry="7" fill="#FFFFFF" stroke="#D97706" stroke-width="1"/>
            <text x="25" y="28" font-size="7.5" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
          </g>

          <!-- NEW LEADING STRAND (Bottom Track) -->
          <circle cx="58" cy="150" r="13" fill="#EA580C" filter="url(#leadShadow)"/>
          <text x="58" y="154" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

          <!-- 1 Initial RNA Primer (Orange block) -->
          <g transform="translate(74, 142)" filter="url(#leadShadow)">
            <rect x="0" y="0" width="55" height="16" rx="4" fill="#EA580C" stroke="#C2410C" stroke-width="1.5"/>
            <text x="27" y="12" font-size="8.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">RNA Primer</text>
          </g>

          <!-- Primer callout badge -->
          <path d="M 101 160 L 101 174 L 115 174" fill="none" stroke="#EA580C" stroke-width="1"/>
          <text x="120" y="178" font-size="8.5" font-weight="700" fill="#C2410C" font-family="Inter, sans-serif">Only 1 RNA primer needed</text>

          <!-- Continuous New DNA Strand (Blue) -->
          <line x1="131" y1="150" x2="350" y2="150" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>
          <polygon points="356,150 346,144 346,156" fill="#2563EB"/>

          <!-- Growing 3'-OH end -->
          <circle cx="368" cy="150" r="11" fill="#2563EB" filter="url(#leadShadow)"/>
          <text x="368" y="154" font-size="9" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

          <!-- 2.5D DNA Polymerase III Clamp -->
          <g transform="translate(325, 118)" filter="url(#leadShadow)">
            <rect x="0" y="0" width="82" height="44" rx="10" fill="url(#leadPolGrad)" stroke="#1D4ED8" stroke-width="2"/>
            <path d="M 6 8 Q 41 2 76 8" stroke="#FFFFFF" stroke-width="1.4" opacity="0.8"/>
            <text x="41" y="20" font-size="9" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">DNA POL III</text>
            <text x="41" y="32" font-size="7" font-weight="700" fill="#DBEAFE" text-anchor="middle" font-family="Inter, sans-serif">Moves ➔ into fork</text>
          </g>

          <!-- Bottom Explanatory Strip -->
          <g transform="translate(20, 210)">
            <rect x="0" y="0" width="500" height="38" rx="8" fill="#ECFDF5" stroke="#86EFAC" stroke-width="1.2"/>
            <text x="16" y="16" font-size="10" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">LEADING STRAND: Continuous synthesis 5′ → 3′ toward the replication fork.</text>
            <text x="16" y="30" font-size="8.5" font-weight="600" fill="#166534" font-family="Inter, sans-serif">${isBridge ? 'Chỉ cần 1 đoạn mồi RNA duy nhất tại điểm gốc • Kéo dài liên tục theo hướng mở chạc' : 'Requires only 1 single RNA primer • Smooth elongation right behind helicase as fork opens'}</text>
          </g>
        </svg>
      `;
    },

    renderLaggingStrand: function(isBridge) {
      return `
        <svg class="two-strands-svg" viewBox="0 0 540 260" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Lagging Strand Semi-3D Mechanism">
          <defs>
            <linearGradient id="lagBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FFFFFF"/>
              <stop offset="100%" stop-color="#F8FAFC"/>
            </linearGradient>
            <linearGradient id="lagPolGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#93C5FD"/>
              <stop offset="45%" stop-color="#3B82F6"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="lagHeliGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDE68A"/>
              <stop offset="50%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#B45309"/>
            </linearGradient>
            <linearGradient id="lagLigaseGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#E9D5FF"/>
              <stop offset="50%" stop-color="#9333EA"/>
              <stop offset="100%" stop-color="#581C87"/>
            </linearGradient>
            <filter id="lagShadow" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2.5" flood-color="#0F172A" flood-opacity="0.10"/>
            </filter>
          </defs>

          <!-- Background panel -->
          <rect x="0" y="0" width="540" height="260" rx="14" fill="url(#lagBg)" stroke="#CBD5E1" stroke-width="1.2"/>

          <!-- Direction Banner -->
          <g transform="translate(16, 12)">
            <rect x="0" y="0" width="340" height="26" rx="13" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
            <text x="170" y="17" font-size="10" font-weight="800" fill="#92400E" text-anchor="middle" font-family="Inter, sans-serif">⬅ 5′ → 3′ DISCONTINUOUS SYNTHESIS AWAY FROM FORK</text>
          </g>

          <g transform="translate(385, 12)">
            <rect x="0" y="0" width="140" height="26" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
            <text x="70" y="17" font-size="9" font-weight="700" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Fork movement ➔➔</text>
          </g>

          <!-- Template Strand (Top Track): 5' on left, 3' on right into fork -->
          <text x="20" y="66" font-size="11" font-weight="800" fill="#14532D" font-family="Inter, sans-serif">Template Strand ${isBridge ? '<tspan fill="#15803D" font-size="9.5" font-weight="600">(Mạch khuôn / Mạch theo sau)</tspan>' : '(5′ → 3′)'}</text>

          <!-- 5' label left -->
          <circle cx="28" cy="105" r="14" fill="#14532D" filter="url(#lagShadow)"/>
          <text x="28" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

          <!-- Template Backbone Line -->
          <line x1="45" y1="105" x2="440" y2="105" stroke="#16A34A" stroke-width="6" stroke-linecap="round"/>

          <!-- Base Stubs -->
          <g stroke="#15803D" stroke-width="3">
            <line x1="80" y1="105" x2="80" y2="117"/><line x1="120" y1="105" x2="120" y2="117"/><line x1="160" y1="105" x2="160" y2="117"/>
            <line x1="200" y1="105" x2="200" y2="117"/><line x1="240" y1="105" x2="240" y2="117"/><line x1="280" y1="105" x2="280" y2="117"/>
            <line x1="320" y1="105" x2="320" y2="117"/><line x1="360" y1="105" x2="360" y2="117"/><line x1="400" y1="105" x2="400" y2="117"/>
          </g>

          <!-- 3' label right into fork -->
          <circle cx="455" cy="105" r="14" fill="#14532D" filter="url(#lagShadow)"/>
          <text x="455" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

          <!-- Helicase at fork apex -->
          <g transform="translate(470, 78)" filter="url(#lagShadow)">
            <ellipse cx="25" cy="25" rx="20" ry="19" fill="url(#lagHeliGrad)" stroke="#D97706" stroke-width="1.8"/>
            <ellipse cx="25" cy="25" rx="8" ry="7" fill="#FFFFFF" stroke="#D97706" stroke-width="1"/>
            <text x="25" y="28" font-size="7.5" font-weight="900" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
          </g>

          <!-- DISCONTINUOUS SYNTHESIS (Okazaki Fragments Bottom Track) -->
          <!-- Okazaki Fragment 1 (Synthesized earlier, further left) -->
          <g filter="url(#lagShadow)">
            <rect x="75" y="142" width="38" height="16" rx="4" fill="#EA580C" stroke="#C2410C" stroke-width="1.2"/>
            <text x="94" y="153" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle">Primer 1</text>
            <line x1="115" y1="150" x2="200" y2="150" stroke="#2563EB" stroke-width="5.5" stroke-linecap="round"/>
            <polygon points="113,150 120,146 120,154" fill="#2563EB"/>
            <text x="160" y="142" font-size="8" font-weight="800" fill="#1D4ED8">Okazaki Fragment 1</text>
          </g>

          <!-- Nick sealed by DNA Ligase -->
          <g transform="translate(205, 126)" filter="url(#lagShadow)">
            <rect x="0" y="0" width="68" height="32" rx="6" fill="#FFF7ED" stroke="#D97706" stroke-width="1.8"/>
            <text x="34" y="14" font-size="8.5" font-weight="800" fill="#B45309" text-anchor="middle">DNA LIGASE</text>
            <text x="34" y="24" font-size="7" font-weight="700" fill="#92400E" text-anchor="middle">Seals nick</text>
          </g>

          <!-- Okazaki Fragment 2 (Synthesized more recently, closer to fork) -->
          <g filter="url(#lagShadow)">
            <rect x="235" y="142" width="38" height="16" rx="4" fill="#EA580C" stroke="#C2410C" stroke-width="1.2"/>
            <text x="254" y="153" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle">Primer 2</text>
            <line x1="275" y1="150" x2="360" y2="150" stroke="#2563EB" stroke-width="5.5" stroke-linecap="round"/>
            <polygon points="273,150 280,146 280,154" fill="#2563EB"/>
            <text x="315" y="142" font-size="8" font-weight="800" fill="#1D4ED8">Okazaki Fragment 2</text>
          </g>

          <!-- DNA Pol III working on fragment 2 (Moving Left, Away from Fork) -->
          <g transform="translate(330, 120)" filter="url(#lagShadow)">
            <rect x="0" y="0" width="76" height="40" rx="10" fill="url(#lagPolGrad)" stroke="#1D4ED8" stroke-width="1.8"/>
            <text x="38" y="18" font-size="8.5" font-weight="900" fill="#FFFFFF" text-anchor="middle">DNA POL III</text>
            <text x="38" y="30" font-size="7" font-weight="700" fill="#DBEAFE" text-anchor="middle">Moves ⬅ away</text>
          </g>

          <!-- Bottom Explanatory Strip -->
          <g transform="translate(20, 210)">
            <rect x="0" y="0" width="500" height="38" rx="8" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.2"/>
            <text x="16" y="16" font-size="10" font-weight="800" fill="#92400E" font-family="Inter, sans-serif">LAGGING STRAND: Discontinuous synthesis in Okazaki fragments 5′ → 3′ away from fork.</text>
            <text x="16" y="30" font-size="8.5" font-weight="600" fill="#B45309" font-family="Inter, sans-serif">${isBridge ? 'Cần nhiều đoạn mồi RNA riêng biệt • DNA ligase hàn gắn các đoạn thành một mạch liên tục' : 'Requires multiple RNA primers • Joined covalently by DNA ligase into an intact strand'}</text>
          </g>
        </svg>
      `;
    },

    /**
     * Term visual rendering for DNA Replication BioLexicon
     */
    renderTermVisual: function(termId) {
      if (typeof window !== 'undefined' && window.BioVisuals) {
        switch (termId) {
          case 'dnaReplication':
            if (typeof window.BioVisuals.BioVisualDNAReplication === 'function') return window.BioVisuals.BioVisualDNAReplication();
            break;
          case 'templateStrand':
            if (typeof window.BioVisuals.BioVisualTemplateStrand === 'function') return window.BioVisuals.BioVisualTemplateStrand();
            break;
          case 'replicationFork':
            if (typeof window.BioVisuals.BioVisualReplicationFork === 'function') return window.BioVisuals.BioVisualReplicationFork();
            break;
          case 'helicase':
            if (typeof window.BioVisuals.BioVisualHelicase === 'function') return window.BioVisuals.BioVisualHelicase();
            break;
          case 'dnaPolymerase':
            if (typeof window.BioVisuals.BioVisualDNAPolymerase === 'function') return window.BioVisuals.BioVisualDNAPolymerase();
            break;
          case 'primer':
            if (typeof window.BioVisuals.BioVisualPrimer === 'function') return window.BioVisuals.BioVisualPrimer();
            break;
          case 'leadingStrand':
            if (typeof window.BioVisuals.BioVisualLeadingStrand === 'function') return window.BioVisuals.BioVisualLeadingStrand();
            break;
          case 'laggingStrand':
            if (typeof window.BioVisuals.BioVisualLaggingStrand === 'function') return window.BioVisuals.BioVisualLaggingStrand();
            break;
          case 'okazaki':
          case 'okazakiFragment':
            if (typeof window.BioVisuals.BioVisualOkazaki === 'function') return window.BioVisuals.BioVisualOkazaki();
            break;
          case 'ligase':
          case 'dnaLigase':
            if (typeof window.BioVisuals.BioVisualLigase === 'function') return window.BioVisuals.BioVisualLigase();
            break;
          case 'semiConservative':
            if (typeof window.BioVisuals.BioVisualSemiConservative === 'function') return window.BioVisuals.BioVisualSemiConservative();
            break;
        }
      }
      return null;
    }
  };

  // Export to window
  if (typeof window !== 'undefined') {
    window.BioBridgeDnaVisuals = BioBridgeDnaVisuals;
  }
})();
