/**
 * BIOBRIDGE — STEP 27E24
 * GENE & GENETIC INFORMATION FLOW CLUSTER: 3D EDUCATIONAL VISUAL ASSETS
 * Adheres to Step 27E15 Global Scientific Visual Standard:
 * - 3D/2.5D Volumetric Lighting, Gradients, Ambient Occlusion, Specular Highlights
 * - Pure Responsive SVG with Zero Clipping, Accessible Tooltips, Clear 5' and 3' Polarities
 * - Color System:
 *   - DNA: Deep Navy (#1E293B / #0F172A) & Cyan Template (#0284C7)
 *   - RNA / mRNA: Bright Cyan / Electric Blue (#0284C7 / #0EA5E9) with Uracil (U)
 *   - RNA Polymerase: Volumetric Royal Azure Blob (#2563EB / #1D4ED8)
 *   - Ribosome: 3D Violet / Lavender Double-Lobe (#6366F1 / #7C3AED)
 *   - tRNA: Amber / Warm Gold Cloverleaf-L-shape (#D97706 / #F59E0B)
 *   - Polypeptide / Protein: Emerald Green Polypeptide Beads (#059669 / #10B981)
 */
(function() {
  'use strict';

  var GeneClusterVisuals = {

    // ========================================================================
    // 1. TOPIC A: CENTRAL DOGMA MULTI-SCALE FLOW (DNA ➔ RNA ➔ Protein ➔ Trait)
    // ========================================================================
    renderCentralDogma3D: function(step, mode) {
      var currentStep = step || 1;
      var currentMode = mode || 'bridge';
      var isBridge = currentMode === 'bridge';

      return `
        <div class="bio-3d-visual-container central-dogma-3d" style="width:100%;max-width:880px;margin:0 auto;background:linear-gradient(180deg,#F8FAFC 0%,#EDF2F7 100%);border:1px solid #CBD5E1;border-radius:16px;padding:16px;box-shadow:0 10px 25px -5px rgba(15,23,42,0.06);">
          <svg viewBox="0 0 840 380" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Central Dogma Multi-Scale Flow">
            <defs>
              <!-- 3D Filter Lighting -->
              <filter id="cd3dDrop" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.14"/>
              </filter>
              <filter id="cd3dGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="blur"/>
                <feComposite in="SourceGraphic" in2="blur" operator="over"/>
              </filter>

              <!-- Linear & Radial Gradients -->
              <linearGradient id="dnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#1E3A8A"/>
                <stop offset="50%" stop-color="#2563EB"/>
                <stop offset="100%" stop-color="#0284C7"/>
              </linearGradient>

              <linearGradient id="rnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#0284C7"/>
                <stop offset="50%" stop-color="#06B6D4"/>
                <stop offset="100%" stop-color="#38BDF8"/>
              </linearGradient>

              <radialGradient id="ribosomeGrad" cx="40%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#C084FC"/>
                <stop offset="50%" stop-color="#7C3AED"/>
                <stop offset="100%" stop-color="#4C1D95"/>
              </radialGradient>

              <radialGradient id="proteinGrad" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#34D399"/>
                <stop offset="60%" stop-color="#059669"/>
                <stop offset="100%" stop-color="#064E3B"/>
              </radialGradient>

              <linearGradient id="traitGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FCD34D"/>
                <stop offset="60%" stop-color="#D97706"/>
                <stop offset="100%" stop-color="#92400E"/>
              </radialGradient>

              <!-- Process Arrow Gradient -->
              <linearGradient id="arrowGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stop-color="#3B82F6"/>
                <stop offset="100%" stop-color="#8B5CF6"/>
              </linearGradient>
            </defs>

            <!-- Background Compartments (Nucleus vs Cytoplasm) -->
            <rect x="20" y="20" width="370" height="340" rx="14" fill="#F1F5F9" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="6,4"/>
            <text x="35" y="45" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#475569" letter-spacing="1">NUCLEUS (Nhân tế bào)</text>

            <rect x="410" y="20" width="410" height="340" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="425" y="45" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#475569" letter-spacing="1">CYTOPLASM (Tế bào chất)</text>

            <!-- Nuclear Pore representation in middle boundary -->
            <path d="M 390 150 C 405 150, 405 210, 390 210" fill="none" stroke="#64748B" stroke-width="6" stroke-linecap="round"/>
            <path d="M 410 150 C 395 150, 395 210, 410 210" fill="none" stroke="#64748B" stroke-width="6" stroke-linecap="round"/>
            <text x="400" y="235" font-family="Inter,sans-serif" font-size="9" font-weight="700" fill="#64748B" text-anchor="middle">Nuclear Pore</text>
            <text x="400" y="247" font-family="Inter,sans-serif" font-size="8" font-weight="600" fill="#94A3B8" text-anchor="middle">Lỗ nhân</text>

            <!-- ================= STAGE 1: DNA (GENE) ================= -->
            <g transform="translate(45, 80)" filter="url(#cd3dDrop)">
              <rect x="0" y="0" width="130" height="180" rx="12" fill="#FFFFFF" stroke="${currentStep === 1 ? '#2563EB' : '#CBD5E1'}" stroke-width="${currentStep === 1 ? '2.5' : '1.5'}"/>
              
              <!-- 3D DNA Helix representation -->
              <path d="M 25 35 Q 65 55 105 35" stroke="url(#dnaGrad)" stroke-width="5" fill="none" stroke-linecap="round"/>
              <path d="M 25 65 Q 65 45 105 65" stroke="url(#dnaGrad)" stroke-width="5" fill="none" stroke-linecap="round"/>
              <!-- Base rungs -->
              <line x1="40" y1="42" x2="40" y2="58" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
              <line x1="65" y1="49" x2="65" y2="51" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
              <line x1="90" y1="42" x2="90" y2="58" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>

              <path d="M 25 95 Q 65 115 105 95" stroke="url(#dnaGrad)" stroke-width="5" fill="none" stroke-linecap="round"/>
              <path d="M 25 125 Q 65 105 105 125" stroke="url(#dnaGrad)" stroke-width="5" fill="none" stroke-linecap="round"/>
              <line x1="40" y1="102" x2="40" y2="118" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
              <line x1="65" y1="109" x2="65" y2="111" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>
              <line x1="90" y1="102" x2="90" y2="118" stroke="#0284C7" stroke-width="3" stroke-linecap="round"/>

              <text x="65" y="152" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#1E3A8A" text-anchor="middle">DNA / Gene</text>
              <text x="65" y="167" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#475569" text-anchor="middle">Storage of Code</text>
            </g>

            <!-- TRANSCRIPTION ARROW -->
            <g transform="translate(185, 150)">
              <rect x="0" y="-18" width="55" height="36" rx="6" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1"/>
              <text x="27" y="-4" font-family="Inter,sans-serif" font-size="8.5" font-weight="800" fill="#4F46E5" text-anchor="middle">TRANSCRIPTION</text>
              <text x="27" y="8" font-family="Inter,sans-serif" font-size="7.5" font-weight="600" fill="#6366F1" text-anchor="middle">Phiên mã</text>
              <path d="M 5 22 L 48 22" stroke="url(#arrowGrad)" stroke-width="3" stroke-linecap="round"/>
              <polygon points="46,18 54,22 46,26" fill="#8B5CF6"/>
            </g>

            <!-- ================= STAGE 2: RNA (mRNA TRANSCRIPT) ================= -->
            <g transform="translate(250, 95)" filter="url(#cd3dDrop)">
              <rect x="0" y="0" width="125" height="150" rx="12" fill="#FFFFFF" stroke="${currentStep === 2 ? '#0284C7' : '#CBD5E1'}" stroke-width="${currentStep === 2 ? '2.5' : '1.5'}"/>
              
              <!-- 3D Single strand RNA wave -->
              <path d="M 20 50 Q 40 25 65 50 T 105 50" stroke="url(#rnaGrad)" stroke-width="6" fill="none" stroke-linecap="round"/>
              <circle cx="30" cy="40" r="5" fill="#0284C7"/>
              <circle cx="55" cy="45" r="5" fill="#0EA5E9"/>
              <circle cx="80" cy="55" r="5" fill="#38BDF8"/>
              <circle cx="95" cy="48" r="5" fill="#0284C7"/>

              <rect x="20" y="72" width="85" height="20" rx="4" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1"/>
              <text x="62" y="85" font-family="Inter,sans-serif" font-size="8" font-weight="800" fill="#0284C7" text-anchor="middle">5′— AUG • CAG —3′</text>

              <text x="62" y="118" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#0369A1" text-anchor="middle">mRNA</text>
              <text x="62" y="133" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#0284C7" text-anchor="middle">Information Carrier</text>
            </g>

            <!-- Export to Cytoplasm Path -->
            <path d="M 375 170 Q 400 170 430 170" stroke="#0284C7" stroke-width="3" stroke-dasharray="4,4" fill="none"/>
            <polygon points="428,166 436,170 428,174" fill="#0284C7"/>

            <!-- TRANSLATION ARROW -->
            <g transform="translate(435, 150)">
              <rect x="0" y="-18" width="55" height="36" rx="6" fill="#FDF4FF" stroke="#F5D0FE" stroke-width="1"/>
              <text x="27" y="-4" font-family="Inter,sans-serif" font-size="8.5" font-weight="800" fill="#A21CAF" text-anchor="middle">TRANSLATION</text>
              <text x="27" y="8" font-family="Inter,sans-serif" font-size="7.5" font-weight="600" fill="#C026D3" text-anchor="middle">Dịch mã</text>
              <path d="M 5 22 L 48 22" stroke="#A21CAF" stroke-width="3" stroke-linecap="round"/>
              <polygon points="46,18 54,22 46,26" fill="#A21CAF"/>
            </g>

            <!-- ================= STAGE 3: PROTEIN (POLYPEPTIDE) ================= -->
            <g transform="translate(500, 80)" filter="url(#cd3dDrop)">
              <rect x="0" y="0" width="130" height="180" rx="12" fill="#FFFFFF" stroke="${currentStep === 3 ? '#059669' : '#CBD5E1'}" stroke-width="${currentStep === 3 ? '2.5' : '1.5'}"/>
              
              <!-- 3D Ribosome icon -->
              <ellipse cx="65" cy="50" rx="35" ry="22" fill="url(#ribosomeGrad)"/>
              <ellipse cx="65" cy="70" rx="26" ry="14" fill="#A855F7" opacity="0.9"/>
              <!-- Growing polypeptide chain beads -->
              <circle cx="65" cy="22" r="6" fill="#10B981" stroke="#059669" stroke-width="1.5"/>
              <circle cx="75" cy="14" r="6" fill="#34D399" stroke="#059669" stroke-width="1.5"/>
              <circle cx="87" cy="18" r="6" fill="#10B981" stroke="#059669" stroke-width="1.5"/>
              <circle cx="98" cy="12" r="7" fill="#059669" stroke="#047857" stroke-width="1.5"/>

              <text x="65" y="125" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">Polypeptide</text>
              <text x="65" y="140" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#059669" text-anchor="middle">/ Protein</text>
              <text x="65" y="162" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#065F46" text-anchor="middle">Functional Machine</text>
            </g>

            <!-- PROTEIN TO TRAIT ARROW -->
            <g transform="translate(635, 150)">
              <rect x="0" y="-18" width="45" height="36" rx="6" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1"/>
              <text x="22" y="-4" font-family="Inter,sans-serif" font-size="8" font-weight="800" fill="#B45309" text-anchor="middle">FUNCTION</text>
              <text x="22" y="8" font-family="Inter,sans-serif" font-size="7.5" font-weight="600" fill="#D97706" text-anchor="middle">Chức năng</text>
              <path d="M 5 22 L 38 22" stroke="#D97706" stroke-width="3" stroke-linecap="round"/>
              <polygon points="36,18 44,22 36,26" fill="#D97706"/>
            </g>

            <!-- ================= STAGE 4: PHENOTYPIC TRAIT ================= -->
            <g transform="translate(685, 95)" filter="url(#cd3dDrop)">
              <rect x="0" y="0" width="120" height="150" rx="12" fill="#FFFFFF" stroke="${currentStep === 4 ? '#D97706' : '#CBD5E1'}" stroke-width="${currentStep === 4 ? '2.5' : '1.5'}"/>
              
              <!-- 3D Cellular Trait icon (e.g. Enzyme active site / Erythrocyte) -->
              <ellipse cx="60" cy="55" rx="30" ry="24" fill="url(#traitGrad)"/>
              <ellipse cx="60" cy="55" rx="16" ry="12" fill="#FFFBEB" opacity="0.6"/>

              <text x="60" y="105" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#92400E" text-anchor="middle">Trait (Tính trạng)</text>
              <text x="60" y="122" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#B45309" text-anchor="middle">Phenotype</text>
              <text x="60" y="137" font-family="Inter,sans-serif" font-size="8" font-weight="600" fill="#78350F" text-anchor="middle">Kiểu hình sinh vật</text>
            </g>

            <!-- Bottom Scientific Synthesis Banner -->
            <g transform="translate(45, 290)">
              <rect x="0" y="0" width="750" height="55" rx="10" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1.5"/>
              <circle cx="28" cy="27" r="14" fill="#3B82F6"/>
              <text x="28" y="32" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#FFFFFF" text-anchor="middle">💡</text>
              <text x="54" y="24" font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#0F172A">DÒNG THÔNG TIN DI TRUYỀN (Central Dogma): DNA ➔ RNA ➔ Protein ➔ Tính trạng</text>
              <text x="54" y="42" font-family="Inter,sans-serif" font-size="10" font-weight="500" fill="#475569">Gene mang mã di truyền trong nhân; phiên mã tạo mRNA đưa ra tế bào chất; dịch mã tổng hợp chuỗi polypeptide; protein tạo nên tính trạng.</text>
            </g>
          </svg>
        </div>
      `;
    },

    // ========================================================================
    // 2. TOPIC B: TRANSCRIPTION BUBBLE (RNA Polymerase, 3′→5′ Template, Uracil)
    // ========================================================================
    renderTranscription3D: function(step, mode) {
      var currentStep = step || 1;
      var currentMode = mode || 'bridge';

      return `
        <div class="bio-3d-visual-container transcription-3d" style="width:100%;max-width:880px;margin:0 auto;background:linear-gradient(180deg,#F0F9FF 0%,#E0F2FE 100%);border:1px solid #BAE6FD;border-radius:16px;padding:16px;box-shadow:0 10px 25px -5px rgba(2,132,199,0.08);">
          <svg viewBox="0 0 840 400" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Transcription Bubble Model">
            <defs>
              <filter id="trDrop" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="5" stdDeviation="4" flood-color="#0284C7" flood-opacity="0.16"/>
              </filter>
              <!-- 3D RNA Pol Volumetric Gradient -->
              <radialGradient id="rnaPol3d" cx="35%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#38BDF8"/>
                <stop offset="30%" stop-color="#0284C7"/>
                <stop offset="70%" stop-color="#0369A1"/>
                <stop offset="100%" stop-color="#075985"/>
              </radialGradient>
              <!-- Glowing nucleotide capsule -->
              <linearGradient id="ntpGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FDE047"/>
                <stop offset="100%" stop-color="#EAB308"/>
              </linearGradient>
            </defs>

            <!-- Header Badge -->
            <rect x="25" y="20" width="310" height="32" rx="6" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1.2"/>
            <text x="35" y="41" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#0369A1">BÓNG PHIÊN MÃ (Transcription Bubble)</text>
            <text x="215" y="41" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#0284C7">~12-14 bp unwound</text>

            <!-- Polarity Labels -->
            <!-- Coding Strand (Non-template): 5' -> 3' -->
            <text x="30" y="90" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#64748B">5′</text>
            <text x="810" y="90" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#64748B">3′</text>
            <text x="50" y="75" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#64748B">Coding Strand (Mạch mã hóa 5′➔3′)</text>

            <!-- Template Strand: 3' -> 5' -->
            <text x="30" y="325" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#0369A1">3′</text>
            <text x="810" y="325" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#0369A1">5′</text>
            <text x="50" y="345" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#0369A1">Template Strand (Mạch khuôn 3′➔5′ — RNA Polymerase đọc mạch này!)</text>

            <!-- TOP DNA STRAND: Coding Strand 5' -> 3' -->
            <!-- Upstream dsDNA -->
            <path d="M 50 95 L 260 95" stroke="#94A3B8" stroke-width="4.5" stroke-linecap="round"/>
            <!-- Bulged loop over bubble -->
            <path d="M 260 95 Q 420 50 580 95" stroke="#94A3B8" stroke-width="4.5" fill="none"/>
            <!-- Downstream dsDNA -->
            <path d="M 580 95 L 800 95" stroke="#94A3B8" stroke-width="4.5" stroke-linecap="round"/>

            <!-- BOTTOM DNA STRAND: Template Strand 3' -> 5' -->
            <!-- Upstream dsDNA -->
            <path d="M 50 120 L 260 120" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>
            <!-- Bulged loop below bubble -->
            <path d="M 260 120 Q 420 270 580 120" stroke="#0284C7" stroke-width="5" fill="none"/>
            <!-- Downstream dsDNA -->
            <path d="M 580 120 L 800 120" stroke="#0284C7" stroke-width="5" stroke-linecap="round"/>

            <!-- Upstream Base pairing rungs (Intact DNA) -->
            <g stroke="#CBD5E1" stroke-width="2.5">
              <line x1="80" y1="97" x2="80" y2="118"/>
              <line x1="110" y1="97" x2="110" y2="118"/>
              <line x1="140" y1="97" x2="140" y2="118"/>
              <line x1="170" y1="97" x2="170" y2="118"/>
              <line x1="200" y1="97" x2="200" y2="118"/>
              <line x1="230" y1="97" x2="230" y2="118"/>
            </g>

            <!-- Downstream Base pairing rungs (Rewinding DNA) -->
            <g stroke="#CBD5E1" stroke-width="2.5">
              <line x1="610" y1="97" x2="610" y2="118"/>
              <line x1="640" y1="97" x2="640" y2="118"/>
              <line x1="670" y1="97" x2="670" y2="118"/>
              <line x1="700" y1="97" x2="700" y2="118"/>
              <line x1="730" y1="97" x2="730" y2="118"/>
              <line x1="760" y1="97" x2="760" y2="118"/>
            </g>

            <!-- RNA POLYMERASE HOLOENZYME (3D Volumetric Blob) -->
            <g filter="url(#trDrop)">
              <ellipse cx="440" cy="180" rx="160" ry="105" fill="url(#rnaPol3d)" opacity="0.94"/>
              <!-- Enzyme surface gloss / specular highlight -->
              <ellipse cx="410" cy="130" rx="90" ry="40" fill="#FFFFFF" opacity="0.22"/>
              <!-- Active Site Pocket -->
              <ellipse cx="470" cy="200" rx="45" ry="30" fill="#075985" opacity="0.6"/>
            </g>

            <text x="440" y="130" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#FFFFFF" text-anchor="middle" letter-spacing="0.5">RNA POLYMERASE</text>
            <text x="440" y="148" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#BAE6FD" text-anchor="middle">Enzyme trượt theo chiều 3′➔5′ trên mạch khuôn</text>

            <!-- Direction of movement arrow -->
            <g transform="translate(540, 60)">
              <rect x="0" y="0" width="130" height="24" rx="4" fill="#0284C7"/>
              <text x="58" y="16" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#FFFFFF" text-anchor="middle">Movement: 3′ ➔ 5′ ➔</text>
            </g>

            <!-- DNA Template Exposed Bases in bubble: 3' -> 5' (e.g. 3'- T A C G G A - 5') -->
            <g font-family="Inter,sans-serif" font-size="12" font-weight="900">
              <circle cx="330" cy="225" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
              <text x="330" y="230" fill="#0369A1" text-anchor="middle">T</text>

              <circle cx="370" cy="240" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
              <text x="370" y="245" fill="#0369A1" text-anchor="middle">A</text>

              <circle cx="410" cy="245" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
              <text x="410" y="250" fill="#0369A1" text-anchor="middle">C</text>

              <circle cx="450" cy="245" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
              <text x="450" y="250" fill="#0369A1" text-anchor="middle">G</text>

              <circle cx="490" cy="240" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
              <text x="490" y="245" fill="#0369A1" text-anchor="middle">G</text>

              <circle cx="530" cy="225" r="11" fill="#E0F2FE" stroke="#0284C7" stroke-width="1.5"/>
              <text x="530" y="230" fill="#0369A1" text-anchor="middle">A</text>
            </g>

            <!-- GROWING mRNA TRANSCRIPT (5' -> 3') Red / Bright Cyan with Uracil -->
            <path d="M 230 250 Q 280 230 330 195 L 530 195" stroke="#EA580C" stroke-width="5" fill="none" stroke-linecap="round"/>
            <text x="210" y="255" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#EA580C">5′</text>
            <text x="545" y="200" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#EA580C">3′-OH</text>

            <!-- Complementary RNA Ribonucleotides paired with Template -->
            <g font-family="Inter,sans-serif" font-size="12" font-weight="900">
              <!-- A pairs with T -->
              <circle cx="330" cy="195" r="11" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
              <text x="330" y="200" fill="#B45309" text-anchor="middle">A</text>
              <line x1="330" y1="206" x2="330" y2="214" stroke="#EA580C" stroke-width="2" stroke-dasharray="2,2"/>

              <!-- U pairs with A (HIGHLIGHT URACIL!) -->
              <circle cx="370" cy="195" r="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="2"/>
              <text x="370" y="200" fill="#991B1B" text-anchor="middle">U</text>
              <line x1="370" y1="207" x2="370" y2="229" stroke="#EA580C" stroke-width="2" stroke-dasharray="2,2"/>

              <!-- G pairs with C -->
              <circle cx="410" cy="195" r="11" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.5"/>
              <text x="410" y="200" fill="#15803D" text-anchor="middle">G</text>
              <line x1="410" y1="206" x2="410" y2="234" stroke="#EA580C" stroke-width="2" stroke-dasharray="2,2"/>

              <!-- C pairs with G -->
              <circle cx="450" cy="195" r="11" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>
              <text x="450" y="200" fill="#1D4ED8" text-anchor="middle">C</text>
              <line x1="450" y1="206" x2="450" y2="234" stroke="#EA580C" stroke-width="2" stroke-dasharray="2,2"/>

              <!-- C pairs with G -->
              <circle cx="490" cy="195" r="11" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>
              <text x="490" y="200" fill="#1D4ED8" text-anchor="middle">C</text>
              <line x1="490" y1="206" x2="490" y2="229" stroke="#EA580C" stroke-width="2" stroke-dasharray="2,2"/>

              <!-- Incoming UTP ready to add to 3'-OH -->
              <circle cx="530" cy="195" r="12" fill="#FEE2E2" stroke="#DC2626" stroke-width="2" stroke-dasharray="2,2"/>
              <text x="530" y="200" fill="#991B1B" text-anchor="middle">U</text>
            </g>

            <!-- Callout: Uracil Rule -->
            <g transform="translate(320, 275)">
              <rect x="0" y="0" width="220" height="34" rx="6" fill="#FEF2F2" stroke="#F87171" stroke-width="1.5"/>
              <text x="110" y="16" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#991B1B" text-anchor="middle">ĐẶC TRƯNG PHIÊN MÃ:</text>
              <text x="110" y="28" font-family="Inter,sans-serif" font-size="9" font-weight="700" fill="#B91C1C" text-anchor="middle">A (khuôn) liên kết với U (RNA) thay vì T</text>
            </g>

            <!-- Bottom Scientific Rule Note -->
            <rect x="25" y="360" width="790" height="28" rx="6" fill="#FFFFFF" stroke="#BAE6FD" stroke-width="1"/>
            <text x="35" y="378" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#0369A1">QUY TẮC BẮT BUỘC:</text>
            <text x="165" y="378" font-family="Inter,sans-serif" font-size="10" font-weight="500" fill="#334155">RNA Polymerase đọc mạch khuôn theo chiều 3′➔5′ và chỉ tổng hợp chuỗi mRNA mới theo chiều 5′➔3′.</text>
          </svg>
        </div>
      `;
    },

    // ========================================================================
    // 3. TOPIC C: TRANSLATION MACHINE (Ribosome A-P-E Sites, tRNA, Codon-Anticodon)
    // ========================================================================
    renderTranslation3D: function(step, mode) {
      var currentStep = step || 1;
      var currentMode = mode || 'bridge';

      return `
        <div class="bio-3d-visual-container translation-3d" style="width:100%;max-width:880px;margin:0 auto;background:linear-gradient(180deg,#FAF5FF 0%,#F3E8FF 100%);border:1px solid #E9D5FF;border-radius:16px;padding:16px;box-shadow:0 10px 25px -5px rgba(124,58,237,0.08);">
          <svg viewBox="0 0 840 420" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Ribosome Translation Machine">
            <defs>
              <filter id="tlDrop" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="6" stdDeviation="5" flood-color="#581C87" flood-opacity="0.18"/>
              </filter>
              <!-- Ribosome Large Subunit Grad -->
              <radialGradient id="largeSubunitGrad" cx="40%" cy="30%" r="70%">
                <stop offset="0%" stop-color="#C084FC"/>
                <stop offset="45%" stop-color="#9333EA"/>
                <stop offset="85%" stop-color="#6B21A8"/>
                <stop offset="100%" stop-color="#581C87"/>
              </radialGradient>
              <!-- Ribosome Small Subunit Grad -->
              <radialGradient id="smallSubunitGrad" cx="40%" cy="40%" r="65%">
                <stop offset="0%" stop-color="#DDD6FE"/>
                <stop offset="55%" stop-color="#A78BFA"/>
                <stop offset="100%" stop-color="#7C3AED"/>
              </radialGradient>
              <!-- tRNA Golden Amber Grad -->
              <linearGradient id="trnaGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#FDE047"/>
                <stop offset="40%" stop-color="#F59E0B"/>
                <stop offset="100%" stop-color="#B45309"/>
              </linearGradient>
            </defs>

            <!-- Header Badge -->
            <rect x="25" y="15" width="340" height="32" rx="6" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="1.2"/>
            <text x="35" y="36" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#6B21A8">CỖ MÁY DỊCH MÃ (Ribosome Translation Machine)</text>
            <text x="280" y="36" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#9333EA">Sites: E • P • A</text>

            <!-- ================= RIBOSOME LARGE SUBUNIT (TOP) ================= -->
            <g filter="url(#tlDrop)">
              <path d="M 200 160 C 200 60, 600 60, 600 160 C 590 190, 210 190, 200 160 Z" fill="url(#largeSubunitGrad)"/>
              <!-- Tunnel exit indentation -->
              <ellipse cx="400" cy="85" rx="25" ry="16" fill="#3B0764"/>
              <!-- Top lighting gloss -->
              <path d="M 250 110 Q 400 70 550 110" stroke="#FFFFFF" stroke-width="3" fill="none" opacity="0.3" stroke-linecap="round"/>
            </g>
            <text x="540" y="95" font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#F3E8FF">Large Subunit (50S / 60S)</text>
            <text x="540" y="110" font-family="Inter,sans-serif" font-size="9" font-weight="600" fill="#DDD6FE">Tiểu phần lớn (Chứa E, P, A)</text>

            <!-- Polypeptide Chain Emerging from Exit Tunnel -->
            <g>
              <line x1="400" y1="85" x2="400" y2="40" stroke="#059669" stroke-width="4" stroke-linecap="round"/>
              <circle cx="400" cy="55" r="7" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
              <circle cx="390" cy="40" r="7" fill="#34D399" stroke="#047857" stroke-width="1.5"/>
              <circle cx="405" cy="28" r="8" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
              <circle cx="420" cy="35" r="7" fill="#059669" stroke="#047857" stroke-width="1.5"/>
              <text x="435" y="32" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#047857">Growing Polypeptide</text>
              <text x="435" y="44" font-family="Inter,sans-serif" font-size="8.5" font-weight="600" fill="#059669">Chuỗi polypeptide đang dài ra</text>
            </g>

            <!-- THREE RIBOSOME SITES: E (Exit), P (Peptidyl), A (Aminoacyl) -->
            <g font-family="Inter,sans-serif" text-anchor="middle">
              <!-- E Site -->
              <rect x="250" y="145" width="80" height="90" rx="8" fill="#581C87" opacity="0.4" stroke="#A855F7" stroke-dasharray="3,3"/>
              <text x="290" y="165" font-size="14" font-weight="900" fill="#F3E8FF">E</text>
              <text x="290" y="180" font-size="8" font-weight="700" fill="#DDD6FE">Exit</text>

              <!-- P Site -->
              <rect x="360" y="145" width="80" height="90" rx="8" fill="#581C87" opacity="0.6" stroke="#C084FC" stroke-width="2"/>
              <text x="400" y="165" font-size="14" font-weight="900" fill="#F3E8FF">P</text>
              <text x="400" y="180" font-size="8" font-weight="700" fill="#F5D0FE">Peptidyl</text>

              <!-- A Site -->
              <rect x="470" y="145" width="80" height="90" rx="8" fill="#581C87" opacity="0.4" stroke="#A855F7" stroke-dasharray="3,3"/>
              <text x="510" y="165" font-size="14" font-weight="900" fill="#F3E8FF">A</text>
              <text x="510" y="180" font-size="8" font-weight="700" fill="#DDD6FE">Aminoacyl</text>
            </g>

            <!-- ================= mRNA STRAND (5' -> 3') ================= -->
            <rect x="40" y="270" width="760" height="28" rx="6" fill="#0284C7" stroke="#0369A1" stroke-width="1.5"/>
            <text x="55" y="289" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">5′</text>
            <text x="785" y="289" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF">3′</text>

            <!-- mRNA Codons (5' to 3') -->
            <g font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#FFFFFF">
              <!-- Codon 1: AUG (at P site) -->
              <rect x="375" y="274" width="50" height="20" rx="3" fill="#0369A1" stroke="#BAE6FD" stroke-width="1"/>
              <text x="400" y="289" text-anchor="middle">AUG</text>
              <text x="400" y="315" font-size="9" font-weight="700" fill="#0369A1" text-anchor="middle">Start Codon</text>

              <!-- Codon 2: GAG (at A site) -->
              <rect x="485" y="274" width="50" height="20" rx="3" fill="#0369A1" stroke="#BAE6FD" stroke-width="1"/>
              <text x="510" y="289" text-anchor="middle">GAG</text>
              <text x="510" y="315" font-size="9" font-weight="700" fill="#0369A1" text-anchor="middle">Codon 2</text>

              <!-- Stop Codon preview: UAA -->
              <rect x="650" y="274" width="50" height="20" rx="3" fill="#DC2626" stroke="#FECACA" stroke-width="1"/>
              <text x="675" y="289" text-anchor="middle">UAA</text>
              <text x="675" y="315" font-size="9" font-weight="800" fill="#DC2626" text-anchor="middle">Stop (Kết thúc)</text>
            </g>

            <!-- ================= tRNA 1 at P Site (Carrying Met) ================= -->
            <g transform="translate(375, 130)" filter="url(#tlDrop)">
              <!-- Cloverleaf 3D Body -->
              <path d="M 25 15 C 10 30, 10 70, 20 100 L 30 100 C 40 70, 40 30, 25 15 Z" fill="url(#trnaGrad)" stroke="#B45309" stroke-width="1.5"/>
              <circle cx="25" cy="55" r="10" fill="#F59E0B"/>
              <!-- Amino Acid Sphere (Met) at CCA 3' end -->
              <circle cx="25" cy="8" r="12" fill="#10B981" stroke="#047857" stroke-width="2"/>
              <text x="25" y="12" font-family="Inter,sans-serif" font-size="9" font-weight="900" fill="#FFFFFF" text-anchor="middle">Met</text>
              <!-- Anticodon Loop: 3'-UAC-5' -->
              <rect x="8" y="102" width="34" height="18" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
              <text x="25" y="115" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#B45309" text-anchor="middle">UAC</text>
              <line x1="25" y1="120" x2="25" y2="140" stroke="#D97706" stroke-width="2" stroke-dasharray="2,2"/>
            </g>

            <!-- ================= tRNA 2 at A Site (Carrying Glu) ================= -->
            <g transform="translate(485, 130)" filter="url(#tlDrop)">
              <path d="M 25 15 C 10 30, 10 70, 20 100 L 30 100 C 40 70, 40 30, 25 15 Z" fill="url(#trnaGrad)" stroke="#B45309" stroke-width="1.5"/>
              <circle cx="25" cy="55" r="10" fill="#F59E0B"/>
              <!-- Amino Acid Sphere (Glu) -->
              <circle cx="25" cy="8" r="12" fill="#3B82F6" stroke="#1D4ED8" stroke-width="2"/>
              <text x="25" y="12" font-family="Inter,sans-serif" font-size="9" font-weight="900" fill="#FFFFFF" text-anchor="middle">Glu</text>
              <!-- Anticodon Loop: 3'-CUC-5' matching 5'-GAG-3' -->
              <rect x="8" y="102" width="34" height="18" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
              <text x="25" y="115" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#B45309" text-anchor="middle">CUC</text>
              <line x1="25" y1="120" x2="25" y2="140" stroke="#D97706" stroke-width="2" stroke-dasharray="2,2"/>
            </g>

            <!-- PEPTIDE BOND CATALYSIS ARROW -->
            <path d="M 412 138 C 440 120, 480 120, 500 138" stroke="#DC2626" stroke-width="2.5" fill="none" stroke-dasharray="3,3"/>
            <polygon points="496,134 504,139 498,143" fill="#DC2626"/>
            <text x="455" y="115" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#DC2626" text-anchor="middle">Peptide Bond (Liên kết peptide)</text>

            <!-- ================= RIBOSOME SMALL SUBUNIT (BOTTOM) ================= -->
            <g filter="url(#tlDrop)">
              <ellipse cx="400" cy="330" rx="190" ry="38" fill="url(#smallSubunitGrad)"/>
              <path d="M 230 325 Q 400 305 570 325" stroke="#FFFFFF" stroke-width="2.5" fill="none" opacity="0.3" stroke-linecap="round"/>
            </g>
            <text x="400" y="348" font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#4C1D95" text-anchor="middle">Small Subunit (30S / 40S) — Khóa chặt mRNA</text>

            <!-- Bottom Scientific Rule Note -->
            <rect x="25" y="380" width="790" height="28" rx="6" fill="#FFFFFF" stroke="#E9D5FF" stroke-width="1"/>
            <text x="35" y="398" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#7C3AED">QUY TẮC DỊCH MÃ:</text>
            <text x="145" y="398" font-family="Inter,sans-serif" font-size="10" font-weight="500" fill="#334155">Ribosome dịch chuyển 5′➔3′ theo từng codon; tRNA mang đúng amino acid dựa vào khớp anticodon bổ sung; dừng lại khi gặp Stop codon.</text>
          </svg>
        </div>
      `;
    },

    // ========================================================================
    // 4. TOPIC D: FROM GENE TO PROTEIN & TRAIT (Comparative Normal vs Mutant)
    // ========================================================================
    renderGeneToTrait3D: function(step, mode) {
      var currentStep = step || 1;
      var currentMode = mode || 'bridge';

      return `
        <div class="bio-3d-visual-container gene-to-trait-3d" style="width:100%;max-width:880px;margin:0 auto;background:linear-gradient(180deg,#F8FAFC 0%,#F1F5F9 100%);border:1px solid #CBD5E1;border-radius:16px;padding:16px;box-shadow:0 10px 25px -5px rgba(15,23,42,0.06);">
          <svg viewBox="0 0 840 430" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="3D Gene to Trait Comparative Model">
            <defs>
              <filter id="gtDrop" x="-10%" y="-10%" width="125%" height="130%">
                <feDropShadow dx="0" dy="4" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.12"/>
              </filter>
            </defs>

            <!-- Title & Comparison Header -->
            <rect x="25" y="15" width="420" height="32" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.2"/>
            <text x="35" y="36" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#0F172A">MỐI LIÊN HỆ: GENE ➔ PROTEIN ➔ TÍNH TRẠNG</text>
            <text x="320" y="36" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#0284C7">Ví dụ: Chuỗi β-hemoglobin</text>

            <!-- Column Headers -->
            <g font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#64748B" text-anchor="middle">
              <text x="120" y="70">1. DNA TRIPLET</text>
              <text x="280" y="70">2. mRNA CODON</text>
              <text x="440" y="70">3. AMINO ACID</text>
              <text x="600" y="70">4. PROTEIN STRUCTURE</text>
              <text x="750" y="70">5. PHENOTYPE (TRAIT)</text>
            </g>

            <!-- ================= ROW 1: NORMAL ALLELE (HbA) ================= -->
            <g transform="translate(25, 85)" filter="url(#gtDrop)">
              <rect x="0" y="0" width="790" height="140" rx="12" fill="#FFFFFF" stroke="#10B981" stroke-width="1.5"/>
              <rect x="0" y="0" width="14" height="140" rx="6" fill="#10B981"/>
              
              <!-- Tag -->
              <rect x="25" y="12" width="150" height="22" rx="4" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1"/>
              <text x="100" y="27" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#065F46" text-anchor="middle">ALEN BÌNH THƯỜNG (HbA)</text>

              <!-- Step 1: DNA -->
              <g transform="translate(60, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="70" height="40" rx="6" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1"/>
                <text x="35" y="24" font-size="13" font-weight="900" fill="#166534">CTC</text>
                <text x="35" y="55" font-size="9" font-weight="700" fill="#15803D">DNA khuôn</text>
              </g>

              <!-- Arrow 1 -->
              <path d="M 175 65 L 215 65" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="213,62 219,65 213,68" fill="#10B981"/>

              <!-- Step 2: mRNA -->
              <g transform="translate(225, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="70" height="40" rx="6" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1"/>
                <text x="35" y="24" font-size="13" font-weight="900" fill="#166534">GAG</text>
                <text x="35" y="55" font-size="9" font-weight="700" fill="#15803D">mRNA codon</text>
              </g>

              <!-- Arrow 2 -->
              <path d="M 335 65 L 375 65" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="373,62 379,65 373,68" fill="#10B981"/>

              <!-- Step 3: Amino Acid -->
              <g transform="translate(385, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <circle cx="35" cy="20" r="18" fill="#10B981"/>
                <text x="35" y="24" font-size="11" font-weight="900" fill="#FFFFFF">Glu</text>
                <text x="35" y="55" font-size="9" font-weight="700" fill="#15803D">Acid Glutamic</text>
              </g>

              <!-- Arrow 3 -->
              <path d="M 495 65 L 535 65" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="533,62 539,65 533,68" fill="#10B981"/>

              <!-- Step 4: Normal Protein (Hemoglobin tetramer) -->
              <g transform="translate(545, 35)" font-family="Inter,sans-serif" text-anchor="middle">
                <circle cx="22" cy="20" r="14" fill="#34D399"/>
                <circle cx="45" cy="20" r="14" fill="#10B981"/>
                <circle cx="22" cy="40" r="14" fill="#059669"/>
                <circle cx="45" cy="40" r="14" fill="#047857"/>
                <text x="35" y="70" font-size="9" font-weight="700" fill="#15803D">Hemoglobin đơn phân tan tốt</text>
              </g>

              <!-- Arrow 4 -->
              <path d="M 660 65 L 690 65" stroke="#10B981" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="688,62 694,65 688,68" fill="#10B981"/>

              <!-- Step 5: Normal Red Blood Cell Trait -->
              <g transform="translate(700, 30)" font-family="Inter,sans-serif" text-anchor="middle">
                <ellipse cx="40" cy="30" rx="30" ry="22" fill="#EF4444"/>
                <ellipse cx="40" cy="30" rx="14" ry="10" fill="#DC2626" opacity="0.5"/>
                <text x="40" y="70" font-size="9" font-weight="800" fill="#991B1B">Hồng cầu đĩa lõm 2 mặt</text>
                <text x="40" y="82" font-size="8" font-weight="600" fill="#64748B">Vận chuyển O₂ bình thường</text>
              </g>
            </g>

            <!-- ================= ROW 2: VARIANT / MUTANT ALLELE (HbS) ================= -->
            <g transform="translate(25, 245)" filter="url(#gtDrop)">
              <rect x="0" y="0" width="790" height="140" rx="12" fill="#FFFFFF" stroke="#EF4444" stroke-width="1.5"/>
              <rect x="0" y="0" width="14" height="140" rx="6" fill="#EF4444"/>

              <!-- Tag -->
              <rect x="25" y="12" width="165" height="22" rx="4" fill="#FEF2F2" stroke="#FECACA" stroke-width="1"/>
              <text x="107" y="27" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#991B1B" text-anchor="middle">ALEN ĐỘT BIẾN / BIẾN DỊ (HbS)</text>

              <!-- Step 1: DNA Changed -->
              <g transform="translate(60, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="70" height="40" rx="6" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
                <text x="35" y="24" font-size="13" font-weight="900" fill="#991B1B">CAC</text>
                <text x="35" y="55" font-size="9" font-weight="700" fill="#B91C1C">T thay bằng A</text>
              </g>

              <!-- Arrow 1 -->
              <path d="M 175 65 L 215 65" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="213,62 219,65 213,68" fill="#EF4444"/>

              <!-- Step 2: mRNA Changed -->
              <g transform="translate(225, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <rect x="0" y="0" width="70" height="40" rx="6" fill="#FEF2F2" stroke="#FCA5A5" stroke-width="1.5"/>
                <text x="35" y="24" font-size="13" font-weight="900" fill="#991B1B">GUG</text>
                <text x="35" y="55" font-size="9" font-weight="700" fill="#B91C1C">A thay bằng U</text>
              </g>

              <!-- Arrow 2 -->
              <path d="M 335 65 L 375 65" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="373,62 379,65 373,68" fill="#EF4444"/>

              <!-- Step 3: Amino Acid Changed -->
              <g transform="translate(385, 45)" font-family="Inter,sans-serif" text-anchor="middle">
                <circle cx="35" cy="20" r="18" fill="#EF4444"/>
                <text x="35" y="24" font-size="11" font-weight="900" fill="#FFFFFF">Val</text>
                <text x="35" y="55" font-size="9" font-weight="700" fill="#991B1B">Valine (Kỵ nước)</text>
              </g>

              <!-- Arrow 3 -->
              <path d="M 495 65 L 535 65" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="533,62 539,65 533,68" fill="#EF4444"/>

              <!-- Step 4: Mutant Aggregated Protein Fibers -->
              <g transform="translate(545, 40)" font-family="Inter,sans-serif" text-anchor="middle">
                <path d="M 5 20 Q 35 5 65 20" stroke="#DC2626" stroke-width="7" fill="none" stroke-linecap="round"/>
                <path d="M 5 35 Q 35 20 65 35" stroke="#B91C1C" stroke-width="7" fill="none" stroke-linecap="round"/>
                <text x="35" y="65" font-size="9" font-weight="700" fill="#991B1B">Kết tủa thành chuỗi sợi cứng</text>
              </g>

              <!-- Arrow 4 -->
              <path d="M 660 65 L 690 65" stroke="#EF4444" stroke-width="2.5" stroke-linecap="round"/>
              <polygon points="688,62 694,65 688,68" fill="#EF4444"/>

              <!-- Step 5: Sickle Cell Trait -->
              <g transform="translate(700, 30)" font-family="Inter,sans-serif" text-anchor="middle">
                <!-- Sickle / Crescent shape -->
                <path d="M 20 20 C 60 5, 60 55, 20 50 C 45 42, 45 28, 20 20 Z" fill="#DC2626"/>
                <text x="40" y="70" font-size="9" font-weight="800" fill="#991B1B">Hồng cầu hình liềm</text>
                <text x="40" y="82" font-size="8" font-weight="600" fill="#DC2626">Dễ vỡ, tắc nghẽn mạch máu</text>
              </g>
            </g>

            <!-- Bottom Scientific Synthesis Note -->
            <rect x="25" y="395" width="790" height="26" rx="6" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1"/>
            <text x="35" y="412" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#0F172A">KẾT LUẬN KHOA HỌC:</text>
            <text x="160" y="412" font-family="Inter,sans-serif" font-size="9.5" font-weight="500" fill="#475569">Gene không trực tiếp quyết định tính trạng mà quy định trình tự amino acid của protein; chính protein trực tiếp biểu hiện thành tính trạng.</text>
          </svg>
        </div>
      `;
    }
  };

  // Export to global scope
  if (typeof window !== 'undefined') {
    window.BioBridgeGeneClusterVisuals = GeneClusterVisuals;
  }
})();
