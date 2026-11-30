// ==========================================================================
// BIOBRIDGE — TOPIC 5: TRANSLATION (DỊCH MÃ)
// COMPREHENSIVE VISUAL ENGINE
// Includes: Hero Visual, Stage 3 Components & Initiation, Stage 4 5-Step 3D Progression, 17 Term Visuals
// Science Alignment: SGK Sinh học 12 — Bài 2 Mục 4b (pp. 15–16)
// ==========================================================================

(function() {
  'use strict';

  var currentStage4Step = 1;

  function getLearningMode() {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m) return m.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return (window.PlatformPreferencesStore.getLearningMode() || '').toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return (window.LearningModeEngine.getCurrentMode() || '').toLowerCase();
    }
    return 'scaffold';
  }

  // ==========================================================================
  // 1. TOPIC HERO VISUAL (Landing Page)
  // ==========================================================================
  function renderHeroVisual() {
    return `
      <svg viewBox="0 0 280 200" width="100%" height="auto" style="display:block; max-width:260px; margin:0 auto;" role="img" aria-label="Translation Hero Model">
        <defs>
          <linearGradient id="heroLgSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#818CF8"/>
            <stop offset="100%" stop-color="#4338CA"/>
          </linearGradient>
          <linearGradient id="heroSmSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
        </defs>
        <!-- mRNA line -->
        <rect x="15" y="125" width="250" height="14" rx="4" fill="#F59E0B"/>
        <text x="25" y="136" font-size="9" font-weight="900" fill="#FFFFFF">5′</text>
        <text x="255" y="136" text-anchor="end" font-size="9" font-weight="900" fill="#FFFFFF">3′</text>
        <text x="140" y="136" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">AUG - UUU - GGU - UAA</text>

        <!-- Large Subunit -->
        <ellipse cx="140" cy="75" rx="90" ry="48" fill="url(#heroLgSub)" filter="drop-shadow(0px 4px 8px rgba(67,56,202,0.3))"/>
        <text x="140" y="48" text-anchor="middle" font-size="10" font-weight="800" fill="#E0E7FF">Large Subunit (60S / 50S)</text>

        <!-- E - P - A sites markers -->
        <rect x="85" y="65" width="30" height="35" rx="4" fill="#FFFFFF" opacity="0.2"/>
        <text x="100" y="85" text-anchor="middle" font-size="11" font-weight="800" fill="#C7D2FE">E</text>

        <rect x="125" y="60" width="30" height="40" rx="4" fill="#FDE047" opacity="0.3" stroke="#FDE047" stroke-width="1.5"/>
        <text x="140" y="85" text-anchor="middle" font-size="12" font-weight="900" fill="#FDE047">P</text>

        <rect x="165" y="65" width="30" height="35" rx="4" fill="#FFFFFF" opacity="0.2"/>
        <text x="180" y="85" text-anchor="middle" font-size="11" font-weight="800" fill="#C7D2FE">A</text>

        <!-- Growing Polypeptide Chain -->
        <circle cx="140" cy="30" r="7" fill="#EC4899"/>
        <text x="140" y="33" text-anchor="middle" font-size="6" font-weight="900" fill="#FFFFFF">Met</text>
        <circle cx="140" cy="14" r="7" fill="#F43F5E"/>
        <text x="140" y="17" text-anchor="middle" font-size="6" font-weight="900" fill="#FFFFFF">Phe</text>
        <circle cx="140" cy="-2" r="7" fill="#FB7185"/>

        <!-- Small Subunit -->
        <ellipse cx="140" cy="145" rx="80" ry="24" fill="url(#heroSmSub)" filter="drop-shadow(0px 4px 6px rgba(37,99,235,0.3))"/>
        <text x="140" y="160" text-anchor="middle" font-size="9" font-weight="700" fill="#FFFFFF">Small Subunit (40S / 30S)</text>

        <!-- Badge -->
        <rect x="70" y="175" width="140" height="18" rx="9" fill="#EEF2FF" stroke="#A5B4FC" stroke-width="1"/>
        <text x="140" y="187" text-anchor="middle" font-size="8.5" font-weight="800" fill="#3730A3">Ribosome Translation Complex</text>
      </svg>
    `;
  }

  // ==========================================================================
  // 1B. DISCOVER VISUAL (Stage 1 Diagnostic Interactive Visual)
  // 3D Volumetric Translation Initiation Complex (No DNA Replication Leakage)
  // ==========================================================================
  function renderDiscoverVisual(modeOrTopic) {
    var rawMode = (typeof modeOrTopic === 'string' && (modeOrTopic === 'immersion' || modeOrTopic === 'bridge' || modeOrTopic === 'scaffold'))
      ? modeOrTopic
      : ((getLearningMode() || '').toLowerCase());
    var showVi = rawMode !== 'immersion';
    return `
      <svg viewBox="0 0 340 220" width="100%" height="auto" style="display:block; max-width:320px; margin:0 auto;" role="img" aria-label="Translation Diagnostic Model">
        <defs>
          <radialGradient id="disc3dMet" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#F472B6"/>
            <stop offset="60%" stop-color="#DB2777"/>
            <stop offset="100%" stop-color="#831843"/>
          </radialGradient>
          <linearGradient id="disc3dLgSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#A5B4FC"/>
            <stop offset="40%" stop-color="#6366F1"/>
            <stop offset="100%" stop-color="#3730A3"/>
          </linearGradient>
          <linearGradient id="disc3dSmSub" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="60%" stop-color="#3B82F6"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
          <linearGradient id="disc3dMrna" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <filter id="disc3dShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="5" flood-opacity="0.25"/>
          </filter>
        </defs>

        <!-- Outer Frame -->
        <rect x="5" y="5" width="330" height="210" rx="12" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <!-- Title Badge -->
        <rect x="20" y="14" width="300" height="20" rx="10" fill="#EEF2FF" stroke="#C7D2FE" stroke-width="1"/>
        <text x="170" y="27" text-anchor="middle" font-size="9.5" font-weight="800" fill="#3730A3" letter-spacing="0.3">${showVi ? 'PHỨC HỢP KHỞI ĐẦU DỊCH MÃ (TRANSLATION INITIATION)' : 'TRANSLATION INITIATION COMPLEX'}</text>

        <!-- Large Subunit Dome (3D shaded) -->
        <ellipse cx="170" cy="85" rx="100" ry="46" fill="url(#disc3dLgSub)" filter="url(#disc3dShadow)"/>
        <text x="170" y="58" text-anchor="middle" font-size="9" font-weight="800" fill="#E0E7FF">${showVi ? 'Tiểu phần lớn (60S / 50S)' : 'Large Subunit (60S / 50S)'}</text>

        <!-- Active Sites Outline -->
        <g opacity="0.35" stroke="#FFFFFF" stroke-dasharray="2,2" fill="#1E1B4B">
          <rect x="105" y="70" width="36" height="48" rx="4"/>
          <rect x="152" y="65" width="36" height="53" rx="4" stroke="#FDE047" stroke-width="1.5"/>
          <rect x="199" y="70" width="36" height="48" rx="4"/>
        </g>
        <text x="123" y="85" text-anchor="middle" font-size="10" font-weight="900" fill="#C7D2FE">E</text>
        <text x="170" y="85" text-anchor="middle" font-size="11" font-weight="900" fill="#FDE047">P ★</text>
        <text x="217" y="85" text-anchor="middle" font-size="10" font-weight="900" fill="#C7D2FE">A</text>

        <!-- Initiator tRNA seated at P site -->
        <g transform="translate(170, 78)">
          <path d="M-6,32 C-6,12 -3,8 -3,-4 C-3,-10 3,-10 3,-4 C3,8 6,12 6,32 Z" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
          <!-- Methionine 3D sphere -->
          <circle cx="0" cy="-14" r="10" fill="url(#disc3dMet)" filter="url(#disc3dShadow)"/>
          <text x="0" y="-10" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">Met</text>
          <!-- Anticodon label -->
          <rect x="-18" y="28" width="36" height="12" rx="3" fill="#047857"/>
          <text x="0" y="37" text-anchor="middle" font-size="7" font-weight="900" fill="#FFFFFF">3′–UAC–5′</text>
        </g>

        <!-- mRNA Ribbon -->
        <rect x="25" y="132" width="290" height="16" rx="4" fill="url(#disc3dMrna)"/>
        <text x="35" y="144" font-size="9" font-weight="900" fill="#FFFFFF">5′</text>
        <text x="305" y="144" text-anchor="end" font-size="9" font-weight="900" fill="#FFFFFF">3′</text>

        <!-- Start Codon Box -->
        <rect x="148" y="134" width="44" height="12" rx="2" fill="#1E293B"/>
        <text x="170" y="143" text-anchor="middle" font-size="8" font-weight="900" fill="#FDE047">5′–AUG–3′</text>

        <!-- Small Subunit Base (3D shaded) -->
        <ellipse cx="170" cy="162" rx="92" ry="24" fill="url(#disc3dSmSub)" filter="url(#disc3dShadow)"/>
        <text x="170" y="166" text-anchor="middle" font-size="8.5" font-weight="800" fill="#FFFFFF">${showVi ? 'Tiểu phần nhỏ (40S / 30S)' : 'Small Subunit (40S / 30S)'}</text>

        <!-- Safe Bottom Label -->
        <rect x="40" y="188" width="260" height="20" rx="10" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1"/>
        <text x="170" y="201" text-anchor="middle" font-size="8.5" font-weight="800" fill="#065F46">${showVi ? 'Codon AUG (mRNA) khớp bổ sung Đối mã UAC (tRNA-Met)' : 'Codon AUG (mRNA) pairs with Anticodon UAC (tRNA-Met)'}</text>
      </svg>
    `;
  }

  // ==========================================================================
  // 2. STAGE 3: COMPONENTS SHOWCASE & INITIATION COMPLEX
  // ==========================================================================
  function renderStage3Visual(topicOrMode) {
    var rawMode = (typeof topicOrMode === 'string' && (topicOrMode === 'immersion' || topicOrMode === 'bridge' || topicOrMode === 'scaffold'))
      ? topicOrMode
      : getLearningMode();
    var mode = (rawMode || '').toLowerCase();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var isScaffold = mode === 'scaffold';

    return `
      <div class="translation-stage3-wrapper" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
        <!-- Component Showcase Grid -->
        <div style="margin-bottom:24px;">
          <div style="font-size:12px; font-weight:800; color:#2F5BD3; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:4px;">
            ${isImmersion ? 'TRANSLATION MACHINERY · CORE COMPONENTS' : 'SGK Sinh học 12 · Mục 4b — Thành phần tham gia dịch mã'}
          </div>
          <h2 style="font-size:20px; font-weight:700; color:#1E293B; margin:0 0 14px;">
            ${isImmersion ? '4 Core Components of the Translation Apparatus' : '4 Phân tử cốt lõi của Bộ máy Dịch mã'}
          </h2>

          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:14px;">
            <!-- Component 1: mRNA -->
            <div class="card" style="padding:16px; border-radius:12px; background:#FFFBEB; border:1px solid #FDE68A;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="font-size:20px;">🧬</span>
                <div>
                  <h4 style="font-size:14px; font-weight:800; color:#92400E; margin:0;">
                    ${isImmersion ? '1. Template: mRNA' : '1. Khuôn mẫu: mRNA'}
                  </h4>
                  ${(isBridge || isScaffold) ? `<span style="font-size:11px; color:#B45309; font-weight:600;">RNA thông tin</span>` : ''}
                </div>
              </div>
              <p style="font-size:12.5px; color:#78350F; line-height:1.5; margin:0;">
                ${isImmersion
                  ? 'Carries genetic information from nucleus to cytoplasm. Contains a 5′ cap recognition signal and the start codon <strong>5′–AUG–3′</strong>.'
                  : 'Mang thông tin di truyền từ nhân ra tế bào chất. Có đầu 5′ gắn mũ nhận diện và chứa codon mở đầu <strong>5′–AUG–3′</strong>.'}
              </p>
            </div>

            <!-- Component 2: Ribosome -->
            <div class="card" style="padding:16px; border-radius:12px; background:#EEF2FF; border:1px solid #C7D2FE;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="font-size:20px;">🔬</span>
                <div>
                  <h4 style="font-size:14px; font-weight:800; color:#3730A3; margin:0;">
                    ${isImmersion ? '2. Machine: Ribosome' : '2. Bộ máy: Ribosome'}
                  </h4>
                  ${(isBridge || isScaffold) ? `<span style="font-size:11px; color:#4F46E5; font-weight:600;">2 tiểu phần (rRNA + protein)</span>` : ''}
                </div>
              </div>
              <p style="font-size:12.5px; color:#312E81; line-height:1.5; margin:0;">
                ${isImmersion
                  ? 'Consists of a small subunit (positions mRNA) and a large subunit containing 3 functional active sites: <strong>E (Exit) – P (Peptidyl) – A (Aminoacyl)</strong>.'
                  : 'Gồm tiểu phần nhỏ (định vị mRNA) và tiểu phần lớn chứa 3 vị trí chức năng <strong>E (Exit) – P (Peptidyl) – A (Aminoacyl)</strong>.'}
              </p>
            </div>

            <!-- Component 3: tRNA -->
            <div class="card" style="padding:16px; border-radius:12px; background:#ECFDF5; border:1px solid #A7F3D0;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="font-size:20px;">🚚</span>
                <div>
                  <h4 style="font-size:14px; font-weight:800; color:#065F46; margin:0;">
                    ${isImmersion ? '3. Adapter: tRNA' : '3. Vận chuyển: tRNA'}
                  </h4>
                  ${(isBridge || isScaffold) ? `<span style="font-size:11px; color:#059669; font-weight:600;">RNA vận chuyển + Anticodon</span>` : ''}
                </div>
              </div>
              <p style="font-size:12.5px; color:#047857; line-height:1.5; margin:0;">
                ${isImmersion
                  ? '3′ CCA end binds a specific amino acid. The opposite loop carries the complementary <strong>anticodon (3′→5′)</strong> pairing with mRNA codons.'
                  : 'Đầu 3′ mang amino acid đặc hiệu. Thùy đối diện mang bộ ba đối mã <strong>anticodon (3′→5′)</strong> khớp bổ sung với codon mRNA.'}
              </p>
            </div>

            <!-- Component 4: Methionine -->
            <div class="card" style="padding:16px; border-radius:12px; background:#FDF2F8; border:1px solid #FBCFE8;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:6px;">
                <span style="font-size:20px;">💊</span>
                <div>
                  <h4 style="font-size:14px; font-weight:800; color:#9D174D; margin:0;">
                    ${isImmersion ? '4. Monomers: Amino Acids' : '4. Đơn phân: Amino Acid'}
                  </h4>
                  ${(isBridge || isScaffold) ? `<span style="font-size:11px; color:#BE185D; font-weight:600;">Met (hoặc fMet ở vi khuẩn)</span>` : ''}
                </div>
              </div>
              <p style="font-size:12.5px; color:#831843; line-height:1.5; margin:0;">
                ${isImmersion
                  ? '20 free standard amino acids in cytoplasm are enzymatically charged onto corresponding tRNAs to generate aminoacyl-tRNAs.'
                  : '20 loại amino acid tự do trong tế bào chất được enzyme hoạt hóa gắn vào đầu 3′ của tRNA tương ứng tạo aminoacyl-tRNA.'}
              </p>
            </div>
          </div>
        </div>

        <!-- 2.5D SVG Diagram: Initiation Complex Architecture -->
        <div class="card" style="background:#FFFFFF; border:1px solid #E2E8F0; border-radius:16px; padding:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:14px;">
            <div>
              <span style="font-size:11px; font-weight:800; color:#2F5BD3; text-transform:uppercase;">
                ${isImmersion ? 'INITIATION COMPLEX ARCHITECTURE' : 'Kiến trúc Phức hệ Khởi đầu'}
              </span>
              <h3 style="font-size:17px; font-weight:700; margin:2px 0; color:#1E293B;">
                ${isImmersion ? 'Complete 80S / 70S Complex Assembled at AUG Codon' : 'Phức hệ Hoàn chỉnh 80S / 70S tại Codon AUG'}
              </h3>
              ${(isBridge || isScaffold) ? `<div style="font-size:12.5px; color:#475569;">tRNA mở đầu luôn gắn vào <strong style="color:#2F5BD3;">vị trí P</strong> của ribosome</div>` : (isImmersion ? `<div style="font-size:12.5px; color:#475569;">Initiator tRNA binds directly into the <strong style="color:#2F5BD3;">P site</strong> of the ribosome</div>` : '')}
            </div>
            <div style="background:#EEF3FF; border:1px solid #9BB2FF; color:#2F5BD3; font-size:12px; font-weight:700; padding:6px 12px; border-radius:20px;">
              ${isImmersion ? 'Reading Direction: 5′ → 3′' : 'Chiều đọc: 5′ → 3′'}
            </div>
          </div>

          <div style="width:100%; overflow-x:auto;">
            <svg viewBox="0 0 920 380" width="100%" height="auto" style="min-width:700px; display:block; font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;" role="img">
              <defs>
                <linearGradient id="stg3LargeSub" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#818CF8"/>
                  <stop offset="100%" stop-color="#4F46E5"/>
                </linearGradient>
                <linearGradient id="stg3SmallSub" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stop-color="#93C5FD"/>
                  <stop offset="100%" stop-color="#3B82F6"/>
                </linearGradient>
                <filter id="softGlow" x="-10%" y="-10%" width="120%" height="120%">
                  <feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity="0.15"/>
                </filter>
              </defs>

              <!-- Outer Frame -->
              <rect x="10" y="10" width="900" height="360" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

              <!-- Large Subunit Dome -->
              <ellipse cx="460" cy="140" rx="280" ry="110" fill="url(#stg3LargeSub)" filter="url(#softGlow)"/>
              <text x="460" y="60" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF" letter-spacing="1">${(isBridge || isScaffold) ? 'TIỂU PHẦN LỚN RIBOSOME (LARGE SUBUNIT)' : 'RIBOSOMAL LARGE SUBUNIT'}</text>

              <!-- 3 Ribosomal Active Sites (E - P - A) -->
              <!-- E Site -->
              <g transform="translate(260, 85)">
                <rect x="0" y="0" width="95" height="135" rx="8" fill="#1E1B4B" opacity="0.3" stroke="#A5B4FC" stroke-dasharray="4,4" stroke-width="1.5"/>
                <text x="47" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#C7D2FE">E SITE</text>
                <text x="47" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#E0E7FF">Exit${(isBridge || isScaffold) ? ' (Lối ra)' : ''}</text>
                <text x="47" y="90" text-anchor="middle" font-size="10" fill="#C7D2FE">${(isBridge || isScaffold) ? 'Nơi tRNA rỗng' : 'Deacylated tRNA'}</text>
                <text x="47" y="105" text-anchor="middle" font-size="10" fill="#C7D2FE">${(isBridge || isScaffold) ? 'tách rời để rời đi' : 'exits ribosome'}</text>
              </g>

              <!-- P Site (Contains Initiator tRNA) -->
              <g transform="translate(400, 75)">
                <rect x="0" y="0" width="120" height="150" rx="10" fill="#1E1B4B" opacity="0.4" stroke="#FDE047" stroke-width="2.5"/>
                <text x="60" y="28" text-anchor="middle" font-size="18" font-weight="900" fill="#FDE047">P SITE ★</text>
                <text x="60" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#FEF08A">Peptidyl${(isBridge || isScaffold) ? ' (Gắn tRNA mở đầu)' : ' (Peptidyl Site)'}</text>

                <!-- Initiator tRNA seated inside P site -->
                <g transform="translate(60, 60)">
                  <path d="M-15,45 C-15,15 -8,10 -8,-10 C-8,-20 8,-20 8,-10 C8,10 15,15 15,45 Z" fill="#10B981" stroke="#059669" stroke-width="1.5"/>
                  <!-- Methionine Sphere -->
                  <circle cx="0" cy="-28" r="15" fill="#EC4899" stroke="#DB2777" stroke-width="2"/>
                  <text x="0" y="-23" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Met</text>
                  <!-- Anticodon loop text -->
                  <rect x="-30" y="48" width="60" height="18" rx="4" fill="#047857"/>
                  <text x="0" y="61" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">3′–UAC–5′</text>
                </g>
              </g>

              <!-- A Site (Vacant in Initiation) -->
              <g transform="translate(565, 85)">
                <rect x="0" y="0" width="95" height="135" rx="8" fill="#1E1B4B" opacity="0.3" stroke="#A5B4FC" stroke-dasharray="4,4" stroke-width="1.5"/>
                <text x="47" y="28" text-anchor="middle" font-size="16" font-weight="900" fill="#C7D2FE">A SITE</text>
                <text x="47" y="46" text-anchor="middle" font-size="10" font-weight="700" fill="#E0E7FF">Aminoacyl</text>
                <text x="47" y="85" text-anchor="middle" font-size="10.5" font-weight="700" fill="#FDE047">${isImmersion ? '[Vacant]' : '[Đang trống]'}</text>
                <text x="47" y="105" text-anchor="middle" font-size="9.5" fill="#C7D2FE">${isImmersion ? 'Ready for 2nd' : 'Sẵn sàng đón'}</text>
                <text x="47" y="118" text-anchor="middle" font-size="9.5" fill="#C7D2FE">${isImmersion ? 'aminoacyl-tRNA' : 'tRNA thứ hai'}</text>
              </g>

              <!-- mRNA Track across Ribosome -->
              <rect x="60" y="260" width="800" height="30" rx="6" fill="#F59E0B" stroke="#D97706" stroke-width="2"/>
              <text x="80" y="281" font-size="14" font-weight="900" fill="#FFFFFF">5′</text>
              <text x="840" y="281" text-anchor="end" font-size="14" font-weight="900" fill="#FFFFFF">3′</text>

              <!-- mRNA Codons -->
              <g font-size="13" font-weight="900" fill="#FFFFFF" text-anchor="middle">
                <text x="210" y="281">${isImmersion ? '5′ CAP' : 'MŨ CAP'}</text>
                <text x="310" y="281" fill="#FEF08A">---</text>

                <!-- AUG Start Codon Highlighted under P site -->
                <rect x="425" y="263" width="70" height="24" rx="4" fill="#1E293B"/>
                <text x="460" y="281" fill="#FDE047">5′–AUG–3′</text>

                <text x="610" y="281">5′–UUU–3′</text>
                <text x="730" y="281">5′–UAA–3′</text>
              </g>

        <!-- Hydrogen Bonds Indicator between UAC and AUG -->
        <g stroke="#FDE047" stroke-width="2" stroke-dasharray="2,2">
          <line x1="445" y1="230" x2="445" y2="252"/>
          <line x1="460" y1="230" x2="460" y2="252"/>
          <line x1="475" y1="230" x2="475" y2="252"/>
        </g>
        <rect x="410" y="235" width="100" height="16" rx="4" fill="#1E293B" opacity="0.85"/>
        <text x="460" y="247" text-anchor="middle" font-size="9" font-weight="800" fill="#FDE047">${isImmersion ? 'Base Pairing: A–U, U–A, G–C' : 'Khớp bổ sung A–U, U–A, G–C'}</text>

        <!-- Small Subunit Base -->
        <ellipse cx="460" cy="308" rx="260" ry="42" fill="url(#stg3SmallSub)" filter="url(#softGlow)"/>
        <text x="460" y="318" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF" letter-spacing="0.5">${(isBridge || isScaffold) ? 'TIỂU PHẦN NHỎ RIBOSOME (SMALL SUBUNIT)' : 'RIBOSOMAL SMALL SUBUNIT'}</text>
        <text x="460" y="334" text-anchor="middle" font-size="10.5" font-weight="600" fill="#E0F2FE">${isImmersion ? 'Positions 5′ end of mRNA and scans toward start codon AUG' : 'Định vị đầu 5′ mRNA và trượt đến codon khởi đầu AUG'}</text>
      </svg>
    </div>
  </div>
</div>
`;
}

  // ==========================================================================
  // 3. STAGE 4: INTERACTIVE 5-STEP 3D/2.5D PROGRESSION
  // ==========================================================================
  var STAGE4_STEPS = [
    {
      num: 1,
      title: 'Bước 1: Tiếp nhận Aminoacyl-tRNA tại Vị trí A',
      titleEn: 'Step 1: Codon Recognition & A-Site Docking',
      desc: 'Codon tiếp theo (ví dụ: UUU) nằm tại vị trí A. Phân tử aminoacyl-tRNA mang amino acid tương ứng (tRNA-Phe mang bộ ba đối mã 3′–AAA–5′) tiến vào vị trí A, khớp anticodon bổ sung với codon trên mRNA.',
      descEn: 'The next mRNA codon (e.g., UUU) is positioned in the A site. An incoming aminoacyl-tRNA carrying the corresponding amino acid (tRNA-Phe with complementary 3′–AAA–5′ anticodon) docks into the A site through base-pairing.',
      highlight: 'A Site (Aminoacyl)',
      badgeColor: '#2563EB'
    },
    {
      num: 2,
      title: 'Bước 2: Xúc tác Hình thành Liên kết Peptide',
      titleEn: 'Step 2: Peptide Bond Synthesis by Peptidyl Transferase',
      desc: 'Trung tâm xúc tác peptidyl transferase (bản chất là rRNA của tiểu phần lớn) cắt liên kết giữa Methionine và tRNA ở vị trí P, đồng thời nối nhóm carboxyl của Met với nhóm amino của Phe ở vị trí A bằng LIÊN KẾT PEPTIDE.',
      descEn: 'Peptidyl transferase catalytic center (rRNA component of the large ribosomal subunit) cleaves the bond between Methionine and tRNA in the P site, forming a PEPTIDE BOND with the amino group of Phe in the A site.',
      highlight: 'Peptidyl Transferase (Peptide Bond)',
      badgeColor: '#DB2777'
    },
    {
      num: 3,
      title: 'Bước 3: Chuyển vị Ribosome (Translocation 5′ → 3′)',
      titleEn: 'Step 3: Ribosome Translocation (5′ → 3′ by 1 Codon)',
      desc: 'Ribosome dịch chuyển đúng một bộ ba dọc theo mRNA theo chiều 5′ → 3′. Phân tử tRNA rỗng (mất amino acid) từ vị trí P chuyển sang vị trí E và rời khỏi ribosome. Chuỗi peptidyl-tRNA từ vị trí A chuyển sang vị trí P, giải phóng vị trí A sẵn sàng đón codon kế tiếp.',
      descEn: 'The ribosome translocates exactly 1 codon along the mRNA in the 5′ → 3′ direction. The deacylated tRNA shifts from the P to the E site and exits. Peptidyl-tRNA moves from the A to the P site, freeing the A site for the next incoming codon.',
      highlight: 'A → P → E Shift',
      badgeColor: '#059669'
    },
    {
      num: 4,
      title: 'Bước 4: Kết thúc Dịch mã tại Codon Dừng (Termination)',
      titleEn: 'Step 4: Stop Codon Recognition & Polypeptide Release',
      desc: 'Khi ribosome dịch chuyển đến một trong ba codon kết thúc (UAA, UAG hoặc UGA) tại vị trí A, KHÔNG CÓ tRNA nào khớp được. Một protein gọi là Yếu tố giải phóng (Release Factor) gắn vào vị trí A, kích hoạt thủy phân chuỗi polypeptide rời khỏi tRNA. Hai tiểu phần ribosome tách rời nhau.',
      descEn: 'When a stop codon (UAA, UAG, or UGA) arrives in the A site, no tRNA can bind. A Release Factor protein enters the A site, hydrolyzing the polypeptide from the tRNA. The ribosomal subunits dissociate.',
      highlight: 'Release Factor & Dissociation',
      badgeColor: '#DC2626'
    },
    {
      num: 5,
      title: 'Bước 5: Cụm Polyribosome (Tối đa hóa Hiệu suất)',
      titleEn: 'Step 5: Polyribosome Array (Polysomes)',
      desc: 'Trong tế bào, một phân tử mRNA không chỉ được dịch mã bởi một ribosome duy nhất mà thường có nhiều ribosome cùng trượt nối tiếp nhau tạo thành cụm Polyribosome (Polysome). Hiện tượng này giúp tổng hợp nhanh chóng nhiều chuỗi polypeptide giống nhau, đáp ứng nhu cầu protein của tế bào.',
      descEn: 'A single mRNA is simultaneously translated by a succession of multiple ribosomes, forming a Polyribosome (Polysome). This maximizes translational efficiency and rapidly produces many identical polypeptide chains.',
      highlight: 'Polyribosome (Polysome Array)',
      badgeColor: '#7C3AED'
    }
  ];

  function renderStage4Visual(topicOrMode) {
    var rawMode = (typeof topicOrMode === 'string' && (topicOrMode === 'immersion' || topicOrMode === 'bridge' || topicOrMode === 'scaffold'))
      ? topicOrMode
      : getLearningMode();
    var isImmersion = (rawMode || '').toLowerCase() === 'immersion';
    var isBridge = (rawMode || '').toLowerCase() === 'bridge';
    var isScaffold = !isImmersion && !isBridge;
    var cur = STAGE4_STEPS[currentStage4Step - 1] || STAGE4_STEPS[0];

    return `
      <div id="translation-stage4-root" class="translation-stage4-wrapper" style="font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
        <!-- Step Navigation Tabs -->
        <div style="display:flex; gap:8px; margin-bottom:16px; overflow-x:auto; padding-bottom:6px;">
          ${STAGE4_STEPS.map(function(st) {
            var isSel = st.num === currentStage4Step;
            var style = isSel
              ? 'background:#2F5BD3; color:#FFFFFF; border:2px solid #1D4ED8; font-weight:800;'
              : 'background:#F1F5F9; color:#475569; border:1px solid #CBD5E1; font-weight:600;';
            var tabLabel = isImmersion ? (st.num + '. ' + (st.titleEn.split(':')[1] || st.highlight).trim()) : (st.num + '. ' + st.highlight);
            return `
              <button type="button" class="btn-stg4-step-tab" data-step-num="${st.num}" style="padding:10px 16px; border-radius:8px; font-size:12.5px; cursor:pointer; white-space:nowrap; transition:all 0.2s; ${style}">
                ${tabLabel}
              </button>
            `;
          }).join('')}
        </div>

        <!-- Step Explanation Header Card -->
        <div class="card" style="background:#EEF3FF; border:1.5px solid #9BB2FF; border-radius:12px; padding:18px; margin-bottom:20px;">
          <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:16px;">
            <div>
              <span style="font-size:11px; font-weight:800; color:${cur.badgeColor}; text-transform:uppercase; letter-spacing:0.5px;">
                ${isImmersion ? `Mechanism Step · Step ${cur.num} / 5` : `Cơ chế Chi tiết · Bước ${cur.num} / 5`}
              </span>
              <h3 style="font-size:17px; font-weight:800; color:#1E293B; margin:4px 0 2px;">${isImmersion ? cur.titleEn : cur.title}</h3>
              ${!isImmersion ? `<div style="font-size:13px; font-weight:600; color:#2F5BD3; margin-bottom:8px;">${cur.titleEn}</div>` : ''}
              <p style="font-size:14px; color:#334155; line-height:1.6; margin:0;">${isImmersion ? cur.descEn : cur.desc}</p>
            </div>
            <div style="background:${cur.badgeColor}; color:#FFFFFF; font-size:12px; font-weight:800; padding:6px 14px; border-radius:20px; white-space:nowrap;">
              ${cur.highlight}
            </div>
          </div>
        </div>

        <!-- Dynamic 2.5D SVG Graphic for Current Step -->
        <div class="card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:20px; box-shadow:0 4px 12px rgba(0,0,0,0.03);">
          ${renderStage4SvgScene(currentStage4Step, isImmersion)}
        </div>

        <!-- Step Navigation Action Bar -->
        <div style="margin-top:16px; display:flex; justify-content:space-between; align-items:center;">
          <button type="button" id="btn-stg4-prev" ${currentStage4Step === 1 ? 'disabled' : ''} style="padding:10px 18px; border-radius:8px; border:1px solid #CBD5E1; background:#FFFFFF; color:#334155; font-weight:600; cursor:${currentStage4Step === 1 ? 'not-allowed' : 'pointer'}; opacity:${currentStage4Step === 1 ? 0.5 : 1};">
            ${isImmersion ? '← Previous Step' : '← Bước trước'}
          </button>
          <span style="font-size:13px; font-weight:700; color:#64748B;">
            ${isImmersion ? `Step ${currentStage4Step} / 5` : `Bước ${currentStage4Step} / 5`}
          </span>
          <button type="button" id="btn-stg4-next" ${currentStage4Step === 5 ? 'disabled' : ''} style="padding:10px 22px; border-radius:8px; background:#2F5BD3; color:#FFFFFF; border:none; font-weight:700; cursor:${currentStage4Step === 5 ? 'not-allowed' : 'pointer'}; opacity:${currentStage4Step === 5 ? 0.5 : 1};">
            ${isImmersion ? (currentStage4Step < 5 ? 'Next Step →' : 'All 5 Steps Reviewed ✓') : (currentStage4Step < 5 ? 'Bước tiếp theo →' : 'Đã xem hết 5 bước ✓')}
          </button>
        </div>
      </div>
    `;
  }

  function renderStage4SvgScene(step, isImmersion) {
    if (step === 1) {
      // Step 1: A-Site entry
      return `
        <svg viewBox="0 0 860 320" width="100%" height="auto" style="display:block; min-width:640px; margin:0 auto;" role="img">
          <rect x="10" y="10" width="840" height="300" rx="12" fill="#F8FAFC" stroke="#E2E8F0"/>
          <!-- Ribosome large & small -->
          <ellipse cx="430" cy="120" rx="220" ry="85" fill="#4F46E5" opacity="0.95"/>
          <ellipse cx="430" cy="245" rx="190" ry="32" fill="#3B82F6" opacity="0.9"/>
          <!-- mRNA -->
          <rect x="60" y="215" width="740" height="24" rx="5" fill="#F59E0B"/>
          <text x="80" y="232" font-size="12" font-weight="900" fill="#FFFFFF">5′</text>
          <text x="780" y="232" text-anchor="end" font-size="12" font-weight="900" fill="#FFFFFF">3′</text>
          <text x="360" y="232" font-size="12" font-weight="900" fill="#FDE047">5′–AUG–3′ (P)</text>
          <text x="500" y="232" font-size="12" font-weight="900" fill="#FFFFFF">5′–UUU–3′ (A)</text>

          <!-- tRNA at P site -->
          <g transform="translate(360, 100)">
            <rect x="-10" y="0" width="20" height="50" rx="4" fill="#10B981"/>
            <text x="0" y="30" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">UAC</text>
            <circle cx="0" cy="-14" r="12" fill="#EC4899"/>
            <text x="0" y="-10" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">Met</text>
          </g>

          <!-- Incoming tRNA-Phe entering A site -->
          <g transform="translate(500, 70)">
            <path d="M-10,0 L-10,50 L10,50 L10,0 Z" fill="#34D399" stroke="#059669" stroke-width="2"/>
            <text x="0" y="30" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">AAA</text>
            <circle cx="0" cy="-14" r="12" fill="#F43F5E"/>
            <text x="0" y="-10" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">Phe</text>
            <!-- Entry Arrow -->
            <path d="M0,-35 L0,-25" stroke="#2563EB" stroke-width="3" marker-end="url(#arrow)"/>
          </g>

          <text x="500" y="40" text-anchor="middle" font-size="12" font-weight="800" fill="#2563EB">${isImmersion ? 'tRNA-Phe docks into A SITE' : 'tRNA-Phe tiến vào VỊ TRÍ A'}</text>
          <text x="430" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#1E293B">${isImmersion ? 'Base Pairing: Codon 5′–UUU–3′ pairs with Anticodon 3′–AAA–5′' : 'Nguyên tắc bổ sung: Codon 5′–UUU–3′ khớp đối mã 3′–AAA–5′'}</text>
        </svg>
      `;
    } else if (step === 2) {
      // Step 2: Peptide bond formation
      return `
        <svg viewBox="0 0 860 320" width="100%" height="auto" style="display:block; min-width:640px; margin:0 auto;" role="img">
          <rect x="10" y="10" width="840" height="300" rx="12" fill="#FDF2F8" stroke="#FBCFE8"/>
          <ellipse cx="430" cy="120" rx="220" ry="85" fill="#4F46E5" opacity="0.95"/>
          <ellipse cx="430" cy="245" rx="190" ry="32" fill="#3B82F6" opacity="0.9"/>
          <rect x="60" y="215" width="740" height="24" rx="5" fill="#F59E0B"/>

          <!-- P site tRNA losing Met -->
          <g transform="translate(370, 100)">
            <rect x="-10" y="0" width="20" height="50" rx="4" fill="#94A3B8"/>
            <text x="0" y="30" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">UAC</text>
          </g>

          <!-- A site tRNA receiving Met connected to Phe -->
          <g transform="translate(470, 100)">
            <rect x="-10" y="0" width="20" height="50" rx="4" fill="#10B981"/>
            <text x="0" y="30" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">AAA</text>
            <!-- Phe sphere -->
            <circle cx="0" cy="-14" r="12" fill="#F43F5E"/>
            <text x="0" y="-10" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">Phe</text>
            <!-- Peptide bond line -->
            <line x1="0" y1="-26" x2="0" y2="-42" stroke="#DB2777" stroke-width="4"/>
            <!-- Met sphere attached to Phe! -->
            <circle cx="0" cy="-54" r="12" fill="#EC4899"/>
            <text x="0" y="-50" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">Met</text>
          </g>

          <!-- Callout badge: Peptide bond -->
          <rect x="520" y="50" width="220" height="36" rx="6" fill="#DB2777"/>
          <text x="630" y="73" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">${isImmersion ? 'PEPTIDE BOND (Met–Phe)' : 'LIÊN KẾT PEPTIDE (Met–Phe)'}</text>
          <text x="430" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#831843">${isImmersion ? 'Peptidyl transferase transfers Met from P site onto Phe in A site' : 'Peptidyl transferase xúc tác chuyển Met từ vị trí P nối vào Phe ở vị trí A'}</text>
        </svg>
      `;
    } else if (step === 3) {
      // Step 3: Translocation
      return `
        <svg viewBox="0 0 860 320" width="100%" height="auto" style="display:block; min-width:640px; margin:0 auto;" role="img">
          <rect x="10" y="10" width="840" height="300" rx="12" fill="#ECFDF5" stroke="#A7F3D0"/>
          <!-- Ribosome shifted 1 codon to right -->
          <ellipse cx="490" cy="120" rx="220" ry="85" fill="#4F46E5" opacity="0.95"/>
          <ellipse cx="490" cy="245" rx="190" ry="32" fill="#3B82F6" opacity="0.9"/>
          <rect x="60" y="215" width="740" height="24" rx="5" fill="#F59E0B"/>

          <!-- Movement Vector Arrow -->
          <path d="M380,45 L460,45" stroke="#059669" stroke-width="4" marker-end="url(#arrow)"/>
          <text x="420" y="35" text-anchor="middle" font-size="12" font-weight="900" fill="#047857">${isImmersion ? 'TRANSLOCATION 1 CODON (5′ → 3′)' : 'DỊCH CHUYỂN 1 CODON (5′ → 3′)'}</text>

          <!-- E Site: Empty tRNA exiting -->
          <g transform="translate(340, 100)">
            <rect x="-10" y="0" width="20" height="50" rx="4" fill="#94A3B8" opacity="0.7"/>
            <text x="0" y="30" text-anchor="middle" font-size="8" fill="#FFFFFF">UAC</text>
            <path d="M0,-10 L-25,-30" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="3,3"/>
            <text x="-35" y="-35" text-anchor="end" font-size="10" font-weight="800" fill="#DC2626">${isImmersion ? 'Empty tRNA exits E site' : 'tRNA rỗng rời E site'}</text>
          </g>

          <!-- P Site: Dipeptidyl tRNA now in P site -->
          <g transform="translate(470, 100)">
            <rect x="-10" y="0" width="20" height="50" rx="4" fill="#10B981"/>
            <text x="0" y="30" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">AAA</text>
            <circle cx="0" cy="-14" r="11" fill="#F43F5E"/>
            <text x="0" y="-10" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">Phe</text>
            <line x1="0" y1="-25" x2="0" y2="-38" stroke="#DB2777" stroke-width="3"/>
            <circle cx="0" cy="-50" r="11" fill="#EC4899"/>
            <text x="0" y="-46" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">Met</text>
          </g>

          <!-- A Site: Vacant again! -->
          <g transform="translate(600, 100)">
            <rect x="-25" y="0" width="50" height="50" rx="6" fill="#FFFFFF" opacity="0.3" stroke="#FDE047" stroke-dasharray="3,3"/>
            <text x="0" y="28" text-anchor="middle" font-size="11" font-weight="900" fill="#FDE047">${isImmersion ? 'A Site Vacant' : 'Vị trí A trống'}</text>
          </g>

          <text x="430" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#065F46">${isImmersion ? 'Met-Phe peptide shifts to P; A site is ready for 3rd tRNA' : 'Chuỗi peptide Met-Phe chuyển sang P, vị trí A sẵn sàng đón tRNA thứ ba'}</text>
        </svg>
      `;
    } else if (step === 4) {
      // Step 4: Termination
      return `
        <svg viewBox="0 0 860 320" width="100%" height="auto" style="display:block; min-width:640px; margin:0 auto;" role="img">
          <rect x="10" y="10" width="840" height="300" rx="12" fill="#FEF2F2" stroke="#FECDD3"/>
          <ellipse cx="430" cy="120" rx="220" ry="85" fill="#4F46E5" opacity="0.95"/>
          <ellipse cx="430" cy="245" rx="190" ry="32" fill="#3B82F6" opacity="0.9"/>
          <rect x="60" y="215" width="740" height="24" rx="5" fill="#F59E0B"/>

          <!-- Stop codon at A site -->
          <rect x="520" y="217" width="70" height="20" rx="4" fill="#991B1B"/>
          <text x="555" y="232" text-anchor="middle" font-size="12" font-weight="900" fill="#FEF08A">5′–UAA–3′</text>

          <!-- Release factor in A site -->
          <g transform="translate(555, 110)">
            <ellipse cx="0" cy="0" rx="30" ry="20" fill="#EF4444" stroke="#B91C1C" stroke-width="2"/>
            <text x="0" y="4" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">${isImmersion ? 'RELEASE' : 'YẾU TỐ'}</text>
            <text x="0" y="15" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">${isImmersion ? 'FACTOR (RF)' : 'GIẢI PHÓNG (RF)'}</text>
          </g>

          <!-- Released Polypeptide Chain -->
          <g transform="translate(360, 40)">
            <circle cx="0" cy="0" r="10" fill="#EC4899"/>
            <text x="0" y="4" text-anchor="middle" font-size="7" font-weight="900" fill="#FFFFFF">Met</text>
            <circle cx="18" cy="-5" r="10" fill="#F43F5E"/>
            <circle cx="36" cy="2" r="10" fill="#FB7185"/>
            <circle cx="54" cy="-8" r="10" fill="#34D399"/>
            <text x="80" y="0" font-size="11" font-weight="900" fill="#15803D">${isImmersion ? 'Polypeptide Chain Released! ✓' : 'Chuỗi Polypeptide được giải phóng! ✓'}</text>
          </g>

          <text x="430" y="295" text-anchor="middle" font-size="12" font-weight="700" fill="#991B1B">${isImmersion ? 'Stop codon does not bind amino acid; Release Factor hydrolyzes polypeptide chain' : 'Codon kết thúc không gắn amino acid; Yếu tố giải phóng thủy phân giải phóng chuỗi polypeptide'}</text>
        </svg>
      `;
    } else {
      // Step 5: Polyribosome
      return `
        <svg viewBox="0 0 860 320" width="100%" height="auto" style="display:block; min-width:640px; margin:0 auto;" role="img">
          <rect x="10" y="10" width="840" height="300" rx="12" fill="#F5F3FF" stroke="#DDD6FE"/>
          <text x="430" y="35" text-anchor="middle" font-size="15" font-weight="900" fill="#5B21B6">${isImmersion ? 'POLYRIBOSOME COMPLEX (POLYSOMES)' : 'PHỨC HỆ POLYRIBOSOME (POLYSOMES)'}</text>

          <!-- mRNA long curved strand -->
          <path d="M50,180 Q250,110 450,180 T810,180" stroke="#F59E0B" stroke-width="6" fill="none"/>
          <text x="35" y="185" font-size="13" font-weight="900" fill="#D97706">5′</text>
          <text x="825" y="185" font-size="13" font-weight="900" fill="#D97706">3′</text>

          <!-- Ribosome 1 (early) -->
          <g transform="translate(180, 135)">
            <ellipse cx="0" cy="0" rx="35" ry="24" fill="#6366F1"/>
            <ellipse cx="0" cy="22" rx="28" ry="12" fill="#3B82F6"/>
            <!-- short chain -->
            <circle cx="0" cy="-28" r="6" fill="#EC4899"/>
          </g>

          <!-- Ribosome 2 (mid-early) -->
          <g transform="translate(320, 150)">
            <ellipse cx="0" cy="0" rx="35" ry="24" fill="#6366F1"/>
            <ellipse cx="0" cy="22" rx="28" ry="12" fill="#3B82F6"/>
            <!-- medium chain -->
            <circle cx="0" cy="-28" r="6" fill="#EC4899"/>
            <circle cx="0" cy="-40" r="6" fill="#F43F5E"/>
          </g>

          <!-- Ribosome 3 (mid-late) -->
          <g transform="translate(480, 160)">
            <ellipse cx="0" cy="0" rx="35" ry="24" fill="#6366F1"/>
            <ellipse cx="0" cy="22" rx="28" ry="12" fill="#3B82F6"/>
            <!-- longer chain -->
            <circle cx="0" cy="-28" r="6" fill="#EC4899"/>
            <circle cx="0" cy="-40" r="6" fill="#F43F5E"/>
            <circle cx="0" cy="-52" r="6" fill="#FB7185"/>
          </g>

          <!-- Ribosome 4 (near end - longest chain) -->
          <g transform="translate(660, 165)">
            <ellipse cx="0" cy="0" rx="35" ry="24" fill="#6366F1"/>
            <ellipse cx="0" cy="22" rx="28" ry="12" fill="#3B82F6"/>
            <!-- longest chain -->
            <circle cx="0" cy="-28" r="6" fill="#EC4899"/>
            <circle cx="0" cy="-40" r="6" fill="#F43F5E"/>
            <circle cx="0" cy="-52" r="6" fill="#FB7185"/>
            <circle cx="0" cy="-64" r="6" fill="#34D399"/>
            <circle cx="0" cy="-76" r="6" fill="#60A5FA"/>
            <text x="0" y="-88" text-anchor="middle" font-size="9" font-weight="900" fill="#6D28D9">${isImmersion ? 'Longest Chain' : 'Chuỗi dài nhất'}</text>
          </g>

          <text x="430" y="285" text-anchor="middle" font-size="12" font-weight="700" fill="#4C1D95">
            ${isImmersion ? 'Toward the 3′ end, polypeptide chains grow progressively longer; multiple identical chains produced on 1 mRNA.' : 'Càng về phía đầu 3′, chuỗi polypeptide càng dài; nhiều chuỗi cùng được tạo ra trên 1 mRNA.'}
          </text>
        </svg>
      `;
    }
  }

  function attachStage4Events() {
    var root = document.getElementById('translation-stage4-root');
    if (!root) return;

    var stepTabs = root.querySelectorAll('.btn-stg4-step-tab');
    stepTabs.forEach(function(tab) {
      tab.addEventListener('click', function(e) {
        var num = parseInt(e.currentTarget.getAttribute('data-step-num'), 10);
        currentStage4Step = num;
        rerenderStage4();
      });
    });

    var btnPrev = root.querySelector('#btn-stg4-prev');
    if (btnPrev) {
      btnPrev.addEventListener('click', function() {
        if (currentStage4Step > 1) {
          currentStage4Step--;
          rerenderStage4();
        }
      });
    }

    var btnNext = root.querySelector('#btn-stg4-next');
    if (btnNext) {
      btnNext.addEventListener('click', function() {
        if (currentStage4Step < 5) {
          currentStage4Step++;
          rerenderStage4();
        }
      });
    }
  }

  function rerenderStage4() {
    var root = document.getElementById('translation-stage4-root');
    if (root) {
      root.outerHTML = renderStage4Visual('translation');
      attachStage4Events();
      return;
    }
    var stageContent = document.querySelector('.mechanism-visual-wrap') || document.querySelector('.stage-body-content');
    if (stageContent) {
      stageContent.innerHTML = renderStage4Visual('translation');
      attachStage4Events();
    }
  }

  // ==========================================================================
  // 4. BIOLEXICON: 17 DEDICATED TERM VISUAL ILLUSTRATIONS
  // ==========================================================================
  function renderTermVisual(termId) {
    var rawMode = (getLearningMode() || '').toLowerCase();
    var showVi = rawMode !== 'immersion';
    switch (termId) {
      case 'translation':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F8FAFC"/>
            <rect x="20" y="95" width="200" height="10" rx="3" fill="#F59E0B"/>
            <ellipse cx="120" cy="65" rx="55" ry="30" fill="#4F46E5"/>
            <ellipse cx="120" cy="110" rx="45" ry="16" fill="#3B82F6"/>
            <circle cx="120" cy="30" r="7" fill="#EC4899"/>
            <circle cx="120" cy="15" r="7" fill="#F43F5E"/>
            <text x="120" y="145" text-anchor="middle" font-size="10" font-weight="800" fill="#1E293B">Translation${showVi ? ' (Dịch mã)' : ''}</text>
          </svg>
        `;
      case 'ribosome':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#EEF2FF"/>
            <ellipse cx="120" cy="60" rx="60" ry="35" fill="#4F46E5"/>
            <text x="120" y="65" text-anchor="middle" font-size="10" font-weight="800" fill="#FFFFFF">60S / 50S${showVi ? ' (Lớn)' : ' (Large)'}</text>
            <ellipse cx="120" cy="115" rx="50" ry="20" fill="#3B82F6"/>
            <text x="120" y="120" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">40S / 30S${showVi ? ' (Nhỏ)' : ' (Small)'}</text>
            <text x="120" y="150" text-anchor="middle" font-size="10" font-weight="800" fill="#3730A3">Ribosome</text>
          </svg>
        `;
      case 'smallSubunit':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#EFF6FF"/>
            <ellipse cx="120" cy="75" rx="70" ry="25" fill="#3B82F6"/>
            <rect x="20" y="65" width="200" height="8" rx="2" fill="#F59E0B"/>
            <text x="120" y="80" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">Small Subunit${showVi ? ' (Tiểu phần nhỏ)' : ''}</text>
            <text x="120" y="130" text-anchor="middle" font-size="9.5" fill="#1E40AF">${showVi ? 'Định vị đầu 5′ mRNA tại AUG' : 'Positions 5′ end of mRNA at AUG'}</text>
          </svg>
        `;
      case 'largeSubunit':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#EEF2FF"/>
            <ellipse cx="120" cy="70" rx="75" ry="40" fill="#4F46E5"/>
            <rect x="65" y="60" width="30" height="35" rx="3" fill="#FFFFFF" opacity="0.2"/>
            <text x="80" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#C7D2FE">E</text>
            <rect x="105" y="55" width="30" height="40" rx="3" fill="#FDE047" opacity="0.3"/>
            <text x="120" y="80" text-anchor="middle" font-size="11" font-weight="900" fill="#FDE047">P</text>
            <rect x="145" y="60" width="30" height="35" rx="3" fill="#FFFFFF" opacity="0.2"/>
            <text x="160" y="80" text-anchor="middle" font-size="10" font-weight="800" fill="#C7D2FE">A</text>
            <text x="120" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="#3730A3">Large Subunit${showVi ? ' (Tiểu phần lớn)' : ''}</text>
          </svg>
        `;
      case 'aSite':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F8FAFC"/>
            <rect x="70" y="30" width="100" height="80" rx="8" fill="#1E1B4B" stroke="#2563EB" stroke-width="2"/>
            <text x="120" y="65" text-anchor="middle" font-size="18" font-weight="900" fill="#93C5FD">A SITE</text>
            <text x="120" y="85" text-anchor="middle" font-size="9" fill="#E0E7FF">Aminoacyl Site</text>
            <text x="120" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#1E293B">${showVi ? 'Vị trí tiếp nhận aminoacyl-tRNA' : 'Aminoacyl-tRNA binding site'}</text>
          </svg>
        `;
      case 'pSite':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F8FAFC"/>
            <rect x="70" y="30" width="100" height="80" rx="8" fill="#1E1B4B" stroke="#FDE047" stroke-width="2.5"/>
            <text x="120" y="65" text-anchor="middle" font-size="18" font-weight="900" fill="#FDE047">P SITE</text>
            <text x="120" y="85" text-anchor="middle" font-size="9" fill="#FEF08A">Peptidyl Site</text>
            <text x="120" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#1E293B">${showVi ? 'Vị trí mang chuỗi peptidyl-tRNA' : 'Peptidyl-tRNA holding site'}</text>
          </svg>
        `;
      case 'eSite':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F8FAFC"/>
            <rect x="70" y="30" width="100" height="80" rx="8" fill="#1E1B4B" stroke="#94A3B8" stroke-width="1.5"/>
            <text x="120" y="65" text-anchor="middle" font-size="18" font-weight="900" fill="#C7D2FE">E SITE</text>
            <text x="120" y="85" text-anchor="middle" font-size="9" fill="#E0E7FF">Exit Site${showVi ? ' (Lối ra)' : ''}</text>
            <text x="120" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="#1E293B">${showVi ? 'Nơi tRNA rỗng rời ribosome' : 'Deacylated tRNA exit location'}</text>
          </svg>
        `;
      case 'mrna':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FFFBEB"/>
            <rect x="20" y="70" width="200" height="16" rx="4" fill="#F59E0B"/>
            <text x="35" y="83" font-size="10" font-weight="900" fill="#FFFFFF">5′</text>
            <text x="205" y="83" text-anchor="end" font-size="10" font-weight="900" fill="#FFFFFF">3′</text>
            <text x="120" y="82" text-anchor="middle" font-size="9" font-weight="800" fill="#FFFFFF">AUG - UUU - GGU - UAA</text>
            <text x="120" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#92400E">${showVi ? 'mRNA: Mang bản sao mã di truyền' : 'mRNA: Encodes genetic instructions'}</text>
          </svg>
        `;
      case 'trna':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#ECFDF5"/>
            <path d="M110,120 L110,60 L130,60 L130,120 Z" fill="#10B981"/>
            <circle cx="120" cy="40" r="14" fill="#EC4899"/>
            <text x="120" y="44" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">a.a</text>
            <rect x="100" y="120" width="40" height="15" rx="3" fill="#047857"/>
            <text x="120" y="131" text-anchor="middle" font-size="8" font-weight="800" fill="#FFFFFF">Anticodon</text>
            <text x="120" y="152" text-anchor="middle" font-size="9.5" font-weight="800" fill="#065F46">${showVi ? 'tRNA vận chuyển amino acid' : 'tRNA transfers amino acids'}</text>
          </svg>
        `;
      case 'anticodon':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F0FDF4"/>
            <rect x="70" y="30" width="100" height="30" rx="5" fill="#059669"/>
            <text x="120" y="50" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">3′–UAC–5′</text>
            <text x="120" y="75" text-anchor="middle" font-size="10" font-weight="700" fill="#059669">Anticodon (tRNA)</text>
            <line x1="120" y1="80" x2="120" y2="95" stroke="#059669" stroke-width="2" stroke-dasharray="2,2"/>
            <rect x="70" y="100" width="100" height="30" rx="5" fill="#F59E0B"/>
            <text x="120" y="120" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">5′–AUG–3′</text>
            <text x="120" y="145" text-anchor="middle" font-size="10" font-weight="700" fill="#D97706">Codon (mRNA)</text>
          </svg>
        `;
      case 'startCodon':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FFFBEB"/>
            <rect x="50" y="45" width="140" height="45" rx="8" fill="#F59E0B" stroke="#D97706" stroke-width="2"/>
            <text x="120" y="74" text-anchor="middle" font-size="18" font-weight="900" fill="#FFFFFF">5′–AUG–3′</text>
            <text x="120" y="115" text-anchor="middle" font-size="10" font-weight="800" fill="#92400E">${showVi ? 'Codon Mở Đầu (Start Codon)' : 'Start Codon (AUG)'}</text>
            <text x="120" y="135" text-anchor="middle" font-size="9" fill="#B45309">${showVi ? 'Mã hóa cho Methionine (Met)' : 'Codes for Methionine (Met)'}</text>
          </svg>
        `;
      case 'stopCodon':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FEF2F2"/>
            <rect x="30" y="45" width="180" height="45" rx="8" fill="#EF4444" stroke="#DC2626" stroke-width="2"/>
            <text x="120" y="74" text-anchor="middle" font-size="15" font-weight="900" fill="#FFFFFF">UAA · UAG · UGA</text>
            <text x="120" y="115" text-anchor="middle" font-size="10" font-weight="800" fill="#991B1B">${showVi ? 'Codon Kết Thúc (Stop Codons)' : 'Stop Codons (UAA, UAG, UGA)'}</text>
            <text x="120" y="135" text-anchor="middle" font-size="9" fill="#B91C1C">${showVi ? 'Không mã hóa amino acid' : 'Do not code for any amino acid'}</text>
          </svg>
        `;
      case 'aminoacylTrna':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#ECFDF5"/>
            <circle cx="120" cy="35" r="14" fill="#F43F5E"/>
            <text x="120" y="39" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">a.a</text>
            <line x1="120" y1="49" x2="120" y2="60" stroke="#059669" stroke-width="3"/>
            <rect x="110" y="60" width="20" height="50" rx="4" fill="#10B981"/>
            <text x="120" y="140" text-anchor="middle" font-size="10" font-weight="800" fill="#065F46">Aminoacyl-tRNA${showVi ? ' (Phức hợp aa-tRNA)' : ' (Charged tRNA)'}</text>
          </svg>
        `;
      case 'peptideBond':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FDF2F8"/>
            <circle cx="70" cy="65" r="22" fill="#EC4899"/>
            <text x="70" y="70" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">Met</text>
            <rect x="94" y="61" width="52" height="8" rx="3" fill="#DB2777"/>
            <circle cx="170" cy="65" r="22" fill="#F43F5E"/>
            <text x="170" y="70" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">Phe</text>
            <text x="120" y="100" text-anchor="middle" font-size="9.5" font-weight="900" fill="#BE185D">–CO–NH–</text>
            <text x="120" y="135" text-anchor="middle" font-size="10" font-weight="800" fill="#9D174D">${showVi ? 'Liên kết Peptide' : 'Peptide Bond'}</text>
          </svg>
        `;
      case 'translocation':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#EFF6FF"/>
            <rect x="30" y="70" width="180" height="16" rx="4" fill="#F59E0B"/>
            <path d="M90,40 L150,40" stroke="#2563EB" stroke-width="4" marker-end="url(#arrow)"/>
            <text x="120" y="30" text-anchor="middle" font-size="10" font-weight="900" fill="#2563EB">5′ → 3′ (1 Codon)</text>
            <text x="120" y="120" text-anchor="middle" font-size="10" font-weight="800" fill="#1E40AF">Translocation${showVi ? ' (Sự chuyển vị)' : ''}</text>
            <text x="120" y="140" text-anchor="middle" font-size="9" fill="#3B82F6">${showVi ? 'Ribosome dịch 1 bộ ba trên mRNA' : 'Ribosome shifts 1 codon along mRNA'}</text>
          </svg>
        `;
      case 'releaseFactor':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FEF2F2"/>
            <ellipse cx="120" cy="65" rx="45" ry="25" fill="#EF4444"/>
            <text x="120" y="70" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">Release Factor</text>
            <text x="120" y="125" text-anchor="middle" font-size="10" font-weight="800" fill="#991B1B">${showVi ? 'Yếu tố giải phóng' : 'Termination Factor'}</text>
            <text x="120" y="142" text-anchor="middle" font-size="9" fill="#B91C1C">${showVi ? 'Gắn vào vị trí A khi gặp codon dừng' : 'Binds A site upon reaching stop codon'}</text>
          </svg>
        `;
      case 'polysome':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F5F3FF"/>
            <path d="M20,95 Q120,60 220,95" stroke="#F59E0B" stroke-width="4" fill="none"/>
            <circle cx="65" cy="80" r="14" fill="#6366F1"/>
            <circle cx="120" cy="72" r="14" fill="#6366F1"/>
            <circle cx="175" cy="80" r="14" fill="#6366F1"/>
            <text x="120" y="130" text-anchor="middle" font-size="10" font-weight="800" fill="#5B21B6">Polyribosome (Polysome)</text>
            <text x="120" y="148" text-anchor="middle" font-size="9" fill="#6D28D9">${showVi ? 'Nhiều ribosome trượt cùng lúc' : 'Multiple ribosomes translating simultaneously'}</text>
          </svg>
        `;
      case 'codon':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FFFBEB"/>
            <rect x="20" y="60" width="200" height="24" rx="4" fill="#F59E0B"/>
            <text x="30" y="76" font-size="10" font-weight="900" fill="#FFFFFF">5′</text>
            <text x="210" y="76" text-anchor="end" font-size="10" font-weight="900" fill="#FFFFFF">3′</text>
            <rect x="75" y="55" width="90" height="34" rx="6" fill="#1E293B" stroke="#FDE047" stroke-width="2"/>
            <text x="120" y="77" text-anchor="middle" font-size="13" font-weight="900" fill="#FDE047">AUG</text>
            <text x="120" y="120" text-anchor="middle" font-size="10.5" font-weight="800" fill="#92400E">Codon${showVi ? ' (Bộ ba mã hóa trên mRNA)' : ' (mRNA Triplet)'}</text>
            <text x="120" y="138" text-anchor="middle" font-size="9" fill="#B45309">${showVi ? 'Mỗi codon quy định 1 amino acid' : 'Each codon specifies 1 amino acid'}</text>
          </svg>
        `;
      case 'aminoAcid':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#FDF2F8"/>
            <circle cx="120" cy="55" r="28" fill="#EC4899" stroke="#BE185D" stroke-width="2"/>
            <text x="120" y="60" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">R–CH(NH₂)COOH</text>
            <text x="120" y="115" text-anchor="middle" font-size="10.5" font-weight="800" fill="#9D174D">Amino acid${showVi ? ' (Đơn phân protein)' : ''}</text>
            <text x="120" y="135" text-anchor="middle" font-size="9" fill="#BE185D">${showVi ? '20 loại amino acid chuẩn cấu tạo nên protein' : '20 standard building blocks of proteins'}</text>
          </svg>
        `;
      case 'initiatorTRNA':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#ECFDF5"/>
            <!-- 3D tRNA stem -->
            <path d="M110,115 C110,75 115,65 115,50 C115,40 125,40 125,50 C125,65 130,75 130,115 Z" fill="#10B981" stroke="#047857" stroke-width="1.5"/>
            <!-- Met Ball -->
            <circle cx="120" cy="30" r="14" fill="#EC4899" stroke="#DB2777" stroke-width="2"/>
            <text x="120" y="34" text-anchor="middle" font-size="9.5" font-weight="900" fill="#FFFFFF">Met</text>
            <!-- Anticodon Loop -->
            <rect x="95" y="115" width="50" height="16" rx="4" fill="#047857"/>
            <text x="120" y="127" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">3′–UAC–5′</text>
            <text x="120" y="148" text-anchor="middle" font-size="10" font-weight="800" fill="#065F46">${showVi ? 'tRNA Mở đầu (Khớp với AUG)' : 'Initiator tRNA (Base-pairs with AUG)'}</text>
          </svg>
        `;
      case 'polypeptide':
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F0FDF4"/>
            <!-- Chain of amino acids -->
            <circle cx="50" cy="65" r="14" fill="#EC4899"/>
            <text x="50" y="69" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">Met</text>
            <line x1="64" y1="65" x2="82" y2="65" stroke="#DB2777" stroke-width="3"/>
            <circle cx="96" cy="65" r="14" fill="#F43F5E"/>
            <text x="96" y="69" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">Phe</text>
            <line x1="110" y1="65" x2="128" y2="65" stroke="#DB2777" stroke-width="3"/>
            <circle cx="142" cy="65" r="14" fill="#8B5CF6"/>
            <text x="142" y="69" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">Gly</text>
            <line x1="156" y1="65" x2="174" y2="65" stroke="#DB2777" stroke-width="3"/>
            <circle cx="188" cy="65" r="14" fill="#10B981"/>
            <text x="188" y="69" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">Ala</text>
            <text x="120" y="115" text-anchor="middle" font-size="10.5" font-weight="800" fill="#166534">${showVi ? 'Chuỗi Polypeptide' : 'Polypeptide Chain'}</text>
            <text x="120" y="135" text-anchor="middle" font-size="9" fill="#15803D">${showVi ? 'Chuỗi các amino acid liên kết bằng liên kết peptide' : 'Linear chain of amino acids linked by peptide bonds'}</text>
          </svg>
        `;
      default:
        return `
          <svg viewBox="0 0 240 160" width="100%" height="auto">
            <rect width="240" height="160" rx="8" fill="#F8FAFC"/>
            <text x="120" y="85" text-anchor="middle" font-size="11" font-weight="700" fill="#64748B">${termId}</text>
          </svg>
        `;
    }
  }

  // Register Visuals package
  var TranslationVisuals = {
    renderHeroVisual: renderHeroVisual,
    renderDiscoverVisual: renderDiscoverVisual,
    renderStage3Visual: renderStage3Visual,
    renderStage4Visual: renderStage4Visual,
    renderMechanism1: renderStage3Visual,
    renderMechanism2: renderStage4Visual,
    attachStage4Events: attachStage4Events,
    attachEvents: function(viewKey) {
      if (viewKey === 'elongation' || viewKey === 'stage4') {
        attachStage4Events();
      }
    },
    renderTermVisual: renderTermVisual
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeTranslationVisuals = TranslationVisuals;
    window.BIOBRIDGE_TOPIC_TRANSLATION_VISUALS = TranslationVisuals;
  }
})();
