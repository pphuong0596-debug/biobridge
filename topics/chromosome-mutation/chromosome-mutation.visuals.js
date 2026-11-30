// ==========================================================================
// BIOBRIDGE — TOPIC 9: CHROMOSOME MUTATION (ĐỘT BIẾN NHIỄM SẮC THỂ)
// VISUAL ENGINE & 2.5D SCIENTIFIC SCHEMATICS
// Canonical 8-Stage Architecture | Anti-Overlap Contract Compliant
// Stage 1 (Discover), Stage 3 (Structural), Stage 4 (Numerical), Stage 2 (BioLexicon 18 Terms)
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'chromosome-mutation';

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

  function wrapSvg(svgContent, caption) {
    return `
      <div class="term-schematic-wrap" style="width:100%; display:flex; flex-direction:column; align-items:center;">
        <svg viewBox="0 0 460 180" width="100%" height="180" style="max-height:180px; border-radius:10px; background:#0F172A; border:1px solid #334155;" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <filter id="chrmut-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="3" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
            <linearGradient id="cm-chr-blue" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#3B82F6"/>
              <stop offset="50%" stop-color="#60A5FA"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="cm-chr-pink" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#EC4899"/>
              <stop offset="50%" stop-color="#F472B6"/>
              <stop offset="100%" stop-color="#BE185D"/>
            </linearGradient>
            <linearGradient id="cm-chr-orange" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#F59E0B"/>
              <stop offset="50%" stop-color="#FBBF24"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
            <linearGradient id="cm-chr-green" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#10B981"/>
              <stop offset="50%" stop-color="#34D399"/>
              <stop offset="100%" stop-color="#047857"/>
            </linearGradient>
            <linearGradient id="cm-chr-purple" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#8B5CF6"/>
              <stop offset="50%" stop-color="#A78BFA"/>
              <stop offset="100%" stop-color="#6D28D9"/>
            </linearGradient>
          </defs>
          ${svgContent}
        </svg>
        ${caption ? `<div class="term-schematic-caption" style="margin-top:8px; font-size:12px; color:#94A3B8; text-align:center;">${caption}</div>` : ''}
      </div>
    `;
  }

  var ChromosomeMutationVisuals = {
    renderHeroVisual: function() {
      var showVi = getLearningMode() !== 'immersion';
      return `
        <svg class="stage-hero-svg" viewBox="0 0 540 220" width="100%" height="220" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <linearGradient id="hero-bg-mut" x1="0" y1="0" x2="540" y2="220" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#1E1035"/>
              <stop offset="50%" stop-color="#2D124D"/>
              <stop offset="100%" stop-color="#0F081D"/>
            </linearGradient>
            <radialGradient id="hero-glow-mut" cx="270" cy="110" r="140" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#EC4899" stop-opacity="0.35"/>
              <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="540" height="220" rx="14" fill="url(#hero-bg-mut)"/>
          <circle cx="270" cy="110" r="130" fill="url(#hero-glow-mut)"/>

          <!-- Left: Structural Mutation (Break & Translocation) -->
          <g transform="translate(60, 25)">
            <text x="70" y="20" fill="#F472B6" font-size="13" font-weight="800" text-anchor="middle">STRUCTURAL MUTATIONS</text>
            <text x="70" y="36" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? 'Đột biến cấu trúc (Đứt gãy & Nối lại)' : 'Breakage & Rejoining'}</text>
            <!-- Normal Chromosome -->
            <rect x="25" y="55" width="16" height="110" rx="8" fill="#3B82F6" stroke="#93C5FD" stroke-width="1.5"/>
            <circle cx="33" cy="100" r="4.5" fill="#1E293B" stroke="#60A5FA" stroke-width="2"/>
            <rect x="26" y="65" width="14" height="10" fill="#EF4444"/>
            <text x="33" y="180" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">Wild-type</text>

            <!-- Arrow -->
            <path d="M 52 105 L 76 105" stroke="#F472B6" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arrow)"/>
            <text x="64" y="98" fill="#F472B6" font-size="10" font-weight="700" text-anchor="middle">Break</text>

            <!-- Recombined Chromosome with segment exchange -->
            <rect x="88" y="55" width="16" height="85" rx="8" fill="#3B82F6" stroke="#93C5FD" stroke-width="1.5"/>
            <circle cx="96" cy="90" r="4.5" fill="#1E293B" stroke="#60A5FA" stroke-width="2"/>
            <rect x="88" y="142" width="16" height="26" rx="4" fill="#10B981" stroke="#6EE7B7" stroke-width="1.5"/>
            <text x="96" y="180" fill="#F472B6" font-size="11" font-weight="700" text-anchor="middle">Translocated</text>
          </g>

          <!-- Divider -->
          <line x1="270" y1="30" x2="270" y2="190" stroke="#475569" stroke-width="1.5" stroke-dasharray="4,4"/>

          <!-- Right: Numerical Mutation (Aneuploidy: Trisomy 2n+1) -->
          <g transform="translate(320, 25)">
            <text x="80" y="20" fill="#A78BFA" font-size="13" font-weight="800" text-anchor="middle">NUMERICAL MUTATIONS</text>
            <text x="80" y="36" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? 'Đột biến số lượng (Lệch bội & Đa bội)' : 'Aneuploidy & Polyploidy'}</text>
            <!-- Trisomy 3 chromosomes set -->
            <g transform="translate(15, 55)">
              <rect x="10" y="0" width="14" height="95" rx="7" fill="#8B5CF6" stroke="#C4B5FD" stroke-width="1.5"/>
              <circle cx="17" cy="45" r="4" fill="#1E293B" stroke="#DDD6FE" stroke-width="1.5"/>
              <rect x="38" y="0" width="14" height="95" rx="7" fill="#8B5CF6" stroke="#C4B5FD" stroke-width="1.5"/>
              <circle cx="45" cy="45" r="4" fill="#1E293B" stroke="#DDD6FE" stroke-width="1.5"/>
              <rect x="66" y="0" width="14" height="95" rx="7" fill="#EC4899" stroke="#FBCFE8" stroke-width="2"/>
              <circle cx="73" cy="45" r="4" fill="#1E293B" stroke="#F472B6" stroke-width="1.5"/>
              <text x="45" y="112" fill="#FDE047" font-size="12" font-weight="800" text-anchor="middle">Trisomy (2n + 1)</text>
              <text x="45" y="127" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? 'Thể ba (Hội chứng Down)' : 'Trisomy 21 (Down Syndrome)'}</text>
            </g>
          </g>
        </svg>
      `;
    },

    renderDiscoverVisual: function(modeOrTopic) {
      var rawMode = (typeof modeOrTopic === 'string' && (modeOrTopic === 'immersion' || modeOrTopic === 'bridge' || modeOrTopic === 'scaffold'))
        ? modeOrTopic
        : getLearningMode();
      var isImmersion = (rawMode || '').toLowerCase() === 'immersion';
      return `
        <svg class="stage-discover-svg" viewBox="0 0 340 280" width="100%" height="280" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" style="display:block; margin:0 auto; background:linear-gradient(145deg, #180D2E 0%, #2A1147 60%, #120724 100%); border-radius:12px; border:1px solid #4C1D95; box-shadow:0 8px 24px rgba(0,0,0,0.35);">
          <defs>
            <radialGradient id="disc-glow-mut" cx="170" cy="140" r="120" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stop-color="#D946EF" stop-opacity="0.28"/>
              <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
            </radialGradient>
          </defs>
          <rect width="340" height="280" rx="12" fill="none"/>
          <circle cx="170" cy="140" r="110" fill="url(#disc-glow-mut)"/>

          <!-- Header badge -->
          <rect x="40" y="14" width="260" height="28" rx="14" fill="#2E1065" stroke="#7C3AED" stroke-width="1.5"/>
          <text x="170" y="32.5" fill="#F5D0FE" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">CHROMOSOME MUTATION TAXONOMY</text>

          <!-- Top Section: Structural Rearrangement -->
          <g transform="translate(20, 52)">
            <rect x="0" y="0" width="300" height="96" rx="8" fill="#1E1B4B" stroke="#4338CA" stroke-width="1.2"/>
            <text x="12" y="18" fill="#A5B4FC" font-size="11.5" font-weight="800">${isImmersion ? '1. STRUCTURAL VARIATION:' : '1. STRUCTURAL (Đột biến cấu trúc):'}</text>
            
            <!-- Segment ABCD -->
            <g transform="translate(18, 30)">
              <text x="35" y="12" fill="#E2E8F0" font-size="11" font-weight="700" text-anchor="middle">Standard [A-B-C-D]</text>
              <rect x="0" y="18" width="18" height="18" rx="3" fill="#3B82F6"/>
              <text x="9" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">A</text>
              <rect x="18" y="18" width="18" height="18" rx="3" fill="#60A5FA"/>
              <text x="27" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">B</text>
              <rect x="36" y="18" width="18" height="18" rx="3" fill="#F59E0B"/>
              <text x="45" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">C</text>
              <rect x="54" y="18" width="18" height="18" rx="3" fill="#10B981"/>
              <text x="63" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">D</text>
            </g>

            <path d="M 108 55 L 132 55" stroke="#F472B6" stroke-width="2"/>
            <polygon points="135,55 128,51 128,59" fill="#F472B6"/>

            <!-- Inversion [A-C-B-D] -->
            <g transform="translate(145, 30)">
              <text x="65" y="12" fill="#F472B6" font-size="11" font-weight="800" text-anchor="middle">Inversion [A-C-B-D]</text>
              <rect x="15" y="18" width="18" height="18" rx="3" fill="#3B82F6"/>
              <text x="24" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">A</text>
              <rect x="33" y="18" width="18" height="18" rx="3" fill="#F59E0B" stroke="#FDE047" stroke-width="1.5"/>
              <text x="42" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">C</text>
              <rect x="51" y="18" width="18" height="18" rx="3" fill="#60A5FA" stroke="#FDE047" stroke-width="1.5"/>
              <text x="60" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">B</text>
              <rect x="69" y="18" width="18" height="18" rx="3" fill="#10B981"/>
              <text x="78" y="31" fill="#FFF" font-size="10" font-weight="800" text-anchor="middle">D</text>
              <text x="60" y="55" fill="#FEF08A" font-size="10.5" font-weight="700" text-anchor="middle">Reversed 180°</text>
            </g>
            <text x="150" y="86" fill="#94A3B8" font-size="10.5" text-anchor="middle">${isImmersion ? 'Deletion, Duplication, Inversion, Translocation' : 'Mất đoạn, Lặp đoạn, Đảo đoạn, Chuyển đoạn'}</text>
          </g>

          <!-- Bottom Section: Numerical Mutation -->
          <g transform="translate(20, 158)">
            <rect x="0" y="0" width="300" height="110" rx="8" fill="#31103F" stroke="#831843" stroke-width="1.2"/>
            <text x="12" y="18" fill="#F472B6" font-size="11.5" font-weight="800">${isImmersion ? '2. NUMERICAL VARIATION:' : '2. NUMERICAL (Đột biến số lượng):'}</text>

            <g transform="translate(18, 30)">
              <!-- Normal Diploid 2n -->
              <g transform="translate(10, 0)">
                <rect x="0" y="0" width="12" height="42" rx="6" fill="#60A5FA"/>
                <rect x="16" y="0" width="12" height="42" rx="6" fill="#60A5FA"/>
                <text x="14" y="56" fill="#93C5FD" font-size="11" font-weight="700" text-anchor="middle">${isImmersion ? '2n (Diploid)' : '2n (Lưỡng bội)'}</text>
              </g>

              <!-- Trisomy 2n+1 -->
              <g transform="translate(100, 0)">
                <rect x="0" y="0" width="12" height="42" rx="6" fill="#EC4899"/>
                <rect x="15" y="0" width="12" height="42" rx="6" fill="#EC4899"/>
                <rect x="30" y="0" width="12" height="42" rx="6" fill="#F43F5E" stroke="#FEF08A" stroke-width="1.5"/>
                <text x="21" y="56" fill="#F472B6" font-size="11" font-weight="800" text-anchor="middle">${isImmersion ? '2n + 1 (Trisomy)' : '2n + 1 (Thể ba)'}</text>
              </g>

              <!-- Monosomy 2n-1 -->
              <g transform="translate(195, 0)">
                <rect x="6" y="0" width="12" height="42" rx="6" fill="#A855F7"/>
                <rect x="22" y="0" width="12" height="42" rx="6" fill="none" stroke="#64748B" stroke-dasharray="2,2"/>
                <text x="20" y="56" fill="#C084FC" font-size="11" font-weight="800" text-anchor="middle">${isImmersion ? '2n - 1 (Monosomy)' : '2n - 1 (Thể một)'}</text>
              </g>
            </g>
            <text x="150" y="100" fill="#CBD5E1" font-size="10.5" text-anchor="middle">${isImmersion ? 'Aneuploidy & Polyploidy (3n, 4n)' : 'Lệch bội (Aneuploidy) & Đa bội (Polyploidy 3n, 4n)'}</text>
          </g>
        </svg>
      `;
    },

    renderStage3Visual: function(modeOrTopic) {
      var rawMode = (typeof modeOrTopic === 'string' && (modeOrTopic === 'immersion' || modeOrTopic === 'bridge' || modeOrTopic === 'scaffold'))
        ? modeOrTopic
        : getLearningMode();
      var isImmersion = (rawMode || '').toLowerCase() === 'immersion';
      var isBridge = (rawMode || '').toLowerCase() === 'bridge';

      return `
        <div class="stage-mechanism-container" style="display:flex; flex-direction:column; gap:20px; box-sizing:border-box;">
          <div class="mechanism-header" style="background:#1E1B4B; padding:16px 20px; border-radius:12px; border-left:5px solid #8B5CF6;">
            <h3 style="margin:0 0 6px 0; font-size:18px; color:#EDE9FE;">
              ${isImmersion ? 'Stage 3: The 4 Types of Structural Chromosome Mutations' : (isBridge ? 'Stage 3: 4 Dạng đột biến cấu trúc nhiễm sắc thể (Structural Mutations)' : 'Stage 3: Structural Chromosome Mutations (Đột biến cấu trúc)')}
            </h3>
            <p style="margin:0; font-size:13.5px; line-height:1.5; color:#C7D2FE;">
              ${isImmersion ? 'Caused by double-strand chromosome breaks followed by erroneous cellular rejoining (NHEJ) or unequal crossing over between homologs.' : (isBridge ? 'Phát sinh do đứt gãy vật lý nhiễm sắc thể kèm theo nối lại sai sót hoặc trao đổi chéo không cân giữa các chromatid.' : 'Phát sinh do đứt gãy nhiễm sắc thể và nối lại bất thường, làm thay đổi cấu trúc hiển vi và trật tự phân bố gene.')}
            </p>
          </div>

          <!-- 4 Cards Grid with anti-collision flex -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(260px, 1fr)); gap:18px;">
            
            <!-- Card 1: Deletion -->
            <div class="mutation-type-card" style="display:flex; flex-direction:column; justify-content:flex-start; height:100%; min-height:410px; background:#18181B; border:1px solid #EF4444; border-radius:10px; padding:16px; box-sizing:border-box;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
                <span style="background:#EF4444; color:#FFF; font-weight:800; font-size:12px; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center;">1</span>
                <strong style="color:#FCA5A5; font-size:15px;">${isImmersion ? 'DELETION' : 'DELETION (MẤT ĐOẠN)'}</strong>
              </div>
              <svg viewBox="0 0 240 100" style="width:100%; height:100px; max-height:100px; display:block; margin-bottom:12px; flex-shrink:0;">
                <rect width="240" height="100" rx="6" fill="#09090B"/>
                <text x="12" y="24" fill="#94A3B8" font-size="11">Standard:</text>
                <rect x="70" y="12" width="22" height="16" fill="#3B82F6"/><text x="81" y="24" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="94" y="12" width="22" height="16" fill="#EF4444"/><text x="105" y="24" fill="#FFF" font-size="10" text-anchor="middle">B</text>
                <rect x="118" y="12" width="22" height="16" fill="#10B981"/><text x="129" y="24" fill="#FFF" font-size="10" text-anchor="middle">C</text>
                <rect x="142" y="12" width="22" height="16" fill="#F59E0B"/><text x="153" y="24" fill="#FFF" font-size="10" text-anchor="middle">D</text>

                <path d="M 120 40 L 120 54" stroke="#EF4444" stroke-width="2" marker-end="url(#arrow)"/>

                <text x="12" y="78" fill="#F87171" font-size="11">Deleted B:</text>
                <rect x="70" y="66" width="22" height="16" fill="#3B82F6"/><text x="81" y="78" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="94" y="66" width="22" height="16" fill="#10B981"/><text x="105" y="78" fill="#FFF" font-size="10" text-anchor="middle">C</text>
                <rect x="118" y="66" width="22" height="16" fill="#F59E0B"/><text x="129" y="78" fill="#FFF" font-size="10" text-anchor="middle">D</text>
                <rect x="144" y="66" width="22" height="16" fill="none" stroke="#EF4444" stroke-dasharray="2,2"/><text x="155" y="78" fill="#EF4444" font-size="9" text-anchor="middle">Loss</text>
              </svg>
              <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:12.5px; color:#E4E4E7;">
                <li>${isImmersion ? 'Loss of terminal or interstitial chromosome segment.' : (isBridge ? 'Mất một đoạn NST (đoàn mút hoặc đoạn giữa), làm giảm số lượng gene.' : 'Mất một đoạn NST mang gene.')}</li>
                <li>${isImmersion ? 'Often lethal or severely harmful due to gene loss.' : (isBridge ? 'Thường gây chết hoặc giảm sức sống do mất gene thiết yếu.' : 'Làm giảm sức sống hoặc gây chết.')}</li>
                <li>${isImmersion ? 'Example: Cri-du-chat syndrome (deletion of chromosome 5 short arm 5p-).' : (isBridge ? 'Ví dụ: Hội chứng tiếng mèo kêu do mất đoạn cánh ngắn NST số 5.' : 'Ví dụ: Mất đoạn cánh ngắn NST 5 gây tiếng mèo kêu.')}</li>
              </ul>
            </div>

            <!-- Card 2: Duplication -->
            <div class="mutation-type-card" style="display:flex; flex-direction:column; justify-content:flex-start; height:100%; min-height:410px; background:#18181B; border:1px solid #F59E0B; border-radius:10px; padding:16px; box-sizing:border-box;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
                <span style="background:#F59E0B; color:#000; font-weight:800; font-size:12px; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center;">2</span>
                <strong style="color:#FDE68A; font-size:15px;">${isImmersion ? 'DUPLICATION' : 'DUPLICATION (LẶP ĐOẠN)'}</strong>
              </div>
              <svg viewBox="0 0 240 100" style="width:100%; height:100px; max-height:100px; display:block; margin-bottom:12px; flex-shrink:0;">
                <rect width="240" height="100" rx="6" fill="#09090B"/>
                <text x="12" y="24" fill="#94A3B8" font-size="11">Standard:</text>
                <rect x="70" y="12" width="22" height="16" fill="#3B82F6"/><text x="81" y="24" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="94" y="12" width="22" height="16" fill="#F59E0B"/><text x="105" y="24" fill="#000" font-size="10" text-anchor="middle">B</text>
                <rect x="118" y="12" width="22" height="16" fill="#10B981"/><text x="129" y="24" fill="#FFF" font-size="10" text-anchor="middle">C</text>

                <path d="M 120 40 L 120 54" stroke="#F59E0B" stroke-width="2"/>

                <text x="12" y="78" fill="#FCD34D" font-size="11">Duplicated B:</text>
                <rect x="70" y="66" width="22" height="16" fill="#3B82F6"/><text x="81" y="78" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="94" y="66" width="22" height="16" fill="#F59E0B"/><text x="105" y="78" fill="#000" font-size="10" text-anchor="middle">B</text>
                <rect x="118" y="66" width="22" height="16" fill="#F59E0B" stroke="#FFF" stroke-width="1.2"/><text x="129" y="78" fill="#000" font-size="10" text-anchor="middle">B</text>
                <rect x="142" y="66" width="22" height="16" fill="#10B981"/><text x="153" y="78" fill="#FFF" font-size="10" text-anchor="middle">C</text>
              </svg>
              <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:12.5px; color:#E4E4E7;">
                <li>${isImmersion ? 'Repeats a segment one or more times on the same chromosome.' : (isBridge ? 'Một đoạn NST được lặp lại 1 hay nhiều lần, làm tăng số lượng bản sao gene.' : 'Lặp lại một đoạn NST làm tăng bản sao gene.')}</li>
                <li>${isImmersion ? 'Alters gene dosage; provides redundant genetic material for evolution.' : (isBridge ? 'Làm mất cân bằng liều lượng gene nhưng là nguồn nguyên liệu cho tiến hóa.' : 'Cung cấp nguyên liệu cho tiến hóa gene mới.')}</li>
                <li>${isImmersion ? 'Example: Bar eye mutation in Drosophila (duplicated 16A region narrows eye).' : (isBridge ? 'Ví dụ: Đột biến mắt dẹt ở ruồi giấm do lặp đoạn 16A trên NST X.' : 'Ví dụ: Lặp đoạn làm mắt lồi thành mắt dẹt ở ruồi giấm.')}</li>
              </ul>
            </div>

            <!-- Card 3: Inversion -->
            <div class="mutation-type-card" style="display:flex; flex-direction:column; justify-content:flex-start; height:100%; min-height:410px; background:#18181B; border:1px solid #A855F7; border-radius:10px; padding:16px; box-sizing:border-box;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
                <span style="background:#A855F7; color:#FFF; font-weight:800; font-size:12px; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center;">3</span>
                <strong style="color:#E9D5FF; font-size:15px;">${isImmersion ? 'INVERSION' : 'INVERSION (ĐẢO ĐOẠN)'}</strong>
              </div>
              <svg viewBox="0 0 240 100" style="width:100%; height:100px; max-height:100px; display:block; margin-bottom:12px; flex-shrink:0;">
                <rect width="240" height="100" rx="6" fill="#09090B"/>
                <text x="12" y="24" fill="#94A3B8" font-size="11">Standard:</text>
                <rect x="70" y="12" width="22" height="16" fill="#3B82F6"/><text x="81" y="24" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="94" y="12" width="22" height="16" fill="#EC4899"/><text x="105" y="24" fill="#FFF" font-size="10" text-anchor="middle">B</text>
                <rect x="118" y="12" width="22" height="16" fill="#8B5CF6"/><text x="129" y="24" fill="#FFF" font-size="10" text-anchor="middle">C</text>
                <rect x="142" y="12" width="22" height="16" fill="#10B981"/><text x="153" y="24" fill="#FFF" font-size="10" text-anchor="middle">D</text>

                <path d="M 120 40 L 120 54" stroke="#A855F7" stroke-width="2"/>

                <text x="12" y="78" fill="#D8B4FE" font-size="11">Inverted BC:</text>
                <rect x="70" y="66" width="22" height="16" fill="#3B82F6"/><text x="81" y="78" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="94" y="66" width="22" height="16" fill="#8B5CF6" stroke="#FEF08A" stroke-width="1.2"/><text x="105" y="78" fill="#FFF" font-size="10" text-anchor="middle">C</text>
                <rect x="118" y="66" width="22" height="16" fill="#EC4899" stroke="#FEF08A" stroke-width="1.2"/><text x="129" y="78" fill="#FFF" font-size="10" text-anchor="middle">B</text>
                <rect x="142" y="66" width="22" height="16" fill="#10B981"/><text x="153" y="78" fill="#FFF" font-size="10" text-anchor="middle">D</text>
              </svg>
              <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:12.5px; color:#E4E4E7;">
                <li>${isImmersion ? 'Breaks at 2 loci, rotates 180 degrees, and reinserts into same chromosome.' : (isBridge ? 'Đoạn NST bị đứt tại 2 điểm, quay ngược 180° rồi hàn gắn lại vào vị trí cũ.' : 'Một đoạn đứt ra quay 180 độ rồi gắn lại.')}</li>
                <li>${isImmersion ? 'Preserves total gene count; may cause position effects or breakpoint disruption.' : (isBridge ? 'Không làm mất hay thêm gene; tạo đa dạng di truyền giữa các nòi.' : 'Không thay đổi số lượng gene, làm đổi trật tự gene.')}</li>
                <li>${isImmersion ? 'Paracentric (excludes centromere) vs Pericentric (includes centromere).' : (isBridge ? 'Phân loại: Đảo đoạn ngoài tâm động vs Đảo đoạn chứa tâm động.' : 'Gồm đảo đoạn ngoài tâm và đảo đoạn chứa tâm.')}</li>
              </ul>
            </div>

            <!-- Card 4: Translocation -->
            <div class="mutation-type-card" style="display:flex; flex-direction:column; justify-content:flex-start; height:100%; min-height:410px; background:#18181B; border:1px solid #10B981; border-radius:10px; padding:16px; box-sizing:border-box;">
              <div style="display:flex; align-items:center; gap:8px; margin-bottom:10px;">
                <span style="background:#10B981; color:#000; font-weight:800; font-size:12px; border-radius:50%; width:24px; height:24px; display:flex; align-items:center; justify-content:center;">4</span>
                <strong style="color:#A7F3D0; font-size:15px;">${isImmersion ? 'TRANSLOCATION' : 'TRANSLOCATION (CHUYỂN ĐOẠN)'}</strong>
              </div>
              <svg viewBox="0 0 240 100" style="width:100%; height:100px; max-height:100px; display:block; margin-bottom:12px; flex-shrink:0;">
                <rect width="240" height="100" rx="6" fill="#09090B"/>
                <text x="12" y="24" fill="#94A3B8" font-size="11">Chr 1 (A-B) & Chr 2 (M-N):</text>
                <rect x="70" y="12" width="24" height="16" fill="#3B82F6"/><text x="82" y="24" fill="#FFF" font-size="10" text-anchor="middle">AB</text>
                <rect x="105" y="12" width="24" height="16" fill="#10B981"/><text x="117" y="24" fill="#000" font-size="10" text-anchor="middle">MN</text>

                <path d="M 97 38 L 97 54" stroke="#10B981" stroke-width="2"/>

                <text x="12" y="78" fill="#6EE7B7" font-size="11">Reciprocal Swap:</text>
                <rect x="70" y="66" width="24" height="16" fill="#3B82F6"/><text x="82" y="78" fill="#FFF" font-size="10" text-anchor="middle">A</text>
                <rect x="84" y="66" width="16" height="16" fill="#10B981"/><text x="92" y="78" fill="#000" font-size="10" text-anchor="middle">N</text>
                <rect x="110" y="66" width="24" height="16" fill="#10B981"/><text x="122" y="78" fill="#000" font-size="10" text-anchor="middle">M</text>
                <rect x="124" y="66" width="16" height="16" fill="#3B82F6"/><text x="132" y="78" fill="#FFF" font-size="10" text-anchor="middle">B</text>
              </svg>
              <ul style="flex-grow:1; margin:0; padding-left:18px; line-height:1.55; font-size:12.5px; color:#E4E4E7;">
                <li>${isImmersion ? 'Transfer of segment to a NON-HOMOLOGOUS chromosome or different position.' : (isBridge ? 'Chuyển một đoạn NST sang NST KHÔNG TƯƠNG ĐỒNG hoặc vị trí khác trên cùng NST.' : 'Chuyển đoạn giữa các NST không tương đồng.')}</li>
                <li>${isImmersion ? 'Reciprocal (mutual exchange) vs Non-reciprocal (one-way transfer).' : (isBridge ? 'Gồm chuyển đoạn tương hỗ (trao đổi 2 chiều) và không tương hỗ (1 chiều).' : 'Gồm chuyển đoạn tương hỗ và không tương hỗ.')}</li>
                <li>${isImmersion ? 'Example: Philadelphia chromosome t(9;22) causes chronic myeloid leukemia (CML).' : (isBridge ? 'Ví dụ: Chuyển đoạn giữa NST 9 và 22 tạo NST Philadelphia gây ung thư máu ác tính.' : 'Ví dụ: Chuyển đoạn t(9;22) gây ung thư máu.')}</li>
              </ul>
            </div>

          </div>

          <!-- Bottom Critical Callout -->
          <div style="clear:both; margin-top:20px; background:#1C1917; border-left:4px solid #F59E0B; padding:14px 18px; border-radius:8px;">
            <strong style="color:#FDE047; font-size:13.5px;">💡 ${isImmersion ? 'CRITICAL DISTINCTION: TRANSLOCATION VS CROSSING OVER' : (isBridge ? 'QUY TẮC PHÂN BIỆT: CHUYỂN ĐOẠN VS TRAO ĐỔI CHÉO' : 'LƯU Ý QUAN TRỌNG: CHUYỂN ĐOẠN VS TRAO ĐỔI CHÉO')}</strong>
            <p style="margin:6px 0 0 0; font-size:13px; line-height:1.5; color:#E2E8F0;">
              ${isImmersion ? 'Crossing over occurs exclusively between HOMOLOGOUS chromosomes during Meiosis I and is normal. Translocation occurs between NON-HOMOLOGOUS chromosomes and is a mutation.' : (isBridge ? 'Trao đổi chéo diễn ra bình thường giữa 2 chromatid của CẶP TƯƠNG ĐỒNG ở kì đầu giảm phân I. Chuyển đoạn là đột biến diễn ra giữa 2 NHIỄM SẮC THỂ KHÔNG TƯƠNG ĐỒNG.' : 'Trao đổi chéo xảy ra giữa các NST tương đồng; Chuyển đoạn xảy ra giữa các NST không tương đồng.')}
            </p>
          </div>
        </div>
      `;
    },

    renderStage4Visual: function(modeOrTopic) {
      var rawMode = (typeof modeOrTopic === 'string' && (modeOrTopic === 'immersion' || modeOrTopic === 'bridge' || modeOrTopic === 'scaffold'))
        ? modeOrTopic
        : getLearningMode();
      var isImmersion = (rawMode || '').toLowerCase() === 'immersion';
      var isBridge = (rawMode || '').toLowerCase() === 'bridge';

      return `
        <div class="stage-mechanism-container" style="display:flex; flex-direction:column; gap:20px; box-sizing:border-box;">
          <div class="mechanism-header" style="background:#31103F; padding:16px 20px; border-radius:12px; border-left:5px solid #EC4899;">
            <h3 style="margin:0 0 6px 0; font-size:18px; color:#FDF2F8;">
              ${isImmersion ? 'Stage 4: Numerical Mutations — Aneuploidy & Polyploidy' : (isBridge ? 'Stage 4: Đột biến số lượng nhiễm sắc thể — Lệch bội & Đa bội' : 'Stage 4: Numerical Mutations (Đột biến số lượng)')}
            </h3>
            <p style="margin:0; font-size:13.5px; line-height:1.5; color:#FBCFE8;">
              ${isImmersion ? 'Numerical mutations change the chromosome count: aneuploidy alters specific individual pairs (2n±1), whereas polyploidy multiplies entire chromosome sets (3n, 4n).' : (isBridge ? 'Đột biến số lượng làm thay đổi số chiếc NST: lệch bội thay đổi ở 1 hoặc vài cặp (2n±1), còn đa bội nhân lên nguyên bộ (3n, 4n, 6n).' : 'Biến đổi số lượng gồm lệch bội (2n±1, 2n±2) và đa bội (3n, 4n).')}
            </p>
          </div>

          <!-- Section 1: Aneuploidy Mechanisms -->
          <div style="background:#18181B; border:1px solid #701A75; border-radius:10px; padding:18px;">
            <h4 style="margin:0 0 12px 0; color:#F472B6; font-size:15px;">
              ${isImmersion ? '1. Aneuploidy & Nondisjunction Mechanisms' : '1. Đột biến Lệch bội & Cơ chế Không phân li'}
            </h4>
            
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
              <!-- Meiosis I Nondisjunction -->
              <div style="background:#26102F; border:1px solid #A21CAF; border-radius:8px; padding:14px;">
                <strong style="color:#F5D0FE; font-size:13.5px;">${isImmersion ? 'Nondisjunction in Meiosis I' : 'Không phân li trong Giảm phân I'}</strong>
                <p style="font-size:12.5px; color:#E2E8F0; margin:6px 0 10px 0;">
                  ${isImmersion ? 'Homologous pair fails to separate. Both homologs enter one daughter cell.' : 'Cặp NST tương đồng không phân li, cùng đi về một cực tế bào.'}
                </p>
                <div style="background:#0F0615; padding:10px; border-radius:6px; font-family:monospace; font-size:12px; color:#FDE047;">
                  Result: 100% Abnormal Gametes<br/>
                  • 2 gametes: (n + 1) [50%]<br/>
                  • 2 gametes: (n − 1) [50%]
                </div>
              </div>

              <!-- Meiosis II Nondisjunction -->
              <div style="background:#1E1B4B; border:1px solid #4338CA; border-radius:8px; padding:14px;">
                <strong style="color:#C7D2FE; font-size:13.5px;">${isImmersion ? 'Nondisjunction in Meiosis II' : 'Không phân li trong Giảm phân II'}</strong>
                <p style="font-size:12.5px; color:#E2E8F0; margin:6px 0 10px 0;">
                  ${isImmersion ? 'Meiosis I separates normally; sister chromatids fail in one secondary cell.' : 'Giảm phân I bình thường; 1 cặp chromatid không phân li ở giảm phân II.'}
                </p>
                <div style="background:#09091A; padding:10px; border-radius:6px; font-family:monospace; font-size:12px; color:#38BDF8;">
                  Result: 50% Normal, 50% Abnormal<br/>
                  • 2 gametes: (n) [50% normal]<br/>
                  • 1 gamete: (n + 1) [25%]<br/>
                  • 1 gamete: (n − 1) [25%]
                </div>
              </div>
            </div>

            <!-- Common Human Syndromes -->
            <div style="margin-top:14px; background:#0F172A; border-radius:8px; padding:12px;">
              <strong style="color:#93C5FD; font-size:13px;">${isImmersion ? 'Key Human Syndromes:' : 'Các hội chứng lệch bội phổ biến ở người:'}</strong>
              <div style="display:flex; flex-wrap:wrap; gap:12px; margin-top:8px; font-size:12.5px; color:#CBD5E1;">
                <span style="background:#1E293B; padding:4px 10px; border-radius:4px; border:1px solid #334155;">
                  <strong>Down:</strong> 2n + 1 (Trisomy 21 = 47)
                </span>
                <span style="background:#1E293B; padding:4px 10px; border-radius:4px; border:1px solid #334155;">
                  <strong>Turner:</strong> 2n − 1 (Monosomy X / XO = 45)
                </span>
                <span style="background:#1E293B; padding:4px 10px; border-radius:4px; border:1px solid #334155;">
                  <strong>Klinefelter:</strong> 2n + 1 (XXY = 47)
                </span>
                <span style="background:#1E293B; padding:4px 10px; border-radius:4px; border:1px solid #334155;">
                  <strong>Edwards:</strong> 2n + 1 (Trisomy 18)
                </span>
              </div>
            </div>
          </div>

          <!-- Section 2: Polyploidy & Colchicine -->
          <div style="background:#18181B; border:1px solid #059669; border-radius:10px; padding:18px;">
            <h4 style="margin:0 0 12px 0; color:#34D399; font-size:15px;">
              ${isImmersion ? '2. Polyploidy & Colchicine Mechanism' : '2. Đột biến Đa bội & Cơ chế tác động của Colchicine'}
            </h4>
            <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(280px, 1fr)); gap:16px;">
              <!-- Autopolyploidy -->
              <div style="background:#06281D; border:1px solid #059669; border-radius:8px; padding:14px;">
                <strong style="color:#6EE7B7; font-size:13.5px;">${isImmersion ? 'Autopolyploidy' : 'Tự đa bội (Nhân bội cùng loài)'}</strong>
                <p style="font-size:12.5px; color:#E2E8F0; margin:6px 0 0 0; line-height:1.5;">
                  ${isImmersion ? 'Multiplication of chromosome sets from the same species (3n, 4n). Odd polyploids (3n) are sterile and seedless (e.g., seedless watermelon, bananas).' : 'Nhân bội các bộ NST của cùng một loài. Thể đa bội lẻ (3n) bất thụ tạo quả không hạt (dưa hấu 3n, chuối nhà 3n).'}
                </p>
              </div>

              <!-- Allopolyploidy -->
              <div style="background:#0F2936; border:1px solid #0284C7; border-radius:8px; padding:14px;">
                <strong style="color:#7DD3FC; font-size:13.5px;">${isImmersion ? 'Allopolyploidy (Amphidiploid)' : 'Dị đa bội (Lai xa & Đa bội hóa)'}</strong>
                <p style="font-size:12.5px; color:#E2E8F0; margin:6px 0 0 0; line-height:1.5;">
                  ${isImmersion ? 'Interspecific hybridization followed by chromosome doubling (amphidiploid: 2nA + 2nB). Modern bread wheat (Triticum aestivum) is an allohexaploid (6n).' : 'Lai xa giữa 2 loài kèm đa bội hóa tạo thể song nhị bội (2nA + 2nB). Ví dụ: Lúa mì hiện đại là thể dị lục bội (6n = 42).'}
                </p>
              </div>
            </div>

            <!-- Colchicine Mechanism Callout -->
            <div style="margin-top:14px; background:#042F2E; border-left:4px solid #14B8A6; padding:12px 16px; border-radius:6px;">
              <strong style="color:#5EEAD4; font-size:13px;">🔬 ${isImmersion ? 'HOW COLCHICINE INDUCES POLYPLOIDY' : 'CƠ CHẾ ĐA BỘI HÓA CỦA COLCHICINE'}</strong>
              <p style="margin:4px 0 0 0; font-size:12.5px; line-height:1.5; color:#CCFBF1;">
                ${isImmersion ? 'Colchicine binds tubulin and prevents mitotic spindle assembly. Chromosomes replicate in S phase but cannot segregate to opposite poles in Anaphase, doubling the genome (2n → 4n).' : 'Colchicine liên kết tubulin và ức chế sự hình thành thoi vô sắc. DNA vẫn nhân đôi ở pha S nhưng các chromatid không thể phân li ở kì sau, dẫn đến bộ NST nhân đôi (2n → 4n).'}
              </p>
            </div>
          </div>
        </div>
      `;
    },

    renderTermVisual: function(termKey, mode) {
      var key = String(termKey || '').toLowerCase().replace(/[^a-z0-9]/g, '');
      var rawMode = (typeof mode === 'string' && (mode === 'immersion' || mode === 'bridge' || mode === 'scaffold')) ? mode : getLearningMode();
      var showVi = (rawMode || '').toLowerCase() !== 'immersion';

      switch (key) {
        case 'chromosomemutation':
          return wrapSvg(`
            <rect x="20" y="25" width="420" height="130" rx="8" fill="#1E1B4B" stroke="#4338CA" stroke-width="1.5"/>
            <text x="230" y="48" fill="#F472B6" font-size="14" font-weight="800" text-anchor="middle">${showVi ? 'CHROMOSOME MUTATIONS (ĐỘT BIẾN NST)' : 'CHROMOSOME MUTATIONS'}</text>
            <line x1="230" y1="58" x2="230" y2="145" stroke="#475569" stroke-width="1.5" stroke-dasharray="3,3"/>
            <!-- Left: Structural -->
            <g transform="translate(40, 68)">
              <rect x="0" y="0" width="160" height="70" rx="6" fill="#2E1065"/>
              <text x="80" y="24" fill="#C4B5FD" font-size="12" font-weight="800" text-anchor="middle">STRUCTURAL</text>
              <text x="80" y="42" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? 'Đứt gãy & Nối lại' : 'Breakage & Rejoining'}</text>
              <text x="80" y="58" fill="#F472B6" font-size="11" text-anchor="middle">${showVi ? 'Mất, Lặp, Đảo, Chuyển' : 'Del, Dup, Inv, Trans'}</text>
            </g>
            <!-- Right: Numerical -->
            <g transform="translate(260, 68)">
              <rect x="0" y="0" width="160" height="70" rx="6" fill="#3B0764"/>
              <text x="80" y="24" fill="#F472B6" font-size="12" font-weight="800" text-anchor="middle">NUMERICAL</text>
              <text x="80" y="42" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? 'Lệch bội (2n±1, 2n±2)' : 'Aneuploidy (2n±1, 2n±2)'}</text>
              <text x="80" y="58" fill="#38BDF8" font-size="11" text-anchor="middle">${showVi ? 'Đa bội (3n, 4n, 6n)' : 'Polyploidy (3n, 4n, 6n)'}</text>
            </g>
          `, 'Chromosome Mutation: Structural rearrangements and numerical genome variations.');

        case 'structuralmutation':
          return wrapSvg(`
            <rect x="40" y="20" width="380" height="140" rx="8" fill="#1E1035" stroke="#7C3AED" stroke-width="1.2"/>
            <text x="230" y="42" fill="#E9D5FF" font-size="13" font-weight="800" text-anchor="middle">STRUCTURAL CHROMOSOME REARRANGEMENT</text>
            <g transform="translate(60, 60)">
              <rect x="0" y="0" width="70" height="30" rx="4" fill="#EF4444"/><text x="35" y="19" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">Deletion</text>
              <rect x="80" y="0" width="70" height="30" rx="4" fill="#F59E0B"/><text x="115" y="19" fill="#000" font-size="11" font-weight="700" text-anchor="middle">Duplication</text>
              <rect x="160" y="0" width="70" height="30" rx="4" fill="#8B5CF6"/><text x="195" y="19" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">Inversion</text>
              <rect x="240" y="0" width="80" height="30" rx="4" fill="#10B981"/><text x="280" y="19" fill="#000" font-size="11" font-weight="700" text-anchor="middle">Translocation</text>
            </g>
            <text x="230" y="125" fill="#94A3B8" font-size="12" text-anchor="middle">Changes gene order, orientation, or copy number; chromosome count remains 2n.</text>
          `, 'Structural Mutation: Deletion, Duplication, Inversion, and Translocation.');

        case 'deletion':
          return wrapSvg(`
            <g transform="translate(50, 40)">
              <text x="12" y="20" fill="#94A3B8" font-size="12" font-weight="700">Before:</text>
              <rect x="80" y="6" width="30" height="22" fill="#3B82F6"/><text x="95" y="21" fill="#FFF" font-size="11" text-anchor="middle">A</text>
              <rect x="115" y="6" width="30" height="22" fill="#EF4444"/><text x="130" y="21" fill="#FFF" font-size="11" text-anchor="middle">B</text>
              <rect x="150" y="6" width="30" height="22" fill="#10B981"/><text x="165" y="21" fill="#FFF" font-size="11" text-anchor="middle">C</text>
              <rect x="185" y="6" width="30" height="22" fill="#F59E0B"/><text x="200" y="21" fill="#FFF" font-size="11" text-anchor="middle">D</text>

              <!-- Break -->
              <path d="M 130 35 L 130 50" stroke="#EF4444" stroke-width="2"/>
              <text x="240" y="46" fill="#F87171" font-size="12" font-weight="700">Segment B Lost</text>

              <text x="12" y="75" fill="#F87171" font-size="12" font-weight="700">After:</text>
              <rect x="80" y="60" width="30" height="22" fill="#3B82F6"/><text x="95" y="75" fill="#FFF" font-size="11" text-anchor="middle">A</text>
              <rect x="115" y="60" width="30" height="22" fill="#10B981"/><text x="130" y="75" fill="#FFF" font-size="11" text-anchor="middle">C</text>
              <rect x="150" y="60" width="30" height="22" fill="#F59E0B"/><text x="165" y="75" fill="#FFF" font-size="11" text-anchor="middle">D</text>
              <rect x="185" y="60" width="30" height="22" fill="none" stroke="#EF4444" stroke-dasharray="3,3"/><text x="200" y="75" fill="#EF4444" font-size="10" text-anchor="middle">Loss</text>
            </g>
          `, 'Deletion: Loss of chromosome segment carrying gene B.');

        case 'duplication':
          return wrapSvg(`
            <g transform="translate(50, 40)">
              <text x="12" y="20" fill="#94A3B8" font-size="12" font-weight="700">Standard:</text>
              <rect x="90" y="6" width="30" height="22" fill="#3B82F6"/><text x="105" y="21" fill="#FFF" font-size="11" text-anchor="middle">A</text>
              <rect x="125" y="6" width="30" height="22" fill="#F59E0B"/><text x="140" y="21" fill="#000" font-size="11" text-anchor="middle">B</text>
              <rect x="160" y="6" width="30" height="22" fill="#10B981"/><text x="175" y="21" fill="#FFF" font-size="11" text-anchor="middle">C</text>

              <path d="M 140 35 L 140 50" stroke="#F59E0B" stroke-width="2"/>
              <text x="235" y="46" fill="#FCD34D" font-size="12" font-weight="700">Segment B Duplicated</text>

              <text x="12" y="75" fill="#FDE68A" font-size="12" font-weight="700">Duplicated:</text>
              <rect x="90" y="60" width="30" height="22" fill="#3B82F6"/><text x="105" y="75" fill="#FFF" font-size="11" text-anchor="middle">A</text>
              <rect x="125" y="60" width="30" height="22" fill="#F59E0B"/><text x="140" y="75" fill="#000" font-size="11" text-anchor="middle">B</text>
              <rect x="160" y="60" width="30" height="22" fill="#F59E0B" stroke="#FFF" stroke-width="1.5"/><text x="175" y="75" fill="#000" font-size="11" text-anchor="middle">B</text>
              <rect x="195" y="60" width="30" height="22" fill="#10B981"/><text x="210" y="75" fill="#FFF" font-size="11" text-anchor="middle">C</text>
            </g>
          `, 'Duplication: Segment B repeated, increasing gene dosage.');

        case 'inversion':
          return wrapSvg(`
            <g transform="translate(40, 35)">
              <text x="10" y="20" fill="#94A3B8" font-size="12" font-weight="700">Standard:</text>
              <rect x="80" y="6" width="28" height="22" fill="#3B82F6"/><text x="94" y="21" fill="#FFF" font-size="11" text-anchor="middle">A</text>
              <rect x="112" y="6" width="28" height="22" fill="#EC4899"/><text x="126" y="21" fill="#FFF" font-size="11" text-anchor="middle">B</text>
              <rect x="144" y="6" width="28" height="22" fill="#8B5CF6"/><text x="158" y="21" fill="#FFF" font-size="11" text-anchor="middle">C</text>
              <rect x="176" y="6" width="28" height="22" fill="#10B981"/><text x="190" y="21" fill="#FFF" font-size="11" text-anchor="middle">D</text>

              <path d="M 136 38 C 136 50, 150 50, 150 38" fill="none" stroke="#FDE047" stroke-width="2"/>
              <text x="245" y="44" fill="#FDE047" font-size="12" font-weight="700">180° Inversion (BC → CB)</text>

              <text x="10" y="78" fill="#E9D5FF" font-size="12" font-weight="700">Inverted:</text>
              <rect x="80" y="64" width="28" height="22" fill="#3B82F6"/><text x="94" y="79" fill="#FFF" font-size="11" text-anchor="middle">A</text>
              <rect x="112" y="64" width="28" height="22" fill="#8B5CF6" stroke="#FEF08A" stroke-width="1.2"/><text x="126" y="79" fill="#FFF" font-size="11" text-anchor="middle">C</text>
              <rect x="144" y="64" width="28" height="22" fill="#EC4899" stroke="#FEF08A" stroke-width="1.2"/><text x="158" y="79" fill="#FFF" font-size="11" text-anchor="middle">B</text>
              <rect x="176" y="64" width="28" height="22" fill="#10B981"/><text x="190" y="79" fill="#FFF" font-size="11" text-anchor="middle">D</text>
            </g>
          `, 'Inversion: Two chromosome breaks, internal segment flips 180° and rejoins.');

        case 'translocation':
          return wrapSvg(`
            <g transform="translate(30, 30)">
              <text x="10" y="20" fill="#93C5FD" font-size="12" font-weight="700">Non-homolog 1 (Blue):</text>
              <rect x="170" y="6" width="40" height="20" fill="#3B82F6"/><text x="190" y="20" fill="#FFF" font-size="11" text-anchor="middle">AB</text>
              <rect x="215" y="6" width="30" height="20" fill="#60A5FA"/><text x="230" y="20" fill="#000" font-size="11" text-anchor="middle">C</text>

              <text x="10" y="55" fill="#6EE7B7" font-size="12" font-weight="700">Non-homolog 2 (Green):</text>
              <rect x="170" y="42" width="40" height="20" fill="#10B981"/><text x="190" y="56" fill="#000" font-size="11" text-anchor="middle">MN</text>
              <rect x="215" y="42" width="30" height="20" fill="#34D399"/><text x="230" y="56" fill="#000" font-size="11" text-anchor="middle">P</text>

              <text x="280" y="40" fill="#F472B6" font-size="12" font-weight="700">⇄ Reciprocal Swap</text>

              <text x="10" y="90" fill="#FDE047" font-size="12" font-weight="700">Translocated Products:</text>
              <rect x="170" y="76" width="40" height="20" fill="#3B82F6"/><text x="190" y="90" fill="#FFF" font-size="11" text-anchor="middle">AB</text>
              <rect x="215" y="76" width="30" height="20" fill="#34D399" stroke="#FFF" stroke-width="1.2"/><text x="230" y="90" fill="#000" font-size="11" text-anchor="middle">P</text>
              <rect x="260" y="76" width="40" height="20" fill="#10B981"/><text x="280" y="90" fill="#000" font-size="11" text-anchor="middle">MN</text>
              <rect x="305" y="76" width="30" height="20" fill="#60A5FA" stroke="#FFF" stroke-width="1.2"/><text x="320" y="90" fill="#000" font-size="11" text-anchor="middle">C</text>
            </g>
          `, 'Translocation: Exchange of segments between non-homologous chromosomes.');

        case 'chromosomebreak':
          return wrapSvg(`
            <g transform="translate(60, 45)">
              <rect x="30" y="20" width="100" height="24" rx="6" fill="#3B82F6"/>
              <text x="80" y="36" fill="#FFF" font-size="12" font-weight="700" text-anchor="middle">Chromatin Axis</text>

              <!-- Break line -->
              <path d="M 140 10 L 148 24 L 142 38 L 150 54" stroke="#EF4444" stroke-width="3" fill="none"/>
              <text x="145" y="74" fill="#F87171" font-size="12" font-weight="800" text-anchor="middle">⚡ Double-Strand Break</text>

              <rect x="160" y="20" width="100" height="24" rx="6" fill="#3B82F6"/>
              <text x="210" y="36" fill="#FFF" font-size="12" font-weight="700" text-anchor="middle">Broken Fragment</text>
            </g>
          `, 'Chromosome Break: Physical rupture of DNA phosphodiester backbones.');

        case 'abnormalrejoining':
          return wrapSvg(`
            <g transform="translate(50, 40)">
              <rect x="20" y="15" width="80" height="24" rx="4" fill="#3B82F6"/><text x="60" y="31" fill="#FFF" font-size="11" text-anchor="middle">Frag 1</text>
              <rect x="110" y="15" width="80" height="24" rx="4" fill="#EC4899"/><text x="150" y="31" fill="#FFF" font-size="11" text-anchor="middle">Frag 2 (Wrong)</text>

              <path d="M 100 27 L 110 27" stroke="#FDE047" stroke-width="4"/>
              <text x="230" y="32" fill="#FDE047" font-size="12" font-weight="800">Erroneous Ligation</text>
              <text x="170" y="70" fill="#94A3B8" font-size="12" text-anchor="middle">Cellular repair (NHEJ) fuses incorrect broken ends together.</text>
            </g>
          `, 'Abnormal Rejoining: Erroneous enzymatic ligation creating rearrangements.');

        case 'numericalmutation':
          return wrapSvg(`
            <g transform="translate(40, 30)">
              <rect x="20" y="10" width="340" height="100" rx="8" fill="#18181B" stroke="#A855F7" stroke-width="1.2"/>
              <text x="190" y="34" fill="#E9D5FF" font-size="13" font-weight="800" text-anchor="middle">NUMERICAL CHROMOSOME MUTATIONS</text>
              <g transform="translate(30, 48)">
                <rect x="0" y="0" width="140" height="50" rx="4" fill="#3B0764"/>
                <text x="70" y="20" fill="#F472B6" font-size="12" font-weight="800" text-anchor="middle">${showVi ? 'Aneuploidy (Lệch bội)' : 'Aneuploidy (2n±1)'}</text>
                <text x="70" y="38" fill="#CBD5E1" font-size="11" text-anchor="middle">2n + 1, 2n − 1, 2n − 2</text>
              </g>
              <g transform="translate(190, 48)">
                <rect x="0" y="0" width="140" height="50" rx="4" fill="#064E3B"/>
                <text x="70" y="20" fill="#34D399" font-size="12" font-weight="800" text-anchor="middle">${showVi ? 'Polyploidy (Đa bội)' : 'Polyploidy (3n, 4n)'}</text>
                <text x="70" y="38" fill="#CBD5E1" font-size="11" text-anchor="middle">3n, 4n, 6n,...</text>
              </g>
            </g>
          `, 'Numerical Mutation: Aneuploidy (individual pairs) and Polyploidy (entire sets).');

        case 'aneuploidy':
          return wrapSvg(`
            <g transform="translate(50, 40)">
              <!-- Pair 1 Normal -->
              <rect x="20" y="10" width="14" height="60" rx="7" fill="#60A5FA"/>
              <rect x="38" y="10" width="14" height="60" rx="7" fill="#60A5FA"/>
              <text x="36" y="85" fill="#93C5FD" font-size="11" text-anchor="middle">Pair 1 (2)</text>

              <!-- Pair 2 Mutated Trisomy -->
              <rect x="100" y="10" width="14" height="60" rx="7" fill="#EC4899"/>
              <rect x="118" y="10" width="14" height="60" rx="7" fill="#EC4899"/>
              <rect x="136" y="10" width="14" height="60" rx="7" fill="#F43F5E" stroke="#FEF08A" stroke-width="1.5"/>
              <text x="127" y="85" fill="#F472B6" font-size="11" font-weight="800" text-anchor="middle">Pair 2 (3 = 2n+1)</text>

              <text x="260" y="45" fill="#FDE047" font-size="13" font-weight="800">${showVi ? 'Aneuploidy (Lệch bội)' : 'Aneuploidy (2n ± 1)'}</text>
              <text x="260" y="65" fill="#CBD5E1" font-size="11.5">Alters single specific pairs,</text>
              <text x="260" y="80" fill="#CBD5E1" font-size="11.5">leaving other pairs diploid.</text>
            </g>
          `, 'Aneuploidy: Condition altering chromosome count in specific pairs (e.g. 2n+1).');

        case 'trisomy':
          return wrapSvg(`
            <g transform="translate(60, 35)">
              <rect x="40" y="15" width="16" height="70" rx="8" fill="#EC4899"/>
              <rect x="64" y="15" width="16" height="70" rx="8" fill="#EC4899"/>
              <rect x="88" y="15" width="16" height="70" rx="8" fill="#F43F5E" stroke="#FEF08A" stroke-width="1.5"/>
              <text x="72" y="105" fill="#F472B6" font-size="13" font-weight="800" text-anchor="middle">Trisomy (2n + 1)</text>

              <g transform="translate(140, 25)">
                <text x="0" y="15" fill="#FEF08A" font-size="13" font-weight="800">Three Chromosomes in One Pair</text>
                <text x="0" y="35" fill="#E2E8F0" font-size="12">• Down syndrome: Trisomy 21 (47, XX/XY)</text>
                <text x="0" y="52" fill="#E2E8F0" font-size="12">• Klinefelter: 47, XXY</text>
                <text x="0" y="69" fill="#E2E8F0" font-size="12">• Edwards: Trisomy 18 (47, +18)</text>
              </g>
            </g>
          `, 'Trisomy (2n + 1): Three copies of a specific chromosome in diploid cell.');

        case 'monosomy':
          return wrapSvg(`
            <g transform="translate(60, 35)">
              <rect x="40" y="15" width="16" height="70" rx="8" fill="#A855F7"/>
              <rect x="64" y="15" width="16" height="70" rx="8" fill="none" stroke="#64748B" stroke-dasharray="3,3"/>
              <text x="60" y="105" fill="#C084FC" font-size="13" font-weight="800" text-anchor="middle">Monosomy (2n − 1)</text>

              <g transform="translate(140, 25)">
                <text x="0" y="15" fill="#C084FC" font-size="13" font-weight="800">Only One Chromosome Present</text>
                <text x="0" y="35" fill="#E2E8F0" font-size="12">• Turner syndrome: 45, XO (female)</text>
                <text x="0" y="52" fill="#E2E8F0" font-size="12">• Autosomal monosomies are embryonic lethal.</text>
              </g>
            </g>
          `, 'Monosomy (2n − 1): Diploid cell missing one homolog of a pair (e.g. Turner 45,XO).');

        case 'nullisomy':
          return wrapSvg(`
            <g transform="translate(60, 40)">
              <rect x="40" y="15" width="16" height="60" rx="8" fill="none" stroke="#EF4444" stroke-dasharray="3,3"/>
              <rect x="64" y="15" width="16" height="60" rx="8" fill="none" stroke="#EF4444" stroke-dasharray="3,3"/>
              <text x="60" y="95" fill="#EF4444" font-size="13" font-weight="800" text-anchor="middle">Nullisomy (2n − 2)</text>

              <g transform="translate(130, 20)">
                <text x="0" y="15" fill="#F87171" font-size="13" font-weight="800">Entire Homologous Pair Missing</text>
                <text x="0" y="35" fill="#E2E8F0" font-size="12">• Lethal in diploid animals.</text>
                <text x="0" y="52" fill="#E2E8F0" font-size="12">• Viable in some polyploid crops (hexaploid wheat).</text>
              </g>
            </g>
          `, 'Nullisomy (2n − 2): Both chromosomes of a homologous pair are absent.');

        case 'nondisjunction':
          return wrapSvg(`
            <g transform="translate(30, 25)">
              <text x="190" y="18" fill="#FDE047" font-size="13" font-weight="800" text-anchor="middle">${showVi ? 'NONDISJUNCTION (KHÔNG PHÂN LI NST)' : 'NONDISJUNCTION (MEIOTIC ERROR)'}</text>
              <!-- Meiosis I fail -->
              <g transform="translate(20, 32)">
                <rect x="0" y="0" width="160" height="70" rx="6" fill="#1E1B4B" stroke="#4338CA" stroke-width="1"/>
                <text x="80" y="20" fill="#A5B4FC" font-size="11.5" font-weight="800" text-anchor="middle">Meiosis I Fail</text>
                <text x="80" y="38" fill="#F472B6" font-size="11" text-anchor="middle">100% Abnormal Gametes</text>
                <text x="80" y="54" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? '2x (n+1) và 2x (n−1)' : '2x (n+1) & 2x (n−1)'}</text>
              </g>
              <!-- Meiosis II fail -->
              <g transform="translate(200, 32)">
                <rect x="0" y="0" width="160" height="70" rx="6" fill="#31103F" stroke="#831843" stroke-width="1"/>
                <text x="80" y="20" fill="#F472B6" font-size="11.5" font-weight="800" text-anchor="middle">Meiosis II Fail</text>
                <text x="80" y="38" fill="#38BDF8" font-size="11" text-anchor="middle">50% Normal, 50% Abnormal</text>
                <text x="80" y="54" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? '2x (n), 1x (n+1), 1x (n−1)' : '2x (n), 1x (n+1), 1x (n−1)'}</text>
              </g>
            </g>
          `, 'Nondisjunction: Failure of homologs (Meiosis I) or chromatids (Meiosis II) to segregate.');

        case 'polyploidy':
          return wrapSvg(`
            <g transform="translate(40, 30)">
              <text x="180" y="18" fill="#34D399" font-size="13" font-weight="800" text-anchor="middle">${showVi ? 'POLYPLOIDY (ĐỘT BIẾN ĐA BỘI)' : 'POLYPLOIDY (WHOLE-GENOME MULTIPLICATION)'}</text>
              <g transform="translate(20, 32)">
                <!-- 3n -->
                <rect x="0" y="0" width="150" height="70" rx="6" fill="#064E3B"/>
                <text x="75" y="22" fill="#6EE7B7" font-size="12" font-weight="800" text-anchor="middle">Triploid (3n)</text>
                <text x="75" y="40" fill="#CBD5E1" font-size="11" text-anchor="middle">Sterile / Seedless</text>
                <text x="75" y="56" fill="#FDE047" font-size="10.5" text-anchor="middle">${showVi ? 'Dưa hấu, chuối nhà' : 'Seedless watermelon, banana'}</text>
              </g>
              <g transform="translate(190, 32)">
                <!-- 4n -->
                <rect x="0" y="0" width="150" height="70" rx="6" fill="#0F2936"/>
                <text x="75" y="22" fill="#7DD3FC" font-size="12" font-weight="800" text-anchor="middle">Tetraploid (4n)</text>
                <text x="75" y="40" fill="#CBD5E1" font-size="11" text-anchor="middle">Fertile / Large Organs</text>
                <text x="75" y="56" fill="#67E8F9" font-size="10.5" text-anchor="middle">${showVi ? 'Nho, dâu tây, cà chua 4n' : 'Grapes, strawberries 4n'}</text>
              </g>
            </g>
          `, 'Polyploidy: Cell contains 3 or more complete sets of chromosomes (3n, 4n, 6n).');

        case 'autopolyploidy':
          return wrapSvg(`
            <g transform="translate(50, 35)">
              <text x="170" y="18" fill="#A7F3D0" font-size="13" font-weight="800" text-anchor="middle">${showVi ? 'AUTOPOLYPLOIDY (TỰ ĐA BỘI)' : 'AUTOPOLYPLOIDY (SAME-SPECIES MULTIPLICATION)'}</text>
              <g transform="translate(20, 32)">
                <rect x="0" y="0" width="130" height="55" rx="6" fill="#06281D" stroke="#059669" stroke-width="1.2"/>
                <text x="65" y="22" fill="#6EE7B7" font-size="12" font-weight="800" text-anchor="middle">Species A (2n)</text>
                <text x="65" y="40" fill="#CBD5E1" font-size="11" text-anchor="middle">${showVi ? 'Bộ NST nguyên thủy' : 'Original Diploid Set'}</text>
              </g>
              <path d="M 160 60 L 190 60" stroke="#34D399" stroke-width="2"/>
              <g transform="translate(200, 32)">
                <rect x="0" y="0" width="130" height="55" rx="6" fill="#06281D" stroke="#34D399" stroke-width="1.5"/>
                <text x="65" y="22" fill="#6EE7B7" font-size="12" font-weight="800" text-anchor="middle">Species A (4n)</text>
                <text x="65" y="40" fill="#FDE047" font-size="11" font-weight="700" text-anchor="middle">${showVi ? 'Nhân đôi cùng loài' : 'Doubled Homologous Sets'}</text>
              </g>
            </g>
          `, 'Autopolyploidy: Multiplication of chromosome sets within the same species.');

        case 'allopolyploidy':
          return wrapSvg(`
            <g transform="translate(40, 25)">
              <text x="190" y="18" fill="#7DD3FC" font-size="13" font-weight="800" text-anchor="middle">${showVi ? 'ALLOPOLYPLOIDY (DỊ ĐA BỘI / SONG NHỊ BỘI)' : 'ALLOPOLYPLOIDY (AMPHIDIPLOID)'}</text>
              <g transform="translate(10, 32)">
                <rect x="0" y="0" width="100" height="50" rx="4" fill="#1E3A8A"/><text x="50" y="20" fill="#93C5FD" font-size="11" text-anchor="middle">Species A</text><text x="50" y="38" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">2nA = 14</text>
              </g>
              <text x="120" y="62" fill="#FFF" font-size="14" font-weight="800">✕</text>
              <g transform="translate(135, 32)">
                <rect x="0" y="0" width="100" height="50" rx="4" fill="#064E3B"/><text x="50" y="20" fill="#6EE7B7" font-size="11" text-anchor="middle">Species B</text><text x="50" y="38" fill="#FFF" font-size="11" font-weight="700" text-anchor="middle">2nB = 14</text>
              </g>
              <path d="M 245 57 L 270 57" stroke="#7DD3FC" stroke-width="2"/>
              <g transform="translate(275, 32)">
                <rect x="0" y="0" width="110" height="50" rx="4" fill="#3B0764" stroke="#F472B6" stroke-width="1.5"/>
                <text x="55" y="20" fill="#F472B6" font-size="11" text-anchor="middle">Amphidiploid</text><text x="55" y="38" fill="#FDE047" font-size="11" font-weight="800" text-anchor="middle">2nA + 2nB = 28</text>
              </g>
            </g>
          `, 'Allopolyploidy: Hybridization of two species followed by chromosome doubling.');

        case 'colchicine':
          return wrapSvg(`
            <g transform="translate(40, 30)">
              <text x="180" y="18" fill="#5EEAD4" font-size="13" font-weight="800" text-anchor="middle">${showVi ? 'COLCHICINE (ỨC CHẾ THOI VÔ SẮC)' : 'COLCHICINE (SPINDLE INHIBITOR)'}</text>
              <g transform="translate(20, 32)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#042F2E" stroke="#14B8A6" stroke-width="1.2"/>
                <text x="70" y="22" fill="#2DD4BF" font-size="11.5" font-weight="800" text-anchor="middle">Binds Tubulin</text>
                <text x="70" y="42" fill="#E2E8F0" font-size="11" text-anchor="middle">Blocks Microtubules</text>
              </g>
              <path d="M 175 62 L 205 62" stroke="#14B8A6" stroke-width="2"/>
              <g transform="translate(210, 32)">
                <rect x="0" y="0" width="140" height="60" rx="6" fill="#042F2E" stroke="#2DD4BF" stroke-width="1.5"/>
                <text x="70" y="22" fill="#FDE047" font-size="11.5" font-weight="800" text-anchor="middle">Chromosome Doubling</text>
                <text x="70" y="42" fill="#FFF" font-size="11" text-anchor="middle">2n → 4n Polyploid</text>
              </g>
            </g>
          `, 'Colchicine: Alkaloid chemical blocking spindle assembly to double chromosome sets.');

        default:
          return wrapSvg(`
            <rect x="20" y="20" width="420" height="140" rx="8" fill="#1E293B"/>
            <text x="230" y="90" fill="#94A3B8" font-size="14" font-weight="700" text-anchor="middle">${termKey}</text>
          `, termKey);
      }
    },

    renderTermMiniVisual: function(termKey, mode) {
      return this.renderTermVisual(termKey, mode);
    }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeChromosomeMutationVisuals = ChromosomeMutationVisuals;
  }
})();
