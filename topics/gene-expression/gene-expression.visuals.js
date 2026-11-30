// ==========================================================================
// BIOBRIDGE – GENE EXPRESSION SCIENTIFIC ASSETS & VISUALS
// Step 27E12 – Redesigned Semi-3D Scientific Vectors & Diagrams
// Source of truth: docs/27E12_THEME_SYSTEM_AND_3D_VISUAL_REDESIGN.md
// Zero external images – Pure responsive SVG with volumetric depth & lighting
// ==========================================================================

(function() {
  'use strict';

  const BioBridgeGeneExpressionVisuals = {
    // ------------------------------------------------------------------------
    // 1. CENTRAL DOGMA / TOPIC MOTIF (DNA → RNA → Polypeptide/Protein)
    // ------------------------------------------------------------------------
    renderCentralDogmaMotif: function(options) {
      const opts = options || {};
      const width = opts.width || 360;
      const height = opts.height || 75;
      return `
        <svg class="central-dogma-motif-svg" viewBox="0 0 360 75" width="${width}" height="${height}" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Central Dogma: DNA to RNA to Protein">
          <defs>
            <!-- 3D Node Gradients -->
            <linearGradient id="cd3dDna" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#ECFDF5"/>
              <stop offset="100%" stop-color="#D1FAE5"/>
            </linearGradient>
            <linearGradient id="cd3dRna" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EFF6FF"/>
              <stop offset="100%" stop-color="#DBEAFE"/>
            </linearGradient>
            <linearGradient id="cd3dProtein" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FAF5FF"/>
              <stop offset="100%" stop-color="#EDE9FE"/>
            </linearGradient>
            <linearGradient id="cd3dArrow" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <!-- Soft Depth Drop Shadow -->
            <filter id="cdNodeShadow" x="-10%" y="-10%" width="125%" height="135%">
              <feDropShadow dx="0" dy="2.5" stdDeviation="2" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
          </defs>

          <!-- DNA Node (Volumetric Semi-3D Capsule) -->
          <g transform="translate(8, 10)" filter="url(#cdNodeShadow)">
            <rect x="0" y="0" width="82" height="52" rx="10" fill="url(#cd3dDna)" stroke="#16A34A" stroke-width="1.8"/>
            <!-- Top Light Specular -->
            <path d="M 4 8 Q 41 2 78 8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
            <text x="41" y="24" font-size="12" font-weight="800" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">DNA</text>
            <text x="41" y="38" font-size="8.5" font-weight="700" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">Template</text>
            <text x="41" y="47" font-size="6.5" font-weight="600" fill="#16A34A" text-anchor="middle" font-family="Inter, sans-serif">Mạch gốc</text>
          </g>

          <!-- Transcription Arrow Capsule -->
          <g transform="translate(98, 18)">
            <rect x="0" y="4" width="46" height="28" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
            <text x="23" y="15" font-size="7" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">Transcription</text>
            <text x="23" y="25" font-size="6.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">Phiên mã</text>
            <path d="M 5 36 L 38 36" stroke="url(#cd3dArrow)" stroke-width="2.2" stroke-linecap="round"/>
            <polygon points="38,33 44,36 38,39" fill="#1D4ED8"/>
          </g>

          <!-- RNA Node (Volumetric Semi-3D Capsule) -->
          <g transform="translate(152, 10)" filter="url(#cdNodeShadow)">
            <rect x="0" y="0" width="82" height="52" rx="10" fill="url(#cd3dRna)" stroke="#2563EB" stroke-width="1.8"/>
            <path d="M 4 8 Q 41 2 78 8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
            <text x="41" y="24" font-size="12" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="Inter, sans-serif">mRNA</text>
            <text x="41" y="38" font-size="8.5" font-weight="700" fill="#2563EB" text-anchor="middle" font-family="Inter, sans-serif">Transcript</text>
            <text x="41" y="47" font-size="6.5" font-weight="600" fill="#3B82F6" text-anchor="middle" font-family="Inter, sans-serif">Bản mã phiên</text>
          </g>

          <!-- Translation Arrow Capsule -->
          <g transform="translate(242, 18)">
            <rect x="0" y="4" width="46" height="28" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
            <text x="23" y="15" font-size="7" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">Translation</text>
            <text x="23" y="25" font-size="6.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">Dịch mã</text>
            <path d="M 5 36 L 38 36" stroke="url(#cd3dArrow)" stroke-width="2.2" stroke-linecap="round"/>
            <polygon points="38,33 44,36 38,39" fill="#1D4ED8"/>
          </g>

          <!-- Protein/Polypeptide Node (Volumetric Semi-3D Capsule) -->
          <g transform="translate(296, 10)" filter="url(#cdNodeShadow)">
            <rect x="0" y="0" width="56" height="52" rx="10" fill="url(#cd3dProtein)" stroke="#9333EA" stroke-width="1.8"/>
            <path d="M 4 8 Q 28 2 52 8" stroke="#FFFFFF" stroke-width="1.2" stroke-linecap="round" opacity="0.8"/>
            <text x="28" y="24" font-size="11" font-weight="800" fill="#6B21A8" text-anchor="middle" font-family="Inter, sans-serif">POLYPEPTIDE</text>
            <text x="28" y="38" font-size="8.5" font-weight="700" fill="#7C3AED" text-anchor="middle" font-family="Inter, sans-serif">Protein</text>
            <text x="28" y="47" font-size="6.5" font-weight="600" fill="#9333EA" text-anchor="middle" font-family="Inter, sans-serif">Chuỗi aa</text>
          </g>
        </svg>
      `;
    },

    // ------------------------------------------------------------------------
    // 2. STAGE 3: TRANSCRIPTION SCIENTIFIC DIAGRAM (Semi-3D Multi-Layer Model)
    // ------------------------------------------------------------------------
    renderTranscriptionDiagram: function(activeStep, currentMode) {
      const step = activeStep || 1;
      const isStep1 = step === 1;
      const isStep2 = step === 2;
      const isStep3 = step === 3;
      const isStep4 = step === 4;
      const isStep5 = step === 5;

      return `
        <div class="transcription-diagram-container scientific-visual card" style="border-radius:14px; padding:16px;">
          <svg class="transcription-svg" viewBox="0 0 640 280" width="100%" height="auto" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Transcription Mechanism: RNA Polymerase synthesizes mRNA 5' to 3' from template 3' to 5'">
            <defs>
              <!-- RNA Polymerase Volumetric 3D Gradient -->
              <radialGradient id="rnaPol3dGrad" cx="45%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#DCFCE7"/>
                <stop offset="45%" stop-color="#86EFAC"/>
                <stop offset="85%" stop-color="#22C55E"/>
                <stop offset="100%" stop-color="#15803D"/>
              </radialGradient>
              <linearGradient id="codingStrandGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#64748B"/>
                <stop offset="50%" stop-color="#94A3B8"/>
                <stop offset="100%" stop-color="#64748B"/>
              </linearGradient>
              <linearGradient id="templateStrandGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#166534"/>
                <stop offset="50%" stop-color="#22C55E"/>
                <stop offset="100%" stop-color="#14532D"/>
              </linearGradient>
              <linearGradient id="mrnaNascentGrad" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stop-color="#2563EB"/>
                <stop offset="50%" stop-color="#60A5FA"/>
                <stop offset="100%" stop-color="#1D4ED8"/>
              </linearGradient>
              <filter id="enzymeDropShadow" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.22"/>
              </filter>
            </defs>

            <!-- Background Canvas Grid -->
            <rect class="diagram-canvas-bg" x="0" y="0" width="640" height="280" rx="12" fill="#F8FAFC"/>

            <!-- TOP STRAND: CODING STRAND (5' → 3') -->
            <!-- Intact left region -->
            <path d="M 24 58 L 160 58" stroke="url(#codingStrandGrad)" stroke-width="3.5" stroke-linecap="round"/>
            <!-- Open bubble upper loop -->
            <path d="M 160 58 Q 200 28 330 28 Q 460 28 500 58" stroke="${isStep1 ? '#3B82F6' : '#64748B'}" stroke-width="${isStep1 ? '4' : '3.5'}" stroke-linecap="round" fill="none"/>
            <!-- Intact right region -->
            <path d="M 500 58 L 616 58" stroke="url(#codingStrandGrad)" stroke-width="3.5" stroke-linecap="round"/>

            <!-- Direction tags: 5' and 3' with rounded pill badges (Zero clipping) -->
            <rect x="8" y="47" width="22" height="20" rx="5" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
            <text x="19" y="61" font-size="11" font-weight="800" fill="#1E293B" text-anchor="middle" font-family="Inter, sans-serif">5′</text>
            <rect x="612" y="47" width="22" height="20" rx="5" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1"/>
            <text x="623" y="61" font-size="11" font-weight="800" fill="#1E293B" text-anchor="middle" font-family="Inter, sans-serif">3′</text>
            <text x="80" y="46" font-size="9" font-weight="700" fill="#475569" font-family="Inter, sans-serif">Coding strand (5′ → 3′) / Mạch mã hóa</text>

            <!-- Coding Strand Sequence in Bubble: 5' - A T G C C A - 3' -->
            <g transform="translate(235, 18)">
              <rect x="0" y="0" width="190" height="20" rx="5" fill="#F1F5F9" stroke="#CBD5E1"/>
              <text x="95" y="14" font-size="10" font-weight="800" fill="#334155" text-anchor="middle" font-family="monospace">5′- A  T  G  C  C  A -3′</text>
            </g>

            <!-- RNA POLYMERASE ENZYME (Volumetric 3D Globular Complex) -->
            <g transform="translate(185, 36)" filter="url(#enzymeDropShadow)">
              <ellipse cx="145" cy="88" rx="140" ry="78" fill="url(#rnaPol3dGrad)" stroke="#16A34A" stroke-width="2.5"/>
              <!-- Specular 3D highlight on enzyme shoulder -->
              <ellipse cx="90" cy="45" rx="35" ry="14" transform="rotate(-15 90 45)" fill="#FFFFFF" fill-opacity="0.45"/>
              <text x="145" y="152" font-size="11.5" font-weight="800" fill="#064E3B" text-anchor="middle" font-family="Inter, sans-serif">RNA POLYMERASE</text>
              <text x="145" y="164" font-size="8.5" font-weight="600" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">Transcription bubble / Vùng bọt phiên mã</text>
            </g>

            <!-- BOTTOM STRAND: TEMPLATE STRAND (3' → 5') (READ BY RNA POL) -->
            <!-- Intact left region -->
            <path d="M 24 182 L 160 182" stroke="url(#templateStrandGrad)" stroke-width="4" stroke-linecap="round"/>
            <!-- Open bubble lower loop (read by RNA Pol) -->
            <path d="M 160 182 Q 200 208 330 208 Q 460 208 500 182" stroke="${isStep2 ? '#22C55E' : '#166534'}" stroke-width="${isStep2 ? '5' : '4'}" stroke-linecap="round" fill="none"/>
            <!-- Intact right region -->
            <path d="M 500 182 L 616 182" stroke="url(#templateStrandGrad)" stroke-width="4" stroke-linecap="round"/>

            <!-- Direction tags: 3' and 5' (Template strand) -->
            <rect x="8" y="172" width="22" height="20" rx="5" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
            <text x="19" y="186" font-size="11" font-weight="800" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">3′</text>
            <rect x="612" y="172" width="22" height="20" rx="5" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
            <text x="623" y="186" font-size="11" font-weight="800" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">5′</text>
            <text x="80" y="202" font-size="9" font-weight="800" fill="#166534" font-family="Inter, sans-serif">Template strand (3′ → 5′) [READ BY RNA POL]</text>

            <!-- Template Strand Base Blocks: 3' - T A C G G T - 5' -->
            <g transform="translate(238, 187)">
              <g transform="translate(0, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#D97706"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">T</text></g>
              <g transform="translate(30, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#16A34A"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">A</text></g>
              <g transform="translate(60, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#7C3AED"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">C</text></g>
              <g transform="translate(90, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#2563EB"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">G</text></g>
              <g transform="translate(120, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#2563EB"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">G</text></g>
              <g transform="translate(150, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#D97706"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">T</text></g>
            </g>

            <!-- NASCENT mRNA STRAND (Synthesized 5' → 3') -->
            <!-- Trailing tail exiting enzyme to left -->
            <path d="M 115 125 Q 175 125 238 135" stroke="url(#mrnaNascentGrad)" stroke-width="4" stroke-linecap="round" fill="none"/>
            <rect x="96" y="115" width="22" height="20" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.2"/>
            <text x="107" y="129" font-size="11" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>
            <text x="96" y="108" font-size="8.5" font-weight="800" fill="#2563EB" font-family="Inter, sans-serif">Growing mRNA (5′ → 3′)</text>

            <!-- Active growing region paired with template bases -->
            <path d="M 238 135 L 398 135" stroke="url(#mrnaNascentGrad)" stroke-width="4" stroke-linecap="round"/>
            <rect x="402" y="125" width="22" height="20" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.2"/>
            <text x="413" y="139" font-size="11" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

            <!-- RNA Complementary Base Blocks: A U G C C A -->
            <g transform="translate(238, 137)">
              <!-- T pairs with A -->
              <g transform="translate(0, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#16A34A"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">A</text></g>
              <!-- A pairs with U (URACIL! Highlighted with 3D Ring) -->
              <g transform="translate(30, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#0284C7" stroke="#38BDF8" stroke-width="2"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">U</text></g>
              <!-- C pairs with G -->
              <g transform="translate(60, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#2563EB"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">G</text></g>
              <!-- G pairs with C -->
              <g transform="translate(90, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#7C3AED"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">C</text></g>
              <!-- G pairs with C -->
              <g transform="translate(120, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#7C3AED"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">C</text></g>
              <!-- T pairs with A -->
              <g transform="translate(150, 0)"><rect x="0" y="0" width="24" height="19" rx="4" fill="#16A34A"/><text x="12" y="14" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">A</text></g>
            </g>

            <!-- Base pairing hydrogen bond lines between RNA and template -->
            <g stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2.5 2">
              <line x1="250" y1="158" x2="250" y2="185"/>
              <line x1="280" y1="158" x2="280" y2="185"/>
              <line x1="310" y1="158" x2="310" y2="185"/>
              <line x1="340" y1="158" x2="340" y2="185"/>
              <line x1="370" y1="158" x2="370" y2="185"/>
              <line x1="400" y1="158" x2="400" y2="185"/>
            </g>

            <!-- CALLOUT BOX: RNA Base Pairing Rules (§16) -->
            <g transform="translate(425, 218)">
              <rect x="0" y="0" width="205" height="54" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2"/>
              <text x="12" y="16" font-size="9" font-weight="800" fill="#1E40AF" font-family="Inter, sans-serif">RNA BASE PAIRING (No T in RNA!):</text>
              <text x="12" y="31" font-size="8.5" font-weight="700" fill="#1E3A8A" font-family="monospace">DNA A → RNA U | DNA T → RNA A</text>
              <text x="12" y="44" font-size="8.5" font-weight="700" fill="#1E3A8A" font-family="monospace">DNA G → RNA C | DNA C → RNA G</text>
            </g>

            <!-- DIRECTIONALITY BADGE (§15) -->
            <g transform="translate(10, 218)">
              <rect x="0" y="0" width="225" height="54" rx="8" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.2"/>
              <text x="12" y="16" font-size="9.5" font-weight="800" fill="#92400E" font-family="Inter, sans-serif">DIRECTIONALITY (Định hướng):</text>
              <text x="12" y="31" font-size="8.5" font-weight="700" fill="#78350F" font-family="Inter, sans-serif">• Template read: 3′ → 5′ (RNA Pol đọc mạch gốc)</text>
              <text x="12" y="44" font-size="8.5" font-weight="700" fill="#78350F" font-family="Inter, sans-serif">• RNA synthesized: 5′ → 3′ (Mạch mới tổng hợp)</text>
            </g>
          </svg>
        </div>
      `;
    },

    // ------------------------------------------------------------------------
    // 3. STAGE 4: TRANSLATION SCIENTIFIC DIAGRAM (Semi-3D Ribosome & tRNA Complex)
    // ------------------------------------------------------------------------
    renderTranslationDiagram: function(activeStep, currentMode) {
      const step = activeStep || 1;
      return `
        <div class="translation-diagram-container scientific-visual card" style="border-radius:14px; padding:16px;">
          <svg class="translation-svg" viewBox="0 0 640 310" width="100%" height="auto" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Translation Mechanism: Ribosome reads mRNA 5' to 3' to synthesize polypeptide">
            <defs>
              <!-- Ribosome Subunit Gradients -->
              <radialGradient id="ribosomeLarge3d" cx="45%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#F1F5F9"/>
                <stop offset="50%" stop-color="#CBD5E1"/>
                <stop offset="100%" stop-color="#94A3B8"/>
              </radialGradient>
              <radialGradient id="ribosomeSmall3d" cx="45%" cy="40%" r="70%">
                <stop offset="0%" stop-color="#F1F5F9"/>
                <stop offset="60%" stop-color="#CBD5E1"/>
                <stop offset="100%" stop-color="#94A3B8"/>
              </radialGradient>
              <!-- Amino Acid Spheres -->
              <radialGradient id="aaMet" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#86EFAC"/><stop offset="100%" stop-color="#15803D"/>
              </radialGradient>
              <radialGradient id="aaTrp" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#93C5FD"/><stop offset="100%" stop-color="#1D4ED8"/>
              </radialGradient>
              <radialGradient id="aaAla" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#D8B4FE"/><stop offset="100%" stop-color="#6D28D9"/>
              </radialGradient>
              <radialGradient id="aaGly" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#FDE68A"/><stop offset="100%" stop-color="#B45309"/>
              </radialGradient>
              <radialGradient id="aaSer" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stop-color="#F472B6"/><stop offset="100%" stop-color="#BE185D"/>
              </radialGradient>
            </defs>

            <rect class="diagram-canvas-bg" x="0" y="0" width="640" height="310" rx="12" fill="#F8FAFC"/>

            <!-- RIBOSOME LARGE SUBUNIT (50S/60S) (Volumetric Crown) -->
            <path d="M 175 142 Q 175 48 320 48 Q 465 48 465 142 Z" fill="url(#ribosomeLarge3d)" stroke="#64748B" stroke-width="2.5"/>
            <!-- 3D Specular curve -->
            <path d="M 220 70 Q 320 56 420 70" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
            <text x="320" y="78" font-size="11.5" font-weight="800" fill="#334155" text-anchor="middle" font-family="Inter, sans-serif">LARGE RIBOSOMAL SUBUNIT (50S/60S)</text>
            <text x="320" y="91" font-size="8.5" font-weight="600" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Site of peptide bond catalysis / Trung tâm xúc tác liên kết peptide</text>

            <!-- P SITE & A SITE POCKET LABELS -->
            <rect x="246" y="104" width="58" height="32" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
            <text x="275" y="123" font-size="9.5" font-weight="800" fill="#1E293B" text-anchor="middle" font-family="Inter, sans-serif">P SITE</text>
            <rect x="336" y="104" width="58" height="32" rx="6" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.2"/>
            <text x="365" y="123" font-size="9.5" font-weight="800" fill="#1E293B" text-anchor="middle" font-family="Inter, sans-serif">A SITE</text>

            <!-- GROWING POLYPEPTIDE CHAIN (Exits from P site tunnel with 3D Spheres) -->
            <g transform="translate(225, 22)">
              <circle cx="10" cy="18" r="9" fill="url(#aaMet)" stroke="#15803D" stroke-width="1.2"/>
              <text x="10" y="21" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">Met</text>
              <line x1="19" y1="18" x2="29" y2="18" stroke="#059669" stroke-width="2.5"/>
              <circle cx="38" cy="18" r="9" fill="url(#aaTrp)" stroke="#1D4ED8" stroke-width="1.2"/>
              <text x="38" y="21" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">Trp</text>
              <line x1="47" y1="18" x2="57" y2="18" stroke="#059669" stroke-width="2.5"/>
              <circle cx="66" cy="18" r="9" fill="url(#aaAla)" stroke="#6D28D9" stroke-width="1.2"/>
              <text x="66" y="21" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">Ala</text>
              <line x1="75" y1="18" x2="85" y2="18" stroke="#059669" stroke-width="2.5"/>
              <circle cx="94" cy="18" r="9" fill="url(#aaGly)" stroke="#B45309" stroke-width="1.2"/>
              <text x="94" y="21" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle">Gly</text>
              <text x="52" y="2" font-size="9" font-weight="800" fill="#047857" text-anchor="middle" font-family="Inter, sans-serif">Growing Polypeptide (Peptide Bonds / Liên kết peptide)</text>
            </g>

            <!-- tRNA IN P SITE (Docked) -->
            <g transform="translate(252, 118)">
              <!-- Cloverleaf volumetric body -->
              <path d="M 23 15 C 8 15 8 40 23 46 C 38 40 38 15 23 15 Z" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.8"/>
              <text x="23" y="32" font-size="8" font-weight="800" fill="#166534" text-anchor="middle">tRNA</text>
              <!-- Amino Acid attached at CCA-3' arm -->
              <circle cx="23" cy="5" r="8" fill="url(#aaGly)" stroke="#B45309" stroke-width="1.2"/>
              <text x="23" y="8" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle">Gly</text>
              <!-- Anticodon loop at bottom: UAC -->
              <rect x="7" y="48" width="32" height="16" rx="4" fill="#16A34A"/>
              <text x="23" y="60" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">UAC</text>
            </g>

            <!-- tRNA IN A SITE (Incoming with Amino Acid Ser) -->
            <g transform="translate(342, 118)">
              <!-- Cloverleaf volumetric body -->
              <path d="M 23 15 C 8 15 8 40 23 46 C 38 40 38 15 23 15 Z" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.8"/>
              <text x="23" y="32" font-size="8" font-weight="800" fill="#1E40AF" text-anchor="middle">tRNA</text>
              <!-- Attached Amino Acid -->
              <circle cx="23" cy="5" r="8" fill="url(#aaSer)" stroke="#BE185D" stroke-width="1.2"/>
              <text x="23" y="8" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle">Ser</text>
              <!-- Anticodon: ACC -->
              <rect x="7" y="48" width="32" height="16" rx="4" fill="#2563EB"/>
              <text x="23" y="60" font-size="9.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="monospace">ACC</text>
            </g>

            <!-- mRNA STRAND (5' → 3') -->
            <rect x="30" y="195" width="580" height="26" rx="6" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2.2"/>
            <rect x="8" y="197" width="22" height="22" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.2"/>
            <text x="19" y="212" font-size="11" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">5′</text>
            <rect x="610" y="197" width="22" height="22" rx="5" fill="#DBEAFE" stroke="#2563EB" stroke-width="1.2"/>
            <text x="621" y="212" font-size="11" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

            <!-- CODONS ON mRNA -->
            <!-- Codon 1: AUG (at P-site) -->
            <g transform="translate(254, 198)">
              <rect x="0" y="0" width="42" height="20" rx="3" fill="#DBEAFE" stroke="#2563EB" stroke-width="1"/>
              <text x="21" y="14" font-size="11" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="monospace">AUG</text>
            </g>
            <!-- Codon 2: UGG (at A-site) -->
            <g transform="translate(344, 198)">
              <rect x="0" y="0" width="42" height="20" rx="3" fill="#DBEAFE" stroke="#2563EB" stroke-width="1"/>
              <text x="21" y="14" font-size="11" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="monospace">UGG</text>
            </g>
            <!-- Stop Codon: UGA (ahead) -->
            <g transform="translate(452, 198)">
              <rect x="0" y="0" width="42" height="20" rx="3" fill="#FEE2E2" stroke="#EF4444" stroke-width="1.5"/>
              <text x="21" y="14" font-size="11" font-weight="800" fill="#991B1B" text-anchor="middle" font-family="monospace">UGA</text>
            </g>
            <text x="473" y="192" font-size="8" font-weight="700" fill="#DC2626" text-anchor="middle" font-family="Inter, sans-serif">Stop Codon (UGA)</text>

            <!-- Base-pairing hydrogen bond indicators -->
            <g stroke="#94A3B8" stroke-width="1.6" stroke-dasharray="2 2">
              <line x1="275" y1="180" x2="275" y2="198"/>
              <line x1="365" y1="180" x2="365" y2="198"/>
            </g>

            <!-- RIBOSOME SMALL SUBUNIT (30S/40S) (Volumetric Base) -->
            <path d="M 185 226 L 455 226 Q 435 272 320 272 Q 205 272 185 226 Z" fill="url(#ribosomeSmall3d)" stroke="#64748B" stroke-width="2.5"/>
            <text x="320" y="252" font-size="10.5" font-weight="800" fill="#334155" text-anchor="middle" font-family="Inter, sans-serif">SMALL RIBOSOMAL SUBUNIT (30S/40S)</text>
            <text x="320" y="264" font-size="8.5" font-weight="600" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Decodes mRNA codons 5′ → 3′ / Đọc bộ ba codon theo chiều 5′ → 3′</text>

            <!-- CODON & ANTICODON PAIRING CALLOUT (§22) -->
            <g transform="translate(20, 276)">
              <text x="0" y="12" font-size="9" font-weight="800" fill="#166534" font-family="Inter, sans-serif">✓ Codon: on mRNA (Bộ ba mã sao trên mRNA)</text>
              <text x="0" y="24" font-size="9" font-weight="800" fill="#1E40AF" font-family="Inter, sans-serif">✓ Anticodon: on tRNA (Bộ ba đối mã trên tRNA)</text>
            </g>

            <!-- STOP CODON RELEASE FACTOR NOTE (§24) -->
            <g transform="translate(370, 276)">
              <text x="0" y="12" font-size="8.5" font-weight="800" fill="#991B1B" font-family="Inter, sans-serif">Stop codon: Recognized by Release Factors (NO tRNA binds)</text>
              <text x="0" y="24" font-size="8" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">Yếu tố giải phóng gắn vào → Chuỗi polypeptide tách ra</text>
            </g>
          </svg>
        </div>
      `;
    },

    // ------------------------------------------------------------------------
    // 4. VISUAL LAB 9 COMPONENT ICONS (Semi-3D Volumetric Icons)
    // ------------------------------------------------------------------------
    renderComponentIcon: function(componentId) {
      switch (componentId) {
        case 'dnaTemplate':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.2"/>
              <path d="M 6 15 L 34 15" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round"/>
              <path d="M 6 25 L 34 25" stroke="#16A34A" stroke-width="2.6" stroke-linecap="round"/>
              <line x1="12" y1="15" x2="12" y2="25" stroke="#F59E0B" stroke-width="2"/>
              <line x1="20" y1="15" x2="20" y2="25" stroke="#3B82F6" stroke-width="2"/>
              <line x1="28" y1="15" x2="28" y2="25" stroke="#10B981" stroke-width="2"/>
            </svg>
          `;
        case 'rnaPolymerase':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#DCFCE7" stroke="#86EFAC" stroke-width="1.2"/>
              <ellipse cx="20" cy="20" rx="14" ry="11" fill="#16A34A"/>
              <ellipse cx="16" cy="16" rx="6" ry="3" fill="#86EFAC" opacity="0.6"/>
              <circle cx="20" cy="20" r="5" fill="#FFFFFF"/>
            </svg>
          `;
        case 'mrna':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2"/>
              <path d="M 6 20 Q 20 12 34 20" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
              <circle cx="12" cy="17" r="2.5" fill="#3B82F6"/>
              <circle cx="20" cy="16" r="2.5" fill="#3B82F6"/>
              <circle cx="28" cy="17" r="2.5" fill="#3B82F6"/>
            </svg>
          `;
        case 'ribosome':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1.2"/>
              <ellipse cx="20" cy="16" rx="13" ry="7.5" fill="#64748B"/>
              <ellipse cx="20" cy="26" rx="10" ry="5.5" fill="#94A3B8"/>
            </svg>
          `;
        case 'trna':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#FEF3C7" stroke="#FCD34D" stroke-width="1.2"/>
              <path d="M 20 8 L 20 28 M 12 18 L 28 18" stroke="#D97706" stroke-width="2.4" stroke-linecap="round"/>
              <circle cx="20" cy="8" r="4" fill="#D97706"/>
            </svg>
          `;
        case 'codon':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#EFF6FF" stroke="#93C5FD" stroke-width="1.2"/>
              <rect x="6" y="14" width="28" height="13" rx="3" stroke="#2563EB" stroke-width="1.5" fill="#DBEAFE"/>
              <text x="20" y="24" font-size="8.5" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="monospace">AUG</text>
            </svg>
          `;
        case 'anticodon':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#FDF2F8" stroke="#F472B6" stroke-width="1.2"/>
              <rect x="6" y="14" width="28" height="13" rx="3" stroke="#DB2777" stroke-width="1.5" fill="#FCE7F3"/>
              <text x="20" y="24" font-size="8.5" font-weight="800" fill="#9D174D" text-anchor="middle" font-family="monospace">UAC</text>
            </svg>
          `;
        case 'aminoAcid':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#FEF9C3" stroke="#FDE047" stroke-width="1.2"/>
              <circle cx="20" cy="20" r="10" fill="#CA8A04" stroke="#A16207" stroke-width="1.5"/>
              <text x="20" y="23.5" font-size="8" font-weight="800" fill="#FFFFFF" text-anchor="middle">aa</text>
            </svg>
          `;
        case 'polypeptide':
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#FAF5FF" stroke="#C084FC" stroke-width="1.2"/>
              <circle cx="10" cy="20" r="5" fill="#7C3AED"/>
              <line x1="15" y1="20" x2="19" y2="20" stroke="#9333EA" stroke-width="2"/>
              <circle cx="24" cy="20" r="5" fill="#2563EB"/>
              <line x1="29" y1="20" x2="33" y2="20" stroke="#9333EA" stroke-width="2"/>
              <circle cx="36" cy="20" r="3.5" fill="#16A34A"/>
            </svg>
          `;
        default:
          return `
            <svg viewBox="0 0 40 40" width="36" height="36" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="8" fill="#F1F5F9"/>
              <circle cx="20" cy="20" r="6" fill="#94A3B8"/>
            </svg>
          `;
      }
    },

    // ------------------------------------------------------------------------
    // 5. BIOLEXICON 12 TERM SCHEMATICS (Enhanced Semi-3D)
    // ------------------------------------------------------------------------
    renderTermVisual: function(termId) {
      const aliasMap = {
        'mrna': 'messengerRna',
        'trna': 'transferRna',
        'peptide-bond': 'polypeptide',
        'promoter': 'transcription'
      };
      let key = aliasMap[termId] || termId || '';
      key = key.replace(/-([a-z])/g, function(_, c) { return c.toUpperCase(); });
      switch (key) {
        case 'geneExpression':
          return this.renderCentralDogmaMotif({ width: 300, height: 65 });
        case 'transcription':
        case 'rnaPolymerase':
        case 'templateStrand':
        case 'codingStrand':
          return `
            <svg viewBox="0 0 280 120" width="100%" height="auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect class="diagram-canvas-bg" width="280" height="120" rx="10" fill="#F8FAFC"/>
              <!-- Coding strand -->
              <path d="M 20 30 Q 140 10 260 30" stroke="${termId === 'codingStrand' ? '#2563EB' : '#64748B'}" stroke-width="${termId === 'codingStrand' ? '3.5' : '2'}"/>
              <text x="25" y="24" font-size="8.5" font-weight="700" fill="#475569">5′ Coding Strand 3′</text>
              <!-- RNA Polymerase -->
              <ellipse cx="140" cy="55" rx="55" ry="32" fill="#DCFCE7" stroke="#16A34A" stroke-width="2"/>
              <text x="140" y="58" font-size="9" font-weight="800" fill="#166534" text-anchor="middle">RNA POLYMERASE</text>
              <!-- Growing RNA -->
              <path d="M 110 65 L 180 65" stroke="#2563EB" stroke-width="3"/>
              <text x="96" y="68" font-size="8.5" font-weight="800" fill="#1E40AF">5′</text>
              <text x="186" y="68" font-size="8.5" font-weight="800" fill="#1E40AF">3′</text>
              <!-- Template strand -->
              <path d="M 20 85 Q 140 105 260 85" stroke="${termId === 'templateStrand' ? '#16A34A' : '#166534'}" stroke-width="${termId === 'templateStrand' ? '4' : '2'}"/>
              <text x="25" y="102" font-size="8.5" font-weight="800" fill="#166534">3′ Template Strand 5′</text>
            </svg>
          `;
        case 'messengerRna':
        case 'codon':
          return `
            <svg viewBox="0 0 280 110" width="100%" height="auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect class="diagram-canvas-bg" width="280" height="110" rx="10" fill="#F8FAFC"/>
              <text x="20" y="24" font-size="9.5" font-weight="800" fill="#1E40AF">Single-stranded mRNA Transcript (5′ → 3′)</text>
              <rect x="20" y="38" width="240" height="26" rx="5" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.8"/>
              <text x="10" y="55" font-size="10.5" font-weight="800" fill="#1D4ED8">5′</text>
              <text x="264" y="55" font-size="10.5" font-weight="800" fill="#1D4ED8">3′</text>
              <!-- Codon triplets -->
              <g transform="translate(30, 41)">
                <rect x="0" y="0" width="46" height="20" rx="3" fill="#DBEAFE" stroke="${termId === 'codon' ? '#2563EB' : 'none'}" stroke-width="1.5"/>
                <text x="23" y="14" font-size="10" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="monospace">AUG</text>
              </g>
              <g transform="translate(85, 41)">
                <rect x="0" y="0" width="46" height="20" rx="3" fill="#DBEAFE"/>
                <text x="23" y="14" font-size="10" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="monospace">UGG</text>
              </g>
              <g transform="translate(140, 41)">
                <rect x="0" y="0" width="46" height="20" rx="3" fill="#DBEAFE"/>
                <text x="23" y="14" font-size="10" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="monospace">GCA</text>
              </g>
              <g transform="translate(195, 41)">
                <rect x="0" y="0" width="46" height="20" rx="3" fill="#FEE2E2" stroke="#EF4444" stroke-width="1"/>
                <text x="23" y="14" font-size="10" font-weight="800" fill="#991B1B" text-anchor="middle" font-family="monospace">UAA</text>
              </g>
              <text x="53" y="82" font-size="8.5" font-weight="700" fill="#2563EB" text-anchor="middle">Codon 1 (Start)</text>
              <text x="108" y="82" font-size="8.5" font-weight="600" fill="#64748B" text-anchor="middle">Codon 2</text>
              <text x="163" y="82" font-size="8.5" font-weight="600" fill="#64748B" text-anchor="middle">Codon 3</text>
              <text x="218" y="82" font-size="8.5" font-weight="700" fill="#DC2626" text-anchor="middle">Stop Codon</text>
            </svg>
          `;
        case 'translation':
        case 'ribosome':
        case 'transferRna':
        case 'anticodon':
        case 'polypeptide':
          return `
            <svg viewBox="0 0 280 120" width="100%" height="auto" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect class="diagram-canvas-bg" width="280" height="120" rx="10" fill="#F8FAFC"/>
              <!-- Ribosome Large Subunit -->
              <ellipse cx="140" cy="45" rx="75" ry="30" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.8"/>
              <text x="140" y="32" font-size="8.5" font-weight="800" fill="#475569" text-anchor="middle">Ribosome Complex</text>
              <!-- Growing Polypeptide -->
              <circle cx="85" cy="22" r="5" fill="#CA8A04"/>
              <line x1="90" y1="22" x2="98" y2="22" stroke="#CA8A04" stroke-width="1.8"/>
              <circle cx="104" cy="22" r="5" fill="#16A34A"/>
              <text x="95" y="12" font-size="7.5" font-weight="700" fill="#15803D" text-anchor="middle">Polypeptide</text>
              <!-- tRNA with Anticodon -->
              <rect x="126" y="44" width="28" height="28" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
              <text x="140" y="58" font-size="7.5" font-weight="800" fill="#92400E" text-anchor="middle">tRNA</text>
              <text x="140" y="68" font-size="7" font-weight="800" fill="#B45309" text-anchor="middle" font-family="monospace">UAC</text>
              <!-- mRNA -->
              <rect x="30" y="76" width="220" height="16" rx="3" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.2"/>
              <text x="140" y="87" font-size="8" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="monospace">... AUG UGG GCA ...</text>
              <!-- Small subunit -->
              <ellipse cx="140" cy="100" rx="60" ry="15" fill="#E2E8F0" stroke="#94A3B8" stroke-width="1.8"/>
            </svg>
          `;
        default:
          return null;
      }
    }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneExpressionVisuals = BioBridgeGeneExpressionVisuals;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioBridgeGeneExpressionVisuals;
  }
})();
