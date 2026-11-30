// BioBridge - Main Application Logic & View Renderers
// Source of truth: docs/01_DESIGN_SYSTEM.md, docs/02_SCREENS_AND_ROUTES.md, docs/12_BUILD_PHASE_1.md, docs/13_BUILD_PHASE_2.md

(function() {
  // Local state for active question in Discover & BioLexicon (Batch 2)
  let currentDiscoverQIndex = 0;
  let currentBiolexiconSearch = '';
  let mediaRecorder = null;
  let audioChunks = [];
  let userAudioBlob = null;
  let userAudioUrl = null;
  let isRecording = false;
  let recordingNotice = '';

  // SVG Icons collection
  const ICONS = {
    logo: `
      <svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M7 6C9 10 14 13 16 16C18 19 23 22 25 26" stroke="#1F6B3B" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M25 6C23 10 18 13 16 16C14 19 9 22 7 26" stroke="#1F6B3B" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="10" y1="9" x2="22" y2="9" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="12" y1="13" x2="20" y2="13" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="12" y1="19" x2="20" y2="19" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
        <line x1="10" y1="23" x2="22" y2="23" stroke="#1F6B3B" stroke-width="1.8" stroke-linecap="round"/>
      </svg>
    `,
    search: `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="11" cy="11" r="8"></circle>
        <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
      </svg>
    `,
    bell: `
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"></path>
        <path d="M13.73 21a2 2 0 0 1-3.46 0"></path>
      </svg>
    `,
    clock: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <polyline points="12 6 12 12 16 14"></polyline>
      </svg>
    `,
    book: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path>
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path>
      </svg>
    `,
    flask: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M10 2v7.31L4.15 19.46A2 2 0 0 0 5.86 22h12.28a2 2 0 0 0 1.71-2.54L14 9.31V2"></path>
        <line x1="8.5" y1="2" x2="15.5" y2="2"></line>
      </svg>
    `,
    target: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="12" cy="12" r="10"></circle>
        <circle cx="12" cy="12" r="6"></circle>
        <circle cx="12" cy="12" r="2"></circle>
      </svg>
    `,
    goalBio: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
        <polyline points="14 2 14 8 20 8"></polyline>
        <line x1="16" y1="13" x2="8" y2="13"></line>
        <line x1="16" y1="17" x2="8" y2="17"></line>
        <polyline points="10 9 9 9 8 9"></polyline>
      </svg>
    `,
    goalLang: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    `,
    questionDna: `
      <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="14" cy="13" r="8" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1.8"/>
        <text x="14" y="17" font-size="12" font-weight="700" fill="#1F6B3B" text-anchor="middle">?</text>
        <path d="M20 20 C24 22, 28 26, 32 32" stroke="#1F6B3B" stroke-width="2.5" stroke-linecap="round"/>
        <path d="M30 20 C26 24, 22 28, 20 32" stroke="#38A169" stroke-width="2.5" stroke-linecap="round"/>
        <line x1="23" y1="23" x2="27" y2="23" stroke="#7A8388" stroke-width="1.5"/>
        <line x1="24" y1="27" x2="28" y2="27" stroke="#7A8388" stroke-width="1.5"/>
      </svg>
    `,
    cellDivision: `
      <svg width="220" height="230" viewBox="0 0 220 230" fill="none" xmlns="http://www.w3.org/2000/svg" class="bio-3d-svg">
        <defs>
          <radialGradient id="cell3dMembrane" cx="35%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#F8FDFF"/>
            <stop offset="55%" stop-color="#D8EEFA"/>
            <stop offset="100%" stop-color="#8EC3E0"/>
          </radialGradient>
          <radialGradient id="nucleus3d" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#FFFFFF"/>
            <stop offset="65%" stop-color="#E6F7ED"/>
            <stop offset="100%" stop-color="#9BD8B2"/>
          </radialGradient>
          <linearGradient id="dna3dParent" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#34D399"/>
            <stop offset="50%" stop-color="#1F6B3B"/>
            <stop offset="100%" stop-color="#064E3B"/>
          </linearGradient>
          <linearGradient id="dna3dNew" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
          <filter id="cellDropShadow" x="-15%" y="-15%" width="130%" height="130%">
            <feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.16"/>
          </filter>
        </defs>

        <!-- Parent Cell (3D Illuminated Sphere) -->
        <g transform="translate(10, 50)">
          <circle cx="55" cy="55" r="50" fill="url(#cell3dMembrane)" stroke="#256385" stroke-width="2.2" filter="url(#cellDropShadow)"/>
          <!-- 3D Specular Highlight -->
          <ellipse cx="38" cy="28" rx="18" ry="9" transform="rotate(-25 38 28)" fill="#FFFFFF" fill-opacity="0.65"/>
          <!-- Cytoplasm ring -->
          <circle cx="55" cy="55" r="35" fill="none" stroke="#5B95B5" stroke-width="1.3" stroke-dasharray="3 3"/>
          <!-- 3D Nucleus -->
          <circle cx="55" cy="55" r="23" fill="url(#nucleus3d)" stroke="#1F6B3B" stroke-width="2"/>
          <!-- 3D Double Helix inside Nucleus -->
          <path d="M41 55 C 46 45, 50 45, 55 55 C 60 65, 64 65, 69 55" stroke="url(#dna3dParent)" stroke-width="3" fill="none" stroke-linecap="round"/>
          <path d="M41 55 C 46 65, 50 65, 55 55 C 60 45, 64 45, 69 55" stroke="#15803D" stroke-width="3" fill="none" stroke-linecap="round"/>
          <line x1="46" y1="50" x2="46" y2="60" stroke="#F59E0B" stroke-width="1.6"/>
          <line x1="55" y1="49" x2="55" y2="61" stroke="#3B82F6" stroke-width="1.6"/>
          <line x1="64" y1="50" x2="64" y2="60" stroke="#10B981" stroke-width="1.6"/>
          <text x="55" y="120" font-size="11" font-weight="800" fill="#1E3A5F" text-anchor="middle">Parent Cell (2n)</text>
        </g>

        <!-- 3D Division Pathways -->
        <g stroke="#256385" stroke-width="2.4" stroke-linecap="round">
          <path d="M118 90 Q 136 70 150 52"/>
          <polygon points="155,49 147,56 145,47" fill="#256385"/>
          <path d="M118 120 Q 136 140 150 158"/>
          <polygon points="155,161 145,163 147,154" fill="#256385"/>
        </g>

        <!-- Daughter Cell 1 (Top Right - Semi-conservative 3D) -->
        <g transform="translate(154, 10)">
          <circle cx="30" cy="30" r="28" fill="url(#cell3dMembrane)" stroke="#256385" stroke-width="2" filter="url(#cellDropShadow)"/>
          <ellipse cx="20" cy="15" rx="10" ry="5" transform="rotate(-25 20 15)" fill="#FFFFFF" fill-opacity="0.6"/>
          <circle cx="30" cy="30" r="15" fill="url(#nucleus3d)" stroke="#1F6B3B" stroke-width="1.6"/>
          <path d="M20 30 Q 25 24 30 30 T 40 30" stroke="url(#dna3dParent)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <path d="M20 30 Q 25 36 30 30 T 40 30" stroke="url(#dna3dNew)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        </g>

        <!-- Daughter Cell 2 (Bottom Right - Semi-conservative 3D) -->
        <g transform="translate(154, 130)">
          <circle cx="30" cy="30" r="28" fill="url(#cell3dMembrane)" stroke="#256385" stroke-width="2" filter="url(#cellDropShadow)"/>
          <ellipse cx="20" cy="15" rx="10" ry="5" transform="rotate(-25 20 15)" fill="#FFFFFF" fill-opacity="0.6"/>
          <circle cx="30" cy="30" r="15" fill="url(#nucleus3d)" stroke="#1F6B3B" stroke-width="1.6"/>
          <path d="M20 30 Q 25 24 30 30 T 40 30" stroke="url(#dna3dNew)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <path d="M20 30 Q 25 36 30 30 T 40 30" stroke="url(#dna3dParent)" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <text x="30" y="72" font-size="10.5" font-weight="800" fill="#1E3A5F" text-anchor="middle">2 Daughter Cells</text>
        </g>
      </svg>
    `,
    stageIcons: {
      discover: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"></circle><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"></path><line x1="12" y1="17" x2="12.01" y2="17"></line></svg>`,
      biolexicon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>`,
      unzipCopy: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>`,
      twoStrands: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7 C7 7, 9 17, 13 17 C17 17, 19 7, 21 7"></path><path d="M3 17 C7 17, 9 7, 13 7 C17 7, 19 17, 21 17"></path></svg>`,
      geneStructure: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 7 C7 7, 9 17, 13 17 C17 17, 19 7, 21 7"></path><line x1="6" y1="12" x2="18" y2="12"></line><line x1="8" y1="8" x2="16" y2="16"></line></svg>`,
      prokaryoticEukaryotic: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="5"></circle><circle cx="16" cy="12" r="5"></circle></svg>`,
      dnaToRna: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>`,
      mrnaToProtein: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`,
      dnaVsRna: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8" cy="12" r="5"></circle><circle cx="16" cy="12" r="5"></circle></svg>`,
      transcriptionMechanisms: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6h16M4 12h16M4 18h16"></path></svg>`,
      visualLab: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 2v7.31L4.15 19.46A2 2 0 0 0 5.86 22h12.28a2 2 0 0 0 1.71-2.54L14 9.31V2"></path><line x1="8.5" y1="2" x2="15.5" y2="2"></line></svg>`,
      practiceGames: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="6" y1="12" x2="10" y2="12"></line><line x1="8" y1="10" x2="8" y2="14"></line><line x1="15" y1="13" x2="15.01" y2="13"></line><line x1="18" y1="11" x2="18.01" y2="11"></line><rect x="2" y="6" width="20" height="12" rx="4"></rect></svg>`,
      explain: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path></svg>`,
      checkReflect: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>`
    },
    dnaSchematic: `
      <svg width="420" height="240" viewBox="0 0 420 240" fill="none" xmlns="http://www.w3.org/2000/svg" class="bio-3d-svg">
        <defs>
          <linearGradient id="helix3dTemplate" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#15803D"/>
            <stop offset="50%" stop-color="#22C55E"/>
            <stop offset="100%" stop-color="#14532D"/>
          </linearGradient>
          <linearGradient id="helix3dParentB" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#065F46"/>
            <stop offset="50%" stop-color="#10B981"/>
            <stop offset="100%" stop-color="#047857"/>
          </linearGradient>
          <linearGradient id="helix3dDaughterNew" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#2563EB"/>
            <stop offset="50%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
          <radialGradient id="nodeSphereA" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#86EFAC"/>
            <stop offset="100%" stop-color="#15803D"/>
          </radialGradient>
          <radialGradient id="nodeSphereNew" cx="35%" cy="30%" r="65%">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </radialGradient>
          <filter id="dna3dShadow" x="-10%" y="-15%" width="125%" height="135%">
            <feDropShadow dx="0" dy="4" stdDeviation="3.5" flood-color="#0F172A" flood-opacity="0.18"/>
          </filter>
        </defs>

        <!-- Soft 3D Ambient Stage Platform -->
        <rect x="4" y="6" width="412" height="228" rx="16" fill="#F8FAFC" fill-opacity="0.55" stroke="#E2E8F0" stroke-width="1"/>

        <!-- PARENTAL DNA DOUBLE HELIX (3D Ribbon & Base Pairs) -->
        <g transform="translate(12, 76)" filter="url(#dna3dShadow)">
          <!-- Base pair rungs (A=T 2 bonds, G≡C 3 bonds color coded) -->
          <line x1="22" y1="10" x2="22" y2="30" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="40" y1="4" x2="40" y2="36" stroke="#3B82F6" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="58" y1="10" x2="58" y2="30" stroke="#10B981" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="82" y1="30" x2="82" y2="10" stroke="#EC4899" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="100" y1="36" x2="100" y2="4" stroke="#3B82F6" stroke-width="2.6" stroke-linecap="round"/>
          <line x1="118" y1="30" x2="118" y2="10" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round"/>

          <!-- Antiparallel Strands (3'->5' & 5'->3') -->
          <path d="M10 20 C 30 -8, 50 -8, 70 20 C 90 48, 110 48, 130 20" stroke="url(#helix3dTemplate)" stroke-width="6" stroke-linecap="round"/>
          <path d="M10 20 C 30 48, 50 48, 70 20 C 90 -8, 110 -8, 130 20" stroke="url(#helix3dParentB)" stroke-width="6" stroke-linecap="round"/>

          <!-- 3D Phosphodiester Nodes -->
          <circle cx="10" cy="20" r="4" fill="url(#nodeSphereA)"/>
          <circle cx="70" cy="20" r="4.2" fill="url(#nodeSphereA)"/>
          <circle cx="130" cy="20" r="4" fill="url(#nodeSphereA)"/>

          <text x="6" y="8" font-size="9" font-weight="800" fill="#15803D">3′</text>
          <text x="6" y="38" font-size="9" font-weight="800" fill="#065F46">5′</text>
          <text x="70" y="60" font-size="11.5" font-weight="800" fill="#1E293B" text-anchor="middle">Parental DNA</text>
          <text x="70" y="72" font-size="8.5" font-weight="600" fill="#15803D" text-anchor="middle">Antiparallel (A=T, G≡C)</text>
        </g>

        <!-- REPLICATION FORK ARROWS (5' → 3' Synthesis) -->
        <g stroke="#1F6B3B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
          <path d="M158 92 Q 186 64 212 48"/>
          <polygon points="217,45 206,47 211,55" fill="#1F6B3B"/>
          <path d="M158 108 Q 186 136 212 152"/>
          <polygon points="217,155 211,145 206,153" fill="#1F6B3B"/>
        </g>
        <rect x="154" y="90" width="54" height="20" rx="10" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
        <text x="181" y="103" font-size="8.5" font-weight="800" fill="#166534" text-anchor="middle">5′ → 3′</text>

        <!-- DAUGHTER DNA 1 (Top Right: 1 Parental Green + 1 New Blue Strand) -->
        <g transform="translate(228, 18)" filter="url(#dna3dShadow)">
          <line x1="22" y1="10" x2="22" y2="30" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="40" y1="4" x2="40" y2="36" stroke="#3B82F6" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="58" y1="10" x2="58" y2="30" stroke="#10B981" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="82" y1="30" x2="82" y2="10" stroke="#EC4899" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="100" y1="36" x2="100" y2="4" stroke="#3B82F6" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="118" y1="30" x2="118" y2="10" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>

          <path d="M10 20 C 30 -8, 50 -8, 70 20 C 90 48, 110 48, 130 20" stroke="url(#helix3dTemplate)" stroke-width="5.8" stroke-linecap="round"/>
          <path d="M10 20 C 30 48, 50 48, 70 20 C 90 -8, 110 -8, 130 20" stroke="url(#helix3dDaughterNew)" stroke-width="5.8" stroke-linecap="round"/>

          <circle cx="40" cy="35" r="3.5" fill="url(#nodeSphereNew)"/>
          <circle cx="100" cy="5" r="3.5" fill="url(#nodeSphereNew)"/>
          <text x="138" y="14" font-size="8.5" font-weight="800" fill="#15803D">5′</text>
          <text x="138" y="32" font-size="8.5" font-weight="800" fill="#1D4ED8">3′</text>
          <text x="72" y="56" font-size="11" font-weight="800" fill="#1F6B3B" text-anchor="middle">Daughter DNA 1</text>
          <text x="72" y="68" font-size="8.5" font-weight="600" fill="#2563EB" text-anchor="middle">1 Old + 1 New (5′→3′)</text>
        </g>

        <!-- DAUGHTER DNA 2 (Bottom Right: 1 New Blue + 1 Parental Green Strand) -->
        <g transform="translate(228, 136)" filter="url(#dna3dShadow)">
          <line x1="22" y1="10" x2="22" y2="30" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="40" y1="4" x2="40" y2="36" stroke="#3B82F6" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="58" y1="10" x2="58" y2="30" stroke="#10B981" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="82" y1="30" x2="82" y2="10" stroke="#EC4899" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="100" y1="36" x2="100" y2="4" stroke="#3B82F6" stroke-width="2.4" stroke-linecap="round"/>
          <line x1="118" y1="30" x2="118" y2="10" stroke="#F59E0B" stroke-width="2.4" stroke-linecap="round"/>

          <path d="M10 20 C 30 -8, 50 -8, 70 20 C 90 48, 110 48, 130 20" stroke="url(#helix3dDaughterNew)" stroke-width="5.8" stroke-linecap="round"/>
          <path d="M10 20 C 30 48, 50 48, 70 20 C 90 -8, 110 -8, 130 20" stroke="url(#helix3dParentB)" stroke-width="5.8" stroke-linecap="round"/>

          <circle cx="40" cy="5" r="3.5" fill="url(#nodeSphereNew)"/>
          <circle cx="100" cy="35" r="3.5" fill="url(#nodeSphereNew)"/>
          <text x="138" y="14" font-size="8.5" font-weight="800" fill="#1D4ED8">3′</text>
          <text x="138" y="32" font-size="8.5" font-weight="800" fill="#065F46">5′</text>
          <text x="72" y="56" font-size="11" font-weight="800" fill="#1F6B3B" text-anchor="middle">Daughter DNA 2</text>
          <text x="72" y="68" font-size="8.5" font-weight="600" fill="#2563EB" text-anchor="middle">Semi-conservative</text>
        </g>
      </svg>
    `,
    chart: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="18" y1="20" x2="18" y2="10"></line>
        <line x1="12" y1="20" x2="12" y2="4"></line>
        <line x1="6" y1="20" x2="6" y2="14"></line>
      </svg>
    `,
    dumbbell: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M6 5v14M18 5v14M2 9v6M22 9v6M6 12h12M2 12h4M18 12h4"></path>
      </svg>
    `,
    lightbulb: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-7 7c0 2.38 1.19 4.47 3 5.74V17a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1v-2.26c1.81-1.27 3-3.36 3-5.74a7 7 0 0 0-7-7z"></path>
      </svg>
    `,
    gamepad: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <line x1="6" y1="12" x2="10" y2="12"></line>
        <line x1="8" y1="10" x2="8" y2="14"></line>
        <line x1="15" y1="13" x2="15.01" y2="13"></line>
        <line x1="18" y1="11" x2="18.01" y2="11"></line>
        <rect x="2" y="6" width="20" height="12" rx="4"></rect>
      </svg>
    `,
    chat: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
      </svg>
    `,
    clipboard: `
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
        <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
        <path d="M9 14l2 2 4-4"></path>
      </svg>
    `,
    dnaHelixArt: `
      <svg viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg" style="width: 100%; height: 100%; object-fit: cover;">
        <rect width="180" height="180" rx="12" fill="url(#helixBgGrad)"/>
        <defs>
          <linearGradient id="helixBgGrad" x1="0" y1="0" x2="180" y2="180" gradientUnits="userSpaceOnUse">
            <stop stop-color="#0F2B48"/>
            <stop offset="1" stop-color="#061826"/>
          </linearGradient>
          <linearGradient id="strandGradA" x1="20" y1="20" x2="160" y2="160">
            <stop stop-color="#38BDF8"/>
            <stop offset="1" stop-color="#0284C7"/>
          </linearGradient>
          <linearGradient id="strandGradB" x1="20" y1="20" x2="160" y2="160">
            <stop stop-color="#93C5FD"/>
            <stop offset="1" stop-color="#38BDF8"/>
          </linearGradient>
        </defs>
        <!-- Horizontal base pairs -->
        <g stroke="#93C5FD" stroke-width="2.8" opacity="0.85" stroke-linecap="round">
          <line x1="44" y1="38" x2="136" y2="46"/>
          <line x1="58" y1="66" x2="122" y2="72"/>
          <line x1="84" y1="92" x2="96" y2="92"/>
          <line x1="122" y1="112" x2="58" y2="118"/>
          <line x1="136" y1="138" x2="44" y2="146"/>
        </g>
        <!-- Nucleotide nodes -->
        <circle cx="44" cy="38" r="4.5" fill="#38BDF8"/>
        <circle cx="136" cy="46" r="4.5" fill="#60A5FA"/>
        <circle cx="58" cy="66" r="4.5" fill="#38BDF8"/>
        <circle cx="122" cy="72" r="4.5" fill="#60A5FA"/>
        <circle cx="84" cy="92" r="4.8" fill="#38BDF8"/>
        <circle cx="96" cy="92" r="4.8" fill="#60A5FA"/>
        <circle cx="122" cy="112" r="4.5" fill="#38BDF8"/>
        <circle cx="58" cy="118" r="4.5" fill="#60A5FA"/>
        <circle cx="136" cy="138" r="4.5" fill="#38BDF8"/>
        <circle cx="44" cy="146" r="4.5" fill="#60A5FA"/>
        <!-- Helical strands -->
        <path d="M 36 22 Q 90 90 144 158" stroke="url(#strandGradA)" stroke-width="5.5" stroke-linecap="round" fill="none"/>
        <path d="M 144 22 Q 90 90 36 158" stroke="url(#strandGradB)" stroke-width="5.5" stroke-linecap="round" fill="none"/>
      </svg>
    `
  };

  // Derived Stage Config & Resume CTA maps (docs/25C_STAGE_CONFIG_EXTRACTION.md)
  const STAGE_ROUTES = {};
  const STAGE_NAMES = {};
  const RESUME_CTA_CONFIG = {};

  if (window.BIOBRIDGE_DATA && Array.isArray(window.BIOBRIDGE_DATA.stages)) {
    window.BIOBRIDGE_DATA.stages.forEach(stg => {
      STAGE_ROUTES[stg.id] = stg.route;
      STAGE_NAMES[stg.id] = stg.shortTitle || stg.title;
      RESUME_CTA_CONFIG[stg.id] = {
        label: stg.ctaLabel || ('CONTINUE TO ' + (stg.shortTitle || stg.title).toUpperCase()),
        resumeLabel: stg.resumeLabel || ('CONTINUE TO ' + (stg.shortTitle || stg.title).toUpperCase()),
        route: stg.route
      };
    });
  }

  function getResumeCTA(state) {
    const tid = (state && state.topicId) || (typeof window !== 'undefined' && window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId());
    const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(tid))
      || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
    const defaultRoute = (currentTopic && currentTopic.routes && currentTopic.routes.discover) || '#/dna-replication/discover';
    const progressRoute = (currentTopic && currentTopic.routes && currentTopic.routes.progress) || '#/my-progress/dna-replication';

    if (!state) {
      return {
        label: 'START DISCOVER',
        route: defaultRoute
      };
    }
    const stages = (currentTopic && currentTopic.stages) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages) || [];
    if (state.journeyCompleted || (state.completedStages && state.completedStages.length >= stages.length)) {
      return {
        label: 'VIEW MY PROGRESS',
        route: progressRoute
      };
    }
    const stageId = state.resumeStage || (window.BioBridgeState && window.BioBridgeState.getResumeStage ? window.BioBridgeState.getResumeStage() : 'discover');
    let config = null;
    if (currentTopic && Array.isArray(currentTopic.stages)) {
      config = currentTopic.stages.find(s => s.id === stageId);
    }
    if (!config) {
      config = (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig)
        ? window.BIOBRIDGE_DATA.getStageConfig(stageId)
        : null;
    }
    config = config || RESUME_CTA_CONFIG[stageId];
    if (!config) {
      return {
        label: 'START DISCOVER',
        route: defaultRoute
      };
    }
    if (stageId === 'discover') {
      const hasProgress = (state.completedStages && state.completedStages.length > 0) || (state.discoverAnswers && Object.keys(state.discoverAnswers).length > 0);
      return {
        label: hasProgress ? (config.resumeLabel || 'CONTINUE TO DISCOVER') : (config.startLabel || config.ctaLabel || config.label || 'START DISCOVER'),
        route: config.route
      };
    }
    return {
      label: config.ctaLabel || config.label || ('CONTINUE TO ' + (config.shortTitle || config.title).toUpperCase()),
      route: config.route
    };
  }

  function canNavigateToStage(stageId, state, topicId) {
    let s = state;
    if (!s) {
      const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
      if (tid && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.loadTopicState === 'function') {
        s = window.BioBridgeTopicStateAdapter.loadTopicState(tid);
      }
      if (!s) {
        s = (window.BioBridgeState && window.BioBridgeState.getState) ? window.BioBridgeState.getState() : {};
      }
    }
    // Completed topic: all 8 stages unlocked & revisitable
    if (s.journeyCompleted || (typeof s.progress === 'number' && s.progress >= 100)) return true;
    
    // Stage 1 (discover) & Stage 6 (practiceGames): always unlocked for self-directed practice
    if (stageId === 'discover' || stageId === 'practiceGames' || stageId === 'practice') return true;

    // Completed stage: always revisitable
    if (s.completedStages && s.completedStages.indexOf(stageId) !== -1) return true;

    // Current stage or active resume stage: always clickable
    if (s.currentStage === stageId) return true;
    const resume = s.resumeStage || (window.BioBridgeState && window.BioBridgeState.getResumeStage ? window.BioBridgeState.getResumeStage(s.topicId || topicId) : 'discover');
    if (stageId === resume) return true;

    // Next unlocked stage: unlocked if the immediate prerequisite stage in topic sequence is completed
    const currentTopicStages = getCurrentTopicStages(s.topicId || topicId);
    if (Array.isArray(currentTopicStages) && currentTopicStages.length > 0) {
      const stageIdx = currentTopicStages.findIndex(item => item.id === stageId);
      if (stageIdx === 0) return true;
      if (stageIdx > 0) {
        const prevStage = currentTopicStages[stageIdx - 1];
        if (s.completedStages && s.completedStages.indexOf(prevStage.id) !== -1) {
          return true;
        }
      }
    }

    return false;
  }

  function getStageRoute(stageId, state, topicId) {
    const tid = (state && state.topicId) || topicId || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId) ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
    const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
      ? window.BioBridgeTopicRegistry.get(tid)
      : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
    
    if (currentTopic && Array.isArray(currentTopic.stages)) {
      const stg = currentTopic.stages.find(s => s.id === stageId);
      if (stg && stg.route) return stg.route;
    }
    // Fallback: search all registered topics
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.getAll === 'function') {
      const allTopics = window.BioBridgeTopicRegistry.getAll();
      for (let i = 0; i < allTopics.length; i++) {
        const top = allTopics[i];
        if (top && Array.isArray(top.stages)) {
          const match = top.stages.find(s => s.id === stageId);
          if (match && match.route) return match.route;
        }
      }
    }
    const stg = (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig)
      ? window.BIOBRIDGE_DATA.getStageConfig(stageId)
      : null;
    return (stg && stg.route) || STAGE_ROUTES[stageId] || '#/dna-replication/dashboard';
  }

  function getCurrentTopicStages(topicId) {
    const tid = topicId || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId) ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
    const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
      ? window.BioBridgeTopicRegistry.get(tid)
      : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
    return (currentTopic && Array.isArray(currentTopic.stages)) ? currentTopic.stages : ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.journey) || []);
  }

  function getStageNavigationRoute(stageId, state, topicId) {
    let s = state;
    if (!s) {
      const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
      if (tid && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.loadTopicState === 'function') {
        s = window.BioBridgeTopicStateAdapter.loadTopicState(tid);
      }
      if (!s) {
        s = (window.BioBridgeState && window.BioBridgeState.getState) ? window.BioBridgeState.getState() : {};
      }
    }
    if (!canNavigateToStage(stageId, s, topicId)) {
      return null;
    }
    const normalRoute = getStageRoute(stageId, s, topicId);
    if (!normalRoute) return null;

    const isTopicCompleted = !!(s && (s.journeyCompleted === true || (typeof s.progress === 'number' && s.progress >= 100)));
    const isCompleted = s.completedStages && s.completedStages.indexOf(stageId) !== -1;
    const isCurrentActive = (s.currentStage === stageId) || (s.resumeStage === stageId && !isCompleted);

    if ((isTopicCompleted || isCompleted) && !isCurrentActive) {
      return normalRoute.indexOf('?') === -1 ? (normalRoute + '?review=1') : normalRoute;
    }
    return normalRoute;
  }

  function isExplicitReviewMode(stageId, state) {
    if (typeof window === 'undefined') return false;
    if (!state) {
      state = (window.BioBridgeState && window.BioBridgeState.getState) ? window.BioBridgeState.getState() : {};
    }

    // Condition 1: URL/hash must contain review=1
    const rawHash = (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentHash)
      ? window.BioBridgeRouter.getCurrentHash()
      : (window.location.hash || '');
    const search = window.location.search || '';
    const hasReviewParam = /[?&]review=1(?:&|$)/.test(rawHash) || /[?&]review=1(?:&|$)/.test(search);
    if (!hasReviewParam) {
      return false;
    }

    // Determine target stage
    const qIdx = rawHash.indexOf('?');
    const basePath = qIdx !== -1 ? rawHash.substring(0, qIdx) : rawHash;
    let urlStage = null;
    const tid = (state && state.topicId) || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.resolveTopicFromRoute(basePath));
    const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(tid))
      || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
    if (currentTopic && Array.isArray(currentTopic.stages)) {
      const matched = currentTopic.stages.find(s => s.route === basePath);
      if (matched) urlStage = matched.id;
    }
    if (!urlStage) {
      const matched = (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageByRoute)
        ? window.BIOBRIDGE_DATA.getStageByRoute(basePath)
        : null;
      if (matched) {
        urlStage = matched.id;
      } else {
        for (const [stg, route] of Object.entries(STAGE_ROUTES)) {
          if (route === basePath) {
            urlStage = stg;
            break;
          }
        }
        if (!urlStage && (basePath === '#/dna-replication/practice-result' || basePath === '#/dna-replication/practice' || basePath.indexOf('/practice') !== -1)) {
          urlStage = 'practiceGames';
        }
      }
    }

    // If stageId is specified and URL stage is resolved, they must match to prevent cross-stage review leak
    if (stageId && urlStage && stageId !== urlStage) {
      return false;
    }

    const routeStage = stageId || urlStage;
    if (!routeStage) {
      return false;
    }

    // Condition 2: routeStage must be in completedStages
    const completedStages = state.completedStages || [];
    if (completedStages.indexOf(routeStage) === -1) {
      return false;
    }

    // Condition 3: routeStage != resumeStage (unless topic completed or stage completed with explicit review)
    const isTopicCompleted = !!(state && (state.journeyCompleted === true || (state.completedStages && state.completedStages.length >= 8)));
    if (!isTopicCompleted && state.resumeStage && routeStage === state.resumeStage) {
      return false;
    }

    return true;
  }

  function navigateToStage(stageId) {
    const state = window.BioBridgeState ? window.BioBridgeState.getState() : null;
    if (canNavigateToStage(stageId, state)) {
      const route = getStageNavigationRoute(stageId, state);
      if (route) {
        window.location.hash = route;
        return true;
      }
    }
    return false;
  }

  function renderReviewBanner(stageId, state) {
    if (!state) {
      state = (window.BioBridgeState && window.BioBridgeState.getState) ? window.BioBridgeState.getState() : {};
    }
    if (!isExplicitReviewMode(stageId, state)) {
      return '';
    }

    const activeTid = (window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
      ? window.BioBridgeState.getActiveTopicId()
      : null;
    const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
      || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic && window.BioBridgeTopicRegistry.getCurrentTopic())
      || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
      || null;
    const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
    const stages = (currentTopic && Array.isArray(currentTopic.stages)) ? currentTopic.stages : [];

    // Resolve reviewed stage info (§3, §4)
    const reviewedStageObj = stages.find(s => s.id === stageId) || ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig) ? window.BIOBRIDGE_DATA.getStageConfig(stageId) : null);
    const stageOrder = reviewedStageObj ? (reviewedStageObj.order || 1) : 1;
    const stageTitle = reviewedStageObj ? (reviewedStageObj.title || reviewedStageObj.shortTitle || reviewedStageObj.name || 'Discover') : 'Discover';

    const journeyRoute = (currentTopic && currentTopic.routes && currentTopic.routes.journey)
      ? `${currentTopic.routes.journey}?review=1`
      : (isGene ? '#/gene-expression/journey?review=1' : '#/dna-replication/journey?review=1');

    const progressRoute = (currentTopic && currentTopic.routes && currentTopic.routes.progress)
      || (isGene ? '#/my-progress/gene-expression' : '#/my-progress/dna-replication');

    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : (state.learningMode || 'scaffold');
    const isBridge = currentMode === 'bridge';

      const showBannerActions = stageId !== 'discover';

      return `
      <div class="review-mode-banner" role="region" aria-label="Review mode notice">
        <div class="review-mode-content">
          <div class="review-mode-badge-wrap">
            <span class="review-mode-badge">REVIEWING COMPLETED STAGE</span>
          </div>
          <div class="review-mode-text">
            You are reviewing Stage ${stageOrder}: ${stageTitle}.
            ${isBridge ? `<span class="review-mode-text-vi" style="display: block; font-size: 12px; color: #64748B; margin-top: 2px;">Bạn đang ôn lại Bước ${stageOrder}: ${stageTitle}.</span>` : ''}
          </div>
        </div>
        ${showBannerActions ? `
          <div class="review-mode-actions" style="display: flex; align-items: center; gap: 14px; flex-wrap: wrap;">
            <a href="${journeyRoute}" class="btn btn-primary review-return-btn review-banner-cta" id="btn-review-return" style="font-weight: 700;">
              BACK TO JOURNEY →
            </a>
            <a href="${progressRoute}" class="review-progress-link review-banner-my-progress" id="btn-review-progress-link" style="font-size: 12.5px; color: #64748B; text-decoration: underline;">
              View My Progress
            </a>
          </div>
        ` : ''}
      </div>
    `;
  }

  function renderReviewReturnButton(stageId, state) {
    if (!state) {
      state = (window.BioBridgeState && window.BioBridgeState.getState) ? window.BioBridgeState.getState() : {};
    }
    if (!isExplicitReviewMode(stageId, state)) {
      return '';
    }

    const currentTopic = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
    const topicId = (currentTopic && (currentTopic.id || (currentTopic.metadata && currentTopic.metadata.id))) || 'dna-replication';
    const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
    const stages = (currentTopic && Array.isArray(currentTopic.stages)) ? currentTopic.stages : [];

    const journeyRoute = (currentTopic && currentTopic.routes && currentTopic.routes.journey)
      ? `${currentTopic.routes.journey}?review=1`
      : (isGene ? '#/gene-expression/journey?review=1' : `#/${topicId}/journey?review=1`);
    const progressRoute = (currentTopic && currentTopic.routes && currentTopic.routes.progress)
      || (isGene ? '#/my-progress/gene-expression' : `#/my-progress/${topicId}`);

    // Step 27E47: Discover stage review mode - single secondary action hub in sidebar
    if (stageId === 'discover') {
      return `
        <div class="review-sidebar-actions" style="margin-top: 10px; display: flex; flex-direction: column; gap: 8px;">
          <a href="${journeyRoute}" class="btn btn-secondary review-return-btn review-return-btn-bottom" id="btn-discover-back-journey" style="width: 100%; text-align: center; display: inline-block; font-weight: 700; font-size: 13px;">
            BACK TO JOURNEY →
          </a>
          <a href="${progressRoute}" class="review-progress-link" id="btn-discover-progress-link" style="font-size: 12px; color: #64748B; text-decoration: underline; text-align: center; display: block; margin-top: 2px;">
            View My Progress
          </a>
        </div>
      `;
    }

    const resume = state.resumeStage || (window.BioBridgeState && window.BioBridgeState.getResumeStage ? window.BioBridgeState.getResumeStage() : 'discover');
    const stageConf = stages.find(s => s.id === resume);
    const resumeConfig = stageConf || ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig)
      ? window.BIOBRIDGE_DATA.getStageConfig(resume)
      : null);
    const currentStageName = resume ? ((resumeConfig && (resumeConfig.shortTitle || resumeConfig.title || resumeConfig.name)) || (STAGE_NAMES && STAGE_NAMES[resume]) || resume) : 'My Progress';
    const fallbackDashboard = (currentTopic && currentTopic.routes && currentTopic.routes.dashboard) || (isGene ? '#/gene-expression/dashboard' : '#/dna-replication/dashboard');
    const returnRoute = resume ? ((resumeConfig && resumeConfig.route) || (STAGE_ROUTES && STAGE_ROUTES[resume]) || fallbackDashboard) : progressRoute;
    const returnLabel = resume ? `RETURN TO ${currentStageName.toUpperCase()} →` : 'VIEW MY PROGRESS →';

    return `
      <style>
        #btn-continue-unzip, #btn-compare-strands, #btn-build-fork, #btn-continue-practice, #btn-goto-explain, #btn-result-continue-explain {
          display: none !important;
        }
      </style>
      <a href="${returnRoute}" class="btn btn-secondary review-return-btn-bottom" style="width: 100%; margin-top: 8px; text-align: center; display: inline-block;">
        ${returnLabel}
      </a>
    `;
  }

  // ==========================================================================
  // STEP 27E46: SHARED STAGE COMPLETION & NEXT STAGE ROUTING HELPERS
  // ==========================================================================
  function getNextStageForTopic(topicId, currentStageId) {
    if (!topicId) {
      const reg = window.BioBridgeTopicRegistry;
      const currentHash = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getCurrentHash === 'function')
        ? window.BioBridgeRouter.getCurrentHash()
        : ((typeof window !== 'undefined' && window.location && window.location.hash) || '');
      topicId = (reg && typeof reg.resolveTopicFromRoute === 'function' ? reg.resolveTopicFromRoute(currentHash) : null)
        || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function') ? window.BioBridgeState.getActiveTopicId() : null)
        || 'dna-replication';
    }
    const reg = window.BioBridgeTopicRegistry;
    const pkg = reg ? reg.get(topicId) : null;
    const stages = (pkg && Array.isArray(pkg.stages))
      ? pkg.stages
      : ((window.BIOBRIDGE_DATA && Array.isArray(window.BIOBRIDGE_DATA.STAGES)) ? window.BIOBRIDGE_DATA.STAGES : []);

    const curIdx = stages.findIndex(function(s) { return s.id === currentStageId; });
    if (curIdx !== -1 && curIdx < stages.length - 1) {
      const nextStage = stages[curIdx + 1];
      const nextRoute = nextStage.route
        || (pkg && pkg.routes && pkg.routes[nextStage.id])
        || (`#/${topicId}/${nextStage.id}`);
      return {
        id: nextStage.id,
        title: nextStage.title || nextStage.name || 'BioLexicon',
        shortTitle: nextStage.shortTitle || nextStage.title || nextStage.name || 'BioLexicon',
        route: nextRoute
      };
    }

    // Canonical Stage 1 (Discover) -> Stage 2 (BioLexicon) resolution
    if (currentStageId === 'discover') {
      const biolexiconRoute = (pkg && pkg.routes && pkg.routes.biolexicon)
        ? pkg.routes.biolexicon
        : (`#/${topicId}/biolexicon`);
      return {
        id: 'biolexicon',
        title: 'BioLexicon',
        shortTitle: 'BioLexicon',
        route: biolexiconRoute
      };
    }
    return null;
  }

  function renderStageCompletionCTA(topicId, currentStageId, options) {
    options = options || {};
    const next = getNextStageForTopic(topicId, currentStageId);
    if (!next) return '';

    const reg = window.BioBridgeTopicRegistry;
    const pkg = reg ? reg.get(topicId) : null;
    const isReview = Boolean(options.isReview);
    const questionsCount = options.questionsCount || 3;
    const nextRoute = isReview
      ? (next.route.indexOf('review=1') !== -1 ? next.route : `${next.route}${next.route.indexOf('?') === -1 ? '?' : '&'}review=1`)
      : next.route;
    const nextTitle = (next.shortTitle || next.title || 'BioLexicon').toUpperCase();
    const journeyRoute = (pkg && pkg.routes && pkg.routes.journey)
      ? `${pkg.routes.journey}?review=1`
      : `#/${topicId}/journey?review=1`;
    const progressRoute = (pkg && pkg.routes && pkg.routes.progress)
      || `#/my-progress/${topicId}`;

    if (options.containerType === 'sidebar') {
      return `
        <div class="stage-sidebar-completion-cta" style="margin-top: 14px;">
          <a href="${nextRoute}" class="btn btn-primary btn-stage-continue" id="btn-continue-biolexicon" style="width: 100%; text-align: center; justify-content: center; font-weight: 800; display: flex; align-items: center; padding: 10px 16px;">
            ${isReview ? `REVIEW ${nextTitle} →` : `CONTINUE TO ${nextTitle} →`}
          </a>
          ${isReview ? `
            <div style="margin-top: 10px; display: flex; flex-direction: column; gap: 8px;">
              <a href="${journeyRoute}" class="btn btn-secondary review-return-btn-bottom" style="width: 100%; text-align: center; display: inline-block; font-weight: 700; font-size: 13px;">
                BACK TO JOURNEY →
              </a>
              <a href="${progressRoute}" class="review-progress-link" style="font-size: 12px; color: #64748B; text-decoration: underline; text-align: center; display: block; margin-top: 2px;">
                View My Progress
              </a>
            </div>
          ` : ''}
        </div>
      `;
    }

    // Step 27E47: 'main' container completion panel is STATUS-ONLY.
    // Navigation is exclusively housed in the desktop sidebar action hub.
    const isBridge = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode() === 'bridge'
      : false;
    return `
      <div class="discover-completion-panel" id="discover-completion-panel" style="margin-top: 16px; padding: 14px 18px; background: #ECFDF5; border: 1.5px solid #A7F3D0; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 8px;">
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: #10B981; color: #FFFFFF; font-size: 13px; font-weight: 800;">✓</span>
          <strong style="font-size: 14px; color: #065F46;">Discover Complete${isBridge ? '<span style="display: block; font-size: 12px; font-weight: 600; color: #047857;">(Hoàn thành Khám phá)</span>' : ''}</strong>
        </div>
        <div class="all-completed-note" style="margin: 0; font-size: 12.5px; font-weight: 700; color: #047857;">
          ALL ${questionsCount} QUESTIONS COMPLETED${isBridge ? `<span style="display: block; font-size: 11px; font-weight: 600;">(Đã hoàn thành ${questionsCount}/${questionsCount} câu hỏi)</span>` : ''}
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // LEARNING MODE ENGINE (Phase B - Batch 1 & Batch 2)
  // Source of truth: docs/23_LEARNING_MODE_ENGINE_DESIGN.md, docs/24_LEARNING_MODE_ENGINE_BATCH1.md, docs/24C_LEARNING_MODE_BATCH2_DISCOVER_BIOLEXICON.md
  // ==========================================================================
  window.LearningModeEngine = {
    MODES: {
      BRIDGE: 'bridge',
      SCAFFOLD: 'scaffold',
      IMMERSION: 'immersion'
    },

    isOnPlatformRoute: function() {
      if (typeof window === 'undefined' || !window.BioBridgePlatform) return false;
      const rawHash = window.location.hash || '';
      const cleanHash = rawHash.split('?')[0];
      if (!cleanHash) return false;
      return typeof window.BioBridgePlatform.isPlatformRoute === 'function' &&
        window.BioBridgePlatform.isPlatformRoute(cleanHash);
    },

    getCurrentMode: function() {
      if (window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
        const m = window.PlatformPreferencesStore.getLearningMode();
        if (m === 'bridge' || m === 'scaffold' || m === 'immersion') {
          return m;
        }
      }
      if (window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
        const m = window.BioBridgeState.getLearningMode();
        if (m === 'bridge' || m === 'scaffold' || m === 'immersion') {
          return m;
        }
      }
      return 'scaffold';
    },

    isBridge: function(mode) {
      return (mode || this.getCurrentMode()) === 'bridge';
    },

    isScaffold: function(mode) {
      return (mode || this.getCurrentMode()) === 'scaffold';
    },

    isImmersion: function(mode) {
      return (mode || this.getCurrentMode()) === 'immersion';
    },

    setMode: function(mode, options) {
      if (mode !== 'bridge' && mode !== 'scaffold' && mode !== 'immersion') {
        return false;
      }
      const oldMode = this.getCurrentMode();
      // Section 12 & Batch 5 Recording Safety: Safely stop recording and cancel speech without losing data or crashing
      if (typeof isRecording !== 'undefined' && isRecording && typeof stopRecording === 'function') {
        try {
          stopRecording();
        } catch (recErr) {
          console.warn('[LearningModeEngine] Recording stop error:', recErr);
        }
      }
      if (typeof explainSession !== 'undefined' && explainSession && explainSession.isRecording && typeof stopExplainRecording === 'function') {
        try {
          stopExplainRecording();
        } catch (recErr) {
          console.warn('[LearningModeEngine] Explain recording stop error:', recErr);
        }
      }
      if (typeof cancelSpeech === 'function') {
        try {
          cancelSpeech();
        } catch (spErr) {
          console.warn('[LearningModeEngine] Speech cancel error:', spErr);
        }
      }
      // Save explain textarea draft if present
      if (typeof document !== 'undefined') {
        const explainTa = document.getElementById('explain-textarea');
        if (explainTa && window.BioBridgeState && typeof window.BioBridgeState.saveExplainResponse === 'function') {
          try {
            window.BioBridgeState.saveExplainResponse(explainTa.value);
          } catch (saveErr) {
            console.warn('[LearningModeEngine] Draft auto-save error:', saveErr);
          }
        }
      }

      // Synchronize both stores so mode remains unified across the entire platform
      if (window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.setLearningMode === 'function') {
        window.PlatformPreferencesStore.setLearningMode(mode);
      }
      if (window.BioBridgeState && typeof window.BioBridgeState.setLearningMode === 'function') {
        window.BioBridgeState.setLearningMode(mode);
      }
      if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.list === 'function' && window.BioBridgeTopicStateAdapter) {
        try {
          var allPkgs = window.BioBridgeTopicRegistry.list({ includeLegacy: true });
          allPkgs.forEach(function(p) {
            var tId = (p && p.metadata && p.metadata.id) || p.id;
            if (tId && tId !== 'dna-replication') {
              var s = window.BioBridgeTopicStateAdapter.load(tId);
              if (s) {
                s.learningMode = mode;
                window.BioBridgeTopicStateAdapter.save(tId, s);
              }
            }
          });
        } catch (e) {}
      }

      // Synchronize DOM classes for learning mode across body, app-root, and main container
      if (typeof document !== 'undefined') {
        if (document.body) {
          document.body.classList.remove('mode-bridge', 'mode-scaffold', 'mode-immersion');
          document.body.classList.add('mode-' + mode);
          document.body.setAttribute('data-learning-mode', mode);
        }
        const appRoot = document.getElementById('app-root');
        if (appRoot) {
          appRoot.classList.remove('mode-bridge', 'mode-scaffold', 'mode-immersion');
          appRoot.classList.add('mode-' + mode);
        }
      }

      if (typeof renderHeader === 'function') {
        renderHeader();
      }

      const currentPath = (window.location.hash || '').split('?')[0];
      const container = typeof document !== 'undefined' ? document.getElementById('main-content') : null;
      if (container) {
        container.classList.remove('mode-bridge', 'mode-scaffold', 'mode-immersion');
        container.classList.add('mode-' + mode);
      }
      if (window.BioBridgeRouter && typeof window.BioBridgeRouter.handleRoute === 'function') {
        window.BioBridgeRouter.handleRoute({ preserveScroll: true });
      } else {
        const routeInfo = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getRoute === 'function')
          ? window.BioBridgeRouter.getRoute(currentPath)
          : null;
        if (container && routeInfo && typeof routeInfo.render === 'function') {
          // Preserve profile form input values if editing profile
          let draftName = null;
          let draftClass = null;
          const nameEl = document.getElementById('profile-display-name');
          const classEl = document.getElementById('profile-class-name');
          if (nameEl) draftName = nameEl.value;
          if (classEl) draftClass = classEl.value;

          container.innerHTML = routeInfo.render();
          if (typeof routeInfo.attachEvents === 'function') {
            routeInfo.attachEvents();
          } else if (window.BioBridgeViews && window.BioBridgeViews.attachEvents) {
            window.BioBridgeViews.attachEvents(routeInfo.id);
          }
          if (draftName !== null) {
            const newNameEl = document.getElementById('profile-display-name');
            if (newNameEl) newNameEl.value = draftName;
          }
          if (draftClass !== null) {
            const newClassEl = document.getElementById('profile-class-name');
            if (newClassEl) newClassEl.value = draftClass;
          }
        }
      }

      if (window.ScaffoldLens) {
        if (mode === 'scaffold') {
          window.ScaffoldLens.enable();
        } else {
          window.ScaffoldLens.disable();
        }
      }
      if (oldMode !== mode && (!options || options.showToast !== false)) {
        this.showModeToast(mode);
      }
      return true;
    },

    showModeToast: function(mode) {
      const messages = {
        bridge: 'Bridge mode · Bilingual support enabled',
        scaffold: 'Scaffold mode · English first',
        immersion: 'Immersion mode · English-only support'
      };
      const text = messages[mode] || '';
      if (!text || typeof document === 'undefined') return;

      let toast = document.getElementById('mode-switch-toast');
      if (!toast) {
        toast = document.createElement('div');
        toast.id = 'mode-switch-toast';
        toast.className = 'mode-switch-toast';
        toast.setAttribute('role', 'status');
        toast.setAttribute('aria-live', 'polite');
        document.body.appendChild(toast);
      }
      toast.textContent = text;
      toast.classList.remove('show');
      void toast.offsetWidth;
      toast.classList.add('show');

      if (this._toastTimeout) {
        clearTimeout(this._toastTimeout);
      }
      this._toastTimeout = setTimeout(() => {
        if (toast) {
          toast.classList.remove('show');
        }
      }, 2400);
    },

    getModeDescriptor: function(mode) {
      const currentMode = mode || this.getCurrentMode();
      const descriptors = {
        bridge: 'English + Vietnamese support',
        scaffold: 'English first · Select to look up',
        immersion: 'English immersion'
      };
      return descriptors[currentMode] || descriptors.scaffold;
    },

    shouldShowVietnamese: function(supportLevel, mode) {
      const currentMode = mode || this.getCurrentMode();
      const level = supportLevel || 'SELECTIVE_VI';
      if (level === 'ALWAYS_ENGLISH') {
        return false;
      }
      if (level === 'BRIDGE_VI') {
        return currentMode === 'bridge';
      }
      if (level === 'SELECTIVE_VI') {
        return currentMode !== 'immersion';
      }
      return currentMode !== 'immersion';
    },

    getPrimaryText: function(content) {
      if (content === null || content === undefined) return '';
      if (typeof content === 'string') return content;
      if (typeof content === 'object') {
        if (content.en !== undefined) return content.en;
        if (content.title !== undefined) return content.title;
        if (content.name !== undefined) return content.name;
        if (content.text !== undefined) return content.text;
        if (content.instruction !== undefined) return content.instruction;
        if (content.term !== undefined) return content.term;
        if (content.desc !== undefined) return content.desc;
      }
      return String(content);
    },

    getSecondaryText: function(content, mode, supportLevel) {
      const currentMode = mode || this.getCurrentMode();
      const level = (content && content.supportLevel) || supportLevel || 'SELECTIVE_VI';
      if (!this.shouldShowVietnamese(level, currentMode)) {
        return '';
      }
      if (content && typeof content === 'object') {
        if (content.vi !== undefined) return content.vi;
        if (content.titleVi !== undefined) return content.titleVi;
        if (content.nameVi !== undefined) return content.nameVi;
        if (content.textVi !== undefined) return content.textVi;
        if (content.instructionVi !== undefined) return content.instructionVi;
        if (content.roleVi !== undefined) return content.roleVi;
        if (content.descVi !== undefined) return content.descVi;
        if (content.support !== undefined) return content.support;
      }
      return '';
    },

    renderText: function(content, options) {
      const opt = options || {};
      const mode = opt.mode || this.getCurrentMode();
      const primary = this.getPrimaryText(content);
      const secondary = this.getSecondaryText(content, mode, opt.supportLevel);
      if (!secondary) {
        return primary;
      }
      const sep = opt.separator !== undefined ? opt.separator : ' / ';
      if (opt.viClassName) {
        return `${primary}<span class="${opt.viClassName}">${sep}${secondary}</span>`;
      }
      return `${primary}${sep}${secondary}`;
    },

    renderSubtitle: function(content, options) {
      const opt = options || {};
      const mode = opt.mode || this.getCurrentMode();
      const className = opt.className || 'subtitle';
      const supportLevel = opt.supportLevel || 'SELECTIVE_VI';
      const showEnFallback = opt.enFallback !== false;

      if (!this.shouldShowVietnamese(supportLevel, mode)) {
        if (showEnFallback && content && typeof content === 'object' && content.en && !content.title) {
          return `<div class="${className}">${content.en}</div>`;
        }
        return '';
      }

      let text = '';
      if (typeof content === 'string') {
        text = content;
      } else if (content && typeof content === 'object') {
        const primary = this.getPrimaryText(content);
        const secondary = this.getSecondaryText(content, mode, supportLevel);
        if (primary && secondary && primary !== secondary) {
          text = `${primary} / ${secondary}`;
        } else {
          text = secondary || primary;
        }
      }
      if (!text) return '';
      return `<div class="${className}">${text}</div>`;
    },

    renderInstruction: function(content, options) {
      const opt = options || {};
      const mode = opt.mode || this.getCurrentMode();
      const className = opt.className || 'desc';
      const viClassName = opt.viClassName || 'desc-vi';
      const primary = this.getPrimaryText(content);
      const level = opt.supportLevel || 'BRIDGE_VI';
      const secondary = this.getSecondaryText(content, mode, level);

      if (secondary) {
        return `<p class="${className}">${primary} <span class="${viClassName}"><br>${secondary}</span></p>`;
      }
      return `<p class="${className}">${primary}</p>`;
    },

    getModeClass: function(mode) {
      const currentMode = mode || this.getCurrentMode();
      return `mode-${currentMode}`;
    }
  };

  // ==========================================================================
  // SCAFFOLD LENS - SELECT TEXT -> LOOK UP MEANING (Phase B - Section 24B)
  // Source of truth: docs/24B_SCAFFOLD_LENS_LOOKUP.md
  // ==========================================================================

  // Note: Static dictionaries (BIOLEXICON_VI_SUPPORT, BIOLEXICON_ALIASES, SCAFFOLD_DICTIONARY)
  // have been safely extracted to window.BIOBRIDGE_DATA in Step 25B.

  window.ScaffoldLens = {
    _disabledManually: false,
    _initialized: false,
    _currentSelectedText: '',
    _currentRect: null,
    _isPopoverOpen: false,
    _isDragging: false,
    _topicOverride: null,

    setTopicContext: function(topic) {
      this._topicOverride = topic;
    },

    getCurrentTopic: function(topicContextOverride) {
      if (topicContextOverride) {
        return typeof topicContextOverride === 'string'
          ? (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(topicContextOverride))
          : topicContextOverride;
      }
      if (this._topicOverride) {
        return typeof this._topicOverride === 'string'
          ? (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(this._topicOverride))
          : this._topicOverride;
      }

      const reg = window.BioBridgeTopicRegistry;
      const rawHash = (typeof window !== 'undefined' && window.location && window.location.hash) || '';

      if (reg && typeof reg.getCurrentTopic === 'function') {
        const topic = reg.getCurrentTopic(rawHash);
        if (topic) return topic;
      }

      // Legacy fallback: if on root or empty hash in legacy single-topic application (e.g. initial load or legacy test runner),
      // default to registered DNA replication topic
      if (rawHash === '' || rawHash === '#' || rawHash === '#/') {
        return (reg && reg.get('dna-replication')) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.topicPackage) || null;
      }

      // Route is present but does NOT belong to any registered topic (docs/26C §25) -> return null (no silent DNA fallback!)
      return null;
    },

    isEnabled: function() {
      if (this._disabledManually) return false;
      if (window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
        return window.LearningModeEngine.getCurrentMode() === 'scaffold';
      }
      return true;
    },

    enable: function() {
      this._disabledManually = false;
    },

    disable: function() {
      this._disabledManually = true;
      this.hideLookupButton();
      this.hidePopover();
    },

    normalizeSelection: function(text) {
      if (!text || typeof text !== 'string') return '';
      let s = text.trim();
      // Remove surrounding punctuation while preserving inner hyphens and apostrophes
      s = s.replace(/^[\s\.,;:!?\(\)\[\]\{\}"'“”‘’—–-]+|[\s\.,;:!?\(\)\[\]\{\}"'“”‘’—–-]+$/g, '');
      s = s.toLowerCase();
      s = s.replace(/\s+/g, ' ');
      return s.trim();
    },

    lookup: function(rawText, topicContextOverride) {
      if (!rawText || typeof rawText !== 'string') return null;
      const normalized = this.normalizeSelection(rawText);
      if (!normalized || normalized.length < 2 || normalized.length > 80) return null;

      // Topic-context aware lookup (docs/26C §21-§25)
      const currentTopic = this.getCurrentTopic(topicContextOverride);

      // If no topic context can be resolved for this route/context (§25), zero silent leak of DNA
      if (!currentTopic) {
        return {
          matched: false,
          term: rawText.trim(),
          noContext: true,
          messageEn: 'No topic context active for lookup.',
          messageVi: 'Chưa có ngữ cảnh chủ đề cho tra cứu này.',
          hint: 'Select a term within an active learning topic.'
        };
      }

      const dataBio = currentTopic.biolexicon || {};
      const bioAliases = dataBio.aliases || {};
      const bioViSupport = dataBio.viSupport || {};
      const scaffoldDict = currentTopic.scaffoldDictionary || {};

      let bioId = bioAliases[normalized];
      let bioTerm = null;
      const allBioTerms = dataBio.terms || [];

      if (bioId) {
        bioTerm = allBioTerms.find(t => t.id === bioId);
      } else {
        bioTerm = allBioTerms.find(t => {
          const tName = (t.term || '').toLowerCase();
          const tId = (t.id || '').toLowerCase();
          return tName === normalized || tId === normalized.replace(/[^a-z0-9]/g, '');
        });
        if (bioTerm) bioId = bioTerm.id;
      }

      if (bioTerm) {
        return {
          matched: true,
          type: 'biolexicon',
          badgeText: 'BioLexicon Term',
          term: bioTerm.term,
          vi: bioTerm.vi,
          enDefinition: bioTerm.definition,
          viSupport: bioViSupport[bioTerm.id] || bioTerm.simpleExplanation,
          biolexiconId: bioTerm.id,
          hasBiolexiconLink: true
        };
      }

      // Priority 2: Check Scaffold Dictionary for exact phrase / word
      let dictEntry = scaffoldDict[normalized];

      // Priority 2b: Check without leading article ("the ", "a ", "an ")
      if (!dictEntry && (normalized.startsWith('the ') || normalized.startsWith('a ') || normalized.startsWith('an '))) {
        const stripped = normalized.replace(/^(the|a|an)\s+/, '');
        if (bioAliases[stripped]) {
          const strippedBioId = bioAliases[stripped];
          const strippedBioTerm = allBioTerms.find(t => t.id === strippedBioId);
          if (strippedBioTerm) {
            return {
              matched: true,
              type: 'biolexicon',
              badgeText: 'BioLexicon Term',
              term: strippedBioTerm.term,
              vi: strippedBioTerm.vi,
              enDefinition: strippedBioTerm.definition,
              viSupport: bioViSupport[strippedBioTerm.id] || strippedBioTerm.simpleExplanation,
              biolexiconId: strippedBioTerm.id,
              hasBiolexiconLink: true
            };
          }
        }
        if (scaffoldDict[stripped]) {
          dictEntry = scaffoldDict[stripped];
        }
      }

      // Priority 2c: If ends with 's' or 'es', check singular
      if (!dictEntry && normalized.endsWith('s')) {
        const singular = normalized.endsWith('es') ? normalized.slice(0, -2) : normalized.slice(0, -1);
        if (scaffoldDict[singular]) {
          dictEntry = scaffoldDict[singular];
        }
      }

      if (dictEntry) {
        return {
          matched: true,
          type: dictEntry.type || 'academic-science',
          badgeText: dictEntry.type === 'academic' ? 'Academic Word' : 'Academic Science',
          term: dictEntry.term || rawText.trim(),
          vi: dictEntry.vi || dictEntry.termVi || dictEntry.viSupport || '',
          enDefinition: dictEntry.enDefinition || dictEntry.definition || '',
          viSupport: dictEntry.viSupport || dictEntry.definitionVi || '',
          hasBiolexiconLink: false
        };
      }

      // Priority 3: No Match
      return {
        matched: false,
        term: rawText.trim(),
        messageEn: 'Meaning not available yet.',
        messageVi: 'Chưa có nghĩa hỗ trợ cho từ/cụm này.',
        hint: 'Try selecting a shorter phrase or a single scientific word.'
      };
    },

    getElements: function() {
      let btn = document.getElementById('scaffold-lens-btn');
      let popover = document.getElementById('scaffold-lens-popover');
      if (!btn && typeof document !== 'undefined' && document.body) {
        btn = document.createElement('button');
        btn.id = 'scaffold-lens-btn';
        btn.className = 'scaffold-lens-btn';
        btn.setAttribute('type', 'button');
        btn.setAttribute('aria-label', 'Look up selected text');
        btn.setAttribute('title', 'Look up meaning');
        btn.innerHTML = '<svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M9 3.5a5.5 5.5 0 100 11 5.5 5.5 0 000-11zM2 9a7 7 0 1112.452 4.391l3.328 3.329a.75.75 0 11-1.06 1.06l-3.329-3.328A7 7 0 012 9z" clip-rule="evenodd" /></svg>';
        btn.style.display = 'none';
        document.body.appendChild(btn);

        btn.addEventListener('mousedown', function(e) {
          e.preventDefault();
          e.stopPropagation();
        });

        btn.addEventListener('click', function(e) {
          e.preventDefault();
          e.stopPropagation();
          window.ScaffoldLens.onButtonClick();
        });
      }

      if (!popover && typeof document !== 'undefined' && document.body) {
        popover = document.createElement('div');
        popover.id = 'scaffold-lens-popover';
        popover.className = 'scaffold-lens-popover';
        popover.setAttribute('role', 'dialog');
        popover.setAttribute('aria-label', 'Scaffold Lens Vocabulary Popover');
        popover.style.display = 'none';
        document.body.appendChild(popover);

        popover.addEventListener('mousedown', function(e) {
          e.stopPropagation();
        });
      }

      return { btn: btn, popover: popover };
    },

    showLookupButton: function(rect, text) {
      if (!this.isEnabled()) return;
      const elems = this.getElements();
      const btn = elems.btn;
      if (!btn || !rect) return;

      this._currentSelectedText = text;
      this._currentRect = rect;

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const scrollX = window.scrollX || window.pageXOffset || 0;

      let top = rect.top + scrollY - 38;
      let left = rect.right + scrollX - 16;

      if (rect.top < 45) {
        top = rect.bottom + scrollY + 8;
      }

      const clientWidth = window.innerWidth || document.documentElement.clientWidth || 360;
      const maxLeft = Math.max(10, clientWidth - 45);
      left = Math.max(10, Math.min(left, maxLeft));

      btn.style.top = Math.round(top) + 'px';
      btn.style.left = Math.round(left) + 'px';
      btn.style.display = 'inline-flex';
    },

    hideLookupButton: function() {
      const elems = this.getElements();
      if (elems.btn) {
        elems.btn.style.display = 'none';
      }
    },

    onButtonClick: function() {
      if (!this._currentSelectedText) return;
      const textToLookup = this._currentSelectedText;
      const targetRect = this._currentRect;
      this.hideLookupButton();
      const result = this.lookup(textToLookup);
      this.showPopover(result, targetRect);
    },

    showPopover: function(entry, rect) {
      if (!entry || !this.isEnabled()) return;
      const elems = this.getElements();
      const popover = elems.popover;
      if (!popover) return;

      let html = '';
      if (entry.matched) {
        const badgeClass = entry.type === 'academic' ? 'scaffold-lens-badge academic' : 'scaffold-lens-badge';
        const ctaHtml = entry.hasBiolexiconLink ? `
          <button type="button" class="scaffold-lens-cta-btn" id="scaffold-lens-cta" data-term-id="${this.escapeHtml(entry.biolexiconId)}">
            OPEN IN BIOLEXICON →
          </button>
        ` : '';

        html = `
          <div class="scaffold-lens-popover-header">
            <div class="scaffold-lens-title-group">
              <span class="scaffold-lens-term">${this.escapeHtml(entry.term)}</span>
              <span class="${badgeClass}">${this.escapeHtml(entry.badgeText)}</span>
            </div>
            <button type="button" class="scaffold-lens-close-btn" id="scaffold-lens-close" aria-label="Close popover">&times;</button>
          </div>
          <div class="scaffold-lens-content">
            <div class="scaffold-lens-row">
              <span class="scaffold-lens-label">Tiếng Việt</span>
              <span class="scaffold-lens-vi">${this.escapeHtml(entry.vi)}</span>
            </div>
            <div class="scaffold-lens-row">
              <span class="scaffold-lens-label">English Definition</span>
              <span class="scaffold-lens-en">${this.escapeHtml(entry.enDefinition)}</span>
            </div>
            <div class="scaffold-lens-row">
              <span class="scaffold-lens-label">Hỗ trợ sinh học</span>
              <div class="scaffold-lens-visupport">${this.escapeHtml(entry.viSupport)}</div>
            </div>
            ${ctaHtml}
          </div>
        `;
      } else {
        html = `
          <div class="scaffold-lens-popover-header">
            <div class="scaffold-lens-title-group">
              <span class="scaffold-lens-term">${this.escapeHtml(entry.term)}</span>
              <span class="scaffold-lens-badge academic">Vocabulary</span>
            </div>
            <button type="button" class="scaffold-lens-close-btn" id="scaffold-lens-close" aria-label="Close popover">&times;</button>
          </div>
          <div class="scaffold-lens-content">
            <div class="scaffold-lens-not-found">
              <div class="scaffold-lens-not-found-title">${this.escapeHtml(entry.messageEn)}</div>
              <div class="scaffold-lens-vi">${this.escapeHtml(entry.messageVi)}</div>
              <div class="scaffold-lens-hint">${this.escapeHtml(entry.hint)}</div>
            </div>
          </div>
        `;
      }

      popover.innerHTML = html;

      const closeBtn = popover.querySelector('#scaffold-lens-close');
      if (closeBtn) {
        closeBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          this.hidePopover();
        });
      }

      const ctaBtn = popover.querySelector('#scaffold-lens-cta');
      if (ctaBtn) {
        ctaBtn.addEventListener('click', (e) => {
          e.preventDefault();
          e.stopPropagation();
          const termId = ctaBtn.getAttribute('data-term-id');
          this.hidePopover();
          this.hideLookupButton();
          if (window.BioBridgeState && typeof window.BioBridgeState.exploreTerm === 'function') {
            window.BioBridgeState.exploreTerm(termId);
          }
          window.location.hash = '#/dna-replication/biolexicon';
        });
      }

      popover.style.display = 'block';
      const popoverWidth = popover.offsetWidth || 350;
      const popoverHeight = popover.offsetHeight || 220;

      const scrollY = window.scrollY || window.pageYOffset || 0;
      const scrollX = window.scrollX || window.pageXOffset || 0;

      let top = (rect ? rect.bottom : 100) + scrollY + 8;
      let left = (rect ? rect.left : 20) + scrollX;

      if (rect && (rect.bottom + popoverHeight + 20 > window.innerHeight) && (rect.top > popoverHeight + 20)) {
        top = rect.top + scrollY - popoverHeight - 8;
      }

      const clientWidth = window.innerWidth || document.documentElement.clientWidth || 360;
      const maxLeft = Math.max(10, clientWidth - popoverWidth - 16);
      left = Math.max(12, Math.min(left, maxLeft));

      popover.style.top = Math.round(top) + 'px';
      popover.style.left = Math.round(left) + 'px';
      this._isPopoverOpen = true;
    },

    hidePopover: function() {
      const elems = this.getElements();
      if (elems.popover) {
        elems.popover.style.display = 'none';
        elems.popover.innerHTML = '';
      }
      this._isPopoverOpen = false;
    },

    isExcludedNode: function(node) {
      if (!node) return false;
      const el = node.nodeType === 1 ? node : node.parentElement;
      if (!el) return false;
      return Boolean(el.closest('input, textarea, [contenteditable="true"], button, nav, header, svg, .global-header, .learning-mode-selector, .mode-btn, .scaffold-lens-btn, .scaffold-lens-popover, #explain-textarea, [draggable="true"], .draggable-item, .workspace-drop-zone, .toolbox-card, .btn-classify, .btn-seq-move, .btn-spot-choice, .challenge-opt-btn, .retrieval-opt-btn, .explain-mode-tabs, .speaking-practice-buttons, .confidence-pills-row, .conf-pill, .check-opt-btn, .reflect-opt-btn'));
    },

    handleSelection: function() {
      if (!this.isEnabled()) {
        this.hideLookupButton();
        return;
      }
      if (this._isDragging) return;

      const selection = window.getSelection();
      if (!selection || selection.isCollapsed || selection.rangeCount === 0) {
        this.hideLookupButton();
        return;
      }

      const text = selection.toString();
      const trimmed = text.trim();
      if (trimmed.length < 2 || trimmed.length > 80) {
        this.hideLookupButton();
        return;
      }

      if (this.isExcludedNode(selection.anchorNode) || this.isExcludedNode(selection.focusNode)) {
        this.hideLookupButton();
        return;
      }

      try {
        const range = selection.getRangeAt(0);
        const rect = range.getBoundingClientRect();
        if (rect.width === 0 && rect.height === 0) {
          this.hideLookupButton();
          return;
        }
        if (this._isPopoverOpen) {
          this.hidePopover();
        }
        this.showLookupButton(rect, trimmed);
      } catch (err) {
        this.hideLookupButton();
      }
    },

    escapeHtml: function(str) {
      if (!str) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    init: function() {
      if (this._initialized) return;
      this._initialized = true;

      document.addEventListener('mouseup', (e) => {
        if (e.target && (e.target.closest('.scaffold-lens-btn') || e.target.closest('.scaffold-lens-popover'))) {
          return;
        }
        setTimeout(() => {
          this.handleSelection();
        }, 10);
      });

      document.addEventListener('touchend', (e) => {
        if (e.target && (e.target.closest('.scaffold-lens-btn') || e.target.closest('.scaffold-lens-popover'))) {
          return;
        }
        setTimeout(() => {
          this.handleSelection();
        }, 10);
      });

      document.addEventListener('selectionchange', () => {
        const selection = window.getSelection();
        if (!selection || selection.isCollapsed) {
          this.hideLookupButton();
        }
      });

      document.addEventListener('mousedown', (e) => {
        if (!this._isPopoverOpen) return;
        if (e.target && (e.target.closest('.scaffold-lens-popover') || e.target.closest('.scaffold-lens-btn'))) {
          return;
        }
        this.hidePopover();
        this.hideLookupButton();
      });

      window.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' || e.keyCode === 27) {
          if (this._isPopoverOpen) {
            this.hidePopover();
          }
          this.hideLookupButton();
        }
      });

      window.addEventListener('hashchange', () => {
        this.hidePopover();
        this.hideLookupButton();
      });

      window.addEventListener('dragstart', () => {
        this._isDragging = true;
        this.hideLookupButton();
        this.hidePopover();
      });

      window.addEventListener('dragend', () => {
        this._isDragging = false;
      });

      window.addEventListener('drop', () => {
        this._isDragging = false;
      });
    }
  };

  // Placement validation function driven by declarative config (docs/25D)
  function validatePlacement(componentId, zoneId, customRules) {
    const rules = customRules || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.visualLab && window.BIOBRIDGE_DATA.visualLab.validation);
    if (rules && rules[zoneId]) {
      const z = rules[zoneId];
      if (z.accepted === componentId || (z.acceptedComponents && z.acceptedComponents.indexOf(componentId) !== -1)) {
        return { valid: true, msg: z.successMsg || 'Correct placement ✓' };
      }
      const errorMsg = (z.errors && (z.errors[componentId] || z.errors.default)) || 'Not quite. Check the role of this component.';
      return { valid: false, msg: errorMsg };
    }

    // Fallback check
    return { valid: false, msg: 'Not quite. Check the role of this component.' };
  }

  // ==========================================================================
  // REUSABLE COMPONENTS
  // ==========================================================================
  // Active practice activities persistence across mode switches and re-renders
  const _activePracticeActivities = {};
  function setActivePracticeActivity(topicId, activityId) {
    const tid = topicId || (window.BioBridgeComponents && window.BioBridgeComponents.getCurrentTopicId ? window.BioBridgeComponents.getCurrentTopicId() : null) || 'dna-replication';
    _activePracticeActivities[tid] = activityId || null;
    if (tid === 'dna-replication') {
      currentActivePracticeActivity = activityId || null;
    }
    // Sync to dynamic practice module if present
    const pascal = tid.split('-').map(function(s) { return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
    const dynamicPrac = window['BioBridge' + pascal + 'Practice'] || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(tid) && window.BioBridgeTopicRegistry.get(tid).practiceModule);
    if (dynamicPrac && dynamicPrac.sessionState) {
      dynamicPrac.sessionState.activeActivity = activityId || null;
    }
    // Sync to dedicated views if present
    const dedicatedViews = window['BioBridge' + pascal + 'Views'] || window['BioBridge' + pascal + 'GenomeViews'];
    if (dedicatedViews && dedicatedViews._ui) {
      dedicatedViews._ui.activePracticeId = activityId || null;
    }
  }

  function getActivePracticeActivity(topicId) {
    const tid = topicId || (window.BioBridgeComponents && window.BioBridgeComponents.getCurrentTopicId ? window.BioBridgeComponents.getCurrentTopicId() : null) || 'dna-replication';
    if (_activePracticeActivities[tid]) return _activePracticeActivities[tid];
    if (tid === 'dna-replication' && currentActivePracticeActivity) return currentActivePracticeActivity;
    // Check dedicated views
    const pascal = tid.split('-').map(function(s) { return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
    const dedicatedViews = window['BioBridge' + pascal + 'Views'] || window['BioBridge' + pascal + 'GenomeViews'];
    if (dedicatedViews && dedicatedViews._ui && dedicatedViews._ui.activePracticeId) {
      return dedicatedViews._ui.activePracticeId;
    }
    // Check dynamic practice module
    const dynamicPrac = window['BioBridge' + pascal + 'Practice'] || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(tid) && window.BioBridgeTopicRegistry.get(tid).practiceModule);
    if (dynamicPrac) {
      if (dynamicPrac.sessionState && dynamicPrac.sessionState.activeActivity) {
        return dynamicPrac.sessionState.activeActivity;
      }
      if (typeof dynamicPrac.getState === 'function') {
        const dSt = dynamicPrac.getState();
        if (dSt && dSt.activeActivity) return dSt.activeActivity;
      }
    }
    // Check URL query
    if (typeof window !== 'undefined' && window.location && window.location.hash) {
      const match = window.location.hash.match(/[?&]activity=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        return match[1];
      }
    }
    return null;
  }

  window.BioBridgeComponents = {
    setActivePracticeActivity: setActivePracticeActivity,
    getActivePracticeActivity: getActivePracticeActivity,
    ICONS: (window.BioBridgeVisualStandard && window.BioBridgeVisualStandard.ICONS) || ICONS,
    renderBilingualLabel: (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.renderBilingualLabel) || null,
    resolveConceptLabel: (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConceptLabel) || null,
    resolveConfidence: (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.resolveConfidence) || null,
    formatConceptCount: (window.BioBridgeBilingualResolver && window.BioBridgeBilingualResolver.formatConceptCount) || null,
    getResumeCTA: getResumeCTA,
    canNavigateToStage: canNavigateToStage,
    getStageRoute: getStageRoute,
    getStageNavigationRoute: getStageNavigationRoute,
    isExplicitReviewMode: isExplicitReviewMode,
    navigateToStage: navigateToStage,
    renderReviewBanner: renderReviewBanner,
    renderReviewReturnButton: renderReviewReturnButton,
    getNextStageForTopic: getNextStageForTopic,
    renderStageCompletionCTA: renderStageCompletionCTA,
    renderTermVisual: renderTermVisual,
    renderBioLexicon: function(topicId) {
      return (window.BioBridgeViews && window.BioBridgeViews.renderBiolexicon)
        ? window.BioBridgeViews.renderBiolexicon(topicId)
        : '';
    },
    renderBiolexicon: function(topicId) {
      return (window.BioBridgeViews && window.BioBridgeViews.renderBiolexicon)
        ? window.BioBridgeViews.renderBiolexicon(topicId)
        : '';
    },
    attachBioLexiconEvents: function(containerEl, topicId, onRerender) {
      if (window.BioBridgeViews && typeof window.BioBridgeViews.attachBioLexiconEvents === 'function') {
        return window.BioBridgeViews.attachBioLexiconEvents(containerEl, topicId, onRerender);
      }
    },
    renderCheckReflect: function(topicId) {
      if (window.BioBridgeViews && typeof window.BioBridgeViews.renderCheckReflect === 'function') {
        return window.BioBridgeViews.renderCheckReflect(topicId);
      }
      return '';
    },

    // Step 27E69: Absolute DNA Replication Shared Shell Renderers
    renderTopicHome: function(topicId) {
      return (window.BioBridgeViews && typeof window.BioBridgeViews.renderLanding === 'function')
        ? window.BioBridgeViews.renderLanding(topicId)
        : '';
    },
    renderTopicDashboard: function(topicId) {
      return (window.BioBridgeViews && typeof window.BioBridgeViews.renderDashboard === 'function')
        ? window.BioBridgeViews.renderDashboard(topicId)
        : '';
    },
    renderTopicJourney: function(topicId) {
      return (window.BioBridgeViews && typeof window.BioBridgeViews.renderJourney === 'function')
        ? window.BioBridgeViews.renderJourney(topicId)
        : '';
    },
    renderTopicDiscover: function(topicId) {
      return (window.BioBridgeViews && typeof window.BioBridgeViews.renderDiscover === 'function')
        ? window.BioBridgeViews.renderDiscover(topicId)
        : '';
    },
    renderTopicBioLexicon: function(topicId) {
      return (window.BioBridgeViews && typeof window.BioBridgeViews.renderBiolexicon === 'function')
        ? window.BioBridgeViews.renderBiolexicon(topicId)
        : '';
    },
    renderTopicStage3: function(topicId, customHtml) {
      var tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      var pkg = window.BioBridgeTopicRegistry ? window.BioBridgeTopicRegistry.get(tid) : null;
      var stg3 = (pkg && pkg.stages && pkg.stages[2]) || { title: 'Mechanism Part 1', titleVi: 'Cơ chế Phần 1', id: 'stage3' };
      var s = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function' && tid !== 'dna-replication')
        ? window.BioBridgeTopicStateAdapter.load(tid)
        : (window.BioBridgeState ? window.BioBridgeState.getState(tid) : null);
      if (!s) s = { progress: 38, completedStages: [] };
      if (!s.completedStages) s.completedStages = [];
      if (!s.topicId) s.topicId = tid;
      var mode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : (s.learningMode || 'scaffold');
      var isBridge = mode === 'bridge';
      var isScaffold = mode === 'scaffold';
      var isCompleted = (s.completedStages && s.completedStages.indexOf(stg3.id) !== -1);
      var domain = (pkg && pkg.metadata && pkg.metadata.domain) || 'Molecular Genetics';
      var title = (pkg && pkg.metadata && pkg.metadata.title) || (pkg && pkg.title) || 'DNA Replication';

      return `
        <div class="page-container stage-container mechanism-stage-container ${tid ? 'topic-accent-' + tid : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(mode) : ''}">
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">Biology 12 · ${domain} &gt; ${title}</div>
            <div class="discover-progress-summary">Progress: ${s.progress || 0}% | Stage 3 of 8</div>
          </div>
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(s, stg3.id) : ''}
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner(stg3.id, s) : ''}
          <div class="unzip-header-row">
            <div>
              <div class="unzip-badge">STAGE 3 • ${(stg3.shortTitle || stg3.title || 'STAGE 3').toUpperCase()}</div>
              <h1 class="unzip-title">${stg3.title}</h1>
              ${isBridge && stg3.titleVi ? `<div class="unzip-title-vi bridge">${stg3.titleVi}</div>` : ''}
              ${isScaffold && stg3.titleVi ? `<div class="unzip-title-vi scaffold">${stg3.titleVi}</div>` : ''}
              <div class="unzip-subtitle">${stg3.subtitle || ''}</div>
            </div>
            ${isCompleted ? `<div class="unzip-complete-pill">${(stg3.title || 'STAGE 3').toUpperCase()} COMPLETE ✓</div>` : ''}
          </div>
          <div class="stage-body-content">
            ${customHtml || ''}
          </div>
          <div class="stage-action-bar" style="margin-top:24px; display:flex; justify-content:space-between; align-items:center;">
            <a href="#/${tid}/journey" class="btn btn-secondary">← BACK TO JOURNEY</a>
            ${pkg && pkg.stages && pkg.stages[3] ? `<a href="#/${tid}/${pkg.stages[3].route ? pkg.stages[3].route.split('/').pop() : 'stage4'}" class="btn btn-primary" id="btn-next-stage">CONTINUE TO STAGE 4 →</a>` : ''}
          </div>
        </div>
      `;
    },
    renderTopicStage4: function(topicId, customHtml) {
      var tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      var pkg = window.BioBridgeTopicRegistry ? window.BioBridgeTopicRegistry.get(tid) : null;
      var stg4 = (pkg && pkg.stages && pkg.stages[3]) || { title: 'Mechanism Part 2', titleVi: 'Cơ chế Phần 2', id: 'stage4' };
      var s = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function' && tid !== 'dna-replication')
        ? window.BioBridgeTopicStateAdapter.load(tid)
        : (window.BioBridgeState ? window.BioBridgeState.getState(tid) : null);
      if (!s) s = { progress: 51, completedStages: [] };
      if (!s.completedStages) s.completedStages = [];
      if (!s.topicId) s.topicId = tid;
      var mode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : (s.learningMode || 'scaffold');
      var isBridge = mode === 'bridge';
      var isScaffold = mode === 'scaffold';
      var isCompleted = (s.completedStages && s.completedStages.indexOf(stg4.id) !== -1);
      var domain = (pkg && pkg.metadata && pkg.metadata.domain) || 'Molecular Genetics';
      var title = (pkg && pkg.metadata && pkg.metadata.title) || (pkg && pkg.title) || 'DNA Replication';

      return `
        <div class="page-container stage-container mechanism-stage-container ${tid ? 'topic-accent-' + tid : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(mode) : ''}">
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">Biology 12 · ${domain} &gt; ${title}</div>
            <div class="discover-progress-summary">Progress: ${s.progress || 0}% | Stage 4 of 8</div>
          </div>
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(s, stg4.id) : ''}
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner(stg4.id, s) : ''}
          <div class="two-strands-header-row unzip-header-row">
            <div>
              <div class="two-strands-badge unzip-badge">STAGE 4 • ${(stg4.shortTitle || stg4.title || 'STAGE 4').toUpperCase()}</div>
              <h1 class="two-strands-title unzip-title">${stg4.title}</h1>
              ${isBridge && stg4.titleVi ? `<div class="two-strands-title-vi unzip-title-vi bridge">${stg4.titleVi}</div>` : ''}
              ${isScaffold && stg4.titleVi ? `<div class="two-strands-title-vi unzip-title-vi scaffold">${stg4.titleVi}</div>` : ''}
              <div class="two-strands-subtitle unzip-subtitle">${stg4.subtitle || ''}</div>
            </div>
            ${isCompleted ? `<div class="two-strands-complete-pill unzip-complete-pill">${(stg4.title || 'STAGE 4').toUpperCase()} COMPLETE ✓</div>` : ''}
          </div>
          <div class="stage-body-content">
            ${customHtml || ''}
          </div>
          <div class="stage-action-bar" style="margin-top:24px; display:flex; justify-content:space-between; align-items:center;">
            <a href="#/${tid}/journey" class="btn btn-secondary">← BACK TO JOURNEY</a>
            ${pkg && pkg.stages && pkg.stages[4] ? `<a href="#/${tid}/${pkg.stages[4].route ? pkg.stages[4].route.split('/').pop() : 'visual-lab'}" class="btn btn-primary" id="btn-next-stage">CONTINUE TO VISUAL LAB →</a>` : ''}
          </div>
        </div>
      `;
    },
    renderTopicVisualLab: function(topicId, customWorkspaceHtml) {
      var tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      var pkg = window.BioBridgeTopicRegistry ? window.BioBridgeTopicRegistry.get(tid) : null;
      var stg5 = (pkg && pkg.stages && pkg.stages[4]) || { title: 'Visual Lab', titleVi: 'Phòng thí nghiệm trực quan', id: 'visualLab' };
      var s = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function' && tid !== 'dna-replication')
        ? window.BioBridgeTopicStateAdapter.load(tid)
        : (window.BioBridgeState ? window.BioBridgeState.getState(tid) : null);
      if (!s) s = { progress: 69, completedStages: [] };
      if (!s.completedStages) s.completedStages = [];
      if (!s.topicId) s.topicId = tid;
      var mode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : (s.learningMode || 'scaffold');
      var domain = (pkg && pkg.metadata && pkg.metadata.domain) || 'Molecular Genetics';
      var title = (pkg && pkg.metadata && pkg.metadata.title) || (pkg && pkg.title) || 'DNA Replication';

      return `
        <div class="page-container visual-lab-page-container stage-container ${tid ? 'topic-accent-' + tid : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(mode) : ''}">
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">Biology 12 · ${domain} &gt; ${title}</div>
            <div class="discover-progress-summary">Progress: ${s.progress || 0}% | Stage 5 of 8</div>
          </div>
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(s, 'visualLab') : ''}
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('visualLab', s) : ''}
          <div class="visual-lab-header-row">
            <div>
              <div class="visual-lab-badge">STAGE 5 • VISUAL LAB</div>
              <h1 class="visual-lab-title">${stg5.title}</h1>
              <div class="visual-lab-subtitle">${stg5.subtitle || 'Interactive Simulation Workspace'}</div>
            </div>
          </div>
          <div class="visual-lab-main-workspace card" style="margin-top:16px; padding:20px;">
            ${customWorkspaceHtml || ''}
          </div>
          <div class="stage-action-bar" style="margin-top:24px; display:flex; justify-content:space-between; align-items:center;">
            <a href="#/${tid}/journey" class="btn btn-secondary">← BACK TO JOURNEY</a>
            ${pkg && pkg.stages && pkg.stages[5] ? `<a href="#/${tid}/${pkg.stages[5].route ? pkg.stages[5].route.split('/').pop() : 'practice'}" class="btn btn-primary" id="btn-next-stage">CONTINUE TO PRACTICE →</a>` : ''}
          </div>
        </div>
      `;
    },
    renderTopicPracticeHub: function(topicId) {
      return (window.BioBridgeComponents && window.BioBridgeComponents.renderPracticeHub)
        ? window.BioBridgeComponents.renderPracticeHub(topicId)
        : '';
    },
    renderTopicExplain: function(topicId) {
      return (window.BioBridgeViews && window.BioBridgeViews.renderExplain)
        ? window.BioBridgeViews.renderExplain(topicId)
        : '';
    },
    renderTopicCheckReflect: function(topicId) {
      return (window.BioBridgeComponents && window.BioBridgeComponents.renderCheckReflect)
        ? window.BioBridgeComponents.renderCheckReflect(topicId)
        : '';
    },
    renderTopicMyProgress: function(topicId) {
      return (window.BioBridgeViews && window.BioBridgeViews.renderMyProgress)
        ? window.BioBridgeViews.renderMyProgress(topicId)
        : '';
    },

    // Topic Registry & Package Helpers (docs/25E_TOPIC_PACKAGE_REGISTRY.md)
    getTopicRegistry: function() {
      return window.BioBridgeTopicRegistry || null;
    },
    getTopicPackage: function(topicId) {
      const reg = window.BioBridgeTopicRegistry;
      return reg ? reg.get(topicId || 'dna-replication') : null;
    },
    getTopicStateAdapter: function() {
      return window.BioBridgeTopicStateAdapter || null;
    },
    getCurrentTopicId: function(route) {
      const reg = window.BioBridgeTopicRegistry;
      return reg ? reg.getCurrentTopicId(route) : null;
    },
    getCurrentTopic: function(route) {
      const reg = window.BioBridgeTopicRegistry;
      return reg ? reg.getCurrentTopic(route) : null;
    },

    // Interactive Config Helpers (docs/25D_INTERACTIVE_CONFIG_EXTRACTION.md)
    validatePlacement: validatePlacement,
    evaluateExplanation: function(text, explainConfig) {
      return evaluateExplanation(text, explainConfig);
    },
    getVisualLabConfig: function() {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getVisualLabConfig)
        ? window.BIOBRIDGE_DATA.getVisualLabConfig()
        : null;
    },
    getPracticeConfig: function() {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getPracticeConfig)
        ? window.BIOBRIDGE_DATA.getPracticeConfig()
        : null;
    },
    getPracticeActivity: function(activityId) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getPracticeActivity)
        ? window.BIOBRIDGE_DATA.getPracticeActivity(activityId)
        : null;
    },
    getRequiredPracticeActivities: function() {
      const reg = window.BioBridgeTopicRegistry;
      const topic = reg && typeof reg.getCurrentTopic === 'function' ? reg.getCurrentTopic() : null;
      if (topic && topic.practice && Array.isArray(topic.practice.requiredActivityIds)) {
        return topic.practice.requiredActivityIds;
      }
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getRequiredPracticeActivities)
        ? window.BIOBRIDGE_DATA.getRequiredPracticeActivities()
        : ["enzymeMatch", "leadingLagging", "sequenceBuilder"];
    },
    getPracticeEngineForType: function(type) {
      if (type === 'matching') return renderEnzymeMatchActivity;
      if (type === 'classification') return renderLeadingLaggingActivity;
      if (type === 'sequence') return renderSequenceBuilderActivity;
      if (type === 'error-detection') return renderSpotErrorActivity;
      if (type === 'scenario') return renderReplicationChallengeActivity;
      if (type === 'adaptive-review') return renderMistakeReviewActivity;
      return renderEnzymeMatchActivity;
    },
    renderPracticeActivityByType: function(activity, state) {
      const type = (activity && activity.type) || 'matching';
      const engine = this.getPracticeEngineForType(type);
      return engine(state, activity);
    },
    getExplainConfig: function() {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getExplainConfig)
        ? window.BIOBRIDGE_DATA.getExplainConfig()
        : null;
    },
    getFinalCheckConfig: function() {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getFinalCheckConfig)
        ? window.BIOBRIDGE_DATA.getFinalCheckConfig()
        : null;
    },
    getReflectionConfig: function() {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getReflectionConfig)
        ? window.BIOBRIDGE_DATA.getReflectionConfig()
        : null;
    },

    // Stage Config Helpers (docs/25C_STAGE_CONFIG_EXTRACTION.md)
    getStageConfig: function(stageId) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig)
        ? window.BIOBRIDGE_DATA.getStageConfig(stageId)
        : null;
    },
    getStageByRoute: function(route) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageByRoute)
        ? window.BIOBRIDGE_DATA.getStageByRoute(route)
        : null;
    },
    getNextStage: function(stageId) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getNextStage)
        ? window.BIOBRIDGE_DATA.getNextStage(stageId)
        : null;
    },
    getPreviousStage: function(stageId) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getPreviousStage)
        ? window.BIOBRIDGE_DATA.getPreviousStage(stageId)
        : null;
    },
    getStageProgress: function(stageId) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageProgress)
        ? window.BIOBRIDGE_DATA.getStageProgress(stageId)
        : null;
    },
    getStageMinutes: function(stageId) {
      return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageMinutes)
        ? window.BIOBRIDGE_DATA.getStageMinutes(stageId)
        : null;
    },

    // Shared practice selectors (Section 16 of docs/18B_PRACTICE_RESULT_SEQUENCE_FIX.md)
    getCoreCompletedCount: function(state) {
      return window.BioBridgeState ? window.BioBridgeState.getCoreCompletedCount(state) : 0;
    },
    isPracticeComplete: function(state) {
      return window.BioBridgeState ? window.BioBridgeState.isPracticeComplete(state) : false;
    },
    getPracticeNextAction: function(state) {
      return window.BioBridgeState ? window.BioBridgeState.getPracticeNextAction(state) : null;
    },
    getMistakeReviewStatus: function(state) {
      return window.BioBridgeState ? window.BioBridgeState.getMistakeReviewStatus(state) : null;
    },

    // ========================================================================
    // STEP 27E66: CANONICAL SHARED PRACTICE & GAMES ENGINE (DNA = SOURCE OF TRUTH)
    // ========================================================================
    renderPracticeCard: function(activity, topicId, state, mode, index) {
      if (!activity) return '';
      topicId = topicId || (window.BioBridgeComponents && window.BioBridgeComponents.getCurrentTopicId ? window.BioBridgeComponents.getCurrentTopicId() : null) || 'dna-replication';
      state = state || (window.BioBridgeTopicStateAdapter ? window.BioBridgeTopicStateAdapter.getState(topicId) : (window.BioBridgeState ? window.BioBridgeState.getState(topicId) : {}));
      mode = mode || (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode ? window.LearningModeEngine.getCurrentMode() : ((state && state.learningMode) || 'bridge'));
      var isBridge = mode === 'bridge';
      var isScaffold = mode === 'scaffold';
      var isImmersion = mode === 'immersion';

      var p = (state && state.practice) || {};
      var actId = activity.id || '';
      var idx = typeof index === 'number' ? index : 0;
      var num = String(idx + 1).padStart(2, '0');

      var isCore = activity.core === true || activity.category === 'core' || (activity.core === undefined && activity.category === undefined && idx < 3);
      var isAdaptive = actId === 'mistakeReview' || activity.type === 'adaptive-review' || activity.category === 'adaptive';
      var isChallenge = !isCore && !isAdaptive;

      // Completion status check
      var isDone = false;
      if (p[actId + 'Completed'] || p[actId + 'Attempted']) {
        isDone = true;
      } else if (p[actId] && p[actId].completed) {
        isDone = true;
      } else if (Array.isArray(p.completedActivities) && p.completedActivities.indexOf(actId) !== -1) {
        isDone = true;
      } else if (actId === 'transcribeSequence' && (p.transcribeCompleted || p.transcribeSequenceCompleted)) {
        isDone = true;
      } else if (actId === 'spotError' && (p.spotErrorCompleted || p.spotErrorAttempted)) {
        isDone = true;
      } else if (actId === 'spotTheError' && (p.spotTheErrorCompleted || p.spotErrorAttempted || p.spotTheErrorAttempted)) {
        isDone = true;
      } else if ((actId === 'leadingOrLagging' || actId === 'leadingLagging') && (p.leadingLaggingCompleted || p.leadingOrLaggingCompleted)) {
        isDone = true;
      } else if (actId === 'mistakeReview' && p.mistakeReviewCompleted) {
        isDone = true;
      }

      // Badge logic
      var badgeCls = 'badge-core';
      var badgeText = 'CORE PRACTICE';
      if (isDone) {
        badgeCls = 'badge-complete-check';
        badgeText = isChallenge ? 'ATTEMPTED ✓' : 'COMPLETED ✓';
      } else if (isCore) {
        if (idx === 0) {
          badgeCls = 'badge-start-here';
          badgeText = 'START HERE';
        } else {
          badgeCls = 'badge-core';
          badgeText = 'CORE ' + (idx + 1);
        }
      } else if (isChallenge) {
        badgeCls = 'badge-challenge';
        badgeText = 'CHALLENGE ' + (idx + 1);
      } else if (isAdaptive) {
        badgeCls = 'badge-adaptive';
        var mistakes = p.mistakes || [];
        var unresolved = mistakes.filter(function(m) { return typeof m === 'object' ? !m.resolved : true; });
        if (p.mistakeReviewCompleted) {
          badgeCls = 'badge-complete-check';
          badgeText = 'COMPLETED ✓';
        } else if (unresolved.length > 0) {
          badgeText = 'AVAILABLE (' + unresolved.length + ')';
        } else {
          badgeText = 'ADAPTIVE REVIEW';
        }
      }

      // Title & description
      var titleEn = activity.title || activity.titleEn || actId;
      var titleVi = activity.titleVi || '';
      var descEn = activity.desc || activity.descEn || activity.description || '';
      var descVi = activity.descVi || activity.descriptionVi || '';

      // Button labels (strictly one arrow on English line)
      var btnLabelEn = 'START ACTIVITY →';
      var btnLabelVi = 'Bắt đầu hoạt động';
      if (isDone) {
        if (isChallenge) {
          btnLabelEn = 'REPLAY CHALLENGE →';
          btnLabelVi = 'Chơi lại thử thách';
        } else {
          btnLabelEn = 'REVIEW ACTIVITY →';
          btnLabelVi = 'Ôn lại hoạt động';
        }
      } else if (isCore) {
        if (idx === 0) {
          btnLabelEn = 'START HERE →';
          btnLabelVi = 'Bắt đầu tại đây';
        } else {
          btnLabelEn = 'START ACTIVITY →';
          btnLabelVi = 'Bắt đầu hoạt động';
        }
      } else if (isChallenge) {
        btnLabelEn = 'START CHALLENGE →';
        btnLabelVi = 'Bắt đầu thử thách';
      } else if (isAdaptive) {
        btnLabelEn = 'OPEN MISTAKE REVIEW →';
        btnLabelVi = 'Mở ôn tập lỗi sai';
      }

      var skill = activity.skill || ('Skill: ' + (isCore ? 'Core Mechanics' : (isChallenge ? 'Scientific Reasoning' : 'Reflection')));
      var level = activity.level || (isCore ? (idx === 0 ? 'FOUNDATION' : (idx === 1 ? 'FOUNDATION +' : 'INTERMEDIATE')) : (isChallenge ? 'ADVANCED' : 'ADAPTIVE'));
      var time = activity.time || (isChallenge ? '≈2 min' : (isAdaptive ? '1–3 min' : '≈1 min'));

      // Icon generator
      var iconSvg = activity.iconSvg || '';
      if (!iconSvg) {
        var actType = activity.type || '';
        if (actType === 'matching' || actId === 'enzymeMatch' || actId === 'genePartMatch' || actId === 'whichRna' || actId === 'propertyMatch') {
          iconSvg = `<svg viewBox="0 0 64 64" fill="none" width="54" height="54"><circle cx="28" cy="32" r="16" fill="#94A3B8" opacity="0.85"/><circle cx="44" cy="34" r="14" fill="#CBD5E1" opacity="0.9"/><path d="M28 24 C34 24, 38 28, 44 26" stroke="#475569" stroke-width="3" stroke-linecap="round"/><path d="M28 40 C34 40, 38 36, 44 38" stroke="#475569" stroke-width="3" stroke-linecap="round"/></svg>`;
        } else if (actType === 'classification' || actId === 'leadingOrLagging' || actId === 'prokOrEuk' || actId === 'dnaOrRna') {
          iconSvg = `<svg viewBox="0 0 64 64" fill="none" width="54" height="54"><path d="M8 20 C24 20, 36 28, 48 14" stroke="#2563EB" stroke-width="3.5" stroke-linecap="round"/><path d="M8 44 C24 44, 36 36, 48 50" stroke="#EA580C" stroke-width="3.5" stroke-linecap="round"/><path d="M28 17 L44 13" stroke="#16A34A" stroke-width="3" stroke-linecap="round"/><path d="M44 47 L28 43" stroke="#DC2626" stroke-width="3" stroke-linecap="round"/></svg>`;
        } else if (actType === 'sequence' || actId === 'sequenceBuilder' || actId === 'transcribeSequence' || actId === 'genomeOrganization' || actId === 'codonDecoder') {
          iconSvg = `<svg viewBox="0 0 64 64" fill="none" width="54" height="54"><path d="M12 18 C20 32, 28 32, 36 18 C44 32, 52 32, 60 18" stroke="#D97706" stroke-width="3" stroke-linecap="round"/><path d="M12 46 C20 32, 28 32, 36 46 C44 32, 52 32, 60 46" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/><path d="M16 54 L48 54" stroke="#15803D" stroke-width="3" stroke-linecap="round"/><polygon points="52,54 44,50 44,58" fill="#15803D"/></svg>`;
        } else if (actType === 'error-detection' || actId.indexOf('spot') !== -1 || actId.indexOf('Error') !== -1) {
          iconSvg = `<svg viewBox="0 0 64 64" fill="none" width="54" height="54"><polygon points="32,8 58,52 6,52" fill="#FCA5A5" stroke="#DC2626" stroke-width="2.5" stroke-linejoin="round"/><line x1="32" y1="24" x2="32" y2="38" stroke="#FFFFFF" stroke-width="3.5" stroke-linecap="round"/><circle cx="32" cy="45" r="2.5" fill="#FFFFFF"/></svg>`;
        } else if (actId === 'mistakeReview' || actType === 'adaptive-review') {
          iconSvg = `<svg viewBox="0 0 64 64" fill="none" width="54" height="54"><rect x="14" y="10" width="34" height="44" rx="4" fill="#FFFFFF" stroke="#64748B" stroke-width="2.5"/><line x1="22" y1="20" x2="38" y2="20" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/><line x1="22" y1="28" x2="38" y2="28" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/><line x1="22" y1="36" x2="32" y2="36" stroke="#94A3B8" stroke-width="2.5" stroke-linecap="round"/><polygon points="42,48 44,54 48,52" fill="#D97706"/></svg>`;
        } else {
          iconSvg = `<svg viewBox="0 0 64 64" fill="none" width="54" height="54"><circle cx="32" cy="32" r="22" stroke="#EF4444" stroke-width="3"/><circle cx="32" cy="32" r="14" stroke="#DC2626" stroke-width="2.5"/><circle cx="32" cy="32" r="6" fill="#B91C1C"/></svg>`;
        }
      }

      var categoryClass = isAdaptive ? 'adaptive' : (isChallenge ? 'challenge' : 'core');

      return `
        <div class="practice-card practice-card-${num} practice-card--${categoryClass} ${isDone ? 'is-completed' : ''}" data-activity="${actId}" data-act-id="${actId}" data-open-practice="${actId}" role="button" tabindex="0" aria-label="Activity ${idx + 1}: ${titleEn} (${isDone ? 'Completed' : badgeText})">
          <div class="practice-card-top practice-card__top">
            <span class="practice-card-num">${num}</span>
            <span class="practice-badge practice-card__badge ${badgeCls}">${badgeText}</span>
          </div>
          <div class="practice-card-mid practice-card__visual">
            <div class="practice-card-text">
              <h3 class="practice-card-title practice-card__title">${titleEn}</h3>
              <p class="practice-card-desc practice-card__description">
                ${descEn}${isBridge && (descVi || titleVi) ? `<span class="practice-card-desc-vi">${descVi || titleVi}</span>` : ''}
              </p>
            </div>
            <div class="practice-card-icon">
              ${iconSvg}
            </div>
          </div>
          <div class="practice-card-tags practice-card__status">
            <span class="practice-tag practice-tag-skill">${skill}</span>
            <span class="practice-tag">${level}</span>
            <span class="practice-tag">${time}</span>
          </div>
          <div class="practice-card-action practice-card__action">
            <button type="button" class="btn btn-secondary btn-practice-card rnat-open-practice" data-activity="${actId}" data-act-id="${actId}" data-open-practice="${actId}">
              <span class="cta-main">${btnLabelEn}</span>
              ${isBridge ? `<span class="cta-vi">${btnLabelVi}</span>` : ''}
            </button>
          </div>
        </div>
      `;
    },

    renderPracticeHub: function(topicId, activityId) {
      topicId = topicId || (window.BioBridgeComponents && window.BioBridgeComponents.getCurrentTopicId ? window.BioBridgeComponents.getCurrentTopicId() : null) || 'dna-replication';

      if (activityId !== undefined) {
        setActivePracticeActivity(topicId, activityId);
      } else {
        activityId = getActivePracticeActivity(topicId);
      }

      // If an activity is active, delegate to active activity workspace
      if (activityId) {
        if (topicId === 'dna-replication' && typeof renderActivePracticeActivity === 'function') {
          var dnaState = window.BioBridgeState ? window.BioBridgeState.getState() : {};
          return renderActivePracticeActivity(activityId, dnaState);
        } else {
          var pascalId = topicId.split('-').map(function(s) { return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
          var dedicatedViews = window['BioBridge' + pascalId + 'Views'] || window['BioBridge' + pascalId + 'GenomeViews'];
          if (dedicatedViews && typeof dedicatedViews.renderPracticeHub === 'function') {
            if (dedicatedViews._ui) dedicatedViews._ui.activePracticeId = activityId;
            return dedicatedViews.renderPracticeHub();
          }
          var dynamicPrac = window['BioBridge' + pascalId + 'Practice'] || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(topicId) && window.BioBridgeTopicRegistry.get(topicId).practiceModule);
          if (dynamicPrac && typeof dynamicPrac.renderActiveActivity === 'function') {
            var topicState = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function')
              ? window.BioBridgeTopicStateAdapter.load(topicId)
              : ((window.BioBridgeState && window.BioBridgeState.getState) ? window.BioBridgeState.getState(topicId) : {});
            return dynamicPrac.renderActiveActivity(activityId, topicState);
          }
        }
      }

      var pkg = window.BioBridgeTopicRegistry ? window.BioBridgeTopicRegistry.get(topicId) : null;
      if (!pkg && topicId === 'dna-replication' && window.BIOBRIDGE_DATA) {
        pkg = window.BIOBRIDGE_DATA;
      }
      var pData = (pkg && pkg.practice) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice) || {};

      var state;
      if (topicId === 'dna-replication') {
        state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
      } else {
        if (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
          state = window.BioBridgeTopicStateAdapter.load(topicId);
        }
        if (!state && window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') {
          state = window.BioBridgeState.getState(topicId);
        }
      }
      state = state || {};
      if (!state.completedStages) state.completedStages = [];
      if (!state.topicId) state.topicId = topicId;

      var currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'bridge');
      var isBridge = currentMode === 'bridge';
      var isScaffold = currentMode === 'scaffold';
      var isImmersion = currentMode === 'immersion';

      var p = state.practice || {};
      var activities = pData.activities || [];
      if (!activities.length && topicId === 'dna-replication' && window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice) {
        activities = window.BIOBRIDGE_DATA.practice.activities || [];
      }

      // Calculate core activities & counts
      var coreActivities = activities.filter(function(a, idx) {
        return a.core === true || a.category === 'core' || (a.core === undefined && a.category === undefined && idx < 3);
      });
      var challengeActivities = activities.filter(function(a, idx) {
        return (a.category === 'challenge' || (!a.core && a.id !== 'mistakeReview' && a.type !== 'adaptive-review' && idx >= 3));
      });
      var totalCore = coreActivities.length || 3;
      var totalChallenges = challengeActivities.length || 2;

      var completedCoreCount = 0;
      coreActivities.forEach(function(a) {
        var aId = a.id;
        if (p[aId + 'Completed'] || p[aId + 'Attempted'] || (p[aId] && p[aId].completed) || (p.completedActivities && p.completedActivities.indexOf(aId) !== -1)) {
          completedCoreCount++;
        } else if (aId === 'transcribeSequence' && (p.transcribeCompleted || p.transcribeSequenceCompleted)) {
          completedCoreCount++;
        } else if ((aId === 'leadingOrLagging' || aId === 'leadingLagging') && (p.leadingLaggingCompleted || p.leadingOrLaggingCompleted)) {
          completedCoreCount++;
        }
      });
      if (topicId === 'dna-replication' && window.BioBridgeState && typeof window.BioBridgeState.getCoreCompletedCount === 'function') {
        completedCoreCount = window.BioBridgeState.getCoreCompletedCount(state);
      }

      var attemptedChallengeCount = 0;
      challengeActivities.forEach(function(a) {
        var aId = a.id;
        if (p[aId + 'Attempted'] || p[aId + 'Completed']) attemptedChallengeCount++;
        else if (aId === 'spotError' && (p.spotErrorAttempted || p.spotErrorCompleted)) attemptedChallengeCount++;
        else if (aId === 'spotTheError' && (p.spotTheErrorAttempted || p.spotErrorAttempted)) attemptedChallengeCount++;
      });

      var isPracticeCompleted = completedCoreCount >= totalCore && totalCore > 0;
      if (topicId === 'dna-replication' && window.BioBridgeState && typeof window.BioBridgeState.isPracticeComplete === 'function') {
        isPracticeCompleted = window.BioBridgeState.isPracticeComplete(state);
      }
      if (state.completedStages && state.completedStages.indexOf('practiceGames') !== -1) {
        isPracticeCompleted = true;
      }

      var mistakes = p.mistakes || [];
      var unresolvedMistakes = mistakes.filter(function(m) { return typeof m === 'object' ? !m.resolved : true; });
      var mistakePlanText = p.mistakeReviewCompleted ? 'Completed ✓' : (unresolvedMistakes.length > 0 ? ('Available (' + unresolvedMistakes.length + ')') : 'No mistakes yet');

      var isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
        ? window.BioBridgeComponents.isExplicitReviewMode('practiceGames', state)
        : (typeof isReviewMode === 'function' ? isReviewMode() : false);

      var nextAct = coreActivities.find(function(a) {
        var aId = a.id;
        return !(p[aId + 'Completed'] || p[aId + 'Attempted'] || (p[aId] && p[aId].completed) || (p.completedActivities && p.completedActivities.indexOf(aId) !== -1));
      }) || coreActivities[0] || activities[0] || { id: 'activity1', title: 'Activity 1' };
      var nextActId = nextAct.id;
      var nextActTitle = nextAct.title || nextAct.titleEn || nextActId;

      var hubTitle = pData.title || 'Choose Your Practice Path';
      var hubTitleVi = pData.titleVi || 'Chọn lộ trình luyện tập của bạn';
      var hubDesc = pData.description || 'Strengthen your understanding through short challenges that move from recall to scientific reasoning.';
      var hubDescVi = pData.descriptionVi || 'Củng cố hiểu biết qua các thử thách ngắn từ ghi nhớ đến lập luận khoa học.';

      var recommendedFlowHtml = '';
      if (isPracticeCompleted) {
        recommendedFlowHtml = '<div class="recommended-flow" style="color: #166534;">Core practice complete ✓</div>';
      } else {
        var coreTitles = coreActivities.map(function(a) { return a.title || a.titleEn || a.id; });
        recommendedFlowHtml = '<div class="recommended-flow">Start here <span class="flow-arrow">→</span> ' + coreTitles.join(' <span class="flow-arrow">→</span> ') + '</div>';
      }

      var topicDomain = (pkg && pkg.catalog && pkg.catalog.domain) || 'Molecular Genetics';

      var cardsHtml = activities.map(function(act, idx) {
        return window.BioBridgeComponents.renderPracticeCard(act, topicId, state, currentMode, idx);
      }).join('');

      var completionActions = `
        <div class="completion-actions" style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; margin-top: 20px;">
          <a href="#/${topicId}/practice-result${isReview ? '?review=1' : ''}" class="btn btn-primary btn-lg" id="btn-view-practice-result">
            VIEW PRACTICE RESULTS →
          </a>
          ${isReview ? `
            <a href="#/${topicId}/journey?review=1" class="btn btn-secondary btn-lg" id="btn-review-return-practice">
              BACK TO JOURNEY →
            </a>
          ` : `
            <a href="#/${topicId}/explain" class="btn btn-secondary btn-lg" id="btn-goto-explain">
              CONTINUE TO EXPLAIN →
            </a>
          `}
        </div>
      `;

      return `
        <div class="page-container practice-hub topic-accent-${topicId} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ('mode-' + currentMode)}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; PRACTICE &amp; GAMES HUB
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress || 83}% | ${state.timeCompleted || 24} min completed | ${state.timeRemaining || 11} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(state, 'practiceGames') : ''}

          <!-- Review Mode Banner -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('practiceGames', state) : ''}

          <!-- Hub Header -->
          <div class="practice-header-section">
            <h1 class="practice-title">${hubTitle}</h1>
            ${isImmersion ? '' : `<div class="practice-subtitle ${isScaffold ? 'scaffold' : 'bridge'}">${hubTitleVi}</div>`}
            <p class="practice-desc">
              ${hubDesc}${isBridge && hubDescVi ? ` <span class="practice-desc-vi">${hubDescVi}</span>` : ''}
            </p>
          </div>

          <!-- Recommended Path & Practice Plan Banner -->
          <div class="practice-path-banner practice-progress-summary">
            <div class="recommended-path-box">
              <span class="recommended-label" style="${isPracticeCompleted ? 'color: #15803D;' : ''}">${isPracticeCompleted ? 'RECOMMENDED' : 'RECOMMENDED PATH'}</span>
              ${recommendedFlowHtml}
              <p class="recommended-desc">
                ${isPracticeCompleted ? 'Optional: Try challenges or review mistakes, then proceed to Explain.' : 'Complete the core activities first, then choose a challenge or review activity.'}
              </p>
            </div>
            <div class="practice-plan-box">
              <div class="practice-plan-title">YOUR PRACTICE PLAN</div>
              <div class="practice-plan-item">
                <span>${totalCore} Core Activities:</span>
                <strong>${completedCoreCount} / ${totalCore} completed ${isPracticeCompleted ? '✓' : ''}</strong>
              </div>
              <div class="practice-plan-item">
                <span>${totalChallenges} Optional Challenges:</span>
                <strong>${attemptedChallengeCount > 0 ? (attemptedChallengeCount + ' / ' + totalChallenges + ' attempted') : 'Optional'}</strong>
              </div>
              <div class="practice-plan-item">
                <span>1 Adaptive Review:</span>
                <strong>${mistakePlanText}</strong>
              </div>
              <div class="practice-plan-item">
                <span>Status:</span>
                <strong style="${isPracticeCompleted ? 'color: #15803D;' : ''}">${isPracticeCompleted ? 'Core practice complete ✓' : 'In progress'}</strong>
              </div>
            </div>
          </div>

          <!-- The Activity Cards Grid -->
          <div class="practice-grid">
            ${cardsHtml}
          </div>

          <!-- Bottom Action Area -->
          <div class="practice-bottom-action">
            ${isPracticeCompleted ? `
              <div class="card visual-lab-completion-card practice-completion-panel" style="margin-bottom: 20px;">
                <div class="completion-top">
                  <span class="completion-badge">STAGE 6 COMPLETE ✓</span>
                  <div class="completion-stats">${completedCoreCount} / ${totalCore} CORE ACTIVITIES COMPLETED • FORMATIVE READINESS VERIFIED</div>
                  <h2 class="completion-heading">PRACTICE &amp; GAMES COMPLETE ✓</h2>
                  <p class="completion-desc">
                    Congratulations! You have completed all core practice activities and strengthened your understanding from recall to scientific reasoning.
                  </p>
                </div>
                ${completionActions}
              </div>
            ` : `
              <button type="button" class="btn btn-primary btn-practice-primary" id="btn-start-primary-activity" data-activity="${nextActId}" data-open-practice="${nextActId}">
                START ${nextActTitle.toUpperCase()} →
              </button>
            `}
          </div>
        </div>
      `;
    },

    renderPracticeResult: function(topicId) {
      topicId = topicId || (window.BioBridgeComponents && window.BioBridgeComponents.getCurrentTopicId ? window.BioBridgeComponents.getCurrentTopicId() : null) || 'dna-replication';
      var pkg = window.BioBridgeTopicRegistry ? window.BioBridgeTopicRegistry.get(topicId) : null;
      if (!pkg && topicId === 'dna-replication' && window.BIOBRIDGE_DATA) {
        pkg = window.BIOBRIDGE_DATA;
      }
      var pData = (pkg && pkg.practice) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice) || {};

      var state;
      if (topicId === 'dna-replication') {
        state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
      } else {
        if (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
          state = window.BioBridgeTopicStateAdapter.load(topicId);
        }
        if (!state && window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') {
          state = window.BioBridgeState.getState(topicId);
        }
      }
      state = state || {};
      if (!state.completedStages) state.completedStages = [];
      if (!state.topicId) state.topicId = topicId;

      var currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'bridge');
      var isBridge = currentMode === 'bridge';
      var isScaffold = currentMode === 'scaffold';
      var isImmersion = currentMode === 'immersion';

      var p = state.practice || {};
      var allMistakesList = (p.mistakes && Array.isArray(p.mistakes)) ? p.mistakes : [];
      var unresolvedMistakes = allMistakesList.filter(function(m) { return typeof m === 'object' ? !m.resolved : true; });
      var resolvedMistakes = allMistakesList.filter(function(m) { return typeof m === 'object' ? m.resolved : false; });

      var activities = pData.activities || [];
      if (!activities.length && topicId === 'dna-replication' && window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice) {
        activities = window.BIOBRIDGE_DATA.practice.activities || [];
      }
      var coreActivities = activities.filter(function(a, idx) {
        return a.core === true || a.category === 'core' || (a.core === undefined && a.category === undefined && idx < 3);
      });
      var challengeActivities = activities.filter(function(a, idx) {
        return (a.category === 'challenge' || (!a.core && a.id !== 'mistakeReview' && a.type !== 'adaptive-review' && idx >= 3));
      });
      var totalCore = coreActivities.length || 3;
      var totalChallenges = challengeActivities.length || 2;

      var completedCoreCount = 0;
      coreActivities.forEach(function(a) {
        var aId = a.id;
        if (p[aId + 'Completed'] || p[aId + 'Attempted'] || (p[aId] && p[aId].completed) || (p.completedActivities && p.completedActivities.indexOf(aId) !== -1)) completedCoreCount++;
        else if (aId === 'transcribeSequence' && (p.transcribeCompleted || p.transcribeSequenceCompleted)) completedCoreCount++;
        else if ((aId === 'leadingOrLagging' || aId === 'leadingLagging') && (p.leadingLaggingCompleted || p.leadingOrLaggingCompleted)) completedCoreCount++;
      });
      if (topicId === 'dna-replication' && window.BioBridgeState && typeof window.BioBridgeState.getCoreCompletedCount === 'function') {
        completedCoreCount = window.BioBridgeState.getCoreCompletedCount(state);
      }

      var attemptedChallengeCount = 0;
      challengeActivities.forEach(function(a) {
        var aId = a.id;
        if (p[aId + 'Attempted'] || p[aId + 'Completed']) attemptedChallengeCount++;
        else if (aId === 'spotError' && (p.spotErrorAttempted || p.spotErrorCompleted)) attemptedChallengeCount++;
        else if (aId === 'spotTheError' && (p.spotTheErrorAttempted || p.spotErrorAttempted)) attemptedChallengeCount++;
      });

      var isPracticeCompleted = completedCoreCount >= totalCore && totalCore > 0;
      if (state.completedStages && state.completedStages.indexOf('practiceGames') !== -1) {
        isPracticeCompleted = true;
      }

      var isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
        ? window.BioBridgeComponents.isExplicitReviewMode('practiceGames', state)
        : (typeof isReviewMode === 'function' ? isReviewMode() : false);

      var topicDomain = (pkg && pkg.catalog && pkg.catalog.domain) || 'Molecular Genetics';

      // Checklist items per topic
      var checklist = (pData && pData.readinessChecklist) || [];
      if (!checklist.length) {
        if (topicId === 'gene-structure-genome') {
          checklist = [
            'I can describe the 3 functional regions of a gene (promoter, coding, terminator).',
            'I can explain the difference between prokaryotic continuous genes and eukaryotic split genes.',
            'I can explain the concept of genome and how genetic information is organized.',
            'I can analyze how alternative splicing increases protein diversity from a single gene.'
          ];
        } else if (topicId === 'rna-transcription') {
          checklist = [
            'I can explain the chemical and structural differences between DNA and RNA (ribose 2′-OH, uracil, single strand).',
            'I can describe the structure, function, and adaptation of mRNA, tRNA, and rRNA.',
            'I can describe the 3 phases of transcription (initiation, elongation, termination) by RNA polymerase.',
            'I can explain the mechanism and biological significance of reverse transcription.'
          ];
        } else if (topicId === 'genetic-code') {
          checklist = [
            'I can define what a codon is and explain why the code is a triplet code (64 codons).',
            'I can explain the four core properties of the genetic code (triplet, degeneracy, specificity, universality).',
            'I can identify start (AUG) and stop (UAA, UAG, UGA) codons and their roles in reading frames.',
            'I can determine the resulting peptide sequence from an mRNA transcript.'
          ];
        } else {
          checklist = [
            'I can explain why DNA must be copied before cell division.',
            'I can describe the role of helicase, primer, DNA polymerase and ligase.',
            'I can distinguish leading and lagging strand synthesis.',
            'I can explain why both new strands are synthesized 5′ → 3′.'
          ];
        }
      }

      var activityRowsHtml = activities.map(function(act, idx) {
        var aId = act.id;
        var actName = String(idx + 1).padStart(2, '0') + ' ' + (act.title || act.titleEn || aId);
        var isDone = p[aId + 'Completed'] || p[aId + 'Attempted'] || (p[aId] && p[aId].completed) || (p.completedActivities && p.completedActivities.indexOf(aId) !== -1);
        if (aId === 'transcribeSequence' && (p.transcribeCompleted || p.transcribeSequenceCompleted)) isDone = true;
        if ((aId === 'leadingOrLagging' || aId === 'leadingLagging') && (p.leadingLaggingCompleted || p.leadingOrLaggingCompleted)) isDone = true;
        if (aId === 'mistakeReview') isDone = p.mistakeReviewCompleted;

        var chipCls = isDone ? 'chip-strong' : 'chip-needs-review';
        var chipLabel = isDone ? 'Completed' : 'Incomplete';
        if (act.category === 'challenge' || (!act.core && idx >= 3 && aId !== 'mistakeReview')) {
          chipCls = isDone ? 'chip-strong' : 'chip-available';
          chipLabel = isDone ? 'Attempted' : 'Optional';
        } else if (aId === 'mistakeReview') {
          chipCls = isDone ? 'chip-strong' : (unresolvedMistakes.length > 0 ? 'chip-needs-review' : 'chip-available');
          chipLabel = isDone ? 'Completed ✓' : (unresolvedMistakes.length > 0 ? 'Available' : 'No mistakes');
        }

        return `
          <div class="result-activity-row">
            <span class="result-activity-name">${actName}</span>
            <span class="status-badge-chip ${chipCls}">${chipLabel}</span>
          </div>
        `;
      }).join('');

      return `
        <div class="page-container practice-result topic-accent-${topicId} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ('mode-' + currentMode)}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; PRACTICE &amp; GAMES RESULT
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress || 83}% | ${state.timeCompleted || 29} min completed | ${state.timeRemaining || 6} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(state, 'practiceGames') : ''}

          <!-- Review Mode Banner -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('practiceGames', state) : ''}

          <!-- Result Header -->
          <div class="practice-header-section">
            <h1 class="practice-title">Practice Results</h1>
            ${isImmersion ? '' : `<div class="practice-subtitle ${isScaffold ? 'scaffold' : 'bridge'}">Kết quả luyện tập</div>`}
            <p class="practice-desc">
              Review your performance, identify weak points, and get ready to explain.${isBridge ? ' <span class="practice-desc-vi">Xem lại kết quả của bạn, xác định điểm cần củng cố và sẵn sàng cho phần giải thích.</span>' : ''}
            </p>
          </div>

          <!-- 3-Column Grid Layout -->
          <div class="practice-result-grid">
            <!-- COLUMN 1: FORMATIVE PRACTICE RESULT -->
            <div class="result-card-col result-col-left">
              <div class="result-col-header">
                <span>FORMATIVE PRACTICE RESULT</span>
                <span class="status-badge-chip ${isPracticeCompleted ? 'chip-strong' : 'chip-needs-review'}">${isPracticeCompleted ? 'STAGE COMPLETE ✓' : 'IN PROGRESS'}</span>
              </div>

              <!-- 4 Metrics Cards -->
              <div class="result-metric-cards">
                <div class="result-metric-item">
                  <div class="result-metric-val" style="color: #15803D;">${isPracticeCompleted ? (totalCore + ' / ' + totalCore + ' completed') : (completedCoreCount + ' / ' + totalCore)}</div>
                  <div class="result-metric-label">Core activities</div>
                </div>
                <div class="result-metric-item">
                  <div class="result-metric-val" style="color: #D97706;">${attemptedChallengeCount} / ${totalChallenges}</div>
                  <div class="result-metric-label">Challenges attempted</div>
                </div>
                <div class="result-metric-item">
                  <div class="result-metric-val" style="color: #2563EB;">${p.mistakeReviewCompleted ? 'Completed ✓' : (unresolvedMistakes.length ? 'Available' : 'None')}</div>
                  <div class="result-metric-label">Mistake Review</div>
                </div>
                <div class="result-metric-item">
                  <div class="result-metric-val" style="color: #1F6B3B;">${isPracticeCompleted ? 'Complete ✓' : 'In progress'}</div>
                  <div class="result-metric-label">Stage status</div>
                </div>
              </div>

              <!-- Activities List with Status -->
              <div class="result-activities-list">
                ${activityRowsHtml}
              </div>

              <!-- Bottom Stage Complete Banner -->
              ${isPracticeCompleted ? `
                <div class="card" style="background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%); border: 1px solid #A7F3D0; border-radius: 12px; padding: 14px 16px; display: flex; align-items: center; gap: 12px; margin-top: auto;">
                  <div style="width: 28px; height: 28px; border-radius: 50%; background: #10B981; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-weight: 800; font-size: 15px; flex-shrink: 0;">✓</div>
                  <div style="font-size: 13.5px; font-weight: 700; color: #065F46;">
                    PRACTICE &amp; GAMES COMPLETE ✓
                  </div>
                </div>
              ` : ''}
            </div>

            <!-- COLUMN 2: ERRORS TO REVIEW BEFORE EXPLAIN -->
            <div class="result-card-col result-col-center">
              <div class="result-col-header">
                <span>ERRORS TO REVIEW BEFORE EXPLAIN</span>
                <span class="status-badge-chip ${unresolvedMistakes.length > 0 ? 'chip-needs-review' : 'chip-strong'}">
                  ${unresolvedMistakes.length > 0 ? (unresolvedMistakes.length + ' TO REVIEW') : (resolvedMistakes.length > 0 ? 'REVIEW COMPLETE ✓' : 'NO CRITICAL ERRORS')}
                </span>
              </div>

              ${(unresolvedMistakes.length === 0 && resolvedMistakes.length > 0) ? `
                <div class="card" style="background: #F0FDF4; border: 1px solid #86EFAC; border-radius: 12px; padding: 22px 18px; text-align: center; margin-bottom: 20px;">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: #22C55E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 800; margin: 0 auto 10px auto;">✓</div>
                  <div style="font-size: 15px; font-weight: 700; color: #166534; margin-bottom: 6px;">
                    REVIEW COMPLETE ✓
                  </div>
                  <p style="font-size: 13px; color: #15803D; line-height: 1.4; margin-bottom: 14px;">
                    You reviewed and resolved all recorded misconceptions.
                  </p>
                </div>
              ` : (unresolvedMistakes.length === 0) ? `
                <div class="card" style="background: #F0FDF4; border: 1px solid #86EFAC; border-radius: 12px; padding: 22px 18px; text-align: center; margin-bottom: 20px;">
                  <div style="width: 32px; height: 32px; border-radius: 50%; background: #22C55E; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 16px; font-weight: 800; margin: 0 auto 10px auto;">✓</div>
                  <div style="font-size: 15px; font-weight: 700; color: #166534; margin-bottom: 6px;">
                    NO CRITICAL ERRORS DETECTED
                  </div>
                  <p style="font-size: 13px; color: #15803D; line-height: 1.4; margin: 0;">
                    Your practice responses demonstrated solid conceptual accuracy across core mechanics.
                  </p>
                </div>
              ` : `
                <div style="display: flex; flex-direction: column; gap: 12px; margin-bottom: 20px;">
                  ${unresolvedMistakes.map(function(m, idx) {
                    var title = (typeof m === 'object' && m.title) || (typeof m === 'object' && m.conceptId) || m;
                    var context = (typeof m === 'object' && m.context) || 'Review this concept before moving to Explain.';
                    return `
                      <div class="result-error-item">
                        <span class="result-error-num">${idx + 1}</span>
                        <div style="flex: 1;">
                          <div class="result-error-text">${title}</div>
                          <div style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 3px;">
                            ${context}
                          </div>
                        </div>
                        <div style="font-size: 11px; font-weight: 700; color: #B45309; background: #FEF3C7; padding: 2px 6px; border-radius: 4px; white-space: nowrap;">
                          Review
                        </div>
                      </div>
                    `;
                  }).join('')}
                </div>
              `}

              <div style="margin-top: auto; padding-top: 14px; border-top: 1px solid #E2E8F0;">
                <div style="font-size: 12px; font-weight: 700; text-transform: uppercase; color: var(--color-text-muted); margin-bottom: 8px;">
                  Recommended quick review:
                </div>
                <div class="quick-review-chips">
                  <span class="quick-review-chip">core mechanisms</span>
                  <span class="quick-review-chip">5′ → 3′ polarity</span>
                  <span class="quick-review-chip">molecular roles</span>
                </div>
              </div>
            </div>

            <!-- COLUMN 3: READINESS TO EXPLAIN -->
            <div class="result-card-col result-col-right">
              <div class="result-col-header">
                <span>READINESS TO EXPLAIN</span>
                <span class="status-badge-chip ${isPracticeCompleted ? 'chip-strong' : 'chip-needs-review'}">
                  ${isPracticeCompleted ? 'READY ✓' : 'NOT READY YET'}
                </span>
              </div>

              ${!isPracticeCompleted ? `
                <div style="font-size: 13px; color: #B45309; background: #FFFBEB; border: 1px solid #FDE68A; padding: 10px 14px; border-radius: 8px; margin-bottom: 14px; font-weight: 600;">
                  Complete the core activities first.
                </div>
              ` : ''}

              ${checklist.map(function(item) {
                return `
                  <div class="checklist-item">
                    <span class="checklist-icon" style="${isPracticeCompleted ? '' : 'background: #CBD5E1; color: #64748B;'}">${isPracticeCompleted ? '✓' : '○'}</span>
                    <span>${item}</span>
                  </div>
                `;
              }).join('')}

              <!-- Coming Next Box -->
              <div class="card coming-next-explain-box" style="border-radius: 12px; padding: 18px; margin-top: auto;">
                <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 6px;">
                  <span style="font-size: 16px;">🎯</span>
                  <strong style="font-size: 14px; color: var(--color-text-main);">Coming next: Explain</strong>
                </div>
                <p style="font-size: 12.5px; color: var(--color-text-secondary); line-height: 1.4; margin: 0;">
                  Use scientific language to explain biological mechanisms in your own words.
                </p>
              </div>
            </div>
          </div>

          <!-- Bottom Footer Bar -->
          <div class="result-footer-bar">
            <div class="result-footer-text">
              ${isPracticeCompleted
                ? (isReview ? 'Review mode · Return to your current learning stage.' : 'Next stage: Explain your understanding using key Biology terms.')
                : 'Complete all core practice activities to unlock Explain.'}
            </div>
            <div class="result-footer-actions">
              <a href="#/${topicId}/practice${isReview ? '?review=1' : ''}" class="btn btn-secondary" id="btn-result-back-hub">
                ← BACK TO PRACTICE HUB
              </a>
              ${isPracticeCompleted ? `
                ${isReview ? `
                  <a href="#/${topicId}/journey?review=1" class="btn btn-primary btn-lg" id="btn-result-return-explain">
                    RETURN TO JOURNEY →
                  </a>
                ` : `
                  <a href="#/${topicId}/explain" class="btn btn-primary btn-lg" id="btn-result-continue-explain">
                    CONTINUE TO EXPLAIN →
                  </a>
                `}
              ` : `
                <a href="#/${topicId}/practice${isReview ? '?review=1' : ''}" class="btn btn-primary btn-lg" id="btn-result-continue-core">
                  CONTINUE PRACTICE →
                </a>
              `}
            </div>
          </div>
        </div>
      `;
    },

    // Compact 8-stage list for Screen 02 (Dashboard)
    renderJourneyCompact: function(state) {
      const tid = (state && state.topicId) || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
      const stages = getCurrentTopicStages(tid);
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'scaffold');
      let html = '<ul class="journey-compact-list">';

      stages.forEach((stg, idx) => {
        let status = 'UPCOMING';
        const isStageDone = !!(state && state.completedStages && state.completedStages.indexOf(stg.id) !== -1);

        if (isStageDone) {
          status = 'COMPLETED';
        } else if (state && (state.journeyCompleted === true || state.progress >= 100)) {
          status = 'COMPLETED';
        } else if (state && state.currentStage === stg.id) {
          status = 'CURRENT';
        } else if (state && (state.resumeStage === stg.id || state.nextStage === stg.id)) {
          status = 'CURRENT';
        } else if (window.BioBridgeState && typeof window.BioBridgeState.getStageStatus === 'function') {
          status = window.BioBridgeState.getStageStatus(stg.id, state, tid);
        } else if (idx === 0) {
          status = 'CURRENT';
        }

        const isCurrent = status === 'CURRENT' || (status === 'NEXT' && !state.currentStage);
        const isCompleted = status === 'COMPLETED';
        const isClickable = canNavigateToStage(stg.id, state, tid);
        const route = getStageNavigationRoute(stg.id, state, tid);

        let bulletIcon = `${idx + 1}.`;
        if (isCompleted) {
          bulletIcon = '✓';
        } else if (isCurrent) {
          bulletIcon = '▶';
        }

        const stageTitle = stg.title || stg.name;
        const stageTitleVi = stg.titleVi || stg.nameVi;

        let ariaLabel = `${stageTitle} (${status})`;
        if (isCompleted) {
          ariaLabel = `Review completed stage: ${stageTitle}`;
        } else if (isCurrent) {
          ariaLabel = `Current stage: ${stageTitle}`;
        } else if (status === 'NEXT') {
          ariaLabel = `Next stage: ${stageTitle}`;
        } else {
          ariaLabel = `Locked stage: ${stageTitle}`;
        }

        const showVi = window.LearningModeEngine && window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode) && stageTitleVi;
        const displayName = showVi ? `${stageTitle} <small style="color: #64748B;">(${stageTitleVi})</small>` : stageTitle;

        if (isClickable && route) {
          html += `
            <li class="journey-compact-item ${isCurrent ? 'current' : ''}">
              <a href="${route}" class="journey-compact-link clickable" aria-label="${ariaLabel}">
                <span class="compact-item-bullet ${isCurrent ? 'active-line' : ''}">${bulletIcon}</span>
                <span class="compact-item-name">${displayName}</span>
              </a>
            </li>
          `;
        } else {
          html += `
            <li class="journey-compact-item locked" aria-disabled="true">
              <span class="journey-compact-link locked" aria-disabled="true" aria-label="${ariaLabel}">
                <span class="compact-item-bullet">${bulletIcon}</span>
                <span class="compact-item-name">${displayName}</span>
              </span>
            </li>
          `;
        }
      });

      html += '</ul>';
      return html;
    },

    // Horizontal compact strip for Screen 04 (Discover) and subsequent learning screens
    renderJourneyCompactBar: function(state, activeStageId) {
      const tid = (state && state.topicId) || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
      const stages = getCurrentTopicStages(tid);
      let html = '<div class="compact-journey-bar"><div class="compact-journey-nodes">';

      let currentActiveStageId = activeStageId || null;
      if (!currentActiveStageId && typeof window !== 'undefined') {
        const hash = (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentHash)
          ? window.BioBridgeRouter.getCurrentHash()
          : (window.location && window.location.hash ? window.location.hash : '');
        if (Array.isArray(stages)) {
          const matchedStage = stages.find(s => hash.indexOf(s.route) !== -1 || (s.id && hash.indexOf(s.id) !== -1));
          if (matchedStage) {
            currentActiveStageId = matchedStage.id;
          }
        }
        if (!currentActiveStageId) {
          if (hash.indexOf('discover') !== -1) currentActiveStageId = 'discover';
          else if (hash.indexOf('biolexicon') !== -1) currentActiveStageId = 'biolexicon';
          else if (hash.indexOf('from-dna-to-rna') !== -1 || hash.indexOf('dnaToRna') !== -1) currentActiveStageId = 'dnaToRna';
          else if (hash.indexOf('from-mrna-to-protein') !== -1 || hash.indexOf('mrnaToProtein') !== -1) currentActiveStageId = 'mrnaToProtein';
          else if (hash.indexOf('gene-structure') !== -1 || hash.indexOf('geneStructure') !== -1) currentActiveStageId = 'geneStructure';
          else if (hash.indexOf('prokaryotic-vs-eukaryotic') !== -1 || hash.indexOf('prokaryoticEukaryotic') !== -1) currentActiveStageId = 'prokaryoticEukaryotic';
          else if (hash.indexOf('visual-lab') !== -1) currentActiveStageId = 'visualLab';
          else if (hash.indexOf('practice') !== -1) currentActiveStageId = 'practiceGames';
          else if (hash.indexOf('explain') !== -1) currentActiveStageId = 'explain';
          else if (hash.indexOf('check-reflect') !== -1) currentActiveStageId = 'checkReflect';
        }
      }

      const isTopicCompleted = !!(state && (state.journeyCompleted === true || state.progress >= 100));
      let isReviewUrl = false;
      if (typeof window !== 'undefined') {
        const hash = (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentHash)
          ? window.BioBridgeRouter.getCurrentHash()
          : (window.location && window.location.hash ? window.location.hash : '');
        if (hash.indexOf('review=1') !== -1) isReviewUrl = true;
      }

      const activeStageIdx = currentActiveStageId
        ? stages.findIndex(s => s.id === currentActiveStageId)
        : -1;

      // Safe progression backfill: If learner has reached activeStageIdx > 0 and not in explicit review mode,
      // all prior stages in the sequence were traversed and are marked completed
      if (activeStageIdx > 0 && state && !isReviewUrl) {
        if (!state.completedStages) state.completedStages = [];
        let modified = false;
        for (let i = 0; i < activeStageIdx; i++) {
          const priorStageId = stages[i].id;
          if (state.completedStages.indexOf(priorStageId) === -1) {
            state.completedStages.push(priorStageId);
            modified = true;
          }
        }
        if (modified) {
          const currentTid = tid || (state && state.topicId);
          if (currentTid && currentTid !== 'dna-replication' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.save === 'function') {
            window.BioBridgeTopicStateAdapter.save(currentTid, state);
          } else if (window.BioBridgeState && typeof window.BioBridgeState.save === 'function') {
            window.BioBridgeState.save(state);
          }
        }
      }

      stages.forEach((stg, idx) => {
        let status = 'UPCOMING';
        const isCurrentActive = !!(currentActiveStageId && stg.id === currentActiveStageId);
        const isCompleted = !!(state && state.completedStages && state.completedStages.indexOf(stg.id) !== -1);
        const isPriorStage = activeStageIdx !== -1 && idx < activeStageIdx;

        if (currentActiveStageId) {
          if (isCurrentActive) {
            status = 'CURRENT';
          } else if (isCompleted || isPriorStage || (state && (state.journeyCompleted === true || state.progress >= 100))) {
            status = 'COMPLETED';
          } else {
            status = 'UPCOMING';
          }
        } else {
          if (isCompleted) {
            status = 'COMPLETED';
          } else if (state && (state.journeyCompleted === true || state.progress >= 100)) {
            status = 'COMPLETED';
          } else if (state && state.currentStage === stg.id) {
            status = 'CURRENT';
          } else if (state && (state.resumeStage === stg.id || state.nextStage === stg.id)) {
            status = 'CURRENT';
          } else if (window.BioBridgeState && typeof window.BioBridgeState.getStageStatus === 'function') {
            status = window.BioBridgeState.getStageStatus(stg.id, state, tid);
          } else if (idx === 0) {
            status = 'CURRENT';
          }
        }

        let badgeClass = 'badge-upcoming';
        let badgeText = 'UPCOMING';

        const isCurrentReview = (stg.id === currentActiveStageId && isReviewUrl && (status === 'COMPLETED' || isTopicCompleted));

        if (isCurrentReview) {
          badgeClass = 'badge-current badge-reviewing';
          badgeText = 'REVIEWING';
        } else if (status === 'COMPLETED') {
          badgeClass = 'badge-completed';
          badgeText = '✓';
        } else if (status === 'CURRENT') {
          badgeClass = 'badge-current';
          badgeText = 'CURRENT';
        } else if (status === 'NEXT') {
          badgeClass = 'badge-next';
          badgeText = 'NEXT';
        }

        const isClickable = canNavigateToStage(stg.id, state, tid);
        const route = getStageNavigationRoute(stg.id, state, tid);
        const iconSvg = ICONS.stageIcons[stg.id] || stg.icon || ICONS.clock;
        const stageTitle = stg.title || stg.name;

        let ariaLabel = `${stageTitle} (${isCurrentReview ? 'REVIEWING' : status})`;
        if (isCurrentReview) {
          ariaLabel = `Reviewing stage: ${stageTitle}`;
        } else if (status === 'COMPLETED') {
          ariaLabel = `Review completed stage: ${stageTitle}`;
        } else if (status === 'CURRENT') {
          ariaLabel = `Current stage: ${stageTitle}`;
        } else if (status === 'NEXT') {
          ariaLabel = `Next stage: ${stageTitle}`;
        } else {
          ariaLabel = `Locked stage: ${stageTitle}`;
        }

        const ariaCurrentAttr = isCurrentReview ? ' aria-current="step"' : '';
        const reviewingClass = isCurrentReview ? ' reviewing' : '';

        if (isClickable && route) {
          html += `
            <a href="${route}" class="compact-node ${status.toLowerCase()}${reviewingClass} clickable" data-stage-id="${stg.id}" aria-label="${ariaLabel}"${ariaCurrentAttr} role="button">
              <span class="compact-node-badge ${badgeClass}">${badgeText}</span>
              <div class="compact-node-circle">
                ${iconSvg}
              </div>
              <span class="compact-node-name">${stageTitle}</span>
            </a>
          `;
        } else {
          html += `
            <div class="compact-node ${status.toLowerCase()}${reviewingClass} locked" data-stage-id="${stg.id}" aria-disabled="true" aria-label="${ariaLabel}"${ariaCurrentAttr}>
              <span class="compact-node-badge ${badgeClass}">${badgeText}</span>
              <div class="compact-node-circle">
                ${iconSvg}
              </div>
              <span class="compact-node-name">${stageTitle}</span>
            </div>
          `;
        }
      });

      html += '</div></div>';
      return html;
    },

    // Full 8-stage horizontal timeline for Screen 03 (Learning Journey)
    renderJourneyFull: function(state, activeStageId) {
      const tid = (state && state.topicId) || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null);
      const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
        ? window.BioBridgeTopicRegistry.get(tid)
        : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
      const stages = getCurrentTopicStages(tid);
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'scaffold');
      let nodesHtml = '';
      const currentActiveStageId = activeStageId || null;

      stages.forEach((stg, idx) => {
        let status = 'UPCOMING';
        const isCurrentActive = !!(currentActiveStageId && stg.id === currentActiveStageId);
        const isCompleted = !!(state && state.completedStages && state.completedStages.indexOf(stg.id) !== -1);

        if (currentActiveStageId) {
          if (isCurrentActive) {
            status = 'CURRENT';
          } else if (isCompleted || (state && (state.journeyCompleted === true || state.progress >= 100))) {
            status = 'COMPLETED';
          } else {
            status = 'UPCOMING';
          }
        } else {
          if (isCompleted) {
            status = 'COMPLETED';
          } else if (state && (state.journeyCompleted === true || state.progress >= 100)) {
            status = 'COMPLETED';
          } else if (state && state.currentStage === stg.id) {
            status = 'CURRENT';
          } else if (state && (state.resumeStage === stg.id || state.nextStage === stg.id)) {
            status = 'CURRENT';
          } else if (window.BioBridgeState && typeof window.BioBridgeState.getStageStatus === 'function') {
            status = window.BioBridgeState.getStageStatus(stg.id, state, tid);
          } else if (idx === 0) {
            status = 'CURRENT';
          }
        }

        let badgeClass = 'badge-upcoming';
        let badgeText = 'UPCOMING';

        if (status === 'COMPLETED') {
          badgeClass = 'badge-completed';
          badgeText = 'COMPLETED ✓';
        } else if (status === 'CURRENT') {
          badgeClass = 'badge-current';
          badgeText = 'CURRENT';
        } else if (status === 'NEXT') {
          badgeClass = 'badge-next';
          badgeText = 'NEXT';
        }

        const isClickable = canNavigateToStage(stg.id, state, tid);
        const route = getStageNavigationRoute(stg.id, state, tid);
        const iconSvg = ICONS.stageIcons[stg.id] || stg.icon || ICONS.clock;
        const stageTitle = stg.title || stg.name;
        const stageTitleVi = stg.titleVi || stg.nameVi;
        const stageMinutes = stg.minutes !== undefined ? stg.minutes : stg.duration;

        let ariaLabel = `${stageTitle} (${status})`;
        if (status === 'COMPLETED') {
          ariaLabel = `Review completed stage: ${stageTitle}`;
        } else if (status === 'CURRENT') {
          ariaLabel = `Current stage: ${stageTitle}`;
        } else if (status === 'NEXT') {
          ariaLabel = `Next stage: ${stageTitle}`;
        } else {
          ariaLabel = `Locked stage: ${stageTitle}`;
        }

        const showVi = window.LearningModeEngine && window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode) && stageTitleVi;
        const viSubtitleHtml = showVi ? `<span class="journey-node-vi" style="font-size: 11px; color: #64748B; display: block; margin-top: 2px;">${stageTitleVi}</span>` : '';

        if (isClickable && route) {
          nodesHtml += `
            <a href="${route}" class="journey-node ${status.toLowerCase()} clickable" data-stage-id="${stg.id}" aria-label="${ariaLabel}" role="button">
              <span class="journey-node-badge ${badgeClass}">${badgeText}</span>
              <div class="journey-node-circle">
                ${iconSvg}
              </div>
              <span class="journey-node-title">${stageTitle}</span>
              ${viSubtitleHtml}
              <span class="journey-node-duration">${stageMinutes} min</span>
            </a>
          `;
        } else {
          nodesHtml += `
            <div class="journey-node ${status.toLowerCase()} locked" data-stage-id="${stg.id}" aria-disabled="true" aria-label="${ariaLabel}">
              <span class="journey-node-badge ${badgeClass}">${badgeText}</span>
              <div class="journey-node-circle">
                ${iconSvg}
              </div>
              <span class="journey-node-title">${stageTitle}</span>
              ${viSubtitleHtml}
              <span class="journey-node-duration">${stageMinutes} min</span>
            </div>
          `;
        }
      });

      const showCalloutVi = window.LearningModeEngine && window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode);

      return `
        <div class="journey-timeline-wrapper">
          <!-- Refined biological DNA helix connecting curve -->
          <svg class="journey-track-svg" viewBox="0 0 1000 52" fill="none" preserveAspectRatio="none">
            <path d="M 40 26 Q 160 2 280 26 T 520 26 T 760 26 T 960 26" stroke="#C5D6DC" stroke-width="2.5" stroke-dasharray="6 4"/>
            <path d="M 40 26 Q 160 50 280 26 T 520 26 T 760 26 T 960 26" stroke="#9BB8C4" stroke-width="2.5" stroke-dasharray="6 4"/>
          </svg>

          <div class="journey-nodes-row">
            ${nodesHtml}
          </div>
        </div>
      `;
    }
  };

  // STEP 27E66: Canonical Shared Practice & Games Engine
  window.BioBridgePracticeEngine = {
    renderPracticeCard: window.BioBridgeComponents.renderPracticeCard,
    renderPracticeHub: window.BioBridgeComponents.renderPracticeHub,
    renderPracticeResult: window.BioBridgeComponents.renderPracticeResult
  };

  // ==========================================================================
  // PHASE 3: GENERIC TOPIC SHELL ENGINE (window.BioBridgeTopicShell)
  // ==========================================================================
  const BioBridgeTopicShell = (function() {
    const _registeredTopics = {};

    function renderDefaultMechanismContent(topicId, stageOrder) {
      const reg = window.BioBridgeTopicRegistry;
      const pkg = reg ? reg.get(topicId) : null;
      const stageIdx = stageOrder - 1;
      const stg = (pkg && pkg.stages && pkg.stages[stageIdx]) || null;
      const s = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function' && topicId !== 'dna-replication')
        ? window.BioBridgeTopicStateAdapter.load(topicId)
        : (window.BioBridgeState ? window.BioBridgeState.getState(topicId) : null);
      const mode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((s && s.learningMode) || 'scaffold');
      const isBridge = mode === 'bridge';
      const isScaffold = mode === 'scaffold';

      // Check if topic visuals package exists
      const parts = topicId.split('-');
      const pascalId = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
      const visualPkg = window['BioBridge' + pascalId + 'Visuals'] || window['BIOBRIDGE_TOPIC_' + topicId.toUpperCase().replace(/-/g, '_') + '_VISUALS'] || null;
      let visualHtml = '';
      if (visualPkg) {
        if (stageOrder === 3) {
          if (typeof visualPkg.renderStage3Visual === 'function') {
            visualHtml = visualPkg.renderStage3Visual(mode, topicId);
          } else if (typeof visualPkg.renderMechanism1 === 'function') {
            visualHtml = visualPkg.renderMechanism1(mode, topicId);
          }
        } else if (stageOrder === 4) {
          if (typeof visualPkg.renderStage4Visual === 'function') {
            visualHtml = visualPkg.renderStage4Visual(mode, topicId);
          } else if (typeof visualPkg.renderMechanism2 === 'function') {
            visualHtml = visualPkg.renderMechanism2(mode, topicId);
          }
        }
      }

      const title = stg ? stg.title : `Mechanism Part ${stageOrder - 2}`;
      const titleVi = stg ? (stg.titleVi || '') : '';
      const subtitle = stg ? (stg.subtitle || '') : '';
      const subtitleVi = stg ? (stg.subtitleVi || '') : '';

      return `
        <div class="card mechanism-card" style="padding: 24px; margin-bottom: 20px;">
          <div class="mechanism-concept-badge" style="display:inline-block; font-size:12px; font-weight:700; color:var(--topic-accent-color, #2F7D32); text-transform:uppercase; margin-bottom:8px;">
            ${mode === 'immersion' ? 'BIOLOGY 12 TEXTBOOK · MECHANISM FOCUS' : (isBridge ? 'SGK Sinh học 12 · Trọng tâm cơ chế (Mechanism Focus)' : 'Biology 12 · Mechanism Focus')}
          </div>
          <h2 style="font-size:20px; font-weight:700; margin-bottom:8px; color:var(--color-text-primary, #1A202C);">${title}</h2>
          ${(isBridge || isScaffold) && titleVi ? `<div style="font-size:15px; font-weight:600; color:var(--topic-accent-color, #2F7D32); margin-bottom:12px;">${titleVi}</div>` : ''}
          <p style="font-size:15px; line-height:1.6; color:var(--color-text-secondary, #4A5568); margin-bottom:8px;">${subtitle}</p>
          ${(isBridge || isScaffold) && subtitleVi ? `<p style="font-size:14px; line-height:1.5; color:var(--color-text-muted, #718096); font-style:italic;">${subtitleVi}</p>` : ''}
          ${visualHtml ? `<div class="mechanism-visual-wrap" style="margin-top:20px;">${visualHtml}</div>` : ''}
        </div>
      `;
    }

    function renderDefaultVisualLabWorkspace(topicId) {
      const reg = window.BioBridgeTopicRegistry;
      const pkg = reg ? reg.get(topicId) : null;
      const parts = topicId.split('-');
      const pascalId = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
      const labPkg = window['BioBridge' + pascalId + 'Lab'] || window['BIOBRIDGE_TOPIC_' + topicId.toUpperCase().replace(/-/g, '_') + '_LAB'] || null;
      if (labPkg) {
        if (typeof labPkg.renderVisualLab === 'function') {
          return labPkg.renderVisualLab(topicId);
        }
        if (typeof labPkg.renderVisualLabWorkspace === 'function') {
          return labPkg.renderVisualLabWorkspace(topicId);
        }
      }
      return `
        <div class="visual-lab-placeholder" style="text-align:center; padding:40px 20px;">
          <div style="font-size:36px; margin-bottom:12px;">🔬</div>
          <h3 style="font-size:18px; font-weight:700; margin-bottom:8px;">Visual Simulation Workspace</h3>
          <p style="font-size:14px; color:var(--color-text-secondary, #4A5568); max-width:500px; margin:0 auto 16px;">
            Interactive simulation module for ${pkg ? pkg.title : topicId}.
          </p>
        </div>
      `;
    }

    function completeStage(topicId, stageId, progressPct) {
      if (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function' && topicId !== 'dna-replication') {
        const s = window.BioBridgeTopicStateAdapter.load(topicId) || {};
        if (!s.completedStages) s.completedStages = [];
        if (s.completedStages.indexOf(stageId) === -1) {
          s.completedStages.push(stageId);
        }
        if (progressPct && (!s.progress || s.progress < progressPct)) {
          s.progress = progressPct;
        }
        window.BioBridgeTopicStateAdapter.save(topicId, s);
      } else if (window.BioBridgeState && typeof window.BioBridgeState.completeStage === 'function') {
        window.BioBridgeState.completeStage(stageId);
      }
    }

    function registerTopic(topicId, customHandlers) {
      if (!topicId || typeof topicId !== 'string') return;
      const handlers = customHandlers || {};
      _registeredTopics[topicId] = handlers;

      const router = window.BioBridgeRouter;
      if (!router || typeof router.registerRoute !== 'function') return;

      const reg = window.BioBridgeTopicRegistry;
      const pkg = reg ? reg.get(topicId) : null;
      const routes = (pkg && pkg.routes) || {};
      const stages = (pkg && pkg.stages) || [];
      const stg3 = stages[2] || { id: 'stage3', route: `#/${topicId}/stage3` };
      const stg4 = stages[3] || { id: 'stage4', route: `#/${topicId}/stage4` };

      const landingHash = routes.landing || `#/${topicId}`;
      const dashboardHash = routes.dashboard || `#/${topicId}/dashboard`;
      const journeyHash = routes.journey || `#/${topicId}/journey`;
      const discoverHash = routes.discover || `#/${topicId}/discover`;
      const biolexiconHash = routes.biolexicon || `#/${topicId}/biolexicon`;
      const stage3Hash = stg3.route || routes[stg3.id] || `#/${topicId}/${stg3.id}`;
      const stage4Hash = stg4.route || routes[stg4.id] || `#/${topicId}/${stg4.id}`;
      const visualLabHash = routes.visualLab || `#/${topicId}/visual-lab`;
      const practiceHash = routes.practice || `#/${topicId}/practice`;
      const practiceResultHash = routes.practiceResult || `#/${topicId}/practice-result`;
      const explainHash = routes.explain || `#/${topicId}/explain`;
      const checkReflectHash = routes.checkReflect || `#/${topicId}/check-reflect`;
      const progressHash = routes.progress || `#/my-progress/${topicId}`;

      const title = (pkg && pkg.title) || (pkg && pkg.metadata && pkg.metadata.title) || topicId;

      const pascalId = topicId.split('-').map(function(s) { return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
      const dynamicVis = window['BioBridge' + pascalId + 'Visuals'] || window['BIOBRIDGE_TOPIC_' + topicId.toUpperCase().replace(/-/g, '_') + '_VISUALS'];
      const dynamicLab = window['BioBridge' + pascalId + 'Lab'] || window['BIOBRIDGE_TOPIC_' + topicId.toUpperCase().replace(/-/g, '_') + '_LAB'];
      const dynamicPrac = window['BioBridge' + pascalId + 'Practice'] || window['BIOBRIDGE_TOPIC_' + topicId.toUpperCase().replace(/-/g, '_') + '_PRACTICE'];

      const defs = [
        {
          hash: landingHash,
          id: `${topicId}-landing`,
          title: title,
          viewKey: 'landing',
          render: function() { return handlers.renderLanding ? handlers.renderLanding() : window.BioBridgeComponents.renderTopicHome(topicId); },
          attachEvents: function() {
            if (handlers.attachLandingEvents) {
              handlers.attachLandingEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('landing', topicId);
            }
          }
        },
        {
          hash: dashboardHash,
          id: `${topicId}-dashboard`,
          title: `Dashboard · ${title}`,
          viewKey: 'dashboard',
          render: function() { return handlers.renderDashboard ? handlers.renderDashboard() : window.BioBridgeComponents.renderTopicDashboard(topicId); },
          attachEvents: function() {
            if (handlers.attachDashboardEvents) {
              handlers.attachDashboardEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('dashboard', topicId);
            }
          }
        },
        {
          hash: journeyHash,
          id: `${topicId}-journey`,
          title: `Learning Journey · ${title}`,
          viewKey: 'journey',
          render: function() { return handlers.renderJourney ? handlers.renderJourney() : window.BioBridgeComponents.renderTopicJourney(topicId); },
          attachEvents: function() {
            if (handlers.attachJourneyEvents) {
              handlers.attachJourneyEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('journey', topicId);
            }
          }
        },
        {
          hash: discoverHash,
          id: `${topicId}-discover`,
          title: `Stage 1: Discover · ${title}`,
          viewKey: 'discover',
          render: function() { return handlers.renderDiscover ? handlers.renderDiscover() : window.BioBridgeComponents.renderTopicDiscover(topicId); },
          attachEvents: function() {
            if (handlers.attachDiscoverEvents) {
              handlers.attachDiscoverEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('discover', topicId);
            }
          }
        },
        {
          hash: biolexiconHash,
          id: `${topicId}-biolexicon`,
          title: `Stage 2: BioLexicon · ${title}`,
          viewKey: 'biolexicon',
          render: function() { return handlers.renderBiolexicon ? handlers.renderBiolexicon() : window.BioBridgeComponents.renderTopicBioLexicon(topicId); },
          attachEvents: function() {
            if (handlers.attachBiolexiconEvents) {
              handlers.attachBiolexiconEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('biolexicon', topicId);
            }
          }
        },
        {
          hash: stage3Hash,
          id: `${topicId}-${stg3.id}`,
          title: `Stage 3: ${stg3.title || 'Mechanism 1'} · ${title}`,
          viewKey: stg3.id,
          render: function() {
            if (handlers.renderStage3) return handlers.renderStage3();
            var content = handlers.renderStage3Content ? handlers.renderStage3Content() : renderDefaultMechanismContent(topicId, 3);
            return window.BioBridgeComponents.renderTopicStage3(topicId, content);
          },
          attachEvents: function() {
            if (handlers.attachStage3Events) {
              handlers.attachStage3Events();
            } else if (dynamicVis && typeof dynamicVis.attachStage3Events === 'function') {
              dynamicVis.attachStage3Events();
            } else if (dynamicVis && typeof dynamicVis.attachEvents === 'function') {
              dynamicVis.attachEvents('stage3');
            }
            var btnNext = document.getElementById('btn-next-stage');
            if (btnNext) {
              btnNext.addEventListener('click', function() {
                completeStage(topicId, stg3.id, stg3.progressOnComplete || 40);
              });
            }
          }
        },
        {
          hash: stage4Hash,
          id: `${topicId}-${stg4.id}`,
          title: `Stage 4: ${stg4.title || 'Mechanism 2'} · ${title}`,
          viewKey: stg4.id,
          render: function() {
            if (handlers.renderStage4) return handlers.renderStage4();
            var content = handlers.renderStage4Content ? handlers.renderStage4Content() : renderDefaultMechanismContent(topicId, 4);
            return window.BioBridgeComponents.renderTopicStage4(topicId, content);
          },
          attachEvents: function() {
            if (handlers.attachStage4Events) {
              handlers.attachStage4Events();
            } else if (dynamicVis && typeof dynamicVis.attachStage4Events === 'function') {
              dynamicVis.attachStage4Events();
            } else if (dynamicVis && typeof dynamicVis.attachEvents === 'function') {
              dynamicVis.attachEvents('stage4');
            }
            var btnNext = document.getElementById('btn-next-stage');
            if (btnNext) {
              btnNext.addEventListener('click', function() {
                completeStage(topicId, stg4.id, stg4.progressOnComplete || 54);
              });
            }
          }
        },
        {
          hash: visualLabHash,
          id: `${topicId}-visual-lab`,
          title: `Stage 5: Visual Lab · ${title}`,
          viewKey: 'visualLab',
          render: function() {
            if (handlers.renderVisualLab) return handlers.renderVisualLab();
            var content = handlers.renderVisualLabWorkspace ? handlers.renderVisualLabWorkspace() : renderDefaultVisualLabWorkspace(topicId);
            return window.BioBridgeComponents.renderTopicVisualLab(topicId, content);
          },
          attachEvents: function() {
            if (handlers.attachVisualLabEvents) {
              handlers.attachVisualLabEvents();
            } else if (dynamicLab && typeof dynamicLab.attachEvents === 'function') {
              dynamicLab.attachEvents();
            }
            var btnNext = document.getElementById('btn-next-stage');
            if (btnNext) {
              btnNext.addEventListener('click', function() {
                completeStage(topicId, 'visualLab', 71);
              });
            }
          }
        },
        {
          hash: practiceHash,
          id: `${topicId}-practice`,
          title: `Stage 6: Practice & Games · ${title}`,
          viewKey: 'practice',
          render: function() {
            var actId = (typeof getActivePracticeActivity === 'function') ? getActivePracticeActivity(topicId) : null;
            return handlers.renderPracticeHub ? handlers.renderPracticeHub(actId) : window.BioBridgeComponents.renderPracticeHub(topicId, actId);
          },
          attachEvents: function() {
            var actId = (typeof getActivePracticeActivity === 'function') ? getActivePracticeActivity(topicId) : null;
            if (handlers.attachPracticeEvents) {
              handlers.attachPracticeEvents(actId);
            } else if (dynamicPrac && typeof dynamicPrac.attachPracticeEvents === 'function') {
              dynamicPrac.attachPracticeEvents(actId);
            }
            if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('practice', topicId);
            }
          }
        },
        {
          hash: practiceResultHash,
          id: `${topicId}-practice-result`,
          title: `Practice Results · ${title}`,
          viewKey: 'practiceResult',
          render: function() { return handlers.renderPracticeResult ? handlers.renderPracticeResult() : window.BioBridgeComponents.renderPracticeResult(topicId); },
          attachEvents: function() {
            if (handlers.attachPracticeResultEvents) {
              handlers.attachPracticeResultEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('practice-result', topicId);
            }
          }
        },
        {
          hash: explainHash,
          id: `${topicId}-explain`,
          title: `Stage 7: Explain · ${title}`,
          viewKey: 'explain',
          render: function() { return handlers.renderExplain ? handlers.renderExplain() : window.BioBridgeComponents.renderTopicExplain(topicId); },
          attachEvents: function() {
            if (handlers.attachExplainEvents) {
              handlers.attachExplainEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('explain', topicId);
            }
          }
        },
        {
          hash: checkReflectHash,
          id: `${topicId}-check-reflect`,
          title: `Stage 8: Check & Reflect · ${title}`,
          viewKey: 'checkReflect',
          render: function() { return handlers.renderCheckReflect ? handlers.renderCheckReflect() : window.BioBridgeComponents.renderCheckReflect(topicId); },
          attachEvents: function() {
            if (handlers.attachCheckReflectEvents) {
              handlers.attachCheckReflectEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('check-reflect', topicId);
            }
          }
        },
        {
          hash: progressHash,
          id: `${topicId}-my-progress`,
          title: `My Progress · ${title}`,
          viewKey: 'myProgress',
          render: function() { return handlers.renderMyProgress ? handlers.renderMyProgress() : window.BioBridgeComponents.renderTopicMyProgress(topicId); },
          attachEvents: function() {
            if (handlers.attachMyProgressEvents) {
              handlers.attachMyProgressEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('my-progress', topicId);
            }
          }
        }
      ];

      // Also register alternate route if progress has both #/my-progress/<id> and #/<id>/my-progress
      var altProgressHash = `#/${topicId}/my-progress`;
      if (altProgressHash !== progressHash) {
        defs.push({
          hash: altProgressHash,
          id: `${topicId}-my-progress-alt`,
          title: `My Progress · ${title}`,
          viewKey: 'myProgress',
          render: function() { return handlers.renderMyProgress ? handlers.renderMyProgress() : window.BioBridgeComponents.renderTopicMyProgress(topicId); },
          attachEvents: function() {
            if (handlers.attachMyProgressEvents) {
              handlers.attachMyProgressEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('my-progress', topicId);
            }
          }
        });
      }

      // Also register alternate route if practice-result has plural #/<id>/practice-results
      var altPracticeResultsHash = `#/${topicId}/practice-results`;
      if (altPracticeResultsHash !== practiceResultHash) {
        defs.push({
          hash: altPracticeResultsHash,
          id: `${topicId}-practice-results-alt`,
          title: `Practice Results · ${title}`,
          viewKey: 'practiceResult',
          render: function() { return handlers.renderPracticeResult ? handlers.renderPracticeResult() : window.BioBridgeComponents.renderPracticeResult(topicId); },
          attachEvents: function() {
            if (handlers.attachPracticeResultEvents) {
              handlers.attachPracticeResultEvents();
            } else if (window.BioBridgeViews && typeof window.BioBridgeViews.attachEvents === 'function') {
              window.BioBridgeViews.attachEvents('practice-result', topicId);
            }
          }
        });
      }

      defs.forEach(function(d) {
        // Safe lock: Never overwrite an existing route registered by a dedicated topic view
        const existing = router.getRoute(d.hash);
        if (existing && existing.topicId === topicId && existing.id !== d.id && !handlers._forceOverwrite) {
          return;
        }
        router.registerRoute(d.hash, {
          id: d.id,
          title: d.title,
          topicId: topicId,
          render: d.render,
          attachEvents: d.attachEvents
        });
      });
    }

    function autoRegisterAll() {
      var reg = window.BioBridgeTopicRegistry;
      if (!reg || typeof reg.list !== 'function') return;
      var allTopics = reg.list({ includeLegacy: false });
      allTopics.forEach(function(pkg) {
        if (!pkg || !pkg.metadata || !pkg.metadata.id) return;
        var tid = pkg.metadata.id;
        // dna-replication uses its reference views directly
        if (tid === 'dna-replication') return;
        // Skip topics that have their own dedicated view modules
        if (tid === 'gene-structure-genome' && (window.BioBridgeGeneStructureGenomeViews || window.BIOBRIDGE_TOPIC_GENE_STRUCTURE_GENOME_VIEWS)) return;
        if (tid === 'rna-transcription' && (window.BioBridgeRnaTranscriptionViews || window.BIOBRIDGE_TOPIC_RNA_TRANSCRIPTION_VIEWS)) return;
        if (tid === 'genetic-code' && (window.BioBridgeGeneticCodeViews || window.BIOBRIDGE_TOPIC_GENETIC_CODE_VIEWS)) return;
        if (tid === 'gene-expression') return;
        var pascal = tid.split('-').map(function(s){ return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
        if (window['BioBridge' + pascal + 'Views']) return;

        registerTopic(tid, _registeredTopics[tid] || {});
      });
    }

    return {
      registerTopic: registerTopic,
      autoRegisterAll: autoRegisterAll,
      renderDefaultMechanismContent: renderDefaultMechanismContent,
      renderDefaultVisualLabWorkspace: renderDefaultVisualLabWorkspace,
      completeStage: completeStage,
      isTopicRegistered: function(topicId) { return !!_registeredTopics[topicId]; },
      getRegisteredTopics: function() { return Object.keys(_registeredTopics); }
    };
  })();

  window.BioBridgeTopicShell = BioBridgeTopicShell;
  window.BioBridgeComponents.TopicShell = BioBridgeTopicShell;
  try {
    BioBridgeTopicShell.autoRegisterAll();
  } catch (e) {
    // defer to DOMContentLoaded
  }

  // ==========================================================================
  // GLOBAL HEADER CONTROLLER
  // ==========================================================================
  function renderHeader() {
    const headerContainer = document.getElementById('global-header-container');
    if (!headerContainer) return;

    const state = window.BioBridgeState ? window.BioBridgeState.getState() : { learningMode: 'scaffold' };
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : (state.learningMode || 'scaffold');
    const currentHash = (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentHash)
      ? window.BioBridgeRouter.getCurrentHash()
      : (window.location.hash || '');

    if (typeof document !== 'undefined') {
      if (document.body) {
        document.body.classList.remove('mode-bridge', 'mode-scaffold', 'mode-immersion');
        document.body.classList.add('mode-' + currentMode);
        document.body.setAttribute('data-learning-mode', currentMode);
      }
      const appRoot = document.getElementById('app-root');
      if (appRoot) {
        appRoot.classList.remove('mode-bridge', 'mode-scaffold', 'mode-immersion');
        appRoot.classList.add('mode-' + currentMode);
      }
    }

    if (window.BioBridgePlatform && typeof window.BioBridgePlatform.applyThemeAndBackdrop === 'function') {
      window.BioBridgePlatform.applyThemeAndBackdrop(currentHash);
    }

    const pointsSummary = (window.BioBridgePoints && typeof window.BioBridgePoints.getPointsSummary === 'function')
      ? window.BioBridgePoints.getPointsSummary()
      : { totalPoints: 0, rankTitle: 'Cell Explorer', rankIcon: '🌱' };

    const cleanHash = (currentHash || '').split('?')[0];
    const hasPlatform = !!window.BioBridgePlatform;
    const isPlatformRoute = hasPlatform && typeof window.BioBridgePlatform.isPlatformRoute === 'function' && window.BioBridgePlatform.isPlatformRoute(cleanHash);
    const isGene = cleanHash.indexOf('/gene-expression') !== -1;
    const isHome = isPlatformRoute
      ? (cleanHash === '#/home' || cleanHash === '#/welcome')
      : (cleanHash === '#/dna-replication' || cleanHash === '#/gene-expression' || cleanHash === '#' || cleanHash === '#/' || !cleanHash);
    const isProgress = cleanHash.indexOf('/my-progress') !== -1;
    const isLearn = isPlatformRoute
      ? (cleanHash.indexOf('#/learn') === 0)
      : (!isHome && !isProgress && (cleanHash.indexOf('/dna-replication') !== -1 || cleanHash.indexOf('/gene-expression') !== -1));

    const homeRoute = hasPlatform ? '#/home' : (isGene ? '#/gene-expression' : '#/dna-replication');
    const learnRoute = hasPlatform ? '#/learn' : (isGene ? '#/gene-expression/dashboard' : '#/dna-replication/dashboard');
    const progressRoute = hasPlatform ? '#/my-progress' : (isGene ? '#/my-progress/gene-expression' : '#/my-progress/dna-replication');

    const modeDescriptorText = (window.LearningModeEngine && window.LearningModeEngine.getModeDescriptor)
      ? window.LearningModeEngine.getModeDescriptor(currentMode)
      : (currentMode === 'bridge' ? 'English + Vietnamese support' : (currentMode === 'immersion' ? 'English immersion' : 'English first · Vietnamese when needed'));

    const profileObj = (window.ProfileStore && typeof window.ProfileStore.load === 'function')
      ? window.ProfileStore.load()
      : null;
    const avatarInitials = (window.ProfileStore && typeof window.ProfileStore.getInitials === 'function')
      ? window.ProfileStore.getInitials(profileObj)
      : 'S';
    const avatarId = (profileObj && profileObj.avatarId) ? profileObj.avatarId : 'helix-green';
    const avatarTitle = profileObj && profileObj.displayName
      ? ('Student Profile: ' + profileObj.displayName)
      : 'Student Profile';

    headerContainer.innerHTML = `
      <div class="header-container">
        <div class="header-left">
          <a href="${homeRoute}" class="brand-logo" title="BioBridge Home">
            ${ICONS.logo}
            <span>BioBridge</span>
          </a>
          <nav class="header-nav">
            <a href="${homeRoute}" class="nav-link ${isHome ? 'active' : ''}" data-nav="home">Home</a>
            <a href="${learnRoute}" class="nav-link ${isLearn ? 'active' : ''}" data-nav="learn">Learn</a>
            <a href="${progressRoute}" class="nav-link ${isProgress ? 'active' : ''}" data-nav="progress">My Progress</a>
          </nav>
        </div>

        <div class="header-right">
          <button class="header-points-pill" id="header-points-pill" type="button" title="BioPoints: ${pointsSummary.totalPoints} PTS • ${pointsSummary.rankTitle} (Click to view rewards)" aria-label="BioPoints: ${pointsSummary.totalPoints} PTS">
            <span class="points-pill-icon" aria-hidden="true">⚡</span>
            <strong class="points-pill-value" id="header-points-value">${pointsSummary.totalPoints}</strong>
            <span class="points-pill-unit">PTS</span>
            <span class="points-pill-rank-badge" aria-hidden="true">${pointsSummary.rankIcon}</span>
          </button>

          <button class="header-icon-btn" id="btn-search" title="Search">
            ${ICONS.search}
          </button>

          <div class="learning-mode-box">
            <span class="mode-box-label">Learning Mode</span>
            <div class="mode-selector-pill" role="group" aria-label="Learning Mode">
              <button class="mode-btn ${currentMode === 'bridge' ? 'active' : ''}" data-mode="bridge" aria-pressed="${currentMode === 'bridge' ? 'true' : 'false'}" title="BRIDGE - Maximum bilingual support">BRIDGE</button>
              <button class="mode-btn ${currentMode === 'scaffold' ? 'active' : ''}" data-mode="scaffold" aria-pressed="${currentMode === 'scaffold' ? 'true' : 'false'}" title="SCAFFOLD - English-first with selective Vietnamese support">SCAFFOLD</button>
              <button class="mode-btn ${currentMode === 'immersion' ? 'active' : ''}" data-mode="immersion" aria-pressed="${currentMode === 'immersion' ? 'true' : 'false'}" title="IMMERSION - Near English-only scientific learning">IMMERSION</button>
            </div>
            <div class="mode-descriptor" id="mode-descriptor">${modeDescriptorText}</div>
          </div>

          <button class="header-icon-btn" id="btn-notification" title="Notifications">
            ${ICONS.bell}
          </button>

          <div class="user-avatar" id="user-avatar" data-avatar-id="${avatarId}" title="${avatarTitle}" role="button" tabindex="0" aria-label="${avatarTitle}">
            ${avatarInitials}
          </div>

          <button class="header-icon-btn mobile-menu-btn" id="btn-mobile-menu" type="button" aria-label="Open Navigation Menu" title="Menu">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          </button>
        </div>
      </div>

      <!-- Mobile Drawer Backdrop & Drawer Panel -->
      <div class="mobile-drawer-backdrop" id="mobile-drawer-backdrop"></div>
      <div class="mobile-drawer" id="mobile-drawer" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
        <div class="drawer-header">
          <div class="drawer-user-info">
            <div class="user-avatar" data-avatar-id="${avatarId}">${avatarInitials}</div>
            <div class="drawer-user-meta">
              <div class="drawer-user-name">${profileObj && profileObj.displayName ? profileObj.displayName : 'Học sinh BioBridge'}</div>
              <div class="drawer-user-points">⚡ ${pointsSummary.totalPoints} PTS • ${pointsSummary.rankTitle}</div>
            </div>
          </div>
          <button class="drawer-close-btn" id="btn-close-drawer" aria-label="Close Menu">✕</button>
        </div>
        <div class="drawer-body">
          <div class="drawer-section">
            <div class="drawer-section-title">ĐIỀU HƯỚNG CHÍNH</div>
            <a href="${homeRoute}" class="drawer-nav-item ${isHome ? 'active' : ''}" data-nav="home">
              <span>🏠</span> <span>Trang chủ (Home)</span>
            </a>
            <a href="${learnRoute}" class="drawer-nav-item ${isLearn ? 'active' : ''}" data-nav="learn">
              <span>📚</span> <span>Chương trình học (Learn)</span>
            </a>
            <a href="${progressRoute}" class="drawer-nav-item ${isProgress ? 'active' : ''}" data-nav="progress">
              <span>📊</span> <span>Tiến độ tổng hợp (My Progress)</span>
            </a>
            <button class="drawer-nav-item" id="drawer-btn-points" type="button">
              <span>⚡</span> <span>Kho Điểm & Huân chương</span>
            </button>
            <button class="drawer-nav-item" id="drawer-btn-profile" type="button">
              <span>👤</span> <span>Hồ sơ học sinh (Profile)</span>
            </button>
          </div>
          <div class="drawer-section">
            <div class="drawer-section-title">CHẾ ĐỘ HỌC TẬP (LEARNING MODE)</div>
            <div class="drawer-mode-list">
              <button class="drawer-mode-btn ${currentMode === 'bridge' ? 'active' : ''}" data-mode="bridge">
                <strong>BRIDGE</strong>
                <span>Song ngữ Anh - Việt tối đa</span>
              </button>
              <button class="drawer-mode-btn ${currentMode === 'scaffold' ? 'active' : ''}" data-mode="scaffold">
                <strong>SCAFFOLD</strong>
                <span>Tiếng Anh chính, gợi ý tiếng Việt khi cần</span>
              </button>
              <button class="drawer-mode-btn ${currentMode === 'immersion' ? 'active' : ''}" data-mode="immersion">
                <strong>IMMERSION</strong>
                <span>100% Tiếng Anh học thuật</span>
              </button>
            </div>
          </div>
          <div class="drawer-section">
            <div class="drawer-section-title">GIAO DIỆN HỆ THỐNG</div>
            <button class="drawer-theme-btn" id="drawer-btn-toggle-theme" type="button">
              <span class="theme-icon">🌓</span> <span>Chuyển Giao diện Sáng / Tối</span>
            </button>
          </div>
        </div>
      </div>

      <!-- Mobile Bottom Navigation Bar -->
      <nav class="mobile-bottom-nav" id="mobile-bottom-nav" aria-label="Mobile Bottom Navigation">
        <a href="${homeRoute}" class="bottom-nav-item ${isHome ? 'active' : ''}" data-nav="home">
          <span class="bottom-nav-icon">🏠</span>
          <span class="bottom-nav-label">Home</span>
        </a>
        <a href="${learnRoute}" class="bottom-nav-item ${isLearn ? 'active' : ''}" data-nav="learn">
          <span class="bottom-nav-icon">📚</span>
          <span class="bottom-nav-label">Learn</span>
        </a>
        <a href="${progressRoute}" class="bottom-nav-item ${isProgress ? 'active' : ''}" data-nav="progress">
          <span class="bottom-nav-icon">📊</span>
          <span class="bottom-nav-label">Progress</span>
        </a>
        <button class="bottom-nav-item" id="bottom-nav-menu" type="button" aria-label="Open Menu">
          <span class="bottom-nav-icon">☰</span>
          <span class="bottom-nav-label">Menu</span>
        </button>
      </nav>
    `;

    attachHeaderEvents();
    if (window.BioBridgeRouter && window.BioBridgeRouter.updateHeaderNav) {
      window.BioBridgeRouter.updateHeaderNav(currentHash);
    }
  }

  function attachHeaderEvents() {
    function openMobileDrawer() {
      const drawer = document.getElementById('mobile-drawer');
      const backdrop = document.getElementById('mobile-drawer-backdrop');
      if (drawer) drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeMobileDrawer() {
      const drawer = document.getElementById('mobile-drawer');
      const backdrop = document.getElementById('mobile-drawer-backdrop');
      if (drawer) drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    const menuBtn = document.getElementById('btn-mobile-menu');
    if (menuBtn) {
      menuBtn.addEventListener('click', openMobileDrawer);
    }

    const bottomMenuBtn = document.getElementById('bottom-nav-menu');
    if (bottomMenuBtn) {
      bottomMenuBtn.addEventListener('click', openMobileDrawer);
    }

    const closeBtn = document.getElementById('btn-close-drawer');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeMobileDrawer);
    }

    const backdrop = document.getElementById('mobile-drawer-backdrop');
    if (backdrop) {
      backdrop.addEventListener('click', closeMobileDrawer);
    }

    const drawerPointsBtn = document.getElementById('drawer-btn-points');
    if (drawerPointsBtn) {
      drawerPointsBtn.addEventListener('click', function() {
        closeMobileDrawer();
        if (window.BioBridgePoints && typeof window.BioBridgePoints.openPointsModal === 'function') {
          window.BioBridgePoints.openPointsModal();
        } else {
          window.location.hash = '#/my-progress';
        }
      });
    }

    const drawerProfileBtn = document.getElementById('drawer-btn-profile');
    if (drawerProfileBtn) {
      drawerProfileBtn.addEventListener('click', function() {
        closeMobileDrawer();
        window.location.hash = '#/profile';
      });
    }

    const drawerThemeBtn = document.getElementById('drawer-btn-toggle-theme');
    if (drawerThemeBtn) {
      drawerThemeBtn.addEventListener('click', function() {
        if (window.BioBridgePlatform && typeof window.BioBridgePlatform.toggleTheme === 'function') {
          window.BioBridgePlatform.toggleTheme();
        }
      });
    }

    const drawerModeBtns = document.querySelectorAll('.drawer-mode-btn');
    drawerModeBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const selectedMode = e.currentTarget.getAttribute('data-mode');
        closeMobileDrawer();
        if (window.LearningModeEngine) {
          window.LearningModeEngine.setMode(selectedMode);
        } else if (window.BioBridgeState) {
          window.BioBridgeState.setLearningMode(selectedMode);
        }
      });
    });

    const drawerNavLinks = document.querySelectorAll('.drawer-nav-item');
    drawerNavLinks.forEach(link => {
      link.addEventListener('click', function() {
        closeMobileDrawer();
      });
    });

    const modeBtns = document.querySelectorAll('.mode-btn');
    modeBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const selectedMode = e.currentTarget.getAttribute('data-mode');
        // Pre-save explain textarea draft if present
        const explainTa = document.getElementById('explain-textarea');
        if (explainTa && window.BioBridgeState && typeof window.BioBridgeState.saveExplainResponse === 'function') {
          try {
            window.BioBridgeState.saveExplainResponse(explainTa.value);
          } catch (err) {}
        }
        if (window.LearningModeEngine) {
          window.LearningModeEngine.setMode(selectedMode);
        } else if (window.BioBridgeState) {
          window.BioBridgeState.setLearningMode(selectedMode);
        }
      });
    });

    const pointsBtn = document.getElementById('header-points-pill');
    if (pointsBtn) {
      pointsBtn.addEventListener('click', function() {
        if (window.BioBridgePoints && typeof window.BioBridgePoints.openPointsModal === 'function') {
          window.BioBridgePoints.openPointsModal();
        } else {
          window.location.hash = '#/my-progress';
        }
      });
    }

    const searchBtn = document.getElementById('btn-search');
    if (searchBtn) {
      searchBtn.addEventListener('click', function() {
        if (window.BioBridgePlatform && typeof window.BioBridgePlatform.openSearchModal === 'function') {
          window.BioBridgePlatform.openSearchModal();
        } else {
          alert('Search is available in upcoming learning phases.');
        }
      });
    }

    const notifBtn = document.getElementById('btn-notification');
    if (notifBtn) {
      notifBtn.addEventListener('click', function() {
        if (window.BioBridgePoints && typeof window.BioBridgePoints.openPointsModal === 'function') {
          window.BioBridgePoints.openPointsModal();
        } else {
          alert('No new notifications.');
        }
      });
    }

    const avatarBtn = document.getElementById('user-avatar');
    if (avatarBtn) {
      avatarBtn.addEventListener('click', function() {
        window.location.hash = '#/profile';
      });
      avatarBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.location.hash = '#/profile';
        }
      });
    }
  }

  // ==========================================================================
  // BIOLEXICON HELPERS & SPEECH/AUDIO ENGINE (Phase 3)
  // Note: search & audio recording variables (currentBiolexiconSearch, mediaRecorder, etc.) are declared at closure top

  // Note: TERM_IPA and SLOW_TERM_PARTS have been extracted to window.BIOBRIDGE_DATA.biolexicon in Step 25B.

  // Cache voices and handle async onvoiceschanged
  let cachedVoices = [];
  function updateCachedVoices() {
    if ('speechSynthesis' in window) {
      cachedVoices = window.speechSynthesis.getVoices() || [];
    }
  }
  if ('speechSynthesis' in window) {
    updateCachedVoices();
    window.speechSynthesis.onvoiceschanged = updateCachedVoices;
  }

  function getPreferredVoice() {
    if (!cachedVoices || cachedVoices.length === 0) {
      updateCachedVoices();
    }
    const voices = (cachedVoices && cachedVoices.length > 0) ? cachedVoices : (('speechSynthesis' in window) ? window.speechSynthesis.getVoices() || [] : []);
    if (voices && voices.length > 0) {
      // 1. Natural / Google / Online US English voices first
      let selectedVoice = voices.find(function(v) {
        const lang = (v.lang || '').replace('_', '-');
        const name = v.name || '';
        return (lang === 'en-US' || lang.startsWith('en-US')) && (name.includes('Natural') || name.includes('Google') || name.includes('Online'));
      });
      // 2. Any en-US voice
      if (!selectedVoice) {
        selectedVoice = voices.find(function(v) {
          const lang = (v.lang || '').replace('_', '-');
          return lang === 'en-US' || lang.startsWith('en-US');
        });
      }
      // 3. Any English voice (en-GB, en-CA, en-AU, etc.)
      if (!selectedVoice) {
        selectedVoice = voices.find(function(v) {
          const lang = (v.lang || '').toLowerCase();
          return lang.startsWith('en');
        });
      }
      // STRICT SAFETY: NEVER fallback to non-English voice (e.g. vi-VN).
      // If no English voice is explicitly found, return null so utterance.lang = 'en-US' allows the engine to pick English.
      return selectedVoice || null;
    }
    return null;
  }

  let activeSpeechToken = 0;
  let activeSpeechTimer = null;
  let currentUtteranceRef = null;

  function cancelSpeech() {
    activeSpeechToken++;
    if (activeSpeechTimer) {
      clearTimeout(activeSpeechTimer);
      activeSpeechTimer = null;
    }
    currentUtteranceRef = null;
    if ('speechSynthesis' in window) {
      try {
        window.speechSynthesis.cancel();
      } catch (e) {
        console.warn('[BioBridge Speech] Cancel error:', e);
      }
    }
  }

  // Cancel any ongoing speech on route / hash changes
  window.addEventListener('hashchange', function() {
    cancelSpeech();
  });

  function getSpeechText(term) {
    if (!term) return '';
    let text = term;
    
    // Replace biological abbreviations and notations with crystal-clear phonetic English words
    // DNA / RNA variants
    text = text.replace(/\bDNA\b/gi, 'D N A');
    text = text.replace(/\bmRNA\b/g, 'm R N A');
    text = text.replace(/\btRNA\b/g, 't R N A');
    text = text.replace(/\brRNA\b/g, 'r R N A');
    text = text.replace(/\bcDNA\b/g, 'c D N A');
    text = text.replace(/\bsnRNA\b/g, 's n R N A');
    text = text.replace(/\bRNA\b/g, 'R N A');
    
    // Lac operon terms
    text = text.replace(/\blac operon\b/gi, 'lack operon');
    text = text.replace(/\blacI\b/g, 'lack eye');
    text = text.replace(/\blacZ\b/g, 'lack zee');
    text = text.replace(/\blacY\b/g, 'lack why');
    text = text.replace(/\blacA\b/g, 'lack ay');
    text = text.replace(/\blac\b/gi, 'lack');
    
    // Mutagens & notations
    text = text.replace(/\b5-BU\b/g, '5 B U');
    text = text.replace(/\b5-Bromouracil\b/gi, '5 bromo uracil');
    text = text.replace(/5[′']/g, '5 prime');
    text = text.replace(/3[′']/g, '3 prime');
    text = text.replace(/\bHbA\b/g, 'H B A');
    text = text.replace(/\bHbS\b/g, 'H B S');
    text = text.replace(/\bSSB\b/g, 'S S B');
    text = text.replace(/\bdNTP\b/g, 'd N T P');
    text = text.replace(/\bdATP\b/g, 'd A T P');
    text = text.replace(/\bdTTP\b/g, 'd T T P');
    text = text.replace(/\bdGTP\b/g, 'd G T P');
    text = text.replace(/\bdCTP\b/g, 'd C T P');
    
    // Codons & Sequences
    text = text.replace(/\bAUG\b/g, 'A U G');
    text = text.replace(/\bUAA\b/g, 'U A A');
    text = text.replace(/\bUAG\b/g, 'U A G');
    text = text.replace(/\bUGA\b/g, 'U G A');
    text = text.replace(/\bGAG\b/g, 'G A G');
    text = text.replace(/\bGUG\b/g, 'G U G');
    text = text.replace(/\bAAG\b/g, 'A A G');
    text = text.replace(/\bAAA\b/g, 'A A A');
    
    // Specialized biological terms pronunciation clarity
    text = text.replace(/\bhelicase\b/gi, 'hel-ih-kace');
    text = text.replace(/\bligase\b/gi, 'lye-gace');
    text = text.replace(/\bcolchicine\b/gi, 'kohl-chih-seen');
    text = text.replace(/\bpolysome\b/gi, 'pah-lee-sohm');

    // Clean up parenthesis notes like "(mRNA)", "(5-BU)", "(P)", "(O)"
    text = text.replace(/\(([^)]+)\)/g, ', $1');
    return text.trim();
  }

  // Pre-clean term name before speech synthesis (strips parenthetical subtitle notes and slash alternatives)
  function getTermSpeechText(term) {
    if (!term) return '';
    let text = String(term).trim();
    // Strip parenthesized annotations e.g. "Trisomy (2n + 1)" -> "Trisomy", "Locus (plural: loci)" -> "Locus", "Pure line (True-breeding line)" -> "Pure line", "A site (Aminoacyl site)" -> "A site"
    text = text.replace(/\s*\([^)]*\)/g, '');
    // Strip slash alternatives e.g. "Dominant allele / trait" -> "Dominant allele"
    text = text.replace(/\s*\/.*$/, '');
    return getSpeechText(text.trim());
  }

  function speakTerm(term, rate) {
    if (!('speechSynthesis' in window)) {
      console.warn('[BioBridge Speech] SpeechSynthesis not supported in this browser.');
      return;
    }
    try {
      cancelSpeech(); // Abort any active speech or queued slow parts
      const token = activeSpeechToken;

      const speechText = getTermSpeechText(term);
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = 'en-US';
      utterance.rate = (typeof rate === 'number') ? rate : 0.85;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voice = getPreferredVoice();
      if (voice) {
        utterance.voice = voice;
      }

      currentUtteranceRef = utterance;
      utterance.onend = function() {
        if (currentUtteranceRef === utterance) {
          currentUtteranceRef = null;
        }
      };
      utterance.onerror = function() {
        if (currentUtteranceRef === utterance) {
          currentUtteranceRef = null;
        }
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('[BioBridge Speech] Speak error:', err);
    }
  }

  function speakSlowTerm(termObj) {
    if (!('speechSynthesis' in window)) {
      console.warn('[BioBridge Speech] SpeechSynthesis not supported in this browser.');
      return;
    }
    try {
      cancelSpeech(); // Abort any active speech
      const token = activeSpeechToken;

      // Extract English term text
      let rawTerm = '';
      if (typeof termObj === 'string') {
        rawTerm = termObj;
      } else if (termObj && termObj.term) {
        rawTerm = termObj.term;
      } else if (termObj && termObj.id) {
        rawTerm = termObj.id;
      }

      if (!rawTerm) return;

      const speechText = getTermSpeechText(rawTerm);
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = 'en-US';
      // Rate 0.62 provides a crisp, perfectly articulated learner speed without artificial phonetic distortion
      utterance.rate = 0.62;
      utterance.pitch = 1.0;
      utterance.volume = 1.0;

      const voice = getPreferredVoice();
      if (voice) {
        utterance.voice = voice;
      }

      currentUtteranceRef = utterance;
      utterance.onend = function() {
        if (currentUtteranceRef === utterance) {
          currentUtteranceRef = null;
        }
      };
      utterance.onerror = function(err) {
        if (currentUtteranceRef === utterance) {
          currentUtteranceRef = null;
        }
        console.warn('[BioBridge Speech] Slow utterance error:', err);
      };

      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn('[BioBridge Speech] Speak slow error:', err);
    }
  }

  function startRecording(onSuccess, onError) {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      recordingNotice = 'Microphone recording is unavailable in this browser mode. You can continue learning without recording.';
      if (onError) onError();
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(function(stream) {
        audioChunks = [];
        mediaRecorder = new MediaRecorder(stream);
        mediaRecorder.ondataavailable = function(e) {
          if (e.data && e.data.size > 0) {
            audioChunks.push(e.data);
          }
        };
        mediaRecorder.onstop = function() {
          stream.getTracks().forEach(function(track) { track.stop(); });
          userAudioBlob = new Blob(audioChunks, { type: 'audio/webm' });
          if (userAudioUrl) URL.revokeObjectURL(userAudioUrl);
          userAudioUrl = URL.createObjectURL(userAudioBlob);
          isRecording = false;
          recordingNotice = 'Recording saved! Click PLAY MY VOICE to listen.';
          const container = document.getElementById('main-content');
          if (container && window.BioBridgeViews) {
            container.innerHTML = window.BioBridgeViews.renderBiolexicon();
            window.BioBridgeViews.attachEvents('biolexicon');
          }
        };
        mediaRecorder.start();
        isRecording = true;
        recordingNotice = '🔴 Recording in progress... Click STOP RECORDING when finished.';
        if (onSuccess) onSuccess();
      })
      .catch(function(err) {
        console.warn('[BioBridge Microphone] Access error:', err);
        isRecording = false;
        recordingNotice = 'Microphone recording is unavailable in this browser mode. You can continue learning without recording.';
        if (onError) onError();
      });
  }

  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  }

  function playMyVoice() {
    if (userAudioUrl) {
      try {
        const audio = new Audio(userAudioUrl);
        audio.play().catch(function(e) {
          console.warn('[BioBridge] Play audio error:', e);
        });
      } catch (e) {
        console.warn('[BioBridge] Audio creation error:', e);
      }
    }
  }

  function renderTermsListHtml(allTerms, state, searchQuery, mode) {
    const selectedId = state.selectedBiolexiconTerm || 'dnaPolymerase';
    const explored = state.exploredTerms || [];
    const q = (searchQuery || '').trim().toLowerCase();
    const currentMode = mode || (window.LearningModeEngine ? window.LearningModeEngine.getCurrentMode() : 'scaffold');

    const visibleTerms = q
      ? allTerms.filter(function(t) {
          const matchTerm = t.term.toLowerCase().indexOf(q) !== -1;
          const termVi = t.vi || t.termVi || '';
          const matchVi = currentMode !== 'immersion' && termVi && termVi.toLowerCase().indexOf(q) !== -1;
          return matchTerm || matchVi;
        })
      : allTerms;

    if (visibleTerms.length === 0) {
      return '<li style="padding: 16px; font-size: 13px; color: var(--color-text-muted); text-align: center;">No matching terms found.</li>';
    }

    return visibleTerms.map(function(t) {
      const isSelected = t.id === selectedId;
      const isExplored = explored.indexOf(t.id) !== -1;
      const termVi = t.vi || t.termVi || '';
      let viHtml = '';
      if (currentMode === 'bridge' && termVi) {
        viHtml = `<span class="term-item-vi bridge">${termVi}</span>`;
      } else if (currentMode === 'scaffold' && termVi) {
        viHtml = `<span class="term-item-vi scaffold">${termVi}</span>`;
      }

      return `
        <li>
          <button type="button" class="term-item-btn ${isSelected ? 'selected' : ''}" data-term-id="${t.id}">
            <div class="term-item-text-group">
              <span class="term-item-name">${t.term}</span>
              ${viHtml}
            </div>
            ${isExplored ? '<span class="term-item-check" title="Explored">✓</span>' : ''}
          </button>
        </li>
      `;
    }).join('');
  }

  // Note: LANGUAGE_FRAMES has been extracted to window.BIOBRIDGE_DATA.biolexicon.languageFrames in Step 25B.

  // ==========================================================================
  // BIOLEXICON SCIENTIFIC VISUAL COMPONENTS
  // Source of truth: docs/16_PATCH_BIOLEXICON_VISUALS.md, docs/05_SCIENCE_RULES.md
  // ==========================================================================
  const BioVisuals = {
    // 1. DNA replication: 1 dsDNA molecule -> 2 identical dsDNA molecules (both double-stranded)
    BioVisualDNAReplication: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Title Badge -->
          <rect x="90" y="6" width="280" height="18" rx="4" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
          <text x="230" y="19" font-size="9.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">1 dsDNA MOLECULE → 2 IDENTICAL dsDNA MOLECULES</text>

          <!-- 1 Parental DNA Molecule (Left: x=20 to 145) -->
          <g transform="translate(20, 26)">
            <text x="65" y="14" font-size="10.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Parental DNA</text>
            <text x="65" y="26" font-size="8.5" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">(1 Double Helix / dsDNA)</text>
            
            <!-- Strand 1 (3'->5') -->
            <text x="5" y="44" font-size="9" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">3′</text>
            <line x1="20" y1="41" x2="115" y2="41" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
            <text x="120" y="44" font-size="9" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">5′</text>

            <!-- Base pair rungs -->
            <line x1="35" y1="41" x2="35" y2="69" stroke="#94A3B8" stroke-width="2"/>
            <line x1="55" y1="41" x2="55" y2="69" stroke="#94A3B8" stroke-width="2"/>
            <line x1="75" y1="41" x2="75" y2="69" stroke="#94A3B8" stroke-width="2"/>
            <line x1="95" y1="41" x2="95" y2="69" stroke="#94A3B8" stroke-width="2"/>

            <!-- Strand 2 (5'->3') -->
            <text x="5" y="72" font-size="9" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">5′</text>
            <line x1="20" y1="69" x2="115" y2="69" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
            <text x="120" y="72" font-size="9" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">3′</text>

            <!-- Label badge -->
            <rect x="22" y="80" width="86" height="16" rx="8" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
            <text x="65" y="91" font-size="8" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Both Strands Old</text>
          </g>

          <!-- Replication Process Arrow (Center: x=155 to 225) -->
          <g transform="translate(155, 62)">
            <text x="35" y="-12" font-size="9.5" font-weight="800" fill="#1F6B3B" text-anchor="middle" font-family="Inter, sans-serif">Replication</text>
            <line x1="5" y1="0" x2="55" y2="0" stroke="#1F6B3B" stroke-width="3" stroke-linecap="round"/>
            <polygon points="65,0 53,-5 53,5" fill="#1F6B3B"/>
            <text x="35" y="14" font-size="8" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Enzyme complex</text>
          </g>

          <!-- 2 Daughter DNA Molecules (Right: x=235 to 445) -->
          <g transform="translate(235, 26)">
            <!-- Daughter DNA 1 -->
            <g transform="translate(0, 0)">
              <!-- Template Strand (Old) -->
              <line x1="15" y1="12" x2="105" y2="12" stroke="#1F6B3B" stroke-width="3.5" stroke-linecap="round"/>
              <!-- Rungs -->
              <line x1="32" y1="12" x2="32" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="52" y1="12" x2="52" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="72" y1="12" x2="72" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="92" y1="12" x2="92" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <!-- New Strand -->
              <line x1="15" y1="30" x2="105" y2="30" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
              <text x="115" y="24" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Daughter 1 (dsDNA)</text>
            </g>

            <!-- Daughter DNA 2 -->
            <g transform="translate(0, 44)">
              <!-- New Strand -->
              <line x1="15" y1="12" x2="105" y2="12" stroke="#0284C7" stroke-width="3.5" stroke-linecap="round"/>
              <!-- Rungs -->
              <line x1="32" y1="12" x2="32" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="52" y1="12" x2="52" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="72" y1="12" x2="72" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="92" y1="12" x2="92" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <!-- Template Strand (Old) -->
              <line x1="15" y1="30" x2="105" y2="30" stroke="#1F6B3B" stroke-width="3.5" stroke-linecap="round"/>
              <text x="115" y="24" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Daughter 2 (dsDNA)</text>
            </g>

            <!-- Legend -->
            <rect x="15" y="85" width="10" height="7" rx="2" fill="#1F6B3B"/>
            <text x="29" y="92" font-size="7.5" font-weight="600" fill="#46515A" font-family="Inter, sans-serif">Old strand</text>
            <rect x="75" y="85" width="10" height="7" rx="2" fill="#0284C7"/>
            <text x="89" y="92" font-size="7.5" font-weight="600" fill="#46515A" font-family="Inter, sans-serif">New strand</text>
            <text x="145" y="92" font-size="7.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">2 Double Helices</text>
          </g>
        </svg>
        <div class="term-schematic-caption">DNA replication copies 1 parental double-stranded DNA into 2 identical daughter double-stranded DNA molecules.</div>
      `;
    },

    // 2. template strand: guided synthesis with 3'-ATGCCA-5' and 5'-TACGGT-3'
    BioVisualTemplateStrand: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Template Strand Ribbon (Top) -->
          <g transform="translate(15, 8)">
            <text x="10" y="14" font-size="10.5" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">TEMPLATE STRAND (Guide): 3′ → 5′</text>
            <rect x="0" y="20" width="430" height="34" rx="6" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1.8"/>
            
            <text x="15" y="42" font-size="13" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">3′</text>
            
            <!-- Template Base Badges: A - T - G - C - C - A -->
            <g transform="translate(60, 24)">
              <rect x="0" y="0" width="34" height="26" rx="4" fill="#1F6B3B"/>
              <text x="17" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
              
              <rect x="56" y="0" width="34" height="26" rx="4" fill="#2563EB"/>
              <text x="73" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
              
              <rect x="112" y="0" width="34" height="26" rx="4" fill="#D97706"/>
              <text x="129" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
              
              <rect x="168" y="0" width="34" height="26" rx="4" fill="#7C3AED"/>
              <text x="185" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
              
              <rect x="224" y="0" width="34" height="26" rx="4" fill="#7C3AED"/>
              <text x="241" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
              
              <rect x="280" y="0" width="34" height="26" rx="4" fill="#1F6B3B"/>
              <text x="297" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            
            <text x="405" y="42" font-size="13" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">5′</text>
          </g>

          <!-- Hydrogen Bond Connectors (Middle) -->
          <g transform="translate(75, 64)">
            <!-- A-T (2 bonds) -->
            <line x1="15" y1="0" x2="15" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="19" y1="0" x2="19" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            
            <!-- T-A (2 bonds) -->
            <line x1="71" y1="0" x2="71" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="75" y1="0" x2="75" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            
            <!-- G-C (3 bonds) -->
            <line x1="125" y1="0" x2="125" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="129" y1="0" x2="129" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="133" y1="0" x2="133" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            
            <!-- C-G (3 bonds) -->
            <line x1="181" y1="0" x2="181" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="185" y1="0" x2="185" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="189" y1="0" x2="189" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            
            <!-- C-G (3 bonds) -->
            <line x1="237" y1="0" x2="237" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="241" y1="0" x2="241" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="245" y1="0" x2="245" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            
            <!-- A-T (2 bonds) -->
            <line x1="293" y1="0" x2="293" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="297" y1="0" x2="297" y2="12" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
          </g>

          <!-- New Complementary Strand Ribbon (Bottom) -->
          <g transform="translate(15, 78)">
            <rect x="0" y="0" width="430" height="34" rx="6" fill="#E7F0F7" stroke="#315E7A" stroke-width="1.8"/>
            
            <text x="15" y="22" font-size="13" font-weight="800" fill="#315E7A" font-family="Inter, sans-serif">5′</text>
            
            <!-- New Complementary Base Badges: T - A - C - G - G - T -->
            <g transform="translate(60, 4)">
              <rect x="0" y="0" width="34" height="26" rx="4" fill="#2563EB"/>
              <text x="17" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
              
              <rect x="56" y="0" width="34" height="26" rx="4" fill="#1F6B3B"/>
              <text x="73" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
              
              <rect x="112" y="0" width="34" height="26" rx="4" fill="#7C3AED"/>
              <text x="129" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
              
              <rect x="168" y="0" width="34" height="26" rx="4" fill="#D97706"/>
              <text x="185" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
              
              <rect x="224" y="0" width="34" height="26" rx="4" fill="#D97706"/>
              <text x="241" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
              
              <rect x="280" y="0" width="34" height="26" rx="4" fill="#2563EB"/>
              <text x="297" y="18" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            
            <text x="395" y="22" font-size="13" font-weight="800" fill="#315E7A" font-family="Inter, sans-serif">3′ →</text>
            <text x="10" y="47" font-size="10.5" font-weight="800" fill="#315E7A" font-family="Inter, sans-serif">NEW STRAND (Synthesized 5′ → 3′ by Complementary Base Pairing)</text>
          </g>
        </svg>
        <div class="term-schematic-caption">The 3′ → 5′ template strand guides the synthesis of a complementary new 5′ → 3′ strand (A–T, G–C).</div>
      `;
    },

    // 3. replication fork: Y-shaped structure where duplex opens into 2 template strands
    BioVisualReplicationFork: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Unwound Strands (Left Branches of Y) -->
          <path d="M 30 28 Q 180 32 275 62" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <text x="16" y="32" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">3′</text>
          <text x="50" y="20" font-size="9.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Upper Template (3′ → 5′ toward fork)</text>

          <path d="M 30 112 Q 180 108 275 78" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <text x="16" y="116" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">5′</text>
          <text x="50" y="128" font-size="9.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Lower Template (5′ → 3′ toward fork)</text>

          <!-- Unreplicated Duplex (Right Stem of Y) -->
          <line x1="275" y1="62" x2="430" y2="62" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <line x1="275" y1="78" x2="430" y2="78" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <text x="436" y="66" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">5′</text>
          <text x="436" y="82" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">3′</text>

          <!-- Base pair rungs on duplex -->
          <line x1="295" y1="62" x2="295" y2="78" stroke="#707B82" stroke-width="2"/>
          <line x1="315" y1="62" x2="315" y2="78" stroke="#707B82" stroke-width="2"/>
          <line x1="335" y1="62" x2="335" y2="78" stroke="#707B82" stroke-width="2"/>
          <line x1="355" y1="62" x2="355" y2="78" stroke="#707B82" stroke-width="2"/>
          <line x1="375" y1="62" x2="375" y2="78" stroke="#707B82" stroke-width="2"/>
          <line x1="395" y1="62" x2="395" y2="78" stroke="#707B82" stroke-width="2"/>
          <line x1="415" y1="62" x2="415" y2="78" stroke="#707B82" stroke-width="2"/>

          <text x="355" y="50" font-size="9.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Parental DNA Duplex</text>

          <!-- Y-Junction Indicator & Callout -->
          <ellipse cx="275" cy="70" rx="30" ry="26" fill="#E7F0F7" fill-opacity="0.6" stroke="#315E7A" stroke-width="2" stroke-dasharray="3 3"/>
          
          <rect x="205" y="14" width="140" height="20" rx="5" fill="#315E7A"/>
          <text x="275" y="28" font-size="9" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">REPLICATION FORK</text>
          <line x1="275" y1="34" x2="275" y2="46" stroke="#315E7A" stroke-width="1.8"/>

          <!-- Movement Arrow -->
          <g transform="translate(310, 100)">
            <line x1="0" y1="0" x2="45" y2="0" stroke="#315E7A" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="52,0 42,-4 42,4" fill="#315E7A"/>
            <text x="25" y="14" font-size="8.5" font-weight="700" fill="#315E7A" text-anchor="middle" font-family="Inter, sans-serif">Fork Movement →</text>
          </g>
        </svg>
        <div class="term-schematic-caption">The Y-shaped replication fork forms where double-stranded DNA opens into two template strands.</div>
      `;
    },

    // 4. helicase: unwinds and separates DNA strands at replication fork
    BioVisualHelicase: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Separated Strands behind Helicase -->
          <path d="M 30 25 Q 140 28 205 52" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <path d="M 30 115 Q 140 112 205 88" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <text x="30" y="18" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Separated Template Strand</text>
          <text x="30" y="126" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Separated Template Strand</text>

          <!-- Intact Duplex ahead of Helicase -->
          <line x1="265" y1="62" x2="430" y2="62" stroke="#1F6B3B" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="265" y1="78" x2="430" y2="78" stroke="#1F6B3B" stroke-width="3.5" stroke-linecap="round"/>
          <line x1="285" y1="62" x2="285" y2="78" stroke="#94A3B8" stroke-width="2"/>
          <line x1="310" y1="62" x2="310" y2="78" stroke="#94A3B8" stroke-width="2"/>
          <line x1="335" y1="62" x2="335" y2="78" stroke="#94A3B8" stroke-width="2"/>
          <line x1="360" y1="62" x2="360" y2="78" stroke="#94A3B8" stroke-width="2"/>
          <line x1="385" y1="62" x2="385" y2="78" stroke="#94A3B8" stroke-width="2"/>
          <line x1="410" y1="62" x2="410" y2="78" stroke="#94A3B8" stroke-width="2"/>
          <text x="350" y="50" font-size="9.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Intact DNA Double Helix</text>

          <!-- Helicase Enzyme at Fork Junction -->
          <g transform="translate(195, 42)">
            <rect x="0" y="0" width="70" height="56" rx="14" fill="#174F2E" stroke="#1F6B3B" stroke-width="2"/>
            <text x="35" y="24" font-size="10.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            <text x="35" y="38" font-size="8" font-weight="700" fill="#DCEEDC" text-anchor="middle" font-family="Inter, sans-serif">Unwinds DNA</text>
            <text x="35" y="49" font-size="7.5" font-weight="600" fill="#A7F3D0" text-anchor="middle" font-family="Inter, sans-serif">Breaks H-bonds</text>
          </g>

          <!-- Unwinding Direction Arrow -->
          <g transform="translate(195, 14)">
            <line x1="8" y1="12" x2="62" y2="12" stroke="#174F2E" stroke-width="2" stroke-linecap="round"/>
            <polygon points="68,12 60,8 60,16" fill="#174F2E"/>
            <text x="35" y="5" font-size="8.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Unwinding →</text>
          </g>

          <!-- Scientific Summary Badge -->
          <rect x="55" y="112" width="350" height="20" rx="5" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
          <text x="230" y="125.5" font-size="8.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Breaks hydrogen bonds between complementary bases to separate strands</text>
        </svg>
        <div class="term-schematic-caption">Helicase unwinds the DNA double helix and breaks hydrogen bonds between complementary bases to separate the two template strands.</div>
      `;
    },

    // 5. DNA polymerase: builds 5' -> 3' adding nucleotides
    BioVisualDNAPolymerase: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Template Strand (Top: 3' -> 5') -->
          <text x="20" y="30" font-size="10.5" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">Template Strand: 3′ ──────────────────────────────────────────────→ 5′</text>
          <line x1="20" y1="42" x2="430" y2="42" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>

          <!-- Growing New Strand (Bottom: 5' -> 3') -->
          <line x1="20" y1="74" x2="235" y2="74" stroke="#38A169" stroke-width="4.5" stroke-linecap="round"/>
          <text x="20" y="94" font-size="10.5" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">5′ New Strand (5′ → 3′ synthesis)</text>

          <!-- Paired Base Rungs -->
          <line x1="45" y1="42" x2="45" y2="74" stroke="#707B82" stroke-width="2"/>
          <line x1="80" y1="42" x2="80" y2="74" stroke="#707B82" stroke-width="2"/>
          <line x1="115" y1="42" x2="115" y2="74" stroke="#707B82" stroke-width="2"/>
          <line x1="150" y1="42" x2="150" y2="74" stroke="#707B82" stroke-width="2"/>
          <line x1="185" y1="42" x2="185" y2="74" stroke="#707B82" stroke-width="2"/>

          <!-- 3'-OH Terminus -->
          <circle cx="235" cy="74" r="5" fill="#EF4444"/>
          <text x="235" y="92" font-size="9" font-weight="800" fill="#EF4444" text-anchor="middle" font-family="Inter, sans-serif">3′-OH</text>

          <!-- DNA Polymerase Enzyme -->
          <g transform="translate(205, 20)">
            <rect x="0" y="0" width="125" height="72" rx="16" fill="#315E7A" stroke="#1E3A8A" stroke-width="1.5" opacity="0.95"/>
            <text x="62" y="28" font-size="10.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">DNA Polymerase</text>
            <text x="62" y="42" font-size="8" font-weight="600" fill="#DDE5E8" text-anchor="middle" font-family="Inter, sans-serif">Active site</text>
            <text x="62" y="58" font-size="8" font-weight="700" fill="#FEF3C7" text-anchor="middle" font-family="Inter, sans-serif">Adds to 3′-OH end</text>
          </g>

          <!-- Incoming dNTP -->
          <g transform="translate(365, 58)">
            <circle cx="16" cy="16" r="14" fill="#D97706" stroke="#B45309" stroke-width="1.5"/>
            <text x="16" y="20" font-size="9" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">dNTP</text>
            
            <path d="M 0 16 L -25 16" stroke="#D97706" stroke-width="2" stroke-dasharray="3 3"/>
            <polygon points="-30,16 -22,12 -22,20" fill="#D97706"/>
            <text x="16" y="42" font-size="8" font-weight="700" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">Incoming nucleotide (dNTP)</text>
          </g>

          <!-- Direction Badge -->
          <rect x="130" y="114" width="200" height="20" rx="5" fill="#EDF6EC" stroke="#38A169" stroke-width="1"/>
          <text x="230" y="128" font-size="9.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Direction: 5′ → 3′ Synthesis Only →</text>
        </svg>
        <div class="term-schematic-caption">DNA polymerase builds new DNA exclusively in the 5′ → 3′ direction by adding complementary nucleotides to the 3′-OH end.</div>
      `;
    },

    // 6. primer: provides initial 3'-OH terminus
    BioVisualPrimer: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Template Strand (Top: 3' -> 5') -->
          <text x="25" y="24" font-size="10.5" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">Template DNA Strand (3′ → 5′)</text>
          <line x1="20" y1="38" x2="430" y2="38" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>
          <text x="10" y="42" font-size="11" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">3′</text>
          <text x="435" y="42" font-size="11" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">5′</text>

          <!-- RNA Primer (Orange block: 5' to 3'-OH) -->
          <g transform="translate(60, 60)">
            <rect x="0" y="0" width="110" height="24" rx="4" fill="#FEF3C7" stroke="#D97706" stroke-width="2"/>
            <text x="8" y="16" font-size="10" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">5′</text>
            <text x="55" y="16" font-size="9.5" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">RNA Primer</text>
            
            <!-- Base pair rungs between primer and template -->
            <line x1="25" y1="-22" x2="25" y2="0" stroke="#D97706" stroke-width="1.8"/>
            <line x1="55" y1="-22" x2="55" y2="0" stroke="#D97706" stroke-width="1.8"/>
            <line x1="85" y1="-22" x2="85" y2="0" stroke="#D97706" stroke-width="1.8"/>

            <!-- 3'-OH Terminus -->
            <circle cx="110" cy="12" r="5" fill="#EF4444"/>
            <text x="110" y="38" font-size="9" font-weight="800" fill="#EF4444" text-anchor="middle" font-family="Inter, sans-serif">3′-OH end</text>
            <line x1="110" y1="18" x2="110" y2="28" stroke="#EF4444" stroke-width="1.5"/>
          </g>

          <!-- DNA Extension from 3'-OH -->
          <g transform="translate(175, 72)">
            <line x1="0" y1="0" x2="155" y2="0" stroke="#38A169" stroke-width="4.5" stroke-linecap="round" stroke-dasharray="6 3"/>
            <polygon points="165,0 153,-4 153,4" fill="#38A169"/>
            <text x="85" y="-12" font-size="9.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">DNA Polymerase Extension →</text>
            <text x="85" y="16" font-size="8.5" font-weight="600" fill="#38A169" text-anchor="middle" font-family="Inter, sans-serif">DNA synthesis begins here</text>
          </g>

          <!-- Legend & Callout -->
          <g transform="translate(20, 114)">
            <rect x="0" y="0" width="12" height="9" rx="2" fill="#D97706"/>
            <text x="18" y="8" font-size="8.5" font-weight="700" fill="#D97706" font-family="Inter, sans-serif">RNA Primer (starter)</text>
            <rect x="135" y="0" width="12" height="9" rx="2" fill="#38A169"/>
            <text x="153" y="8" font-size="8.5" font-weight="700" fill="#38A169" font-family="Inter, sans-serif">New DNA Strand</text>
            <rect x="250" y="0" width="12" height="9" rx="2" fill="#1F6B3B"/>
            <text x="268" y="8" font-size="8.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Template DNA</text>
          </g>
        </svg>
        <div class="term-schematic-caption">A short RNA primer provides the initial 3′-OH terminus that DNA polymerase requires to begin synthesis.</div>
      `;
    },

    // 7. leading strand: continuous synthesis toward fork
    BioVisualLeadingStrand: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Badge: Continuous Synthesis -->
          <rect x="85" y="8" width="290" height="20" rx="5" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1.5"/>
          <text x="230" y="22" font-size="10" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">LEADING STRAND: CONTINUOUS SYNTHESIS</text>

          <!-- Upper Template Strand (3' -> 5' toward fork) -->
          <path d="M 30 42 L 340 42 Q 380 42 430 25" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <text x="16" y="46" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">3′</text>
          <text x="435" y="28" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">5′</text>
          <text x="80" y="36" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Template (3′ → 5′ into fork)</text>

          <!-- Lower Template Strand (Faded) -->
          <path d="M 30 118 L 340 118 Q 380 118 430 135" stroke="#1F6B3B" stroke-width="3" stroke-linecap="round" opacity="0.4"/>

          <!-- Leading Strand: Single continuous synthesis toward fork -->
          <!-- 1 Initial RNA Primer -->
          <rect x="40" y="62" width="28" height="16" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
          <text x="54" y="74" font-size="8" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">RNA</text>
          <text x="28" y="74" font-size="10" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">5′</text>

          <!-- Continuous DNA Strand -->
          <line x1="68" y1="70" x2="330" y2="70" stroke="#38A169" stroke-width="5" stroke-linecap="round"/>
          <polygon points="340,70 328,64 328,76" fill="#38A169"/>
          <text x="348" y="74" font-size="10" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">3′</text>

          <!-- DNA Polymerase -->
          <g transform="translate(300, 52)">
            <rect x="0" y="0" width="38" height="34" rx="8" fill="#315E7A" stroke="#1E3A8A" stroke-width="1"/>
            <text x="19" y="16" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">DNA</text>
            <text x="19" y="27" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">Pol</text>
          </g>

          <!-- Fork Movement Indicator -->
          <g transform="translate(385, 70)">
            <line x1="0" y1="0" x2="35" y2="0" stroke="#315E7A" stroke-width="2" stroke-linecap="round"/>
            <polygon points="42,0 34,-3 34,3" fill="#315E7A"/>
            <text x="18" y="12" font-size="7.5" font-weight="700" fill="#315E7A" text-anchor="middle" font-family="Inter, sans-serif">Fork →</text>
          </g>

          <!-- Features Callout -->
          <text x="200" y="94" font-size="9.5" font-weight="700" fill="#38A169" text-anchor="middle" font-family="Inter, sans-serif">5′ ──────────────────────────────→ 3′ Toward Fork</text>
          <text x="200" y="112" font-size="8.5" font-weight="600" fill="#46515A" text-anchor="middle" font-family="Inter, sans-serif">Continuous synthesis · Follows fork opening · 1 single initial primer · No Okazaki fragments</text>
        </svg>
        <div class="term-schematic-caption">The leading strand is synthesized continuously in the 5′ → 3′ direction toward the advancing replication fork.</div>
      `;
    },

    // 8. lagging strand: discontinuous synthesis in Okazaki fragments away from fork
    BioVisualLaggingStrand: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Badge: Discontinuous Synthesis -->
          <rect x="75" y="8" width="310" height="20" rx="5" fill="#FFF1D9" stroke="#D97706" stroke-width="1.5"/>
          <text x="230" y="22" font-size="10" font-weight="800" fill="#8A5A16" text-anchor="middle" font-family="Inter, sans-serif">LAGGING STRAND: DISCONTINUOUS SYNTHESIS</text>

          <!-- Upper Template (Faded) -->
          <path d="M 30 35 L 340 35 Q 380 35 430 20" stroke="#1F6B3B" stroke-width="3" stroke-linecap="round" opacity="0.3"/>

          <!-- Lower Template (5' -> 3' toward fork) -->
          <path d="M 30 96 L 340 96 Q 380 96 430 115" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
          <text x="16" y="100" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">5′</text>
          <text x="435" y="120" font-size="11" font-weight="800" fill="#1F6B3B" font-family="Inter, sans-serif">3′</text>
          <text x="90" y="112" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Lagging Template (5′ → 3′ toward fork)</text>

          <!-- Fragment 1 (Synthesized 5' -> 3' away from fork: points LEFT) -->
          <g transform="translate(60, 68)">
            <polygon points="0,6 10,1 10,11" fill="#D97706"/>
            <line x1="8" y1="6" x2="90" y2="6" stroke="#D97706" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="90" y="-1" width="24" height="14" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
            <text x="102" y="10" font-size="7" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">RNA</text>
            <text x="120" y="10" font-size="9" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">5′</text>
            <text x="-12" y="10" font-size="9" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">3′</text>
            <text x="50" y="-7" font-size="8.5" font-weight="700" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">Fragment 1 (5′ → 3′ ←)</text>
          </g>

          <!-- Nick / Break between fragments -->
          <line x1="205" y1="60" x2="205" y2="82" stroke="#EF4444" stroke-width="1.8" stroke-dasharray="2 2"/>

          <!-- Fragment 2 (Synthesized 5' -> 3' away from fork: points LEFT) -->
          <g transform="translate(225, 68)">
            <polygon points="0,6 10,1 10,11" fill="#D97706"/>
            <line x1="8" y1="6" x2="90" y2="6" stroke="#D97706" stroke-width="4.5" stroke-linecap="round"/>
            <rect x="90" y="-1" width="24" height="14" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
            <text x="102" y="10" font-size="7" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">RNA</text>
            <text x="120" y="10" font-size="9" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">5′</text>
            <text x="-12" y="10" font-size="9" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">3′</text>
            <text x="50" y="-7" font-size="8.5" font-weight="700" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">Fragment 2 (5′ → 3′ ←)</text>
          </g>

          <!-- Fork Movement indicator -->
          <g transform="translate(385, 55)">
            <line x1="0" y1="0" x2="35" y2="0" stroke="#315E7A" stroke-width="2" stroke-linecap="round"/>
            <polygon points="42,0 34,-3 34,3" fill="#315E7A"/>
            <text x="18" y="12" font-size="7.5" font-weight="700" fill="#315E7A" text-anchor="middle" font-family="Inter, sans-serif">Fork →</text>
          </g>

          <text x="215" y="130" font-size="8.5" font-weight="700" fill="#8A5A16" text-anchor="middle" font-family="Inter, sans-serif">Discontinuous in Okazaki fragments · Each built 5′ → 3′ away from advancing fork (←)</text>
        </svg>
        <div class="term-schematic-caption">The lagging strand is synthesized discontinuously in short pieces (Okazaki fragments) directed away from the fork.</div>
      `;
    },

    // 9. Okazaki fragment: distinct DNA fragments on lagging strand
    BioVisualOkazaki: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Title Badge -->
          <rect x="75" y="6" width="310" height="18" rx="4" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
          <text x="230" y="19" font-size="9.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">OKAZAKI FRAGMENTS ON LAGGING STRAND</text>

          <!-- Lagging Template Strand (5' -> 3') -->
          <text x="20" y="34" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">5′ Lagging Strand Template ──────────────────────────────────────→ 3′</text>
          <line x1="20" y1="42" x2="430" y2="42" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>

          <!-- Okazaki Fragment 1 (Left) -->
          <g transform="translate(45, 62)">
            <polygon points="0,8 10,3 10,13" fill="#0D9488"/>
            <line x1="8" y1="8" x2="105" y2="8" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round"/>
            <!-- RNA Primer at 5' end of fragment -->
            <rect x="105" y="0" width="32" height="16" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
            <text x="121" y="11" font-size="7.5" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">RNA</text>
            <text x="141" y="12" font-size="9" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">5′</text>
            <text x="-12" y="12" font-size="9" font-weight="800" fill="#0D9488" font-family="Inter, sans-serif">3′</text>

            <!-- Bracket and label -->
            <path d="M 0 20 L 70 20 L 70 25 M 70 20 L 140 20" stroke="#0D9488" stroke-width="1.2"/>
            <text x="70" y="37" font-size="9.5" font-weight="800" fill="#0D9488" text-anchor="middle" font-family="Inter, sans-serif">Okazaki Fragment 1</text>
            <text x="70" y="48" font-size="8" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Synthesized 5′ → 3′</text>
          </g>

          <!-- Subtle break indicator between fragments (NO 'Nick (gap)') -->
          <line x1="215" y1="62" x2="215" y2="78" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="2 2"/>

          <!-- Okazaki Fragment 2 (Right) -->
          <g transform="translate(245, 62)">
            <polygon points="0,8 10,3 10,13" fill="#0D9488"/>
            <line x1="8" y1="8" x2="105" y2="8" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round"/>
            <!-- RNA Primer at 5' end of fragment -->
            <rect x="105" y="0" width="32" height="16" rx="3" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
            <text x="121" y="11" font-size="7.5" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">RNA</text>
            <text x="141" y="12" font-size="9" font-weight="800" fill="#D97706" font-family="Inter, sans-serif">5′</text>
            <text x="-12" y="12" font-size="9" font-weight="800" fill="#0D9488" font-family="Inter, sans-serif">3′</text>

            <!-- Bracket and label -->
            <path d="M 0 20 L 70 20 L 70 25 M 70 20 L 140 20" stroke="#0D9488" stroke-width="1.2"/>
            <text x="70" y="37" font-size="9.5" font-weight="800" fill="#0D9488" text-anchor="middle" font-family="Inter, sans-serif">Okazaki Fragment 2</text>
            <text x="70" y="48" font-size="8" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Preceded by RNA primer</text>
          </g>

          <!-- Bottom Summary Badge -->
          <rect x="75" y="116" width="310" height="18" rx="4" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
          <text x="230" y="128.5" font-size="8.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Adjacent fragments are later joined by DNA ligase</text>
        </svg>
        <div class="term-schematic-caption">Short stretches of newly synthesized DNA formed on the lagging strand, each preceded by an RNA primer. Adjacent fragments are later joined by DNA ligase.</div>
      `;
    },

    // 10. DNA ligase: seals nicks between adjacent fragments
    BioVisualLigase: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Lagging Template Strand (Top) -->
          <line x1="20" y1="28" x2="430" y2="28" stroke="#1F6B3B" stroke-width="3" stroke-linecap="round" opacity="0.35"/>
          <text x="25" y="20" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Lagging Template Strand</text>

          <!-- DNA Ligase Enzyme positioned above the Nick -->
          <g transform="translate(160, 6)">
            <rect x="0" y="0" width="140" height="34" rx="8" fill="#FFF7ED" stroke="#D97706" stroke-width="1.8"/>
            <text x="70" y="16" font-size="10" font-weight="800" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">DNA LIGASE</text>
            <text x="70" y="28" font-size="7.5" font-weight="700" fill="#92400E" text-anchor="middle" font-family="Inter, sans-serif">Seals nick in sugar-phosphate backbone</text>
          </g>

          <!-- Action arrows from Ligase to Nick -->
          <path d="M 210 40 L 210 48 M 230 40 L 230 48" stroke="#D97706" stroke-width="1.5" stroke-dasharray="2 2"/>

          <!-- Okazaki Fragment A (Left) -->
          <line x1="30" y1="66" x2="204" y2="66" stroke="#38A169" stroke-width="5" stroke-linecap="round"/>
          <text x="110" y="88" font-size="9.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Okazaki Fragment A</text>
          <circle cx="204" cy="66" r="4" fill="#2563EB"/>
          <text x="200" y="80" font-size="7.5" font-weight="800" fill="#2563EB" text-anchor="end" font-family="Inter, sans-serif">3′-OH</text>

          <!-- Prominent Nick Highlight between Fragments -->
          <rect x="203" y="48" width="34" height="14" rx="3" fill="#FEE2E2" stroke="#EF4444" stroke-width="1"/>
          <text x="220" y="58.5" font-size="7.5" font-weight="800" fill="#DC2626" text-anchor="middle" font-family="Inter, sans-serif">NICK</text>
          <line x1="220" y1="62" x2="220" y2="72" stroke="#EF4444" stroke-width="2" stroke-dasharray="2 2"/>
          <text x="220" y="82" font-size="7" font-weight="700" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">Bond site</text>

          <!-- Okazaki Fragment B (Right) -->
          <line x1="236" y1="66" x2="410" y2="66" stroke="#38A169" stroke-width="5" stroke-linecap="round"/>
          <text x="330" y="88" font-size="9.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Okazaki Fragment B</text>
          <circle cx="236" cy="66" r="4" fill="#D97706"/>
          <text x="240" y="80" font-size="7.5" font-weight="800" fill="#D97706" text-anchor="start" font-family="Inter, sans-serif">5′-P</text>

          <!-- Scientific Summary Badge -->
          <rect x="40" y="108" width="380" height="22" rx="5" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
          <text x="230" y="122.5" font-size="8.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">DNA ligase seals a nick in the sugar-phosphate backbone by forming a phosphodiester bond</text>
        </svg>
        <div class="term-schematic-caption">DNA ligase seals a nick in the sugar-phosphate backbone by forming a phosphodiester bond between adjacent Okazaki fragments.</div>
      `;
    },

    // 11. complementary base pairing: A-T (2 H-bonds) & G-C (3 H-bonds)
    BioVisualBasePairing: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Pair 1: A = T (Left Box) -->
          <g transform="translate(20, 10)">
            <rect x="0" y="0" width="195" height="96" rx="8" fill="#F8FAFC" stroke="#D8E1E5" stroke-width="1.2"/>
            <text x="97" y="18" font-size="10" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">ADENINE – THYMINE (A = T)</text>
            
            <!-- Base A -->
            <rect x="20" y="28" width="44" height="38" rx="6" fill="#1F6B3B"/>
            <text x="42" y="53" font-size="18" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            <text x="42" y="76" font-size="7.5" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Purine</text>

            <!-- 2 Hydrogen bonds -->
            <line x1="72" y1="42" x2="122" y2="42" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="3 3"/>
            <line x1="72" y1="52" x2="122" y2="52" stroke="#DC2626" stroke-width="2.5" stroke-dasharray="3 3"/>
            <text x="97" y="35" font-size="8" font-weight="800" fill="#DC2626" text-anchor="middle" font-family="Inter, sans-serif">2 H-bonds</text>

            <!-- Base T -->
            <rect x="130" y="28" width="44" height="38" rx="6" fill="#2563EB"/>
            <text x="152" y="53" font-size="18" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            <text x="152" y="76" font-size="7.5" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Pyrimidine</text>

            <text x="97" y="90" font-size="8" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">A pairs exclusively with T</text>
          </g>

          <!-- Pair 2: G ≡ C (Right Box) -->
          <g transform="translate(245, 10)">
            <rect x="0" y="0" width="195" height="96" rx="8" fill="#F8FAFC" stroke="#D8E1E5" stroke-width="1.2"/>
            <text x="97" y="18" font-size="10" font-weight="800" fill="#8A5A16" text-anchor="middle" font-family="Inter, sans-serif">GUANINE – CYTOSINE (G ≡ C)</text>
            
            <!-- Base G -->
            <rect x="20" y="28" width="44" height="38" rx="6" fill="#D97706"/>
            <text x="42" y="53" font-size="18" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            <text x="42" y="76" font-size="7.5" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Purine</text>

            <!-- 3 Hydrogen bonds -->
            <line x1="72" y1="39" x2="122" y2="39" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 3"/>
            <line x1="72" y1="47" x2="122" y2="47" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 3"/>
            <line x1="72" y1="55" x2="122" y2="55" stroke="#DC2626" stroke-width="2" stroke-dasharray="3 3"/>
            <text x="97" y="32" font-size="8" font-weight="800" fill="#DC2626" text-anchor="middle" font-family="Inter, sans-serif">3 H-bonds</text>

            <!-- Base C -->
            <rect x="130" y="28" width="44" height="38" rx="6" fill="#7C3AED"/>
            <text x="152" y="53" font-size="18" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            <text x="152" y="76" font-size="7.5" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Pyrimidine</text>

            <text x="97" y="90" font-size="8" font-weight="700" fill="#8A5A16" text-anchor="middle" font-family="Inter, sans-serif">G pairs exclusively with C</text>
          </g>

          <!-- Rule Badge: Thymine in DNA, never Uracil -->
          <rect x="65" y="114" width="330" height="20" rx="5" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
          <text x="230" y="128" font-size="9" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">DNA Rule: A pairs with T (2 H-bonds); G pairs with C (3 H-bonds). No Uracil (U).</text>
        </svg>
        <div class="term-schematic-caption">Base-pairing specificity: Adenine pairs exclusively with Thymine (2 H-bonds); Guanine pairs exclusively with Cytosine (3 H-bonds).</div>
      `;
    },

    // 12. semi-conservative replication: 1 old strand + 1 new strand in each daughter
    BioVisualSemiConservative: function() {
      return `
        <svg class="term-schematic-svg" width="100%" height="auto" viewBox="0 0 460 140" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Parental DNA (Left: Both Old Strands) -->
          <g transform="translate(20, 24)">
            <text x="60" y="12" font-size="10.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Original DNA</text>
            <text x="60" y="24" font-size="8" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">(2 Parental Strands)</text>
            
            <line x1="10" y1="36" x2="110" y2="36" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>
            <line x1="30" y1="36" x2="30" y2="60" stroke="#94A3B8" stroke-width="1.8"/>
            <line x1="60" y1="36" x2="60" y2="60" stroke="#94A3B8" stroke-width="1.8"/>
            <line x1="90" y1="36" x2="90" y2="60" stroke="#94A3B8" stroke-width="1.8"/>
            <line x1="10" y1="60" x2="110" y2="60" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>
            
            <rect x="18" y="70" width="84" height="15" rx="4" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1"/>
            <text x="60" y="81" font-size="7.5" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">100% Original</text>
          </g>

          <!-- Replication Process Arrow (Center) -->
          <g transform="translate(150, 58)">
            <text x="35" y="-10" font-size="9" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Semi-conservative</text>
            <line x1="5" y1="2" x2="55" y2="2" stroke="#1F6B3B" stroke-width="2.5" stroke-linecap="round"/>
            <polygon points="63,2 53,-3 53,7" fill="#1F6B3B"/>
            <text x="35" y="16" font-size="8" font-weight="600" fill="#707B82" text-anchor="middle" font-family="Inter, sans-serif">Strand separation</text>
          </g>

          <!-- 2 Daughter DNA Molecules (Right: 1 Old + 1 New in each) -->
          <g transform="translate(235, 20)">
            <!-- Daughter 1 -->
            <g transform="translate(0, 0)">
              <!-- Old strand (Green) -->
              <line x1="15" y1="12" x2="105" y2="12" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
              <line x1="35" y1="12" x2="35" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="60" y1="12" x2="60" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="85" y1="12" x2="85" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <!-- New strand (Sky Blue) -->
              <line x1="15" y1="30" x2="105" y2="30" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
              <text x="115" y="24" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Daughter 1 (1 Old + 1 New)</text>
            </g>

            <!-- Daughter 2 -->
            <g transform="translate(0, 46)">
              <!-- New strand (Sky Blue) -->
              <line x1="15" y1="12" x2="105" y2="12" stroke="#0284C7" stroke-width="4" stroke-linecap="round"/>
              <line x1="35" y1="12" x2="35" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="60" y1="12" x2="60" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <line x1="85" y1="12" x2="85" y2="30" stroke="#94A3B8" stroke-width="1.8"/>
              <!-- Old strand (Green) -->
              <line x1="15" y1="30" x2="105" y2="30" stroke="#1F6B3B" stroke-width="4" stroke-linecap="round"/>
              <text x="115" y="24" font-size="9" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Daughter 2 (1 New + 1 Old)</text>
            </g>
          </g>

          <!-- Color Legend (Bottom) -->
          <g transform="translate(90, 118)">
            <rect x="0" y="0" width="14" height="8" rx="2" fill="#1F6B3B"/>
            <text x="20" y="8" font-size="8.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Old / Parental strand (50%)</text>
            <rect x="160" y="0" width="14" height="8" rx="2" fill="#0284C7"/>
            <text x="180" y="8" font-size="8.5" font-weight="700" fill="#0284C7" font-family="Inter, sans-serif">New / Daughter strand (50%)</text>
          </g>
        </svg>
        <div class="term-schematic-caption">Each newly formed DNA molecule retains one parental template strand and one newly formed strand.</div>
      `;
    }
  };

  // Expose to window for testing and component reusability
  window.BioVisuals = BioVisuals;

  function renderTermVisual(termId, topicId) {
    const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : ((window.BioBridgeState && window.BioBridgeState.getActiveTopicId && window.BioBridgeState.getActiveTopicId()) || 'dna-replication'));

    // Check dynamic topic visuals package (e.g. BioBridgeTranslationVisuals, BioBridgeGeneticCodeVisuals)
    const parts = (tid || '').split('-');
    const pascalTid = parts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
    const dynamicVis = window['BioBridge' + pascalTid + 'Visuals'] || window['BIOBRIDGE_TOPIC_' + (tid || '').toUpperCase().replace(/-/g, '_') + '_VISUALS'];
    if (dynamicVis) {
      if (typeof dynamicVis.renderTermVisual === 'function') {
        const tv = dynamicVis.renderTermVisual(termId);
        if (tv) return tv;
      }
      if (typeof dynamicVis.renderTermMiniVisual === 'function') {
        const tv = dynamicVis.renderTermMiniVisual(termId);
        if (tv) return tv;
      }
    }

    if (tid === 'rna-transcription') {
      if (window.BioBridgeRnaTranscriptionVisuals) {
        if (typeof window.BioBridgeRnaTranscriptionVisuals.renderTermVisual === 'function') {
          const rv = window.BioBridgeRnaTranscriptionVisuals.renderTermVisual(termId);
          if (rv) return rv;
        }
        if (typeof window.BioBridgeRnaTranscriptionVisuals.renderTermMiniVisual === 'function') {
          const rv = window.BioBridgeRnaTranscriptionVisuals.renderTermMiniVisual(termId);
          if (rv) return rv;
        }
      }
    }

    if (tid === 'gene-structure-genome') {
      if (window.BioBridgeGeneStructureVisuals) {
        if (typeof window.BioBridgeGeneStructureVisuals.renderTermVisual === 'function') {
          const gsv = window.BioBridgeGeneStructureVisuals.renderTermVisual(termId);
          if (gsv) return gsv;
        }
        if (typeof window.BioBridgeGeneStructureVisuals.renderTermMiniVisual === 'function') {
          const gsv = window.BioBridgeGeneStructureVisuals.renderTermMiniVisual(termId);
          if (gsv) return gsv;
        }
      }
    }

    const isGene = (tid === 'gene-expression');

    if (isGene) {
      if (window.BioBridgeGeneExpressionVisuals && typeof window.BioBridgeGeneExpressionVisuals.renderTermVisual === 'function') {
        const gv = window.BioBridgeGeneExpressionVisuals.renderTermVisual(termId);
        if (gv) return gv;
      }
      return `<div class="term-schematic-caption">Scientific representation for ${escapeHtml(termId)}.</div>`;
    }

    if (window.BioBridgeDnaVisuals && typeof window.BioBridgeDnaVisuals.renderTermVisual === 'function') {
      const dv = window.BioBridgeDnaVisuals.renderTermVisual(termId);
      if (dv) return dv;
    }

    switch (termId) {
      case 'dnaReplication':
        return BioVisuals.BioVisualDNAReplication();
      case 'templateStrand':
        return BioVisuals.BioVisualTemplateStrand();
      case 'replicationFork':
        return BioVisuals.BioVisualReplicationFork();
      case 'helicase':
        return BioVisuals.BioVisualHelicase();
      case 'dnaPolymerase':
        return BioVisuals.BioVisualDNAPolymerase();
      case 'primer':
        return BioVisuals.BioVisualPrimer();
      case 'leadingStrand':
        return BioVisuals.BioVisualLeadingStrand();
      case 'laggingStrand':
        return BioVisuals.BioVisualLaggingStrand();
      case 'okazakiFragment':
        return BioVisuals.BioVisualOkazaki();
      case 'dnaLigase':
        return BioVisuals.BioVisualLigase();
      case 'complementaryBasePairing':
        return BioVisuals.BioVisualBasePairing();
      case 'semiConservativeReplication':
        return BioVisuals.BioVisualSemiConservative();
      default:
        return `<div class="term-schematic-caption">Scientific representation for ${escapeHtml(termId)}.</div>`;
    }
  }

  // ==========================================================================
  // STEP 27E9: GENE EXPRESSION TOPIC LANDING (§A-§S)
  // ==========================================================================
  function renderGeneExpressionLanding(currentMode) {
    const showVi = currentMode !== 'immersion';

    // 1. Resolve state via BioBridgeTopicStateAdapter (read-only, zero side effects)
    const summary = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.getTopicSummary === 'function')
      ? window.BioBridgeTopicStateAdapter.getTopicSummary('gene-expression')
      : null;

    const topicState = (window.BioBridgeState && typeof window.BioBridgeState.getTopicState === 'function')
      ? window.BioBridgeState.getTopicState('gene-expression')
      : ((window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') ? window.BioBridgeState.getState() : {});

    const progress = summary ? summary.progress : (typeof topicState.progress === 'number' ? topicState.progress : 0);
    const isCompleted = summary ? summary.isCompleted : (progress >= 100 || topicState.journeyCompleted === true);
    const isStarted = summary ? summary.isStarted : (progress > 0 || (Array.isArray(topicState.completedStages) && topicState.completedStages.length > 0));
    const currentStageOrder = (summary && typeof summary.currentStageOrder === 'number') ? summary.currentStageOrder : 1;
    const totalStages = (summary && typeof summary.totalStagesCount === 'number') ? summary.totalStagesCount : 8;

    let resumeRoute = '#/gene-expression/discover';
    if (summary && summary.resumeRoute && summary.resumeRoute !== '#/gene-expression' && summary.resumeRoute !== '#/my-progress/gene-expression') {
      resumeRoute = summary.resumeRoute;
    } else if (topicState && topicState.resumeRoute) {
      resumeRoute = topicState.resumeRoute;
    }

    // 2. CTA and Status indicator resolution per §G and §H
    let primaryCtaLabel = 'START DISCOVER';
    let primaryCtaRoute = '#/gene-expression/discover';
    let secondaryCtaLabel = 'VIEW LEARNING JOURNEY';
    let secondaryCtaRoute = '#/gene-expression/journey';
    let statusHtml = '';

    if (isCompleted) {
      // Completed state (§G, §H)
      primaryCtaLabel = 'REVIEW TOPIC';
      primaryCtaRoute = '#/gene-expression/journey?review=1';
      secondaryCtaLabel = 'VIEW MY PROGRESS';
      secondaryCtaRoute = '#/my-progress/gene-expression';
      statusHtml = `
        <div class="hero-topic-status-row">
          <span class="topic-status-indicator status-completed">Completed ✓ • ${totalStages} / ${totalStages} stages</span>
        </div>
      `;
    } else if (isStarted && progress > 0) {
      // Partial state (0 < progress < 100) (§G, §H)
      primaryCtaLabel = 'CONTINUE LEARNING';
      primaryCtaRoute = resumeRoute;
      secondaryCtaLabel = 'VIEW LEARNING JOURNEY';
      secondaryCtaRoute = '#/gene-expression/journey';
      statusHtml = `
        <div class="hero-topic-status-row">
          <span class="topic-status-indicator status-in-progress">${progress}% complete • Stage ${currentStageOrder} of ${totalStages}</span>
          <div class="hero-progress-track" role="progressbar" aria-valuenow="${progress}" aria-valuemin="0" aria-valuemax="100">
            <div class="hero-progress-fill" style="width: ${progress}%;"></div>
          </div>
        </div>
      `;
    } else {
      // Fresh state (§G, §H)
      primaryCtaLabel = 'START DISCOVER';
      primaryCtaRoute = '#/gene-expression/discover';
      secondaryCtaLabel = 'VIEW LEARNING JOURNEY';
      secondaryCtaRoute = '#/gene-expression/journey';
      statusHtml = `
        <div class="hero-topic-status-row">
          <span class="topic-status-indicator status-fresh">Not started</span>
        </div>
      `;
    }

    return `
      <div class="page-container topic-landing-gene ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
        <!-- Top Navigation: Back to Biology 12 (§A) -->
        <div class="topic-landing-topbar">
          <a href="#/learn/12" class="topic-back-link" id="gene-back-to-grade12">
            ← Back to Biology 12
          </a>
        </div>

        <!-- Hero Card (§B, §C, §D, §E, §F, §G, §H) -->
        <div class="landing-hero-card topic-hero-gene card">
          <!-- Left Column: Content & CTA (~60%) -->
          <div class="hero-content">
            <div class="hero-badge">BIOLOGY 12 • MOLECULAR GENETICS</div>
            <h1 class="hero-title">Gene Expression</h1>
            ${showVi ? `<div class="hero-title-vi">Biểu hiện gene</div>` : ''}
            
            <p class="hero-desc">
              Follow how genetic information is expressed from DNA through RNA to a polypeptide.
              ${showVi ? `<span class="hero-desc-vi">Khám phá cách thông tin di truyền được biểu hiện từ DNA qua RNA để tạo thành chuỗi polypeptide.</span>` : ''}
            </p>

            ${statusHtml}

            <div class="hero-actions">
              <a href="${primaryCtaRoute}" class="btn btn-primary hero-primary-cta" id="btn-gene-primary-cta">
                ${primaryCtaLabel}
              </a>
              <a href="${secondaryCtaRoute}" class="btn btn-secondary hero-secondary-cta" id="btn-gene-secondary-cta">
                ${secondaryCtaLabel}
              </a>
            </div>
          </div>

          <!-- Right Column: Central Dogma Visual (~40%) (§D) -->
          <div class="hero-illustration hero-central-dogma-card" aria-label="Central Dogma diagram">
            <div class="central-dogma-card-header">
              <span class="central-dogma-label">CENTRAL DOGMA</span>
            </div>
            <svg class="central-dogma-visual-svg" viewBox="0 0 320 220" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Central Dogma: DNA transcribed to mRNA, translated to Polypeptide">
              <!-- DNA Node -->
              <rect x="20" y="8" width="280" height="46" rx="8" fill="#F0FDF4" stroke="#16A34A" stroke-width="1.5"/>
              <text x="160" y="28" font-size="13" font-weight="800" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">DNA</text>
              <text x="160" y="44" font-size="9.5" font-weight="600" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">Genetic Storage (Double Helix)</text>

              <!-- Transcription Transition -->
              <path d="M160 54 L160 82" stroke="#2F5BD3" stroke-width="2" stroke-linecap="round"/>
              <polygon points="156,82 160,90 164,82" fill="#2F5BD3"/>
              <rect x="85" y="60" width="150" height="20" rx="4" fill="#EEF3FF" stroke="#9BB2FF" stroke-width="1"/>
              <text x="160" y="74" font-size="9" font-weight="700" fill="#2446A6" text-anchor="middle" font-family="Inter, sans-serif">Transcription • Phiên mã</text>

              <!-- mRNA Node -->
              <rect x="20" y="92" width="280" height="46" rx="8" fill="#EFF6FF" stroke="#2563EB" stroke-width="1.5"/>
              <text x="160" y="112" font-size="13" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="Inter, sans-serif">mRNA</text>
              <text x="160" y="128" font-size="9.5" font-weight="600" fill="#3B82F6" text-anchor="middle" font-family="Inter, sans-serif">Information Carrier (Single Strand)</text>

              <!-- Translation Transition -->
              <path d="M160 138 L160 166" stroke="#2F5BD3" stroke-width="2" stroke-linecap="round"/>
              <polygon points="156,166 160,174 164,166" fill="#2F5BD3"/>
              <rect x="90" y="144" width="140" height="20" rx="4" fill="#EEF3FF" stroke="#9BB2FF" stroke-width="1"/>
              <text x="160" y="158" font-size="9" font-weight="700" fill="#2446A6" text-anchor="middle" font-family="Inter, sans-serif">Translation • Dịch mã</text>

              <!-- Polypeptide Node -->
              <rect x="20" y="176" width="280" height="42" rx="8" fill="#FAF5FF" stroke="#9333EA" stroke-width="1.5"/>
              <text x="160" y="195" font-size="13" font-weight="800" fill="#6B21A8" text-anchor="middle" font-family="Inter, sans-serif">POLYPEPTIDE</text>
              <text x="160" y="210" font-size="9.5" font-weight="600" fill="#A855F7" text-anchor="middle" font-family="Inter, sans-serif">Functional Protein Product</text>
            </svg>
          </div>
        </div>

        <!-- Summary Grid: Exactly 4 cards (§I, §J) -->
        <div class="summary-grid summary-grid-gene">
          <div class="summary-card card">
            <div class="summary-icon-wrap icon-indigo">${ICONS.clock}</div>
            <div class="summary-info">
              <span class="summary-value">36 min</span>
              <span class="summary-label">Learning journey</span>
            </div>
          </div>

          <div class="summary-card card">
            <div class="summary-icon-wrap icon-indigo">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">
                <polygon points="12 2 2 7 12 12 22 7 12 2"></polygon>
                <polyline points="2 17 12 22 22 17"></polyline>
                <polyline points="2 12 12 17 22 12"></polyline>
              </svg>
            </div>
            <div class="summary-info">
              <span class="summary-value">8</span>
              <span class="summary-label">Learning stages</span>
            </div>
          </div>

          <div class="summary-card card">
            <div class="summary-icon-wrap icon-indigo">${ICONS.book}</div>
            <div class="summary-info">
              <span class="summary-value">12</span>
              <span class="summary-label">Core scientific terms</span>
            </div>
          </div>

          <div class="summary-card card">
            <div class="summary-icon-wrap icon-indigo">${ICONS.flask}</div>
            <div class="summary-info">
              <span class="summary-value">5</span>
              <span class="summary-label">Visual Lab missions</span>
            </div>
          </div>
        </div>

        <!-- Goals Grid (§K, §L, §M) -->
        <div class="goals-grid">
          <div class="goal-card card">
            <div class="goal-header">
              <div class="goal-icon-wrap icon-indigo">${ICONS.goalBio}</div>
              <h3 class="goal-title">Biology Goal</h3>
            </div>
            <div class="goal-body">
              <p class="goal-desc">Explain how genetic information is transcribed and translated to produce a polypeptide.</p>
              ${showVi ? `<p class="goal-desc-vi" style="margin-top: 6px; font-size: 13.5px; color: #64748B;">Giải thích cách thông tin di truyền được phiên mã và dịch mã để tạo thành chuỗi polypeptide.</p>` : ''}
            </div>
          </div>

          <div class="goal-card card">
            <div class="goal-header">
              <div class="goal-icon-wrap icon-indigo">${ICONS.goalLang}</div>
              <h3 class="goal-title">Language Goal</h3>
            </div>
            <div class="goal-body">
              <p class="goal-desc">Use core scientific English to describe transcription and translation accurately.</p>
              ${showVi ? `<p class="goal-desc-vi" style="margin-top: 6px; font-size: 13.5px; color: #64748B;">Sử dụng tiếng Anh khoa học cốt lõi để mô tả chính xác quá trình phiên mã và dịch mã.</p>` : ''}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // STEP 27E10: GENE EXPRESSION DISCOVER VIEW (§A-§S)
  // ==========================================================================
  function renderGeneExpressionDiscover(currentMode) {
    const showVi = currentMode !== 'immersion';

    // 1. Resolve Gene Expression package & state
    const pkg = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get('gene-expression'))
      || window.BIOBRIDGE_TOPIC_GENE_EXPRESSION
      || {};
    const topicDiscover = pkg.discover || {};
    const questions = topicDiscover.questions || [];

    const state = (window.BioBridgeState && typeof window.BioBridgeState.getTopicState === 'function')
      ? window.BioBridgeState.getTopicState('gene-expression')
      : ((window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') ? window.BioBridgeState.getState('gene-expression') : {});

    const answers = state.discoverAnswers || {};

    // 2. Question index
    const qIndex = (typeof currentDiscoverQIndex === 'number' && currentDiscoverQIndex >= 0 && currentDiscoverQIndex < questions.length)
      ? currentDiscoverQIndex
      : 0;
    const currentQ = questions[qIndex] || questions[0] || {};

    const q1 = questions[0] || { id: 'd1', correctIndex: 0 };
    const q2 = questions[1] || { id: 'd2', correctIndex: 0 };

    const isQ1Answered = answers[q1.id] !== undefined && answers[q1.id] !== null;
    const isQ2Answered = answers[q2.id] !== undefined && answers[q2.id] !== null;
    const isQ1Correct = isQ1Answered && answers[q1.id] === q1.correctIndex;
    const isQ2Correct = isQ2Answered && answers[q2.id] === q2.correctIndex;

    let answeredCount = 0;
    if (isQ1Answered) answeredCount++;
    if (isQ2Answered) answeredCount++;

    const isAllCompleted = !!(state.discoverCompleted || (isQ1Correct && isQ2Correct));

    // Current question answer state
    const savedAnswer = answers[currentQ.id] !== undefined ? answers[currentQ.id] : null;
    const isCurrentAnswered = savedAnswer !== null;
    const isCurrentCorrect = isCurrentAnswered && savedAnswer === currentQ.correctIndex;

    // Review context detection (§3, §5, §8, §12)
    const routerHash = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getCurrentHash === 'function')
      ? window.BioBridgeRouter.getCurrentHash()
      : ((typeof window !== 'undefined' && window.location && window.location.hash) || '');
    const isExplicitReview = routerHash.indexOf('review=1') !== -1;
    const isStageCompleted = !!(state.completedStages && state.completedStages.indexOf('discover') !== -1);
    const isReview = isExplicitReview || isStageCompleted;

    // 3. Compact journey bar
    const compactJourneyBarHtml = (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderJourneyCompactBar === 'function')
      ? window.BioBridgeComponents.renderJourneyCompactBar(state, 'discover')
      : '';

    // 4. Render question options (§7)
    const letters = ['A', 'B', 'C', 'D'];
    let optionsHtml = '';
    (currentQ.options || []).forEach((opt, idx) => {
      const letter = letters[idx];
      let optionClass = 'gene-option-btn';
      let badgeContent = letter;

      if (savedAnswer === idx) {
        if (isCurrentAnswered) {
          if (idx === currentQ.correctIndex) {
            optionClass += ' selected correct';
            badgeContent = '✓';
          } else {
            optionClass += ' selected incorrect';
            badgeContent = '✗';
          }
        } else {
          optionClass += ' selected';
        }
      }

      const viText = (showVi && currentQ.optionsVi && currentQ.optionsVi[idx])
        ? `<span class="option-text-vi" style="color: #64748B; font-size: 13px; display: block; margin-top: 3px;">(${currentQ.optionsVi[idx]})</span>`
        : '';

      const ariaChecked = savedAnswer === idx ? 'true' : 'false';

      optionsHtml += `
        <button type="button" class="${optionClass}" data-q-id="${currentQ.id}" data-opt-idx="${idx}" role="radio" aria-checked="${ariaChecked}" tabindex="0">
          <span class="gene-option-letter">${badgeContent}</span>
          <span style="flex: 1;">
            <span class="option-text-en" style="font-weight: 600;">${opt}</span>
            ${viText}
          </span>
        </button>
      `;
    });

    // 5. Feedback Box
    let feedbackHtml = '';
    if (isCurrentAnswered) {
      if (isCurrentCorrect) {
        feedbackHtml = `
          <div class="gene-feedback-box visible correct" id="diagnostic-feedback" aria-live="polite">
            <div style="font-weight: 700; display: flex; align-items: center; gap: 6px;">
              <span>✓</span> ${currentQ.feedbackCorrect}
            </div>
            ${(showVi && currentQ.feedbackCorrectVi) ? `<div class="gene-feedback-vi">${currentQ.feedbackCorrectVi}</div>` : ''}
          </div>
        `;
      } else {
        feedbackHtml = `
          <div class="gene-feedback-box visible incorrect" id="diagnostic-feedback" aria-live="polite">
            <div style="font-weight: 700; display: flex; align-items: center; gap: 6px;">
              <span>⚠️</span> ${currentQ.feedbackIncorrect}
            </div>
            ${(showVi && currentQ.feedbackIncorrectVi) ? `<div class="gene-feedback-vi">${currentQ.feedbackIncorrectVi}</div>` : ''}
          </div>
        `;
      }
    }

    // 6. Navigation between questions / Complete Banner (§5, §8, §12)
    let actionBtnHtml = '';
    if (isAllCompleted) {
      if (isReview) {
        actionBtnHtml = `
          <div class="gene-discover-complete-banner" id="discover-complete-banner">
            <div class="gene-complete-title">
              <span>✓</span> Discover review complete
            </div>
            <div class="gene-complete-sub">
              Continue reviewing the next stage.
              ${showVi ? `<br><span style="font-size: 12.5px; color: #475569;">Tiếp tục ôn tập bước tiếp theo.</span>` : ''}
            </div>
            <div style="margin-top: 6px;">
              <a href="#/gene-expression/biolexicon?review=1" class="btn btn-primary hero-primary-cta" id="btn-discover-complete-biolexicon" style="background: #2F5BD3; border-color: #2F5BD3; color: #FFFFFF; font-weight: 700; padding: 10px 22px; display: inline-flex; align-items: center; gap: 6px;">
                REVIEW BIOLEXICON →
              </a>
            </div>
          </div>
        `;
      } else {
        actionBtnHtml = `
          <div class="gene-discover-complete-banner" id="discover-complete-banner">
            <div class="gene-complete-title">
              <span>✓</span> Discover complete
            </div>
            <div class="gene-complete-sub">
              You’re ready to build the vocabulary for gene expression.
              ${showVi ? `<br><span style="font-size: 12.5px; color: #475569;">Bạn đã sẵn sàng để xây dựng vốn từ vựng cho quá trình biểu hiện gene.</span>` : ''}
            </div>
            <div style="margin-top: 6px;">
              <a href="#/gene-expression/biolexicon" class="btn btn-primary hero-primary-cta" id="btn-discover-complete-biolexicon" style="background: #2F5BD3; border-color: #2F5BD3; color: #FFFFFF; font-weight: 700; padding: 10px 22px; display: inline-flex; align-items: center; gap: 6px;">
                CONTINUE TO BIOLEXICON →
              </a>
            </div>
          </div>
        `;
      }
    } else if (qIndex < questions.length - 1 && isCurrentAnswered) {
      actionBtnHtml = `
        <div style="margin-top: 14px;">
          <button type="button" class="btn btn-primary hero-primary-cta" id="btn-next-question" style="padding: 10px 22px; font-size: 13.5px; font-weight: 700; background: #2F5BD3; border-color: #2F5BD3;">
            Next Question →
          </button>
        </div>
      `;
    }

    // 7. Dynamic Learning Profile status tags (§9, §10)
    let statusDna = 'Ready';
    let tagClassDna = 'profile-tag-ready';
    if (isQ1Correct) {
      statusDna = 'Strong';
      tagClassDna = 'profile-tag-strong';
    } else if (isQ1Answered) {
      statusDna = 'Developing';
      tagClassDna = 'profile-tag-developing';
    }

    let statusRna = 'Ready';
    let tagClassRna = 'profile-tag-ready';
    if (isQ2Correct) {
      statusRna = 'Strong';
      tagClassRna = 'profile-tag-strong';
    } else if (isQ2Answered) {
      statusRna = 'Needs exploration';
      tagClassRna = 'profile-tag-explore';
    }

    let statusProtein = 'Needs exploration';
    let tagClassProtein = 'profile-tag-explore';
    if (isAllCompleted) {
      statusProtein = 'Developing';
      tagClassProtein = 'profile-tag-developing';
    }

    // 8. Progress indicator text (§6, §16)
    let progressText = `Question ${qIndex + 1} of ${questions.length}`;
    let progressSub = `${answeredCount} of ${questions.length} answered`;
    if (isAllCompleted) {
      progressText = `${questions.length} of ${questions.length} completed ✓`;
      progressSub = 'Completed';
    }

    return `
      <div class="page-container discover-gene-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
        <!-- Top Navigation (§A) -->
        <div class="discover-gene-topbar">
          <a href="#/gene-expression" class="topic-back-link" id="gene-discover-back-link">
            ← Back to Gene Expression
          </a>
        </div>

        <!-- Compact Journey Bar -->
        ${compactJourneyBarHtml}

        <!-- Review Mode Banner -->
        ${(window.BioBridgeComponents && typeof window.BioBridgeComponents.renderReviewBanner === 'function') ? window.BioBridgeComponents.renderReviewBanner('discover', state) : ''}

        <!-- Main 2-Column Discovery Grid (§3) -->
        <div class="discover-gene-grid">
          <!-- Left Column: Interactive Discovery Area (65-70%) -->
          <div class="discover-gene-left-col">
            <div class="discover-gene-main-card card">
              <div class="discover-header-group">
                <div class="discover-gene-badge">STAGE 1 • DISCOVER</div>
                <h1 class="discover-gene-title">How Does Genetic Information Become a Polypeptide?</h1>
                ${showVi ? `<div class="discover-gene-title-vi">Thông tin di truyền được biểu hiện thành chuỗi polypeptide như thế nào?</div>` : ''}
              </div>

              <!-- Central Dogma Visual (Large, legible, responsive) (§1, §2) -->
              <div class="gene-discover-central-dogma-card" aria-label="Central Dogma diagram">
                <div style="margin-bottom: 8px;">
                  <span style="font-size: 11px; font-weight: 800; letter-spacing: 0.08em; color: #2F5BD3; background: #EEF3FF; padding: 3px 8px; border-radius: 4px;">CENTRAL DOGMA</span>
                </div>
                <svg class="gene-central-dogma-svg" viewBox="0 0 620 110" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Central Dogma: DNA transcribed to mRNA, translated to Polypeptide">
                  <defs>
                    <linearGradient id="cdDiscDnaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#F0FDF4"/>
                      <stop offset="100%" stop-color="#DCFCE7"/>
                    </linearGradient>
                    <linearGradient id="cdDiscRnaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#EFF6FF"/>
                      <stop offset="100%" stop-color="#DBEAFE"/>
                    </linearGradient>
                    <linearGradient id="cdDiscProteinGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stop-color="#FAF5FF"/>
                      <stop offset="100%" stop-color="#F3E8FF"/>
                    </linearGradient>
                    <filter id="cd3dNodeShadow" x="-10%" y="-10%" width="125%" height="135%">
                      <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.14"/>
                    </filter>
                  </defs>

                  <!-- DNA Node (Semi-3D Capsule) -->
                  <g filter="url(#cd3dNodeShadow)">
                    <rect x="10" y="15" width="130" height="80" rx="10" fill="url(#cdDiscDnaGrad)" stroke="#16A34A" stroke-width="2"/>
                    <path d="M 18 24 Q 75 18 132 24" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
                    <text x="75" y="44" font-size="16" font-weight="800" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">DNA</text>
                    <text x="75" y="63" font-size="10.5" font-weight="700" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">Template Strand</text>
                    <text x="75" y="78" font-size="9" font-weight="600" fill="#16A34A" text-anchor="middle" font-family="Inter, sans-serif">Genetic information</text>
                  </g>

                  <!-- Transcription Arrow (Volumetric Process Connector) -->
                  <g>
                    <path d="M148 55 L235 55" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="233,48 244,55 233,62" fill="#2563EB"/>
                    <rect x="153" y="20" width="78" height="24" rx="5" fill="#EEF3FF" stroke="#9BB2FF" stroke-width="1"/>
                    <text x="192" y="34" font-size="9.5" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">Transcription</text>
                    <text x="192" y="74" font-size="9" font-weight="700" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">Phiên mã</text>
                  </g>

                  <!-- mRNA Node (Semi-3D Capsule) -->
                  <g filter="url(#cd3dNodeShadow)">
                    <rect x="245" y="15" width="130" height="80" rx="10" fill="url(#cdDiscRnaGrad)" stroke="#2563EB" stroke-width="2"/>
                    <path d="M 253 24 Q 310 18 367 24" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
                    <text x="310" y="44" font-size="16" font-weight="800" fill="#1E40AF" text-anchor="middle" font-family="Inter, sans-serif">mRNA</text>
                    <text x="310" y="63" font-size="10.5" font-weight="700" fill="#2563EB" text-anchor="middle" font-family="Inter, sans-serif">RNA transcript</text>
                    <text x="310" y="78" font-size="9" font-weight="600" fill="#3B82F6" text-anchor="middle" font-family="Inter, sans-serif">Bản mã phiên (5′ → 3′)</text>
                  </g>

                  <!-- Translation Arrow (Volumetric Process Connector) -->
                  <g>
                    <path d="M383 55 L470 55" stroke="#2563EB" stroke-width="2.8" stroke-linecap="round"/>
                    <polygon points="468,48 479,55 468,62" fill="#2563EB"/>
                    <rect x="388" y="20" width="78" height="24" rx="5" fill="#EEF3FF" stroke="#9BB2FF" stroke-width="1"/>
                    <text x="427" y="34" font-size="9.5" font-weight="800" fill="#1D4ED8" text-anchor="middle" font-family="Inter, sans-serif">Translation</text>
                    <text x="427" y="74" font-size="9" font-weight="700" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">Dịch mã</text>
                  </g>

                  <!-- Polypeptide Node (Semi-3D Capsule) -->
                  <g filter="url(#cd3dNodeShadow)">
                    <rect x="480" y="15" width="130" height="80" rx="10" fill="url(#cdDiscProteinGrad)" stroke="#9333EA" stroke-width="2"/>
                    <path d="M 488 24 Q 545 18 602 24" stroke="#FFFFFF" stroke-width="1.5" stroke-linecap="round" opacity="0.8"/>
                    <text x="545" y="44" font-size="15" font-weight="800" fill="#6B21A8" text-anchor="middle" font-family="Inter, sans-serif">POLYPEPTIDE</text>
                    <text x="545" y="63" font-size="10.5" font-weight="700" fill="#7C3AED" text-anchor="middle" font-family="Inter, sans-serif">Amino-acid chain</text>
                    <text x="545" y="78" font-size="9" font-weight="600" fill="#9333EA" text-anchor="middle" font-family="Inter, sans-serif">Chuỗi polypeptide</text>
                  </g>
                </svg>
              </div>

              <!-- Question Activity Area (§6, §7, §8) -->
              <div class="gene-question-progress-bar">
                <span class="gene-q-progress-text">${progressText}</span>
                <div style="display: flex; align-items: center; gap: 8px;">
                  <div style="display: flex; gap: 4px;">
                    <button type="button" class="stepper-tab ${qIndex === 0 ? 'active' : ''} ${isQ1Correct ? 'completed' : ''}" data-step-idx="0" style="padding: 2px 8px; font-size: 11px; border-radius: 4px; border: 1px solid #CBD5E1; cursor: pointer; background: ${qIndex === 0 ? '#EEF3FF' : '#FFFFFF'}; color: ${qIndex === 0 ? '#2F5BD3' : '#334155'}; font-weight: 700;">
                      Q1 ${isQ1Correct ? '✓' : ''}
                    </button>
                    <button type="button" class="stepper-tab ${qIndex === 1 ? 'active' : ''} ${isQ2Correct ? 'completed' : ''}" data-step-idx="1" style="padding: 2px 8px; font-size: 11px; border-radius: 4px; border: 1px solid #CBD5E1; cursor: pointer; background: ${qIndex === 1 ? '#EEF3FF' : '#FFFFFF'}; color: ${qIndex === 1 ? '#2F5BD3' : '#334155'}; font-weight: 700;">
                      Q2 ${isQ2Correct ? '✓' : ''}
                    </button>
                  </div>
                  <span class="gene-q-progress-indicator">${progressSub}</span>
                </div>
              </div>

              <div class="gene-q-prompt-box">
                <div class="gene-q-prompt-en">${currentQ.question || ''}</div>
                ${(showVi && currentQ.questionVi) ? `<div class="gene-q-prompt-vi">${currentQ.questionVi}</div>` : ''}
              </div>

              <div class="gene-options-list" role="radiogroup" aria-label="Diagnostic answer options">
                ${optionsHtml}
              </div>

              ${feedbackHtml}

              ${actionBtnHtml}
            </div>
          </div>

          <!-- Right Column: Learning Profile Sidebar (30-35%) (§3, §9, §10, §11) -->
          <div class="discover-gene-right-col">
            <div class="quick-check-card card" style="border-radius: 16px; padding: 24px;">
              <h3 class="quick-check-title" style="font-size: 15px; font-weight: 800; margin-bottom: 6px; letter-spacing: 0.04em;">YOUR LEARNING PROFILE</h3>
              <div class="quick-check-sub" style="font-size: 12.5px; margin-bottom: 18px;">
                Diagnostic check • 2 questions
              </div>

              <div class="profile-list" style="margin-bottom: 20px;">
                <div class="profile-item" style="display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-neutral);">
                  <span class="profile-item-name" style="font-size: 13.5px; font-weight: 600;">DNA &amp; Genes</span>
                  <span class="profile-tag ${tagClassDna}">${statusDna}</span>
                </div>
                <div class="profile-item" style="display: flex; align-items: center; justify-content: space-between; padding: 8px 0; border-bottom: 1px solid var(--color-border-neutral);">
                  <span class="profile-item-name" style="font-size: 13.5px; font-weight: 600;">Transcription &amp; RNA</span>
                  <span class="profile-tag ${tagClassRna}">${statusRna}</span>
                </div>
                <div class="profile-item" style="display: flex; align-items: center; justify-content: space-between; padding: 8px 0;">
                  <span class="profile-item-name" style="font-size: 13.5px; font-weight: 600;">Translation &amp; Polypeptide</span>
                  <span class="profile-tag ${tagClassProtein}">${statusProtein}</span>
                </div>
              </div>

              <!-- Recommendation: 1 short sentence (§10) -->
              <div class="starting-point-text" style="font-size: 13px; line-height: 1.5; margin-bottom: 20px; padding: 12px 14px; border-radius: 8px; border-left: 3px solid #2F5BD3;">
                <strong>Recommendation:</strong> Next, build the key vocabulary for transcription and translation.
                ${showVi ? `<div class="starting-point-vi" style="font-size: 12px; margin-top: 4px;">Tiếp theo, hãy xây dựng vốn từ cốt lõi cho phiên mã và dịch mã.</div>` : ''}
              </div>

              <!-- Coming Next: BioLexicon preview (§11) -->
              <div class="coming-next-box" style="margin-bottom: 22px;">
                <div class="coming-next-label" style="font-size: 11px; font-weight: 800; letter-spacing: 0.06em; color: #2446A6; margin-bottom: 4px;">
                  COMING NEXT • BIOLEXICON
                </div>
                <div style="font-size: 12px; color: #64748B; margin-bottom: 10px;">
                  12 core scientific terms
                </div>
                <div class="coming-next-chips" style="display: flex; flex-wrap: wrap; gap: 6px;">
                  <span class="coming-next-chip preview-only" style="cursor: default; pointer-events: none;">gene expression</span>
                  <span class="coming-next-chip preview-only" style="cursor: default; pointer-events: none;">transcription</span>
                  <span class="coming-next-chip preview-only" style="cursor: default; pointer-events: none;">RNA polymerase</span>
                  <span class="coming-next-chip preview-only" style="cursor: default; pointer-events: none;">translation</span>
                </div>
              </div>

              <!-- Action button: CONTINUE TO BIOLEXICON (§2, §5, §12) -->
              <a href="${isReview ? '#/gene-expression/biolexicon?review=1' : '#/gene-expression/biolexicon'}" class="btn btn-primary hero-primary-cta" id="btn-continue-biolexicon" style="width: 100%; text-align: center; justify-content: center; ${isAllCompleted ? '' : 'opacity: 0.5; pointer-events: none;'}" title="${isAllCompleted ? (isReview ? 'Review BioLexicon' : 'Continue to BioLexicon') : 'Complete both diagnostic questions to continue'}">
                ${isReview ? 'REVIEW BIOLEXICON →' : 'CONTINUE TO BIOLEXICON →'}
              </a>
            </div>
          </div>
        </div>
      </div>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // SHARED FINAL CHECK & ASSESSMENT RESOLVER (Step 27E72)
  // ==========================================================================
  function getTopicFinalCheckQuestions(topicPkg) {
    if (!topicPkg) return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.finalCheck && window.BIOBRIDGE_DATA.finalCheck.questions) || [];
    if (topicPkg.finalCheck && Array.isArray(topicPkg.finalCheck.questions) && topicPkg.finalCheck.questions.length > 0) {
      return topicPkg.finalCheck.questions;
    }
    if (topicPkg.checkReflect) {
      if (topicPkg.checkReflect.finalCheck && Array.isArray(topicPkg.checkReflect.finalCheck.questions) && topicPkg.checkReflect.finalCheck.questions.length > 0) {
        return topicPkg.checkReflect.finalCheck.questions;
      }
      if (Array.isArray(topicPkg.checkReflect.finalCheck) && topicPkg.checkReflect.finalCheck.length > 0) {
        return topicPkg.checkReflect.finalCheck;
      }
      if (Array.isArray(topicPkg.checkReflect.finalCheckQuestions) && topicPkg.checkReflect.finalCheckQuestions.length > 0) {
        return topicPkg.checkReflect.finalCheckQuestions;
      }
      if (Array.isArray(topicPkg.checkReflect.questions) && topicPkg.checkReflect.questions.length > 0 && topicPkg.checkReflect.questions[0].options) {
        return topicPkg.checkReflect.questions;
      }
    }
    return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.finalCheck && window.BIOBRIDGE_DATA.finalCheck.questions) || [];
  }

  function isAnswerCorrect(q, selected) {
    if (selected === undefined || selected === null || selected === '') return false;
    if (q.correctAnswer !== undefined && selected === q.correctAnswer) return true;
    if (q.correctOptionId !== undefined && (selected === q.correctOptionId || String(selected).toLowerCase() === String(q.correctOptionId).toLowerCase())) return true;
    if (q.options && typeof q.correctIndex === 'number') {
      const targetOpt = q.options[q.correctIndex];
      if (selected === targetOpt) return true;
      if (typeof targetOpt === 'object' && targetOpt) {
        if (selected === targetOpt.id || selected === targetOpt.text) return true;
      }
    }
    if (Array.isArray(q.options)) {
      return q.options.some((opt, idx) => {
        if (typeof opt === 'object' && opt) {
          const isMatch = (selected === opt.id || selected === opt.text || (typeof selected === 'string' && selected.toUpperCase() === String.fromCharCode(65 + idx)));
          return isMatch && (opt.isCorrect || q.correctOptionId === opt.id || q.correctIndex === idx);
        }
        return false;
      });
    }
    return false;
  }

  // ==========================================================================
  // VIEW RENDERERS
  // ==========================================================================
  window.BioBridgeViews = {
    getTopicFinalCheckQuestions: getTopicFinalCheckQuestions,
    isAnswerCorrect: isAnswerCorrect,
    renderHeader: renderHeader,
    renderTermVisual: renderTermVisual,
    renderGeneExpressionLanding: renderGeneExpressionLanding,
    renderGeneExpressionDiscover: renderGeneExpressionDiscover,
    getDiscoverQuestionIndex: function() {
      return currentDiscoverQIndex;
    },
    setDiscoverQuestionIndex: function(idx) {
      currentDiscoverQIndex = idx;
    },
    getBiolexiconSearch: function() {
      return currentBiolexiconSearch;
    },
    setBiolexiconSearch: function(txt) {
      currentBiolexiconSearch = txt;
    },

    // SCREEN 01: TOPIC LANDING
    renderLanding: function(topicId) {
      const data = window.BIOBRIDGE_DATA;
      const activeTid = topicId || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
        ? window.BioBridgeState.getActiveTopicId()
        : null);
      const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
        || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
        || null;
      const routerHash = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getCurrentHash === 'function')
        ? window.BioBridgeRouter.getCurrentHash()
        : ((typeof window !== 'undefined' && window.location && window.location.hash) || '');
      const isGene = !!(
        (currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression'))) ||
        (routerHash === '#/gene-expression' || routerHash.indexOf('#/gene-expression?') === 0)
      );

      let state = (window.BioBridgeTopicStateAdapter && activeTid && activeTid !== 'dna-replication' && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(activeTid)
        : (window.BioBridgeState ? window.BioBridgeState.getState(activeTid) : null);
      if (!state) state = { learningMode: 'scaffold', progress: 0, completedStages: [] };
      if (!state.completedStages) state.completedStages = [];
      if (!state.topicId && activeTid) state.topicId = activeTid;

      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : (state.learningMode || 'scaffold');

      if (isGene) {
        return renderGeneExpressionLanding(currentMode);
      }
      const resumeCta = getResumeCTA(state, activeTid);
      const hasStarted = (state.completedStages && state.completedStages.length > 0) || (state.progress && state.progress > 0);
      const isDna = !activeTid || activeTid === 'dna-replication';
      const landingCtaLabel = hasStarted ? resumeCta.label : (isDna ? 'START DNA MISSION →' : 'START MISSION →');
      const landingCtaRoute = hasStarted ? resumeCta.route : ((currentTopic && currentTopic.routes && currentTopic.routes.discover) || (activeTid ? '#/' + activeTid + '/discover' : '#/dna-replication/discover'));
      const journeyRoute = (currentTopic && currentTopic.routes && currentTopic.routes.journey) || (activeTid ? '#/' + activeTid + '/journey' : '#/dna-replication/journey');

      const titleEn = currentTopic ? ((currentTopic.metadata && currentTopic.metadata.title) || currentTopic.title || 'DNA Replication') : 'DNA Replication';
      const titleVi = currentTopic ? ((currentTopic.metadata && currentTopic.metadata.titleVi) || currentTopic.titleVi || 'Tái bản DNA') : 'Tái bản DNA';
      const heroSubtitleHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderSubtitle(
            { en: titleEn, vi: titleVi },
            { mode: currentMode, className: 'hero-subtitle' }
          )
        : `<div class="hero-subtitle">${titleEn} / ${titleVi}</div>`;

      const descEn = (currentTopic && currentTopic.overview && (currentTopic.overview.tagline || currentTopic.overview.description)) || 'Discover how cells accurately copy genetic information before cell division.';
      const descVi = (currentTopic && currentTopic.overview && (currentTopic.overview.taglineVi || currentTopic.overview.descriptionVi)) || 'Khám phá cách tế bào sao chép chính xác thông tin di truyền trước khi phân bào.';
      const heroDescHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderInstruction(
            { en: descEn, vi: descVi, supportLevel: 'BRIDGE_VI' },
            { mode: currentMode, className: 'hero-desc', viClassName: 'hero-desc-vi' }
          )
        : `<p class="hero-desc">${descEn}</p>`;

      const bioGoalText = (currentTopic && currentTopic.goals && (currentTopic.goals.biologyGoalEn || currentTopic.goals.biologyGoal)) || data.goals.biologyGoal;
      const bioGoalVi = (currentTopic && currentTopic.goals && currentTopic.goals.biologyGoalVi) || 'Giải thích cơ chế và nguyên tắc của quá trình tái bản DNA.';
      const bioGoalHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderInstruction(
            { en: bioGoalText, vi: bioGoalVi, supportLevel: 'BRIDGE_VI' },
            { mode: currentMode, className: 'goal-desc', viClassName: 'goal-desc-vi' }
          )
        : `<p class="goal-desc">${bioGoalText}</p>`;

      const langGoalText = (currentTopic && currentTopic.goals && (currentTopic.goals.languageGoalEn || currentTopic.goals.languageGoal)) || data.goals.languageGoal;
      const langGoalVi = (currentTopic && currentTopic.goals && currentTopic.goals.languageGoalVi) || 'Sử dụng tiếng Anh khoa học để mô tả trình tự, chức năng, nguyên nhân và so sánh.';
      const langGoalHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderInstruction(
            { en: langGoalText, vi: langGoalVi, supportLevel: 'BRIDGE_VI' },
            { mode: currentMode, className: 'goal-desc', viClassName: 'goal-desc-vi' }
          )
        : `<p class="goal-desc">${langGoalText}</p>`;

      const summaryTime = (currentTopic && currentTopic.metadata && currentTopic.metadata.estimatedMinutes) ? (currentTopic.metadata.estimatedMinutes + ' min') : ((currentTopic && currentTopic.summaryMetrics && currentTopic.summaryMetrics.time) || data.summaryMetrics.time);
      const summaryTerms = (currentTopic && currentTopic.biolexicon && currentTopic.biolexicon.terms) ? String(currentTopic.biolexicon.terms.length) : data.summaryMetrics.terms;
      const summaryLab = (currentTopic && currentTopic.visualLab && currentTopic.visualLab.missions) ? String(currentTopic.visualLab.missions.length) : data.summaryMetrics.labSteps;
      const summaryChallenges = (currentTopic && currentTopic.practice && currentTopic.practice.activities) ? String(currentTopic.practice.activities.length) : data.summaryMetrics.challenges;

      const modeCaption = currentMode === 'bridge'
        ? 'BRIDGE mode: Maximum bilingual support for scientific English concepts.'
        : (currentMode === 'immersion'
            ? 'IMMERSION mode: Near English-only scientific learning environment.'
            : 'SCAFFOLD mode: English-first with selective Vietnamese vocabulary support.');

      let heroIllustrationSvg = ICONS.dnaSchematic;
      const tidParts = (activeTid || '').split('-');
      const pascalActiveTid = tidParts.map(p => p.charAt(0).toUpperCase() + p.slice(1)).join('');
      const topicVis = window['BioBridge' + pascalActiveTid + 'Visuals'] || window['BIOBRIDGE_TOPIC_' + (activeTid || '').toUpperCase().replace(/-/g, '_') + '_VISUALS'];
      if (topicVis && typeof topicVis.renderHeroVisual === 'function') {
        heroIllustrationSvg = topicVis.renderHeroVisual();
      } else if (currentTopic && currentTopic.visuals && typeof currentTopic.visuals.renderHeroVisual === 'function') {
        heroIllustrationSvg = currentTopic.visuals.renderHeroVisual();
      } else if (activeTid === 'genetic-code' && window.BioBridgeGeneticCodeVisuals && typeof window.BioBridgeGeneticCodeVisuals.renderCodonMatrixVisual === 'function') {
        heroIllustrationSvg = window.BioBridgeGeneticCodeVisuals.renderCodonMatrixVisual({ width: 220, height: 180 });
      }

      return `
        <div class="page-container ${activeTid ? 'topic-accent-' + activeTid : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <div class="landing-hero-card card">
            <div class="hero-content">
              <div class="hero-badge">BIOLOGY 12 · MOLECULAR GENETICS</div>
              <h1 class="hero-title">${isDna ? 'COPY THE CODE OF LIFE' : titleEn.toUpperCase()}</h1>
              ${heroSubtitleHtml}
              ${heroDescHtml}
              
              <div class="hero-actions">
                <a href="${landingCtaRoute}" class="btn btn-primary" id="btn-start-dna-mission">
                  ${landingCtaLabel}
                </a>
                <a href="${journeyRoute}" class="btn btn-secondary" id="btn-view-journey">
                  VIEW LEARNING JOURNEY
                </a>
              </div>
            </div>

            <div class="hero-illustration">
              ${heroIllustrationSvg}
            </div>
          </div>

          <div class="summary-grid">
            <div class="summary-card card">
              <div class="summary-icon-wrap">${ICONS.clock}</div>
              <div class="summary-info">
                <span class="summary-value">${summaryTime}</span>
                <span class="summary-label">${data.summaryMetrics.timeLabel}</span>
              </div>
            </div>

            <div class="summary-card card">
              <div class="summary-icon-wrap">${ICONS.book}</div>
              <div class="summary-info">
                <span class="summary-value">${summaryTerms}</span>
                <span class="summary-label">${data.summaryMetrics.termsLabel}</span>
              </div>
            </div>

            <div class="summary-card card">
              <div class="summary-icon-wrap">${ICONS.flask}</div>
              <div class="summary-info">
                <span class="summary-value">${summaryLab}</span>
                <span class="summary-label">${data.summaryMetrics.labStepsLabel}</span>
              </div>
            </div>

            <div class="summary-card card">
              <div class="summary-icon-wrap">${ICONS.target}</div>
              <div class="summary-info">
                <span class="summary-value">${summaryChallenges}</span>
                <span class="summary-label">${data.summaryMetrics.challengesLabel}</span>
              </div>
            </div>
          </div>

          <div class="goals-grid">
            <div class="goal-card card">
              <div class="goal-icon-wrap">${ICONS.goalBio}</div>
              <div class="goal-info">
                <h3 class="goal-title">Biology Goal</h3>
                ${bioGoalHtml}
              </div>
            </div>

            <div class="goal-card card">
              <div class="goal-icon-wrap">${ICONS.goalLang}</div>
              <div class="goal-info">
                <h3 class="goal-title">Language Goal</h3>
                ${langGoalHtml}
              </div>
            </div>
          </div>

          <div class="mode-strip-card card" style="padding: 12px 18px;">
            <div class="mode-strip-caption" style="text-align: center; font-size: 13px; color: #64748B;">
              <strong>Current Learning Mode:</strong> <span class="badge ${currentMode === 'bridge' ? 'badge-amber' : (currentMode === 'immersion' ? 'badge-blue' : 'badge-green')}" style="margin: 0 4px; text-transform: uppercase;">${currentMode}</span> — ${modeCaption}
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 02: STUDENT DASHBOARD
    renderDashboard: function(topicId) {
      const data = window.BIOBRIDGE_DATA;
      const activeTid = topicId || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
        ? window.BioBridgeState.getActiveTopicId()
        : null);
      const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
        || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
        || null;
      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
      let state = (window.BioBridgeTopicStateAdapter && activeTid && activeTid !== 'dna-replication' && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(activeTid)
        : (window.BioBridgeState ? window.BioBridgeState.getState(activeTid) : null);
      if (!state) state = { learningMode: 'scaffold', progress: 0, timeCompleted: 0, timeRemaining: 35, completedStages: [] };
      if (!state.completedStages) state.completedStages = [];
      if (!state.topicId && activeTid) state.topicId = activeTid;

      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : (state.learningMode || 'scaffold');
      const resumeCta = getResumeCTA(state, activeTid);

      const compactJourneyHtml = window.BioBridgeComponents.renderJourneyCompact(state);

      const titleEn = currentTopic ? ((currentTopic.metadata && currentTopic.metadata.title) || currentTopic.title || 'DNA Replication') : 'DNA Replication';
      const titleVi = currentTopic ? ((currentTopic.metadata && currentTopic.metadata.titleVi) || currentTopic.titleVi || 'Tái bản DNA') : 'Tái bản DNA';

      const missionSubtitleHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderSubtitle(
            { en: titleEn, vi: titleVi },
            { mode: currentMode, className: 'mission-subtitle', enFallback: false }
          )
        : `<div class="mission-subtitle">${titleEn} / ${titleVi}</div>`;

      const descEn = (currentTopic && currentTopic.overview && (currentTopic.overview.tagline || currentTopic.overview.description)) || 'Begin your learning journey and discover how cells copy genetic information before cell division.';
      const descVi = (currentTopic && currentTopic.overview && (currentTopic.overview.taglineVi || currentTopic.overview.descriptionVi)) || 'Bắt đầu hành trình học tập và khám phá cách tế bào sao chép thông tin di truyền trước khi phân bào.';
      const missionDescHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderInstruction(
            { en: descEn, vi: descVi, supportLevel: 'BRIDGE_VI' },
            { mode: currentMode, className: 'mission-desc', viClassName: 'mission-desc-vi' }
          )
        : `<p class="mission-desc">${descEn}</p>`;

      const showBridgeSupport = window.LearningModeEngine
        ? window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode)
        : (currentMode === 'bridge');

      const showVocabVi = window.LearningModeEngine
        ? window.LearningModeEngine.shouldShowVietnamese('SELECTIVE_VI', currentMode)
        : (currentMode !== 'immersion');

      const bioGoalText = (currentTopic && currentTopic.goals && (currentTopic.goals.biologyGoalEn || currentTopic.goals.biologyGoal)) || data.goals.biologyGoal;
      const bioGoalVi = (currentTopic && currentTopic.goals && currentTopic.goals.biologyGoalVi) || 'Giải thích cơ chế và nguyên tắc của quá trình sinh học.';
      const bioGoalHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderInstruction(
            { en: bioGoalText, vi: bioGoalVi, supportLevel: 'BRIDGE_VI' },
            { mode: currentMode, className: 'goal-item-desc', viClassName: 'goal-item-desc-vi' }
          )
        : `<div class="goal-item-desc">${bioGoalText}</div>`;

      const langGoalText = (currentTopic && currentTopic.goals && (currentTopic.goals.languageGoalEn || currentTopic.goals.languageGoal)) || data.goals.languageGoal;
      const langGoalVi = (currentTopic && currentTopic.goals && currentTopic.goals.languageGoalVi) || 'Sử dụng tiếng Anh khoa học để mô tả trình tự, chức năng, nguyên nhân và so sánh.';
      const langGoalHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderInstruction(
            { en: langGoalText, vi: langGoalVi, supportLevel: 'BRIDGE_VI' },
            { mode: currentMode, className: 'goal-item-desc', viClassName: 'goal-item-desc-vi' }
          )
        : `<div class="goal-item-desc">${langGoalText}</div>`;

      const journeyRoute = (currentTopic && currentTopic.routes && currentTopic.routes.journey) || (activeTid ? '#/' + activeTid + '/journey' : '#/dna-replication/journey');
      const discoverRoute = (currentTopic && currentTopic.routes && currentTopic.routes.discover) || (activeTid ? '#/' + activeTid + '/discover' : '#/dna-replication/discover');
      const biolexiconRoute = (currentTopic && currentTopic.routes && currentTopic.routes.biolexicon) || (activeTid ? '#/' + activeTid + '/biolexicon' : '#/dna-replication/biolexicon');

      const previewChips = (currentTopic && currentTopic.biolexicon && currentTopic.biolexicon.terms && currentTopic.biolexicon.terms.length)
        ? currentTopic.biolexicon.terms.slice(0, 4).map(t => ({ en: t.term, vi: t.vietnamese }))
        : [
            { en: 'DNA replication', vi: 'Tái bản DNA' },
            { en: 'template strand', vi: 'Mạch khuôn' },
            { en: 'helicase', vi: 'Enzyme tháo xoắn' },
            { en: 'DNA polymerase', vi: 'Enzyme DNA polymerase' }
          ];

      return `
        <div class="page-container ${topicId ? 'topic-accent-' + topicId : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <!-- Hero / Today's Mission Card -->
          <div class="dashboard-hero-card card">
            <div class="dashboard-hero-grid">
              <div class="dashboard-mission-info">
                <div class="mission-badge">TODAY'S MISSION</div>
                <h1 class="mission-title">${titleEn}</h1>
                ${missionSubtitleHtml}
                ${missionDescHtml}
              </div>

              <div class="dashboard-progress-col">
                <div class="progress-header-row">
                  <span class="progress-percent-large">${state.progress}%</span>
                </div>

                <div class="progress-bar-wrap">
                  <div class="progress-bar-fill" style="width: ${state.progress}%;"></div>
                  <div class="progress-indicator-dot" style="left: ${state.progress}%;"></div>
                </div>

                <div class="progress-time-text">
                  ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
                </div>

                <div class="dashboard-actions-row">
                  <a href="${resumeCta.route}" class="btn btn-primary" id="btn-dash-start-mission">
                    ${resumeCta.label}
                  </a>
                  <a href="${journeyRoute}" class="btn btn-secondary" id="btn-dash-view-journey">
                    VIEW LEARNING JOURNEY
                  </a>
                </div>

                <div class="dashboard-chips-row">
                  <span class="metric-pill">8 learning stages</span>
                  <span class="metric-pill">12 core terms</span>
                  <span class="metric-pill">6 practice activities</span>
                </div>
              </div>
            </div>
          </div>

          <!-- 4-Card Dashboard Grid -->
          <div class="dashboard-cards-grid">
            <!-- 1. First Step Card -->
            <div class="dashboard-card card">
              <div>
                <div class="dashboard-card-header">FIRST STEP - Discover</div>
                <div class="first-step-icon-wrap">
                  ${ICONS.questionDna}
                </div>
                <div class="first-step-question">
                  ${isGene ? 'How is genetic information in DNA converted into a functional protein?' : 'Why must DNA be copied before a cell divides?'}
                  ${showBridgeSupport ? `<div class="first-step-vi" style="font-size: 13px; color: #64748B; margin-top: 4px; font-weight: normal;">${isGene ? 'Thông tin di truyền trên DNA được chuyển đổi thành protein chức năng như thế nào?' : 'Vì sao DNA cần được sao chép trước khi tế bào phân chia?'}</div>` : ''}
                </div>
              </div>
              <a href="${discoverRoute}" class="btn btn-primary" style="width: 100%;">
                ${state.completedStages && state.completedStages.indexOf('discover') !== -1 ? 'REVIEW DISCOVER' : 'START DISCOVER'}
              </a>
            </div>

            <!-- 2. Vocabulary Preview Card -->
            <div class="dashboard-card card">
              <div>
                <div class="dashboard-card-header">
                  <span>VOCABULARY PREVIEW</span>
                  <span>📖</span>
                </div>
                <div class="vocab-chips-wrap">
                  ${previewChips.map(ch => `<div class="vocab-tag-pill">${ch.en}${showVocabVi ? ` <span style="color:#64748B; font-size:11px;">(${ch.vi})</span>` : ''}</div>`).join('')}
                </div>
              </div>
              <a href="${biolexiconRoute}" class="btn btn-secondary" style="width: 100%;">
                OPEN BIOLEXICON
              </a>
            </div>

            <!-- 3. My Learning Goals Card -->
            <div class="dashboard-card card">
              <div>
                <div class="dashboard-card-header">MY LEARNING GOALS</div>
                <div class="dashboard-goals-list">
                  <div class="dashboard-goal-item">
                    <div class="goal-item-icon">${ICONS.goalBio}</div>
                    <div class="goal-item-info">
                      <div class="goal-item-title">Biology Goal</div>
                      ${bioGoalHtml}
                    </div>
                  </div>
                  <div class="dashboard-goal-item">
                    <div class="goal-item-icon">${ICONS.goalLang}</div>
                    <div class="goal-item-info">
                      <div class="goal-item-title">Language Goal</div>
                      ${langGoalHtml}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <!-- 4. Journey Overview Card -->
            <div class="dashboard-card card">
              <div>
                <div class="dashboard-card-header">JOURNEY OVERVIEW</div>
                ${compactJourneyHtml}
              </div>
            </div>
          </div>

          <!-- Bottom Module & Mode Status Banner -->
          <div class="dashboard-footer-status">
            Current Module: ${titleEn} | Mode: ${currentMode.toUpperCase()} | Status: ${state.journeyCompleted ? 'Completed' : (state.completedStages && state.completedStages.length > 0 ? 'In progress' : 'Not started yet')}
          </div>
        </div>
      `;
    },

    // SCREEN 03: LEARNING JOURNEY
    renderJourney: function(topicId) {
      const activeTid = topicId || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
        ? window.BioBridgeState.getActiveTopicId()
        : null);
      const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
        || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
        || null;
      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
      let state = (window.BioBridgeTopicStateAdapter && activeTid && activeTid !== 'dna-replication' && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(activeTid)
        : (window.BioBridgeState ? window.BioBridgeState.getState(activeTid) : null);
      if (!state) state = { progress: 0, timeRemaining: isGene ? 36 : 35, currentStage: 'discover', completedStages: [] };
      if (!state.completedStages) state.completedStages = [];
      if (!state.topicId && activeTid) state.topicId = activeTid;

      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'scaffold');
      const fullJourneyHtml = window.BioBridgeComponents.renderJourneyFull(state);
      const resumeCta = getResumeCTA(state, activeTid);

      const titleEn = currentTopic ? ((currentTopic.metadata && currentTopic.metadata.title) || currentTopic.title || 'DNA Replication') : 'DNA Replication';
      const titleVi = currentTopic ? ((currentTopic.metadata && currentTopic.metadata.titleVi) || currentTopic.titleVi || 'Tái bản DNA') : 'Tái bản DNA';
      const subtitleHtml = window.LearningModeEngine
        ? window.LearningModeEngine.renderSubtitle(titleVi, { mode: currentMode, className: 'journey-main-subtitle' })
        : (currentMode !== 'immersion' ? `<div class="journey-main-subtitle">${titleVi}</div>` : '');

      const termCount = (currentTopic && currentTopic.biolexicon && currentTopic.biolexicon.terms && currentTopic.biolexicon.terms.length) ? currentTopic.biolexicon.terms.length : 12;
      const practiceCount = (currentTopic && currentTopic.practice && currentTopic.practice.activities && currentTopic.practice.activities.length) ? currentTopic.practice.activities.length : 6;
      const timeRemaining = state.timeRemaining !== undefined ? state.timeRemaining : (currentTopic && currentTopic.metadata && currentTopic.metadata.estimatedMinutes ? currentTopic.metadata.estimatedMinutes : 35);

      return `
        <div class="page-container ${activeTid ? 'topic-accent-' + activeTid : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <div class="journey-page-header">
            <h1 class="journey-main-title">${titleEn}</h1>
            ${subtitleHtml}
          </div>

          <!-- Journey Summary Box (Phase 2: Green BioBridge indicator circle) -->
          <div class="journey-summary-box card">
            <div class="summary-box-top">
              <span><span class="indicator-circle-green"></span> ${state.progress || 0}%</span>
              <span>🕒 ${timeRemaining} min remaining</span>
            </div>
            <div class="summary-box-bottom">
              <span>⌛ 8 stages</span>
              <span>•</span>
              <span>📖 ${termCount} core terms</span>
              <span>•</span>
              <span>⚡ ${practiceCount} practice activities</span>
            </div>
          </div>

          <!-- Reusable Full Timeline -->
          ${fullJourneyHtml}

          <!-- Centered CTA -->
          <div class="journey-cta-wrap">
            <a href="${resumeCta.route}" class="btn btn-primary" id="btn-journey-resume" style="padding: 14px 36px; font-size: 15px;">
              ${resumeCta.label} →
            </a>
          </div>
        </div>
      `;
    },

    // SCREEN 04: DISCOVER / DIAGNOSTIC PRE-CHECK
    renderDiscover: function(topicId) {
      const activeTid = topicId || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
        ? window.BioBridgeState.getActiveTopicId()
        : null) || (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.getCurrentTopicId === 'function' ? window.BioBridgeTopicRegistry.getCurrentTopicId() : null) || 'dna-replication';
      const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
        || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic && window.BioBridgeTopicRegistry.getCurrentTopic())
        || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
        || null;
      const routerHash = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getCurrentHash === 'function')
        ? window.BioBridgeRouter.getCurrentHash()
        : ((typeof window !== 'undefined' && window.location && window.location.hash) || '');
      const isGene = !!(
        (currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression'))) ||
        (routerHash.indexOf('gene-expression') !== -1)
      );

      let state = (window.BioBridgeTopicStateAdapter && activeTid && activeTid !== 'dna-replication' && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(activeTid)
        : (window.BioBridgeState
            ? (isGene && window.BioBridgeState.getTopicState ? window.BioBridgeState.getTopicState('gene-expression') : window.BioBridgeState.getState(activeTid))
            : null);
      if (!state) state = { progress: 0, timeCompleted: 0, timeRemaining: 35, discoverAnswers: {}, discoverCompleted: false, completedStages: [] };
      if (!state.completedStages) state.completedStages = [];
      if (!state.topicId && activeTid) state.topicId = activeTid;
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : (state.learningMode || 'scaffold');

      if (isGene) {
        return renderGeneExpressionDiscover(currentMode);
      }

      const data = window.BIOBRIDGE_DATA;
      const isDnaReplication = (activeTid === 'dna-replication');
      const topicDiscover = (currentTopic && currentTopic.discover) || (isDnaReplication ? (data && data.discover) : null) || {};
      const questions = (topicDiscover && topicDiscover.questions) || (isDnaReplication && data && data.discover && data.discover.questions) || [];
      const topicDomain = (currentTopic && currentTopic.metadata && currentTopic.metadata.domain) || 'Molecular Genetics';
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) || (activeTid === 'dna-replication' ? 'DNA Replication' : activeTid);

      const qIndex = currentDiscoverQIndex;
      const currentQ = questions[qIndex] || questions[0];

      function isQOptionCorrect(q, ans) {
        if (ans === null || ans === undefined) return false;
        if (q && q.correctOptionId !== undefined) {
          const targetId = String(q.correctOptionId).toLowerCase();
          if (typeof ans === 'string') return ans.toLowerCase() === targetId;
          if (typeof ans === 'number') {
            const letters = ['a', 'b', 'c', 'd'];
            return letters[ans] === targetId;
          }
        }
        if (q && q.correctIndex !== undefined) {
          return ans === q.correctIndex;
        }
        if (q && q.correctAnswer !== undefined) {
          return ans === q.correctAnswer;
        }
        return false;
      }

      const savedAnswer = (state.discoverAnswers && state.discoverAnswers[currentQ.id] !== undefined)
        ? state.discoverAnswers[currentQ.id]
        : null;

      const isAnswered = savedAnswer !== null;
      const isCorrect = isQOptionCorrect(currentQ, savedAnswer);

      // Count answered questions
      let answeredCount = 0;
      questions.forEach(q => {
        if (state.discoverAnswers && state.discoverAnswers[q.id] !== undefined) {
          if (isQOptionCorrect(q, state.discoverAnswers[q.id])) {
            answeredCount++;
          }
        }
      });

      topicId = (currentTopic && (currentTopic.id || (currentTopic.metadata && currentTopic.metadata.id))) || activeTid || 'dna-replication';
      const isReviewMode = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
        ? window.BioBridgeComponents.isExplicitReviewMode('discover', state)
        : (routerHash.indexOf('review=1') !== -1 || !!(state.completedStages && state.completedStages.indexOf('discover') !== -1));
      const nextStageInfo = getNextStageForTopic(topicId, 'discover');
      const biolexiconBaseRoute = (nextStageInfo && nextStageInfo.route)
        || ((currentTopic && currentTopic.routes && currentTopic.routes.biolexicon) || '#/dna-replication/biolexicon');

      const isBiolexiconCompleted = !!(state && state.completedStages && state.completedStages.indexOf('biolexicon') !== -1) || !!(state && state.journeyCompleted);
      const primaryCtaLabel = (isReviewMode && isBiolexiconCompleted) ? 'REVIEW BIOLEXICON →' : 'CONTINUE TO BIOLEXICON →';
      const biolexiconRoute = (isReviewMode && isBiolexiconCompleted)
        ? (biolexiconBaseRoute.indexOf('review=1') !== -1 ? biolexiconBaseRoute : `${biolexiconBaseRoute}${biolexiconBaseRoute.indexOf('?') === -1 ? '?' : '&'}review=1`)
        : biolexiconBaseRoute;

      const isAllCompleted = state.discoverCompleted || (state.completedStages && state.completedStages.indexOf('discover') !== -1) || answeredCount === questions.length;

      // Compact journey bar at top
      const compactJourneyBarHtml = window.BioBridgeComponents.renderJourneyCompactBar(state);

      // Render options list
      const letters = ['A', 'B', 'C', 'D'];
      let optionsHtml = '';
      currentQ.options.forEach((opt, idx) => {
        const letter = letters[idx];
        let optionClass = 'diagnostic-option-btn';
        const optText = (typeof opt === 'object') ? (opt.text || opt.id) : opt;
        const optTextVi = (typeof opt === 'object') ? (opt.textVi || '') : (currentQ.optionsVi && currentQ.optionsVi[idx]);
        const optIsCorrect = isQOptionCorrect(currentQ, idx);

        if (savedAnswer === idx || (typeof opt === 'object' && opt.id && savedAnswer === opt.id)) {
          if (isAnswered) {
            if (isCorrect) {
              optionClass += ' correct';
            } else {
              optionClass += ' incorrect';
            }
          } else {
            optionClass += ' selected';
          }
        } else if (isAnswered && optIsCorrect) {
          // Show correct option if already checked
          optionClass += ' correct';
        }

        const showOptionVi = window.LearningModeEngine &&
          window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode) &&
          optTextVi;

        optionsHtml += `
          <button type="button" class="${optionClass}" data-q-id="${currentQ.id}" data-opt-idx="${idx}" data-opt-id="${typeof opt === 'object' ? (opt.id || '') : ''}" tabindex="0">
            <span class="option-badge-letter">${letter}</span>
            <span>
              <span class="option-text-en">${optText}</span>
              ${showOptionVi ? `<span class="option-text-vi">(${optTextVi})</span>` : ''}
            </span>
          </button>
        `;
      });

      // Stepper tabs
      let stepperTabsHtml = '';
      questions.forEach((q, idx) => {
        const hasCorrectAnswer = state.discoverAnswers && isQOptionCorrect(q, state.discoverAnswers[q.id]);
        let tabClass = 'stepper-tab';
        if (idx === qIndex) tabClass += ' active';
        if (hasCorrectAnswer) tabClass += ' completed';
        stepperTabsHtml += `
          <button type="button" class="${tabClass}" data-step-idx="${idx}">
            Question ${idx + 1} ${hasCorrectAnswer ? '✓' : ''}
          </button>
        `;
      });

      // Mode-aware subtitle
      const showSubtitleVi = window.LearningModeEngine &&
        window.LearningModeEngine.shouldShowVietnamese('SELECTIVE_VI', currentMode) &&
        (topicDiscover.titleVi || data.discover.titleVi);

      // Mode-aware question prompt
      const showQuestionVi = window.LearningModeEngine &&
        window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode) &&
        currentQ.questionVi;

      // Mode-aware feedback
      let feedbackHtml = '';
      if (isAnswered) {
        const showFeedbackVi = window.LearningModeEngine &&
          window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode);

        const textCorrect = currentQ.explanation || currentQ.feedbackCorrect || 'Correct! Well done.';
        const textCorrectVi = currentQ.explanationVi || currentQ.feedbackCorrectVi || 'Chính xác!';
        const textIncorrect = currentQ.feedbackIncorrect || currentQ.explanation || 'Not quite. Check the concept and try again.';
        const textIncorrectVi = currentQ.feedbackIncorrectVi || currentQ.explanationVi || 'Chưa chính xác. Hãy xem lại khái niệm.';

        if (isCorrect) {
          feedbackHtml = `✓ ${textCorrect}`;
          if (showFeedbackVi && textCorrectVi) {
            feedbackHtml += `<div class="diagnostic-feedback-vi">${textCorrectVi}</div>`;
          }
        } else {
          feedbackHtml = `⚠️ ${textIncorrect}`;
          if (showFeedbackVi && textIncorrectVi) {
            feedbackHtml += `<div class="diagnostic-feedback-vi">${textIncorrectVi}</div>`;
          }
        }
      }

      // Mode-aware Key Idea & Science Sentence
      const isBridgeMode = window.LearningModeEngine &&
        window.LearningModeEngine.shouldShowVietnamese('BRIDGE_VI', currentMode);

      return `
        <div class="page-container ${topicId ? 'topic-accent-' + topicId : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; ${topicTitle}
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress}% | ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip -->
          ${compactJourneyBarHtml}

          <!-- Review Mode Banner (shown when reviewing completed stage) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('discover', state) : ''}

          <!-- Main 2-Column Discovery Grid -->
          <div class="discover-main-grid">
            <!-- Left Column: Interactive Discovery Area -->
            <div class="discover-left-col">
              <div class="discover-card-main card">
                <div class="discover-header-group">
                  <div class="discover-stage-badge">DISCOVER</div>
                  <h1 class="discover-title-main">${topicDiscover.title || (currentTopic && currentTopic.metadata && currentTopic.metadata.title) || data.discover.title}</h1>
                  ${showSubtitleVi ? `<div class="discover-title-vi">${topicDiscover.titleVi || (currentTopic && currentTopic.metadata && currentTopic.metadata.titleVi) || data.discover.titleVi}</div>` : ''}
                </div>

                <!-- Interactive Box: Topic diagram + Diagnostic question -->
                <div class="discover-interactive-box">
                  <div class="cell-diagram-wrap">
                    ${(function() {
                      const resolvedTid = topicId || activeTid || 'dna-replication';
                      const pascal = resolvedTid.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
                      const visPkg = window['BioBridge' + pascal + 'Visuals'] || (currentTopic && currentTopic.visuals);
                      if (visPkg && typeof visPkg.renderDiscoverVisual === 'function') {
                        return visPkg.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'gene-structure-genome' && window.BioBridgeGeneStructureGenomeVisuals && typeof window.BioBridgeGeneStructureGenomeVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeGeneStructureGenomeVisuals.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'rna-transcription' && window.BioBridgeRnaTranscriptionVisuals && typeof window.BioBridgeRnaTranscriptionVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeRnaTranscriptionVisuals.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'genetic-code' && window.BioBridgeGeneticCodeVisuals && typeof window.BioBridgeGeneticCodeVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeGeneticCodeVisuals.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'translation' && window.BioBridgeTranslationVisuals && typeof window.BioBridgeTranslationVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeTranslationVisuals.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'gene-regulation' && window.BioBridgeGeneRegulationVisuals && typeof window.BioBridgeGeneRegulationVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeGeneRegulationVisuals.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'gene-mutation' && window.BioBridgeGeneMutationVisuals && typeof window.BioBridgeGeneMutationVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeGeneMutationVisuals.renderDiscoverVisual();
                      }
                      if (resolvedTid === 'chromosome' && window.BioBridgeChromosomeVisuals && typeof window.BioBridgeChromosomeVisuals.renderDiscoverVisual === 'function') {
                        return window.BioBridgeChromosomeVisuals.renderDiscoverVisual();
                      }
                      var pId = resolvedTid.split('-').map(function(s){ return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
                      if (window['BioBridge' + pId + 'Visuals'] && typeof window['BioBridge' + pId + 'Visuals'].renderDiscoverVisual === 'function') {
                        return window['BioBridge' + pId + 'Visuals'].renderDiscoverVisual();
                      }
                      if (isGene && window.BioBridgeGeneExpressionVisuals && typeof window.BioBridgeGeneExpressionVisuals.renderCentralDogmaMotif === 'function') {
                        return window.BioBridgeGeneExpressionVisuals.renderCentralDogmaMotif({ width: 220, height: 60 });
                      }
                      if (resolvedTid === 'dna-replication') {
                        return ICONS.cellDivision;
                      }
                      return `<div class="discover-visual-placeholder" style="padding:24px; text-align:center; color:var(--topic-accent-color,#2563EB); font-weight:700;">${topicTitle} Discovery Model</div>`;
                    })()}
                  </div>

                  <div class="diagnostic-q-panel">
                    <div class="diagnostic-q-stepper">
                      ${stepperTabsHtml}
                    </div>

                    <div class="diagnostic-q-prompt">
                      <div class="diagnostic-q-prompt-en">${currentQ.question}</div>
                      ${showQuestionVi ? `<div class="diagnostic-q-prompt-vi">${currentQ.questionVi}</div>` : ''}
                    </div>

                    <div class="diagnostic-options-list">
                      ${optionsHtml}
                    </div>

                    <div class="diagnostic-feedback-box ${isAnswered ? (isCorrect ? 'correct' : 'incorrect') : ''}" id="diagnostic-feedback">
                      ${feedbackHtml}
                    </div>

                    <div style="margin-top: 14px; display: flex; flex-direction: column; gap: 12px;">
                      ${(!isAllCompleted && qIndex < questions.length - 1) ? `
                        <div>
                          <button type="button" class="btn btn-secondary" id="btn-next-question" style="min-height: 40px; padding: 8px 18px; font-size: 13px;" ${isCorrect ? '' : 'disabled'}>
                            Next Question →
                          </button>
                        </div>
                      ` : ''}

                      ${(isAllCompleted || isReviewMode) ? `
                        ${window.BioBridgeComponents.renderStageCompletionCTA ? window.BioBridgeComponents.renderStageCompletionCTA(topicId, 'discover', {
                          isReview: isReviewMode,
                          isAllCompleted: true,
                          questionsCount: questions.length,
                          containerType: 'main',
                          state: state
                        }) : `
                          <div class="discover-completion-panel" style="padding: 14px 18px; background: #ECFDF5; border: 1.5px solid #A7F3D0; border-radius: 12px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                            <div style="display: flex; align-items: center; gap: 8px;">
                              <span style="display: inline-flex; align-items: center; justify-content: center; width: 22px; height: 22px; border-radius: 50%; background: #10B981; color: #FFFFFF; font-size: 13px; font-weight: 800;">✓</span>
                              <strong style="font-size: 14px; color: #065F46;">Discover Complete${isBridgeMode ? ' (Hoàn thành Khám phá)' : ''}</strong>
                            </div>
                            <div class="all-completed-note" style="margin: 0; font-weight: 800; color: #065F46;">
                              ALL ${questions.length} QUESTIONS COMPLETED${isBridgeMode ? ` (Đã hoàn thành ${questions.length}/${questions.length} câu hỏi)` : ''}
                            </div>
                          </div>
                        `}
                      ` : ''}
                    </div>
                  </div>
                </div>

                <!-- Key Idea Card -->
                ${(function() {
                  const TOPIC_DISCOVER_DEFAULTS = {
                    'dna-replication': {
                      keyIdea: 'DNA replication occurs before cell division to preserve genetic information.',
                      keyIdeaVi: 'Tái bản DNA diễn ra trước khi phân bào nhằm bảo toàn thông tin di truyền.',
                      scienceSentence: {
                        prompt: 'DNA must be replicated before cell division because [blank].',
                        promptVi: 'DNA phải được nhân đôi trước khi phân bào bởi vì [khoảng trống].',
                        example: 'each daughter cell needs a complete set of genetic information.',
                        exampleVi: 'mỗi tế bào con cần một bộ thông tin di truyền hoàn chỉnh'
                      },
                      learningProfile: [
                        { labelEn: 'DNA Structure', labelVi: 'Cấu trúc DNA', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Base Pairing', labelVi: 'Bắt cặp bổ sung', type: 'ready', status: 'Ready' },
                        { labelEn: 'DNA Replication', labelVi: 'Tái bản DNA', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know some key ideas about DNA. Next, build the vocabulary you will need to explain how DNA is copied.',
                        vi: 'Bạn đã nắm được một số ý chính về DNA. Tiếp theo, hãy xây dựng vốn thuật ngữ cần thiết để giải thích quá trình DNA được nhân đôi.'
                      }
                    },
                    'gene-structure-genome': {
                      keyIdea: 'A gene is a functional segment of DNA organized within chromosomes, and all genetic material together forms a genome.',
                      keyIdeaVi: 'Gene là một đoạn chức năng trên DNA nằm trên nhiễm sắc thể, và toàn bộ vật chất di truyền của tế bào/cơ thể hợp thành hệ gene.',
                      scienceSentence: {
                        prompt: 'A gene is organized within a chromosome, whereas a genome encompasses [blank].',
                        promptVi: 'Gene được tổ chức bên trong nhiễm sắc thể, trong khi hệ gene bao gồm [khoảng trống].',
                        example: 'the complete set of genetic material of a cell or organism.',
                        exampleVi: 'toàn bộ vật chất di truyền của tế bào hoặc cơ thể'
                      },
                      learningProfile: [
                        { labelEn: '3 Gene Regions', labelVi: '3 vùng của gene', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Exons & Introns', labelVi: 'Exon & Intron', type: 'ready', status: 'Ready' },
                        { labelEn: 'Genome Architecture', labelVi: 'Cấu trúc hệ gene', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know genes are segments of DNA. Next, build the vocabulary to understand regulatory regions, exons, introns, and whole genomes.',
                        vi: 'Bạn đã biết gene là một đoạn của phân tử DNA. Tiếp theo, hãy xây dựng vốn từ vựng để tìm hiểu các vùng điều hòa, exon, intron và toàn bộ hệ gene.'
                      }
                    },
                    'rna-transcription': {
                      keyIdea: 'Transcription copies genetic instructions from a 3′→5′ DNA template into a complementary 5′→3′ RNA transcript.',
                      keyIdeaVi: 'Phiên mã truyền đạt thông tin di truyền từ mạch khuôn DNA 3′→5′ thành bản sao RNA bổ sung 5′→3′.',
                      scienceSentence: {
                        prompt: 'RNA polymerase synthesizes RNA only in the 5′ → 3′ direction because [blank].',
                        promptVi: 'RNA polymerase chỉ tổng hợp RNA theo chiều 5′ → 3′ bởi vì [khoảng trống].',
                        example: 'free ribonucleotides can only be added to the free 3′-OH group.',
                        exampleVi: 'các ribonucleotide tự do chỉ có thể được gắn vào đầu 3′-OH tự do'
                      },
                      learningProfile: [
                        { labelEn: 'RNA Structure', labelVi: 'Cấu trúc RNA', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Transcription Stages', labelVi: 'Giai đoạn phiên mã', type: 'ready', status: 'Ready' },
                        { labelEn: 'Reverse Transcription', labelVi: 'Phiên mã ngược', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know the double-helix DNA structure. Next, build the vocabulary to explain how RNA polymerase synthesizes RNA from DNA templates.',
                        vi: 'Bạn đã nắm được cấu trúc xoắn kép của DNA. Tiếp theo, hãy xây dựng vốn từ vựng để giải thích cách RNA polymerase tổng hợp RNA từ mạch khuôn DNA.'
                      }
                    },
                    'genetic-code': {
                      keyIdea: 'The genetic code is read on mRNA as consecutive, non-overlapping triplets from a defined reading frame established at the start codon.',
                      keyIdeaVi: 'Mã di truyền được đọc trên mRNA theo các bộ ba liên tiếp, không gối chồng, bắt đầu từ một khung đọc xác định tại codon mở đầu.',
                      scienceSentence: {
                        prompt: 'The genetic code is a triplet code without punctuation because [blank].',
                        promptVi: 'Mã di truyền là mã bộ ba đọc liên tục không gối chồng bởi vì [khoảng trống].',
                        example: 'ribosomes read mRNA sequentially in triplets from AUG without skipping bases.',
                        exampleVi: 'ribosome đọc mRNA theo từng cụm 3 nucleotide liên tiếp từ AUG mà không bỏ sót nucleotide nào'
                      },
                      learningProfile: [
                        { labelEn: 'Triplet Code', labelVi: 'Mã bộ ba', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Codon Table', labelVi: 'Bảng mã di truyền', type: 'ready', status: 'Ready' },
                        { labelEn: 'Degeneracy & Universality', labelVi: 'Thoái hóa & Phổ biến', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know that DNA and RNA carry nucleotide sequences. Next, build the vocabulary to explain how 64 codons code for 20 amino acids.',
                        vi: 'Bạn đã biết DNA và RNA mang trình tự nucleotide. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách 64 bộ ba mã hóa cho 20 loại amino acid.'
                      }
                    },
                    'translation': {
                      keyIdea: 'Translation decodes mRNA triplets into a specific sequence of amino acids to synthesize functional polypeptide chains at the ribosome.',
                      keyIdeaVi: 'Quá trình dịch mã giải mã các bộ ba trên mRNA thành trình tự amino acid xác định để tổng hợp chuỗi polypeptide chức năng tại ribosome.',
                      scienceSentence: {
                        prompt: 'Ribosomes translate mRNA codons into a specific amino-acid sequence because [blank].',
                        promptVi: 'Ribosome dịch mã các codon trên mRNA thành trình tự amino acid xác định bởi vì [khoảng trống].',
                        example: 'each tRNA anticodon binds complementarily to a specific mRNA codon.',
                        exampleVi: 'mỗi bộ ba đối mã anticodon trên tRNA liên kết bổ sung với một bộ ba codon xác định trên mRNA'
                      },
                      learningProfile: [
                        { labelEn: 'mRNA & Codons', labelVi: 'mRNA & Codon', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'tRNA & Anticodons', labelVi: 'tRNA & Đối mã', type: 'ready', status: 'Ready' },
                        { labelEn: 'Ribosome & Polypeptide', labelVi: 'Ribosome & Chuỗi polypeptide', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know mRNA carries genetic instructions. Next, build the vocabulary to explain how ribosomes translate codons into functional proteins.',
                        vi: 'Bạn đã biết mRNA mang bản mã di truyền. Tiếp theo, hãy xây dựng vốn từ vựng để giải thích cách ribosome dịch mã các codon thành chuỗi protein chức năng.'
                      }
                    },
                    'gene-regulation': {
                      keyIdea: 'The lac operon coordinates enzyme expression in response to lactose availability, switching ON when lactose is present and remaining OFF when absent.',
                      keyIdeaVi: 'Operon Lac điều hòa sự biểu hiện enzyme theo sự có mặt của lactose, mở phiên mã khi có lactose và đóng lại khi không có lactose.',
                      scienceSentence: {
                        prompt: 'The lac operon remains inactive in the absence of lactose because [blank].',
                        promptVi: 'Operon Lac ở trạng thái bất hoạt khi môi trường không có lactose bởi vì [khoảng trống].',
                        example: 'active LacI repressor protein binds tightly to the operator, preventing RNA polymerase from transcribing.',
                        exampleVi: 'protein ức chế LacI hoạt tính gắn chặt vào vùng vận hành operator, ngăn cản RNA polymerase phiên mã'
                      },
                      learningProfile: [
                        { labelEn: 'Operon Architecture', labelVi: 'Cấu trúc Operon P-O-Z-Y-A', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'LacI Repressor Role', labelVi: 'Vai trò protein ức chế LacI', type: 'ready', status: 'Ready' },
                        { labelEn: 'Induction Mechanism', labelVi: 'Cơ chế cảm ứng dị hóa', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know how genes are transcribed and translated. Next, build the vocabulary to understand how cells control when and how much proteins are synthesized.',
                        vi: 'Bạn đã biết cách gene được phiên mã và dịch mã. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách tế bào điều hòa thời điểm và mức độ tổng hợp protein.'
                      }
                    },
                    'gene-mutation': {
                      keyIdea: 'Gene mutations are permanent changes in the nucleotide sequence of DNA, altering one base pair (point mutations) or multiple bases to generate new alleles.',
                      keyIdeaVi: 'Đột biến gene là những biến đổi vĩnh viễn trong cấu trúc của gene, xảy ra tại một cặp base (đột biến điểm) hoặc nhiều cặp base tạo nên các alen mới.',
                      scienceSentence: {
                        prompt: 'A single base-pair insertion or deletion causes a frameshift mutation because [blank].',
                        promptVi: 'Đột biến thêm hoặc mất một cặp base gây ra đột biến dịch khung bởi vì [khoảng trống].',
                        example: 'it alters the reading frame of all subsequent codons down the mRNA sequence.',
                        exampleVi: 'làm thay đổi khung đọc của toàn bộ các codon phía sau trên phân tử mRNA'
                      },
                      learningProfile: [
                        { labelEn: 'Point Mutations', labelVi: 'Đột biến điểm: Thay thế, thêm, mất', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Mutagens & Tautomers', labelVi: 'Tác nhân gây đột biến & Base hiếm', type: 'ready', status: 'Ready' },
                        { labelEn: 'Frameshift & Consequences', labelVi: 'Dịch khung & Hậu quả kiểu hình', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know how genetic information is encoded and expressed. Next, build the vocabulary to explore how nucleotide alterations arise and affect polypeptide products.',
                        vi: 'Bạn đã biết cách thông tin di truyền được mã hóa và biểu hiện. Tiếp theo, hãy xây dựng vốn từ vựng để khám phá cơ chế phát sinh biến đổi nucleotide và ảnh hưởng của chúng lên sản phẩm polypeptide.'
                      }
                    },
                    'chromosome': {
                      keyIdea: 'Eukaryotic chromosomes package long DNA molecules with histone proteins into multi-level coiled chromatin structures to ensure genetic preservation and orderly segregation.',
                      keyIdeaVi: 'Nhiễm sắc thể nhân thực đóng gói các phân tử DNA dài cùng protein histone thành cấu trúc cuộn xoắn nhiều cấp độ để bảo tồn và phân li chính xác thông tin di truyền.',
                      scienceSentence: {
                        prompt: 'Genomic DNA is packaged into nucleosomes and higher-order chromatin fibers because [blank].',
                        promptVi: 'DNA hệ gene được đóng gói thành nucleosome và các sợi nhiễm sắc mức cao hơn bởi vì [khoảng trống].',
                        example: 'metres of DNA must fit inside the cell nucleus and segregate without breaking.',
                        exampleVi: 'hàng mét DNA phải được xếp gọn trong nhân tế bào và phân li an toàn mà không bị đứt gãy'
                      },
                      learningProfile: [
                        { labelEn: 'Nucleosome & Histones', labelVi: 'Nucleosome & Protein Histone', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Coiling Hierarchy', labelVi: 'Các mức cuộn xoắn 10nm-30nm-300nm-700nm', type: 'ready', status: 'Ready' },
                        { labelEn: 'Centromeres & Telomeres', labelVi: 'Tâm động & Đầu mút Telomere', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know that genes reside on DNA molecules. Next, build the vocabulary to understand how DNA is organized and packaged into functional chromosomes.',
                        vi: 'Bạn đã biết các gene nằm trên phân tử DNA. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách DNA được tổ chức và đóng gói thành các nhiễm sắc thể chức năng.'
                      }
                    },
                    'chromosome-mutation': {
                      keyIdea: 'Chromosome mutations are large-scale alterations that change chromosome structure (deletion, duplication, inversion, translocation) or chromosome number (aneuploidy, polyploidy).',
                      keyIdeaVi: 'Đột biến nhiễm sắc thể là những biến đổi quy mô lớn làm thay đổi cấu trúc (mất, lặp, đảo, chuyển đoạn) hoặc số lượng nhiễm sắc thể (lệch bội, đa bội).',
                      scienceSentence: {
                        prompt: 'Non-disjunction during meiosis results in aneuploid gametes because [blank].',
                        promptVi: 'Sự không phân li nhiễm sắc thể trong giảm phân tạo ra các giao tử lệch bội bởi vì [khoảng trống].',
                        example: 'homologous chromosomes or sister chromatids fail to separate to opposite spindle poles.',
                        exampleVi: 'các cặp nhiễm sắc thể tương đồng hoặc chromatid chị em không phân li về hai cực tế bào'
                      },
                      learningProfile: [
                        { labelEn: 'Structural Variations', labelVi: 'Đột biến cấu trúc: Mất, lặp, đảo, chuyển', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Aneuploidy & Polyploidy', labelVi: 'Đột biến số lượng: Lệch bội & Đa bội', type: 'ready', status: 'Ready' },
                        { labelEn: 'Meiotic Non-disjunction', labelVi: 'Cơ chế không phân li trong phân bào', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know how normal chromosomes are structured. Next, build the vocabulary to analyze large-scale structural and numerical chromosome mutations.',
                        vi: 'Bạn đã hiểu cấu trúc bình thường của nhiễm sắc thể. Tiếp theo, hãy xây dựng vốn từ vựng để phân tích các dạng đột biến cấu trúc và số lượng nhiễm sắc thể quy mô lớn.'
                      }
                    },
                    'mendelian-genetics': {
                      keyIdea: 'Mendelian genetics reveals that inherited traits are determined by discrete pairs of alleles that segregate equally during gamete formation and assort independently.',
                      keyIdeaVi: 'Quy luật di truyền Mendel chỉ ra rằng các tính trạng di truyền do các cặp alen riêng biệt quy định, phân li đồng đều khi tạo giao tử và tổ hợp tự do.',
                      scienceSentence: {
                        prompt: 'Alleles of a gene segregate during meiosis because [blank].',
                        promptVi: 'Các alen của một gene phân li trong giảm phân bởi vì [khoảng trống].',
                        example: 'homologous chromosomes separate into different gametes during anaphase I.',
                        exampleVi: 'các nhiễm sắc thể tương đồng phân li về các giao tử khác nhau trong kì sau I'
                      },
                      learningProfile: [
                        { labelEn: 'Monohybrid Cross', labelVi: 'Lai một cặp tính trạng & Tỉ lệ 3:1', type: 'knowledge', status: 'Knowledge' },
                        { labelEn: 'Law of Segregation', labelVi: 'Quy luật phân li của Mendel', type: 'ready', status: 'Ready' },
                        { labelEn: 'Independent Assortment', labelVi: 'Quy luật phân li độc lập 9:3:3:1', type: 'explore', status: 'Needs exploration' }
                      ],
                      startingPoint: {
                        en: 'You already know how genes and chromosomes are inherited. Next, build the vocabulary to analyze alleles, phenotypes, and Mendel\'s foundational laws of inheritance.',
                        vi: 'Bạn đã hiểu cách gene và nhiễm sắc thể được truyền đạt. Tiếp theo, hãy xây dựng vốn từ vựng để phân tích alen, kiểu hình và các quy luật di truyền cơ bản của Mendel.'
                      }
                    }
                  };

                  const tidKey = topicId || activeTid || 'dna-replication';
                  const fallbackData = TOPIC_DISCOVER_DEFAULTS[tidKey] || TOPIC_DISCOVER_DEFAULTS['dna-replication'];
                  const dnaKeyIdea = TOPIC_DISCOVER_DEFAULTS['dna-replication'].keyIdea;
                  const rawKeyIdea = topicDiscover.keyIdea;
                  const effectiveKeyIdea = (activeTid !== 'dna-replication' && rawKeyIdea === dnaKeyIdea && fallbackData.keyIdea)
                    ? fallbackData.keyIdea
                    : (rawKeyIdea || fallbackData.keyIdea);
                  const effectiveKeyIdeaVi = (activeTid !== 'dna-replication' && rawKeyIdea === dnaKeyIdea && fallbackData.keyIdeaVi)
                    ? fallbackData.keyIdeaVi
                    : (topicDiscover.keyIdeaVi || fallbackData.keyIdeaVi);

                  const dnaPrompt = TOPIC_DISCOVER_DEFAULTS['dna-replication'].scienceSentence.prompt;
                  const rawSc = topicDiscover && topicDiscover.scienceSentence;
                  const isLeakedDnaSc = activeTid !== 'dna-replication' && rawSc && ((rawSc.prompt || rawSc.sentence || rawSc.en) === dnaPrompt);
                  const sc = (!isLeakedDnaSc && rawSc) || fallbackData.scienceSentence;
                  const promptEn = (sc && (sc.prompt || sc.sentence || sc.en)) || fallbackData.scienceSentence.prompt;
                  const promptVi = (sc && (sc.promptVi || sc.sentenceVi || sc.vi)) || fallbackData.scienceSentence.promptVi;
                  const exEn = (sc && (sc.example || sc.exampleEn)) || fallbackData.scienceSentence.example;
                  const exVi = (sc && sc.exampleVi) || fallbackData.scienceSentence.exampleVi;

                  return `
                    <div class="key-idea-card">
                      <div class="key-idea-header">KEY IDEA${isBridgeMode ? ' / Ý TƯỞNG CỐT LÕI' : ''}</div>
                      <div class="key-idea-text">${effectiveKeyIdea}</div>
                      ${(isBridgeMode && effectiveKeyIdeaVi) ? `<div class="key-idea-vi">${effectiveKeyIdeaVi}</div>` : ''}
                    </div>

                    <!-- Science Sentence Frame -->
                    <div class="science-sentence-card">
                      <strong>Science Sentence${isBridgeMode ? ' / Mẫu câu khoa học' : ''}:</strong> ${promptEn}<br>
                      ${(isBridgeMode && promptVi) ? `<div style="font-size:12.5px; color:var(--color-text-secondary); margin:2px 0 4px;">${promptVi}</div>` : ''}
                      ${exEn ? `<em>Example: ${exEn}${isBridgeMode && exVi ? ` (${exVi})` : ''}</em>` : ''}
                    </div>
                  `;
                })()}
              </div>
            </div>

            <!-- Right Column: Quick Check & Learning Profile -->
            <div class="discover-right-col">
              <div class="quick-check-card card">
                <h3 class="quick-check-title">QUICK CHECK</h3>
                <div class="quick-check-sub">
                  What do you already know? | ${answeredCount} of ${questions.length} questions completed | 3 min
                  ${isBridgeMode ? `<br><span style="font-size: 11.5px; color: var(--color-text-muted);">Bạn đã biết những gì? | Đã hoàn thành ${answeredCount} / ${questions.length} câu hỏi | 3 phút</span>` : ''}
                </div>

                <div class="profile-section-title">YOUR LEARNING PROFILE</div>
                <div class="profile-list">
                  ${(function() {
                    const tidKey = topicId || activeTid || 'dna-replication';
                    const rawProfiles = (topicDiscover && (topicDiscover.learningProfile || topicDiscover.learningProfileList)) || null;
                    if (rawProfiles && Array.isArray(rawProfiles) && rawProfiles.length > 0) {
                      return rawProfiles.map(p => `
                        <div class="profile-item">
                          <span>${p.labelEn || p.label}${isBridgeMode && p.labelVi ? ` <small>(${p.labelVi})</small>` : ''}</span>
                          <span class="profile-tag profile-tag-${p.type || 'knowledge'}">${p.status || 'Knowledge'}</span>
                        </div>
                      `).join('');
                    }
                    if (tidKey === 'chromosome-mutation') {
                      return `
                        <div class="profile-item"><span>Structural Variations${isBridgeMode ? ' <small>(Đột biến cấu trúc: Mất, lặp, đảo, chuyển)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Aneuploidy &amp; Polyploidy${isBridgeMode ? ' <small>(Đột biến số lượng: Lệch bội &amp; Đa bội)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Meiotic Non-disjunction${isBridgeMode ? ' <small>(Cơ chế không phân li trong phân bào)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'chromosome') {
                      return `
                        <div class="profile-item"><span>Nucleosome &amp; Histones${isBridgeMode ? ' <small>(Nucleosome &amp; Protein Histone)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Coiling Hierarchy${isBridgeMode ? ' <small>(Các mức cuộn xoắn 10nm-30nm-300nm-700nm)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Centromeres &amp; Telomeres${isBridgeMode ? ' <small>(Tâm động &amp; Đầu mút Telomere)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'gene-mutation') {
                      return `
                        <div class="profile-item"><span>Point Mutations${isBridgeMode ? ' <small>(Đột biến điểm: Thay thế, thêm, mất)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Mutagens &amp; Tautomers${isBridgeMode ? ' <small>(Tác nhân gây đột biến &amp; Base hiếm)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Frameshift &amp; Consequences${isBridgeMode ? ' <small>(Dịch khung &amp; Hậu quả kiểu hình)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'gene-regulation') {
                      return `
                        <div class="profile-item"><span>Operon Architecture${isBridgeMode ? ' <small>(Cấu trúc Operon P-O-Z-Y-A)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>LacI Repressor Role${isBridgeMode ? ' <small>(Vai trò protein ức chế LacI)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Induction Mechanism${isBridgeMode ? ' <small>(Cơ chế cảm ứng dị hóa)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'translation') {
                      return `
                        <div class="profile-item"><span>mRNA &amp; Codons${isBridgeMode ? ' <small>(mRNA &amp; Codon)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>tRNA &amp; Anticodons${isBridgeMode ? ' <small>(tRNA &amp; Đối mã)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Ribosome &amp; Polypeptide${isBridgeMode ? ' <small>(Ribosome &amp; Chuỗi polypeptide)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'genetic-code') {
                      return `
                        <div class="profile-item"><span>Triplet Code${isBridgeMode ? ' <small>(Mã bộ ba)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Codon Table${isBridgeMode ? ' <small>(Bảng mã di truyền)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Degeneracy &amp; Universality${isBridgeMode ? ' <small>(Thoái hóa &amp; Phổ biến)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'rna-transcription') {
                      return `
                        <div class="profile-item"><span>RNA Structure${isBridgeMode ? ' <small>(Cấu trúc RNA)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Transcription Stages${isBridgeMode ? ' <small>(Giai đoạn phiên mã)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Reverse Transcription${isBridgeMode ? ' <small>(Phiên mã ngược)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'gene-structure-genome') {
                      return `
                        <div class="profile-item"><span>3 Gene Regions${isBridgeMode ? ' <small>(3 vùng của gene)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Exons &amp; Introns${isBridgeMode ? ' <small>(Exon &amp; Intron)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Genome Architecture${isBridgeMode ? ' <small>(Cấu trúc hệ gene)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (tidKey === 'mendelian-genetics') {
                      return `
                        <div class="profile-item"><span>Monohybrid Cross${isBridgeMode ? ' <small>(Lai một cặp tính trạng &amp; Tỉ lệ 3:1)</small>' : ''}</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Law of Segregation${isBridgeMode ? ' <small>(Quy luật phân li của Mendel)</small>' : ''}</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Independent Assortment${isBridgeMode ? ' <small>(Quy luật phân li độc lập 9:3:3:1)</small>' : ''}</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    if (isGene) {
                      return `
                        <div class="profile-item"><span>DNA &amp; Genes</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                        <div class="profile-item"><span>Transcription &amp; RNA</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                        <div class="profile-item"><span>Translation &amp; Protein</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                      `;
                    }
                    return `
                      <div class="profile-item"><span>DNA Structure</span><span class="profile-tag profile-tag-knowledge">Knowledge</span></div>
                      <div class="profile-item"><span>Base Pairing</span><span class="profile-tag profile-tag-ready">Ready</span></div>
                      <div class="profile-item"><span>DNA Replication</span><span class="profile-tag profile-tag-explore">Needs exploration</span></div>
                    `;
                  })()}
                </div>

                <div class="starting-point-text">
                  ${(function() {
                    const tidKey = topicId || activeTid || 'dna-replication';
                    const spObj = (topicDiscover && (topicDiscover.startingPoint || topicDiscover.startingPointText)) || null;
                    if (spObj) {
                      const spEn = typeof spObj === 'object' ? (spObj.en || spObj.text) : spObj;
                      const spVi = typeof spObj === 'object' ? (spObj.vi || spObj.textVi) : '';
                      return `${spEn}${isBridgeMode && spVi ? `<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">${spVi}</span>` : ''}`;
                    }
                    if (tidKey === 'chromosome-mutation') {
                      return `You already know how normal chromosomes are structured. Next, build the vocabulary to analyze large-scale structural and numerical chromosome mutations.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã hiểu cấu trúc bình thường của nhiễm sắc thể. Tiếp theo, hãy xây dựng vốn từ vựng để phân tích các dạng đột biến cấu trúc và số lượng nhiễm sắc thể quy mô lớn.</span>' : ''}`;
                    }
                    if (tidKey === 'chromosome') {
                      return `You already know that genes reside on DNA molecules. Next, build the vocabulary to understand how DNA is organized and packaged into functional chromosomes.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã biết các gene nằm trên phân tử DNA. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách DNA được tổ chức và đóng gói thành các nhiễm sắc thể chức năng.</span>' : ''}`;
                    }
                    if (tidKey === 'gene-mutation') {
                      return `You already know how genetic information is encoded and expressed. Next, build the vocabulary to explore how nucleotide alterations arise and affect polypeptide products.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã biết cách thông tin di truyền được mã hóa và biểu hiện. Tiếp theo, hãy xây dựng vốn từ vựng để khám phá cơ chế phát sinh biến đổi nucleotide và ảnh hưởng của chúng lên sản phẩm polypeptide.</span>' : ''}`;
                    }
                    if (tidKey === 'gene-regulation') {
                      return `You already know how genes are transcribed and translated. Next, build the vocabulary to understand how cells control when and how much proteins are synthesized.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã biết cách gene được phiên mã và dịch mã. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách tế bào điều hòa thời điểm và mức độ tổng hợp protein.</span>' : ''}`;
                    }
                    if (tidKey === 'translation') {
                      return `You already know mRNA carries genetic instructions. Next, build the vocabulary to explain how ribosomes translate codons into functional proteins.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã biết mRNA mang bản mã di truyền. Tiếp theo, hãy xây dựng vốn từ vựng để giải thích cách ribosome dịch mã các codon thành chuỗi protein chức năng.</span>' : ''}`;
                    }
                    if (tidKey === 'genetic-code') {
                      return `You already know that DNA and RNA carry nucleotide sequences. Next, build the vocabulary to explain how 64 codons code for 20 amino acids.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã biết DNA và RNA mang trình tự nucleotide. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách 64 bộ ba mã hóa cho 20 loại amino acid.</span>' : ''}`;
                    }
                    if (tidKey === 'rna-transcription') {
                      return `You already know the double-helix DNA structure. Next, build the vocabulary to explain how RNA polymerase synthesizes RNA from DNA templates.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã nắm được cấu trúc xoắn kép của DNA. Tiếp theo, hãy xây dựng vốn từ vựng để giải thích cách RNA polymerase tổng hợp RNA từ mạch khuôn DNA.</span>' : ''}`;
                    }
                    if (tidKey === 'gene-structure-genome') {
                      return `You already know genes are segments of DNA. Next, build the vocabulary to understand regulatory regions, exons, introns, and whole genomes.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã biết gene là một đoạn của phân tử DNA. Tiếp theo, hãy xây dựng vốn từ vựng để tìm hiểu các vùng điều hòa, exon, intron và toàn bộ hệ gene.</span>' : ''}`;
                    }
                    if (tidKey === 'mendelian-genetics') {
                      return `You already know how genes and chromosomes are inherited. Next, build the vocabulary to analyze alleles, phenotypes, and Mendel\'s foundational laws of inheritance.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã hiểu cách gene và nhiễm sắc thể được truyền đạt. Tiếp theo, hãy xây dựng vốn từ vựng để phân tích alen, kiểu hình và các quy luật di truyền cơ bản của Mendel.</span>' : ''}`;
                    }
                    if (isGene) {
                      return `You already know the basic structure of DNA. Next, build the vocabulary you will need to explain how genetic information flows from DNA to RNA to protein.
                      ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã nắm được cấu trúc cơ bản của DNA. Tiếp theo, hãy xây dựng vốn thuật ngữ cần thiết để giải thích dòng thông tin di truyền từ DNA qua RNA đến protein.</span>' : ''}`;
                    }
                    return `You already know some key ideas about DNA. Next, build the vocabulary you will need to explain how DNA is copied.
                    ${isBridgeMode ? '<br><span style="font-size: 12.5px; color: var(--color-text-secondary); margin-top: 4px; display: block;">Bạn đã nắm được một số ý chính về DNA. Tiếp theo, hãy xây dựng vốn thuật ngữ cần thiết để giải thích quá trình DNA được nhân đôi.</span>' : ''}`;
                  })()}
                </div>

                <div class="coming-next-box">
                  <div class="coming-next-label">COMING NEXT: BioLexicon</div>
                  <div class="coming-next-chips">
                    ${(function() {
                      const bioTerms = (currentTopic && currentTopic.biolexicon && currentTopic.biolexicon.terms) || null;
                      if (bioTerms && Array.isArray(bioTerms) && bioTerms.length > 0) {
                        return bioTerms.slice(0, 4).map(t => `<span class="coming-next-chip">${t.term || t.nameEn || t.id}</span>`).join('');
                      }
                      if (isGene) {
                        return '<span class="coming-next-chip">gene expression</span><span class="coming-next-chip">transcription</span><span class="coming-next-chip">RNA polymerase</span><span class="coming-next-chip">translation</span>';
                      }
                      return '<span class="coming-next-chip">DNA replication</span><span class="coming-next-chip">template strand</span><span class="coming-next-chip">helicase</span><span class="coming-next-chip">DNA polymerase</span>';
                    })()}
                  </div>
                </div>

                <a href="${biolexiconRoute}" class="btn btn-primary" id="btn-continue-biolexicon" style="width: 100%; text-align: center; justify-content: center; display: inline-flex; font-weight: 800; ${(isAllCompleted || isReviewMode) ? '' : 'opacity: 0.6; pointer-events: none;'}" title="${(isAllCompleted || isReviewMode) ? ((isReviewMode && isBiolexiconCompleted) ? 'Review BioLexicon' : 'Continue to BioLexicon') : 'Complete all ' + questions.length + ' questions to continue'}">
                  ${primaryCtaLabel}
                </a>
                ${window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('discover', state) : ''}
              </div>
            </div>
          </div>
        </div>
      `;
    },

    attachBioLexiconEvents: function(containerEl, topicId, onRerender) {
      const el = containerEl || document.getElementById('main-content');
      if (!el) return;
      const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
        ? window.BioBridgeTopicRegistry.get(tid)
        : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
      const topicBio = (currentTopic && currentTopic.biolexicon) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.biolexicon) || {};
      const allTerms = topicBio.terms || [];

      function loadTopicStateSafe() {
        if (tid && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.loadTopicState === 'function') {
          return window.BioBridgeTopicStateAdapter.loadTopicState(tid);
        }
        if (tid && window.BioBridgeState && typeof window.BioBridgeState.getTopicState === 'function') {
          return window.BioBridgeState.getTopicState(tid);
        }
        return window.BioBridgeState ? window.BioBridgeState.getState() : { exploredTerms: [] };
      }

      function saveTopicStateSafe(s, silent) {
        if (tid && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.saveTopicState === 'function') {
          window.BioBridgeTopicStateAdapter.saveTopicState(tid, s, silent !== false);
        } else if (typeof localStorage !== 'undefined') {
          const k = (window.BioBridgeTopicStateAdapter && window.BioBridgeTopicStateAdapter.getStorageKey && window.BioBridgeTopicStateAdapter.getStorageKey(tid)) || ('biobridge-' + tid + '-state');
          localStorage.setItem(k, JSON.stringify(s));
        }
      }

      function doRerender() {
        const scrollY = (typeof window !== 'undefined') ? window.scrollY : 0;
        const scrollX = (typeof window !== 'undefined') ? window.scrollX : 0;
        const termsUl = el.querySelector('.biolexicon-terms-ul');
        const ulScrollTop = termsUl ? termsUl.scrollTop : 0;

        function restoreScroll() {
          if (typeof window !== 'undefined') {
            window.scrollTo(scrollX, scrollY);
          }
          const newUl = el.querySelector('.biolexicon-terms-ul');
          if (newUl && ulScrollTop) {
            newUl.scrollTop = ulScrollTop;
          }
        }

        if (typeof onRerender === 'function') {
          onRerender();
        } else {
          el.innerHTML = window.BioBridgeViews.renderBiolexicon(tid);
          BioBridgeViews.attachBioLexiconEvents(el, tid, onRerender);
        }

        restoreScroll();
        if (typeof window !== 'undefined' && typeof window.requestAnimationFrame === 'function') {
          window.requestAnimationFrame(restoreScroll);
        }
        setTimeout(restoreScroll, 20);
        setTimeout(restoreScroll, 100);
      }

      function attachCenterAndRightEvents(activeTerm) {
        if (!activeTerm) return;

        // Pronunciation Trainer: LISTEN (rate 0.85)
        const btnListen = el.querySelector('#btn-listen');
        if (btnListen) {
          btnListen.onclick = function() {
            speakTerm(activeTerm.term, 0.85);
          };
        }

        // Pronunciation Trainer: SLOW (rate 0.62)
        const btnSlow = el.querySelector('#btn-slow');
        if (btnSlow) {
          btnSlow.onclick = function() {
            speakSlowTerm(activeTerm);
          };
        }

        // Pronunciation Trainer: REPEAT (rate 0.85)
        const btnRepeat = el.querySelector('#btn-repeat');
        if (btnRepeat) {
          btnRepeat.onclick = function() {
            speakTerm(activeTerm.term, 0.85);
          };
        }

        // Pronunciation Trainer: MY VOICE / RECORD
        const btnMyVoice = el.querySelector('#btn-my-voice');
        if (btnMyVoice) {
          btnMyVoice.onclick = function() {
            if (isRecording) {
              stopRecording();
            } else if (userAudioUrl) {
              playMyVoice();
            } else {
              startRecording(
                function() { selectTermInPlace(activeTerm.id); },
                function() { selectTermInPlace(activeTerm.id); }
              );
            }
          };
        }

        // Record again button if audio already recorded
        const btnRecordAgain = el.querySelector('#btn-record-again');
        if (btnRecordAgain) {
          btnRecordAgain.onclick = function() {
            userAudioUrl = null;
            startRecording(
              function() { selectTermInPlace(activeTerm.id); },
              function() { selectTermInPlace(activeTerm.id); }
            );
          };
        }

        // Related chips click handling inside right col
        const relatedChips = el.querySelectorAll('.related-term-chip');
        relatedChips.forEach(chip => {
          chip.onclick = function(e) {
            if (e) {
              e.preventDefault();
              e.stopPropagation();
            }
            const relId = e.currentTarget.getAttribute('data-related-id');
            selectTermInPlace(relId);
          };
        });
      }

      function selectTermInPlace(targetTermId) {
        if (!targetTermId) return;
        cancelSpeech();
        const s = loadTopicStateSafe();
        if (!s.exploredTerms) s.exploredTerms = [];
        if (s.exploredTerms.indexOf(targetTermId) === -1) {
          s.exploredTerms.push(targetTermId);
        }
        s.selectedBiolexiconTerm = targetTermId;
        const requiredCount = allTerms.length || 12;
        if (s.exploredTerms.length >= requiredCount) {
          if (!s.completedStages) s.completedStages = [];
          if (s.completedStages.indexOf('biolexicon') === -1) {
            s.completedStages.push('biolexicon');
          }
        }
        saveTopicStateSafe(s, true);
        if (tid === 'dna-replication' && window.BioBridgeState && typeof window.BioBridgeState.exploreTerm === 'function') {
          window.BioBridgeState.exploreTerm(targetTermId, true);
        }

        // 1. Update .term-item-btn styles in-place without rebuilding the UL (preserving scroll position completely!)
        const termBtns = el.querySelectorAll('.term-item-btn');
        termBtns.forEach(btn => {
          const bId = btn.getAttribute('data-term-id');
          if (bId === targetTermId) {
            btn.classList.add('selected');
            if (!btn.querySelector('.term-item-check')) {
              const checkSpan = document.createElement('span');
              checkSpan.className = 'term-item-check';
              checkSpan.title = 'Explored';
              checkSpan.textContent = '✓';
              btn.appendChild(checkSpan);
            }
          } else {
            btn.classList.remove('selected');
          }
        });

        // 2. Update list footer counter
        const footerEl = el.querySelector('.term-list-footer');
        if (footerEl) {
          const isComplete = (s.completedStages && s.completedStages.indexOf('biolexicon') !== -1) || s.exploredTerms.length >= requiredCount;
          footerEl.innerHTML = `
            <span>${s.exploredTerms.length} / ${requiredCount} core terms explored</span>
            ${isComplete ? '<span class="term-item-check" title="BioLexicon Complete">✓</span>' : ''}
          `;
        }

        // 3. Update center column in place
        const targetTerm = allTerms.find(t => t.id === targetTermId) || allTerms[0] || {};
        const centerCol = el.querySelector('.biolexicon-center-col');
        if (centerCol && window.BioBridgeViews && window.BioBridgeViews.renderBiolexiconCenterCol) {
          centerCol.innerHTML = window.BioBridgeViews.renderBiolexiconCenterCol(tid, targetTerm, s);
        }

        // 4. Update right column in place
        const rightCol = el.querySelector('.biolexicon-right-col');
        if (rightCol && window.BioBridgeViews && window.BioBridgeViews.renderBiolexiconRightCol) {
          rightCol.innerHTML = window.BioBridgeViews.renderBiolexiconRightCol(tid, targetTerm, s);
        }

        // 5. Re-bind events for center and right columns
        attachCenterAndRightEvents(targetTerm);
      }

      // Search input handling without losing focus
      const searchInput = el.querySelector('#biolexicon-search');
      if (searchInput) {
        searchInput.addEventListener('input', function(e) {
          currentBiolexiconSearch = e.target.value;
          const s = loadTopicStateSafe();
          const currentMode = window.LearningModeEngine ? window.LearningModeEngine.getCurrentMode() : 'scaffold';
          const ul = el.querySelector('.biolexicon-terms-ul');
          if (ul) {
            ul.innerHTML = renderTermsListHtml(allTerms, s, currentBiolexiconSearch, currentMode);
            attachTermClickEvents();
          }
        });
      }

      // Attach term list clicks
      function attachTermClickEvents() {
        const termBtns = el.querySelectorAll('.term-item-btn');
        termBtns.forEach(btn => {
          btn.onclick = function(e) {
            if (e) {
              e.preventDefault();
              e.stopPropagation();
            }
            const termId = e.currentTarget.getAttribute('data-term-id');
            selectTermInPlace(termId);
          };
        });
      }
      attachTermClickEvents();

      // Initial active term events binding
      const defaultFirstTermId = (allTerms[0] && allTerms[0].id) || 'dnaPolymerase';
      const initialS = loadTopicStateSafe();
      const initialSelectedId = initialS.selectedBiolexiconTerm || defaultFirstTermId;
      const initialTerm = allTerms.find(t => t.id === initialSelectedId) || allTerms[0] || {};
      attachCenterAndRightEvents(initialTerm);

      // Next stage button
      const btnContinue = el.querySelector('#btn-continue-unzip');
      if (btnContinue && !btnContinue.disabled) {
        btnContinue.addEventListener('click', function() {
          const sNow = loadTopicStateSafe();
          if (!sNow.completedStages) sNow.completedStages = [];
          if (sNow.completedStages.indexOf('biolexicon') === -1) {
            sNow.completedStages.push('biolexicon');
          }
          saveTopicStateSafe(sNow);
        });
      }
    },

    attachEvents: function(viewId, topicIdParam) {
      if (viewId === 'landing') {
        const bottomModeSteps = document.querySelectorAll('.mode-strip-flow .mode-step');
        bottomModeSteps.forEach(step => {
          step.addEventListener('click', function(e) {
            const mode = e.currentTarget.getAttribute('data-mode');
            if (window.LearningModeEngine) {
              window.LearningModeEngine.setMode(mode);
            } else if (window.BioBridgeState) {
              window.BioBridgeState.setLearningMode(mode);
            }
          });
          step.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              const mode = e.currentTarget.getAttribute('data-mode');
              if (window.LearningModeEngine) {
                window.LearningModeEngine.setMode(mode);
              } else if (window.BioBridgeState) {
                window.BioBridgeState.setLearningMode(mode);
              }
            }
          });
        });
      } else if (viewId === 'discover') {
        const routerHash = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getCurrentHash === 'function')
          ? window.BioBridgeRouter.getCurrentHash()
          : ((typeof window !== 'undefined' && window.location && window.location.hash) || '');
        const routeTid = (routerHash.indexOf('#/genetic-code') === 0) ? 'genetic-code' : ((routerHash.indexOf('#/rna-transcription') === 0) ? 'rna-transcription' : ((routerHash.indexOf('#/gene-structure-genome') === 0) ? 'gene-structure-genome' : null));
        const activeTid = topicIdParam || routeTid || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.resolveTopicFromRoute && window.BioBridgeTopicRegistry.resolveTopicFromRoute(routerHash)) || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function') ? window.BioBridgeState.getActiveTopicId() : null) || 'dna-replication';
        const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
          || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic && window.BioBridgeTopicRegistry.getCurrentTopic())
          || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
          || null;
        const topicDiscover = (currentTopic && currentTopic.discover) || (activeTid === 'dna-replication' ? (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.discover) : null) || {};
        const questions = (topicDiscover && topicDiscover.questions) || (activeTid === 'dna-replication' ? (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.discover && window.BIOBRIDGE_DATA.discover.questions) : null) || [];

        function isAnswerCorrect(q, ans) {
          if (ans === undefined || ans === null) return false;
          if (q && q.correctOptionId) {
            const letters = ['a', 'b', 'c', 'd'];
            return letters[ans] === String(q.correctOptionId).toLowerCase();
          }
          if (q && q.correctIndex !== undefined) return ans === q.correctIndex;
          return false;
        }

        // Stepper tabs
        const stepperTabs = document.querySelectorAll('.stepper-tab');
        stepperTabs.forEach(tab => {
          tab.addEventListener('click', function(e) {
            const stepIdx = parseInt(e.currentTarget.getAttribute('data-step-idx'), 10);
            currentDiscoverQIndex = stepIdx;
            const container = document.getElementById('main-content');
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderDiscover(activeTid);
              window.BioBridgeViews.attachEvents('discover', activeTid);
            }
          });
        });

        // Option click handlers (§7, §8)
        const optionBtns = document.querySelectorAll('.diagnostic-option-btn, .gene-option-btn');
        optionBtns.forEach(btn => {
          btn.addEventListener('click', function(e) {
            const qId = e.currentTarget.getAttribute('data-q-id');
            const optIdx = parseInt(e.currentTarget.getAttribute('data-opt-idx'), 10);

            // Record in state
            if (window.BioBridgeState) {
              const isReviewParam = routerHash.indexOf('review=1') !== -1;
              const resolvedTid = activeTid;
              const state = (resolvedTid !== 'dna-replication' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function')
                ? window.BioBridgeTopicStateAdapter.load(resolvedTid)
                : ((window.BioBridgeState.getTopicState) ? window.BioBridgeState.getTopicState(resolvedTid) : window.BioBridgeState.getState());
              const isAlreadyCompleted = !!(state && state.completedStages && state.completedStages.indexOf('discover') !== -1);
              const isReviewMode = isReviewParam || isAlreadyCompleted;

              if (resolvedTid !== 'dna-replication' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
                const tState = window.BioBridgeTopicStateAdapter.load(resolvedTid) || { progress: 0, completedStages: [] };
                if (!tState.discoverAnswers) tState.discoverAnswers = {};
                tState.discoverAnswers[qId] = optIdx;

                if (!isReviewMode) {
                  const allCorrect = questions.every(q => isAnswerCorrect(q, tState.discoverAnswers[q.id]));
                  if (allCorrect) {
                    if (!tState.completedStages) tState.completedStages = [];
                    if (tState.completedStages.indexOf('discover') === -1) {
                      tState.completedStages.push('discover');
                    }
                    tState.discoverCompleted = true;
                    tState.progress = Math.max(tState.progress || 0, 9);
                  }
                }
                window.BioBridgeTopicStateAdapter.save(resolvedTid, tState);
              } else {
                if (!isReviewMode) {
                  window.BioBridgeState.recordDiscoverAnswer(qId, optIdx);
                  const allCorrect = questions.every(q => isAnswerCorrect(q, state.discoverAnswers && state.discoverAnswers[q.id]));
                  if (allCorrect) {
                    window.BioBridgeState.completeDiscover();
                  }
                } else {
                  if (!state.discoverAnswers) state.discoverAnswers = {};
                  state.discoverAnswers[qId] = optIdx;
                }
              }

              // Re-render Discover view to reflect feedback and completion
              const container = document.getElementById('main-content');
              if (container && window.BioBridgeViews) {
                container.innerHTML = window.BioBridgeViews.renderDiscover(resolvedTid);
                window.BioBridgeViews.attachEvents('discover', resolvedTid);
              }
            }
          });

          btn.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              btn.click();
            }
          });
        });

        // Step 27E46: Continue CTA handlers in Discover
        const continueBtnMain = document.getElementById('btn-discover-continue-main');
        if (continueBtnMain) {
          continueBtnMain.addEventListener('click', function() {
            if (activeTid !== 'dna-replication' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
              const tState = window.BioBridgeTopicStateAdapter.load(activeTid) || { progress: 0, completedStages: [] };
              if (!tState.completedStages) tState.completedStages = [];
              if (tState.completedStages.indexOf('discover') === -1) {
                tState.completedStages.push('discover');
              }
              tState.discoverCompleted = true;
              tState.progress = Math.max(tState.progress || 0, 9);
              window.BioBridgeTopicStateAdapter.save(activeTid, tState);
            } else if (window.BioBridgeState && typeof window.BioBridgeState.completeDiscover === 'function') {
              window.BioBridgeState.completeDiscover();
            }
          });
        }
        const continueBtnSide = document.getElementById('btn-continue-biolexicon');
        if (continueBtnSide) {
          continueBtnSide.addEventListener('click', function() {
            if (activeTid !== 'dna-replication' && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function') {
              const tState = window.BioBridgeTopicStateAdapter.load(activeTid) || { progress: 0, completedStages: [] };
              if (!tState.completedStages) tState.completedStages = [];
              if (tState.completedStages.indexOf('discover') === -1) {
                tState.completedStages.push('discover');
              }
              tState.discoverCompleted = true;
              tState.progress = Math.max(tState.progress || 0, 9);
              window.BioBridgeTopicStateAdapter.save(activeTid, tState);
            } else if (window.BioBridgeState && typeof window.BioBridgeState.completeDiscover === 'function') {
              window.BioBridgeState.completeDiscover();
            }
          });
        }

        // Next Question button (single handler, strict sequential advance)
        const nextQBtn = document.getElementById('btn-next-question') || document.getElementById('btn-next-diagnostic-q');
        if (nextQBtn) {
          nextQBtn.onclick = function(e) {
            if (e) { e.preventDefault(); e.stopPropagation(); }
            if (currentDiscoverQIndex < (questions.length || 1) - 1) {
              currentDiscoverQIndex++;
            } else {
              currentDiscoverQIndex = 0;
            }
            const container = document.getElementById('main-content');
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderDiscover(activeTid);
              window.BioBridgeViews.attachEvents('discover', activeTid);
            }
          };
        }
      } else if (viewId === 'biolexicon') {
        const currentTid = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
        BioBridgeViews.attachBioLexiconEvents(document.getElementById('main-content'), currentTid);
      } else if (viewId === 'unzip-copy') {
        // Step tabs click
        const stepTabs = document.querySelectorAll('.unzip-step-tab');
        stepTabs.forEach(tab => {
          tab.addEventListener('click', function() {
            const stepNum = parseInt(this.getAttribute('data-step'), 10);
            if (window.BioBridgeState) {
              window.BioBridgeState.setUnzipCopyStep(stepNum);
            }
            const container = document.getElementById('main-content');
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderUnzipCopy();
              window.BioBridgeViews.attachEvents('unzip-copy');
            }
          });
        });

        // Quick Check options click
        const optButtons = document.querySelectorAll('.quick-check-opt');
        optButtons.forEach(btn => {
          btn.addEventListener('click', function() {
            const optIdx = parseInt(this.getAttribute('data-opt'), 10);
            if (window.BioBridgeState) {
              window.BioBridgeState.recordUnzipCopyAnswer(optIdx);
            }
            const container = document.getElementById('main-content');
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderUnzipCopy();
              window.BioBridgeViews.attachEvents('unzip-copy');
            }
          });
        });

        // Core terms pills toggle
        const termPills = document.querySelectorAll('.unzip-term-pill');
        const tooltip = document.getElementById('unzip-term-tooltip');
        const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : 'scaffold';
        const isBridgeMode = currentMode === 'bridge';
        const termDefs = {
          helicase: isBridgeMode
            ? "<strong>Helicase:</strong> Enzyme that unwinds the double helix and separates the two template strands by breaking hydrogen bonds.<div class='unzip-term-tooltip-vi' style='margin-top:4px; font-size:11px; color:#15803D; font-style:italic;'>Enzyme tháo xoắn chuỗi xoắn kép và tách hai mạch mẹ bằng cách bẻ gãy liên kết hydro.</div>"
            : "<strong>Helicase:</strong> Enzyme that unwinds the double helix and separates the two template strands by breaking hydrogen bonds.",
          templateStrand: isBridgeMode
            ? "<strong>Template Strand:</strong> Each original DNA strand serves as a template to guide the assembly of complementary nucleotides.<div class='unzip-term-tooltip-vi' style='margin-top:4px; font-size:11px; color:#15803D; font-style:italic;'>Mỗi mạch DNA mẹ ban đầu đóng vai trò làm khuôn để hướng dẫn lắp ráp các nucleotide bổ sung.</div>"
            : "<strong>Template Strand:</strong> Each original DNA strand serves as a template to guide the assembly of complementary nucleotides.",
          basePairing: isBridgeMode
            ? "<strong>Complementary Base Pairing:</strong> Specific pairing rules where Adenine pairs with Thymine (A–T) and Guanine pairs with Cytosine (G–C).<div class='unzip-term-tooltip-vi' style='margin-top:4px; font-size:11px; color:#15803D; font-style:italic;'>Quy tắc bắt cặp đặc hiệu: Adenine bắt cặp với Thymine (A–T) và Guanine bắt cặp với Cytosine (G–C).</div>"
            : "<strong>Complementary Base Pairing:</strong> Specific pairing rules where Adenine pairs with Thymine (A–T) and Guanine pairs with Cytosine (G–C).",
          dnaPolymerase: isBridgeMode
            ? "<strong>DNA Polymerase:</strong> Enzyme that adds complementary nucleotides to build new DNA exclusively in the 5′ → 3′ direction.<div class='unzip-term-tooltip-vi' style='margin-top:4px; font-size:11px; color:#15803D; font-style:italic;'>Enzyme gắn các nucleotide bổ sung để xây dựng mạch DNA mới tuyệt đối theo chiều 5′ → 3′.</div>"
            : "<strong>DNA Polymerase:</strong> Enzyme that adds complementary nucleotides to build new DNA exclusively in the 5′ → 3′ direction."
        };
        termPills.forEach(pill => {
          pill.addEventListener('click', function() {
            const termKey = this.getAttribute('data-term');
            const isActive = this.classList.contains('active');
            termPills.forEach(p => p.classList.remove('active'));
            if (!isActive && tooltip && termDefs[termKey]) {
              this.classList.add('active');
              tooltip.innerHTML = termDefs[termKey];
              tooltip.style.display = 'block';
            } else if (tooltip) {
              tooltip.style.display = 'none';
            }
          });
        });
      }

      // SCREEN 07: TWO STRANDS — TWO STRATEGIES
      if (viewId === 'two-strands') {
        const optButtons = document.querySelectorAll('.two-strands-opt');
        optButtons.forEach(btn => {
          btn.addEventListener('click', function() {
            const optIdx = parseInt(this.getAttribute('data-opt'), 10);
            if (window.BioBridgeState) {
              window.BioBridgeState.recordTwoStrandsAnswer(optIdx);
            }
            const container = document.getElementById('main-content');
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderTwoStrands();
              window.BioBridgeViews.attachEvents('two-strands');
            }
          });
        });
      }

      // SCREEN 08: VISUAL LAB (Stage 5)
      if (viewId === 'visual-lab') {
        const container = document.getElementById('main-content');
        if (window.BioBridgeVisualLabEngine && window.BioBridgeDNAVisualLabConfig && window.BioBridgeDNAVisualLabScene && container) {
          window.BioBridgeVisualLabEngine.mount(container, 'dna-replication', window.BioBridgeDNAVisualLabConfig, window.BioBridgeDNAVisualLabScene);
          return;
        }

        // Placement validation function driven by declarative config (docs/25D)
        function validatePlacement(componentId, zoneId, customRules) {
          const rules = customRules || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.visualLab && window.BIOBRIDGE_DATA.visualLab.validation);
          if (rules && rules[zoneId]) {
            const z = rules[zoneId];
            if (z.accepted === componentId || (z.acceptedComponents && z.acceptedComponents.indexOf(componentId) !== -1)) {
              return { valid: true, msg: z.successMsg || 'Correct placement ✓' };
            }
            const errorMsg = (z.errors && (z.errors[componentId] || z.errors.default)) || 'Not quite. Check the role of this component.';
            return { valid: false, msg: errorMsg };
          }

          // Fallback check
          return { valid: false, msg: 'Not quite. Check the role of this component.' };
        }

        function handlePlacement(componentId, zoneId) {
          const result = validatePlacement(componentId, zoneId);
          if (result.valid) {
            if (window.BioBridgeState) {
              window.BioBridgeState.placeVisualLabComponent(componentId);
            }
            // Advance active step if current step's component was placed
            const curStep = window.BioBridgeViews.activeLabStep || 1;
            if (curStep === 1 && componentId === 'helicase') {
              window.BioBridgeViews.activeLabStep = 2;
            } else if (curStep === 3 && componentId === 'leadingStrand') {
              window.BioBridgeViews.activeLabStep = 4;
            } else if (curStep === 4 && (componentId === 'okazakiFragment' || componentId === 'laggingStrand')) {
              const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
              const placed = state.visualLabPlaced || {};
              if (placed.laggingStrand && placed.okazakiFragment) {
                window.BioBridgeViews.activeLabStep = 5;
              }
            }
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderVisualLab(result.msg, 'success', null);
              window.BioBridgeViews.attachEvents('visual-lab');
            }
          } else {
            // Keep component selected so learner can immediately click the correct target zone without re-selecting
            const banner = document.getElementById('lab-feedback-banner');
            if (banner) {
              banner.className = 'lab-feedback-banner error';
              banner.textContent = result.msg;
            }
          }
        }

        // 1. AUTO-SCROLL DURING DRAG (Section 11 of docs/17A_VISUAL_LAB_DRAG_FIX.md)
        let autoScrollRaf = null;
        let lastDragY = null;

        function checkDragAutoScroll() {
          if (lastDragY === null) {
            if (autoScrollRaf) {
              cancelAnimationFrame(autoScrollRaf);
              autoScrollRaf = null;
            }
            return;
          }
          const edgeThreshold = 80;
          const maxScrollSpeed = 10;
          const vh = window.innerHeight;

          if (lastDragY < edgeThreshold) {
            const ratio = (edgeThreshold - lastDragY) / edgeThreshold;
            const scrollDelta = Math.max(2, Math.round(maxScrollSpeed * ratio));
            window.scrollBy({ top: -scrollDelta, behavior: 'auto' });
          } else if (vh - lastDragY < edgeThreshold) {
            const ratio = (edgeThreshold - (vh - lastDragY)) / edgeThreshold;
            const scrollDelta = Math.max(2, Math.round(maxScrollSpeed * ratio));
            window.scrollBy({ top: scrollDelta, behavior: 'auto' });
          }

          autoScrollRaf = requestAnimationFrame(checkDragAutoScroll);
        }

        function onGlobalDragOver(e) {
          if (!e.clientY) return;
          lastDragY = e.clientY;
          if (!autoScrollRaf) {
            autoScrollRaf = requestAnimationFrame(checkDragAutoScroll);
          }
        }

        function onGlobalDragEnd() {
          lastDragY = null;
          if (autoScrollRaf) {
            cancelAnimationFrame(autoScrollRaf);
            autoScrollRaf = null;
          }
        }

        window.addEventListener('dragover', onGlobalDragOver);
        window.addEventListener('dragend', onGlobalDragEnd);
        window.addEventListener('drop', onGlobalDragEnd);

        // 2. DRAG AND DROP HANDLERS
        const draggableCards = document.querySelectorAll('.toolbox-card.can-drag');
        draggableCards.forEach(card => {
          card.addEventListener('dragstart', function(e) {
            const compId = this.getAttribute('data-component');
            e.dataTransfer.setData('text/plain', compId);
            this.classList.add('dragging');
          });
          card.addEventListener('dragend', function() {
            this.classList.remove('dragging');
            onGlobalDragEnd();
          });
        });

        const dropZones = document.querySelectorAll('.workspace-drop-zone');
        dropZones.forEach(zone => {
          zone.addEventListener('dragover', function(e) {
            e.preventDefault();
            this.classList.add('drag-hover');
          });
          zone.addEventListener('dragleave', function() {
            this.classList.remove('drag-hover');
          });
          zone.addEventListener('drop', function(e) {
            e.preventDefault();
            this.classList.remove('drag-hover');
            onGlobalDragEnd();
            const compId = e.dataTransfer.getData('text/plain');
            const zoneId = this.getAttribute('data-zone');
            if (compId && zoneId) {
              handlePlacement(compId, zoneId);
            }
          });

          // Click-to-place zone handler
          zone.addEventListener('click', function() {
            const activeCard = document.querySelector('.toolbox-card.selected');
            const zoneId = this.getAttribute('data-zone');
            if (activeCard && zoneId) {
              const compId = activeCard.getAttribute('data-component');
              handlePlacement(compId, zoneId);
            } else {
              const banner = document.getElementById('lab-feedback-banner');
              if (banner) {
                banner.className = 'lab-feedback-banner hint';
                banner.textContent = 'Please select a component from the Toolbox on the left first, then click here to place it.';
              }
            }
          });

          // Keyboard support for drop zone
          zone.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.click();
            }
          });
        });

        // 3. CLICK-TO-PLACE SELECTION (Sections 7 & 8)
        draggableCards.forEach(card => {
          card.addEventListener('click', function() {
            const compId = this.getAttribute('data-component');
            const isAlreadySelected = this.classList.contains('selected');

            draggableCards.forEach(c => {
              c.classList.remove('selected');
              const st = c.querySelector('.toolbox-card-status');
              if (st && !c.classList.contains('is-placed')) {
                st.innerHTML = '<span class="ready-badge">Ready</span>';
              }
            });
            dropZones.forEach(z => z.classList.remove('target-hint'));

            if (!isAlreadySelected) {
              this.classList.add('selected');
              const st = this.querySelector('.toolbox-card-status');
              if (st) {
                st.innerHTML = '<span class="selected-badge">SELECTED ★</span>';
              }
              // Highlight matching target zone gently (Section 9)
              const compData = (window.BIOBRIDGE_DATA.visualLab.components || []).find(c => c.id === compId);
              if (compData && compData.targetZone) {
                const targetEl = document.querySelector(`[data-zone="${compData.targetZone}"]`);
                if (targetEl) targetEl.classList.add('target-hint');
              }
              const banner = document.getElementById('lab-feedback-banner');
              if (banner) {
                banner.className = 'lab-feedback-banner hint';
                banner.textContent = `Selected: ${compData ? compData.name : compId}. Now click its highlighted target zone in the workspace diagram.`;
              }
            } else {
              const banner = document.getElementById('lab-feedback-banner');
              if (banner) {
                banner.className = 'lab-feedback-banner neutral';
                banner.textContent = 'Selection cleared. Click or drag a component into the workspace.';
              }
            }
          });

          card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              this.click();
            }
          });
        });

        // 4. ESCAPE KEY HANDLING (Close Modals, Exit Fullscreen, Deselect)
        function handleEscapeKey(e) {
          if (e.key === 'Escape') {
            const progressOverlay = document.getElementById('focus-progress-overlay');
            if (progressOverlay && !progressOverlay.classList.contains('is-hidden')) {
              progressOverlay.classList.add('is-hidden');
              return;
            }
            const labContainer = document.querySelector('.focus-lab-container');
            if (labContainer && labContainer.classList.contains('focus-fullscreen')) {
              labContainer.classList.remove('focus-fullscreen');
              const fsBtn = document.getElementById('btn-focus-fullscreen');
              if (fsBtn) fsBtn.innerHTML = '⛶ Fullscreen';
              return;
            }
            const activeCard = document.querySelector('.toolbox-card.selected');
            if (activeCard) {
              activeCard.classList.remove('selected');
              const st = activeCard.querySelector('.toolbox-card-status');
              if (st && !activeCard.classList.contains('is-placed')) {
                st.innerHTML = '<span class="ready-badge">Ready</span>';
              }
              dropZones.forEach(z => z.classList.remove('target-hint'));
              const banner = document.getElementById('lab-feedback-banner');
              if (banner) {
                banner.className = 'lab-feedback-banner neutral';
                banner.textContent = 'Selection cleared. Click or drag a component into the workspace.';
              }
            }
          }
        }
        document.addEventListener('keydown', handleEscapeKey);

        // 3. IDENTIFY TEMPLATES BUTTON & CLICK ON TEMPLATE STRANDS
        const btnIdentify = document.getElementById('btn-identify-templates');
        if (btnIdentify) {
          btnIdentify.addEventListener('click', function() {
            if (window.BioBridgeState) {
              window.BioBridgeState.identifyVisualLabTemplates();
            }
            if (window.BioBridgeViews && window.BioBridgeViews.activeLabStep === 2) {
              window.BioBridgeViews.activeLabStep = 3;
            }
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderVisualLab('Template strands identified ✓ Upper: 3′ → 5′ into fork (leading template); Lower: 5′ → 3′ into fork (lagging template).', 'success', null);
              window.BioBridgeViews.attachEvents('visual-lab');
            }
          });
        }

        // 4. ACTION BUTTONS: RESET, HINT, CHECK
        const btnReset = document.getElementById('btn-reset-lab');
        if (btnReset) {
          btnReset.addEventListener('click', function() {
            if (window.BioBridgeState) {
              window.BioBridgeState.resetVisualLab();
            }
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderVisualLab('Workspace reset. Place each component in its scientifically correct role.', 'neutral', null);
              window.BioBridgeViews.attachEvents('visual-lab');
            }
          });
        }

        const btnHint = document.getElementById('btn-hint-lab');
        if (btnHint) {
          btnHint.addEventListener('click', function() {
            const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
            const placed = state.visualLabPlaced || {};
            const templatesDone = state.visualLabTemplatesIdentified || (placed.leadingStrand && placed.laggingStrand);

            let hintText = '';
            if (!placed.helicase) {
              hintText = 'Helicase works where the parental double helix is opening at the replication fork.';
            } else if (!templatesDone) {
              hintText = 'Notice the antiparallel directions: Upper template is 3′ → 5′, Lower template is 5′ → 3′.';
            } else if (!placed.leadingStrand) {
              hintText = 'Look for the strand synthesized continuously toward the fork (5′ → 3′).';
            } else if (!placed.laggingStrand || !placed.okazakiFragment || !placed.rnaPrimer) {
              hintText = 'Look for short 5′ → 3′ fragments synthesized away from the fork, each started with an RNA primer.';
            } else if (!placed.dnaLigase) {
              hintText = 'Ligase acts behind the fork between completed Okazaki fragments to seal nicks.';
            } else if (!placed.dnaPolymerase) {
              hintText = 'DNA polymerase binds to growing 3′ ends to synthesize new DNA strictly in the 5′ → 3′ direction.';
            } else {
              hintText = 'All components placed! Click CHECK to verify your model.';
            }

            const banner = document.getElementById('lab-feedback-banner');
            if (banner) {
              banner.className = 'lab-feedback-banner hint';
              banner.textContent = hintText;
            }
          });
        }

        const btnCheck = document.getElementById('btn-check-lab');
        if (btnCheck) {
          btnCheck.addEventListener('click', function() {
            const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
            const placed = state.visualLabPlaced || {};

            const allPlaced = placed.helicase &&
                              placed.leadingStrand &&
                              placed.laggingStrand &&
                              placed.rnaPrimer &&
                              placed.dnaPolymerase &&
                              placed.okazakiFragment &&
                              placed.dnaLigase;

            if (allPlaced) {
              // Complete Visual Lab
              if (window.BioBridgeState) {
                window.BioBridgeState.identifyVisualLabTemplates();
                window.BioBridgeState.completeVisualLab();
              }
              if (container && window.BioBridgeViews) {
                container.innerHTML = window.BioBridgeViews.renderVisualLab('MODEL CHECKED ✓ All 7 components placed with complete scientific accuracy!', 'success', null);
                window.BioBridgeViews.attachEvents('visual-lab');
              }
            } else {
              // Incomplete check
              const missing = [];
              if (!placed.helicase) missing.push('Helicase at replication fork');
              if (!placed.leadingStrand) missing.push('Leading strand (continuous 5′ → 3′)');
              if (!placed.laggingStrand) missing.push('Lagging strand (discontinuous)');
              if (!placed.okazakiFragment) missing.push('Okazaki fragments on lagging strand');
              if (!placed.rnaPrimer) missing.push('RNA primers at fragment starts');
              if (!placed.dnaPolymerase) missing.push('DNA polymerase at growing 3′ ends');
              if (!placed.dnaLigase) missing.push('DNA ligase to seal nicks');

              const banner = document.getElementById('lab-feedback-banner');
              if (banner) {
                banner.className = 'lab-feedback-banner error';
                banner.innerHTML = `<strong>Model not complete yet.</strong><br>Missing or incomplete: ${missing.join(', ')}.`;
              }
            }
          });
        }

        // 5. STEPPER ITEM NAVIGATION (Dots and Stepper items)
        const stepItems = document.querySelectorAll('.lab-step-item, .focus-dot');
        stepItems.forEach(item => {
          item.addEventListener('click', function() {
            const stepId = parseInt(this.getAttribute('data-step-id'), 10);
            if (stepId && stepId >= 1 && stepId <= 5) {
              window.BioBridgeViews.activeLabStep = stepId;
              if (container && window.BioBridgeViews) {
                container.innerHTML = window.BioBridgeViews.renderVisualLab(null, 'neutral', null);
                window.BioBridgeViews.attachEvents('visual-lab');
              }
            }
          });
        });

        // 6. STEPPER PREV / NEXT / RESET STEP BUTTONS
        const btnPrevStep = document.getElementById('btn-lab-prev-step');
        if (btnPrevStep) {
          btnPrevStep.addEventListener('click', function() {
            const curStep = window.BioBridgeViews.activeLabStep || 1;
            if (curStep > 1) {
              window.BioBridgeViews.activeLabStep = curStep - 1;
              if (container && window.BioBridgeViews) {
                container.innerHTML = window.BioBridgeViews.renderVisualLab(null, 'neutral', null);
                window.BioBridgeViews.attachEvents('visual-lab');
              }
            }
          });
        }

        const btnNextStep = document.getElementById('btn-lab-next-step');
        if (btnNextStep) {
          btnNextStep.addEventListener('click', function() {
            const curStep = window.BioBridgeViews.activeLabStep || 1;
            if (curStep < 5) {
              window.BioBridgeViews.activeLabStep = curStep + 1;
              if (container && window.BioBridgeViews) {
                container.innerHTML = window.BioBridgeViews.renderVisualLab(null, 'neutral', null);
                window.BioBridgeViews.attachEvents('visual-lab');
              }
            }
          });
        }

        const btnResetStep = document.getElementById('btn-lab-reset-step');
        if (btnResetStep) {
          btnResetStep.addEventListener('click', function() {
            const curStep = window.BioBridgeViews.activeLabStep || 1;
            const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
            const placed = state.visualLabPlaced || {};
            if (curStep === 1) {
              placed.helicase = false;
            } else if (curStep === 2) {
              state.visualLabTemplatesIdentified = false;
            } else if (curStep === 3) {
              placed.leadingStrand = false;
              placed.dnaPolymerase = false;
            } else if (curStep === 4) {
              placed.laggingStrand = false;
              placed.okazakiFragment = false;
              placed.rnaPrimer = false;
            } else if (curStep === 5) {
              placed.dnaLigase = false;
            }
            if (window.BioBridgeState && window.BioBridgeState.saveState) {
              window.BioBridgeState.saveState(state);
            }
            if (container && window.BioBridgeViews) {
              container.innerHTML = window.BioBridgeViews.renderVisualLab(`Step ${curStep} reset.`, 'neutral', null);
              window.BioBridgeViews.attachEvents('visual-lab');
            }
          });
        }

        // 7. STEP HINT TOGGLE (Focus Mode & Classic)
        function toggleStepHint() {
          window.BioBridgeViews.showStepHint = !window.BioBridgeViews.showStepHint;
          const isShown = !!window.BioBridgeViews.showStepHint;
          const hintBanner = document.getElementById('focus-hint-banner');
          if (hintBanner) hintBanner.classList.toggle('is-hidden', !isShown);
          const hintBox = document.getElementById('step-hint-box');
          if (hintBox) hintBox.classList.toggle('is-hidden', !isShown);

          const hintBtn = document.getElementById('btn-focus-hint') || document.getElementById('btn-step-hint');
          if (hintBtn) {
            hintBtn.innerHTML = isShown ? '💡 Hide Hint' : '💡 Need Hint';
          }
        }

        const btnFocusHint = document.getElementById('btn-focus-hint');
        if (btnFocusHint) {
          btnFocusHint.addEventListener('click', toggleStepHint);
        }
        const btnStepHint = document.getElementById('btn-step-hint');
        if (btnStepHint) {
          btnStepHint.addEventListener('click', toggleStepHint);
        }
        const btnCloseHint = document.getElementById('btn-close-hint');
        if (btnCloseHint) {
          btnCloseHint.addEventListener('click', function() {
            window.BioBridgeViews.showStepHint = false;
            const hintBanner = document.getElementById('focus-hint-banner');
            if (hintBanner) hintBanner.classList.add('is-hidden');
            const hintBtn = document.getElementById('btn-focus-hint') || document.getElementById('btn-step-hint');
            if (hintBtn) hintBtn.innerHTML = '💡 Need Hint';
          });
        }

        // 8. ON-DEMAND PROGRESS & SCIENCE RULES MODAL
        const btnProgress = document.getElementById('btn-focus-progress');
        const progressOverlay = document.getElementById('focus-progress-overlay');
        const btnCloseProgress = document.getElementById('btn-close-progress-modal');
        if (btnProgress && progressOverlay) {
          btnProgress.addEventListener('click', function() {
            progressOverlay.classList.remove('is-hidden');
          });
        }
        if (btnCloseProgress && progressOverlay) {
          btnCloseProgress.addEventListener('click', function() {
            progressOverlay.classList.add('is-hidden');
          });
        }
        if (progressOverlay) {
          progressOverlay.addEventListener('click', function(e) {
            if (e.target === progressOverlay) {
              progressOverlay.classList.add('is-hidden');
            }
          });
        }

        // 9. FULLSCREEN FOCUS TOGGLE
        const btnFullscreen = document.getElementById('btn-focus-fullscreen');
        if (btnFullscreen) {
          btnFullscreen.addEventListener('click', function() {
            const labContainer = document.querySelector('.focus-lab-container');
            if (labContainer) {
              const isFs = labContainer.classList.toggle('focus-fullscreen');
              btnFullscreen.innerHTML = isFs ? '✕ Exit Fullscreen' : '⛶ Fullscreen';
            }
          });
        }

        // 10. COLLAPSIBLE DIAGRAM LEGEND TOGGLE
        function toggleLegend() {
          const isColl = (window.BioBridgeViews.legendCollapsed !== false);
          window.BioBridgeViews.legendCollapsed = !isColl;
          const legendContent = document.getElementById('lab-legend-content');
          if (legendContent) {
            legendContent.classList.toggle('is-hidden', window.BioBridgeViews.legendCollapsed);
            legendContent.classList.toggle('is-collapsed', window.BioBridgeViews.legendCollapsed);
          }
          const legBtn = document.getElementById('btn-focus-legend-toggle') || document.getElementById('btn-toggle-legend');
          if (legBtn) {
            legBtn.innerHTML = window.BioBridgeViews.legendCollapsed ? 'Legend ⓘ' : 'Hide Legend ✕';
          }
        }
        const btnFocusLegend = document.getElementById('btn-focus-legend-toggle');
        if (btnFocusLegend) {
          btnFocusLegend.addEventListener('click', toggleLegend);
        }
        const btnToggleLegend = document.getElementById('btn-toggle-legend');
        if (btnToggleLegend) {
          btnToggleLegend.addEventListener('click', toggleLegend);
        }

        // 11. ZOOM CONTROLS
        const btnZoomIn = document.getElementById('btn-zoom-in');
        const btnZoomOut = document.getElementById('btn-zoom-out');
        const btnZoomReset = document.getElementById('btn-zoom-reset');

        function updateZoomDisplay() {
          const z = window.BioBridgeViews.labZoomLevel || 100;
          const svgWrapper = document.querySelector('.workspace-svg-wrapper');
          if (svgWrapper) {
            svgWrapper.classList.remove('zoom-115', 'zoom-130');
            if (z === 115) svgWrapper.classList.add('zoom-115');
            else if (z === 130) svgWrapper.classList.add('zoom-130');
          }
          if (btnZoomReset) {
            btnZoomReset.textContent = `${z}%`;
          }
        }

        if (btnZoomIn) {
          btnZoomIn.addEventListener('click', function() {
            let z = window.BioBridgeViews.labZoomLevel || 100;
            if (z === 100) z = 115;
            else if (z === 115) z = 130;
            window.BioBridgeViews.labZoomLevel = z;
            updateZoomDisplay();
          });
        }
        if (btnZoomOut) {
          btnZoomOut.addEventListener('click', function() {
            let z = window.BioBridgeViews.labZoomLevel || 100;
            if (z === 130) z = 115;
            else if (z === 115) z = 100;
            window.BioBridgeViews.labZoomLevel = z;
            updateZoomDisplay();
          });
        }
        if (btnZoomReset) {
          btnZoomReset.addEventListener('click', function() {
            window.BioBridgeViews.labZoomLevel = 100;
            updateZoomDisplay();
          });
        }
      } else if (viewId === 'practice') {
        if (typeof attachPracticeEvents === 'function') {
          attachPracticeEvents(topicIdParam);
        }
      } else if (viewId === 'practice-result') {
        if (typeof attachPracticeResultEvents === 'function') {
          attachPracticeResultEvents();
        }
      } else if (viewId === 'explain') {
        if (typeof attachExplainEvents === 'function') {
          attachExplainEvents();
        }
      } else if (viewId === 'check-reflect') {
        if (typeof attachCheckReflectEvents === 'function') {
          attachCheckReflectEvents(topicIdParam);
        }
      } else if (viewId === 'my-progress') {
        if (typeof attachMyProgressEvents === 'function') {
          attachMyProgressEvents();
        }
      }
    },

    // Helper renderer for BioLexicon Center Column (Selected Term Detail Card)
    renderBiolexiconCenterCol: function(topicId, currentTerm, state) {
      const data = window.BIOBRIDGE_DATA;
      const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      const isDna = (tid === 'dna-replication');
      const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
        ? window.BioBridgeTopicRegistry.get(tid)
        : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
      const topicBio = (currentTopic && currentTopic.biolexicon) || (isDna ? (data && data.biolexicon) : null) || {};
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'scaffold');
      const isBridgeMode = currentMode === 'bridge';
      const isScaffoldMode = currentMode === 'scaffold';
      const ipaMap = topicBio.ipa || {};
      const currentTermIpa = (currentTerm && (currentTerm.ipa || currentTerm.phonetics)) || ipaMap[currentTerm.id] || '';
      const termVisualTopicId = (currentTopic && currentTopic.metadata && currentTopic.metadata.id) || tid || (isGene ? 'gene-expression' : 'dna-replication');

      return `
        <div class="term-detail-card card">
          <div class="term-header-group">
            <h1 class="term-title-main">${currentTerm.term || ''}</h1>
            ${(currentTerm.vi || currentTerm.termVi) ? (
              isBridgeMode ? `<div class="term-title-vi bridge">${currentTerm.vi || currentTerm.termVi}</div>` :
              (isScaffoldMode ? `<div class="term-title-vi scaffold">${currentTerm.vi || currentTerm.termVi}</div>` : '')
            ) : ''}
          </div>

          <div class="term-definition-box">
            <div class="term-definition-label">Definition</div>
            <div class="term-definition-text">${currentTerm.definition || ''}</div>
            ${isBridgeMode && (currentTerm.definitionVi || (topicBio.viSupport && topicBio.viSupport[currentTerm.id])) ? `
              <div class="term-definition-vi">
                <strong>Hỗ trợ tiếng Việt:</strong> ${currentTerm.definitionVi || topicBio.viSupport[currentTerm.id]}
              </div>
            ` : ''}
          </div>

          <!-- Pronunciation Trainer -->
          <div class="pronunciation-trainer-box">
            <div class="trainer-header-row">
              <span class="trainer-title">PRONUNCIATION TRAINER${isBridgeMode ? ' <span style="font-weight: 500; font-size: 11px; text-transform: none; color: var(--color-text-secondary);">(Luyện phát âm chuẩn khoa học)</span>' : ''}</span>
              <span class="trainer-badge">AMERICAN ENGLISH</span>
            </div>

            <div class="trainer-ipa-row">
              <span class="trainer-ipa-label">IPA</span>
              <span class="trainer-ipa-text">${currentTermIpa}</span>
            </div>

            <div class="trainer-buttons-row">
              <button type="button" class="pronounce-btn" id="btn-listen" title="Listen at normal speed (0.85x)">
                🔊 LISTEN
              </button>
              <button type="button" class="pronounce-btn" id="btn-slow" title="Listen at slow speed (0.62x)">
                ⏩ SLOW
              </button>
              <button type="button" class="pronounce-btn" id="btn-repeat" title="Repeat pronunciation (0.85x)">
                🔄 REPEAT
              </button>
              <button type="button" class="pronounce-btn ${isRecording ? 'recording' : ''}" id="btn-my-voice" title="Record your own voice">
                ${isRecording ? '⏹️ STOP RECORDING' : (userAudioUrl ? '▶️ PLAY MY VOICE' : '🎙️ MY VOICE')}
              </button>
              ${userAudioUrl && !isRecording ? `
                <button type="button" class="pronounce-btn" id="btn-record-again" title="Record again">
                  🔄 Retake
                </button>
              ` : ''}
            </div>

            ${recordingNotice ? `<div class="trainer-recording-info">${recordingNotice}</div>` : ''}
          </div>

          ${currentTerm.simpleExplanation ? `
          <div class="term-explanation-box">
            <div class="term-explanation-en"><strong>Simple Explanation:</strong> ${currentTerm.simpleExplanation}</div>
            ${isBridgeMode && !currentTerm.definitionVi && ((topicBio && topicBio.viSupport) || (isDna && data && data.biolexicon && data.biolexicon.viSupport) || {})[currentTerm.id] ? `
              <div class="term-explanation-vi" style="margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--color-soft-green); font-size: 13px;">
                <strong>Tóm tắt cốt lõi:</strong> ${((topicBio && topicBio.viSupport) || (isDna && data && data.biolexicon && data.biolexicon.viSupport) || {})[currentTerm.id]}
              </div>
            ` : ''}
          </div>
          ` : (currentTerm.exampleEn ? `
          <div class="term-explanation-box">
            <div class="term-explanation-en"><strong>Biological Context:</strong> ${currentTerm.exampleEn}</div>
            ${isBridgeMode && currentTerm.exampleVi ? `
              <div class="term-explanation-vi" style="margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--color-soft-green); font-size: 13px;">
                <strong>Ngữ cảnh sinh học:</strong> ${currentTerm.exampleVi}
              </div>
            ` : ''}
          </div>
          ` : '')}

          <!-- Visual Schematic Diagram -->
          <div class="term-schematic-wrap">
            ${renderTermVisual(currentTerm.id, termVisualTopicId)}
          </div>
        </div>
      `;
    },

    // Helper renderer for BioLexicon Right Column (Language Frame & Completion Card)
    renderBiolexiconRightCol: function(topicId, currentTerm, state) {
      const data = window.BIOBRIDGE_DATA;
      const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      const isDna = (tid === 'dna-replication');
      const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
        ? window.BioBridgeTopicRegistry.get(tid)
        : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
      const topicBio = (currentTopic && currentTopic.biolexicon) || (isDna ? (data && data.biolexicon) : null) || {};
      const allTerms = topicBio.terms || [];
      const requiredTermCount = allTerms.length || 12;
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'scaffold');
      const isBridgeMode = currentMode === 'bridge';
      const explored = (state && state.exploredTerms) || [];
      const exploredCount = explored.length;
      const isBiolexiconComplete = (state && state.completedStages && state.completedStages.indexOf('biolexicon') !== -1) || exploredCount >= requiredTermCount;

      const framesMap = (topicBio && topicBio.languageFrames) || (isDna && data && data.biolexicon && data.biolexicon.languageFrames) || {};
      const relatedList = (currentTerm.relatedTerms && currentTerm.relatedTerms.length > 0)
        ? currentTerm.relatedTerms
        : (allTerms.slice(0, 3).map(t => t.id));
      const frameInfo = framesMap[currentTerm.id] || {
        frame: "The function of ______ is to ______.",
        example: currentTerm.exampleEn || `The function of ${currentTerm.term || 'this component'} is to ${(currentTerm.definition || '').toLowerCase()}`,
        morphology: currentTerm.term || '',
        related: relatedList
      };

      const stages = (currentTopic && currentTopic.stages) || [];
      const nextStageObj = stages[2] || (stages.length > 2 ? stages[2] : null);
      const nextTitle = (nextStageObj && (nextStageObj.shortTitle || nextStageObj.title || nextStageObj.name)) || 'Unzip & Copy';
      const nextRoute = (nextStageObj && nextStageObj.route) || '#/dna-replication/unzip-copy';

      return `
        <!-- Language Frame Card -->
        <div class="language-frame-card card">
          <div class="language-frame-title">LANGUAGE FRAME${isBridgeMode ? ' / MẪU CÂU KHOA HỌC' : ''}</div>
          <div class="language-frame-template">${frameInfo.frame}</div>
          <div class="language-frame-example">
            <strong>Example:</strong> ${frameInfo.example}
          </div>
          <div class="language-frame-morphology">
            <strong>Language Note:</strong> ${frameInfo.morphology}
          </div>
          <div class="related-chips-title">RELATED TERMS</div>
          <div class="related-chips-wrap">
            ${frameInfo.related.map(relId => {
              const relTerm = allTerms.find(t => t.id === relId || t.term.toLowerCase() === String(relId).toLowerCase() || t.id.toLowerCase() === String(relId).toLowerCase());
              if (!relTerm) return '';
              return `<button type="button" class="related-term-chip" data-related-id="${relTerm.id}">${relTerm.term}</button>`;
            }).join('')}
          </div>
        </div>

        <!-- Completion & Coming Next Card -->
        <div class="biolexicon-completion-card card ${isBiolexiconComplete ? 'completed' : ''}">
          ${isBiolexiconComplete ? `
            <div class="completion-badge-success">
              <span>✓</span> ${requiredTermCount} / ${requiredTermCount} core terms explored
            </div>
            <div class="completion-headline">
              BIOLEXICON COMPLETE ✓
            </div>
            ${isBridgeMode ? `<div style="font-size: 12px; color: var(--color-primary-dark); margin-bottom: 6px;">Đã hoàn thành ${requiredTermCount}/${requiredTermCount} thuật ngữ cốt lõi</div>` : ''}
            <div class="coming-next-preview">
              <strong>COMING NEXT:</strong> ${nextTitle}
            </div>
            <a href="${nextRoute}" class="btn btn-primary" id="btn-continue-unzip" style="width: 100%; text-align: center;">
              CONTINUE TO ${nextTitle.toUpperCase()} →
            </a>
            ${window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('biolexicon', state) : ''}
          ` : `
            <div class="completion-counter-row">
              <span class="completion-counter-num">${exploredCount} / ${requiredTermCount}</span>
              <span class="completion-counter-label">core terms explored</span>
            </div>
            <div class="completion-hint-text">
              ${isBridgeMode ? `Khám phá đủ ${requiredTermCount} thuật ngữ cốt lõi để tiếp tục.` : `Explore all ${requiredTermCount} core terms to continue.`}
            </div>
            <button type="button" class="btn btn-primary" id="btn-continue-unzip" disabled style="width: 100%; opacity: 0.6; cursor: not-allowed;">
              CONTINUE TO ${nextTitle.toUpperCase()} →
            </button>
          `}
        </div>
      `;
    },

    // SCREEN 05: BIOLEXICON (Phase 3)
    renderBiolexicon: function(topicId) {
      const data = window.BIOBRIDGE_DATA;
      const tid = topicId || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId ? window.BioBridgeTopicRegistry.getCurrentTopicId() : 'dna-replication');
      const isDna = (tid === 'dna-replication');
      const currentTopic = (tid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get)
        ? window.BioBridgeTopicRegistry.get(tid)
        : ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null);
      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
      const topicBio = (currentTopic && currentTopic.biolexicon) || (isDna ? (data && data.biolexicon) : null) || {};
      const allTerms = topicBio.terms || [];
      const requiredTermCount = allTerms.length || 12;
      const defaultFirstTermId = (allTerms[0] && allTerms[0].id) || 'dnaPolymerase';
      const topicDomain = (currentTopic && currentTopic.metadata && currentTopic.metadata.domain) || 'Molecular Genetics';
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) || (isDna ? 'DNA Replication' : tid);

      let state = null;
      if (tid && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.loadTopicState === 'function') {
        state = window.BioBridgeTopicStateAdapter.loadTopicState(tid);
      } else if (tid && window.BioBridgeState && typeof window.BioBridgeState.getTopicState === 'function') {
        state = window.BioBridgeState.getTopicState(tid);
      } else {
        state = window.BioBridgeState ? window.BioBridgeState.getState() : null;
      }
      if (!state) {
        state = { progress: 9, timeCompleted: 3, timeRemaining: 32, exploredTerms: [], selectedBiolexiconTerm: defaultFirstTermId };
      }
      state.topicId = tid;

      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : (state.learningMode || 'scaffold');

      // Check query param ?term= if present in hash (for review mode links)
      let termFromQuery = null;
      const rawHash = window.location.hash || '';
      const match = rawHash.match(/[?&]term=([^&]+)/);
      if (match && match[1]) {
        termFromQuery = match[1];
      }

      const selectedId = termFromQuery || state.selectedBiolexiconTerm || defaultFirstTermId;
      const currentTerm = allTerms.find(t => t.id === selectedId) || allTerms[0] || {};
      const explored = state.exploredTerms || [];
      const exploredCount = explored.length;
      const isBiolexiconComplete = (state.completedStages && state.completedStages.indexOf('biolexicon') !== -1) || exploredCount >= requiredTermCount;
      const ipaMap = topicBio.ipa || {};
      const currentTermIpa = (currentTerm && (currentTerm.ipa || currentTerm.phonetics)) || ipaMap[currentTerm.id] || '';

      // Ensure active term is marked as explored when viewed if not already
      if (currentTerm && currentTerm.id && explored.indexOf(currentTerm.id) === -1) {
        if (!state.exploredTerms) state.exploredTerms = [];
        state.exploredTerms.push(currentTerm.id);
        if (tid && window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.saveTopicState === 'function') {
          window.BioBridgeTopicStateAdapter.saveTopicState(tid, state);
        } else if (typeof localStorage !== 'undefined') {
          const k = (window.BioBridgeTopicStateAdapter && window.BioBridgeTopicStateAdapter.getStorageKey && window.BioBridgeTopicStateAdapter.getStorageKey(tid)) || ('biobridge-' + tid + '-state');
          localStorage.setItem(k, JSON.stringify(state));
        }
      }

      // Compact journey bar
      const compactJourneyBarHtml = window.BioBridgeComponents.renderJourneyCompactBar(state, 'biolexicon');

      // Render terms list HTML with current mode
      const termsListHtml = renderTermsListHtml(allTerms, state, currentBiolexiconSearch, currentMode);

      // Language frame data for current term
      const framesMap = (topicBio && topicBio.languageFrames) || (isDna && data && data.biolexicon && data.biolexicon.languageFrames) || {};
      const relatedList = (currentTerm.relatedTerms && currentTerm.relatedTerms.length > 0)
        ? currentTerm.relatedTerms
        : (allTerms.slice(0, 3).map(t => t.id));
      const frameInfo = framesMap[currentTerm.id] || {
        frame: "The function of ______ is to ______.",
        example: currentTerm.exampleEn || `The function of ${currentTerm.term || 'this component'} is to ${(currentTerm.definition || '').toLowerCase()}`,
        morphology: currentTerm.term || '',
        related: relatedList
      };

      const isBridgeMode = currentMode === 'bridge';
      const isScaffoldMode = currentMode === 'scaffold';
      const isImmersionMode = currentMode === 'immersion';

      const accentClass = (tid && tid !== 'dna-replication') ? ('topic-accent-' + tid) : '';
      const termVisualTopicId = (currentTopic && currentTopic.metadata && currentTopic.metadata.id) || tid || (isGene ? 'gene-expression' : 'dna-replication');

      const stages = (currentTopic && currentTopic.stages) || [];
      const nextStageObj = stages[2] || (stages.length > 2 ? stages[2] : null);
      const nextTitle = (nextStageObj && (nextStageObj.shortTitle || nextStageObj.title || nextStageObj.name)) || 'Unzip & Copy';
      const nextRoute = (nextStageObj && nextStageObj.route) || '#/dna-replication/unzip-copy';

      return `
        <div class="page-container ${accentClass} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; ${topicTitle}
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress}% | ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${compactJourneyBarHtml}

          <!-- Review Mode Banner (shown when reviewing completed stage) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('biolexicon', state) : ''}

          <!-- Main 3-Column BioLexicon Grid -->
          <div class="biolexicon-main-grid">
            <!-- Col 1: Terms List Card -->
            <div class="biolexicon-left-col">
              <div class="term-list-card card">
                <div class="term-list-header">
                  <div class="term-list-badge">BIOLEXICON</div>
                  <h2 class="term-list-title">${topicBio.title || data.biolexicon.title}</h2>
                  ${(!isImmersionMode && (topicBio.titleVi || data.biolexicon.titleVi)) ? `<div class="term-list-sub">${topicBio.titleVi || data.biolexicon.titleVi}</div>` : ''}
                </div>

                <div class="term-search-wrap">
                  <span class="term-search-icon">🔍</span>
                  <input type="text" id="biolexicon-search" class="term-search-input" placeholder="Search ${requiredTermCount} terms..." value="${currentBiolexiconSearch}">
                </div>

                <ul class="biolexicon-terms-ul">
                  ${termsListHtml}
                </ul>

                <div class="term-list-footer">
                  <span>${exploredCount} / ${requiredTermCount} core terms explored</span>
                  ${isBiolexiconComplete ? '<span class="term-item-check" title="BioLexicon Complete">✓</span>' : ''}
                </div>
              </div>
            </div>

            <!-- Col 2: Selected Term Detail Card -->
            <div class="biolexicon-center-col">
              ${BioBridgeViews.renderBiolexiconCenterCol(tid, currentTerm, state)}
            </div>

            <!-- Col 3: Language Frame & Completion Card -->
            <div class="biolexicon-right-col">
              ${BioBridgeViews.renderBiolexiconRightCol(tid, currentTerm, state)}
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 06: UNZIP & COPY (Phase 4)
    renderUnzipCopy: function(topicIdParam) {
      const data = window.BIOBRIDGE_DATA;
      const currentTopic = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
      const topicId = topicIdParam || (currentTopic && currentTopic.id) || 'dna-replication';
      const topicDomain = (currentTopic && currentTopic.metadata && currentTopic.metadata.domain) || 'Molecular Genetics';
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) || 'DNA Replication';
      const state = window.BioBridgeState ? window.BioBridgeState.getState() : {
        progress: 23,
        timeCompleted: 8,
        timeRemaining: 27,
        unzipCopyStep: 1,
        unzipCopyViewedSteps: ['open'],
        unzipCopyAnswer: null,
        unzipCopyCorrect: false,
        completedStages: ['discover', 'biolexicon']
      };

      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : (state.learningMode || 'scaffold');
      const isBridge = (window.LearningModeEngine && window.LearningModeEngine.isBridge) ? window.LearningModeEngine.isBridge(currentMode) : (currentMode === 'bridge');
      const isScaffold = (window.LearningModeEngine && window.LearningModeEngine.isScaffold) ? window.LearningModeEngine.isScaffold(currentMode) : (currentMode === 'scaffold');
      const isImmersion = (window.LearningModeEngine && window.LearningModeEngine.isImmersion) ? window.LearningModeEngine.isImmersion(currentMode) : (currentMode === 'immersion');

      const activeStep = state.unzipCopyStep || 1;
      const viewedSteps = state.unzipCopyViewedSteps || ['open'];
      const isCompleted = state.completedStages && state.completedStages.indexOf('unzipCopy') !== -1;
      const compactJourneyBarHtml = window.BioBridgeComponents.renderJourneyCompactBar(state);

      const rawStepDetails = (data && data.unzipCopy && data.unzipCopy.stepDetails) || [];
      const stepDetails = rawStepDetails.map(step => ({
        num: step.num,
        tag: isBridge ? step.tagBridge : step.tagEn,
        title: step.title,
        titleVi: step.titleVi,
        desc: step.desc,
        descVi: step.descVi,
        summary: step.summary,
        summaryVi: step.summaryVi
      }));

      const currentStepInfo = stepDetails[activeStep - 1] || stepDetails[0];

      // Left Diagram (Replication Fork) - Progressive states
      let leftForkSvg = '';
      if (window.BioBridgeDnaVisuals && typeof window.BioBridgeDnaVisuals.renderUnzipLeftFork === 'function') {
        leftForkSvg = window.BioBridgeDnaVisuals.renderUnzipLeftFork(activeStep);
      } else if (activeStep === 1) {
        leftForkSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 250 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Intact double helix entering from left -->
            <path d="M 15 90 Q 40 80 65 90 T 115 90" stroke="#1F6B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 15 110 Q 40 120 65 110 T 115 110" stroke="#1F6B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
            <!-- Hydrogen bond rungs in intact duplex -->
            <line x1="25" y1="87" x2="25" y2="113" stroke="#94A3B8" stroke-width="2"/>
            <line x1="45" y1="83" x2="45" y2="117" stroke="#94A3B8" stroke-width="2"/>
            <line x1="65" y1="90" x2="65" y2="110" stroke="#94A3B8" stroke-width="2"/>
            <line x1="85" y1="83" x2="85" y2="117" stroke="#94A3B8" stroke-width="2"/>
            <text x="50" y="66" font-size="9" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Intact DNA Helix</text>

            <!-- Helicase Enzyme at the Fork Apex (Highlighted in Step 1) -->
            <g transform="translate(100, 74)">
              <polygon points="0,26 42,4 42,48" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
              <circle cx="26" cy="26" r="14" fill="#D97706"/>
              <text x="26" y="29.5" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            </g>
            <!-- Unwinding label -->
            <text x="122" y="60" font-size="8.5" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">Unwinding →</text>
            <line x1="102" y1="65" x2="142" y2="65" stroke="#D97706" stroke-width="1.8" stroke-dasharray="2 2"/>

            <!-- Separating Parental Strands -->
            <path d="M 142 80 Q 180 75 235 34" stroke="#1F6B3B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <line x1="165" y1="73" x2="172" y2="87" stroke="#94A3B8" stroke-width="2"/>
            <line x1="190" y1="62" x2="197" y2="76" stroke="#94A3B8" stroke-width="2"/>
            <line x1="215" y1="47" x2="222" y2="61" stroke="#94A3B8" stroke-width="2"/>

            <path d="M 142 120 Q 180 125 235 166" stroke="#1F6B3B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <line x1="165" y1="127" x2="172" y2="113" stroke="#94A3B8" stroke-width="2"/>
            <line x1="190" y1="138" x2="197" y2="124" stroke="#94A3B8" stroke-width="2"/>
            <line x1="215" y1="153" x2="222" y2="139" stroke="#94A3B8" stroke-width="2"/>

            <!-- Labels for Separating Strands -->
            <text x="175" y="24" font-size="8.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Parental strand</text>
            <path d="M 175 27 L 195 44" stroke="#1F6B3B" stroke-width="1" stroke-dasharray="2 2"/>

            <text x="175" y="186" font-size="8.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Parental strand</text>
            <path d="M 175 178 L 195 158" stroke="#1F6B3B" stroke-width="1" stroke-dasharray="2 2"/>
          </svg>
        `;
      } else if (activeStep === 2) {
        leftForkSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 250 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Intact double helix entering from left -->
            <path d="M 15 90 Q 40 80 65 90 T 115 90" stroke="#1F6B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 15 110 Q 40 120 65 110 T 115 110" stroke="#1F6B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
            <line x1="25" y1="87" x2="25" y2="113" stroke="#94A3B8" stroke-width="2"/>
            <line x1="45" y1="83" x2="45" y2="117" stroke="#94A3B8" stroke-width="2"/>
            <line x1="65" y1="90" x2="65" y2="110" stroke="#94A3B8" stroke-width="2"/>
            <line x1="85" y1="83" x2="85" y2="117" stroke="#94A3B8" stroke-width="2"/>
            <text x="50" y="66" font-size="9" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Intact DNA Helix</text>

            <!-- Helicase Enzyme at apex -->
            <g transform="translate(100, 74)">
              <polygon points="0,26 42,4 42,48" fill="#174F2E" stroke="#1F6B3B" stroke-width="1.5"/>
              <circle cx="26" cy="26" r="14" fill="#1F6B3B"/>
              <text x="26" y="29.5" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            </g>

            <!-- Separated Template Strands - Highlighted in Step 2 -->
            <path d="M 142 80 Q 180 75 235 34" stroke="#16A34A" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <line x1="165" y1="73" x2="172" y2="87" stroke="#16A34A" stroke-width="2.2"/>
            <line x1="190" y1="62" x2="197" y2="76" stroke="#16A34A" stroke-width="2.2"/>
            <line x1="215" y1="47" x2="222" y2="61" stroke="#16A34A" stroke-width="2.2"/>

            <path d="M 142 120 Q 180 125 235 166" stroke="#16A34A" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <line x1="165" y1="127" x2="172" y2="113" stroke="#16A34A" stroke-width="2.2"/>
            <line x1="190" y1="138" x2="197" y2="124" stroke="#16A34A" stroke-width="2.2"/>
            <line x1="215" y1="153" x2="222" y2="139" stroke="#16A34A" stroke-width="2.2"/>

            <!-- Highlighting Upper & Lower Template Strands -->
            <text x="165" y="22" font-size="8.5" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">Upper template strand</text>
            <path d="M 175 25 L 195 44" stroke="#16A34A" stroke-width="1.2" stroke-dasharray="2 2"/>

            <text x="165" y="188" font-size="8.5" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">Lower template strand</text>
            <path d="M 175 180 L 195 158" stroke="#16A34A" stroke-width="1.2" stroke-dasharray="2 2"/>

            <!-- Notice on fork -->
            <text x="125" y="12" font-size="7.5" font-weight="800" fill="#166534" text-anchor="middle" font-family="Inter, sans-serif">Each original strand acts as a template</text>
          </svg>
        `;
      } else {
        // Steps 3 & 4
        leftForkSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 250 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M 15 90 Q 40 80 65 90 T 115 90" stroke="#1F6B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
            <path d="M 15 110 Q 40 120 65 110 T 115 110" stroke="#1F6B3B" stroke-width="3" fill="none" stroke-linecap="round"/>
            <line x1="25" y1="87" x2="25" y2="113" stroke="#94A3B8" stroke-width="2"/>
            <line x1="45" y1="83" x2="45" y2="117" stroke="#94A3B8" stroke-width="2"/>
            <line x1="65" y1="90" x2="65" y2="110" stroke="#94A3B8" stroke-width="2"/>
            <line x1="85" y1="83" x2="85" y2="117" stroke="#94A3B8" stroke-width="2"/>
            <text x="50" y="66" font-size="9" font-weight="700" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Intact DNA Helix</text>

            <g transform="translate(100, 74)">
              <polygon points="0,26 42,4 42,48" fill="#174F2E" stroke="#1F6B3B" stroke-width="1.5"/>
              <circle cx="26" cy="26" r="14" fill="#1F6B3B"/>
              <text x="26" y="29.5" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            </g>

            <path d="M 142 80 Q 180 75 235 34" stroke="#1F6B3B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <line x1="165" y1="73" x2="172" y2="87" stroke="#94A3B8" stroke-width="2"/>
            <line x1="190" y1="62" x2="197" y2="76" stroke="#94A3B8" stroke-width="2"/>
            <line x1="215" y1="47" x2="222" y2="61" stroke="#94A3B8" stroke-width="2"/>

            <path d="M 142 120 Q 180 125 235 166" stroke="#1F6B3B" stroke-width="3.5" fill="none" stroke-linecap="round"/>
            <line x1="165" y1="127" x2="172" y2="113" stroke="#94A3B8" stroke-width="2"/>
            <line x1="190" y1="138" x2="197" y2="124" stroke="#94A3B8" stroke-width="2"/>
            <line x1="215" y1="153" x2="222" y2="139" stroke="#94A3B8" stroke-width="2"/>

            <text x="180" y="22" font-size="8.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Template strand</text>
            <path d="M 180 25 L 195 44" stroke="#1F6B3B" stroke-width="1" stroke-dasharray="2 2"/>

            <text x="180" y="188" font-size="8.5" font-weight="700" fill="#174F2E" font-family="Inter, sans-serif">Template strand</text>
            <path d="M 180 180 L 195 158" stroke="#1F6B3B" stroke-width="1" stroke-dasharray="2 2"/>
          </svg>
        `;
      }

      // Right Diagram - Progressive content strictly adhering to docs/15A_UNZIP_COPY_VISUAL_PATCH.md & 27E15
      let rightDiagramSvg = '';

      if (window.BioBridgeDnaVisuals && typeof window.BioBridgeDnaVisuals.renderUnzipRightDetail === 'function') {
        rightDiagramSvg = window.BioBridgeDnaVisuals.renderUnzipRightDetail(activeStep);
      } else if (activeStep === 1) {
        // STEP 1 - OPEN:
        // Strictly adheres to Section 2 of docs/15A_UNZIP_COPY_VISUAL_PATCH.md:
        // Chỉ hiển thị: intact double helix; helicase tại vùng mở; hai parental strands đang tách ra.
        // Hiển thị: Helicase opens the DNA.
        // KHÔNG hiển thị: DNA polymerase; new DNA strand; nucleotide boxes; complementary base pairing.
        rightDiagramSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect x="15" y="15" width="350" height="170" rx="10" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>
            
            <g transform="translate(35, 30)">
              <rect x="0" y="0" width="138" height="24" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1"/>
              <text x="69" y="16" font-size="9" font-weight="800" fill="#92400E" text-anchor="middle" font-family="Inter, sans-serif">STEP 1 • STRAND UNWINDING</text>
            </g>

            <text x="35" y="78" font-size="16" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">Helicase opens the DNA</text>
            <text x="35" y="102" font-size="11" font-weight="500" fill="#334155" font-family="Inter, sans-serif">Helicase unwinds the double helix and breaks hydrogen bonds</text>
            <text x="35" y="120" font-size="11" font-weight="500" fill="#334155" font-family="Inter, sans-serif">between paired bases to separate the two parental strands.</text>

            <g transform="translate(35, 138)">
              <rect x="0" y="0" width="145" height="32" rx="6" fill="#EDF6EC" stroke="#38A169" stroke-width="1"/>
              <text x="12" y="14" font-size="9" font-weight="700" fill="#15803D" font-family="Inter, sans-serif">✓ Helicase active at fork</text>
              <text x="12" y="25" font-size="8" font-weight="600" fill="#166534" font-family="Inter, sans-serif">Hydrogen bonds broken</text>
            </g>

            <g transform="translate(195, 138)">
              <rect x="0" y="0" width="155" height="32" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
              <text x="12" y="14" font-size="9" font-weight="700" fill="#64748B" font-family="Inter, sans-serif">⏳ Template exposure next</text>
              <text x="12" y="25" font-size="8" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">No new DNA synthesized yet</text>
            </g>
          </svg>
        `;
      } else if (activeStep === 2) {
        // STEP 2 - TEMPLATE:
        // Strictly adheres to Section 3 of docs/15A_UNZIP_COPY_VISUAL_PATCH.md:
        // Giữ DNA đã được helicase mở.
        // Làm nổi bật: upper template strand; lower template strand; each original strand acts as a template.
        // Chưa hiển thị mạch DNA mới hoàn chỉnh.
        // Không để DNA polymerase trở thành trọng tâm ở bước này.
        rightDiagramSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Top: Original Template Strand (3' -> 5') -->
            <text x="160" y="20" font-size="10.5" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Original Template Strand (3′ → 5′)</text>
            <line x1="25" y1="32" x2="295" y2="32" stroke="#16A34A" stroke-width="4.5" stroke-linecap="round"/>
            <text x="10" y="36" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">3′</text>
            <text x="305" y="36" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">5′</text>

            <!-- 6 Template Base Blocks: A T G C C A -->
            <g transform="translate(36, 42)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            <g transform="translate(80, 42)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            <g transform="translate(124, 42)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(168, 42)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(212, 42)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(256, 42)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>

            <!-- Dashed placeholder slots awaiting pairing -->
            <g transform="translate(36, 100)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="17" y="18" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(80, 100)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="17" y="18" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(124, 100)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="17" y="18" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(168, 100)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="17" y="18" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(212, 100)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="17" y="18" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>
            <g transform="translate(256, 100)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#F8FAFC" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3 3"/>
              <text x="17" y="18" font-size="11" font-weight="700" fill="#94A3B8" text-anchor="middle" font-family="Inter, sans-serif">?</text>
            </g>

            <!-- Connecting guide lines -->
            <line x1="53" y1="72" x2="53" y2="98" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2 2"/>
            <line x1="97" y1="72" x2="97" y2="98" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2 2"/>
            <line x1="141" y1="72" x2="141" y2="98" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2 2"/>
            <line x1="185" y1="72" x2="185" y2="98" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2 2"/>
            <line x1="229" y1="72" x2="229" y2="98" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2 2"/>
            <line x1="273" y1="72" x2="273" y2="98" stroke="#CBD5E1" stroke-width="1.5" stroke-dasharray="2 2"/>

            <!-- Placeholder backbone -->
            <line x1="25" y1="138" x2="290" y2="138" stroke="#CBD5E1" stroke-width="2" stroke-dasharray="3 3"/>
            <text x="10" y="142" font-size="10" font-weight="700" fill="#94A3B8" font-family="Inter, sans-serif">5′</text>
            <text x="305" y="142" font-size="10" font-weight="700" fill="#94A3B8" font-family="Inter, sans-serif">3′</text>

            <!-- Explanatory footer -->
            <text x="160" y="162" font-size="9" font-weight="700" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">Each exposed template base guides matching complementary nucleotides</text>
            <text x="160" y="178" font-size="8.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">Each original strand acts as a template • New strand not yet synthesized</text>
          </svg>
        `;
      } else if (activeStep === 3) {
        // STEP 3 - PAIR:
        // Strictly adheres to Section 4 of docs/15A_UNZIP_COPY_VISUAL_PATCH.md:
        // Bắt đầu hiển thị complementary nucleotides.
        // Template: 3′ — A T G C C A — 5′
        // New strand: 5′ — T A C G G T — 3′
        // Pairing: A–T, T–A, G–C, C–G, C–G, A–T.
        // Làm rõ: A pairs with T. G pairs with C. Không dùng A–U.
        rightDiagramSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Top: Original Template Strand (3' -> 5') -->
            <text x="160" y="18" font-size="10" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Original Template Strand (3′ → 5′)</text>
            <line x1="25" y1="28" x2="295" y2="28" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>
            <text x="10" y="32" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">3′</text>
            <text x="305" y="32" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">5′</text>

            <!-- 6 Template Base Blocks: A T G C C A -->
            <g transform="translate(36, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            <g transform="translate(80, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            <g transform="translate(124, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(168, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(212, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(256, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>

            <!-- Hydrogen bonds highlighted in Step 3 -->
            <line x1="48" y1="67" x2="48" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="58" y1="67" x2="58" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>

            <line x1="92" y1="67" x2="92" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="102" y1="67" x2="102" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>

            <line x1="135" y1="67" x2="135" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="141" y1="67" x2="141" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="147" y1="67" x2="147" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>

            <line x1="179" y1="67" x2="179" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="185" y1="67" x2="185" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="191" y1="67" x2="191" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>

            <line x1="223" y1="67" x2="223" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="229" y1="67" x2="229" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="235" y1="67" x2="235" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>

            <line x1="268" y1="67" x2="268" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="278" y1="67" x2="278" y2="99" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2 2"/>

            <!-- 6 Complementary Base Blocks on New Strand: T A C G G T -->
            <g transform="translate(36, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            <g transform="translate(80, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            <g transform="translate(124, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(168, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(212, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(256, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="2"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>

            <!-- Bottom: New Strand (5' -> 3') forming -->
            <line x1="25" y1="138" x2="290" y2="138" stroke="#38A169" stroke-width="4" stroke-linecap="round"/>
            <text x="10" y="142" font-size="10" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">5′</text>
            <text x="305" y="142" font-size="10" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">3′</text>

            <!-- Pairing rules footer -->
            <text x="160" y="162" font-size="9" font-weight="800" fill="#DC2626" text-anchor="middle" font-family="Inter, sans-serif">Complementary Base Pairing: A pairs with T  •  G pairs with C</text>
            <text x="160" y="178" font-size="8" font-weight="700" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">A–T (2 hydrogen bonds)   |   G–C (3 hydrogen bonds)   •   No Uracil (U)</text>
          </svg>
        `;
      } else {
        // STEP 4 - BUILD:
        // Strictly adheres to Section 5 of docs/15A_UNZIP_COPY_VISUAL_PATCH.md:
        // Đây mới là bước hiển thị đầy đủ DNA polymerase.
        // Hiển thị: template strand; complementary new strand; DNA polymerase tại đầu đang kéo dài; direction 5′ → 3′.
        // Thông điệp: DNA polymerase adds complementary nucleotides to the growing DNA strand.
        // New DNA is synthesized only in the 5′ → 3′ direction.
        rightDiagramSvg = `
          <svg class="unzip-interactive-svg" viewBox="0 0 380 200" fill="none" xmlns="http://www.w3.org/2000/svg">
            <!-- Top: Original Template Strand (3' -> 5') -->
            <text x="160" y="18" font-size="10" font-weight="800" fill="#174F2E" text-anchor="middle" font-family="Inter, sans-serif">Original Template Strand (3′ → 5′)</text>
            <line x1="25" y1="28" x2="295" y2="28" stroke="#1F6B3B" stroke-width="4.5" stroke-linecap="round"/>
            <text x="10" y="32" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">3′</text>
            <text x="305" y="32" font-size="10" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">5′</text>

            <!-- 6 Template Base Blocks: A T G C C A -->
            <g transform="translate(36, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            <g transform="translate(80, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            <g transform="translate(124, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(168, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(212, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(256, 36)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>

            <!-- Hydrogen bonds -->
            <line x1="48" y1="67" x2="48" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="58" y1="67" x2="58" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="92" y1="67" x2="92" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="102" y1="67" x2="102" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="135" y1="67" x2="135" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="141" y1="67" x2="141" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="147" y1="67" x2="147" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="179" y1="67" x2="179" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="185" y1="67" x2="185" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="191" y1="67" x2="191" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="223" y1="67" x2="223" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="229" y1="67" x2="229" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="235" y1="67" x2="235" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="268" y1="67" x2="268" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>
            <line x1="278" y1="67" x2="278" y2="99" stroke="#94A3B8" stroke-width="1.8" stroke-dasharray="2 2"/>

            <!-- 6 Complementary Base Blocks on New Strand: T A C G G T -->
            <g transform="translate(36, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>
            <g transform="translate(80, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#16A34A" stroke="#15803D" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">A</text>
            </g>
            <g transform="translate(124, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#7C3AED" stroke="#6D28D9" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">C</text>
            </g>
            <g transform="translate(168, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(212, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">G</text>
            </g>
            <g transform="translate(256, 102)">
              <rect x="0" y="0" width="34" height="28" rx="4" fill="#D97706" stroke="#B45309" stroke-width="1.5"/>
              <text x="17" y="19" font-size="14" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">T</text>
            </g>

            <!-- Bottom: New Strand (5' -> 3') backbone with forward arrow -->
            <line x1="25" y1="138" x2="288" y2="138" stroke="#38A169" stroke-width="4.5" stroke-linecap="round"/>
            <polygon points="292,138 284,133 284,143" fill="#38A169"/>
            <text x="10" y="142" font-size="10" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">5′</text>
            <text x="348" y="142" font-size="10" font-weight="800" fill="#38A169" font-family="Inter, sans-serif">3′</text>

            <!-- DNA Polymerase Enzyme clamped at growing 3' end -->
            <g transform="translate(290, 110)">
              <rect x="0" y="0" width="54" height="44" rx="10" fill="#2563EB" stroke="#F59E0B" stroke-width="2.5"/>
              <text x="27" y="18" font-size="8.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">DNA</text>
              <text x="27" y="31" font-size="7.5" font-weight="700" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">Polymerase</text>
            </g>

            <!-- 5' -> 3' direction indicator badge -->
            <g transform="translate(25, 154)">
              <rect x="0" y="0" width="125" height="19" rx="9.5" fill="#DCFCE7" stroke="#16A34A" stroke-width="1"/>
              <text x="62" y="13" font-size="8.5" font-weight="800" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">Direction: 5′ → 3′ only</text>
            </g>

            <!-- Bottom required messages -->
            <text x="240" y="162" font-size="8" font-weight="700" fill="#1E40AF" font-family="Inter, sans-serif">DNA polymerase adds complementary</text>
            <text x="240" y="173" font-size="8" font-weight="700" fill="#1E40AF" font-family="Inter, sans-serif">nucleotides to the growing strand (5′ → 3′)</text>
            <text x="190" y="191" font-size="8" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">New DNA is synthesized only in the 5′ → 3′ direction.</text>
          </svg>
        `;
      }

      return `
        <div class="page-container ${topicId ? 'topic-accent-' + topicId : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; ${topicTitle}
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress}% | ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${compactJourneyBarHtml}

          <!-- Review Mode Banner (shown when reviewing completed stage) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('unzipCopy', state) : ''}

          <!-- Header row -->
          <div class="unzip-header-row">
            <div>
              <div class="unzip-badge">STAGE 3 • UNZIP &amp; COPY</div>
              <h1 class="unzip-title">How Does DNA Open and Start Copying?</h1>
              ${isBridge ? '<div class="unzip-title-vi bridge">Tháo xoắn &amp; Nhân đôi: DNA mở xoắn và bắt đầu tái bản như thế nào?</div>' : ''}
              ${isScaffold ? '<div class="unzip-title-vi scaffold">DNA mở xoắn và bắt đầu tái bản như thế nào?</div>' : ''}
              <div class="unzip-subtitle">How does one DNA molecule become two?</div>
            </div>
            ${isCompleted ? '<div class="unzip-complete-pill">UNZIP &amp; COPY COMPLETE ✓</div>' : ''}
          </div>

          <!-- Main 2-Column Grid -->
          <div class="unzip-main-layout">
            <!-- Left / Center Main Column -->
            <div class="unzip-main-col">
              <!-- Visual Card -->
              <div class="unzip-visual-card card">
                <div class="unzip-visual-title-bar">
                  <span class="unzip-visual-title-text">${currentStepInfo.title}</span>
                  <span class="unzip-visual-step-indicator">${currentStepInfo.tag}</span>
                </div>

                <!-- Dual Diagrams Row (Progressive across steps) -->
                <div class="unzip-svg-container">
                  <!-- Left: Replication Fork Diagram -->
                  <div class="unzip-diagram-left">
                    ${leftForkSvg}
                  </div>

                  <!-- Right: Step-specific Diagram -->
                  <div class="unzip-diagram-right">
                    ${rightDiagramSvg}
                  </div>
                </div>

                <!-- Active Step Explanation -->
                <div class="step-explanation">
                  <div class="step-exp-tag">${currentStepInfo.tag}</div>
                  <div class="step-exp-title">${currentStepInfo.title}</div>
                  <div class="step-exp-desc">${currentStepInfo.desc}</div>
                  ${isBridge && currentStepInfo.descVi ? `<div class="step-exp-desc-vi"><strong>Hỗ trợ tiếng Việt:</strong> ${currentStepInfo.descVi}</div>` : ''}
                </div>

                <!-- Callout Cards Row -->
                <div class="unzip-callouts-row">
                  <div class="unzip-key-idea">
                    <div class="key-idea-header">
                      <span>💡</span>
                      <span>${isBridge ? 'KEY IDEA • Ý TƯỞNG CỐT LÕI' : 'KEY IDEA'}</span>
                    </div>
                    <div class="key-idea-text">Each original DNA strand acts as a template for a new complementary strand.</div>
                    ${isBridge ? '<div class="key-idea-vi">Mỗi mạch DNA mẹ đóng vai trò là mạch khuôn để tổng hợp mạch mới bổ sung.</div>' : ''}
                    <div class="key-idea-sub">Both new DNA strands are synthesized in the 5′ → 3′ direction.</div>
                    ${isBridge ? '<div class="key-idea-sub-vi">Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.</div>' : ''}
                  </div>

                  <div class="unzip-science-sentences">
                    <div class="science-sentences-header">
                      <span>🔬</span>
                      <span>${isBridge ? 'SCIENCE SENTENCES • CÂU KHOA HỌC MẪU' : 'SCIENCE SENTENCES'}</span>
                    </div>
                    <div class="science-sentences-text">DNA replication begins when helicase opens the double helix. A new DNA strand forms by complementary base pairing.</div>
                    ${isBridge ? '<div class="science-sentences-vi">Quá trình tái bản DNA bắt đầu khi helicase mở chuỗi xoắn kép. Mạch DNA mới hình thành theo nguyên tắc bắt cặp bổ sung.</div>' : ''}
                  </div>
                </div>

                <!-- 4-Step Interactive Tabs -->
                <div class="unzip-steps-nav">
                  <button type="button" class="unzip-step-tab ${activeStep === 1 ? 'active' : ''} ${viewedSteps.indexOf('open') !== -1 ? 'viewed' : ''}" data-step="1">
                    <div class="step-tab-num">1. OPEN ${viewedSteps.indexOf('open') !== -1 ? '✓' : ''}</div>
                    <div class="step-tab-summary">${stepDetails[0].summary}${isBridge ? `<span class="step-tab-summary-vi"><br>${stepDetails[0].summaryVi}</span>` : ''}</div>
                  </button>
                  <button type="button" class="unzip-step-tab ${activeStep === 2 ? 'active' : ''} ${viewedSteps.indexOf('template') !== -1 ? 'viewed' : ''}" data-step="2">
                    <div class="step-tab-num">2. TEMPLATE ${viewedSteps.indexOf('template') !== -1 ? '✓' : ''}</div>
                    <div class="step-tab-summary">${stepDetails[1].summary}${isBridge ? `<span class="step-tab-summary-vi"><br>${stepDetails[1].summaryVi}</span>` : ''}</div>
                  </button>
                  <button type="button" class="unzip-step-tab ${activeStep === 3 ? 'active' : ''} ${viewedSteps.indexOf('pair') !== -1 ? 'viewed' : ''}" data-step="3">
                    <div class="step-tab-num">3. PAIR ${viewedSteps.indexOf('pair') !== -1 ? '✓' : ''}</div>
                    <div class="step-tab-summary">${stepDetails[2].summary}${isBridge ? `<span class="step-tab-summary-vi"><br>${stepDetails[2].summaryVi}</span>` : ''}</div>
                  </button>
                  <button type="button" class="unzip-step-tab ${activeStep === 4 ? 'active' : ''} ${viewedSteps.indexOf('build') !== -1 ? 'viewed' : ''}" data-step="4">
                    <div class="step-tab-num">4. BUILD ${viewedSteps.indexOf('build') !== -1 ? '✓' : ''}</div>
                    <div class="step-tab-summary">${stepDetails[3].summary}${isBridge ? `<span class="step-tab-summary-vi"><br>${stepDetails[3].summaryVi}</span>` : ''}</div>
                  </button>
                </div>
              </div>
            </div>

            <!-- Right Column Sidebar -->
            <div class="unzip-sidebar-col">
              <!-- What you should notice -->
              <div class="unzip-sidebar-card card">
                <h3 class="sidebar-card-title">${isBridge ? 'WHAT YOU SHOULD NOTICE • ĐIỀU BẠN CẦN LƯU Ý' : 'WHAT YOU SHOULD NOTICE'}</h3>
                <ul class="unzip-notice-list">
                  <li>Helicase opens the double helix.${isBridge ? '<br><span class="unzip-notice-vi">Helicase mở xoắn chuỗi xoắn kép.</span>' : ''}</li>
                  <li>Each original strand serves as a template.${isBridge ? '<br><span class="unzip-notice-vi">Mỗi mạch mẹ đóng vai trò làm mạch khuôn.</span>' : ''}</li>
                  <li>Complementary base pairing follows A–T and G–C.${isBridge ? '<br><span class="unzip-notice-vi">Bắt cặp bổ sung theo nguyên tắc A–T và G–C.</span>' : ''}</li>
                  <li>DNA polymerase adds complementary nucleotides.${isBridge ? '<br><span class="unzip-notice-vi">DNA polymerase gắn các nucleotide bổ sung.</span>' : ''}</li>
                  <li>New DNA is synthesized 5′ → 3′.${isBridge ? '<br><span class="unzip-notice-vi">Mạch mới luôn được tổng hợp theo chiều 5′ → 3′.</span>' : ''}</li>
                </ul>
              </div>

              <!-- Core terms -->
              <div class="unzip-sidebar-card card">
                <h3 class="sidebar-card-title">${isBridge ? 'CORE TERMS • THUẬT NGỮ CỐT LÕI' : 'CORE TERMS'}</h3>
                <div class="unzip-terms-pills">
                  <button type="button" class="unzip-term-pill" data-term="helicase">helicase${isBridge ? ' <span class="pill-vi">(tháo xoắn)</span>' : ''}</button>
                  <button type="button" class="unzip-term-pill" data-term="templateStrand">template strand${isBridge ? ' <span class="pill-vi">(mạch khuôn)</span>' : ''}</button>
                  <button type="button" class="unzip-term-pill" data-term="basePairing">complementary base pairing${isBridge ? ' <span class="pill-vi">(bắt cặp BS)</span>' : ''}</button>
                  <button type="button" class="unzip-term-pill" data-term="dnaPolymerase">DNA polymerase${isBridge ? ' <span class="pill-vi">(tổng hợp DNA)</span>' : ''}</button>
                </div>
                <div id="unzip-term-tooltip" class="unzip-term-tooltip" style="display: none;"></div>
              </div>

              <!-- Common misconceptions -->
              <div class="unzip-sidebar-card card">
                <h3 class="sidebar-card-title">${isBridge ? 'COMMON MISCONCEPTIONS • HIỂU LẦM THƯỜNG GẶP' : 'COMMON MISCONCEPTIONS'}</h3>
                <div class="misconception-item">
                  <div class="misconception-claim">
                    <span class="misconception-x">✕</span>
                    <span>The same enzyme opens DNA and builds new DNA.</span>
                  </div>
                  <div class="misconception-fact">
                    <strong class="fact-tag">${isBridge ? 'SỰ THẬT:' : 'FALSE.'}</strong> Helicase opens DNA. DNA polymerase builds new DNA.
                  </div>
                  ${isBridge ? '<div class="misconception-vi">Helicase mở xoắn DNA. DNA polymerase tổng hợp DNA mới.</div>' : ''}
                </div>
                <div class="misconception-item">
                  <div class="misconception-claim">
                    <span class="misconception-x">✕</span>
                    <span>New DNA can be synthesized in either direction.</span>
                  </div>
                  <div class="misconception-fact">
                    <strong class="fact-tag">${isBridge ? 'SỰ THẬT:' : 'FALSE.'}</strong> New DNA is synthesized 5′ → 3′.
                  </div>
                  ${isBridge ? '<div class="misconception-vi">Mạch DNA mới chỉ được tổng hợp theo chiều 5′ → 3′.</div>' : ''}
                </div>
              </div>

              <!-- Quick Check -->
              <div class="unzip-sidebar-card card">
                <h3 class="sidebar-card-title">${isBridge ? 'QUICK CHECK • KIỂM TRA NHANH' : 'QUICK CHECK'}</h3>
                <p class="quick-check-question">Which statement is correct?</p>
                ${isBridge ? '<div class="quick-check-question-vi">Khẳng định nào sau đây là chính xác?</div>' : ''}
                <div class="quick-check-options">
                  <button type="button" class="quick-check-opt ${state.unzipCopyAnswer === 0 ? 'selected incorrect' : ''}" data-opt="0">
                    <span class="opt-letter">A.</span>
                    <span>
                      DNA polymerase opens the DNA double helix.
                      ${isBridge ? '<span class="opt-text-vi">(DNA polymerase mở xoắn chuỗi xoắn kép DNA)</span>' : ''}
                    </span>
                  </button>
                  <button type="button" class="quick-check-opt ${state.unzipCopyAnswer === 1 ? 'selected correct' : ''}" data-opt="1">
                    <span class="opt-letter">B.</span>
                    <span>
                      Helicase opens the DNA and exposes template strands.
                      ${isBridge ? '<span class="opt-text-vi">(Helicase mở xoắn DNA và làm lộ các mạch khuôn)</span>' : ''}
                    </span>
                  </button>
                  <button type="button" class="quick-check-opt ${state.unzipCopyAnswer === 2 ? 'selected incorrect' : ''}" data-opt="2">
                    <span class="opt-letter">C.</span>
                    <span>
                      DNA polymerase synthesizes new DNA in the 3′ → 5′ direction.
                      ${isBridge ? '<span class="opt-text-vi">(DNA polymerase tổng hợp mạch mới theo chiều 3′ → 5′)</span>' : ''}
                    </span>
                  </button>
                </div>
                ${state.unzipCopyAnswer !== null ? `
                  <div class="quick-check-feedback ${state.unzipCopyCorrect ? 'correct' : 'incorrect'}">
                    ${state.unzipCopyCorrect
                      ? `<strong>Correct ✓</strong> Helicase opens the double helix and exposes the template strands.${isBridge ? '<div class="quick-check-feedback-vi">Chính xác ✓ Helicase mở xoắn chuỗi xoắn kép và làm lộ các mạch khuôn.</div>' : ''}`
                      : `<strong>Not quite.</strong> Review which enzyme opens DNA and which enzyme builds new DNA.${isBridge ? '<div class="quick-check-feedback-vi">Chưa chính xác. Hãy ôn lại enzyme nào mở xoắn DNA và enzyme nào tổng hợp mạch mới.</div>' : ''}`}
                  </div>
                ` : ''}
              </div>

              <!-- Completion & Next Stage CTA Card -->
              <div class="unzip-sidebar-card card unzip-cta-card ${isCompleted ? 'is-complete' : ''}">
                ${isCompleted ? `
                  <div class="unzip-next-stage-label">${isBridge ? 'COMING NEXT: Two Strands — Two Strategies (Hai mạch — Hai chiến lược)' : 'COMING NEXT: Two Strands — Two Strategies'}</div>
                  <a href="#/dna-replication/two-strands" class="btn btn-primary btn-block" id="btn-compare-strands" style="text-align: center;">
                    ${isBridge ? 'COMPARE THE TWO STRANDS → (SO SÁNH HAI MẠCH →)' : 'COMPARE THE TWO STRANDS →'}
                  </a>
                  ${window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('unzipCopy', state) : ''}
                ` : `
                  <div class="unzip-requirements-status">
                    <div class="unzip-req-note">${isBridge ? 'Hoàn thành 4 bước và câu hỏi Quick Check để tiếp tục.' : 'Complete all four steps and the Quick Check to continue.'}</div>
                    <div class="unzip-req-pills">
                      <span class="unzip-req-pill ${viewedSteps.length >= 4 ? 'done' : ''}">
                        Steps: ${viewedSteps.length}/4 ${viewedSteps.length >= 4 ? '✓' : ''}
                      </span>
                      <span class="unzip-req-pill ${state.unzipCopyCorrect ? 'done' : ''}">
                        Quick Check: ${state.unzipCopyCorrect ? '✓' : 'Pending'}
                      </span>
                    </div>
                  </div>
                  <button type="button" class="btn btn-primary btn-block" disabled style="opacity: 0.55; cursor: not-allowed; text-align: center;">
                    ${isBridge ? 'COMPARE THE TWO STRANDS →' : 'COMPARE THE TWO STRANDS →'}
                  </button>
                `}
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 07: TWO STRANDS — TWO STRATEGIES (Stage 4 / Visual Clarity Patch)
    renderTwoStrands: function(topicIdParam) {
      const currentTopic = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
      const topicId = topicIdParam || (currentTopic && currentTopic.id) || 'dna-replication';
      const topicDomain = (currentTopic && currentTopic.metadata && currentTopic.metadata.domain) || 'Molecular Genetics';
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) || 'DNA Replication';
      const state = window.BioBridgeState ? window.BioBridgeState.getState() : {
        progress: 40,
        timeCompleted: 14,
        timeRemaining: 21,
        twoStrandsAnswer: null,
        twoStrandsCorrect: false,
        completedStages: ['discover', 'biolexicon', 'unzipCopy']
      };

      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : (state.learningMode || 'scaffold');
      const isBridge = (window.LearningModeEngine && window.LearningModeEngine.isBridge) ? window.LearningModeEngine.isBridge(currentMode) : (currentMode === 'bridge');
      const isScaffold = (window.LearningModeEngine && window.LearningModeEngine.isScaffold) ? window.LearningModeEngine.isScaffold(currentMode) : (currentMode === 'scaffold');
      const isImmersion = (window.LearningModeEngine && window.LearningModeEngine.isImmersion) ? window.LearningModeEngine.isImmersion(currentMode) : (currentMode === 'immersion');

      const isCompleted = (state.completedStages && state.completedStages.indexOf('twoStrands') !== -1) || state.twoStrandsCorrect;
      const compactJourneyBarHtml = (window.BioBridgeComponents && window.BioBridgeComponents.renderJourneyCompactBar)
        ? window.BioBridgeComponents.renderJourneyCompactBar(state)
        : '';

      const answer = state.twoStrandsAnswer !== undefined ? state.twoStrandsAnswer : null;
      const isCorrect = !!state.twoStrandsCorrect;

      // Leading strand SVG (Continuous synthesis toward the fork)
      let leadingStrandSvg = '';
      if (window.BioBridgeDnaVisuals && typeof window.BioBridgeDnaVisuals.renderLeadingStrand === 'function') {
        leadingStrandSvg = window.BioBridgeDnaVisuals.renderLeadingStrand(isBridge);
      } else {
        leadingStrandSvg = `
        <svg class="two-strands-svg" viewBox="0 0 540 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Background panel -->
          <rect x="0" y="0" width="540" height="260" rx="10" fill="#F8FAFC"/>

          <!-- Direction Banner (Top) -->
          <g transform="translate(15, 12)">
            <rect x="0" y="0" width="310" height="24" rx="12" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
            <text x="155" y="16" font-size="10" font-weight="800" fill="#15803D" text-anchor="middle" font-family="Inter, sans-serif">➔ 5′ → 3′ CONTINUOUS SYNTHESIS TOWARD FORK</text>
          </g>

          <!-- Fork movement banner (Top Right) -->
          <g transform="translate(380, 12)">
            <rect x="0" y="0" width="145" height="24" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
            <text x="72" y="16" font-size="9" font-weight="700" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Fork movement ➔➔</text>
          </g>

          <!-- Template Strand (Top Track): 3' on left, 5' on right into fork -->
          <text x="20" y="65" font-size="11" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">Template Strand</text>
          ${isBridge ? '<text x="116" y="65" font-size="9.5" font-weight="600" fill="#15803D" font-family="Inter, sans-serif">(Mạch khuôn)</text>' : ''}
          <text x="20" y="80" font-size="9" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">Orientation into fork: 3′ ➔ 5′</text>

          <!-- 3' label left -->
          <circle cx="28" cy="105" r="14" fill="#174F2E"/>
          <text x="28" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

          <!-- Template Backbone Line -->
          <line x1="45" y1="105" x2="440" y2="105" stroke="#174F2E" stroke-width="6" stroke-linecap="round"/>

          <!-- Base Stubs on Template -->
          <line x1="80" y1="105" x2="80" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="120" y1="105" x2="120" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="160" y1="105" x2="160" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="200" y1="105" x2="200" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="240" y1="105" x2="240" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="280" y1="105" x2="280" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="320" y1="105" x2="320" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="360" y1="105" x2="360" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="400" y1="105" x2="400" y2="117" stroke="#174F2E" stroke-width="3"/>

          <!-- 5' label right near fork -->
          <circle cx="455" cy="105" r="14" fill="#174F2E"/>
          <text x="455" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

          <!-- Hydrogen bonds (dotted vertical lines) -->
          <line x1="80" y1="117" x2="80" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="120" y1="117" x2="120" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="160" y1="117" x2="160" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="200" y1="117" x2="200" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="240" y1="117" x2="240" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="280" y1="117" x2="280" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="320" y1="117" x2="320" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>
          <line x1="360" y1="117" x2="360" y2="138" stroke="#94A3B8" stroke-width="2" stroke-dasharray="2 2"/>

          <!-- Helicase Enzyme at the Replication Fork Apex (Right side) -->
          <g transform="translate(475, 80)">
            <polygon points="0,25 20,0 50,5 55,45 25,50" fill="#15803D" stroke="#166534" stroke-width="2"/>
            <text x="26" y="24" font-size="8" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            <text x="26" y="34" font-size="7" font-weight="700" fill="#DCFCE7" text-anchor="middle" font-family="Inter, sans-serif">Unwinding ➔</text>
          </g>

          <!-- Replication Fork Bracket -->
          <path d="M 445 92 Q 470 105 480 105 Q 470 145 445 158" fill="none" stroke="#64748B" stroke-width="1.5" stroke-dasharray="3 3"/>
          <text x="498" y="150" font-size="9" font-weight="800" fill="#64748B" font-family="Inter, sans-serif">Fork Apex</text>

          <!-- NEW LEADING STRAND (Bottom Track) -->
          <!-- 5' label left at primer -->
          <circle cx="58" cy="150" r="13" fill="#EA580C"/>
          <text x="58" y="154" font-size="11" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

          <!-- 1 Initial RNA Primer (Orange block) -->
          <g transform="translate(74, 142)">
            <rect x="0" y="0" width="55" height="16" rx="4" fill="#EA580C" stroke="#C2410C" stroke-width="1.5"/>
            <text x="27" y="12" font-size="8.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">RNA Primer</text>
          </g>

          <!-- Primer callout badge -->
          <path d="M 101 162 L 101 176 L 115 176" fill="none" stroke="#EA580C" stroke-width="1"/>
          <text x="120" y="180" font-size="8.5" font-weight="700" fill="#C2410C" font-family="Inter, sans-serif">Only 1 RNA primer needed</text>

          <!-- Continuous New DNA Strand (Teal bar with forward arrow) -->
          <line x1="131" y1="150" x2="350" y2="150" stroke="#059669" stroke-width="6" stroke-linecap="round"/>
          <!-- Base Stubs on New Strand -->
          <line x1="160" y1="138" x2="160" y2="147" stroke="#059669" stroke-width="3"/>
          <line x1="200" y1="138" x2="200" y2="147" stroke="#059669" stroke-width="3"/>
          <line x1="240" y1="138" x2="240" y2="147" stroke="#059669" stroke-width="3"/>
          <line x1="280" y1="138" x2="280" y2="147" stroke="#059669" stroke-width="3"/>
          <line x1="320" y1="138" x2="320" y2="147" stroke="#059669" stroke-width="3"/>

          <!-- Synthesis arrow pointing right toward fork -->
          <polygon points="356,150 346,144 346,156" fill="#059669"/>

          <!-- Growing 3'-OH end -->
          <circle cx="368" cy="150" r="11" fill="#059669"/>
          <text x="368" y="154" font-size="9" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

          <!-- DNA Polymerase clamped at growing 3' end -->
          <g transform="translate(325, 120)">
            <rect x="0" y="0" width="80" height="42" rx="10" fill="#2563EB" stroke="#1D4ED8" stroke-width="2" opacity="0.92"/>
            <text x="40" y="17" font-size="8.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">DNA POL III</text>
            <text x="40" y="30" font-size="7" font-weight="700" fill="#DBEAFE" text-anchor="middle" font-family="Inter, sans-serif">Moves ➔ into fork</text>
          </g>

          <!-- Bottom Explanatory Strip -->
          <g transform="translate(20, 215)">
            <rect x="0" y="0" width="500" height="34" rx="6" fill="#EDF6EC" stroke="#86EFAC" stroke-width="1"/>
            <text x="14" y="15" font-size="9.5" font-weight="800" fill="#15803D" font-family="Inter, sans-serif">LEADING STRAND: Continuous synthesis toward the replication fork.</text>
            <text x="14" y="27" font-size="8.5" font-weight="600" fill="#166534" font-family="Inter, sans-serif">${isBridge ? 'Started by 1 primer, extended 5′ → 3′ • Khởi đầu bởi 1 đoạn mồi, kéo dài 5′ → 3′ liên tục' : 'Started by 1 RNA primer, extended 5′ → 3′ smoothly as helicase opens more DNA.'}</text>
          </g>
        </svg>
      `;
      }

      // Lagging strand SVG (Discontinuous synthesis away from fork)
      let laggingStrandSvg = '';
      if (window.BioBridgeDnaVisuals && typeof window.BioBridgeDnaVisuals.renderLaggingStrand === 'function') {
        laggingStrandSvg = window.BioBridgeDnaVisuals.renderLaggingStrand(isBridge);
      } else {
        laggingStrandSvg = `
        <svg class="two-strands-svg" viewBox="0 0 540 260" fill="none" xmlns="http://www.w3.org/2000/svg">
          <!-- Background panel -->
          <rect x="0" y="0" width="540" height="260" rx="10" fill="#F8FAFC"/>

          <!-- Direction Banner (Top) -->
          <g transform="translate(15, 12)">
            <rect x="0" y="0" width="340" height="24" rx="12" fill="#FEF3C7" stroke="#D97706" stroke-width="1.2"/>
            <text x="170" y="16" font-size="10" font-weight="800" fill="#92400E" text-anchor="middle" font-family="Inter, sans-serif">⬅ 5′ → 3′ DISCONTINUOUS SYNTHESIS AWAY FROM FORK</text>
          </g>

          <!-- Fork movement banner (Top Right) -->
          <g transform="translate(380, 12)">
            <rect x="0" y="0" width="145" height="24" rx="6" fill="#F1F5F9" stroke="#CBD5E1" stroke-width="1"/>
            <text x="72" y="16" font-size="9" font-weight="700" fill="#475569" text-anchor="middle" font-family="Inter, sans-serif">Fork movement ➔➔</text>
          </g>

          <!-- Template Strand (Top Track): 5' on left, 3' on right into fork -->
          <text x="20" y="65" font-size="11" font-weight="800" fill="#174F2E" font-family="Inter, sans-serif">Template Strand</text>
          ${isBridge ? '<text x="116" y="65" font-size="9.5" font-weight="600" fill="#15803D" font-family="Inter, sans-serif">(Mạch khuôn)</text>' : ''}
          <text x="20" y="80" font-size="9" font-weight="600" fill="#64748B" font-family="Inter, sans-serif">Orientation into fork: 5′ ➔ 3′</text>

          <!-- 5' label left -->
          <circle cx="28" cy="105" r="14" fill="#174F2E"/>
          <text x="28" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

          <!-- Template Backbone Line -->
          <line x1="45" y1="105" x2="440" y2="105" stroke="#174F2E" stroke-width="6" stroke-linecap="round"/>

          <!-- Base Stubs on Template -->
          <line x1="75" y1="105" x2="75" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="110" y1="105" x2="110" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="145" y1="105" x2="145" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="195" y1="105" x2="195" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="230" y1="105" x2="230" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="265" y1="105" x2="265" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="315" y1="105" x2="315" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="350" y1="105" x2="350" y2="117" stroke="#174F2E" stroke-width="3"/>
          <line x1="385" y1="105" x2="385" y2="117" stroke="#174F2E" stroke-width="3"/>

          <!-- 3' label right near fork -->
          <circle cx="455" cy="105" r="14" fill="#174F2E"/>
          <text x="455" y="110" font-size="12" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

          <!-- Helicase Enzyme at the Replication Fork Apex (Right side) -->
          <g transform="translate(475, 80)">
            <polygon points="0,25 20,0 50,5 55,45 25,50" fill="#15803D" stroke="#166534" stroke-width="2"/>
            <text x="26" y="24" font-size="8" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">HELICASE</text>
            <text x="26" y="34" font-size="7" font-weight="700" fill="#DCFCE7" text-anchor="middle" font-family="Inter, sans-serif">Unwinding ➔</text>
          </g>

          <!-- OKAZAKI FRAGMENTS (Bottom Track) - synthesized 5' -> 3' pointing LEFT (away from fork) -->

          <!-- Fragment 1 (Synthesized First, oldest, on left) -->
          <g id="frag-1">
            <polygon points="42,148 50,143 50,153" fill="#059669"/>
            <circle cx="34" cy="148" r="9" fill="#059669"/>
            <text x="34" y="151.5" font-size="8" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

            <line x1="48" y1="148" x2="115" y2="148" stroke="#059669" stroke-width="5" stroke-linecap="round"/>

            <rect x="116" y="141" width="32" height="14" rx="3" fill="#EA580C" stroke="#C2410C" stroke-width="1.2"/>
            <text x="132" y="151.5" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">Primer</text>
            <circle cx="154" cy="148" r="7" fill="#EA580C"/>
            <text x="154" y="151" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

            <text x="90" y="172" font-size="8.5" font-weight="800" fill="#059669" text-anchor="middle" font-family="Inter, sans-serif">Okazaki Fragment 1</text>
            <text x="90" y="182" font-size="7.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">(First synthesized)</text>
          </g>

          <!-- NICK / DNA LIGASE JUNCTION BETWEEN FRAGMENT 1 & 2 -->
          <g transform="translate(158, 126)">
            <rect x="0" y="0" width="70" height="32" rx="6" fill="#FFF7ED" stroke="#D97706" stroke-width="1.8"/>
            <text x="35" y="14" font-size="8.5" font-weight="800" fill="#B45309" text-anchor="middle" font-family="Inter, sans-serif">DNA LIGASE</text>
            <text x="35" y="24" font-size="7" font-weight="700" fill="#92400E" text-anchor="middle" font-family="Inter, sans-serif">Seals nick</text>
            <line x1="35" y1="32" x2="35" y2="40" stroke="#D97706" stroke-width="1.5" stroke-dasharray="2 2"/>
          </g>

          <!-- Fragment 2 (Middle) -->
          <g id="frag-2">
            <polygon points="230,148 238,143 238,153" fill="#059669"/>
            <circle cx="222" cy="148" r="9" fill="#059669"/>
            <text x="222" y="151.5" font-size="8" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">3′</text>

            <line x1="236" y1="148" x2="295" y2="148" stroke="#059669" stroke-width="5" stroke-linecap="round"/>

            <rect x="296" y="141" width="32" height="14" rx="3" fill="#EA580C" stroke="#C2410C" stroke-width="1.2"/>
            <text x="312" y="151.5" font-size="7.5" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">Primer</text>
            <circle cx="334" cy="148" r="7" fill="#EA580C"/>
            <text x="334" y="151" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

            <text x="275" y="172" font-size="8.5" font-weight="800" fill="#059669" text-anchor="middle" font-family="Inter, sans-serif">Okazaki Fragment 2</text>
            <text x="275" y="182" font-size="7.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">(Synthesized second)</text>
          </g>

          <!-- Fragment 3 (Newest, actively being extended by DNA Polymerase on right) -->
          <g id="frag-3">
            <g transform="translate(345, 126)">
              <rect x="0" y="0" width="58" height="34" rx="8" fill="#2563EB" stroke="#1D4ED8" stroke-width="1.8"/>
              <text x="29" y="14" font-size="8" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">DNA POL III</text>
              <text x="29" y="24" font-size="7" font-weight="700" fill="#DBEAFE" text-anchor="middle" font-family="Inter, sans-serif">Extends ⬅</text>
            </g>

            <rect x="408" y="141" width="30" height="14" rx="3" fill="#EA580C" stroke="#C2410C" stroke-width="1.2"/>
            <text x="423" y="151.5" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">Primer</text>
            <circle cx="444" cy="148" r="7" fill="#EA580C"/>
            <text x="444" y="151" font-size="7" font-weight="800" fill="#FFFFFF" text-anchor="middle" font-family="Inter, sans-serif">5′</text>

            <text x="405" y="172" font-size="8.5" font-weight="800" fill="#D97706" text-anchor="middle" font-family="Inter, sans-serif">Fragment 3</text>
            <text x="405" y="182" font-size="7.5" font-weight="600" fill="#64748B" text-anchor="middle" font-family="Inter, sans-serif">(Newest fragment)</text>
          </g>

          <!-- Bottom Explanatory Strip -->
          <g transform="translate(20, 215)">
            <rect x="0" y="0" width="500" height="34" rx="6" fill="#FEF3C7" stroke="#FCD34D" stroke-width="1"/>
            <text x="14" y="15" font-size="9.5" font-weight="800" fill="#92400E" font-family="Inter, sans-serif">LAGGING STRAND: Discontinuous synthesis away from replication fork.</text>
            <text x="14" y="27" font-size="8.5" font-weight="600" fill="#78350F" font-family="Inter, sans-serif">${isBridge ? 'Multiple primers seed Okazaki fragments, joined by ligase • Nhiều mồi, ligase nối các đoạn' : 'Multiple RNA primers seed short Okazaki fragments, which DNA ligase later joins.'}</text>
          </g>
        </svg>
      `;
      }

      const options = [
        {
          letter: 'A',
          text: 'The leading strand is synthesized 5′ → 3′, while the lagging strand is synthesized 3′ → 5′.',
          textVi: 'Mạch dẫn đầu được tổng hợp 5′ → 3′, trong khi mạch theo sau được tổng hợp 3′ → 5′.',
          feedback: 'Incorrect. DNA polymerase can only synthesize DNA in the 5′ → 3′ direction. It never synthesizes 3′ → 5′ on either strand.',
          feedbackVi: 'Chưa chính xác. DNA polymerase chỉ có thể tổng hợp DNA theo chiều 5′ → 3′. Nó không bao giờ tổng hợp 3′ → 5′ trên bất kỳ mạch nào.'
        },
        {
          letter: 'B',
          text: 'Both new strands are synthesized 5′ → 3′; the leading strand is continuous and the lagging strand is discontinuous.',
          textVi: 'Cả hai mạch mới đều được tổng hợp 5′ → 3′; mạch dẫn đầu liên tục và mạch theo sau gián đoạn.',
          feedback: '✓ Correct! Both new strands grow strictly 5′ → 3′. The leading strand extends continuously toward the fork, while the lagging strand forms discontinuous Okazaki fragments away from the fork.',
          feedbackVi: '✓ Chính xác! Cả hai mạch mới đều kéo dài tuyệt đối 5′ → 3′. Mạch dẫn đầu kéo dài liên tục hướng về phía chạc, trong khi mạch theo sau tạo thành các đoạn Okazaki gián đoạn ra xa khỏi chạc.'
        },
        {
          letter: 'C',
          text: 'Okazaki fragments form on both strands because DNA polymerase needs multiple primers.',
          textVi: 'Các đoạn Okazaki hình thành trên cả hai mạch vì DNA polymerase cần nhiều đoạn mồi.',
          feedback: 'Incorrect. Okazaki fragments only form on the lagging strand due to its discontinuous synthesis. The leading strand requires only a single initial primer.',
          feedbackVi: 'Chưa chính xác. Các đoạn Okazaki chỉ hình thành trên mạch theo sau do tổng hợp gián đoạn. Mạch dẫn đầu chỉ cần một đoạn mồi ban đầu.'
        },
        {
          letter: 'D',
          text: 'DNA ligase continuously adds nucleotides to both strands toward the replication fork.',
          textVi: 'DNA ligase liên tục gắn các nucleotide vào cả hai mạch hướng về phía chạc tái bản.',
          feedback: 'Incorrect. DNA polymerase adds complementary nucleotides, not DNA ligase. DNA ligase only seals nicks between adjacent Okazaki fragments.',
          feedbackVi: 'Chưa chính xác. DNA polymerase gắn các nucleotide bổ sung, không phải DNA ligase. DNA ligase chỉ hàn gắn các vết đứt giữa các đoạn Okazaki kế cận.'
        }
      ];

      return `
        <div class="page-container ${topicId ? 'topic-accent-' + topicId : ''} ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : ''}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; ${topicTitle}
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress}% | ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${compactJourneyBarHtml}

          <!-- Review Mode Banner (shown when reviewing completed stage) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('twoStrands', state) : ''}

          <!-- Header row -->
          <div class="two-strands-header-row">
            <div>
              <div class="two-strands-badge">STAGE 4 • TWO STRANDS — TWO STRATEGIES</div>
              <h1 class="two-strands-title">Two Strands — Two Strategies</h1>
              ${isBridge ? '<div class="two-strands-title-vi bridge">Hai mạch — Hai chiến lược: Tổng hợp liên tục và gián đoạn tại chạc tái bản</div>' : ''}
              ${isScaffold ? '<div class="two-strands-title-vi scaffold">Hai mạch — Hai chiến lược sao chép</div>' : ''}
              <div class="two-strands-subtitle">Continuous vs. Discontinuous Synthesis</div>
            </div>
            ${isCompleted ? '<div class="two-strands-complete-pill">STAGE 4 COMPLETED ✓</div>' : ''}
          </div>

          <!-- Key Principle Card (Golden Rule) -->
          <div class="two-strands-key-card card">
            <div class="two-strands-key-header">
              <span>★</span> ${isBridge ? 'MANDATORY SCIENTIFIC PRINCIPLE • NGUYÊN TẮC BẮT BUỘC' : 'MANDATORY SCIENTIFIC PRINCIPLE'}
            </div>
            <div class="two-strands-key-main">
              Both New Strands Are Synthesized Strictly in the 5′ → 3′ Direction
            </div>
            <div class="two-strands-key-desc">
              Because <strong>DNA polymerase can only add nucleotides to a free 3′-OH group</strong>, it moves strictly in the 5′ → 3′ direction. 
              Since the two template strands run in opposite directions (antiparallel), one new strand is synthesized continuously toward the replication fork, 
              while the other must be synthesized discontinuously away from the fork.
              ${isBridge ? '<div class="two-strands-key-desc-vi">Vì <strong>DNA polymerase chỉ có thể gắn nucleotide vào nhóm 3′-OH tự do</strong>, nó di chuyển tuyệt đối theo chiều 5′ → 3′. Do hai mạch khuôn có chiều đối song song, một mạch mới được tổng hợp liên tục hướng về phía chạc tái bản, trong khi mạch kia phải được tổng hợp gián đoạn ra xa khỏi chạc.</div>' : ''}
            </div>
          </div>

          <!-- Diagram Legend / Chú giải -->
          <div class="two-strands-legend-card card">
            <div class="two-strands-legend-title">${isBridge ? 'DIAGRAM LEGEND • CHÚ GIẢI SƠ ĐỒ' : 'DIAGRAM LEGEND'}</div>
            <div class="two-strands-legend-grid">
              <div class="legend-item">
                <span class="legend-swatch swatch-template"></span>
                <div>
                  <div class="legend-label">Template / Parental Strand</div>
                  ${isBridge ? '<div class="legend-sub">Mạch khuôn (xanh đậm)</div>' : (isScaffold ? '<div class="legend-sub">Mạch khuôn</div>' : '')}
                </div>
              </div>
              <div class="legend-item">
                <span class="legend-swatch swatch-new-strand"></span>
                <div>
                  <div class="legend-label">New DNA Strand</div>
                  ${isBridge ? '<div class="legend-sub">Mạch mới tổng hợp (xanh ngọc)</div>' : (isScaffold ? '<div class="legend-sub">Mạch mới</div>' : '')}
                </div>
              </div>
              <div class="legend-item">
                <span class="legend-swatch swatch-primer"></span>
                <div>
                  <div class="legend-label">RNA Primer</div>
                  ${isBridge ? '<div class="legend-sub">Đoạn mồi RNA (cam)</div>' : (isScaffold ? '<div class="legend-sub">Đoạn mồi RNA</div>' : '')}
                </div>
              </div>
              <div class="legend-item">
                <span class="legend-swatch swatch-polymerase"></span>
                <div>
                  <div class="legend-label">DNA Polymerase</div>
                  ${isBridge ? '<div class="legend-sub">Enzyme polymerase (xanh lam)</div>' : (isScaffold ? '<div class="legend-sub">Enzyme polymerase</div>' : '')}
                </div>
              </div>
              <div class="legend-item">
                <span class="legend-swatch swatch-ligase"></span>
                <div>
                  <div class="legend-label">DNA Ligase</div>
                  ${isBridge ? '<div class="legend-sub">Enzyme nối ligase (vàng cam)</div>' : (isScaffold ? '<div class="legend-sub">Enzyme nối ligase</div>' : '')}
                </div>
              </div>
              <div class="legend-item">
                <span class="legend-swatch swatch-helicase"></span>
                <div>
                  <div class="legend-label">Replication Fork / Helicase</div>
                  ${isBridge ? '<div class="legend-sub">Chạc tái bản / Mở xoắn (xanh lá)</div>' : (isScaffold ? '<div class="legend-sub">Chạc tái bản</div>' : '')}
                </div>
              </div>
            </div>
          </div>

          <!-- Side-by-Side Comparison Cards (Desktop) / Vertical Stack (Mobile) -->
          <div class="two-strands-comparison-grid">
            <!-- CARD A: LEADING STRAND -->
            <div class="strand-comparison-card card-leading">
              <div class="strand-card-header">
                <span class="strand-badge-leading">STRAND A • CONTINUOUS</span>
                <h2 class="strand-card-title">Leading Strand</h2>
                ${isBridge ? '<div class="strand-title-vi bridge">Mạch dẫn đầu</div>' : (isScaffold ? '<div class="strand-title-vi scaffold">Mạch dẫn đầu</div>' : '')}
                <div class="strand-card-sub">“New DNA is synthesized continuously 5′ → 3′ toward the replication fork.”</div>
                ${isBridge ? '<div class="strand-card-sub-vi">“Mạch DNA mới được tổng hợp liên tục theo chiều 5′ → 3′ hướng về phía chạc tái bản.”</div>' : ''}
              </div>

              <div class="strand-svg-box">
                ${leadingStrandSvg}
              </div>

              <div class="strand-features-box">
                <div class="strand-features-title">${isBridge ? 'KEY CHARACTERISTICS • ĐẶC ĐIỂM CỐT LÕI' : 'KEY CHARACTERISTICS'}</div>
                <ul class="strand-features-list">
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>Continuous synthesis:</strong> Elongates smoothly without interruption in the exact direction the fork unzips.
                      ${isBridge ? '<div class="strand-feature-vi">Tổng hợp liên tục: Kéo dài không ngắt quãng cùng chiều với hướng mở chạc.</div>' : ''}
                    </div>
                  </li>
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>One initial RNA primer:</strong> Requires only a single primer at the origin to initiate synthesis.
                      ${isBridge ? '<div class="strand-feature-vi">Một đoạn mồi RNA ban đầu: Chỉ cần một mồi duy nhất tại điểm gốc để bắt đầu tổng hợp.</div>' : ''}
                    </div>
                  </li>
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>Toward the replication fork:</strong> DNA polymerase follows right behind helicase as parental strands open.
                      ${isBridge ? '<div class="strand-feature-vi">Hướng về phía chạc: DNA polymerase di chuyển ngay sau helicase khi hai mạch mẹ tách nhau.</div>' : ''}
                    </div>
                  </li>
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>DNA synthesis is always 5′ → 3′:</strong> New nucleotides are added to the growing 3′-OH end.
                      ${isBridge ? '<div class="strand-feature-vi">Chiều tổng hợp luôn là 5′ → 3′: Nucleotide mới luôn được bổ sung vào đầu 3′-OH tự do.</div>' : ''}
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            <!-- CARD B: LAGGING STRAND -->
            <div class="strand-comparison-card card-lagging">
              <div class="strand-card-header">
                <span class="strand-badge-lagging">STRAND B • DISCONTINUOUS</span>
                <h2 class="strand-card-title">Lagging Strand</h2>
                ${isBridge ? '<div class="strand-title-vi bridge">Mạch theo sau</div>' : (isScaffold ? '<div class="strand-title-vi scaffold">Mạch theo sau</div>' : '')}
                <div class="strand-card-sub">“New DNA is synthesized discontinuously as Okazaki fragments. Each fragment is extended 5′ → 3′ away from the replication fork.”</div>
                ${isBridge ? '<div class="strand-card-sub-vi">“Mạch DNA mới được tổng hợp gián đoạn thành các đoạn Okazaki. Mỗi đoạn được kéo dài 5′ → 3′ ra xa khỏi chạc tái bản.”</div>' : ''}
              </div>

              <div class="strand-svg-box">
                ${laggingStrandSvg}
              </div>

              <div class="strand-features-box">
                <div class="strand-features-title">${isBridge ? 'KEY CHARACTERISTICS • ĐẶC ĐIỂM CỐT LÕI' : 'KEY CHARACTERISTICS'}</div>
                <ul class="strand-features-list">
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>Discontinuous synthesis:</strong> Synthesized discontinuously in short Okazaki fragments, each extended 5′ → 3′ away from the replication fork.
                      ${isBridge ? '<div class="strand-feature-vi">Tổng hợp gián đoạn: Tổng hợp ngắt quãng thành các đoạn Okazaki ngắn, mỗi đoạn được kéo dài theo chiều 5′ → 3′ ra xa khỏi chạc tái bản.</div>' : ''}
                    </div>
                  </li>
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>Multiple RNA primers:</strong> Each individual Okazaki fragment requires its own fresh primer to provide a starting 3′-OH.
                      ${isBridge ? '<div class="strand-feature-vi">Nhiều đoạn mồi RNA: Mỗi đoạn Okazaki cần một đoạn mồi riêng để cung cấp đầu 3′-OH khởi đầu.</div>' : ''}
                    </div>
                  </li>
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>Away from the replication fork:</strong> Synthesis points away from the fork, in the direction opposite to helicase unwinding.
                      ${isBridge ? '<div class="strand-feature-vi">Ra xa khỏi chạc tái bản: Hướng tổng hợp đi ra xa khỏi chạc, ngược chiều với hướng mở của helicase.</div>' : ''}
                    </div>
                  </li>
                  <li class="strand-feature-item">
                    <span class="feature-check-icon">✓</span>
                    <div>
                      <strong>DNA ligase joins adjacent completed fragments:</strong> Seals nicks between adjacent completed fragments by forming phosphodiester bonds to create a continuous strand.
                      ${isBridge ? '<div class="strand-feature-vi">DNA ligase nối các đoạn: Hàn gắn các vết đứt giữa các đoạn Okazaki kế cận bằng liên kết phosphodiester để tạo thành mạch liên tục.</div>' : ''}
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <!-- Direct Comparison Table Card -->
          <div class="two-strands-table-card card">
            <div class="two-strands-table-title">${isBridge ? 'STRATEGY COMPARISON • BẢNG SO SÁNH TRỰC DIỆN' : 'STRATEGY COMPARISON'}</div>
            <div class="two-strands-table-wrap">
              <table class="two-strands-table">
                <thead>
                  <tr>
                    <th>${isBridge ? 'Feature (Đặc điểm)' : 'Feature'}</th>
                    <th>${isBridge ? 'Leading Strand (Mạch dẫn đầu)' : 'Leading Strand'}</th>
                    <th>${isBridge ? 'Lagging Strand (Mạch theo sau)' : 'Lagging Strand'}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><strong>Synthesis Pattern</strong>${isBridge ? '<span class="table-vi">Hình thức tổng hợp</span>' : ''}</td>
                    <td>Continuous${isBridge ? '<span class="table-vi">Liên tục</span>' : ''}</td>
                    <td>Discontinuous in Okazaki fragments${isBridge ? '<span class="table-vi">Gián đoạn thành các đoạn Okazaki</span>' : ''}</td>
                  </tr>
                  <tr>
                    <td><strong>Direction Relative to Fork</strong>${isBridge ? '<span class="table-vi">Hướng so với chạc tái bản</span>' : ''}</td>
                    <td>Toward the replication fork${isBridge ? '<span class="table-vi">Cùng chiều mở chạc</span>' : ''}</td>
                    <td>Away from the replication fork${isBridge ? '<span class="table-vi">Ngược chiều mở chạc</span>' : ''}</td>
                  </tr>
                  <tr>
                    <td><strong>Chemical Synthesis Direction</strong>${isBridge ? '<span class="table-vi">Chiều tổng hợp hóa học</span>' : ''}</td>
                    <td>Strictly 5′ → 3′${isBridge ? '<span class="table-vi">Tuyệt đối theo chiều 5′ → 3′</span>' : ''}</td>
                    <td>Strictly 5′ → 3′ (per fragment)${isBridge ? '<span class="table-vi">Tuyệt đối theo chiều 5′ → 3′ (từng đoạn)</span>' : ''}</td>
                  </tr>
                  <tr>
                    <td><strong>RNA Primers Required</strong>${isBridge ? '<span class="table-vi">Số đoạn mồi RNA cần thiết</span>' : ''}</td>
                    <td>Only 1 initial primer${isBridge ? '<span class="table-vi">Chỉ 1 đoạn mồi ban đầu</span>' : ''}</td>
                    <td>Multiple primers (one per Okazaki fragment)${isBridge ? '<span class="table-vi">Nhiều đoạn mồi (1 cho mỗi đoạn Okazaki)</span>' : ''}</td>
                  </tr>
                  <tr>
                    <td><strong>Okazaki Fragments</strong>${isBridge ? '<span class="table-vi">Đoạn Okazaki</span>' : ''}</td>
                    <td>None${isBridge ? '<span class="table-vi">Không có</span>' : ''}</td>
                    <td>Present (synthesized and joined)${isBridge ? '<span class="table-vi">Có (được tổng hợp và nối lại)</span>' : ''}</td>
                  </tr>
                  <tr>
                    <td><strong>DNA Ligase Role</strong>${isBridge ? '<span class="table-vi">Vai trò của DNA ligase</span>' : ''}</td>
                    <td>Minimal (at circular end/origin)${isBridge ? '<span class="table-vi">Tối thiểu (tại điểm kết thúc/khởi đầu)</span>' : ''}</td>
                    <td>Essential to seal nicks between adjacent completed fragments${isBridge ? '<span class="table-vi">Thiết yếu để hàn gắn vết đứt giữa các đoạn kế cận</span>' : ''}</td>
                  </tr>
                  <tr>
                    <td><strong>Template Orientation into Fork</strong>${isBridge ? '<span class="table-vi">Chiều mạch khuôn hướng vào chạc</span>' : ''}</td>
                    <td>3′ → 5′ into the fork${isBridge ? '<span class="table-vi">3′ → 5′ hướng vào chạc</span>' : ''}</td>
                    <td>5′ → 3′ into the fork${isBridge ? '<span class="table-vi">5′ → 3′ hướng vào chạc</span>' : ''}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <!-- Bottom Grid: Misconceptions + Quick Check + Next Stage CTA -->
          <div class="two-strands-bottom-grid">
            <!-- Left Column: Common Misconceptions -->
            <div class="two-strands-bottom-col">
              <div class="card" style="padding: 20px;">
                <div class="sidebar-card-title">${isBridge ? 'COMMON MISCONCEPTIONS • CÁC HIỂU LẦM THƯỜNG GẶP' : 'COMMON MISCONCEPTIONS'}</div>
                <div class="misconception-item">
                  <div class="misconception-claim">
                    <span class="misconception-x">✕</span>
                    <span>“The lagging strand is synthesized in the 3′ → 5′ direction.”</span>
                  </div>
                  <div class="misconception-fact">
                    <span class="fact-tag">Scientific Fact:</span> DNA polymerase NEVER synthesizes 3′ → 5′. Both strands are synthesized strictly 5′ → 3′. The lagging strand moves away from the fork precisely so it can grow 5′ → 3′.
                  </div>
                  ${isBridge ? '<div class="misconception-vi"><span class="fact-tag">Sự thật:</span> DNA polymerase KHÔNG BAO GIỜ tổng hợp 3′ → 5′. Cả hai mạch đều được tổng hợp tuyệt đối 5′ → 3′. Mạch theo sau tổng hợp ra xa khỏi chạc chính là để đảm bảo chiều 5′ → 3′.</div>' : ''}
                </div>
                <div class="misconception-item">
                  <div class="misconception-claim">
                    <span class="misconception-x">✕</span>
                    <span>“Okazaki fragments are found on both new strands.”</span>
                  </div>
                  <div class="misconception-fact">
                    <span class="fact-tag">Scientific Fact:</span> Okazaki fragments only form on the lagging strand due to discontinuous synthesis. The leading strand is completely continuous.
                  </div>
                  ${isBridge ? '<div class="misconception-vi"><span class="fact-tag">Sự thật:</span> Các đoạn Okazaki chỉ hình thành trên mạch theo sau do tổng hợp gián đoạn. Mạch dẫn đầu hoàn toàn liên tục.</div>' : ''}
                </div>
                <div class="misconception-item">
                  <div class="misconception-claim">
                    <span class="misconception-x">✕</span>
                    <span>“DNA ligase builds new DNA by adding nucleotides.”</span>
                  </div>
                  <div class="misconception-fact">
                    <span class="fact-tag">Scientific Fact:</span> DNA polymerase adds nucleotides. DNA ligase only seals nicks in the sugar-phosphate backbone by forming phosphodiester bonds.
                  </div>
                  ${isBridge ? '<div class="misconception-vi"><span class="fact-tag">Sự thật:</span> DNA polymerase mới là enzyme gắn nucleotide. DNA ligase chỉ hàn gắn các vết đứt trên khung đường-phosphate bằng cách tạo liên kết phosphodiester.</div>' : ''}
                </div>
              </div>
            </div>

            <!-- Right Column: Quick Check & CTA -->
            <div class="two-strands-bottom-col">
              <!-- Quick Check Card -->
              <div class="card" style="padding: 20px;">
                <div class="sidebar-card-title">${isBridge ? 'QUICK CHECK • KIỂM TRA HIỂU BIẾT' : 'QUICK CHECK'}</div>
                <div class="quick-check-question">
                  Which statement accurately describes synthesis on the two DNA template strands?
                </div>
                ${isBridge ? '<div class="quick-check-question-vi">Khẳng định nào sau đây mô tả chính xác quá trình tổng hợp trên hai mạch khuôn DNA?</div>' : ''}
                <div class="quick-check-options">
                  ${options.map((opt, idx) => {
                    let optClass = 'two-strands-opt';
                    if (answer !== null && answer === idx) {
                      optClass += idx === 1 ? ' selected correct' : ' selected incorrect';
                    }
                    return `
                      <button type="button" class="${optClass}" data-opt="${idx}">
                        <span class="opt-letter">${opt.letter}.</span>
                        <span>
                          <span>${opt.text}</span>
                          ${isBridge && opt.textVi ? `<span class="opt-text-vi">(${opt.textVi})</span>` : ''}
                        </span>
                      </button>
                    `;
                  }).join('')}
                </div>

                ${answer !== null ? `
                  <div class="quick-check-feedback ${isCorrect ? 'correct' : 'incorrect'}">
                    ${options[answer].feedback}
                    ${isBridge && options[answer].feedbackVi ? `<div class="quick-check-feedback-vi">${options[answer].feedbackVi}</div>` : ''}
                  </div>
                ` : ''}
              </div>

              <!-- Next Stage CTA Card -->
              <div class="card unzip-cta-card ${isCompleted ? 'is-complete' : ''}" style="padding: 20px;">
                ${isCompleted ? `
                  <div class="unzip-next-stage-label">${isBridge ? 'COMING NEXT: Visual Lab (Phòng thí nghiệm ảo)' : 'COMING NEXT: Visual Lab'}</div>
                  <a href="#/dna-replication/visual-lab" class="btn btn-primary btn-block" id="btn-build-fork" style="text-align: center;">
                    BUILD THE REPLICATION FORK →
                  </a>
                  ${window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('twoStrands', state) : ''}
                ` : `
                  <div class="unzip-requirements-status">
                    <div class="unzip-req-note">${isBridge ? 'Trả lời đúng câu hỏi Quick Check để tiếp tục sang Bước 5.' : 'Answer the Quick Check question correctly to advance to Stage 5.'}</div>
                    <div class="unzip-req-pills">
                      <span class="unzip-req-pill ${isCorrect ? 'done' : ''}">
                        Quick Check: ${isCorrect ? '✓ Correct' : 'Pending'}
                      </span>
                    </div>
                  </div>
                  <button type="button" class="btn btn-primary btn-block" disabled style="opacity: 0.55; cursor: not-allowed; text-align: center;">
                    BUILD THE REPLICATION FORK →
                  </button>
                `}
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 08: VISUAL LAB (Stage 5)
    renderVisualLab: function(feedbackMsg, feedbackType, selectedCompId) {
      // Resolve target topic from argument or current route
      var targetTopicId = 'dna-replication';
      if (typeof feedbackMsg === 'string' && feedbackMsg.length > 0 && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(feedbackMsg)) {
        targetTopicId = feedbackMsg;
      } else if (typeof window !== 'undefined' && window.location && window.location.hash) {
        var hashMatch = window.location.hash.match(/^#\/([a-z0-9-]+)\/(?:visual-lab|lab)/i);
        if (hashMatch && hashMatch[1] && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(hashMatch[1])) {
          targetTopicId = hashMatch[1];
        }
      }

      if (targetTopicId !== 'dna-replication') {
        var labWorkspaceContent = (window.BioBridgeTopicShell && typeof window.BioBridgeTopicShell.renderDefaultVisualLabWorkspace === 'function')
          ? window.BioBridgeTopicShell.renderDefaultVisualLabWorkspace(targetTopicId)
          : '';
        return (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderTopicVisualLab === 'function')
          ? window.BioBridgeComponents.renderTopicVisualLab(targetTopicId, labWorkspaceContent)
          : labWorkspaceContent;
      }

      if (window.BioBridgeVisualLabUI && window.BioBridgeVisualLabState && window.BioBridgeDNAVisualLabConfig && window.BioBridgeDNAVisualLabScene) {
        const stateMgr = window.BioBridgeVisualLabState;
        stateMgr.init('dna-replication', window.BioBridgeDNAVisualLabConfig);
        const state = stateMgr.getState();
        const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
          ? window.LearningModeEngine.getCurrentMode()
          : ((state && state.learningMode) || 'bridge');
        const sceneHtml = window.BioBridgeDNAVisualLabScene.render(state, window.BioBridgeDNAVisualLabConfig, currentMode);
        return window.BioBridgeVisualLabUI.render(state, window.BioBridgeDNAVisualLabConfig, sceneHtml, currentMode);
      }

      const data = window.BIOBRIDGE_DATA;
      const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
      const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
        ? window.LearningModeEngine.getCurrentMode()
        : ((state && state.learningMode) || 'bridge');
      const isBridge = currentMode === 'bridge';
      const isScaffold = currentMode === 'scaffold';
      const isImmersion = currentMode === 'immersion';

      const placed = state.visualLabPlaced || {
        helicase: false,
        leadingStrand: false,
        laggingStrand: false,
        rnaPrimer: false,
        dnaPolymerase: false,
        okazakiFragment: false,
        dnaLigase: false
      };
      const templatesIdentified = state.visualLabTemplatesIdentified || (placed.leadingStrand && placed.laggingStrand);
      const isCompleted = (state.completedStages && state.completedStages.indexOf('visualLab') !== -1) || state.visualLabCompleted;

      // 5 Mission Tasks (derived from BIOBRIDGE_DATA.visualLab.missions)
      const missionsDef = (data.visualLab && data.visualLab.missions) || [
        { id: 1, title: "Open the DNA", titleVi: "Mở xoắn DNA", desc: "Helicase unwinds the double helix at the fork.", descVi: "Helicase tháo xoắn và tách mạch kép tại chạc tái bản.", condition: "helicase" },
        { id: 2, title: "Identify the template strands", titleVi: "Xác định các mạch khuôn", desc: "Upper 3′ → 5′ and lower 5′ → 3′ templates.", descVi: "Mạch khuôn trên 3′ → 5′ và mạch khuôn dưới 5′ → 3′.", condition: "templates" },
        { id: 3, title: "Build the leading strand", titleVi: "Xây dựng mạch dẫn đầu", desc: "Continuous 5′ → 3′ synthesis toward fork.", descVi: "Tổng hợp liên tục theo chiều 5′ → 3′ hướng vào chạc.", condition: "leadingStrand" },
        { id: 4, title: "Build the lagging strand", titleVi: "Xây dựng mạch theo sau", desc: "Discontinuous Okazaki fragments away from fork.", descVi: "Tổng hợp gián đoạn thành các đoạn Okazaki rời xa chạc.", condition: "laggingAndOkazaki" },
        { id: 5, title: "Join the fragments", titleVi: "Nối các đoạn Okazaki", desc: "DNA Ligase seals nicks between completed fragments.", descVi: "DNA Ligase hàn gắn các đoạn hoàn chỉnh liền kề.", condition: "dnaLigase" }
      ];
      const missionTasks = missionsDef.map(m => {
        let isDone = false;
        if (m.condition === 'helicase' || m.id === 1) isDone = !!placed.helicase;
        else if (m.condition === 'templates' || m.id === 2) isDone = !!templatesIdentified || (!!placed.leadingStrand && !!placed.laggingStrand);
        else if (m.condition === 'leadingStrand' || m.id === 3) isDone = !!placed.leadingStrand;
        else if (m.condition === 'laggingAndOkazaki' || m.id === 4) isDone = !!placed.laggingStrand && !!placed.okazakiFragment;
        else if (m.condition === 'dnaLigase' || m.id === 5) isDone = !!placed.dnaLigase;
        return {
          id: m.id,
          title: m.title,
          titleVi: m.titleVi,
          desc: m.desc,
          descVi: m.descVi,
          done: isDone
        };
      });
      const missionCount = missionTasks.filter(t => t.done).length;

      // 6 Science Checklist Rules (derived from BIOBRIDGE_DATA.visualLab.scienceChecklist)
      const checklistDefs = (data.visualLab && data.visualLab.scienceChecklist) || [
        { id: 1, text: "Helicase is positioned at the replication fork.", textVi: "Helicase nằm tại vị trí chạc tái bản.", condition: "helicase" },
        { id: 2, text: "The leading strand is synthesized continuously.", textVi: "Mạch dẫn đầu được tổng hợp liên tục.", condition: "leadingStrand" },
        { id: 3, text: "The lagging strand is synthesized discontinuously as Okazaki fragments.", textVi: "Mạch theo sau được tổng hợp gián đoạn thành các đoạn Okazaki.", condition: "laggingAndOkazaki" },
        { id: 4, text: "RNA primers begin new DNA synthesis.", textVi: "Đoạn mồi RNA khởi đầu quá trình tổng hợp DNA mới.", condition: "rnaPrimer" },
        { id: 5, text: "DNA ligase joins adjacent completed fragments.", textVi: "DNA ligase nối liền các đoạn hoàn chỉnh liền kề.", condition: "dnaLigase" },
        { id: 6, text: "Both new DNA strands are synthesized 5′ → 3′.", textVi: "Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.", condition: "bothStrands" }
      ];
      const checklistItems = checklistDefs.map(c => {
        let isDone = false;
        if (c.condition === 'helicase' || c.id === 1) isDone = !!placed.helicase;
        else if (c.condition === 'leadingStrand' || c.id === 2) isDone = !!placed.leadingStrand;
        else if (c.condition === 'laggingAndOkazaki' || c.id === 3) isDone = !!placed.laggingStrand && !!placed.okazakiFragment;
        else if (c.condition === 'rnaPrimer' || c.id === 4) isDone = !!placed.rnaPrimer;
        else if (c.condition === 'dnaLigase' || c.id === 5) isDone = !!placed.dnaLigase;
        else if (c.condition === 'bothStrands' || c.id === 6) isDone = !!placed.leadingStrand && !!placed.laggingStrand;
        return {
          id: c.id,
          text: c.text,
          textVi: c.textVi,
          done: isDone
        };
      });
      const checklistCount = checklistItems.filter(t => t.done).length;

      const components = data.visualLab.components || [];

      // Active step tracking (1 to 5)
      let activeStep = window.BioBridgeViews.activeLabStep;
      if (!activeStep) {
        if (!placed.helicase) activeStep = 1;
        else if (!templatesIdentified) activeStep = 2;
        else if (!placed.leadingStrand) activeStep = 3;
        else if (!placed.laggingStrand || !placed.okazakiFragment || !placed.rnaPrimer) activeStep = 4;
        else activeStep = 5;
        window.BioBridgeViews.activeLabStep = activeStep;
      }
      const zoomLevel = window.BioBridgeViews.labZoomLevel || 100;
      const legendCollapsed = window.BioBridgeViews.legendCollapsed !== false;
      const showStepHint = !!window.BioBridgeViews.showStepHint;

      const steps = [
        {
          id: 1,
          name: "Open DNA",
          nameVi: "Mở xoắn DNA",
          targetComp: "helicase",
          targetZone: "zone-fork",
          goal: "Place Helicase at the replication fork to unwind parental DNA.",
          goalVi: "Đặt Helicase tại chạc tái bản để tháo xoắn DNA kép.",
          action: "Select Helicase from the Toolbox and drop it on the fork junction.",
          actionVi: "Chọn Helicase từ Toolbox và đặt vào vị trí chạc chữ Y.",
          hint: "Helicase unwinds the double helix by breaking hydrogen bonds between base pairs.",
          hintVi: "Helicase phá vỡ liên kết hydrogen giữa các cặp base để mở xoắn mạch kép tại chạc tái bản.",
          isDone: !!placed.helicase
        },
        {
          id: 2,
          name: "Identify Templates",
          nameVi: "Xác định mạch khuôn",
          targetComp: null,
          targetZone: "zone-templates",
          goal: "Identify antiparallel template strands (Upper: 3′ → 5′; Lower: 5′ → 3′).",
          goalVi: "Xác định hai mạch khuôn đối song (Mạch trên: 3′ → 5′; Mạch dưới: 5′ → 3′).",
          action: "Click 'Identify Template Strands' button in the workspace.",
          actionVi: "Nhấp nút 'Xác định mạch khuôn' trong vùng làm việc.",
          hint: "The replication machinery reads parental strands to direct 5′ → 3′ synthesis.",
          hintVi: "Bộ máy tái bản đọc mạch khuôn theo chiều 3′ → 5′ để định hướng tổng hợp mạch mới 5′ → 3′.",
          isDone: !!templatesIdentified
        },
        {
          id: 3,
          name: "Leading Strand",
          nameVi: "Mạch dẫn đầu",
          targetComp: "leadingStrand",
          targetZone: "zone-leading",
          goal: "Build continuous leading strand moving 5′ → 3′ toward the fork.",
          goalVi: "Xây dựng mạch dẫn đầu tổng hợp liên tục 5′ → 3′ hướng vào chạc tái bản.",
          action: "Place Leading Strand on the upper 3′ → 5′ template zone.",
          actionVi: "Đặt Leading Strand vào vùng mạch khuôn trên 3′ → 5′.",
          hint: "Synthesized continuously toward the fork because the template runs 3′ → 5′ into the fork.",
          hintVi: "Tổng hợp liên tục hướng vào chạc vì mạch khuôn chạy theo chiều 3′ → 5′ vào trong chạc.",
          isDone: !!placed.leadingStrand
        },
        {
          id: 4,
          name: "Lagging Strand",
          nameVi: "Mạch theo sau",
          targetComp: "laggingStrand",
          targetZone: "zone-lagging",
          goal: "Synthesize discontinuous Okazaki fragments moving 5′ → 3′ away from the fork.",
          goalVi: "Tổng hợp gián đoạn thành các đoạn Okazaki 5′ → 3′ rời xa chạc tái bản.",
          action: "Place Lagging Strand, Okazaki Fragments, and RNA Primers on the lower template.",
          actionVi: "Đặt Lagging Strand, Okazaki Fragments và RNA Primer vào mạch khuôn dưới.",
          hint: "Synthesized discontinuously away from the fork in short Okazaki fragments started by RNA primers.",
          hintVi: "Tổng hợp gián đoạn ngược chiều chạc thành các đoạn Okazaki, mỗi đoạn mở đầu bằng một đoạn mồi RNA.",
          isDone: !!placed.laggingStrand && !!placed.okazakiFragment
        },
        {
          id: 5,
          name: "Join & Check",
          nameVi: "Nối ligase & Kiểm tra",
          targetComp: "dnaLigase",
          targetZone: "zone-ligase",
          goal: "Seal nicks between Okazaki fragments with DNA Ligase, then verify model.",
          goalVi: "Hàn gắn các đoạn Okazaki bằng DNA Ligase rồi kiểm tra toàn bộ mô hình.",
          action: "Place DNA Ligase on the fragment nick, then click 'CHECK MODEL'.",
          actionVi: "Đặt DNA Ligase vào vị trí nối giữa hai đoạn Okazaki rồi nhấp 'CHECK MODEL'.",
          hint: "DNA Ligase forms phosphodiester bonds to covalently seal gaps in the sugar-phosphate backbone.",
          hintVi: "DNA Ligase tạo liên kết phosphodiester hàn gắn các vết đứt trên khung đường-phosphate.",
          isDone: !!placed.dnaLigase && !!isCompleted
        }
      ];

      const currStepDef = steps.find(s => s.id === activeStep) || steps[0];
      const showProgressModal = !!window.BioBridgeViews.showProgressModal;
      const isFullscreen = !!window.BioBridgeViews.isLabFullscreen;

      // Context tools for current step (Step 27E17)
      let stepTools = [];
      let contextToolHint = "Drag tool into the workspace or click to select.";
      if (activeStep === 1) {
        stepTools = components.filter(c => c.id === 'helicase');
        contextToolHint = isBridge ? "Helicase mở xoắn tại chạc tái bản." : "Helicase unwinds parental duplex at fork.";
      } else if (activeStep === 2) {
        stepTools = [];
        contextToolHint = isBridge ? "Xác định mạch khuôn trên 3′→5′ và dưới 5′→3′." : "Identify Upper 3′→5′ and Lower 5′→3′ templates.";
      } else if (activeStep === 3) {
        stepTools = components.filter(c => c.id === 'leadingStrand' || c.id === 'rnaPrimer' || c.id === 'dnaPolymerase');
        contextToolHint = isBridge ? "Tổng hợp liên tục 5′ → 3′ hướng vào chạc." : "Continuous synthesis 5′ → 3′ toward fork.";
      } else if (activeStep === 4) {
        stepTools = components.filter(c => c.id === 'laggingStrand' || c.id === 'okazakiFragment' || c.id === 'rnaPrimer' || c.id === 'dnaPolymerase');
        contextToolHint = isBridge ? "Tổng hợp gián đoạn 5′ → 3′ rời xa chạc." : "Discontinuous synthesis 5′ → 3′ away from fork.";
      } else if (activeStep === 5) {
        stepTools = components.filter(c => c.id === 'dnaLigase');
        contextToolHint = isBridge ? "Hàn gắn các đoạn Okazaki liền kề." : "Seals nicks between completed fragments.";
      }
      const contextTools = stepTools;

      // Step target drop zones
      const isHelicaseTarget = activeStep === 1;
      const isLeadingTarget = activeStep === 3;
      const isLaggingTarget = activeStep === 4;
      const isPolymeraseTarget = activeStep === 3 || activeStep === 4;
      const isLigaseTarget = activeStep === 5;

      // SVG Replication Fork construction
      const svgDiagram = `
        <svg viewBox="0 0 940 430" class="replication-fork-svg" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <marker id="arrow-green" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#1F6B3B"/>
            </marker>
            <marker id="arrow-teal-right" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0D9488"/>
            </marker>
            <marker id="arrow-teal-left" viewBox="0 0 10 10" refX="4" refY="5" markerWidth="6" markerHeight="6" orient="auto">
              <path d="M 10 1 L 0 5 L 10 9 z" fill="#0D9488"/>
            </marker>
            <linearGradient id="grad-helicase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#166534"/>
              <stop offset="100%" stop-color="#1F6B3B"/>
            </linearGradient>
            <linearGradient id="grad-polymerase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#2563EB"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>
            <linearGradient id="grad-ligase" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#F59E0B"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>
          </defs>

          <!-- Subtle Background Frame -->
          <rect x="5" y="5" width="930" height="420" rx="14" fill="#FAFCFB" stroke="#E2E8F0" stroke-width="1.2"/>

          <!-- Fork Movement Direction Indicator -->
          <g transform="translate(370, 26)">
            <rect x="-10" y="-14" width="200" height="24" rx="12" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="1.2"/>
            <line x1="12" y1="-2" x2="165" y2="-2" stroke="#1F6B3B" stroke-width="2.5" marker-end="url(#arrow-green)"/>
            <text x="88" y="-18" font-size="10" font-weight="800" fill="#1F6B3B" text-anchor="middle" letter-spacing="0.5">${isBridge ? 'FORK MOVEMENT • CHIỀU MỞ CHẠC' : 'FORK MOVEMENT ➔➔'}</text>
          </g>

          <!-- Hydrogen Bonds / Guide ticks before separation -->
          <g stroke="#CBD5E1" stroke-width="1.5" stroke-linecap="round">
            <line x1="100" y1="108" x2="100" y2="128"/>
            <line x1="150" y1="108" x2="150" y2="128"/>
            <line x1="200" y1="108" x2="200" y2="128"/>
            <line x1="250" y1="108" x2="250" y2="128"/>
            <line x1="300" y1="108" x2="300" y2="128"/>
            <line x1="350" y1="108" x2="350" y2="128"/>
            <line x1="400" y1="108" x2="400" y2="128"/>
            <line x1="450" y1="108" x2="450" y2="128"/>
            <line x1="500" y1="108" x2="500" y2="128"/>

            <line x1="100" y1="292" x2="100" y2="312"/>
            <line x1="150" y1="292" x2="150" y2="312"/>
            <line x1="200" y1="292" x2="200" y2="312"/>
            <line x1="250" y1="292" x2="250" y2="312"/>
            <line x1="300" y1="292" x2="300" y2="312"/>
            <line x1="350" y1="292" x2="350" y2="312"/>
            <line x1="400" y1="292" x2="400" y2="312"/>
            <line x1="450" y1="292" x2="450" y2="312"/>
            <line x1="500" y1="292" x2="500" y2="312"/>
          </g>

          <!-- Upper Template Strand (Parental Strand, 3′ → 5′ into fork) -->
          <g class="strand-group template-upper">
            <!-- 3′ Left End Badge -->
            <rect x="34" y="93" width="34" height="24" rx="6" fill="#1F6B3B"/>
            <text x="51" y="110" fill="#FFFFFF" font-weight="800" font-size="13" text-anchor="middle">3′</text>

            <!-- Template Line -->
            <path d="M 72 105 L 530 105 Q 585 105 628 190" stroke="#1F6B3B" stroke-width="4.5" fill="none" stroke-linecap="round"/>

            <text x="290" y="88" fill="#1F6B3B" font-size="11" font-weight="800" text-anchor="middle">${isBridge ? 'Upper Template Strand (Mạch khuôn trên: 3′ → 5′)' : 'Upper Template Strand (3′ → 5′)'}</text>
          </g>

          <!-- Lower Template Strand (Parental Strand, 5′ → 3′ into fork) -->
          <g class="strand-group template-lower">
            <!-- 5′ Left End Badge -->
            <rect x="34" y="303" width="34" height="24" rx="6" fill="#1F6B3B"/>
            <text x="51" y="320" fill="#FFFFFF" font-weight="800" font-size="13" text-anchor="middle">5′</text>

            <!-- Template Line -->
            <path d="M 72 315 L 530 315 Q 585 315 628 220" stroke="#1F6B3B" stroke-width="4.5" fill="none" stroke-linecap="round"/>

            <text x="290" y="340" fill="#1F6B3B" font-size="11" font-weight="800" text-anchor="middle">${isBridge ? 'Lower Template Strand (Mạch khuôn dưới: 5′ → 3′)' : 'Lower Template Strand (5′ → 3′)'}</text>
          </g>

          <!-- Unreplicated Parental Double Helix (Right of Fork) -->
          <g class="parental-double-helix">
            <!-- Base pair rungs -->
            <g stroke="#CBD5E1" stroke-width="2" stroke-linecap="round">
              <line x1="680" y1="194" x2="680" y2="216"/>
              <line x1="710" y1="198" x2="710" y2="212"/>
              <line x1="740" y1="195" x2="740" y2="215"/>
              <line x1="770" y1="198" x2="770" y2="212"/>
              <line x1="800" y1="195" x2="800" y2="215"/>
              <line x1="830" y1="198" x2="830" y2="212"/>
              <line x1="860" y1="195" x2="860" y2="215"/>
            </g>

            <!-- Helical wave paths -->
            <path d="M 628 190 Q 660 170 700 205 T 780 205 T 860 205 L 880 195" stroke="#1F6B3B" stroke-width="4.5" fill="none" stroke-linecap="round"/>
            <path d="M 628 220 Q 660 240 700 205 T 780 205 T 860 205 L 880 215" stroke="#1F6B3B" stroke-width="4.5" fill="none" stroke-linecap="round"/>

            <!-- Right End Badges for Parental Strands -->
            <rect x="888" y="184" width="30" height="20" rx="4" fill="#1F6B3B"/>
            <text x="903" y="198" fill="#FFF" font-size="11" font-weight="800" text-anchor="middle">5′</text>

            <rect x="888" y="210" width="30" height="20" rx="4" fill="#1F6B3B"/>
            <text x="903" y="224" fill="#FFF" font-size="11" font-weight="800" text-anchor="middle">3′</text>

            <text x="770" y="246" font-size="11" font-weight="700" fill="#46515A" text-anchor="middle">Unreplicated Parental DNA</text>
            ${isBridge ? '<text x="770" y="260" font-size="10" font-weight="500" fill="#707B82" text-anchor="middle">(DNA mẹ chưa nhân đôi)</text>' : ''}
          </g>

          <!-- ================= TARGET ZONES & PLACED COMPONENTS ================= -->

          <!-- 1. HELICASE ZONE (Replication Fork Junction) -->
          ${placed.helicase ? `
            <!-- Placed Helicase -->
            <g class="placed-helicase" transform="translate(630, 205)">
              <circle cx="0" cy="0" r="32" fill="url(#grad-helicase)" stroke="#14532D" stroke-width="2.5" filter="drop-shadow(0 2px 5px rgba(0,0,0,0.15))"/>
              <!-- Hexagonal / unwinding core -->
              <polygon points="0,-18 16,-9 16,9 0,18 -16,9 -16,-9" fill="#15803D" stroke="#FFFFFF" stroke-width="1.5"/>
              <circle cx="0" cy="0" r="7" fill="#FFFFFF"/>
              <!-- Wedge unwinding indicator -->
              <path d="M -8 -4 L -2 0 L -8 4" stroke="#14532D" stroke-width="2" fill="none"/>
              <text x="0" y="44" font-size="10" font-weight="800" fill="#166534" text-anchor="middle">HELICASE ✓</text>
              <text x="0" y="56" font-size="9" font-weight="600" fill="#46515A" text-anchor="middle">${isBridge ? 'Mở xoắn tại chạc' : 'Unwinds at fork'}</text>
            </g>
          ` : `
            <!-- Helicase Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'helicase' ? 'target-hint' : ''} ${isHelicaseTarget ? 'active-step-target' : ''}" data-zone="zone-fork" tabindex="0" role="button" aria-label="Drop Helicase here">
              <circle cx="630" cy="205" r="32" fill="#EDF6EC" stroke="#1F6B3B" stroke-width="2.5" stroke-dasharray="5,4"/>
              <text x="630" y="196" font-size="18" text-anchor="middle">⚡</text>
              <text x="630" y="212" font-size="9.5" font-weight="800" fill="#166534" text-anchor="middle">🎯 PLACE HELICASE</text>
              <text x="630" y="226" font-size="8.5" font-weight="700" fill="#1F6B3B" text-anchor="middle">(Replication Fork)</text>
            </g>
          `}

          <!-- 2. LEADING STRAND ZONE (Upper New Strand) -->
          ${placed.leadingStrand ? `
            <!-- Placed Leading Strand -->
            <g class="placed-leading-strand">
              <!-- Left 5′ Badge -->
              <rect x="75" y="126" width="30" height="22" rx="5" fill="#0D9488"/>
              <text x="90" y="141" fill="#FFFFFF" font-weight="800" font-size="11" text-anchor="middle">5′</text>

              <!-- Continuous new strand line toward fork -->
              <line x1="110" y1="137" x2="510" y2="137" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round" marker-end="url(#arrow-teal-right)"/>

              <!-- Right 3′ Growing End Badge -->
              <rect x="515" y="126" width="30" height="22" rx="5" fill="#0D9488"/>
              <text x="530" y="141" fill="#FFFFFF" font-weight="800" font-size="11" text-anchor="middle">3′</text>

              <text x="310" y="127" font-size="11" font-weight="800" fill="#0D9488" text-anchor="middle">${isBridge ? 'LEADING STRAND (Liên tục: 5′ → 3′ hướng vào chạc) ✓' : 'LEADING STRAND (Continuous: 5′ → 3′ toward fork) ✓'}</text>
            </g>
          ` : `
            <!-- Leading Strand Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'leadingStrand' ? 'target-hint' : ''} ${isLeadingTarget ? 'active-step-target' : ''}" data-zone="zone-leading" tabindex="0" role="button" aria-label="Drop Leading Strand here">
              <rect x="110" y="124" width="410" height="26" rx="6" fill="#F0FDFA" stroke="#0D9488" stroke-width="2.5" stroke-dasharray="6,4"/>
              <text x="315" y="141" font-size="11" font-weight="800" fill="#0D9488" text-anchor="middle">🎯 PLACE LEADING STRAND (Continuous 5′ → 3′ toward fork)</text>
            </g>
          `}

          <!-- 3. LAGGING STRAND REGION & OKAZAKI FRAGMENTS ZONE -->
          ${placed.laggingStrand ? `
            <!-- Placed Lagging Strand Region -->
            <g class="placed-lagging-strand">
              <text x="310" y="260" font-size="11" font-weight="800" fill="#0D9488" text-anchor="middle">${isBridge ? 'LAGGING STRAND (Gián đoạn: 5′ → 3′ ngược chiều mở chạc) ✓' : 'LAGGING STRAND (Discontinuous: 5′ → 3′ away from fork) ✓'}</text>
            </g>
          ` : `
            <!-- Lagging Strand Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'laggingStrand' ? 'target-hint' : ''} ${isLaggingTarget ? 'active-step-target' : ''}" data-zone="zone-lagging" tabindex="0" role="button" aria-label="Drop Lagging Strand here">
              <rect x="110" y="268" width="440" height="26" rx="6" fill="#F0FDFA" stroke="#0D9488" stroke-width="2.5" stroke-dasharray="6,4"/>
              <text x="330" y="285" font-size="11" font-weight="800" fill="#0D9488" text-anchor="middle">🎯 PLACE LAGGING STRAND (Discontinuous away from fork)</text>
            </g>
          `}

          <!-- 4. OKAZAKI FRAGMENTS ON LAGGING STRAND -->
          ${placed.okazakiFragment ? `
            <!-- Placed Okazaki Fragments -->
            <g class="placed-okazaki-fragments">
              <!-- Fragment 1 (Left / Older) -->
              <g class="fragment-1">
                <line x1="250" y1="281" x2="115" y2="281" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round" marker-end="url(#arrow-teal-left)"/>
                <rect x="80" y="270" width="30" height="22" rx="5" fill="#0D9488"/>
                <text x="95" y="285" fill="#FFFFFF" font-weight="800" font-size="11" text-anchor="middle">3′</text>
                <text x="180" y="299" font-size="10" font-weight="700" fill="#0D9488" text-anchor="middle">Okazaki Fragment 1</text>
              </g>

              <!-- Fragment 2 (Center / Newer) -->
              <g class="fragment-2">
                <line x1="410" y1="281" x2="285" y2="281" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round" marker-end="url(#arrow-teal-left)"/>
                <rect x="255" y="270" width="26" height="22" rx="4" fill="#0D9488"/>
                <text x="268" y="285" fill="#FFFFFF" font-weight="800" font-size="10" text-anchor="middle">3′</text>
                <text x="345" y="299" font-size="10" font-weight="700" fill="#0D9488" text-anchor="middle">Okazaki Fragment 2</text>
              </g>

              <!-- Fragment 3 (Newest near fork) -->
              <g class="fragment-3">
                <line x1="530" y1="281" x2="450" y2="281" stroke="#0D9488" stroke-width="4.5" stroke-linecap="round" marker-end="url(#arrow-teal-left)"/>
                <text x="490" y="299" font-size="9" font-weight="700" fill="#0D9488" text-anchor="middle">Fragment 3 (Newest)</text>
              </g>
            </g>
          ` : `
            <!-- Okazaki Fragments Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'okazakiFragment' ? 'target-hint' : ''} ${isLaggingTarget ? 'active-step-target' : ''}" data-zone="zone-okazaki" tabindex="0" role="button" aria-label="Drop Okazaki Fragment here">
              <rect x="120" y="268" width="130" height="24" rx="4" fill="#F8FAFC" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3"/>
              <rect x="280" y="268" width="130" height="24" rx="4" fill="#F8FAFC" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3"/>
              <rect x="440" y="268" width="90" height="24" rx="4" fill="#F8FAFC" stroke="#0D9488" stroke-width="2" stroke-dasharray="4,3"/>
              <text x="345" y="303" font-size="9.5" font-weight="800" fill="#0D9488" text-anchor="middle">🎯 DROP OKAZAKI FRAGMENTS HERE (Short 5′ → 3′ Pieces)</text>
            </g>
          `}

          <!-- 5. RNA PRIMER ZONE -->
          ${placed.rnaPrimer ? `
            <!-- Placed RNA Primers (Orange blocks at 5′ ends) -->
            <g class="placed-rna-primers">
              <!-- Leading Strand Primer at 5′ origin -->
              <rect x="110" y="133" width="36" height="8" rx="3" fill="#EA580C"/>
              <text x="128" y="125" font-size="9" font-weight="800" fill="#EA580C" text-anchor="middle">Primer (5′)</text>

              <!-- Lagging Strand Primer 1 (at 5′ end of Frag 1) -->
              <rect x="220" y="277" width="30" height="8" rx="3" fill="#EA580C"/>
              <text x="235" y="271" font-size="9" font-weight="800" fill="#EA580C" text-anchor="middle">Primer 1</text>

              <!-- Lagging Strand Primer 2 (at 5′ end of Frag 2) -->
              <rect x="380" y="277" width="30" height="8" rx="3" fill="#EA580C"/>
              <text x="395" y="271" font-size="9" font-weight="800" fill="#EA580C" text-anchor="middle">Primer 2</text>

              <!-- Lagging Strand Primer 3 (Newest primer near fork) -->
              <rect x="500" y="277" width="30" height="8" rx="3" fill="#EA580C"/>
              <text x="515" y="271" font-size="9" font-weight="800" fill="#EA580C" text-anchor="middle">Primer 3 (Newest)</text>
            </g>
          ` : `
            <!-- RNA Primer Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'rnaPrimer' ? 'target-hint' : ''} ${isLaggingTarget ? 'active-step-target' : ''}" data-zone="zone-primer" tabindex="0" role="button" aria-label="Drop RNA Primer here">
              <rect x="220" y="270" width="32" height="18" rx="4" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.5" stroke-dasharray="3,3"/>
              <rect x="380" y="270" width="32" height="18" rx="4" fill="#FFF7ED" stroke="#EA580C" stroke-width="2.5" stroke-dasharray="3,3"/>
              <text x="300" y="263" font-size="9.5" font-weight="800" fill="#EA580C" text-anchor="middle">🎯 RNA PRIMERS (5′ beginning of fragments)</text>
            </g>
          `}

          <!-- 6. DNA POLYMERASE ZONE -->
          ${placed.dnaPolymerase ? `
            <!-- Placed DNA Polymerase (Royal Blue enzymes at growing 3′ ends) -->
            <g class="placed-dna-polymerase">
              <!-- Polymerase on Leading Strand (Synthesizing right toward fork) -->
              <g transform="translate(485, 137)">
                <ellipse cx="0" cy="0" rx="18" ry="14" fill="url(#grad-polymerase)" stroke="#1E40AF" stroke-width="2"/>
                <path d="M 4 -6 Q 10 0 4 6" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
                <text x="0" y="24" font-size="9" font-weight="800" fill="#2563EB" text-anchor="middle">DNA Pol (→)</text>
              </g>

              <!-- Polymerase on Lagging Strand (Synthesizing left away from fork) -->
              <g transform="translate(305, 281)">
                <ellipse cx="0" cy="0" rx="18" ry="14" fill="url(#grad-polymerase)" stroke="#1E40AF" stroke-width="2"/>
                <path d="M -4 -6 Q -10 0 -4 6" stroke="#FFFFFF" stroke-width="2.5" fill="none"/>
                <text x="0" y="25" font-size="9" font-weight="800" fill="#2563EB" text-anchor="middle">DNA Pol (←)</text>
              </g>
            </g>
          ` : `
            <!-- DNA Polymerase Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'dnaPolymerase' ? 'target-hint' : ''} ${isPolymeraseTarget ? 'active-step-target' : ''}" data-zone="zone-polymerase" tabindex="0" role="button" aria-label="Drop DNA Polymerase here">
              <circle cx="485" cy="137" r="16" fill="#EFF6FF" stroke="#2563EB" stroke-width="2.5" stroke-dasharray="4,3"/>
              <text x="485" y="141" font-size="8.5" font-weight="800" fill="#2563EB" text-anchor="middle">POL</text>
              <text x="485" y="162" font-size="8.5" font-weight="800" fill="#2563EB" text-anchor="middle">🎯 [Drop DNA Pol]</text>
            </g>
          `}

          <!-- 7. DNA LIGASE ZONE (Nick between completed Okazaki fragments) -->
          ${placed.dnaLigase ? `
            <!-- Placed DNA Ligase (Amber clamp sealing the nick) -->
            <g class="placed-dna-ligase" transform="translate(268, 281)">
              <ellipse cx="0" cy="0" rx="14" ry="16" fill="url(#grad-ligase)" stroke="#B45309" stroke-width="2"/>
              <!-- Sealing clamp ring -->
              <path d="M -8 -8 C -12 0 -12 0 -8 8 M 8 -8 C 12 0 12 0 8 8" stroke="#FFFFFF" stroke-width="2" fill="none"/>
              <text x="0" y="27" font-size="9" font-weight="800" fill="#D97706" text-anchor="middle">LIGASE ✓</text>
              <text x="0" y="37" font-size="8" font-weight="600" fill="#78350F" text-anchor="middle">${isBridge ? 'Hàn gắn vết đứt' : 'Seals Nick'}</text>
            </g>
          ` : `
            <!-- DNA Ligase Drop Zone -->
            <g class="workspace-drop-zone focus-drop-target ${selectedCompId === 'dnaLigase' ? 'target-hint' : ''} ${isLigaseTarget ? 'active-step-target' : ''}" data-zone="zone-ligase" tabindex="0" role="button" aria-label="Drop DNA Ligase here">
              <ellipse cx="268" cy="281" rx="14" ry="16" fill="#FFFBEB" stroke="#D97706" stroke-width="2.5" stroke-dasharray="4,3"/>
              <text x="268" y="284" font-size="8.5" font-weight="800" fill="#D97706" text-anchor="middle">LIG</text>
              <text x="268" y="306" font-size="8.5" font-weight="800" fill="#D97706" text-anchor="middle">🎯 [Seals Nick]</text>
            </g>
          `}
        </svg>
      `;

      return `
        <div class="page-container visual-lab-container focus-lab-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : 'mode-bridge'}">
          <!-- Compact Learning Journey Bar (Reads shared state directly) -->
          ${window.BioBridgeComponents.renderJourneyCompactBar(state)}

          <!-- Review Mode Banner (shown when reviewing completed stage) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('visualLab', state) : ''}

          <!-- FOCUS LAB TOP BAR (Compact, Stepper Dots & On-Demand Actions) -->
          <div class="focus-lab-top-bar">
            <div class="focus-step-indicator">
              <div class="focus-step-dots lab-stepper-bar">
                ${steps.map(st => `
                  <div class="focus-dot lab-step-item ${st.id === activeStep ? 'active' : ''} ${st.isDone ? 'completed' : ''}"
                       data-step-id="${st.id}"
                       role="button"
                       tabindex="0"
                       title="Step ${st.id}: ${st.name}">
                    ${st.isDone ? '✓' : st.id}
                  </div>
                `).join('')}
              </div>
              <div>
                <div class="focus-step-label">Step ${currStepDef.id} of 5 • ${currStepDef.name}</div>
                ${isBridge && currStepDef.nameVi ? `<div class="focus-step-sub">${currStepDef.nameVi}</div>` : ''}
              </div>
            </div>
            <div class="focus-top-actions">
              <button type="button" class="btn-focus-action" id="btn-focus-hint" title="Get helpful hint for this step">
                💡 ${showStepHint ? 'Hide Hint' : 'Need Hint'}
              </button>
              <button type="button" class="btn-focus-action" id="btn-focus-progress" title="View checklist and scientific rules">
                📋 Check Progress
              </button>
              <button type="button" class="btn-focus-action" id="btn-focus-fullscreen" title="Toggle Fullscreen Focus">
                ⛶ Fullscreen
              </button>
            </div>
          </div>

          <!-- ON-DEMAND HINT BANNER -->
          <div class="focus-hint-banner ${showStepHint ? '' : 'is-hidden'}" id="focus-hint-banner">
            <div class="focus-hint-content">
              <span class="focus-hint-icon">💡</span>
              <div>
                <strong>Step ${currStepDef.id} Hint:</strong> ${currStepDef.hint}
                ${isBridge && currStepDef.hintVi ? `<div style="font-size:12px; color:#1E293B; margin-top:2px;">${currStepDef.hintVi}</div>` : ''}
              </div>
            </div>
            <button type="button" class="btn-close-hint" id="btn-close-hint" aria-label="Close Hint">✕</button>
          </div>

          <!-- Interactive Feedback Banner -->
          <div id="lab-feedback-banner" class="lab-feedback-banner ${feedbackType || 'neutral'}">
            ${feedbackMsg || (isBridge ? 'Select a tool from the Drawer on the right, then place it into the replication fork workspace.' : 'Select a tool from the Drawer on the right, then place it into the replication fork workspace.')}
          </div>

          <!-- 2-COLUMN FOCUS GRID (Workspace 78% / Context Drawer 22%) -->
          <div class="focus-lab-grid visual-lab-grid">
            <!-- COLUMN 1: DOMINANT WORKSPACE (78%) -->
            <div class="focus-workspace-col visual-lab-workspace-col">
              ${isCompleted ? `
                <!-- Completion Card directly inside Dominant Workspace -->
                <div class="card focus-completion-card visual-lab-completion-card">
                  <div class="completion-top">
                    <span class="completion-badge">MODEL CHECKED ✓</span>
                    <div class="completion-stats">LAB MISSIONS 5/5 • SCIENCE CHECKLIST 6/6</div>
                    <h2 class="completion-heading">VISUAL LAB COMPLETE ✓</h2>
                    <p class="completion-desc">
                      Congratulations! You have successfully built a scientifically accurate replication fork model. Both strands are synthesized in the 5′ → 3′ direction, with the leading strand moving continuously toward the fork and the lagging strand formed discontinuously in Okazaki fragments sealed by DNA ligase.${isBridge ? '<br><span style="color: #15803D; font-style: italic; display: block; margin-top: 6px;">Chúc mừng! Bạn đã xây dựng thành công mô hình chạc tái bản khoa học chính xác. Cả hai mạch đều được tổng hợp theo chiều 5′ → 3′, mạch dẫn đầu tổng hợp liên tục hướng vào chạc và mạch theo sau tổng hợp gián đoạn thành các đoạn Okazaki được nối bởi DNA ligase.</span>' : ''}
                    </p>
                  </div>
                  <div class="focus-evidence-row">
                    <span class="focus-evidence-pill">✓ 5′ → 3′ Synthesis Direction</span>
                    <span class="focus-evidence-pill">✓ Continuous Leading Strand</span>
                    <span class="focus-evidence-pill">✓ Discontinuous Okazaki Fragments</span>
                    <span class="focus-evidence-pill">✓ Ligase Nick Sealing</span>
                  </div>
                  <div class="completion-actions" style="margin-top: 20px;">
                    <a href="#/dna-replication/practice" class="btn btn-primary btn-block btn-lg" id="btn-continue-practice" style="text-align: center; font-size: 15px; font-weight: 800;">
                      CONTINUE TO PRACTICE & GAMES →
                    </a>
                    ${window.BioBridgeComponents.renderReviewReturnButton ? window.BioBridgeComponents.renderReviewReturnButton('visualLab', state) : ''}
                    <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-lab" style="margin-top: 12px; width: 100%;">
                      RESET MODEL TO PRACTICE AGAIN
                    </button>
                  </div>
                </div>
              ` : `
                <div class="card focus-workspace-card visual-lab-workspace-card">
                  <!-- Step Task Header -->
                  <div class="focus-task-header">
                    <div>
                      <div class="focus-task-step-pill">TASK ${currStepDef.id} OF 5</div>
                      <h2 class="focus-task-title">${currStepDef.goal}</h2>
                      ${isBridge && currStepDef.goalVi ? `<div class="focus-task-desc-vi">${currStepDef.goalVi}</div>` : ''}
                    </div>
                    <div class="focus-task-action-pill">
                      <strong>ACTION:</strong> ${currStepDef.action}
                    </div>
                  </div>

                  <!-- Step 2 Identify Templates Button (contextual) -->
                  ${activeStep === 2 ? `
                    <div style="padding: 0 20px 12px;">
                      <button type="button" class="btn-identify-templates ${templatesIdentified ? 'identified' : ''}" id="btn-identify-templates" style="width:100%;">
                        <span class="identify-icon">${templatesIdentified ? '✓' : '🔍'}</span>
                        <span>${templatesIdentified ? (isBridge ? 'Templates Identified (Upper: 3′ → 5′ | Lower: 5′ → 3′) • Đã xác định ✓' : 'Templates Identified (Upper: 3′ → 5′ | Lower: 5′ → 3′) ✓') : (isBridge ? 'Identify Template Strands (Click to identify 3′ → 5′ & 5′ → 3′)' : 'Identify Template Strands (Click to identify 3′ → 5′ & 5′ → 3′)')}</span>
                      </button>
                    </div>
                  ` : ''}

                  <!-- Canvas Wrapper -->
                  <div class="focus-canvas-wrapper workspace-svg-wrapper ${zoomLevel === 115 ? 'zoom-115' : (zoomLevel === 130 ? 'zoom-130' : '')}">
                    ${svgDiagram}

                    <!-- Floating Utils: Zoom Controls & Legend Button -->
                    <div class="focus-floating-utils">
                      <div class="workspace-zoom-controls">
                        <button type="button" class="zoom-btn" id="btn-zoom-out" title="Zoom Out">−</button>
                        <button type="button" class="zoom-btn" id="btn-zoom-reset" title="Reset Zoom">${zoomLevel}%</button>
                        <button type="button" class="zoom-btn" id="btn-zoom-in" title="Zoom In">+</button>
                      </div>
                      <button type="button" class="btn-focus-legend btn-toggle-legend" id="btn-toggle-legend" title="Toggle Diagram Legend">
                        Legend ⓘ
                      </button>
                    </div>

                    <!-- Floating Legend (Hidden by default) -->
                    <div class="focus-floating-legend is-hidden is-collapsed" id="lab-legend-content">
                      <div class="visual-lab-legend-title">${isBridge ? 'DIAGRAM LEGEND' : 'DIAGRAM LEGEND'}</div>
                      <div class="visual-lab-legend-grid">
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#1F6B3B;"></span>
                          <div><strong>Template Strand</strong> (3′/5′)</div>
                        </div>
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#0D9488;"></span>
                          <div><strong>New DNA Strand</strong></div>
                        </div>
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#EA580C;"></span>
                          <div><strong>RNA Primer</strong></div>
                        </div>
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#2563EB;"></span>
                          <div><strong>DNA Polymerase</strong></div>
                        </div>
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#D97706;"></span>
                          <div><strong>DNA Ligase</strong></div>
                        </div>
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#166534;"></span>
                          <div><strong>Helicase</strong></div>
                        </div>
                        <div class="lab-legend-item">
                          <span class="lab-legend-swatch" style="background:#0D9488; border: 2px dashed #0D9488;"></span>
                          <div><strong>Okazaki Fragment</strong></div>
                        </div>
                      </div>
                    </div>
                  </div>

                  <!-- Bottom Navigation Bar -->
                  <div class="focus-nav-bar">
                    <div class="focus-nav-left">
                      <button type="button" class="btn btn-secondary lab-stepper-btn" id="btn-lab-prev-step" ${activeStep <= 1 ? 'disabled' : ''}>
                        ← Prev Step
                      </button>
                      <button type="button" class="btn btn-secondary lab-stepper-btn" id="btn-lab-reset-step" title="Reset this step">
                        Reset Step
                      </button>
                    </div>
                    <div class="focus-nav-right">
                      <button type="button" class="btn btn-secondary" id="btn-check-lab">
                        Check Model
                      </button>
                      <button type="button" class="btn btn-primary lab-stepper-btn" id="btn-lab-next-step" ${activeStep >= 5 ? 'disabled' : ''}>
                        Next Step →
                      </button>
                    </div>
                  </div>
                </div>
              `}
            </div>

            <!-- COLUMN 2: CONTEXT TOOL DRAWER (22%) -->
            <div class="context-tool-col visual-lab-toolbox-col">
              <div class="card context-tool-card visual-lab-toolbox-card">
                <div class="context-tool-header">
                  <div class="context-tool-title">STEP ${activeStep} TOOLS</div>
                  <div class="context-tool-sub">${isBridge ? 'Công cụ cho bước này' : 'Tools needed for this step'}</div>
                </div>

                <div class="context-tool-list toolbox-items-list">
                  ${contextTools.length > 0 ? contextTools.map(comp => {
                    const isPlaced = !!placed[comp.id];
                    const isSelected = selectedCompId === comp.id;
                    const isStepTarget = (activeStep === 1 && comp.id === 'helicase') ||
                                         (activeStep === 3 && comp.id === 'leadingStrand') ||
                                         (activeStep === 4 && (comp.id === 'laggingStrand' || comp.id === 'okazakiFragment')) ||
                                         (activeStep === 5 && comp.id === 'dnaLigase');

                    let cardClasses = 'context-tool-item toolbox-card';
                    if (isPlaced) cardClasses += ' is-placed';
                    else cardClasses += ' can-drag';
                    if (isSelected) cardClasses += ' selected';
                    if (isStepTarget && !isPlaced) cardClasses += ' active-target';

                    let compIcon = '🧬';
                    if (comp.id === 'helicase') compIcon = '⚡';
                    else if (comp.id === 'leadingStrand') compIcon = '➔';
                    else if (comp.id === 'laggingStrand') compIcon = '⇠';
                    else if (comp.id === 'rnaPrimer') compIcon = '🏷️';
                    else if (comp.id === 'dnaPolymerase') compIcon = '🔨';
                    else if (comp.id === 'okazakiFragment') compIcon = '🧱';
                    else if (comp.id === 'dnaLigase') compIcon = '🔗';

                    return `
                      <div class="${cardClasses}"
                           data-component="${comp.id}"
                           ${!isPlaced ? 'draggable="true" tabindex="0" role="button"' : 'tabindex="-1"'}
                           aria-label="${comp.name}: ${comp.role}">
                        <div class="context-tool-left">
                          <span class="context-tool-icon">${compIcon}</span>
                        </div>
                        <div class="context-tool-info">
                          <div class="context-tool-name">${comp.name}</div>
                          ${!isImmersion && comp.nameVi ? `<div class="context-tool-vi">${comp.nameVi}</div>` : ''}
                          <div class="context-tool-role">${comp.role}</div>
                        </div>
                        <div class="context-tool-status toolbox-card-status">
                          ${isPlaced ? '<span class="placed-badge">✓ Placed</span>' : (isSelected ? '<span class="selected-badge">SELECTED</span>' : (isStepTarget ? '<span class="active-step-pill">★ ACTIVE STEP</span>' : '<span class="ready-badge">Ready</span>'))}
                        </div>
                      </div>
                    `;
                  }).join('') : `
                    <div style="padding:16px 10px; text-align:center; color:#64748B; font-size:12.5px;">
                      ${activeStep === 2
                        ? (isBridge ? '🔍 Nhấp vào nút "Identify Template Strands" ở vùng làm việc để xác định 2 mạch khuôn.' : '🔍 Click "Identify Template Strands" above to verify antiparallel templates.')
                        : (isBridge ? 'Không cần công cụ bổ sung cho bước này.' : 'No additional tools needed for this step.')}
                    </div>
                  `}
                </div>

                <div style="margin-top:14px; border-top:1px solid #E2E8F0; padding-top:10px;">
                  <button type="button" class="btn btn-secondary btn-sm" id="btn-reset-lab" style="width:100%; font-size:11px;">
                    Reset Full Model
                  </button>
                </div>
              </div>
            </div>
          </div>

          <!-- Compatibility Task/Checklist Elements (accessible to test fixtures) -->
          <div class="visual-lab-sidebar-col is-hidden" style="display:none;" aria-hidden="true">
            <div class="card current-task-card">
              <div class="current-task-step-tag">STEP ${currStepDef.id} OF 5</div>
              <h3 class="current-task-title">${currStepDef.goal}</h3>
            </div>
            <div class="card compact-checklist-card">
              <div class="compact-checklist-title">PROGRESS CHECKLIST</div>
            </div>
          </div>

          <!-- PROGRESS & SCIENCE CHECKLIST MODAL OVERLAY (On-Demand) -->
          <div class="focus-progress-overlay is-hidden" id="focus-progress-overlay">
            <div class="focus-progress-modal">
              <div class="focus-progress-modal-header">
                <div>
                  <h3 class="focus-progress-modal-title">LAB PROGRESS & SCIENCE RULES</h3>
                  <div style="font-size:12px; color:#64748B;">${missionCount}/5 Missions Completed • ${checklistCount}/6 Rules Verified</div>
                </div>
                <button type="button" class="btn-close-progress" id="btn-close-progress-modal" aria-label="Close Progress">✕</button>
              </div>

              <div class="sidebar-prog-track" style="margin-bottom:16px;">
                <div class="sidebar-prog-fill" style="width: ${((missionCount + checklistCount) / 11) * 100}%;"></div>
              </div>

              <div class="focus-progress-section">
                <h4 style="font-size:12px; font-weight:800; color:#1E293B; margin-bottom:8px; text-transform:uppercase;">
                  5 Lab Missions
                </h4>
                <div style="display:flex; flex-direction:column; gap:6px;">
                  ${missionTasks.map(t => `
                    <div class="compact-chk-item ${t.done ? 'is-done' : ''}">
                      <span class="compact-chk-icon">${t.done ? '✓' : '○'}</span>
                      <span class="compact-chk-text">Task ${t.id}: ${t.title}</span>
                    </div>
                  `).join('')}
                </div>
              </div>

              <div class="focus-progress-section" style="margin-top:16px;">
                <h4 style="font-size:12px; font-weight:800; color:#1E293B; margin-bottom:8px; text-transform:uppercase;">
                  6 Invariant Biological Rules
                </h4>
                <div style="display:flex; flex-direction:column; gap:6px;">
                  ${checklistItems.map(c => `
                    <div class="compact-chk-item ${c.done ? 'is-done' : ''}">
                      <span class="compact-chk-icon">${c.done ? '✓' : '○'}</span>
                      <span class="compact-chk-text">${c.text}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 09: PRACTICE & GAMES HUB (Stage 6)
    // Strictly adheres to docs/18_BUILD_PRACTICE_GAMES.md & Step 27E66 Canonical UI Lock
    renderPracticeHub: function(activityId) {
      if (activityId !== undefined) {
        currentActivePracticeActivity = activityId;
      }
      return window.BioBridgeComponents.renderPracticeHub('dna-replication', currentActivePracticeActivity);
    },

    // SCREEN 10: PRACTICE & GAMES RESULT
    // Strictly adheres to docs/18_BUILD_PRACTICE_GAMES.md & Step 27E66 Canonical UI Lock
    renderPracticeResult: function() {
      return window.BioBridgeComponents.renderPracticeResult('dna-replication');
    },

    openPracticeActivity: function(activityId, topicIdParam) {
      const activeTid = topicIdParam || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId)
        ? window.BioBridgeTopicRegistry.getCurrentTopicId()
        : null) || 'dna-replication';

      if (typeof setActivePracticeActivity === 'function') {
        setActivePracticeActivity(activeTid, activityId);
      } else {
        currentActivePracticeActivity = activityId;
      }

      const container = document.getElementById('main-content');
      if (container && window.BioBridgeViews) {
        if (activeTid === 'dna-replication') {
          container.innerHTML = window.BioBridgeViews.renderPracticeHub(activityId);
          window.BioBridgeViews.attachEvents('practice');
        } else {
          const pascal = activeTid.split('-').map(function(s) { return s.charAt(0).toUpperCase() + s.slice(1); }).join('');
          const dedicatedViews = window['BioBridge' + pascal + 'Views'] || window['BioBridge' + pascal + 'GenomeViews'];
          const pkg = window.BioBridgeTopicRegistry ? window.BioBridgeTopicRegistry.get(activeTid) : null;

          if (pkg && pkg.views && typeof pkg.views.renderPracticeHub === 'function') {
            if (pkg.views._ui) pkg.views._ui.activePracticeId = activityId;
            container.innerHTML = pkg.views.renderPracticeHub();
            if (typeof pkg.views.attachEvents === 'function') {
              pkg.views.attachEvents('practice');
            }
          } else if (dedicatedViews && typeof dedicatedViews.renderPracticeHub === 'function') {
            if (dedicatedViews._ui) dedicatedViews._ui.activePracticeId = activityId;
            container.innerHTML = dedicatedViews.renderPracticeHub();
            if (typeof dedicatedViews.attachEvents === 'function') {
              dedicatedViews.attachEvents('practice');
            } else {
              window.BioBridgeViews.attachEvents('practice', activeTid);
            }
          } else if (window.BioBridgeComponents && typeof window.BioBridgeComponents.renderPracticeHub === 'function') {
            container.innerHTML = window.BioBridgeComponents.renderPracticeHub(activeTid, activityId);
            window.BioBridgeViews.attachEvents('practice', activeTid);
          }
        }
      }
    },

    // SCREEN 11: EXPLAIN YOUR UNDERSTANDING (Stage 7)
    // Strictly adheres to docs/19_BUILD_EXPLAIN.md & Reference 11-explain-your-understanding.png
    renderExplain: function(topicIdParam) {
      const activeTid = topicIdParam || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
        ? window.BioBridgeState.getActiveTopicId()
        : null);
      const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
        || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
        || null;
      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
      const resolvedTid = (currentTopic && (currentTopic.id || (currentTopic.metadata && currentTopic.metadata.id))) || activeTid || (isGene ? 'gene-expression' : 'dna-replication');
      const adapterState = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(resolvedTid)
        : null;
      const state = adapterState || (window.BioBridgeState ? window.BioBridgeState.getState(resolvedTid) : {
        progress: 83,
        timeCompleted: 29,
        timeRemaining: 6,
        completedStages: ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames'],
        learningMode: 'scaffold'
      });
      const exp = state.explain || {};
      const writtenResponse = (exp.writtenResponse !== undefined) ? exp.writtenResponse : (state.writtenResponse || '');
      const mode = exp.mode || 'write';
      const isCompleted = (state.completedStages && state.completedStages.indexOf('explain') !== -1) || !!exp.completed;
      const learningMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : (state.learningMode || 'scaffold');
      const data = (currentTopic && currentTopic.explain) || window.BIOBRIDGE_DATA.explain || {};

      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) ? currentTopic.metadata.title : (isGene ? 'Gene Expression' : 'DNA Replication');
      const topicTitleVi = (currentTopic && currentTopic.metadata && currentTopic.metadata.titleVi) ? currentTopic.metadata.titleVi : (isGene ? 'Biểu hiện Gene' : 'Tái bản DNA');
      const explainTitle = (data && data.title) || `Explain: ${topicTitle}`;
      const explainTitleVi = (data && data.titleVi) || `Giải thích: ${topicTitleVi}`;

      const rawCriteria = (data && (data.criteria || data.rubric)) || [];
      const criteriaList = rawCriteria.map(function(c, i) {
        return {
          id: c.id || `c${i+1}`,
          label: c.label || c.text || c.name || `Concept ${i+1}`,
          hint: c.hint || c.text || '',
          hintVi: c.hintVi || c.textVi || ''
        };
      });

      const evalResult = evaluateExplanation(writtenResponse, data);
      const isSubmitted = (!explainSession.isEditing && (!!exp.submitted || (isCompleted && !explainSession.isEditing)));
      const isTooShort = evalResult.tooShort;
      const checks = (isSubmitted && !isTooShort && exp.scienceChecks) ? exp.scienceChecks : (isSubmitted && !isTooShort ? evalResult.checks : {});
      const passedCount = isSubmitted && !isTooShort ? Object.values(checks).filter(Boolean).length : 0;
      const totalCriteria = criteriaList.length || 7;
      const misconceptions = (isSubmitted && !isTooShort) ? (evalResult.misconceptions || []) : [];

      const isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
        ? window.BioBridgeComponents.isExplicitReviewMode('explain', state)
        : false;

      // Missing hints calculation for developing state
      const missingCriteria = criteriaList.filter(c => !checks[c.id]);

      return `
        <div class="page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(learningMode) : 'mode-' + learningMode}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · Molecular Genetics &gt; EXPLAIN
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress}% | ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(state) : ''}

          <!-- Review Mode Banner (shown only when in explicit review mode) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('explain', state) : ''}

          <!-- Header Section -->
          <div class="explain-header-section">
            <div class="explain-badge">EXPLAIN</div>
            <h1 class="explain-title">${explainTitle}</h1>
            ${(learningMode !== 'immersion' && explainTitleVi) ? `<div class="explain-subtitle ${learningMode}">${explainTitleVi}</div>` : ''}
            <p class="explain-desc">
              ${data.instruction || data.prompt || ''}
              ${(learningMode !== 'immersion' && (data.instructionVi || data.promptVi)) ? `<span class="explain-desc-vi"><br>${data.instructionVi || data.promptVi}</span>` : ''}
            </p>
          </div>

          <!-- 3-Column Desktop Grid -->
          <div class="explain-grid">
            <!-- COLUMN 1: YOUR EXPLAIN TASK -->
            <div class="explain-col-task">
              <div class="card explain-task-card">
                <div class="explain-card-header">
                  <span>YOUR EXPLAIN TASK</span>
                  <div class="task-avatar-wrap" title="Learner Profile">MH</div>
                </div>

                <div class="explain-mode-tabs" role="tablist">
                  <button type="button" class="explain-mode-tab ${mode === 'write' ? 'active' : ''}" data-explain-mode="write" role="tab" aria-selected="${mode === 'write'}">WRITE</button>
                  <button type="button" class="explain-mode-tab ${mode === 'speak' ? 'active' : ''}" data-explain-mode="speak" role="tab" aria-selected="${mode === 'speak'}">SPEAK</button>
                </div>

                <div class="key-terms-title">KEY TERMS TO USE</div>
                <div class="key-terms-grid">
                  ${(data.keyTerms || []).map(t => {
                    const termText = (typeof t === 'string') ? t : t.term;
                    const viText = (t && t.vi) ? t.vi : '';
                    return `
                      <button type="button" class="key-term-chip" data-term="${termText}" title="Click to insert into explanation">
                        <span class="key-term-chip-icon">⚯</span>
                        <span class="key-term-chip-text">${termText}</span>
                        ${viText ? `<span class="key-term-chip-vi ${learningMode}">(${viText})</span>` : ''}
                      </button>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>

            <!-- COLUMN 2: YOUR EXPLANATION & SPEAKING PRACTICE -->
            <div class="explain-col-center">
              <div class="card explain-explanation-card">
                <div class="explain-card-header">
                  <span>YOUR EXPLANATION</span>
                  <span class="explain-autosave-tag" id="explain-autosave-tag">
                    ${writtenResponse ? '✓ Saved' : 'Draft'}
                  </span>
                </div>

                ${(isCompleted && !explainSession.isEditing) ? `
                  <div class="explanation-display-box" id="explanation-display-box">${escapeHtml(writtenResponse)}</div>
                  <div class="explain-actions-row">
                    <button type="button" class="btn btn-secondary" id="btn-edit-response">
                      ✏️ EDIT RESPONSE
                    </button>
                    <button type="button" class="btn btn-secondary ${explainSession.isSpeakingLearner ? 'btn-active-speaking' : ''}" id="btn-read-aloud">
                      🔊 ${explainSession.isSpeakingLearner ? 'STOP' : 'READ ALOUD'}
                    </button>
                  </div>
                ` : `
                  <textarea id="explain-textarea" class="explain-textarea" placeholder="${escapeHtml(data.placeholder || data.prompt || (isGene ? 'Explain how genetic information in DNA is expressed to produce a polypeptide.' : (resolvedTid === 'dna-replication' ? 'Explain how DNA replication produces two daughter DNA molecules.' : `Explain the key concepts and mechanisms of ${topicTitle}.`)))}" rows="9">${escapeHtml(writtenResponse)}</textarea>
                  <div class="explain-actions-row">
                    <button type="button" class="btn btn-primary btn-lg" id="btn-check-explanation">
                      CHECK MY EXPLANATION
                    </button>
                    <button type="button" class="btn btn-secondary ${explainSession.isSpeakingLearner ? 'btn-active-speaking' : ''}" id="btn-read-aloud">
                      🔊 ${explainSession.isSpeakingLearner ? 'STOP' : 'READ ALOUD'}
                    </button>
                  </div>
                `}
              </div>

              <!-- Speaking Practice Card -->
              <div class="card explain-speaking-card">
                <div class="explain-card-header">
                  <span>SPEAKING PRACTICE</span>
                </div>
                <div class="speaking-practice-buttons">
                  <button type="button" class="btn btn-secondary ${explainSession.isSpeakingModel ? 'btn-active-speaking' : ''}" id="btn-listen-model">
                    🔊 ${explainSession.isSpeakingModel ? 'STOP MODEL' : 'LISTEN TO MODEL'}
                  </button>
                  <button type="button" class="btn btn-secondary ${explainSession.isRecording ? 'btn-recording-active' : ''}" id="btn-record-voice">
                    🎤 ${explainSession.isRecording ? 'STOP RECORDING' : 'RECORD'}
                  </button>
                  <button type="button" class="btn btn-secondary" id="btn-play-voice" ${explainSession.userAudioUrl ? '' : 'disabled'}>
                    ▶ PLAY MY VOICE
                  </button>
                </div>
                ${explainSession.notice ? `
                  <div class="explain-notice-banner ${explainSession.noticeType || 'info'}">
                    ${explainSession.notice}
                  </div>
                ` : ''}
              </div>
            </div>

            <!-- COLUMN 3: SCIENCE LANGUAGE CHECK & SUPPORT -->
            <div class="explain-col-right">
              <!-- Science Language Check Card -->
              <div class="card explain-science-check-card">
                <div class="explain-card-header">
                  <span>SCIENCE LANGUAGE CHECK</span>
                  <span style="font-size: 15px;" title="Scientific concepts">🧬</span>
                </div>

                <div class="science-check-split">
                  <div class="science-items-list">
                    ${criteriaList.map((crit, idx) => {
                      const isMarked = (isSubmitted && !isTooShort) ? !!checks[crit.id] : false;
                      return `
                        <div class="science-item-row" data-criterion-id="${crit.id}">
                          <span class="science-item-dot ${isMarked ? 'dot-passed' : ''}"></span>
                          <span class="science-item-text ${isMarked ? 'text-passed' : ''}">${crit.label}</span>
                          <span class="science-item-check">${isMarked ? '✓' : ''}</span>
                        </div>
                      `;
                    }).join('')}
                  </div>

                  <div class="ideas-count-box ${(isSubmitted && !isTooShort && passedCount === totalCriteria) ? 'count-box-complete' : ''}">
                    <div class="ideas-count-num">${(!isSubmitted || isTooShort) ? `--/${totalCriteria}` : `${passedCount}/${totalCriteria}`}</div>
                    <div class="ideas-count-label">${!isSubmitted ? (learningMode === 'bridge' ? 'Mục tiêu tiêu chí' : 'Target ideas') : (isTooShort ? (learningMode === 'bridge' ? 'Cần viết thêm' : 'Needs expansion') : 'ideas marked')}</div>
                    ${(isSubmitted && !isTooShort && passedCount === totalCriteria) ? '<div class="ideas-count-check">✓</div>' : ''}
                  </div>
                </div>

                <!-- Feedback area -->
                ${!isSubmitted ? `
                  <div class="science-feedback-box feedback-guide" style="background:#F8FAFC; border:1px solid #CBD5E1; border-radius:8px; padding:12px; margin-top:14px;">
                    <strong style="color:#0284C7; font-size:12px; text-transform:uppercase;">${learningMode === 'bridge' ? '🎯 HƯỚNG DẪN VIẾT BÀI' : '🎯 WRITING GUIDE'}</strong>
                    <p style="margin-top:4px; font-size:12px; color:var(--color-text-secondary); line-height:1.5;">
                      ${learningMode === 'bridge'
                        ? 'Viết giải thích hoàn chỉnh (tối thiểu 15 từ) bao quát 7 tiêu chí trên, sau đó nhấn <strong>CHECK MY EXPLANATION</strong> để hệ thống chấm điểm.'
                        : 'Write a complete explanation (minimum 15 words) covering the 7 criteria above, then click <strong>CHECK MY EXPLANATION</strong> to evaluate your response.'}
                    </p>
                  </div>
                ` : isTooShort ? `
                  <div class="science-feedback-box feedback-developing" style="border-left:4px solid #F59E0B; background:#FFFBEB; border-radius:8px; padding:12px; margin-top:14px;">
                    <strong style="color:#B45309; font-size:13px;">${learningMode === 'bridge' ? 'Đoạn giải thích còn quá ngắn' : 'Explanation too short'}</strong>
                    <p style="margin-top:4px; font-size:12px; color:#92400E; line-height:1.5;">
                      ${learningMode === 'bridge'
                        ? `Bạn mới viết được <strong>${evalResult.wordCount || 0} từ</strong>. Cần tối thiểu 15 từ để hệ thống có thể đánh giá khoa học đầy đủ. Hãy viết thêm chi tiết về cơ chế nhé!`
                        : `You have written <strong>${evalResult.wordCount || 0} words</strong>. A minimum of 15 words is required for scientific evaluation. Please elaborate on the mechanism before checking.`}
                    </p>
                  </div>
                ` : (passedCount === totalCriteria) ? `
                  <div class="science-feedback-box feedback-complete">
                    <strong>EXPLANATION COMPLETE ✓${learningMode === 'bridge' ? ' (ĐẠT ĐIỂM TỐI ĐA)' : ''}</strong>
                    <p style="margin-top:4px; font-size:12.5px;">${learningMode === 'bridge' ? 'Tất cả 7 tiêu chí khoa học đã đạt. Bài giải thích của bạn rất chuẩn xác và đầy đủ.' : 'All 7 scientific concepts marked. Your explanation is accurate and complete.'}</p>
                  </div>
                ` : `
                  <div class="science-feedback-box feedback-developing">
                    <strong>${learningMode === 'bridge' ? 'Bài giải thích đang hoàn thiện.' : 'Your explanation is developing.'}</strong>
                    <p style="margin-top:4px; font-size:12px;">${learningMode === 'bridge' ? 'Hãy xem xét bổ sung các gợi ý sau để đạt điểm tối đa:' : 'Consider refining your explanation with the following suggestions:'}</p>
                    <ul class="developing-hints-list">
                      ${missingCriteria.map(c => `<li>${learningMode === 'bridge' ? (c.hintVi || c.hint) : c.hint}</li>`).join('')}
                    </ul>
                  </div>
                `}

                ${(isSubmitted && !isTooShort && misconceptions.length > 0) ? `
                  <div class="science-feedback-box feedback-misconception">
                    ${misconceptions.map(m => `<div>⚠️ ${m}</div>`).join('')}
                  </div>
                ` : ''}
              </div>

              <!-- Language Support Card -->
              <div class="card explain-support-card">
                <div class="explain-card-header">
                  <span>LANGUAGE SUPPORT</span>
                  <span style="font-size: 11px; color: var(--color-text-muted); font-weight: 600;">CONNECTORS</span>
                </div>

                <div class="support-subheading">Transitions:</div>
                <div class="support-chips-row">
                  ${((data.languageSupport && data.languageSupport.transitions) || []).map(t => `<span class="support-chip">${t}</span>`).join('')}
                </div>

                <div class="support-subheading">Signal words:</div>
                <div class="support-chips-row">
                  ${((data.languageSupport && data.languageSupport.signalWords) || []).map(s => `<span class="support-chip">${s}</span>`).join('')}
                </div>

                <div class="support-subheading" style="margin-top: 14px;">USEFUL FRAMES</div>
                <div class="useful-frames-box">
                  ${(data.usefulFrames || []).map(f => {
                    const en = (typeof f === 'string') ? f : f.en;
                    const vi = (f && f.vi) ? f.vi : '';
                    return `
                      <div class="frame-item">
                        <div class="frame-en">${en}</div>
                        ${(learningMode === 'bridge' && vi) ? `<div class="frame-vi bridge">${vi}</div>` : ''}
                      </div>
                    `;
                  }).join('')}
                </div>
              </div>
            </div>
          </div>

          <!-- Bottom Completion / Navigation Row -->
          <div class="explain-bottom-grid">
            <div class="bottom-stage-complete-card">
              <div class="stage-complete-icon">${(isCompleted || (isSubmitted && !isTooShort && passedCount > 0)) ? '✓' : '📝'}</div>
              <div class="stage-complete-text">
                <div class="stage-complete-title">${(isCompleted || (isSubmitted && !isTooShort && passedCount === totalCriteria)) ? `STAGE COMPLETE ✓${(learningMode === 'bridge') ? ' (HOÀN THÀNH BƯỚC)' : ''}` : `STAGE 7 · EXPLAIN${(learningMode === 'bridge') ? ' (BƯỚC 7 · GIẢI THÍCH)' : ''}`}</div>
                <div class="stage-complete-sub">${(isSubmitted && !isTooShort) ? `${passedCount}/${totalCriteria} criteria met${(learningMode === 'bridge') ? ' (tiêu chí đạt)' : ''}` : `${evalResult.wordCount || 0} words drafted${(learningMode === 'bridge') ? ' (từ đã soạn)' : ''}`}</div>
              </div>
              <div class="stage-complete-art">
                ${ICONS.logo}
              </div>
            </div>

            <div class="bottom-coming-next-card">
              <div class="coming-next-icon">🎯</div>
              <div class="coming-next-text">
                <div class="coming-next-title">COMING NEXT: Check &amp; Reflect${(learningMode === 'bridge') ? ' (TIẾP THEO: KIỂM TRA & SUY NGẪM)' : ''}</div>
                <div class="coming-next-desc">Complete the final knowledge check and reflect on what you learned.${(learningMode === 'bridge') ? '<br><span style="font-size: 11.5px; color: var(--color-text-secondary);">(Hoàn thành bài kiểm tra cuối và suy ngẫm về những gì đã học.)</span>' : ''}</div>
              </div>
            </div>

            <div class="bottom-cta-col">
              ${isReview ? `
                <a href="${state.resumeStage ? (((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig) && window.BIOBRIDGE_DATA.getStageConfig(state.resumeStage) && window.BIOBRIDGE_DATA.getStageConfig(state.resumeStage).route) || STAGE_ROUTES[state.resumeStage] || ((currentTopic && currentTopic.routes && currentTopic.routes.dashboard) || '#/dna-replication/dashboard')) : ((currentTopic && currentTopic.routes && currentTopic.routes.progress) || '#/my-progress/dna-replication')}" class="btn btn-primary btn-lg" id="btn-return-current">
                  RETURN TO ${(state.resumeStage ? (((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.getStageConfig) && window.BIOBRIDGE_DATA.getStageConfig(state.resumeStage) && (window.BIOBRIDGE_DATA.getStageConfig(state.resumeStage).shortTitle || window.BIOBRIDGE_DATA.getStageConfig(state.resumeStage).title)) || STAGE_NAMES[state.resumeStage] || state.resumeStage) : 'MY PROGRESS').toUpperCase()} →
                </a>
              ` : `
                <a href="${(currentTopic && currentTopic.routes && currentTopic.routes.checkReflect) || '#/dna-replication/check-reflect'}" class="btn btn-primary btn-lg" id="btn-continue-check-reflect">
                  CONTINUE TO CHECK &amp; REFLECT →
                </a>
              `}
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 12: CHECK & REFLECT (Stage 8)
    // Strictly adheres to docs/20_BUILD_CHECK_REFLECT.md & Reference 12-check-reflect-mission-complete.png
    renderCheckReflect: function(topicIdParam) {
      const data = window.BIOBRIDGE_DATA;
      const activeTid = topicIdParam || ((window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function')
        ? window.BioBridgeState.getActiveTopicId()
        : null);
      const currentTopic = (activeTid && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid))
        || (window.BioBridgeRouter && window.BioBridgeRouter.getCurrentTopic && window.BioBridgeRouter.getCurrentTopic())
        || null;
      const isGene = !!(currentTopic && (currentTopic.id === 'gene-expression' || (currentTopic.metadata && currentTopic.metadata.id === 'gene-expression')));
      const resolvedTid = (currentTopic && (currentTopic.id || (currentTopic.metadata && currentTopic.metadata.id))) || activeTid || (isGene ? 'gene-expression' : 'dna-replication');
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) ? currentTopic.metadata.title : (currentTopic && currentTopic.title ? currentTopic.title : (isGene ? 'Gene Expression' : 'DNA Replication'));
      const topicTitleVi = (currentTopic && currentTopic.metadata && currentTopic.metadata.titleVi) ? currentTopic.metadata.titleVi : (currentTopic && currentTopic.titleVi ? currentTopic.titleVi : (isGene ? 'Biểu hiện gene' : 'Tái bản DNA'));
      const topicDomain = (currentTopic && currentTopic.metadata && currentTopic.metadata.domain) || 'Molecular Genetics';
      const adapterState = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(resolvedTid)
        : null;
      const state = adapterState || (window.BioBridgeState ? window.BioBridgeState.getState(resolvedTid) : {
        progress: 94,
        timeCompleted: isGene ? 34 : 33,
        timeRemaining: 2,
        completedStages: ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames', 'explain'],
        learningMode: 'scaffold'
      });
      const learningMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : (state.learningMode || 'scaffold');
      const checkReflect = (state.checkReflect) || {
        finalCheck: { submitted: false, answers: {}, score: 0, masteredConcepts: 0, reviewConcepts: 0, results: [] },
        reflection: { clearestIdea: '', reviewTarget: '', confidence: '', submitted: false },
        completed: false
      };
      const finalCheck = checkReflect.finalCheck || {};
      const reflection = checkReflect.reflection || {};
      const draftAnswers = checkReflect.draftAnswers || {};
      const draftReflection = checkReflect.draftReflection || {};

      const isFinalCheckSubmitted = !!finalCheck.submitted;
      const isReflectionSubmitted = !!reflection.submitted;
      const isStageCompleted = !!(state.journeyCompleted || (state.completedStages && state.completedStages.indexOf('checkReflect') !== -1) || checkReflect.completed);
      const isRetrying = !!checkReflect.retrying;

      const isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
        ? window.BioBridgeComponents.isExplicitReviewMode('checkReflect', state)
        : false;

      // When Stage 8 is fully completed and not retrying, render MISSION COMPLETE view (Reference 12)
      if (isStageCompleted && !isRetrying) {
        // Build question results dynamically
        const questions = getTopicFinalCheckQuestions(currentTopic);
        const answersMap = finalCheck.answers || state.finalCheckAnswers || {};
        const results = (finalCheck.results && finalCheck.results.length === questions.length)
          ? finalCheck.results
          : questions.map((q, idx) => {
              const qKey = q.id || `q${idx + 1}`;
              const userAns = answersMap[qKey] || answersMap[q.legacyId];
              const isCorr = isAnswerCorrect(q, userAns);
              return {
                id: qKey,
                conceptId: q.conceptId || q.id || qKey,
                conceptTitle: q.concept || q.conceptTitle || q.title || q.question || `Concept ${idx + 1}`,
                conceptTitleVi: q.conceptVi || q.conceptTitleVi || q.titleVi || q.questionVi || '',
                selectedAnswer: userAns,
                correctAnswer: q.correctAnswer || q.correctOptionId || '',
                isCorrect: isCorr,
                explanation: q.explanation || '',
                explanationVi: q.explanationVi || ''
              };
            });

        const calculatedScore = results.filter(r => r.isCorrect).length;
        const score = (finalCheck.score !== undefined) ? finalCheck.score : ((state.finalCheckCorrect !== null && state.finalCheckCorrect !== undefined) ? state.finalCheckCorrect : calculatedScore);
        const total = (finalCheck.total !== undefined) ? finalCheck.total : questions.length;
        const mastered = (finalCheck.masteredConcepts !== undefined) ? finalCheck.masteredConcepts : score;
        const reviewCount = (finalCheck.reviewConcepts !== undefined) ? finalCheck.reviewConcepts : (total - score);

        // Determine review target dynamically from actual incorrect question
        const firstIncorrect = results.find(r => !r.isCorrect);
        const targetConceptId = (firstIncorrect && firstIncorrect.conceptId) || 'primerLigase';
        const supportInfo = (currentTopic && currentTopic.reviewTargetsSupport && currentTopic.reviewTargetsSupport[targetConceptId])
          || (resolvedTid === 'dna-replication' && data && data.reviewTargetsSupport && data.reviewTargetsSupport[targetConceptId])
          || {
            title: firstIncorrect ? (firstIncorrect.conceptTitle || firstIncorrect.conceptId) : 'Review Target',
            titleVi: firstIncorrect ? (firstIncorrect.conceptTitleVi || '') : 'Mục tiêu ôn tập',
            tips: [`Review key concepts for deeper understanding of ${topicTitle}.`],
            tipsVi: [`Ôn tập lại các khái niệm trọng tâm để hiểu sâu hơn về ${topicTitleVi}.`],
            route: (currentTopic && currentTopic.routes && currentTopic.routes.journey) ? (currentTopic.routes.journey + '?review=1') : '#/learn/12'
          };

        const clearestChoice = reflection.clearestIdea || (state.reflection && state.reflection.clearestIdea) || '';
        const reviewChoice = reflection.reviewTarget || (state.reflection && state.reflection.reviewTarget) || (firstIncorrect ? supportInfo.title : 'Nothing right now');
        const confidenceChoice = reflection.confidence || (state.reflection && state.reflection.confidence) || '';

        // Determine next review card mode and wording (docs/20B_NEXT_REVIEW_WORDING_FIX.md)
        const hasActualError = !!firstIncorrect || (reviewCount > 0);
        const learnerReviewTarget = reflection.reviewTarget || (state.reflection && state.reflection.reviewTarget) || '';
        const isLearnerNothing = !learnerReviewTarget || learnerReviewTarget === 'Nothing right now' || learnerReviewTarget === 'Không cần thêm lúc này';

        let nextReviewMode = 'none'; // 'recommended' | 'reflection' | 'none'
        let nextReviewTitle = '';
        let nextReviewLabel = '';

        if (hasActualError) {
          nextReviewMode = 'recommended';
          nextReviewLabel = 'Recommended:';
          nextReviewTitle = supportInfo.title || firstIncorrect.conceptTitle;
        } else if (!isLearnerNothing) {
          nextReviewMode = 'reflection';
          nextReviewLabel = 'Based on your reflection:';
          nextReviewTitle = learnerReviewTarget;
        } else {
          nextReviewMode = 'none';
          nextReviewTitle = 'No review needed right now ✓';
        }

        return `
          <div class="page-container mission-complete-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(learningMode) : 'mode-' + learningMode}">
            <!-- Review Mode Banner (shown only when in explicit review mode) -->
            ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('checkReflect', state) : ''}

            <!-- Header Card matching Reference 12 -->
            <div class="card mission-header-card">
              <div class="mission-header-top-row">
                <span class="badge badge-check-reflect">CHECK &amp; REFLECT</span>
                <span class="mission-top-stats">Progress: 100% | ${(currentTopic && currentTopic.metadata && currentTopic.metadata.estimatedMinutes) || 35} min completed | 0 min remaining</span>
              </div>
              <div class="mission-header-main-row">
                <div class="mission-header-title-block">
                  <h1 class="mission-title">
                    ${topicTitle} Mission Complete
                    <span class="mission-complete-badge">MISSION COMPLETE ✓</span>
                  </h1>
                  <div class="mission-subtitle ${learningMode}">Hoàn thành hành trình ${topicTitleVi}</div>
                </div>
                <div class="mission-journey-strip-wrap">
                  ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(state) : ''}
                </div>
              </div>
            </div>

            <!-- 3-Column Desktop Grid matching Reference 12 -->
            <div class="mission-complete-grid">
              <!-- COLUMN 1: FINAL CHECK -->
              <div class="mission-col mission-col-1">
                <div class="card mission-card">
                  <div class="mission-card-title-row">
                    <span class="mission-card-title">FINAL CHECK</span>
                    <span class="mission-card-watermark">🧬</span>
                  </div>

                  <!-- Dynamic Score Pills -->
                  <div class="final-check-pills-row">
                    <div class="score-pill neutral" id="final-score-pill">
                      ${score} / ${total} correct
                      ${learningMode === 'bridge' ? `<span class="pill-vi">(${score}/${total} câu đúng)</span>` : ''}
                    </div>
                    <div class="score-pill mastered" id="mastered-pill">
                      MASTERED:<br>${mastered} concepts
                      ${learningMode === 'bridge' ? `<span class="pill-vi">(Nắm vững: ${mastered} khái niệm)</span>` : ''}
                    </div>
                    <div class="score-pill review" id="review-pill">
                      REVIEW:<br>${reviewCount} concept${reviewCount === 1 ? '' : 's'}
                      ${learningMode === 'bridge' ? `<span class="pill-vi">(Cần ôn: ${reviewCount} khái niệm)</span>` : ''}
                    </div>
                  </div>

                  <!-- 5 Question Results Rows -->
                  <div class="result-rows-list">
                    ${results.map((r, idx) => `
                      <div class="result-row ${r.isCorrect ? 'correct' : 'incorrect'}">
                        <span class="result-num">${idx + 1}</span>
                        <span class="result-status-icon ${r.isCorrect ? 'correct' : 'incorrect'}">
                          ${r.isCorrect ? '✓' : '!'}
                        </span>
                        <span class="result-concept-text">
                          ${r.conceptTitle}
                        </span>
                      </div>
                    `).join('')}
                  </div>

                  <!-- Dynamic Review Target Box -->
                  ${reviewCount > 0 ? `
                    <div class="review-target-box amber">
                      <div class="review-target-header">
                        <span class="review-target-icon">!</span>
                        <span class="review-target-label">REVIEW TARGET</span>
                      </div>
                      <div class="review-target-concept-name">${supportInfo.title}</div>
                      <ul class="review-target-tips-list">
                        ${(supportInfo.tips || []).map(tip => `<li>• ${tip}</li>`).join('')}
                      </ul>
                      <a href="${supportInfo.route}" class="btn-review-target-action">
                        Review later in ${(supportInfo.title.indexOf('Primer') !== -1 || supportInfo.title.indexOf('Helicase') !== -1) ? 'BioLexicon' : 'learning stage'} →
                      </a>
                    </div>
                  ` : `
                    <div class="review-target-box green">
                      <div class="review-target-header">
                        <span class="review-target-icon green">✓</span>
                        <span class="review-target-label green">NO CRITICAL REVIEW TARGETS ✓</span>
                      </div>
                      <div class="review-target-concept-name" style="color: #15803D;">Mastery Demonstrated</div>
                      <p style="font-size: 12px; color: #166534; margin: 6px 0 10px; line-height: 1.4;">
                        Your final check shows strong understanding of the core ${topicTitle.toLowerCase()} concepts.
                      </p>
                      <a href="${(currentTopic && currentTopic.routes && (currentTopic.routes.landing || currentTopic.routes.dashboard)) || '#/dna-replication/dashboard'}" class="btn-review-target-action green">
                        Explore further topics →
                      </a>
                    </div>
                  `}

                  <!-- Retry Final Check Secondary Button -->
                  <button type="button" class="btn btn-outline btn-block btn-retry-check" id="btn-retry-final-check" style="margin-top: 14px; width: 100%;">
                    RETRY FINAL CHECK
                  </button>
                </div>
              </div>

              <!-- COLUMN 2: WHAT YOU CAN NOW DO & JOURNEY -->
              <div class="mission-col mission-col-2">
                <!-- What You Can Now Do Card -->
                <div class="card mission-card">
                  <div class="mission-card-title-row">
                    <span class="mission-card-title">WHAT YOU CAN NOW DO</span>
                    <span class="mission-card-watermark">📈</span>
                  </div>
                  <div class="capabilities-list">
                    ${isGene ? `
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain the flow of genetic information from DNA to RNA to protein.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Use key scientific vocabulary accurately (transcription, translation, codon).</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Describe transcription by RNA polymerase in the nucleus.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain mRNA processing and genetic code translation by ribosomes.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Identify the roles of mRNA, tRNA anticodons, and amino acids.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Connect gene expression to protein synthesis and cellular traits.</span>
                      </div>
                    ` : (resolvedTid === 'dna-replication' ? `
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain the semi-conservative process of DNA replication.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Use key scientific vocabulary accurately.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Distinguish leading and lagging strand synthesis.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Describe why both strands are synthesized 5′ → 3′.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Identify the roles of helicase, DNA polymerase, primer, and ligase.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Connect DNA replication to cell division.</span>
                      </div>
                    ` : (resolvedTid === 'gene-regulation' ? `
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain the lac operon architecture (P, O, lacZ, lacY, lacA) and the independent role of regulatory gene lacI.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Accurately describe why lacI lies outside the operon and is constitutively expressed.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Trace the causal molecular chain of the OFF state when lactose is absent (repressor docks operator).</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Trace the causal molecular chain of the ON state when lactose is present (allolactose inactives repressor).</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain the biological significance of gene regulation in conserving cellular energy and metabolites.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Use key scientific vocabulary (promoter, operator, repressor, inducer, polycistronic mRNA) accurately.</span>
                      </div>
                    ` : (resolvedTid === 'gene-mutation' ? `
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Distinguish the 3 forms of point mutations (substitution, insertion, deletion) and their consequences on the reading frame.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain the 3-round DNA replication mechanism of 5-bromouracil (5-BU) inducing A-T to G-C base-pair substitution.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Contrast silent, missense, and nonsense mutations using genetic code degeneracy and the sickle cell model.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Describe physical mutagens (UV-induced thymine dimers) and spontaneous rare tautomeric base shifts (G*).</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Explain the evolutionary role of gene mutations as the ultimate source of new alleles for natural selection.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Use key scientific vocabulary (point mutation, frameshift, 5-BU, mutagen, tautomer, allele) accurately.</span>
                      </div>
                    ` : `
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Master core scientific principles and mechanisms of ${topicTitle}.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Use key scientific vocabulary in both English and Vietnamese accurately.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Apply conceptual models to solve biological scenarios and questions.</span>
                      </div>
                      <div class="capability-item">
                        <span class="cap-check">✓</span>
                        <span class="cap-text">Construct evidence-based scientific explanations for molecular processes.</span>
                      </div>
                    `)))}
                  </div>
                </div>

                <!-- Split Cards Row: Science English Growth & Your Journey -->
                <div class="split-cards-row">
                  <div class="card mission-subcard science-growth-card">
                    <div class="subcard-title">
                      <span>📊 SCIENCE ENGLISH GROWTH</span>
                    </div>
                    <p class="science-growth-text">
                      You strengthened your scientific English by explaining ${topicTitle} clearly and accurately.
                    </p>
                  </div>

                  <div class="card mission-subcard journey-metrics-card">
                    <div class="subcard-title">
                      <span>📋 YOUR JOURNEY</span>
                    </div>
                    <div class="journey-metric-list">
                      <div class="journey-metric-item">🕒 ${(currentTopic && currentTopic.metadata && currentTopic.metadata.estimatedMinutes) || 35} min learning time</div>
                      <div class="journey-metric-item">📋 8 / 8 stages completed</div>
                      <div class="journey-metric-item">📖 ${(currentTopic && currentTopic.biolexicon && currentTopic.biolexicon.terms ? currentTopic.biolexicon.terms.length : 12)} core terms explored</div>
                      <div class="journey-metric-item">🧪 1 Visual Lab completed</div>
                      <div class="journey-metric-item">💬 1 scientific explanation completed</div>
                      <div class="journey-metric-item">✓ Final check completed</div>
                    </div>
                  </div>
                </div>

                <!-- Topic Complete Banner -->
                <div class="mission-dna-complete-banner">
                  ${topicTitle.toUpperCase()} COMPLETE ✓
                </div>
              </div>

              <!-- COLUMN 3: REFLECT & YOUR NEXT REVIEW -->
              <div class="mission-col mission-col-3">
                <!-- Reflect Summary Card -->
                <div class="card mission-card">
                  <div class="mission-card-title-row">
                    <span class="mission-card-title">REFLECT</span>
                    <span class="mission-card-watermark">💬</span>
                  </div>

                  <div class="reflect-summary-prompt">What idea is now clearest to you?</div>
                  <div class="reflect-summary-choice" id="summary-clearest-choice">
                    ${clearestChoice}
                  </div>

                  <div class="reflect-summary-prompt" style="margin-top: 12px;">What do you still want to review?</div>
                  <div class="reflect-summary-choice" id="summary-review-choice">
                    ${reviewChoice}
                  </div>

                  <div class="reflect-summary-prompt" style="margin-top: 12px;">How confident do you feel explaining ${topicTitle}?</div>
                  <div class="confidence-pills-row">
                    <div class="conf-pill ${confidenceChoice === 'Not confident' ? 'active' : ''}">Not confident</div>
                    <div class="conf-pill ${confidenceChoice === 'A bit unsure' ? 'active' : ''}">A bit unsure</div>
                    <div class="conf-pill ${confidenceChoice === 'Ready to explain' ? 'active' : ''}">Ready to explain</div>
                  </div>
                </div>

                <!-- Your Next Review Card -->
                <div class="card mission-subcard next-review-card">
                  <div class="mission-card-title-row" style="margin-bottom: 10px;">
                    <span class="subcard-title-text">YOUR NEXT REVIEW</span>
                    <span class="subcard-watermark">📅</span>
                  </div>
                  ${nextReviewMode === 'none' ? `
                    <div style="font-size: 13.5px; font-weight: 700; color: #15803D; margin: 4px 0 10px;" id="next-review-recommended">
                      No review needed right now ✓
                    </div>
                    <div class="review-info-row">
                      <span class="review-info-label">Optional:</span>
                      <span class="review-info-val">${resolvedTid === 'dna-replication' ? 'Retry Spot the Error' : 'Review practice activities'}</span>
                    </div>
                    <div class="next-review-subnote">
                      Optional review remains available from My Progress.
                    </div>
                  ` : `
                    <div class="review-info-row">
                      <span class="review-info-label">${nextReviewLabel}</span>
                      <span class="review-info-val" id="next-review-recommended">${nextReviewTitle}</span>
                    </div>
                    <div class="review-info-row">
                      <span class="review-info-label">Optional:</span>
                      <span class="review-info-val">${resolvedTid === 'dna-replication' ? 'Retry Spot the Error' : 'Review practice activities'}</span>
                    </div>
                    <div class="review-info-row">
                      <span class="review-info-label">Suggested review time:</span>
                      <span class="review-info-val">3 min</span>
                    </div>
                    <div class="next-review-subnote">
                      Review is optional and can be completed later from My Progress.
                    </div>
                  `}
                </div>

                <!-- Primary CTA Button -->
                <a href="${(currentTopic && currentTopic.routes && currentTopic.routes.progress) || `#/my-progress/${resolvedTid}`}" class="mission-return-progress-btn" id="btn-return-my-progress">
                  RETURN TO MY PROGRESS →
                  ${learningMode === 'bridge' ? '<span style="display: block; font-size: 11.5px; opacity: 0.9; font-weight: 600;">(QUAY LẠI BÁO CÁO TIẾN ĐỘ)</span>' : ''}
                </a>
              </div>
            </div>
          </div>
        `;
      }

      // OTHERWISE: RENDER INTERACTIVE STAGE 8 WORKSPACE (Part A: Final Check & Part B: Reflect)
      const finalCheckData = getTopicFinalCheckQuestions(currentTopic);
      const reflectionData = (currentTopic && currentTopic.reflection) || (currentTopic && currentTopic.checkReflect && currentTopic.checkReflect.reflection) || data.reflection || {};
      const draftAns = (checkReflectSession && checkReflectSession.selectedAnswers && Object.keys(checkReflectSession.selectedAnswers).length > 0)
        ? checkReflectSession.selectedAnswers
        : (draftAnswers || (finalCheck && finalCheck.answers) || {});
      const draftClr = (checkReflectSession && checkReflectSession.clearestIdea) ? checkReflectSession.clearestIdea : (draftReflection.clearestIdea || reflection.clearestIdea || '');
      const draftRev = (checkReflectSession && checkReflectSession.reviewTarget) ? checkReflectSession.reviewTarget : (draftReflection.reviewTarget || reflection.reviewTarget || '');
      const draftCnf = (checkReflectSession && checkReflectSession.confidence) ? checkReflectSession.confidence : (draftReflection.confidence || reflection.confidence || '');

      // Incorrect concepts from submitted Final Check (if submitted earlier)
      const incorrectConcepts = (finalCheck.incorrectConcepts) || [];

      const QUESTION_REVIEW_MAP = (resolvedTid !== 'dna-replication')
        ? finalCheckData.map((q, idx) => ({
            id: q.id || `q${idx + 1}`,
            conceptId: q.conceptId || q.id || `q${idx + 1}`,
            title: q.concept || q.conceptTitle || q.title || q.question || `Question ${idx + 1}`
          }))
        : [
            { id: 'q1', conceptId: 'purposeOfReplication', title: 'Purpose of DNA replication' },
            { id: 'q2', conceptId: 'enzymeRoles', title: 'Enzyme roles' },
            { id: 'q3', conceptId: 'leadingLagging', title: 'Leading and lagging strand synthesis' },
            { id: 'q4', conceptId: 'direction5to3', title: '5′ → 3′ synthesis direction' },
            { id: 'q5', conceptId: 'primerLigase', title: 'Primer and DNA ligase roles' }
          ];

      const DEFAULT_REVIEW_OPTIONS = (reflectionData && reflectionData.reviewOptions)
        || (reflectionData && reflectionData.conceptChoices)
        || ((resolvedTid !== 'dna-replication')
            ? finalCheckData.map((q, idx) => q.concept || q.conceptTitle || q.title || q.question || `Concept ${idx + 1}`)
            : [
                "Primer and DNA ligase roles",
                "5′ → 3′ synthesis direction",
                "Leading and lagging strand synthesis",
                "Enzyme roles",
                "Purpose of DNA replication",
                "Nothing right now"
              ]);

      const REVIEW_OPTIONS_VI = (reflectionData && reflectionData.reviewOptionsVi && Array.isArray(reflectionData.reviewOptionsVi)) ? (function() {
        const map = {};
        DEFAULT_REVIEW_OPTIONS.forEach((opt, idx) => {
          map[opt] = reflectionData.reviewOptionsVi[idx] || opt;
        });
        return map;
      })() : {
        "Primer and DNA ligase roles": "Vai trò của primer và DNA ligase",
        "5′ → 3′ synthesis direction": "Chiều tổng hợp 5′ → 3′",
        "Leading and lagging strand synthesis": "Tổng hợp mạch sớm và mạch muộn",
        "Enzyme roles": "Vai trò của các enzyme",
        "Purpose of DNA replication": "Mục đích tái bản DNA",
        "Nothing right now": "Không cần thêm lúc này"
      };

      // Determine dynamic options for Reflection Prompt 2 (docs/20A Sections 6 & 7)
      let dynamicReviewOptions = DEFAULT_REVIEW_OPTIONS.slice();
      if (isFinalCheckSubmitted && !isRetrying) {
        if (incorrectConcepts.length > 0) {
          const prioritized = [];
          incorrectConcepts.forEach(cId => {
            const mapped = QUESTION_REVIEW_MAP.find(m => m.conceptId === cId || m.id === cId);
            const title = mapped ? mapped.title : cId;
            if (prioritized.indexOf(title) === -1) {
              prioritized.push(title);
            }
          });
          const rest = DEFAULT_REVIEW_OPTIONS.filter(opt => opt !== 'Nothing right now' && prioritized.indexOf(opt) === -1);
          dynamicReviewOptions = prioritized.concat(rest).concat(['Nothing right now']);
        } else {
          // If Final Check is 5/5, place "Nothing right now" at top without auto-selecting
          const rest = DEFAULT_REVIEW_OPTIONS.filter(opt => opt !== 'Nothing right now');
          dynamicReviewOptions = ['Nothing right now'].concat(rest);
        }
      }

      const isFinalSubmitted = isFinalCheckSubmitted && !isRetrying;
      const canSubmitReflection = isFinalSubmitted && !!draftClr && !!draftRev && !!draftCnf;

      return `
        <div class="page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(learningMode) : 'mode-' + learningMode}">
          <!-- Top metadata row -->
          <div class="discover-top-meta-row">
            <div class="discover-breadcrumb">
              Biology 12 · ${topicDomain} &gt; ${topicTitle} &gt; CHECK &amp; REFLECT
            </div>
            <div class="discover-progress-summary">
              Progress: ${state.progress}% | ${state.timeCompleted} min completed | ${state.timeRemaining} min remaining
            </div>
          </div>

          <!-- Compact Journey Strip (8 stages) -->
          ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(state) : ''}

          <!-- Review Mode Banner (shown only when in explicit review mode) -->
          ${window.BioBridgeComponents.renderReviewBanner ? window.BioBridgeComponents.renderReviewBanner('checkReflect', state) : ''}

          <!-- Header Section -->
          <div class="explain-header-section check-reflect-header-section">
            <div class="explain-badge">CHECK &amp; REFLECT</div>
            <h1 class="explain-title">${(currentTopic && currentTopic.checkReflect && currentTopic.checkReflect.title) || (data.checkReflect && data.checkReflect.title) || 'Final Check & Reflection'}</h1>
            ${(learningMode !== 'immersion') ? `<div class="explain-subtitle ${learningMode}">${(currentTopic && currentTopic.checkReflect && currentTopic.checkReflect.titleVi) || (data.checkReflect && data.checkReflect.titleVi) || 'Kiểm tra cuối và tự đánh giá'}</div>` : ''}
            <p class="explain-desc">
              Check your understanding, identify one review target, and reflect on your learning about ${topicTitle.toLowerCase()}.
              ${(learningMode !== 'immersion') ? `<span class="explain-desc-vi"><br>Kiểm tra mức độ hiểu bài, xác định một mục tiêu ôn tập và tự đánh giá hành trình học tập về ${topicTitleVi.toLowerCase()}.</span>` : ''}
            </p>
          </div>

          <!-- 2-Column Workspace Grid -->
          <div class="check-reflect-workspace-grid">
            <!-- PART A: FINAL CHECK -->
            <div class="workspace-col workspace-col-final-check">
              <div class="card check-card">
                <div class="check-card-header">
                  <div>
                    <h2 class="check-part-title">PART A: FINAL CHECK</h2>
                    ${(learningMode !== 'immersion') ? `<div class="check-part-vi bridge">Kiểm tra cuối</div>` : ''}
                  </div>
                  <span class="badge" style="background: #E2E8F0; color: #334155;">5 QUESTIONS</span>
                </div>
                <p class="check-part-desc">
                  Answer all 5 questions to test your core understanding of ${topicTitle}.
                </p>

                <!-- Validation banner -->
                <div class="validation-banner" id="final-check-validation" style="${(typeof checkReflectSession !== 'undefined' && checkReflectSession.showFinalCheckError) ? 'display: block;' : 'display: none;'}">
                  Please answer all five questions before submitting.
                </div>

                ${(isFinalCheckSubmitted && !isRetrying) ? `
                  <!-- Final Check Submitted Summary -->
                  <div class="check-submitted-banner">
                    ✓ Final Check submitted (${finalCheck.score}/5 correct).
                    ${learningMode === 'bridge' ? `<div class="banner-vi" style="font-size: 12px; margin-top: 3px; opacity: 0.9;">Đã nộp bài kiểm tra cuối (${finalCheck.score}/5 câu đúng).</div>` : ''}
                    ${!isReflectionSubmitted ? `<br><small>Complete Part B on the right to complete the ${topicTitle.toLowerCase()} mission.${learningMode === 'bridge' ? ' (Hoàn thành Phần B bên phải để hoàn tất chủ đề).' : ''}</small>` : ''}
                  </div>

                  <div class="final-check-pills-row" style="margin-bottom: 16px;">
                    <div class="score-pill neutral">${finalCheck.score} / ${finalCheck.total || 5} correct${learningMode === 'bridge' ? `<span class="pill-vi">(${finalCheck.score}/${finalCheck.total || 5} câu đúng)</span>` : ''}</div>
                    <div class="score-pill mastered">MASTERED:<br>${finalCheck.masteredConcepts} concepts${learningMode === 'bridge' ? `<span class="pill-vi">(Nắm vững: ${finalCheck.masteredConcepts} khái niệm)</span>` : ''}</div>
                    <div class="score-pill review">REVIEW:<br>${finalCheck.reviewConcepts} concept(s)${learningMode === 'bridge' ? `<span class="pill-vi">(Cần ôn: ${finalCheck.reviewConcepts} khái niệm)</span>` : ''}</div>
                  </div>

                  <!-- Questions results with feedback Accordion -->
                  <div class="submitted-questions-list">
                    ${(finalCheck.results || []).map((r, qIdx) => {
                      const qId = r.id || `q${qIdx + 1}`;
                      const isOpen = (typeof checkReflectSession !== 'undefined' && checkReflectSession.accordionOpen && checkReflectSession.accordionOpen[qId] !== undefined)
                        ? checkReflectSession.accordionOpen[qId]
                        : (!r.isCorrect || qIdx === 0);
                      return `
                        <div class="submitted-q-item ${r.isCorrect ? 'correct' : 'incorrect'}">
                          <div class="submitted-q-header accordion-toggle" data-accordion-q="${qId}">
                            <span class="result-num">${qIdx + 1}</span>
                            <span class="result-status-icon ${r.isCorrect ? 'correct' : 'incorrect'}">
                              ${r.isCorrect ? '✓' : '!'}
                            </span>
                            <span class="submitted-q-concept">
                              ${r.conceptTitle}
                              ${(learningMode === 'bridge' && r.conceptTitleVi) ? `<span class="concept-vi" style="font-weight: normal; opacity: 0.85;">(${r.conceptTitleVi})</span>` : ''}
                            </span>
                            <span class="badge ${r.isCorrect ? 'badge-success' : 'badge-warning'}" style="margin-left: auto;">
                              ${r.isCorrect ? 'Correct ✓' : 'Needs review'}
                              ${learningMode === 'bridge' ? `<span style="font-weight: normal; font-size: 10.5px;">(${r.isCorrect ? 'Đúng' : 'Cần ôn'})</span>` : ''}
                            </span>
                            <span class="accordion-chevron ${isOpen ? 'open' : ''}">▾</span>
                          </div>
                          <div class="submitted-q-body ${isOpen ? 'open' : ''}">
                            <div class="submitted-q-explanation">
                              ${r.explanation}
                              ${(learningMode === 'bridge' && r.explanationVi) ? `<div class="feedback-vi" style="color: var(--brand-primary, #2F7D32); margin-top: 4px;">${r.explanationVi}</div>` : ''}
                            </div>
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>

                  <div style="margin-top: 16px;">
                    <button type="button" class="btn btn-outline" id="btn-retry-final-check">
                      RETRY FINAL CHECK
                      ${learningMode === 'bridge' ? '<span style="display: block; font-size: 11px; font-weight: 600; opacity: 0.85;">(LÀM LẠI KIỂM TRA CUỐI)</span>' : ''}
                    </button>
                  </div>
                ` : `
                  <!-- Interactive 5 Questions List -->
                  <div class="check-questions-list">
                    ${finalCheckData.map((q, qIdx) => {
                      const qKey = q.id || `q${qIdx + 1}`;
                      const currentSelected = draftAns[qKey] || '';
                      return `
                        <div class="check-question-block" data-q="${qKey}">
                          <div class="check-question-header">
                            <span class="q-num-badge">${qIdx + 1}</span>
                            <div class="q-text-wrap">
                              <div class="q-title">${q.question || q.prompt || ''}</div>
                              ${(learningMode !== 'immersion' && (q.questionVi || q.promptVi)) ? `<div class="q-title-vi ${learningMode}">${q.questionVi || q.promptVi}</div>` : ''}
                            </div>
                          </div>
                          <div class="check-options-list">
                            ${(q.options || []).map((opt, optIdx) => {
                              const letter = String.fromCharCode(65 + optIdx);
                              const optText = (typeof opt === 'string') ? opt : (opt.text || opt.label || opt.id || '');
                              const optVal = (typeof opt === 'string') ? opt : (opt.id || opt.text || letter.toLowerCase());
                              const optVi = (typeof opt === 'object' && opt.textVi) ? opt.textVi : ((q.optionsVi && q.optionsVi[optIdx]) ? q.optionsVi[optIdx] : '');
                              const isSelected = (currentSelected === optVal) || (currentSelected === optText) || (currentSelected === letter) || (currentSelected === letter.toLowerCase());
                              return `
                                <button type="button" class="check-opt-btn ${isSelected ? 'selected' : ''}" data-q="${qKey}" data-opt="${optVal}" data-letter="${letter}">
                                  <span class="opt-letter">${letter}.</span>
                                  <span class="opt-content">
                                    <span class="opt-text">${optText}</span>
                                    ${(learningMode === 'bridge' && optVi) ? `<span class="opt-vi bridge">${optVi}</span>` : ''}
                                  </span>
                                </button>
                              `;
                            }).join('')}
                          </div>
                        </div>
                      `;
                    }).join('')}
                  </div>

                  <div class="check-actions-row" style="display: flex; gap: 10px; margin-top: 16px;">
                    <button type="button" class="btn btn-primary btn-lg" id="btn-submit-final-check" style="flex: 1;">
                      SUBMIT FINAL CHECK
                    </button>
                    ${isRetrying ? `
                      <button type="button" class="btn btn-outline btn-lg" id="btn-cancel-retry-check">
                        CANCEL RETRY
                      </button>
                    ` : ''}
                  </div>
                `}
              </div>
            </div>

            <!-- PART B: REFLECT -->
            <div class="workspace-col workspace-col-reflect">
              <div class="card check-card">
                <div class="check-card-header">
                  <div>
                    <h2 class="check-part-title">PART B: REFLECT</h2>
                    ${(learningMode !== 'immersion') ? `<div class="check-part-vi bridge">Tự đánh giá</div>` : ''}
                  </div>
                  <span class="badge" style="background: #E2E8F0; color: #334155;">3 PROMPTS</span>
                </div>
                <p class="check-part-desc">
                  Reflect on what you understand, what you want to review, and your confidence.
                </p>

                <!-- Validation banner -->
                <div class="validation-banner" id="reflection-validation" style="${(typeof checkReflectSession !== 'undefined' && checkReflectSession.showReflectionError) ? 'display: block;' : 'display: none;'}">
                  Please complete all three reflection prompts before submitting.
                </div>

                ${isReflectionSubmitted ? `
                  <!-- Reflection Submitted Summary -->
                  <div class="reflect-submitted-banner">
                    ✓ Reflection submitted.
                    ${!isFinalCheckSubmitted ? `<br><small>Complete Part A on the left to complete the ${topicTitle.toLowerCase()} mission.</small>` : ''}
                  </div>

                  <div class="reflect-summary-prompt">What idea is now clearest to you?</div>
                  <div class="reflect-summary-choice">${reflection.clearestIdea}</div>

                  <div class="reflect-summary-prompt" style="margin-top: 12px;">What do you still want to review?</div>
                  <div class="reflect-summary-choice">${reflection.reviewTarget}</div>

                  <div class="reflect-summary-prompt" style="margin-top: 12px;">How confident do you feel explaining ${topicTitle.toLowerCase()}?</div>
                  <div class="confidence-pills-row" style="margin-top: 6px;">
                    <div class="conf-pill ${reflection.confidence === 'Not confident' ? 'active' : ''}">Not confident</div>
                    <div class="conf-pill ${reflection.confidence === 'A bit unsure' ? 'active' : ''}">A bit unsure</div>
                    <div class="conf-pill ${reflection.confidence === 'Ready to explain' ? 'active' : ''}">Ready to explain</div>
                  </div>
                ` : `
                  <!-- Interactive Reflection Prompts -->
                  <div class="reflection-prompts-list">
                    <!-- Prompt 1: Clearest Idea -->
                    <div class="reflection-prompt-block">
                      <div class="reflect-prompt-label">1. ${reflectionData.clearestIdeaQuestion || 'What idea is now clearest to you?'}</div>
                      ${(learningMode !== 'immersion' && reflectionData.clearestIdeaQuestionVi) ? `<div class="reflect-prompt-vi ${learningMode}">${reflectionData.clearestIdeaQuestionVi}</div>` : ''}
                      <div class="reflect-options-list" style="margin-top: 8px;">
                        ${(reflectionData.clearestIdeaOptions || []).map((opt, oIdx) => {
                          const isSel = (draftClr === opt);
                          const optVi = (reflectionData.clearestIdeaOptionsVi && reflectionData.clearestIdeaOptionsVi[oIdx]) ? reflectionData.clearestIdeaOptionsVi[oIdx] : '';
                          return `
                            <button type="button" class="reflect-opt-btn ${isSel ? 'selected' : ''}" data-prompt="clearest" data-val="${opt}">
                              <span class="reflect-opt-text">${opt}</span>
                              ${(learningMode === 'bridge' && optVi) ? `<span class="reflect-opt-vi bridge">${optVi}</span>` : ''}
                            </button>
                          `;
                        }).join('')}
                      </div>
                    </div>

                    <!-- Prompt 2: Review Target (dynamically prioritized) -->
                    <div class="reflection-prompt-block" style="margin-top: 16px;">
                      <div class="reflect-prompt-label">2. ${reflectionData.reviewQuestion || 'What do you still want to review?'}</div>
                      ${(learningMode !== 'immersion' && reflectionData.reviewQuestionVi) ? `<div class="reflect-prompt-vi ${learningMode}">${reflectionData.reviewQuestionVi}</div>` : ''}
                      <div class="reflect-options-list" style="margin-top: 8px;">
                        ${dynamicReviewOptions.map((opt) => {
                          const isSel = (draftRev === opt);
                          const optVi = REVIEW_OPTIONS_VI[opt] || '';
                          return `
                            <button type="button" class="reflect-opt-btn ${isSel ? 'selected' : ''}" data-prompt="review" data-val="${opt}">
                              <span class="reflect-opt-text">${opt}</span>
                              ${(learningMode === 'bridge' && optVi) ? `<span class="reflect-opt-vi bridge">${optVi}</span>` : ''}
                            </button>
                          `;
                        }).join('')}
                      </div>
                    </div>

                    <!-- Prompt 3: Confidence -->
                    <div class="reflection-prompt-block" style="margin-top: 16px;">
                      <div class="reflect-prompt-label">3. ${reflectionData.confidenceQuestion || `How confident do you feel explaining ${topicTitle.toLowerCase()}?`}</div>
                      ${(learningMode !== 'immersion' && (reflectionData.confidenceQuestionVi || learningMode === 'bridge')) ? `<div class="reflect-prompt-vi ${learningMode}">${reflectionData.confidenceQuestionVi || `Mức độ tự tin của bạn khi giải thích về ${topicTitleVi.toLowerCase()}?`}</div>` : ''}
                      <div class="reflect-confidence-buttons-row" style="display: flex; gap: 8px; margin-top: 8px;">
                        ${(reflectionData.confidenceOptions || ['Not confident', 'A bit unsure', 'Ready to explain']).map((opt) => {
                          const isSel = (draftCnf === opt);
                          return `
                            <button type="button" class="reflect-conf-btn ${isSel ? 'selected' : ''}" data-prompt="confidence" data-val="${opt}" style="flex: 1; padding: 10px 8px; border-radius: 6px; font-size: 12.5px; font-weight: 600; cursor: pointer; text-align: center; border: 1.5px solid ${isSel ? '#1E5E3A' : '#CBD5E1'}; background: ${isSel ? '#1E5E3A' : '#FFFFFF'}; color: ${isSel ? '#FFFFFF' : '#334155'}; transition: all 0.15s;">
                              ${opt}
                            </button>
                          `;
                        }).join('')}
                      </div>
                    </div>
                  </div>

                  <div class="reflect-actions-row" style="margin-top: 20px;">
                    ${!isFinalSubmitted ? `
                      <div class="reflection-helper-note" id="reflection-helper-note">
                        Complete the Final Check first so your reflection can use your actual learning results.
                      </div>
                    ` : ''}
                    <button type="button" class="btn btn-primary btn-lg btn-submit-reflection ${!canSubmitReflection ? 'btn-disabled' : ''}" id="btn-submit-reflection" style="width: 100%;" ${!canSubmitReflection ? 'disabled aria-disabled="true"' : 'aria-disabled="false"'}>
                      SUBMIT REFLECTION
                    </button>
                  </div>
                `}
              </div>
            </div>
          </div>
        </div>
      `;
    },

    // SCREEN 13: MY PROGRESS (docs/21_BUILD_MY_PROGRESS.md & docs/27E1 Topic Isolation Hotfix)
    // Post-journey dashboard reflecting actual learner state with 100% topic context isolation
    renderMyProgress: function(topicIdParam) {
      const data = window.BIOBRIDGE_DATA;

      // Section 5: Resolve topicId strictly from parameter, current route, or registry
      const hash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash : '';
      const cleanHash = hash.split('?')[0];

      let topicId = topicIdParam || null;
      if (!topicId) {
        const progMatch = cleanHash.match(/^#\/my-progress\/([^/?#]+)/);
        if (progMatch && progMatch[1]) {
          topicId = progMatch[1].trim();
        }
      }

      if (!topicId && window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.resolveTopicFromRoute === 'function') {
        topicId = window.BioBridgeTopicRegistry.resolveTopicFromRoute(cleanHash);
      }

      if (!topicId && window.BioBridgeState && typeof window.BioBridgeState.getActiveTopicId === 'function') {
        topicId = window.BioBridgeState.getActiveTopicId();
      }

      if (!topicId) {
        topicId = 'dna-replication';
      }

      // Sync active topic in state
      if (window.BioBridgeState && typeof window.BioBridgeState.setActiveTopicId === 'function') {
        window.BioBridgeState.setActiveTopicId(topicId);
      }

      // Section 5 & 7: Package and metadata source of truth
      const reg = window.BioBridgeTopicRegistry;
      const currentTopic = (reg && typeof reg.get === 'function') ? reg.get(topicId) : null;
      const isGene = (topicId === 'gene-expression');

      // Section 6: State source of truth via BioBridgeTopicStateAdapter (read-only, zero cross-topic contamination)
      const adapterState = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.load === 'function')
        ? window.BioBridgeTopicStateAdapter.load(topicId)
        : null;
      const fallbackState = (window.BioBridgeState && typeof window.BioBridgeState.getState === 'function')
        ? window.BioBridgeState.getState(topicId)
        : { learningMode: 'scaffold', topicId: topicId };
      const state = adapterState || fallbackState || { learningMode: 'scaffold', topicId: topicId };
      state.topicId = topicId;

      // Generic topic summary
      const summary = (window.BioBridgeTopicStateAdapter && typeof window.BioBridgeTopicStateAdapter.getTopicSummary === 'function')
        ? window.BioBridgeTopicStateAdapter.getTopicSummary(topicId)
        : null;

      const mode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : (state.learningMode || 'scaffold');

      // Topic metadata
      const topicTitle = (currentTopic && currentTopic.metadata && currentTopic.metadata.title) ? currentTopic.metadata.title : (isGene ? 'Gene Expression' : 'DNA Replication');
      const topicTitleVi = (currentTopic && currentTopic.metadata && currentTopic.metadata.titleVi) ? currentTopic.metadata.titleVi : (isGene ? 'Biểu hiện gene' : 'Tái bản DNA');
      const domainLabel = (currentTopic && currentTopic.metadata && currentTopic.metadata.domain) ? ('BIOLOGY 12 · ' + currentTopic.metadata.domain.toUpperCase()) : 'BIOLOGY 12 · MOLECULAR GENETICS';
      const estimatedMinutes = (currentTopic && currentTopic.metadata && typeof currentTopic.metadata.estimatedMinutes === 'number') ? currentTopic.metadata.estimatedMinutes : (isGene ? 36 : 35);
      const stages = (currentTopic && Array.isArray(currentTopic.stages) && currentTopic.stages.length > 0)
        ? currentTopic.stages
        : ((window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages) || []);
      const rawCompletedStages = (state.completedStages && Array.isArray(state.completedStages))
        ? state.completedStages
        : ((summary && Array.isArray(summary.effectiveCompletedStages)) ? summary.effectiveCompletedStages : []);
      const canonicalStageIds = (stages && stages.length > 0)
        ? stages.map(s => s.id)
        : ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames', 'explain', 'checkReflect'];
      const completedStages = [];
      rawCompletedStages.forEach(sid => {
        const canonicalId = (sid === 'practice') ? 'practiceGames' : sid;
        if (canonicalStageIds.indexOf(canonicalId) !== -1 && completedStages.indexOf(canonicalId) === -1) {
          completedStages.push(canonicalId);
        }
      });
      const isJourneyCompleted = !!(state.journeyCompleted || (summary && summary.isCompleted) || (stages.length > 0 && completedStages.length >= stages.length));

      const completedJourneys = isJourneyCompleted ? 1 : (window.BioBridgeState ? window.BioBridgeState.getCompletedJourneyCount(state, currentTopic) : 0);
      const learningTimeMinutes = (summary && typeof summary.timeCompleted === 'number')
        ? summary.timeCompleted
        : (typeof state.timeCompleted === 'number' ? state.timeCompleted : (isJourneyCompleted ? estimatedMinutes : 0));
      const learningTime = learningTimeMinutes + ' min';
      const maxTerms = (currentTopic && currentTopic.biolexicon && currentTopic.biolexicon.terms) ? currentTopic.biolexicon.terms.length : (isGene ? 12 : 12);
      const coreTermsCount = summary ? summary.exploredTermsCount : (window.BioBridgeState ? window.BioBridgeState.getCoreTermsExplored(state, currentTopic) : (isJourneyCompleted ? maxTerms : 0));
      const readiness = window.BioBridgeState ? window.BioBridgeState.getCurrentReadiness(state) : 'Not rated';
      const resolver = window.BioBridgeBilingualResolver;
      const confResolved = resolver ? resolver.resolveConfidence(readiness) : { en: readiness, vi: '' };

      // Section 13: Final Check score isolation
      const fc = (state.checkReflect && state.checkReflect.finalCheck) || {};
      const hasFinalCheck = !!(fc && (fc.submitted || (typeof fc.score === 'number' && fc.score !== null) || (state.finalCheckCorrect !== null && state.finalCheckCorrect !== undefined)));
      const scoreInfo = window.BioBridgeState ? window.BioBridgeState.getFinalCheckScore(state) : (hasFinalCheck ? { score: (fc.score !== undefined ? fc.score : (state.finalCheckCorrect || 0)), total: (fc.total || 5), isPerfect: (fc.score === 5 || state.finalCheckCorrect === 5) } : { submitted: false, score: null, total: 5, isPerfect: false });

      // Section 8: Strengths isolation
      const strengths = window.BioBridgeState ? window.BioBridgeState.getStrengths(state, currentTopic) : [];

      // Section 9 & 10: Review Target isolation
      const systemTargets = window.BioBridgeState ? window.BioBridgeState.getSystemReviewTargets(state, currentTopic) : [];
      const reflectionTarget = window.BioBridgeState ? window.BioBridgeState.getReflectionReviewTarget(state) : null;

      // Section 12: Evidence cards isolation
      const learningEvidence = window.BioBridgeState ? window.BioBridgeState.getLearningEvidence(state, currentTopic) : [];

      // Section 11: Next Recommended Step isolation
      const defaultExploreDesc = 'You have mastered all core concepts for ' + topicTitle + '.';
      const journeyReviewRoute = (currentTopic && currentTopic.routes && currentTopic.routes.journey) ? currentTopic.routes.journey + '?review=1' : (isGene ? '#/gene-expression/journey?review=1' : '#/dna-replication/journey?review=1');
      const practiceReviewRoute = (currentTopic && currentTopic.routes && currentTopic.routes.practice) ? currentTopic.routes.practice + '?activity=mistake-review&review=1' : (isGene ? '#/gene-expression/practice?activity=mistake-review&review=1' : '#/dna-replication/practice?activity=mistake-review&review=1');
      const explainReviewRoute = (currentTopic && currentTopic.routes && currentTopic.routes.explain) ? currentTopic.routes.explain + '?review=1' : (isGene ? '#/gene-expression/explain?review=1' : '#/dna-replication/explain?review=1');

      const nextStep = window.BioBridgeState ? window.BioBridgeState.getNextRecommendedStep(state, currentTopic) : {
        type: 'explore',
        heading: 'NEXT RECOMMENDED STEP',
        concept: 'Explore another Biology topic.',
        description: defaultExploreDesc,
        ctaText: 'EXPLORE TOPICS →',
        route: journeyReviewRoute
      };

      // Section 14: Reflection isolation
      const ref = (state.checkReflect && state.checkReflect.reflection) || state.reflection || {};

      const isExplainCompleted = (completedStages.indexOf('explain') !== -1) || (state.explain && state.explain.completed) || isJourneyCompleted;
      const isVisualLabCompleted = (completedStages.indexOf('visualLab') !== -1) || state.visualLabCompleted || isJourneyCompleted;

      const hasPronunciation = !!(state.pronunciationPracticed || state.pronunciationCompleted);
      const hasSpeaking = !!(state.explain && (state.explain.spokenTranscript || state.explain.speakingCompleted));

      // Review card logic (Sections 9 & 21)
      let reviewCardHtml = '';
      if (systemTargets.length > 0) {
        // Case 1: System-detected review target from Final Check errors
        const top = systemTargets[0];
        reviewCardHtml = `
          <div class="card progress-review-card system-target">
            <div class="review-card-header">
              <span class="review-card-icon">${ICONS.target}</span>
              <h2 class="review-card-title">REVIEW TARGET</h2>
            </div>
            <h3 class="review-concept-title">${escapeHtml(top.title)}</h3>
            <p class="review-concept-desc">${escapeHtml(top.description)}</p>
            <div class="review-meta-table">
              <div class="review-meta-row">
                <span class="meta-label">Priority:</span>
                <span class="badge badge-amber">${escapeHtml(top.priority)}</span>
              </div>
              <div class="review-meta-row">
                <span class="meta-label">Suggested review:</span>
                <span class="meta-value">${escapeHtml(top.suggestedReview)}</span>
              </div>
              <div class="review-meta-row">
                <span class="meta-label">Last result:</span>
                <span class="badge badge-amber">${escapeHtml(top.lastResult)}</span>
              </div>
            </div>
            <div class="review-card-cta">
              <a href="${top.route}" class="btn btn-outline btn-review-cta" id="btn-review-target-cta">
                REVIEW NOW
              </a>
            </div>
          </div>
        `;
      } else if (reflectionTarget) {
        // Case 2: Optional review target
        const route = window.BioBridgeState ? window.BioBridgeState.getReviewRouteForConcept(reflectionTarget, currentTopic) : journeyReviewRoute;
        const topicSupport = (currentTopic && currentTopic.reviewTargetsSupport) || ((!isGene && data && data.reviewTargetsSupport) ? data.reviewTargetsSupport : {});
        const sup = (topicSupport && (topicSupport[reflectionTarget] || Object.values(topicSupport).find(s => s.title && s.title.toLowerCase() === reflectionTarget.toLowerCase()))) || null;
        const tips = sup ? (sup.tips && sup.tips.join('. ')) : (isGene ? 'Review transcription and translation mechanisms for this concept.' : 'Review this concept to deepen your understanding and boost explanation confidence.');
        reviewCardHtml = `
          <div class="card progress-review-card optional-target">
            <div class="review-card-header">
              <span class="review-card-icon">${ICONS.target}</span>
              <h2 class="review-card-title">OPTIONAL REVIEW</h2>
            </div>
            <div class="review-reflection-subnote">Based on your reflection:</div>
            <h3 class="review-concept-title">${escapeHtml(reflectionTarget)}</h3>
            <p class="review-concept-desc">${escapeHtml(tips)}</p>
            <div class="review-meta-table">
              <div class="review-meta-row">
                <span class="meta-label">Priority:</span>
                <span class="badge badge-green-light">Optional review</span>
              </div>
              <div class="review-meta-row">
                <span class="meta-label">Suggested review:</span>
                <span class="meta-value">3 min</span>
              </div>
              <div class="review-meta-row">
                <span class="meta-label">Last result:</span>
                <span class="badge badge-green">Mastered in check</span>
              </div>
            </div>
            <div class="review-card-cta">
              <a href="${route}" class="btn btn-outline btn-review-cta" id="btn-review-target-cta">
                REVIEW THIS CONCEPT
              </a>
            </div>
          </div>
        `;
      } else {
        // Case 3: No review needed
        reviewCardHtml = `
          <div class="card progress-review-card no-review-needed">
            <div class="review-card-header">
              <span class="review-card-icon-check">✓</span>
              <h2 class="review-card-title success">NO REVIEW NEEDED RIGHT NOW ✓</h2>
            </div>
            <p class="review-concept-desc" style="margin-top: 12px; font-size: 14.5px; color: #166534; line-height: 1.5; font-weight: 500;">
              Your final check showed strong understanding of the core concepts.
            </p>
            <p style="font-size: 13px; color: #64748B; margin-top: 8px; line-height: 1.45;">
              All core objectives mastered. You can revisit any stage anytime or continue to upcoming biology topics.
            </p>
            <div class="review-card-cta" style="margin-top: auto; padding-top: 16px;">
              <a href="${journeyReviewRoute}" class="btn btn-outline btn-review-cta" id="btn-review-journey-box">
                VIEW JOURNEY TIMELINE
              </a>
            </div>
          </div>
        `;
      }

      // Continue learning upcoming topic
      const continueItem = isGene ? {
        name: 'RNA & Transcription',
        nameVi: 'RNA & Quá trình phiên mã',
        desc: 'Explore the chemical structure of RNA, the distinct functions of mRNA, tRNA, and rRNA, transcription mechanics, and reverse transcription.',
        badgeText: 'Available now',
        badgeClass: 'badge-green',
        route: '#/rna-transcription/landing'
      } : {
        name: 'Gene Structure & Genome',
        nameVi: 'Cấu trúc gene & Hệ gene',
        desc: 'Continue from DNA replication to gene architecture, prokaryotic vs eukaryotic gene models, and genome organization.',
        badgeText: 'Available now',
        badgeClass: 'badge-green',
        route: '#/gene-structure-genome'
      };

      // Resolve reflection fields via BioBridgeBilingualResolver
      const clrRaw = (ref.clearestIdea && typeof ref.clearestIdea === 'object') ? (ref.clearestIdea.stageLabel || ref.clearestIdea.title || ref.clearestIdea.label || ref.clearestIdea.concept) : (ref.clearestIdea || 'Not reflected yet');
      const revRaw = (ref.reviewTarget && typeof ref.reviewTarget === 'object') ? (ref.reviewTarget.stageLabel || ref.reviewTarget.title || ref.reviewTarget.concept || ref.reviewTarget.stageId) : (ref.reviewTarget || 'None yet');
      const clrResolved = resolver ? resolver.resolveConceptLabel(clrRaw) : { en: clrRaw, vi: '' };
      const revResolved = resolver ? resolver.resolveConceptLabel(revRaw) : { en: revRaw, vi: '' };
      const isDuplicateRecommendation = !!(nextStep && continueItem && (
        (nextStep.route && continueItem.route && (nextStep.route === continueItem.route || nextStep.route.indexOf(continueItem.route) !== -1 || continueItem.route.indexOf(nextStep.route) !== -1)) ||
        (nextStep.concept && continueItem.name && nextStep.concept.indexOf(continueItem.name) !== -1)
      ));

      const isBridge = (mode === 'bridge');
      const primaryBottomCtaHtml = '';
      const progressPercent = summary ? summary.progress : (isJourneyCompleted ? 100 : 0);
      const statusBadgeText = isJourneyCompleted ? 'COMPLETED ✓' : (completedStages.length === 0 ? 'NOT STARTED' : 'IN PROGRESS');
      const statusBadgeClass = isJourneyCompleted ? 'badge-completed-green' : (completedStages.length === 0 ? 'badge-neutral' : 'badge-amber');

      return `
        <div class="page-container progress-page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(mode) : 'mode-' + mode}">
          <!-- Page Header & Top Title Section -->
          <div class="progress-header-section">
            <div class="progress-breadcrumb-row" style="margin-bottom: 10px;">
              <a href="#/my-progress" class="breadcrumb-link" id="link-back-overall-progress">← Back to Overall My Progress</a>
            </div>
            <div class="progress-badge-pill" title="My Progress" aria-label="My Progress">MY PROGRESS</div>
            <div class="progress-title-row">
              <h1 class="progress-main-title">Your Biology Learning Progress</h1>
            </div>
            <div class="progress-subtitle-vi ${mode}">Tiến trình học Sinh học của bạn</div>
            <p class="progress-description">
              Review your completed learning journeys, strengths, review targets, and your next recommended step.
            </p>
          </div>

          <!-- Top Summary Cards (4 Cards) -->
          <div class="progress-top-cards-grid">
            <!-- Card 1: Completed Journeys -->
            <div class="card progress-stat-card">
              <div class="stat-icon-wrap">${ICONS.book}</div>
              <div class="stat-text-col">
                <div class="stat-label">COMPLETED JOURNEYS</div>
                ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Hành trình hoàn thành</div>' : ''}
                <div class="stat-val">${completedJourneys}</div>
                <div class="stat-sub">${escapeHtml(topicTitle)}</div>
              </div>
            </div>

            <!-- Card 2: Learning Time -->
            <div class="card progress-stat-card">
              <div class="stat-icon-wrap">${ICONS.clock}</div>
              <div class="stat-text-col">
                <div class="stat-label">LEARNING TIME</div>
                ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Thời gian học tập</div>' : ''}
                <div class="stat-val">${learningTime}</div>
                <div class="stat-sub">Completed</div>
              </div>
            </div>

            <!-- Card 3: Core Terms -->
            <div class="card progress-stat-card">
              <div class="stat-icon-wrap">${ICONS.goalBio}</div>
              <div class="stat-text-col">
                <div class="stat-label">CORE TERMS</div>
                ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Thuật ngữ cốt lõi</div>' : ''}
                <div class="stat-val">${coreTermsCount}</div>
                <div class="stat-sub">Explored</div>
              </div>
            </div>

            <!-- Card 4: Current Readiness -->
            <div class="card progress-stat-card">
              <div class="stat-icon-wrap">${ICONS.chart}</div>
              <div class="stat-text-col">
                <div class="stat-label">CURRENT READINESS</div>
                ${isBridge ? '<div class="stat-sub-vi" style="font-size:11px; color:#15803D; font-style:italic;">Mức độ sẵn sàng</div>' : ''}
                <div class="stat-val stat-val-readiness">
                  <span>${escapeHtml(confResolved.en)}</span>
                  ${isBridge && confResolved.vi ? `<span class="readiness-vi" style="display:block; font-size:11px; color:#15803D; font-weight:normal;">${escapeHtml(confResolved.vi)}</span>` : ''}
                </div>
                <div class="stat-sub">${escapeHtml(topicTitle)}</div>
              </div>
            </div>
          </div>

          <!-- Middle Section: Main Card + Strengths + Review Target -->
          <div class="progress-middle-grid">
            <!-- Main Topic Card (docs/27E1 §5, §7) -->
            <div class="card progress-main-card">
              <div class="main-card-top">
                <div class="main-card-category">${escapeHtml(domainLabel)}</div>
                
                <div class="main-card-hero-row">
                  <div class="main-card-thumb">
                    ${ICONS.dnaHelixArt}
                  </div>

                  <div class="main-card-title-col">
                    <h2 class="main-card-title">${escapeHtml(topicTitle)}</h2>
                    <div class="main-card-vi ${mode}">${escapeHtml(topicTitleVi)}</div>
                    <div class="main-card-status-wrap">
                      <span class="badge ${statusBadgeClass}">${statusBadgeText}</span>
                    </div>
                  </div>

                  <div class="main-card-stats-grid">
                    <div class="stat-mini-item">
                      <span class="mini-icon ring-icon">◎</span>
                      <div class="mini-text">
                        <strong>${progressPercent}%</strong>
                        <span>complete</span>
                        ${isBridge ? '<span class="vi-sub-text" style="font-size:10px; color:#64748B; font-style:italic; display:block;">hoàn thành</span>' : ''}
                      </div>
                    </div>

                    <div class="stat-mini-item">
                      <span class="mini-icon list-icon">≡</span>
                      <div class="mini-text">
                        <strong>${completedStages.length} / ${stages.length}</strong>
                        <span>stages completed</span>
                        ${isBridge ? '<span class="vi-sub-text" style="font-size:10px; color:#64748B; font-style:italic; display:block;">bước hoàn thành</span>' : ''}
                      </div>
                    </div>

                    <div class="stat-mini-item">
                      <span class="mini-icon clock-icon">🕒</span>
                      <div class="mini-text">
                        <strong>${learningTime}</strong>
                        <span>learning time</span>
                        ${isBridge ? '<span class="vi-sub-text" style="font-size:10px; color:#64748B; font-style:italic; display:block;">thời gian học</span>' : ''}
                      </div>
                    </div>

                    <div class="stat-mini-item">
                      <span class="mini-icon check-icon">📋</span>
                      <div class="mini-text">
                        <span>Final Check:</span>
                        <strong>${hasFinalCheck && scoreInfo.score !== null ? `${scoreInfo.score} / ${scoreInfo.total} correct` : 'Not completed'}</strong>
                        ${isBridge ? '<span class="vi-sub-text" style="font-size:10px; color:#64748B; font-style:italic; display:block;">Đánh giá cuối chặng</span>' : ''}
                      </div>
                    </div>

                    <div class="stat-mini-item">
                      <span class="mini-icon doc-icon">📄</span>
                      <div class="mini-text">
                        <span>Scientific explanation:</span>
                        <strong>${isExplainCompleted ? 'Completed' : 'Not completed'}</strong>
                        ${isBridge ? '<span class="vi-sub-text" style="font-size:10px; color:#64748B; font-style:italic; display:block;">Giải thích khoa học</span>' : ''}
                      </div>
                    </div>

                    <div class="stat-mini-item">
                      <span class="mini-icon flask-icon">⚗</span>
                      <div class="mini-text">
                        <span>Visual Lab:</span>
                        <strong>${isVisualLabCompleted ? 'Completed' : 'Not completed'}</strong>
                        ${isBridge ? '<span class="vi-sub-text" style="font-size:10px; color:#64748B; font-style:italic; display:block;">Phòng thí nghiệm ảo</span>' : ''}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Stage Timeline Bar (docs/27E1 §16) -->
              <div class="main-card-timeline">
                <div class="timeline-nodes-bar">
                  <div class="timeline-track-line"></div>
                  <div class="timeline-nodes-row">
                    ${stages.map(stg => {
                      const isDone = isJourneyCompleted || completedStages.indexOf(stg.id) !== -1;
                      const sRoute = stg.route ? (stg.route.indexOf('?review=1') !== -1 ? stg.route : (stg.route.indexOf('?') !== -1 ? stg.route + '&review=1' : stg.route + '?review=1')) : ('#/' + topicId + '/' + stg.id + '?review=1');
                      const sName = (stg.id === 'twoStrands') ? 'Two Strands – Two Strategies' : (stg.shortTitle || stg.title || stg.name || stg.id);
                      let formattedName = escapeHtml(sName);
                      if (stg.id === 'unzipCopy' || formattedName === 'Unzip & Copy' || formattedName === 'Unzip &amp; Copy') {
                        formattedName = 'Unzip &amp;<br>Copy';
                      } else if (stg.id === 'twoStrands' || formattedName.indexOf('Two Strands') !== -1) {
                        formattedName = 'Two Strands –<br>Two Strategies';
                      } else if (stg.id === 'practiceGames' || formattedName === 'Practice & Games' || formattedName === 'Practice &amp; Games') {
                        formattedName = 'Practice &amp;<br>Games';
                      } else if (stg.id === 'checkReflect' || formattedName === 'Check & Reflect' || formattedName === 'Check &amp; Reflect') {
                        formattedName = 'Check &amp;<br>Reflect';
                      }
                      return `
                        <a href="${sRoute}" class="timeline-node-item" title="Review ${escapeHtml(sName)}">
                          <div class="node-circle">${isDone ? '✓' : '○'}</div>
                          <div class="node-label">${formattedName}</div>
                        </a>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            </div>

            <!-- YOUR STRENGTHS Card -->
            <div class="card progress-strengths-card">
              <div class="strengths-card-header">
                <span class="strengths-icon">${ICONS.dumbbell}</span>
                <h2 class="strengths-title">YOUR STRENGTHS</h2>
                ${isBridge ? '<span style="font-size:12px; color:#166534; font-style:italic; font-weight:700; margin-left:8px;">ĐIỂM MẠNH CỦA BẠN</span>' : ''}
              </div>
              <div class="strengths-list">
                ${strengths.length > 0 ? strengths.map(s => `
                  <div class="strength-item">
                    <span class="strength-check">✓</span>
                    <span class="strength-text">${escapeHtml(s)}</span>
                  </div>
                `).join('') : `
                  <div class="strength-item" style="color: #64748B; font-style: italic;">
                    <span class="strength-text">Complete stages to unlock your strengths profile.</span>
                    ${isBridge ? '<span class="vi-sub-text" style="display:block; font-size:12px; color:#94A3B8;">Hoàn thành các bước để mở khóa hồ sơ điểm mạnh.</span>' : ''}
                  </div>
                `}
              </div>
              <div class="strengths-footnote">
                These concepts were demonstrated successfully across practice, Visual Lab, and explanation activities.
                ${isBridge ? '<div style="font-size:11.5px; color:#15803D; font-style:italic; margin-top:2px;">Các khái niệm này đã được thể hiện xuất sắc qua luyện tập, Visual Lab và giải thích khoa học.</div>' : ''}
              </div>
            </div>

            <!-- REVIEW TARGET / OPTIONAL REVIEW Card -->
            ${reviewCardHtml}
          </div>

          <!-- Lower Section: 4 Sub-Cards Grid -->
          <div class="progress-lower-grid">
            <!-- 1. Science English Progress -->
            <div class="card progress-sub-card">
              <div class="sub-card-header">
                <span class="sub-card-icon">${ICONS.chart}</span>
                <h3 class="sub-card-title">SCIENCE ENGLISH PROGRESS</h3>
                ${isBridge ? '<span style="font-size:11.5px; color:#0369A1; font-style:italic; font-weight:700; margin-left:6px;">TIẾN ĐỘ TIẾNG ANH KHOA HỌC</span>' : ''}
              </div>
              <div class="sub-card-list">
                <div class="sub-list-item">
                  <span class="item-check done">✓</span>
                  <span class="item-text">${coreTermsCount} core terms explored</span>
                </div>
                <div class="sub-list-item">
                  <span class="item-check ${hasPronunciation ? 'done' : 'avail'}">${hasPronunciation ? '✓' : '○'}</span>
                  <span class="item-text">${hasPronunciation ? 'Pronunciation practice completed' : 'Pronunciation practice available'}</span>
                </div>
                <div class="sub-list-item">
                  <span class="item-check ${hasSpeaking ? 'done' : 'avail'}">${hasSpeaking ? '✓' : '○'}</span>
                  <span class="item-text">${hasSpeaking ? 'Speaking practice completed' : 'Speaking practice available'}</span>
                </div>
                <div class="sub-list-item">
                  <span class="item-check ${isExplainCompleted ? 'done' : 'avail'}">${isExplainCompleted ? '✓' : '○'}</span>
                  <span class="item-text">Scientific explanation completed</span>
                </div>
                <div class="sub-list-item">
                  <span class="item-check done">✓</span>
                  <span class="item-text">Learning Mode: <span class="badge mode-pill-badge">${mode.toUpperCase()}</span></span>
                </div>
              </div>
              <div class="sub-card-footnote">
                You can now explain the main mechanism of ${escapeHtml(topicTitle.toLowerCase())} using key scientific English terms.
                ${isBridge ? `<div style="font-size:11.5px; color:#0369A1; font-style:italic; margin-top:2px;">Bạn hiện có thể giải thích cơ chế chính của ${escapeHtml(topicTitleVi.toLowerCase())} bằng thuật ngữ tiếng Anh khoa học.</div>` : ''}
              </div>
            </div>

            <!-- 2. Learning Evidence -->
            <div class="card progress-sub-card">
              <div class="sub-card-header">
                <span class="sub-card-icon">${ICONS.clipboard}</span>
                <h3 class="sub-card-title">LEARNING EVIDENCE</h3>
                ${isBridge ? '<span style="font-size:11.5px; color:#0369A1; font-style:italic; font-weight:700; margin-left:6px;">MINH CHỨNG HỌC TẬP</span>' : ''}
              </div>
              <div class="evidence-list">
                ${learningEvidence.map(ev => `
                  <div class="evidence-row">
                    <div class="evidence-icon-wrap">
                      ${ICONS[ev.icon] || ICONS.flask}
                    </div>
                    <div class="evidence-info">
                      <div class="evidence-name">${escapeHtml(ev.name)}</div>
                      <div class="evidence-topic">${escapeHtml(ev.topic)}</div>
                    </div>
                    <span class="evidence-badge ${ev.id === 'checkReflect' ? 'badge-score' : 'badge-completed'}">
                      ${escapeHtml(ev.statusText)}
                    </span>
                  </div>
                `).join('')}
              </div>
            </div>

            <!-- 3. Your Reflection -->
            <div class="card progress-sub-card">
              <div class="sub-card-header">
                <span class="sub-card-icon">${ICONS.chat}</span>
                <h3 class="sub-card-title">YOUR REFLECTION</h3>
                ${isBridge ? '<span style="font-size:11.5px; color:#0369A1; font-style:italic; font-weight:700; margin-left:6px;">SUY NGẪM CỦA BẠN</span>' : ''}
              </div>
              <div class="reflection-display-list">
                <div class="reflection-display-group">
                  <div class="reflection-field-label">Clearest idea:</div>
                  <div class="reflection-field-box">
                    <span>${escapeHtml(clrResolved.en)}</span>
                    ${isBridge && clrResolved.vi ? `<span class="field-vi" style="display:block; font-size:11px; color:#15803D; font-style:italic;">${escapeHtml(clrResolved.vi)}</span>` : ''}
                  </div>
                </div>
                <div class="reflection-display-group">
                  <div class="reflection-field-label">Review target:</div>
                  <div class="reflection-field-box">
                    <span>${escapeHtml(revResolved.en)}</span>
                    ${isBridge && revResolved.vi ? `<span class="field-vi" style="display:block; font-size:11px; color:#15803D; font-style:italic;">${escapeHtml(revResolved.vi)}</span>` : ''}
                  </div>
                </div>
                <div class="reflection-display-group">
                  <div class="reflection-field-label">Confidence:</div>
                  <div class="reflection-field-box confidence-highlight">
                    <span>${escapeHtml(confResolved.en)}</span>
                    ${isBridge && confResolved.vi ? `<span class="field-vi" style="display:block; font-size:11px; color:#15803D; font-style:italic;">${escapeHtml(confResolved.vi)}</span>` : ''}
                  </div>
                </div>
              </div>
            </div>

            <!-- 4. Next Step & Continue Learning (Vertical Split) -->
            <div class="progress-sub-col-split">
              <!-- Top Box: Next Step -->
              <div class="card next-step-box ${nextStep.type}">
                <div class="next-step-header">
                  <span class="next-step-icon">${ICONS.lightbulb}</span>
                  <h3 class="next-step-title">${escapeHtml(nextStep.heading)}</h3>
                  ${isBridge ? '<span style="font-size:11px; color:#B45309; font-style:italic; font-weight:700; margin-left:6px;">BƯỚC TIẾP THEO</span>' : ''}
                </div>
                <div class="next-step-concept">${escapeHtml(nextStep.concept)}</div>
                <p class="next-step-desc">${escapeHtml(nextStep.description)}</p>
                <div class="next-step-action-row">
                  ${nextStep.time ? `
                    <div class="next-step-time">
                      ${ICONS.clock}
                      <span>${escapeHtml(nextStep.time)}</span>
                    </div>
                  ` : ''}
                  <a href="${nextStep.route}" class="btn btn-outline btn-next-step" id="btn-next-step-cta">
                    ${escapeHtml(nextStep.ctaText)}
                  </a>
                </div>
              </div>

              <!-- Bottom Box: Continue Learning (Omitted if duplicate recommendation) -->
              ${!isDuplicateRecommendation ? `
                <div class="card continue-learning-box" id="continue-learning-card" data-route="${continueItem.route || '#/learn/12'}" style="cursor: pointer;" title="Explore upcoming topics">
                  <div class="continue-header">
                    <span class="continue-icon">${ICONS.book}</span>
                    <h3 class="continue-title">CONTINUE LEARNING</h3>
                    ${isBridge ? '<span style="font-size:11px; color:#15803D; font-style:italic; font-weight:700; margin-left:6px;">TIẾP TỤC HỌC TẬP</span>' : ''}
                  </div>
                  <div class="continue-item-row">
                    <div class="continue-item-icon">${ICONS.logo}</div>
                    <div class="continue-item-info">
                      <div class="continue-item-name">${escapeHtml(continueItem.name)}</div>
                      <div class="continue-item-vi ${mode}">${escapeHtml(continueItem.nameVi)}</div>
                      <div class="continue-item-desc">${escapeHtml(continueItem.desc)}</div>
                    </div>
                    <span class="badge ${continueItem.badgeClass}">${escapeHtml(continueItem.badgeText)}</span>
                  </div>
                </div>
              ` : ''}
            </div>
          </div>

          <!-- Bottom Actions Bar -->
          <div class="progress-bottom-actions-row">
            <div class="bottom-secondary-btns">
              <a href="${journeyReviewRoute}" class="btn btn-secondary" id="btn-view-completed-journey">
                ${ICONS.book}
                <span>VIEW COMPLETED JOURNEY</span>
                ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; font-weight:normal; opacity:0.85;">XEM HÀNH TRÌNH HOÀN THÀNH</span>' : ''}
              </a>
              <a href="${practiceReviewRoute}" class="btn btn-secondary" id="btn-review-mistakes">
                ${ICONS.target}
                <span>REVIEW MISTAKES</span>
                ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; font-weight:normal; opacity:0.85;">ÔN LẠI LỖI SAI</span>' : ''}
              </a>
              <a href="${explainReviewRoute}" class="btn btn-secondary" id="btn-view-final-explanation">
                ${ICONS.goalLang}
                <span>VIEW FINAL EXPLANATION</span>
                ${isBridge ? '<span class="vi-sub-btn" style="display:block; font-size:10.5px; font-weight:normal; opacity:0.85;">XEM BÀI GIẢI THÍCH</span>' : ''}
              </a>
            </div>
            ${primaryBottomCtaHtml ? `
              <div class="bottom-primary-btn-wrap">
                ${primaryBottomCtaHtml}
              </div>
            ` : ''}
          </div>
        </div>
      `;
    },

    renderHeader: renderHeader
  };

  // ==========================================================================
  // PRACTICE ACTIVITIES RENDERERS & SESSION STATE
  // ==========================================================================
  let currentActivePracticeActivity = null;

  // Shuffler helpers (Fisher-Yates)
  function shuffleArray(arr) {
    if (!Array.isArray(arr)) return [];
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function getShuffledEnzymeFunctions(pairs) {
    if (!Array.isArray(pairs)) return [];
    let shuffled;
    let attempts = 0;
    do {
      shuffled = shuffleArray(pairs);
      attempts++;
    } while (
      attempts < 20 &&
      pairs.length > 1 &&
      shuffled.every((p, i) => p.id === pairs[i].id)
    );
    return shuffled;
  }

  function getShuffledStatements(statements) {
    return shuffleArray(statements);
  }

  function getShuffledSequenceSteps(steps) {
    if (!Array.isArray(steps)) return [];
    let shuffled;
    let attempts = 0;
    do {
      shuffled = shuffleArray(steps);
      attempts++;
    } while (
      attempts < 20 &&
      steps.length > 1 &&
      shuffled.every((s, i) => s.id === i + 1)
    );
    return shuffled;
  }

  function getSpotErrorRoundCases(bank) {
    if (!Array.isArray(bank)) return [];
    const facts = bank.filter(c => !c.isError);
    const errors = bank.filter(c => c.isError);
    const pickedFacts = shuffleArray(facts).slice(0, 3);
    const pickedErrors = shuffleArray(errors).slice(0, 3);
    return shuffleArray(pickedFacts.concat(pickedErrors));
  }

  function getShuffledChallengeOptions(options) {
    return shuffleArray(options);
  }

  let enzymeMatchSession = {
    selectedEnzyme: null,
    matched: {},
    feedback: null,
    feedbackType: 'info',
    shuffledFunctions: null
  };

  let leadingLaggingSession = {
    shuffledStatements: null,
    answers: {},
    feedback: null,
    feedbackType: 'info'
  };

  let sequenceBuilderSession = {
    currentOrder: null,
    checked: false,
    feedback: null,
    feedbackType: 'info'
  };

  let spotErrorSession = {
    roundCases: null,
    answers: {},
    feedback: null,
    feedbackType: 'info'
  };

  let replicationChallengeSession = {
    scenarioIndex: 0,
    shuffledOptions: null,
    selectedOption: null,
    feedback: null,
    feedbackType: 'info'
  };

  let mistakeReviewSession = {
    answers: {},
    pillarAnswers: {},
    attempts: {},
    hintsShown: {},
    feedback: null,
    feedbackType: 'info',
    shuffledOptionsByQuestion: {},
    isReviewAgainMode: false
  };

  function renderActivePracticeActivity(activityId, state) {
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'bridge');

    const currentTopic = (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic)
      ? window.BioBridgeTopicRegistry.getCurrentTopic()
      : null;
    const practiceData = (currentTopic && currentTopic.practice) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice) || {};
    const activities = practiceData.activities || [];
    const activity = activities.find(a => a.id === activityId) || activities[0] || { id: activityId, type: 'matching' };

    const actIdx = activities.indexOf(activity);
    const activityNum = String(actIdx >= 0 ? actIdx + 1 : 1).padStart(2, '0');
    const activityTitle = activity.title || activityId;
    const activityBadge = activity.category === 'challenge' ? 'CHALLENGE' : (activity.category === 'adaptive' ? 'ADAPTIVE REVIEW' : 'CORE PRACTICE');

    // Generic type-driven dispatcher (docs/26C §30-§34)
    const activityType = activity.type || (
      activityId === 'enzymeMatch' ? 'matching' :
      (activityId === 'leadingOrLagging' || activityId === 'leadingLagging') ? 'classification' :
      activityId === 'sequenceBuilder' ? 'sequence' :
      activityId === 'spotTheError' ? 'error-detection' :
      (activityId === 'replicationChallenge' || activityId === 'expressionChallenge') ? 'scenario' :
      activityId === 'mistakeReview' ? 'adaptive-review' : 'matching'
    );

    let activityHtml = '';
    if (activityType === 'matching') {
      activityHtml = renderEnzymeMatchActivity(state, activity);
    } else if (activityType === 'classification') {
      activityHtml = renderLeadingLaggingActivity(state, activity);
    } else if (activityType === 'sequence') {
      activityHtml = renderSequenceBuilderActivity(state, activity);
    } else if (activityType === 'error-detection') {
      activityHtml = renderSpotErrorActivity(state, activity);
    } else if (activityType === 'scenario') {
      activityHtml = renderReplicationChallengeActivity(state, activity);
    } else if (activityType === 'adaptive-review') {
      activityHtml = renderMistakeReviewActivity(state, activity);
    } else {
      activityHtml = renderEnzymeMatchActivity(state, activity);
    }

    return `
      <div class="page-container ${window.LearningModeEngine ? window.LearningModeEngine.getModeClass(currentMode) : 'mode-bridge'}">
        <!-- Compact Journey Strip (8 stages) -->
        ${window.BioBridgeComponents.renderJourneyCompactBar ? window.BioBridgeComponents.renderJourneyCompactBar(state) : ''}

        <!-- Workspace Container -->
        <div class="practice-activity-workspace">
          <div class="activity-top-nav">
            <button type="button" class="btn-back-hub" id="btn-practice-back-hub">
              ← Back to Practice Hub
            </button>
            <div class="activity-header-info">
              <span class="activity-heading-num">${activityNum}</span>
              <span class="activity-heading-title">${activityTitle}</span>
              <span class="practice-badge badge-core">${activityBadge}</span>
            </div>
          </div>

          <div class="activity-card-body">
            ${activityHtml}
          </div>
        </div>
      </div>
    `;
  }

  // Activity 01: Enzyme Match
  function renderEnzymeMatchActivity(state, activityConfig) {
    const data = activityConfig || window.BIOBRIDGE_DATA.practice.activities[0];
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'bridge');
    const isBridge = currentMode === 'bridge';
    const isScaffold = currentMode === 'scaffold';
    const isImmersion = currentMode === 'immersion';

    const pairs = data.pairs;
    if (!enzymeMatchSession.shuffledFunctions) {
      enzymeMatchSession.shuffledFunctions = getShuffledEnzymeFunctions(pairs);
    }
    const shuffledFunctions = enzymeMatchSession.shuffledFunctions;
    const matched = enzymeMatchSession.matched || {};
    const selectedEnzyme = enzymeMatchSession.selectedEnzyme;
    const allMatched = ['helicase', 'dnaPolymerase', 'rnaPrimer', 'dnaLigase'].every(id => matched[id]);

    return `
      <div class="enzyme-match-wrapper">
        <p class="enzyme-match-instruction">
          Click an enzyme or component on the left, then click its matching biological function on the right.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Nhấp vào enzyme ở cột trái, sau đó nhấp vào vai trò sinh học tương ứng ở cột phải.</span>' : ''}
        </p>

        ${enzymeMatchSession.feedback ? `
          <div class="match-feedback-bar ${enzymeMatchSession.feedbackType}">
            ${enzymeMatchSession.feedback}
          </div>
        ` : ''}

        <div class="enzyme-match-columns">
          <!-- Left Column: Enzymes -->
          <div class="match-list">
            <div style="font-size: 13px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 4px; text-transform: uppercase;">
              Enzymes &amp; Components
            </div>
            ${pairs.map(p => {
              const isItemMatched = !!matched[p.id];
              const isSelected = selectedEnzyme === p.id;
              return `
                <button type="button" class="match-item-btn ${isItemMatched ? 'matched' : ''} ${isSelected ? 'selected' : ''}" data-enzyme-id="${p.id}" ${isItemMatched ? 'disabled' : ''}>
                  <span>${p.name}</span>
                  <span>${isItemMatched ? '✓' : (isSelected ? '●' : '→')}</span>
                </button>
              `;
            }).join('')}
          </div>

          <!-- Right Column: Biological Functions -->
          <div class="match-list">
            <div style="font-size: 13px; font-weight: 700; color: var(--color-text-secondary); margin-bottom: 4px; text-transform: uppercase;">
              Biological Functions
            </div>
            ${shuffledFunctions.map(p => {
              const isTargetMatched = !!matched[p.id];
              return `
                <button type="button" class="match-target-btn ${isTargetMatched ? 'matched' : ''}" data-target-id="${p.id}" ${isTargetMatched ? 'disabled' : ''}>
                  <div>
                    <div style="font-size: 14.5px;">${p.role}</div>
                    ${!isImmersion && p.roleVi ? `<div class="match-role-vi ${isScaffold ? 'scaffold' : 'bridge'}">${p.roleVi}</div>` : ''}
                  </div>
                  <span>${isTargetMatched ? '✓ Matched' : 'Pair'}</span>
                </button>
              `;
            }).join('')}
          </div>
        </div>

        ${allMatched ? `
          <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 20px; border-radius: 14px; text-align: center; margin-top: 20px;">
            <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">ENZYME MATCH COMPLETE ✓</div>
            <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
              You have correctly matched Helicase, DNA Polymerase, RNA Primer, and DNA Ligase to their essential replication roles.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Bạn đã ghép đúng Helicase, DNA Polymerase, Đoạn mồi RNA và DNA Ligase với vai trò tương ứng.</span>' : ''}
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn btn-primary" id="btn-act-next-leading">NEXT: LEADING OR LAGGING? →</button>
              <button type="button" class="btn btn-secondary" id="btn-act-retry-enzyme">PRACTICE AGAIN</button>
              <button type="button" class="btn btn-secondary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 02: Leading or Lagging?
  function renderLeadingLaggingActivity(state, activityConfig) {
    const data = activityConfig || window.BIOBRIDGE_DATA.practice.activities[1];
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'bridge');
    const isBridge = currentMode === 'bridge';
    const isScaffold = currentMode === 'scaffold';
    const isImmersion = currentMode === 'immersion';

    if (!leadingLaggingSession.shuffledStatements) {
      leadingLaggingSession.shuffledStatements = getShuffledStatements(data.statements);
    }
    const statements = leadingLaggingSession.shuffledStatements;
    const answers = leadingLaggingSession.answers || {};
    const correctCount = statements.filter(s => answers[s.id] === s.answer).length;
    const allCorrect = correctCount === statements.length;

    return `
      <div class="leading-lagging-wrapper">
        <div class="ll-progress-bar-wrap">
          <span>${isImmersion ? 'Classify each feature as Leading strand, Lagging strand, or BOTH strands:' : (isBridge ? 'Phân loại đặc điểm cho Mạch dẫn đầu (Leading), Mạch theo sau (Lagging), hoặc CẢ HAI mạch (Both):' : 'Classify each feature as Leading strand, Lagging strand, or BOTH strands: <small>(Phân loại đặc điểm)</small>')}</span>
          <span>${correctCount} / ${statements.length} ${isImmersion ? 'verified' : (isBridge ? 'chính xác' : 'verified')}</span>
        </div>

        ${leadingLaggingSession.feedback ? `
          <div class="match-feedback-bar ${leadingLaggingSession.feedbackType}">
            ${leadingLaggingSession.feedback}
          </div>
        ` : ''}

        <div style="display: flex; flex-direction: column; gap: 18px; margin-bottom: 24px;">
          ${statements.map((s, idx) => {
            const userChoice = answers[s.id];
            const isCorrect = userChoice === s.answer;
            const hasAnswered = !!userChoice;

            return `
              <div class="card" style="padding: 18px 22px; border: 1px solid ${hasAnswered ? (isCorrect ? '#86EFAC' : '#FCA5A5') : '#E2E8F0'}; background: ${hasAnswered ? (isCorrect ? '#F0FDF4' : '#FFF5F5') : '#FFFFFF'}; border-radius: 12px;">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 12px;">
                  <span style="font-size: 16px; font-weight: 700; color: var(--color-text-main);">
                    ${idx + 1}. ${s.text}
                    ${isImmersion ? '' : (isBridge ? (s.textVi ? `<div style="font-size: 13.5px; font-weight: 500; color: #166534; margin-top: 3px;">(${s.textVi})</div>` : '') : (s.textVi ? `<div style="font-size: 12px; font-weight: 400; color: var(--color-text-muted); margin-top: 2px;">${s.textVi}</div>` : ''))}
                  </span>
                  ${hasAnswered ? (isCorrect ? `<span style="color: #15803D; font-weight: 700; font-size: 13px;">✓ ${isImmersion ? 'Correct' : (isBridge ? 'Chính xác' : 'Correct')}</span>` : `<span style="color: #DC2626; font-weight: 700; font-size: 13px;">✗ ${isImmersion ? 'Not quite' : (isBridge ? 'Chưa chính xác' : 'Not quite')}</span>`) : ''}
                </div>

                <div class="ll-button-group" style="margin-bottom: 0;">
                  <button type="button" class="btn-classify btn-classify-leading ${userChoice === 'leading' ? (isCorrect ? 'correct' : 'incorrect') : ''}" data-stmt-id="${s.id}" data-choice="leading">
                    ${isImmersion ? 'LEADING STRAND' : (isBridge ? 'MẠCH DẪN ĐẦU (Leading)' : 'LEADING STRAND <small>(Mạch dẫn đầu)</small>')}
                  </button>
                  <button type="button" class="btn-classify btn-classify-both ${userChoice === 'both' ? (isCorrect ? 'correct' : 'incorrect') : ''}" data-stmt-id="${s.id}" data-choice="both">
                    ${isImmersion ? 'BOTH STRANDS' : (isBridge ? 'CẢ HAI MẠCH (Both)' : 'BOTH STRANDS <small>(Cả 2 mạch)</small>')}
                  </button>
                  <button type="button" class="btn-classify btn-classify-lagging ${userChoice === 'lagging' ? (isCorrect ? 'correct' : 'incorrect') : ''}" data-stmt-id="${s.id}" data-choice="lagging">
                    ${isImmersion ? 'LAGGING STRAND' : (isBridge ? 'MẠCH THEO SAU (Lagging)' : 'LAGGING STRAND <small>(Mạch theo sau)</small>')}
                  </button>
                </div>

                ${hasAnswered ? `
                  <div style="font-size: 13px; color: ${isCorrect ? '#166534' : '#991B1B'}; margin-top: 10px; line-height: 1.35; font-weight: 500;">
                    ${(s.id === 'synth5to3' && userChoice !== 'both')
                      ? (isImmersion ? 'Both new DNA strands are synthesized 5′ → 3′.' : (isBridge ? 'Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.<br><span style="font-size:12px; font-style:italic;">(Both new DNA strands are synthesized 5′ → 3′.)</span>' : 'Both new DNA strands are synthesized 5′ → 3′.'))
                      : (isImmersion ? s.explanation : (isBridge ? `${s.explanation}<br><span style="font-size:12.5px; color:${isCorrect ? '#15803D' : '#B91C1C'}; font-style:italic;">${s.explanationVi || ''}</span>` : `${s.explanation}${s.explanationVi ? `<br><small style="font-size:11.5px; opacity:0.85;">(${s.explanationVi})</small>` : ''}`))}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${allCorrect ? `
          <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 20px; border-radius: 14px; text-align: center; margin-top: 20px;">
            <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">LEADING OR LAGGING COMPLETE ✓</div>
            <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
              Excellent! You correctly identified continuous vs discontinuous features and confirmed that 5′ → 3′ synthesis and primers apply to BOTH strands.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Xuất sắc! Bạn đã phân biệt chính xác đặc điểm liên tục và gián đoạn, đồng thời khẳng định nguyên tắc 5′ → 3′ áp dụng cho CẢ HAI mạch.</span>' : ''}
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn btn-primary" id="btn-act-next-sequence">NEXT: SEQUENCE BUILDER →</button>
              <button type="button" class="btn btn-secondary" id="btn-act-retry-leading">PRACTICE AGAIN</button>
              <button type="button" class="btn btn-secondary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 03: Sequence Builder
  function renderSequenceBuilderActivity(state, activityConfig) {
    const data = activityConfig || window.BIOBRIDGE_DATA.practice.activities[2];
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'bridge');
    const isBridge = currentMode === 'bridge';
    const isScaffold = currentMode === 'scaffold';
    const isImmersion = currentMode === 'immersion';

    const steps = data.steps;

    if (!sequenceBuilderSession.currentOrder) {
      sequenceBuilderSession.currentOrder = getShuffledSequenceSteps(steps);
    }

    const currentOrder = sequenceBuilderSession.currentOrder;
    const isOrderCorrect = currentOrder.every((s, i) => s.id === i + 1);
    const isVerified = sequenceBuilderSession.checked && isOrderCorrect;
    const isReview = window.BioBridgeComponents && window.BioBridgeComponents.isExplicitReviewMode
      ? window.BioBridgeComponents.isExplicitReviewMode('practiceGames', state)
      : false;

    return `
      <div class="sequence-builder-wrapper">
        <p class="enzyme-match-instruction">
          ${isImmersion
            ? 'Arrange the 7 DNA replication events into chronological scientific sequence using the ▲ Up and ▼ Down controls.'
            : (isBridge
              ? 'Sắp xếp 7 sự kiện tái bản DNA theo đúng trình tự thời gian sinh học bằng các nút điều khiển ▲ Lên và ▼ Xuống.<br><span style="font-size:12.5px; color:var(--color-text-muted); font-style:italic;">(Arrange the 7 DNA replication events into chronological scientific sequence using ▲ Up and ▼ Down controls.)</span>'
              : 'Arrange the 7 DNA replication events into chronological scientific sequence using the ▲ Up and ▼ Down controls.<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Sắp xếp 7 sự kiện nhân đôi DNA theo trình tự thời gian chính xác bằng nút ▲ Lên và ▼ Xuống.</span>')}
        </p>

        ${sequenceBuilderSession.feedback ? `
          <div class="match-feedback-bar ${sequenceBuilderSession.feedbackType}">
            ${sequenceBuilderSession.feedback}
          </div>
        ` : ''}

        <div class="sequence-list">
          ${currentOrder.map((step, idx) => {
            const isPosCorrect = isVerified;
            return `
              <div class="sequence-item ${isPosCorrect ? 'correct-pos' : ''}">
                <div class="sequence-item-left">
                  <span class="sequence-badge-num">${idx + 1}</span>
                  <span class="sequence-item-text">
                    ${step.text}
                    ${isImmersion ? '' : (isBridge ? (step.textVi ? `<div style="font-size: 13px; color: #166534; font-weight: 500; margin-top: 3px;">${step.textVi}</div>` : '') : (step.textVi ? `<small style="display:block; font-size: 12px; color: var(--color-text-muted); margin-top: 2px;">(${step.textVi})</small>` : ''))}
                  </span>
                </div>
                <div class="sequence-item-controls">
                  <button type="button" class="btn-seq-move" data-dir="up" data-idx="${idx}" ${idx === 0 || isVerified ? 'disabled' : ''} aria-label="Move up">▲</button>
                  <button type="button" class="btn-seq-move" data-dir="down" data-idx="${idx}" ${idx === currentOrder.length - 1 || isVerified ? 'disabled' : ''} aria-label="Move down">▼</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <div style="display: flex; gap: 14px; justify-content: center; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary btn-lg" id="btn-check-sequence" ${isVerified ? 'disabled' : ''}>
            ${isVerified ? 'SEQUENCE VERIFIED ✓' : 'CHECK SCIENTIFIC ORDER'}
          </button>
          <button type="button" class="btn btn-secondary" id="btn-reset-sequence">
            RESET ORDER
          </button>
          <button type="button" class="btn btn-secondary btn-back-hub-inline">
            Back to Hub
          </button>
        </div>

        ${isVerified ? `
          <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 24px; border-radius: 14px; text-align: center; margin-top: 24px;">
            <div style="font-size: 20px; font-weight: 800; color: #166534; margin-bottom: 6px;">SEQUENCE BUILDER COMPLETE ✓</div>
            <div style="font-size: 15px; font-weight: 700; color: #15803D; margin-bottom: 8px;">3 / 3 CORE ACTIVITIES COMPLETED • STAGE 6 COMPLETE</div>
            <p style="font-size: 14px; color: #166534; max-width: 680px; margin: 0 auto 18px auto;">
              Congratulations! You sequenced the complete 7-step mechanism of DNA replication with 100% scientific accuracy. Your progress has advanced to 83%!${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Chúc mừng! Bạn đã sắp xếp đúng toàn bộ 7 bước cơ chế tái bản DNA với độ chính xác khoa học tuyệt đối. Tiến độ đã đạt 83%!</span>' : ''}
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <a href="#/dna-replication/practice-result${isReview ? '?review=1' : ''}" class="btn btn-primary btn-lg" id="btn-seq-view-results">VIEW PRACTICE RESULTS →</a>
              <button type="button" class="btn btn-secondary btn-lg" id="btn-act-retry-sequence">PRACTICE AGAIN</button>
              <button type="button" class="btn btn-secondary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
            </div>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Activity 04: Spot the Error (Challenge)
  function renderSpotErrorActivity(state, activityConfig) {
    const data = activityConfig || window.BIOBRIDGE_DATA.practice.activities[3];
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'bridge');
    const isBridge = currentMode === 'bridge';
    const isScaffold = currentMode === 'scaffold';
    const isImmersion = currentMode === 'immersion';

    const bank = data.statementBank || data.cases;
    if (!spotErrorSession.roundCases) {
      spotErrorSession.roundCases = getSpotErrorRoundCases(bank);
    }
    const cases = spotErrorSession.roundCases;
    const answers = spotErrorSession.answers || {};
    const allAnswered = cases.every(c => answers[c.id]);

    return `
      <div class="challenge-box">
        <p class="enzyme-match-instruction">
          ${isImmersion
            ? 'Critique each scientific statement below. Is it an accurate fact or does it contain a scientific error?'
            : (isBridge
              ? 'Đánh giá từng phát biểu khoa học dưới đây: Đây là sự thật chính xác hay có chứa lỗi sai khoa học?<br><span style="font-size:12.5px; color:var(--color-text-muted); font-style:italic;">(Critique each scientific statement: Accurate fact or scientific error?)</span>'
              : 'Critique each scientific statement below. Is it an accurate fact or does it contain a scientific error?<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Đánh giá từng phát biểu khoa học dưới đây: Đây là sự thật chính xác hay có chứa lỗi sai khoa học?</span>')}
        </p>

        <div style="display: flex; flex-direction: column; gap: 20px; margin-bottom: 24px;">
          ${cases.map((c, idx) => {
            const userChoice = answers[c.id];
            const hasAnswered = !!userChoice;
            const isChoiceCorrect = hasAnswered && (
              (c.isError && userChoice === 'error') ||
              (!c.isError && userChoice === 'accurate')
            );

            return `
              <div class="card" style="padding: 22px; border: 1px solid ${hasAnswered ? (isChoiceCorrect ? '#86EFAC' : '#FCA5A5') : '#E2E8F0'}; background: ${hasAnswered ? (isChoiceCorrect ? '#F0FDF4' : '#FFF5F5') : '#FFFFFF'}; border-radius: 14px;">
                <div style="font-size: 16.5px; font-weight: 700; color: var(--color-text-main); margin-bottom: 14px;">
                  Statement ${idx + 1}: “${c.statement}”
                  ${isImmersion ? '' : (isBridge ? (c.statementVi ? `<div style="font-size: 14px; font-weight: 500; color: #166534; margin-top: 4px;">“${c.statementVi}”</div>` : '') : (c.statementVi ? `<small style="display:block; font-size: 12px; font-weight: 400; color: var(--color-text-muted); margin-top: 2px;">(“${c.statementVi}”)</small>` : ''))}
                </div>
                <div style="display: flex; gap: 12px; margin-bottom: 12px; flex-wrap: wrap;">
                  <button type="button" class="btn btn-choice-neutral btn-spot-choice ${userChoice === 'accurate' ? (isChoiceCorrect ? 'choice-correct' : 'choice-incorrect') : ''}" data-case-id="${c.id}" data-choice="accurate" ${hasAnswered ? 'disabled' : ''}>
                    ${isImmersion ? 'ACCURATE FACT' : (isBridge ? 'SỰ THẬT CHÍNH XÁC (Accurate)' : 'ACCURATE FACT <small>(Chính xác)</small>')}
                  </button>
                  <button type="button" class="btn btn-choice-neutral btn-spot-choice ${userChoice === 'error' ? (isChoiceCorrect ? 'choice-correct' : 'choice-incorrect') : ''}" data-case-id="${c.id}" data-choice="error" ${hasAnswered ? 'disabled' : ''}>
                    ${isImmersion ? 'SCIENTIFIC ERROR' : (isBridge ? 'LỖI SAI KHOA HỌC (Error)' : 'SCIENTIFIC ERROR <small>(Lỗi sai)</small>')}
                  </button>
                </div>

                ${hasAnswered ? `
                  <div style="padding: 14px; background: ${isChoiceCorrect ? '#DCFCE7' : '#FEE2E2'}; border-radius: 8px; font-size: 13.5px; line-height: 1.4; color: ${isChoiceCorrect ? '#166534' : '#991B1B'};">
                    <strong>${isImmersion ? (isChoiceCorrect ? '✓ Correct!' : '✗ Not quite.') : (isBridge ? (isChoiceCorrect ? '✓ Hoàn toàn chính xác! (Correct)' : '✗ Chưa chính xác! (Not quite)') : (isChoiceCorrect ? '✓ Correct!' : '✗ Not quite.'))}</strong><br>
                    ${c.isError ? `
                      <strong>${isImmersion ? 'Correction:' : (isBridge ? 'Sửa lại cho đúng (Correction):' : 'Correction:')}</strong> ${c.correction}
                      ${isImmersion ? '' : (isBridge && c.correctionVi ? `<div style="margin-top:2px; font-style:italic;">→ ${c.correctionVi}</div>` : (c.correctionVi ? `<br><small style="opacity:0.85;">(${c.correctionVi})</small>` : ''))}<br>
                      <strong>${isImmersion ? 'Reasoning:' : (isBridge ? 'Giải thích khoa học (Reasoning):' : 'Reasoning:')}</strong> ${c.explanation}
                      ${isImmersion ? '' : (isBridge && c.explanationVi ? `<div style="margin-top:2px; font-style:italic;">→ ${c.explanationVi}</div>` : (c.explanationVi ? `<br><small style="opacity:0.85;">(${c.explanationVi})</small>` : ''))}
                    ` : `
                      <strong>${isImmersion ? 'Accurate fact:' : (isBridge ? 'Luận cứ khoa học (Accurate fact):' : 'Accurate fact:')}</strong> ${c.explanation}
                      ${isImmersion ? '' : (isBridge && c.explanationVi ? `<div style="margin-top:2px; font-style:italic;">→ ${c.explanationVi}</div>` : (c.explanationVi ? `<br><small style="opacity:0.85;">(${c.explanationVi})</small>` : ''))}
                    `}
                  </div>
                ` : ''}
              </div>
            `;
          }).join('')}
        </div>

        ${allAnswered ? `
          <div class="card" style="background: #F0FDF4; border: 2px solid #86EFAC; padding: 20px; border-radius: 14px; text-align: center; margin-bottom: 24px;">
            <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">SPOT THE ERROR COMPLETE ✓</div>
            <p style="font-size: 14px; color: #15803D; margin-bottom: 16px;">
              You have reviewed all 6 statements in this challenge round.${isBridge ? '<br><span style="color: #15803D; font-style: italic; font-size: 13px;">Bạn đã xem xét toàn bộ các phát biểu trong vòng thử thách này.</span>' : ''}
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn btn-primary" id="btn-act-retry-spot">TRY AGAIN</button>
              <button type="button" class="btn btn-secondary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
            </div>
          </div>
        ` : `
          <div style="text-align: center;">
            <button type="button" class="btn btn-secondary btn-back-hub-inline">Back to Practice Hub</button>
          </div>
        `}
      </div>
    `;
  }

  // Activity 05: Replication Challenge (Challenge)
  function renderReplicationChallengeActivity(state, activityConfig) {
    const data = activityConfig || window.BIOBRIDGE_DATA.practice.activities[4];
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode)
      ? window.LearningModeEngine.getCurrentMode()
      : ((state && state.learningMode) || 'bridge');
    const isBridge = currentMode === 'bridge';
    const isScaffold = currentMode === 'scaffold';
    const isImmersion = currentMode === 'immersion';

    const scenarios = data.scenarios || [data];
    const activeScenario = scenarios[replicationChallengeSession.scenarioIndex % scenarios.length];

    if (!replicationChallengeSession.shuffledOptions) {
      replicationChallengeSession.shuffledOptions = getShuffledChallengeOptions(activeScenario.options);
    }
    const options = replicationChallengeSession.shuffledOptions;
    const selected = replicationChallengeSession.selectedOption;

    const titleEn = activeScenario.title ? activeScenario.title.toUpperCase() : 'MUTATION SCENARIO CHALLENGE';
    const titleVi = activeScenario.titleVi ? activeScenario.titleVi.toUpperCase() : 'THỬ THÁCH TÌNH HUỐNG ĐỘT BIẾN TÁI BẢN';

    const headerTitle = isImmersion ? titleEn : (isBridge ? `${titleEn} · ${titleVi}` : `${titleEn} <small style="font-size:11px; font-weight:600; opacity:0.85;">(${titleVi})</small>`);

    const scenarioText = isImmersion
      ? `<p style="font-size: 15px; color: var(--color-text-main); line-height: 1.45; margin-bottom: 14px;">${activeScenario.scenario}</p>`
      : (isBridge
        ? `
          <p style="font-size: 15.5px; color: var(--color-text-main); line-height: 1.45; margin-bottom: 6px; font-weight:600;">${activeScenario.scenario}</p>
          ${activeScenario.scenarioVi ? `<p style="font-size: 14px; color: #15803D; line-height: 1.45; margin-bottom: 14px; font-style:italic;">${activeScenario.scenarioVi}</p>` : ''}
        `
        : `
          <p style="font-size: 15px; color: var(--color-text-main); line-height: 1.45; margin-bottom: 4px;">${activeScenario.scenario}</p>
          ${activeScenario.scenarioVi ? `<p style="font-size: 12.5px; color: var(--color-text-muted); line-height: 1.4; margin-bottom: 14px;">(${activeScenario.scenarioVi})</p>` : ''}
        `);

    const questionText = isImmersion
      ? `<div style="font-size: 16px; font-weight: 700; color: var(--color-text-main);">${activeScenario.question}</div>`
      : (isBridge
        ? `
          <div style="font-size: 16px; font-weight: 700; color: var(--color-text-main); margin-bottom: 4px;">${activeScenario.question}</div>
          ${activeScenario.questionVi ? `<div style="font-size: 14.5px; font-weight: 600; color: #047857; margin-bottom: 6px;">👉 ${activeScenario.questionVi}</div>` : ''}
        `
        : `
          <div style="font-size: 16px; font-weight: 700; color: var(--color-text-main);">${activeScenario.question}</div>
          ${activeScenario.questionVi ? `<div style="font-size: 13px; font-weight: 500; color: var(--color-text-muted); margin-top: 2px;">(${activeScenario.questionVi})</div>` : ''}
        `);

    return `
      <div class="challenge-box">
        <div class="challenge-question-card">
          <div style="font-size: 12px; font-weight: 800; color: #DC2626; text-transform: uppercase; margin-bottom: 8px;">
            ${headerTitle}
          </div>
          ${scenarioText}
          ${questionText}
        </div>

        <div class="challenge-options-list" style="margin-bottom: 24px;">
          ${options.map((opt, optIdx) => {
            const isOptSelected = selected === opt.id;
            let optClass = '';
            if (isOptSelected) {
              optClass = opt.isCorrect ? 'correct' : 'incorrect';
            }

            const optLetter = String.fromCharCode(65 + optIdx);
            const optTextHtml = isImmersion
              ? `<strong>Option ${optLetter}:</strong> ${opt.text}`
              : (isBridge
                ? `<strong>Lựa chọn (Option) ${optLetter}:</strong> ${opt.text}${opt.textVi ? `<div style="font-size: 13.5px; color: #166534; font-weight: 500; margin-top: 3px;">→ ${opt.textVi}</div>` : ''}`
                : `<strong>Option ${optLetter}:</strong> ${opt.text}${opt.textVi ? `<div style="font-size: 12px; color: var(--color-text-muted); font-weight: 400; margin-top: 2px;">(${opt.textVi})</div>` : ''}`);

            const feedbackHtml = isOptSelected ? `
              <div style="font-size: 13.5px; margin-top: 8px; font-weight: 600; line-height: 1.4; color: ${opt.isCorrect ? '#166534' : '#991B1B'};">
                ${isImmersion
                  ? `${opt.isCorrect ? '✓ Correct! ' : '✗ Not quite. '}${opt.feedback}`
                  : (isBridge
                    ? `${opt.isCorrect ? '✓ Chính xác! (Correct) ' : '✗ Chưa chính xác! (Not quite) '}${opt.feedback}${opt.feedbackVi ? `<div style="margin-top: 4px; font-style: italic; font-size: 13px; color: ${opt.isCorrect ? '#15803D' : '#B91C1C'};">${opt.feedbackVi}</div>` : ''}`
                    : `${opt.isCorrect ? '✓ Correct! ' : '✗ Not quite. '}${opt.feedback}${opt.feedbackVi ? `<div style="margin-top: 2px; font-size: 12px; opacity: 0.85;">(${opt.feedbackVi})</div>` : ''}`)}
              </div>
            ` : '';

            return `
              <button type="button" class="challenge-opt-btn ${optClass}" data-opt-id="${opt.id}" ${selected ? 'disabled' : ''}>
                <div>
                  ${optTextHtml}
                </div>
                ${feedbackHtml}
              </button>
            `;
          }).join('')}
        </div>

        <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
          <button type="button" class="btn btn-primary" id="btn-act-next-challenge">
            ${isImmersion ? 'TRY ANOTHER CHALLENGE →' : (isBridge ? 'THỬ THÁCH TIẾP THEO →' : 'TRY ANOTHER CHALLENGE →')}
          </button>
          <button type="button" class="btn btn-secondary" id="btn-act-retry-challenge">
            ${isImmersion ? 'TRY AGAIN' : (isBridge ? 'LÀM LẠI' : 'TRY AGAIN')}
          </button>
          <button type="button" class="btn btn-secondary btn-back-hub-inline">
            ${isImmersion ? 'BACK TO PRACTICE HUB' : (isBridge ? 'VỀ PRACTICE HUB' : 'BACK TO PRACTICE HUB')}
          </button>
        </div>
      </div>
    `;
  }

  // Activity 06: Mistake Review (Adaptive Review)
  // Strictly adheres to docs/18F_MISTAKE_REVIEW_ADAPTIVE_FIX.md
  function renderMistakeReviewActivity(state, activityConfig) {
    const data = activityConfig || window.BIOBRIDGE_DATA.practice.activities[5];
    const catalog = data.questionCatalog || {};
    const pillars = data.corePillars || [];
    const p = state.practice || {};
    const allMistakes = (p.mistakes && Array.isArray(p.mistakes)) ? p.mistakes : [];
    const currentMode = (window.LearningModeEngine && window.LearningModeEngine.getCurrentMode) ? window.LearningModeEngine.getCurrentMode() : ((state && state.learningMode) || 'bridge');
    const isBridge = currentMode === 'bridge';
    const isScaffold = currentMode === 'scaffold';
    const isImmersion = currentMode === 'immersion';
    const learningMode = currentMode;
    const conceptsMap = window.BioBridgeState ? window.BioBridgeState.getConceptTaxonomyMap() : {};

    // Normalize and deduplicate by conceptId (Section 4, 21, 24)
    const normalizedMistakes = [];
    const seen = new Set();
    allMistakes.forEach(m => {
      const raw = (typeof m === 'string') ? m : (m.conceptId || m.id || m.mistakeKey);
      const cId = (conceptsMap && conceptsMap[raw]) ? conceptsMap[raw] : raw;
      // Section 24: Ignore any entries that do not map to valid scientific concepts (no fake Conceptual Review)
      if (!cId || !catalog[cId]) return;
      if (seen.has(cId)) return;
      seen.add(cId);

      const sourceActivity = (typeof m === 'object' && m.sourceActivity)
        ? m.sourceActivity
        : (catalog[cId].defaultSource || 'Practice Activity');
      const isResolved = (typeof m === 'object') ? !!m.resolved : false;
      const reviewAttempts = (typeof m === 'object') ? Number(m.reviewAttempts || 0) : 0;

      normalizedMistakes.push({
        id: cId,
        conceptId: cId,
        sourceActivity: sourceActivity,
        resolved: isResolved,
        reviewAttempts: reviewAttempts
      });
    });

    // CASE 1: Learner has no mistakes recorded (Section 6 & Acceptance Test 1)
    if (normalizedMistakes.length === 0) {
      const pillarAnswers = mistakeReviewSession.pillarAnswers || {};
      return `
        <div class="challenge-box">
          <!-- Zero mistakes banner (Section 6) -->
          <div class="card" style="background: #F0FDF4; border: 1px solid #86EFAC; padding: 24px; border-radius: 14px; text-align: center; margin-bottom: 24px;">
            <div style="font-size: 28px; color: #166534; margin-bottom: 8px;">✓</div>
            <div style="font-size: 18px; font-weight: 700; color: #166534; margin-bottom: 6px;">NO MISTAKES TO REVIEW ✓</div>
            ${isBridge ? `
              <div style="font-size: 14px; font-weight: 600; color: #166534; margin-bottom: 6px;">
                Không có lỗi cần ôn tập ✓
              </div>
            ` : ''}
            <p style="font-size: 14px; color: #15803D; margin-bottom: 0;">
              Great work. Your current practice answers do not contain unresolved misconceptions.
              ${isBridge ? '<span style="display: block; font-size: 13px; color: #166534; margin-top: 4px;">Rất tốt! Các câu trả lời thực hành hiện tại của bạn không còn khái niệm nào cần củng cố lại.</span>' : ''}
            </p>
          </div>

          <!-- Secondary optional refresher (Section 6) -->
          <div class="card optional-refresh-card" style="padding: 20px; border-radius: 14px; margin-bottom: 24px;">
            <div style="font-size: 13px; font-weight: 800; color: #1E40AF; text-transform: uppercase; margin-bottom: 6px;">
              OPTIONAL KNOWLEDGE REFRESH
            </div>
            <p style="font-size: 13px; color: var(--color-text-secondary); margin-bottom: 16px;">
              Optional review — not based on a recorded mistake.
            </p>

            <div style="display: flex; flex-direction: column; gap: 16px;">
              ${pillars.map(pillar => {
                const userChoice = pillarAnswers[pillar.id];
                const hasAnswered = !!userChoice;
                const isCorrect = userChoice === pillar.correctAnswer;
                if (!mistakeReviewSession.shuffledOptionsByQuestion['pillar_' + pillar.id]) {
                  mistakeReviewSession.shuffledOptionsByQuestion['pillar_' + pillar.id] = shuffleArray(pillar.options);
                }
                const opts = mistakeReviewSession.shuffledOptionsByQuestion['pillar_' + pillar.id];

                return `
                  <div class="card pillar-question-card" style="padding: 16px; border-radius: 10px;">
                    <div style="font-size: 14.5px; font-weight: 700; color: var(--color-text-main); margin-bottom: 4px;">
                      ${pillar.title}
                    </div>
                    <div style="font-size: 13.5px; color: var(--color-text-main); margin-bottom: 10px;">
                      ${pillar.question}
                    </div>
                    <div style="display: flex; flex-direction: column; gap: 8px;">
                      ${opts.map(opt => {
                        const isChosen = userChoice === opt;
                        let btnClass = 'btn btn-choice-neutral retrieval-opt-btn';
                        if (hasAnswered) {
                          if (opt === pillar.correctAnswer) {
                            btnClass += ' choice-correct';
                          } else if (isChosen) {
                            btnClass += ' choice-incorrect';
                          }
                        }
                        return `
                          <button type="button" class="${btnClass}" data-pillar-id="${pillar.id}" data-opt-val="${opt}" data-is-pillar="true" ${hasAnswered ? 'disabled' : ''} style="text-align: left; padding: 10px 16px; font-size: 13px; border-radius: 8px;">
                            ${opt}
                          </button>
                        `;
                      }).join('')}
                    </div>
                    ${hasAnswered ? `
                      <div class="retrieval-feedback ${isCorrect ? 'feedback-correct' : 'feedback-hint'}" style="margin-top: 10px; padding: 8px 12px; border-radius: 6px; font-size: 12.5px; font-weight: 600;">
                        ${isCorrect ? `✓ Correct! ${pillar.explanation || ''}` : `✗ Not quite. ${pillar.explanation || ''}`}
                      </div>
                    ` : ''}
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
          </div>
        </div>
      `;
    }

    // CASE 2: Learner has recorded mistakes (Section 7 to 19)
    const totalCount = normalizedMistakes.length;
    const resolvedCount = normalizedMistakes.filter(m => m.resolved).length;
    const unresolvedCount = totalCount - resolvedCount;
    const allResolved = (totalCount > 0 && unresolvedCount === 0);

    const inReviewAgain = !!mistakeReviewSession.isReviewAgainMode;
    const inReviewAgainResolvedCount = inReviewAgain ? normalizedMistakes.filter(m => {
      const q = catalog[m.conceptId];
      return q && mistakeReviewSession.answers[m.conceptId] === q.correctAnswer;
    }).length : 0;
    const inReviewAgainFinished = inReviewAgain && (inReviewAgainResolvedCount === totalCount);
    const showCompletionBanner = allResolved && (!inReviewAgain || inReviewAgainFinished);

    const displayResolvedCount = inReviewAgain ? inReviewAgainResolvedCount : resolvedCount;
    const isHeaderComplete = inReviewAgain ? inReviewAgainFinished : allResolved;

    return `
      <div class="challenge-box">
        <!-- Top header row (Section 7 & 17) -->
        <div class="review-progress-header card" style="border-radius: 12px; padding: 16px 20px; margin-bottom: 20px; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 12px;">
          <div>
            <div style="font-size: 18px; font-weight: 800; color: var(--color-text-main); margin-bottom: 4px;">
              MISTAKE REVIEW
            </div>
            ${isBridge ? `
              <div style="font-size: 13.5px; font-weight: 600; color: var(--color-primary); margin-bottom: 4px;">
                Ôn tập lỗi sai
              </div>
            ` : ''}
            <div style="font-size: 13.5px; color: var(--color-text-secondary);">
              ${inReviewAgain ? 'Retrieval practice mode — reinforcing your scientific understanding.' : `Targeted review based on your practice answers.${isHeaderComplete ? ' <span style="color: #166534; font-weight: 600;"> · All concepts resolved!</span>' : ` · <span style="font-weight: 600; color: #B45309;">${totalCount - displayResolvedCount} ${(totalCount - displayResolvedCount) === 1 ? 'concept remaining' : 'concepts to review'}</span>`}`}
              ${isBridge && !inReviewAgain ? '<div style="font-size: 12px; color: var(--color-text-secondary); margin-top: 2px;">Ôn tập mục tiêu dựa trên câu trả lời thực hành của bạn.</div>' : ''}
            </div>
          </div>
          <div class="card review-progress-box" style="padding: 8px 14px; border-radius: 8px; text-align: right;">
            <div style="font-size: 11px; font-weight: 700; text-transform: uppercase; color: var(--color-text-muted);">REVIEW PROGRESS</div>
            <div style="font-size: 15px; font-weight: 800; color: ${isHeaderComplete ? '#15803D' : 'var(--color-text-main)'};">
              ${displayResolvedCount} / ${totalCount} concepts resolved
            </div>
          </div>
        </div>

        <!-- Completion Banner when all concepts resolved (Section 18) -->
        ${showCompletionBanner ? `
          <div class="card" style="background: linear-gradient(135deg, #ECFDF5 0%, #D1FAE5 100%); border: 1px solid #A7F3D0; border-radius: 14px; padding: 22px; text-align: center; margin-bottom: 24px;">
            <div style="width: 36px; height: 36px; border-radius: 50%; background: #10B981; color: #FFFFFF; display: flex; align-items: center; justify-content: center; font-size: 18px; font-weight: 800; margin: 0 auto 10px auto;">✓</div>
            <div style="font-size: 18px; font-weight: 800; color: #065F46; margin-bottom: 6px;">
              MISTAKE REVIEW COMPLETE ✓
            </div>
            ${isBridge ? `
              <div style="font-size: 14px; font-weight: 600; color: #047857; margin-bottom: 6px;">
                Hoàn thành ôn tập lỗi sai ✓
              </div>
            ` : ''}
            <p style="font-size: 14px; color: #047857; margin-bottom: 16px;">
              You reviewed the concepts that needed additional reinforcement.
              ${isBridge ? '<span style="display: block; font-size: 13px; color: #065F46; margin-top: 4px;">Bạn đã xem lại các khái niệm cần củng cố thêm.</span>' : ''}
            </p>
            <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
              <button type="button" class="btn btn-primary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
              <button type="button" class="btn btn-secondary" id="btn-act-retry-review">REVIEW AGAIN</button>
            </div>
          </div>
        ` : ''}

        <!-- List of Concept Cards -->
        <div style="display: flex; flex-direction: column; gap: 18px; margin-bottom: 24px;">
          ${normalizedMistakes.map(m => {
            const cId = m.conceptId;
            const q = catalog[cId];
            if (!q) return '';

            const isResolved = !!m.resolved;
            const userChoice = mistakeReviewSession.answers[cId];
            const hasUserAnswered = (userChoice !== undefined);
            const isCorrect = (userChoice === q.correctAnswer);
            const showHint = hasUserAnswered && !isCorrect;

            if (!mistakeReviewSession.shuffledOptionsByQuestion[cId]) {
              mistakeReviewSession.shuffledOptionsByQuestion[cId] = shuffleArray(q.options);
            }
            const opts = mistakeReviewSession.shuffledOptionsByQuestion[cId];

            // Card status: RESOLVED ✓ or NEEDS REVIEW (Section 17)
            const effectiveResolved = inReviewAgain ? isCorrect : isResolved;

            return `
              <div class="card review-concept-card" style="padding: 22px; border-radius: 14px; border: 1px solid ${effectiveResolved ? '#86EFAC' : 'var(--color-border-neutral)'}; box-shadow: var(--shadow-subtle);">
                <!-- Card Header with title, source, and status badge (Section 8, 17, 22) -->
                <div style="display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; flex-wrap: wrap; gap: 8px;">
                  <div style="display: flex; align-items: center; gap: 10px; flex-wrap: wrap;">
                    <h3 style="font-size: 16px; font-weight: 800; color: var(--color-text-main); margin: 0;">
                      ${q.title}
                    </h3>
                    ${m.sourceActivity ? `
                      <span class="source-activity-chip" style="font-size: 11.5px; padding: 2px 8px; border-radius: 4px; font-weight: 500;">
                        From: ${m.sourceActivity}
                      </span>
                    ` : ''}
                  </div>
                  <span class="concept-status-badge ${effectiveResolved ? 'badge-resolved' : 'badge-needs-review'}" style="font-size: 11px; font-weight: 700; padding: 4px 10px; border-radius: var(--radius-pill); text-transform: uppercase;">
                    ${effectiveResolved ? 'RESOLVED ✓' : 'NEEDS REVIEW'}
                  </span>
                </div>

                <!-- Small context (Section 8) -->
                <p style="font-size: 13.5px; color: var(--color-text-secondary); margin-bottom: 14px; line-height: 1.45;">
                  ${learningMode === 'bridge' ? (q.contextVi || q.context) : q.context}
                </p>

                <!-- Retrieval Question Box (Section 8 to 14) -->
                <div class="card retrieval-question-inner-box" style="padding: 16px; border-radius: 10px;">
                  <div style="font-size: 14px; font-weight: 700; color: var(--color-text-main); margin-bottom: 12px;">
                    ${q.question}
                  </div>

                  <!-- Neutral options (Section 14 & 28) -->
                  <div style="display: flex; flex-direction: column; gap: 8px;">
                    ${opts.map(opt => {
                      const isChosen = (userChoice === opt);
                      let btnClass = 'btn btn-choice-neutral retrieval-opt-btn';
                      let isDisabled = false;

                      if (effectiveResolved) {
                        if (opt === q.correctAnswer) {
                          btnClass += ' choice-correct';
                        }
                        isDisabled = true;
                      } else if (hasUserAnswered) {
                        if (isChosen && !isCorrect) {
                          btnClass += ' choice-incorrect';
                        }
                      }

                      return `
                        <button type="button" class="${btnClass}" data-concept-id="${cId}" data-opt-val="${opt}" ${isDisabled ? 'disabled' : ''} style="text-align: left; padding: 10px 16px; font-size: 13.5px; border-radius: 8px;">
                          ${opt}
                        </button>
                      `;
                    }).join('')}
                  </div>

                  <!-- Feedback: icon + text (Section 15, 16, 28) -->
                  ${effectiveResolved ? `
                    <div class="retrieval-feedback feedback-correct" style="margin-top: 12px; padding: 10px 14px; border-radius: 8px; background: #F0FDF4; border: 1px solid #86EFAC; color: #166534; font-size: 13px; font-weight: 600;">
                      ✓ Correct! ${learningMode === 'bridge' ? (q.explanationVi || q.explanation) : q.explanation}
                    </div>
                  ` : (showHint ? `
                    <div class="retrieval-feedback feedback-hint" style="margin-top: 12px; padding: 10px 14px; border-radius: 8px; background: #FFFBEB; border: 1px solid #FDE68A; color: #92400E; font-size: 13px;">
                      ✗ Not quite. <span class="hint-text" style="font-weight: 600;">Hint: ${learningMode === 'bridge' ? (q.hintVi || q.hint) : q.hint}</span>
                      <div style="font-size: 12px; color: #78350F; margin-top: 4px;">Choose another option above to retry.</div>
                    </div>
                  ` : '')}
                </div>
              </div>
            `;
          }).join('')}
        </div>

        <!-- Bottom Action Row when not yet completed or reviewing again -->
        ${!showCompletionBanner ? `
          <div style="display: flex; gap: 12px; justify-content: center; flex-wrap: wrap;">
            <button type="button" class="btn btn-secondary btn-back-hub-inline">BACK TO PRACTICE HUB</button>
          </div>
        ` : ''}
      </div>
    `;
  }

  // Event Attachers for Practice Views
  function attachPracticeEvents(topicIdParam) {
    const curHash = (typeof window !== 'undefined' && window.location && window.location.hash) ? window.location.hash : '';
    let activeTid = topicIdParam;
    if (!activeTid && curHash) {
      const match = curHash.match(/#\/([a-z0-9-]+)\/practice/);
      if (match && match[1]) {
        activeTid = match[1];
      }
    }
    if (!activeTid) {
      activeTid = ((window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.getCurrentTopicId === 'function')
        ? window.BioBridgeTopicRegistry.getCurrentTopicId()
        : null) || 'dna-replication';
    }
    if (!activeTid) {
      activeTid = 'dna-replication';
    }

    // 1. Hub card clicks
    const practiceCards = document.querySelectorAll('.practice-card, .practice-card .practice-btn');
    practiceCards.forEach(card => {
      card.addEventListener('click', function() {
        const targetCard = card.closest('.practice-card') || card;
        const actId = targetCard.getAttribute('data-activity') || targetCard.getAttribute('data-act-id') || targetCard.getAttribute('data-open-practice');
        if (actId && window.BioBridgeViews.openPracticeActivity) {
          window.BioBridgeViews.openPracticeActivity(actId, activeTid);
        }
      });
      card.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const targetCard = card.closest('.practice-card') || card;
          const actId = targetCard.getAttribute('data-activity') || targetCard.getAttribute('data-act-id') || targetCard.getAttribute('data-open-practice');
          if (actId && window.BioBridgeViews.openPracticeActivity) {
            window.BioBridgeViews.openPracticeActivity(actId, activeTid);
          }
        }
      });
    });

    // 2. Start primary button in hub
    const btnStartPrimary = document.getElementById('btn-start-primary-activity');
    if (btnStartPrimary) {
      btnStartPrimary.addEventListener('click', function() {
        const actId = btnStartPrimary.getAttribute('data-activity');
        if (actId && window.BioBridgeViews.openPracticeActivity) {
          window.BioBridgeViews.openPracticeActivity(actId, activeTid);
        }
      });
    }

    // 3. Back to hub buttons
    const btnBackHub = document.getElementById('btn-practice-back-hub');
    if (btnBackHub) {
      btnBackHub.addEventListener('click', function() {
        mistakeReviewSession.isReviewAgainMode = false;
        if (window.BioBridgeViews.openPracticeActivity) {
          window.BioBridgeViews.openPracticeActivity(null, activeTid);
        }
      });
    }
    const inlineBackBtns = document.querySelectorAll('.btn-back-hub-inline');
    inlineBackBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        mistakeReviewSession.isReviewAgainMode = false;
        if (window.BioBridgeViews.openPracticeActivity) {
          window.BioBridgeViews.openPracticeActivity(null, activeTid);
        }
      });
    });

    // If non-DNA topic, also delegate to its dedicated practice module if present
    if (activeTid && activeTid !== 'dna-replication') {
      const pascal = activeTid.split('-').map(s => s.charAt(0).toUpperCase() + s.slice(1)).join('');
      const dynamicPrac = window['BioBridge' + pascal + 'Practice'] || (window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.get(activeTid) && window.BioBridgeTopicRegistry.get(activeTid).practiceModule);
      const effectiveAct = (typeof getActivePracticeActivity === 'function')
        ? getActivePracticeActivity(activeTid)
        : currentActivePracticeActivity;
      if (dynamicPrac && typeof dynamicPrac.attachPracticeEvents === 'function') {
        dynamicPrac.attachPracticeEvents(effectiveAct);
      }
    }

    // 4. Next activity buttons in completions
    const btnNextLeading = document.getElementById('btn-act-next-leading');
    if (btnNextLeading) {
      btnNextLeading.addEventListener('click', function() {
        window.BioBridgeViews.openPracticeActivity('leadingOrLagging');
      });
    }
    const btnNextSequence = document.getElementById('btn-act-next-sequence');
    if (btnNextSequence) {
      btnNextSequence.addEventListener('click', function() {
        window.BioBridgeViews.openPracticeActivity('sequenceBuilder');
      });
    }

    // 5. Activity 01 (Enzyme Match) handlers
    const matchItems = document.querySelectorAll('.match-item-btn:not(:disabled)');
    matchItems.forEach(btn => {
      btn.addEventListener('click', function() {
        const enzymeId = btn.getAttribute('data-enzyme-id');
        enzymeMatchSession.selectedEnzyme = enzymeId;
        reRenderPractice();
      });
    });

    const matchTargets = document.querySelectorAll('.match-target-btn:not(:disabled)');
    matchTargets.forEach(btn => {
      btn.addEventListener('click', function() {
        const targetId = btn.getAttribute('data-target-id');
        if (!enzymeMatchSession.selectedEnzyme) {
          enzymeMatchSession.feedback = 'Select an enzyme or component on the left first!';
          enzymeMatchSession.feedbackType = 'info';
          reRenderPractice();
          return;
        }
        if (enzymeMatchSession.selectedEnzyme === targetId) {
          enzymeMatchSession.matched[targetId] = true;
          enzymeMatchSession.selectedEnzyme = null;
          enzymeMatchSession.feedback = 'Correct match! ✓';
          enzymeMatchSession.feedbackType = 'success';
          const all4 = ['helicase', 'dnaPolymerase', 'rnaPrimer', 'dnaLigase'].every(id => enzymeMatchSession.matched[id]);
          if (all4 && window.BioBridgeState) {
            window.BioBridgeState.completeEnzymeMatch();
          }
        } else {
          enzymeMatchSession.feedback = 'Not quite. Think about the specific role of this component.';
          enzymeMatchSession.feedbackType = 'error';
          if (window.BioBridgeState) {
            window.BioBridgeState.addPracticeMistake('enzymeRoles');
          }
        }
        reRenderPractice();
      });
    });

    const btnRetryEnzyme = document.getElementById('btn-act-retry-enzyme');
    if (btnRetryEnzyme) {
      btnRetryEnzyme.addEventListener('click', function() {
        const pairs = window.BIOBRIDGE_DATA.practice.activities[0].pairs;
        enzymeMatchSession.selectedEnzyme = null;
        enzymeMatchSession.matched = {};
        enzymeMatchSession.feedback = null;
        enzymeMatchSession.shuffledFunctions = getShuffledEnzymeFunctions(pairs);
        reRenderPractice();
      });
    }

    // 6. Activity 02 (Leading or Lagging) handlers
    const classifyBtns = document.querySelectorAll('.btn-classify');
    classifyBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const stmtId = btn.getAttribute('data-stmt-id');
        const choice = btn.getAttribute('data-choice');
        const data = window.BIOBRIDGE_DATA.practice.activities[1];
        const statement = data.statements.find(s => s.id === stmtId);
        if (!statement) return;

        leadingLaggingSession.answers[stmtId] = choice;
        if (choice === statement.answer) {
          const allCorrect = data.statements.every(s => leadingLaggingSession.answers[s.id] === s.answer);
          if (allCorrect && window.BioBridgeState) {
            window.BioBridgeState.completeLeadingLagging();
          }
        } else {
          if (stmtId === 'synth5to3' || choice === 'leading' || choice === 'lagging') {
            if (window.BioBridgeState) window.BioBridgeState.addPracticeMistake('bothStrands5to3');
          } else {
            if (window.BioBridgeState) window.BioBridgeState.addPracticeMistake('leadingVsLagging');
          }
        }
        reRenderPractice();
      });
    });

    const btnRetryLeading = document.getElementById('btn-act-retry-leading');
    if (btnRetryLeading) {
      btnRetryLeading.addEventListener('click', function() {
        const data = window.BIOBRIDGE_DATA.practice.activities[1];
        leadingLaggingSession.answers = {};
        leadingLaggingSession.feedback = null;
        leadingLaggingSession.shuffledStatements = getShuffledStatements(data.statements);
        reRenderPractice();
      });
    }

    // 7. Activity 03 (Sequence Builder) handlers
    const moveBtns = document.querySelectorAll('.btn-seq-move:not(:disabled)');
    moveBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const dir = btn.getAttribute('data-dir');
        const idx = parseInt(btn.getAttribute('data-idx'), 10);
        const order = sequenceBuilderSession.currentOrder;
        if (!order) return;

        if (dir === 'up' && idx > 0) {
          const temp = order[idx];
          order[idx] = order[idx - 1];
          order[idx - 1] = temp;
        } else if (dir === 'down' && idx < order.length - 1) {
          const temp = order[idx];
          order[idx] = order[idx + 1];
          order[idx + 1] = temp;
        }
        sequenceBuilderSession.checked = false;
        sequenceBuilderSession.feedback = null;
        reRenderPractice();
      });
    });

    const btnCheckSeq = document.getElementById('btn-check-sequence');
    if (btnCheckSeq) {
      btnCheckSeq.addEventListener('click', function() {
        const order = sequenceBuilderSession.currentOrder;
        if (!order) return;
        const isCorrect = order.every((step, i) => step.id === i + 1);
        sequenceBuilderSession.checked = true;

        if (isCorrect) {
          sequenceBuilderSession.feedback = 'All 7 steps in correct scientific sequence! ✓';
          sequenceBuilderSession.feedbackType = 'success';
          if (window.BioBridgeState) {
            window.BioBridgeState.completeSequenceBuilder();
          }
        } else {
          sequenceBuilderSession.feedback = 'Some steps are out of sequence. Review the chronological sequence of unwinding, priming, synthesis, and joining.';
          sequenceBuilderSession.feedbackType = 'error';
          if (window.BioBridgeState) {
            window.BioBridgeState.addPracticeMistake('sequenceMechanism');
          }
        }
        reRenderPractice();
      });
    }

    const btnResetSeq = document.getElementById('btn-reset-sequence');
    if (btnResetSeq) {
      btnResetSeq.addEventListener('click', function() {
        const steps = window.BIOBRIDGE_DATA.practice.activities[2].steps;
        sequenceBuilderSession.currentOrder = getShuffledSequenceSteps(steps);
        sequenceBuilderSession.checked = false;
        sequenceBuilderSession.feedback = null;
        reRenderPractice();
      });
    }

    const btnRetrySequence = document.getElementById('btn-act-retry-sequence');
    if (btnRetrySequence) {
      btnRetrySequence.addEventListener('click', function() {
        const steps = window.BIOBRIDGE_DATA.practice.activities[2].steps;
        sequenceBuilderSession.currentOrder = getShuffledSequenceSteps(steps);
        sequenceBuilderSession.checked = false;
        sequenceBuilderSession.feedback = null;
        reRenderPractice();
      });
    }

    const btnSeqViewResults = document.getElementById('btn-seq-view-results');
    if (btnSeqViewResults) {
      btnSeqViewResults.addEventListener('click', function() {
        if (window.BioBridgeState) {
          window.BioBridgeState.completeSequenceBuilder();
        }
      });
    }

    // 8. Activity 04 (Spot the Error) handlers
    const spotBtns = document.querySelectorAll('.btn-spot-choice:not(:disabled)');
    spotBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const caseId = btn.getAttribute('data-case-id');
        const choice = btn.getAttribute('data-choice');
        const bank = window.BIOBRIDGE_DATA.practice.activities[3].statementBank || window.BIOBRIDGE_DATA.practice.activities[3].cases;
        const c = bank.find(item => item.id === caseId);
        if (!c) return;

        spotErrorSession.answers[caseId] = choice;
        const isChoiceCorrect = (c.isError && choice === 'error') || (!c.isError && choice === 'accurate');
        if (!isChoiceCorrect && c.mistakeKey && window.BioBridgeState) {
          window.BioBridgeState.addPracticeMistake(c.mistakeKey);
        }

        const cases = spotErrorSession.roundCases || [];
        const allAnswered = cases.every(item => spotErrorSession.answers[item.id]);
        if (allAnswered && window.BioBridgeState) {
          const allCorrect = cases.every(item => (
            (item.isError && spotErrorSession.answers[item.id] === 'error') ||
            (!item.isError && spotErrorSession.answers[item.id] === 'accurate')
          ));
          window.BioBridgeState.recordSpotError(allCorrect);
        }
        reRenderPractice();
      });
    });

    const btnRetrySpot = document.getElementById('btn-act-retry-spot');
    if (btnRetrySpot) {
      btnRetrySpot.addEventListener('click', function() {
        const bank = window.BIOBRIDGE_DATA.practice.activities[3].statementBank || window.BIOBRIDGE_DATA.practice.activities[3].cases;
        spotErrorSession.roundCases = getSpotErrorRoundCases(bank);
        spotErrorSession.answers = {};
        spotErrorSession.feedback = null;
        reRenderPractice();
      });
    }

    // 9. Activity 05 (Replication Challenge) handlers
    const challengeOptBtns = document.querySelectorAll('.challenge-opt-btn:not(:disabled)');
    challengeOptBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const optId = btn.getAttribute('data-opt-id');
        replicationChallengeSession.selectedOption = optId;
        const data = window.BIOBRIDGE_DATA.practice.activities[4];
        const scenarios = data.scenarios || [data];
        const activeScenario = scenarios[replicationChallengeSession.scenarioIndex % scenarios.length];
        const opt = activeScenario.options.find(o => o.id === optId);

        if (opt && opt.isCorrect) {
          if (window.BioBridgeState) {
            window.BioBridgeState.recordReplicationChallenge(true);
          }
        } else {
          if (window.BioBridgeState) {
            window.BioBridgeState.recordReplicationChallenge(false, activeScenario.mistakeKey || 'ligaseRole');
          }
        }
        reRenderPractice();
      });
    });

    const btnNextChallenge = document.getElementById('btn-act-next-challenge');
    if (btnNextChallenge) {
      btnNextChallenge.addEventListener('click', function() {
        const data = window.BIOBRIDGE_DATA.practice.activities[4];
        const scenarios = data.scenarios || [data];
        replicationChallengeSession.scenarioIndex = (replicationChallengeSession.scenarioIndex + 1) % scenarios.length;
        replicationChallengeSession.selectedOption = null;
        replicationChallengeSession.shuffledOptions = null;
        replicationChallengeSession.feedback = null;
        reRenderPractice();
      });
    }

    const btnRetryChallenge = document.getElementById('btn-act-retry-challenge');
    if (btnRetryChallenge) {
      btnRetryChallenge.addEventListener('click', function() {
        const data = window.BIOBRIDGE_DATA.practice.activities[4];
        const scenarios = data.scenarios || [data];
        const activeScenario = scenarios[replicationChallengeSession.scenarioIndex % scenarios.length];
        replicationChallengeSession.selectedOption = null;
        replicationChallengeSession.shuffledOptions = getShuffledChallengeOptions(activeScenario.options);
        replicationChallengeSession.feedback = null;
        reRenderPractice();
      });
    }

    // 10. Activity 06 (Mistake Review) handlers
    const retrievalBtns = document.querySelectorAll('.retrieval-opt-btn:not(:disabled)');
    retrievalBtns.forEach(btn => {
      btn.addEventListener('click', function() {
        const isPillar = btn.getAttribute('data-is-pillar') === 'true';
        if (isPillar) {
          const pillarId = btn.getAttribute('data-pillar-id');
          const optVal = btn.getAttribute('data-opt-val');
          mistakeReviewSession.pillarAnswers[pillarId] = optVal;
          reRenderPractice();
          return;
        }

        const conceptId = btn.getAttribute('data-concept-id');
        const optVal = btn.getAttribute('data-opt-val');
        if (!conceptId) return;

        mistakeReviewSession.answers[conceptId] = optVal;
        mistakeReviewSession.attempts[conceptId] = (mistakeReviewSession.attempts[conceptId] || 0) + 1;

        const data = window.BIOBRIDGE_DATA.practice.activities[5];
        const catalog = (data && data.questionCatalog) || {};
        const q = catalog[conceptId];

        if (q && optVal === q.correctAnswer) {
          if (window.BioBridgeState) {
            window.BioBridgeState.resolvePracticeMistake(conceptId);
          }
        } else {
          // wrong answer -> show hint, allow retry (Section 16)
          mistakeReviewSession.hintsShown[conceptId] = true;
        }
        reRenderPractice();
      });
    });

    const btnRetryReview = document.getElementById('btn-act-retry-review');
    if (btnRetryReview) {
      btnRetryReview.addEventListener('click', function() {
        mistakeReviewSession.answers = {};
        mistakeReviewSession.attempts = {};
        mistakeReviewSession.hintsShown = {};
        mistakeReviewSession.shuffledOptionsByQuestion = {};
        mistakeReviewSession.isReviewAgainMode = true;
        reRenderPractice();
      });
    }
  }

  function attachPracticeResultEvents() {
    const btnContinueCore = document.getElementById('btn-result-continue-core');
    if (btnContinueCore) {
      btnContinueCore.addEventListener('click', function() {
        const act = btnContinueCore.getAttribute('data-activity') || 'sequenceBuilder';
        window.location.hash = '#/dna-replication/practice';
        if (window.BioBridgeViews && window.BioBridgeViews.openPracticeActivity) {
          window.BioBridgeViews.openPracticeActivity(act);
        }
      });
    }
  }

  function reRenderPractice() {
    const container = document.getElementById('main-content');
    if (container && window.BioBridgeViews) {
      container.innerHTML = window.BioBridgeViews.renderPracticeHub();
      window.BioBridgeViews.attachEvents('practice');
    }
  }

  // ==========================================================================
  // EXPLAIN YOUR UNDERSTANDING (STAGE 7) SESSION & HELPERS
  // ==========================================================================
  let explainSession = {
    isSpeakingModel: false,
    isSpeakingLearner: false,
    isRecording: false,
    userAudioBlob: null,
    userAudioUrl: null,
    mediaRecorder: null,
    audioChunks: [],
    notice: '',
    noticeType: 'info',
    isEditing: false
  };

  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    if (typeof str === 'object') {
      str = str.label || str.title || str.stageLabel || str.name || String(str);
    }
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function evaluateExplanation(text, explainConfig) {
    const raw = (text || '').trim();
    const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic)
      ? window.BioBridgeTopicRegistry.getCurrentTopic()
      : null;
    const config = explainConfig || (currentTopic && currentTopic.explain) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.explain) || {};
    const criteriaDefs = config.criteria || [
      { id: "purpose" },
      { id: "helicase" },
      { id: "template" },
      { id: "polymerase5to3" },
      { id: "leadingLagging" },
      { id: "okazakiLigase" },
      { id: "semiConservative" }
    ];

    if (!raw) {
      const emptyChecks = {};
      criteriaDefs.forEach(function(c) {
        emptyChecks[c.id] = false;
      });
      return {
        checks: emptyChecks,
        passedCount: 0,
        isAllPassed: false,
        misconceptions: [],
        wordCount: 0,
        tooShort: true
      };
    }

    const words = raw.split(/\s+/).filter(Boolean);
    const wordCount = words.length;
    const isTooShort = wordCount < 15 || raw.length < 60;
    if (isTooShort) {
      const emptyChecks = {};
      criteriaDefs.forEach(function(c) {
        emptyChecks[c.id] = false;
      });
      return {
        checks: emptyChecks,
        passedCount: 0,
        isAllPassed: false,
        misconceptions: [],
        wordCount: wordCount,
        tooShort: true
      };
    }

    const lower = raw.toLowerCase()
      .replace(/[\u2018\u2019]/g, "'")
      .replace(/[\u2013\u2014]/g, "-")
      .replace(/5['′]?\s*[-–—>→to]+\s*3['′]?/g, "5to3")
      .replace(/3['′]?\s*[-–—>→to]+\s*5['′]?/g, "3to5");

    const testString = lower + ' ' + raw;
    const misconceptions = [];

    // Evaluate misconceptions from declarative config (docs/25D Section 30)
    const misDefs = config.misconceptions || [];
    if (misDefs.length > 0) {
      misDefs.forEach(function(m) {
        if (m.pattern && m.pattern.test(lower)) {
          if (!m.negativePattern || !m.negativePattern.test(lower)) {
            misconceptions.push(m.feedback);
          }
        }
      });
    } else {
      // Negative constraints fallback
      if (
        (/lagging\s+strand[^.!?\n]*(synthesiz|made|built|produced|form)[^.!?\n]*3to5/i.test(lower) ||
         /3to5[^.!?\n]*lagging\s+strand/i.test(lower)) &&
        !/(not|never|cannot|neither|no|incorrect|false)/i.test(lower)
      ) {
        misconceptions.push("Both new strands are synthesized 5′ → 3′. The lagging strand is NOT synthesized 3′ → 5′.");
      }
      if (
        (/okazaki[^.!?\n]*on\s+(the\s+)?leading\s+strand/i.test(lower) ||
         /leading\s+strand[^.!?\n]*(has|forms|contains|produces)[^.!?\n]*okazaki/i.test(lower)) &&
        !/(not|never|cannot|no|only on lagging)/i.test(lower)
      ) {
        misconceptions.push("Okazaki fragments form only on the lagging strand, not on the leading strand.");
      }
      if (/ligase[^.!?\n]*(adds\s+nucleotides|synthesizes\s+dna|builds\s+dna)/i.test(lower)) {
        misconceptions.push("DNA ligase seals nicks between adjacent fragments; DNA polymerase adds nucleotides.");
      }
      if (/helicase[^.!?\n]*(builds\s+dna|synthesizes|adds\s+nucleotides)/i.test(lower)) {
        misconceptions.push("Helicase opens and unwinds DNA; it does not synthesize DNA.");
      }
      if (/primer[^.!?\n]*(joins|seals|connects)\s+(the\s+)?fragments/i.test(lower)) {
        misconceptions.push("Primers provide starting points; DNA ligase seals adjacent completed fragments.");
      }
    }

    // Evaluate criteria from declarative config (docs/25D Sections 26-29)
    const checks = {};
    criteriaDefs.forEach(function(c) {
      let passed = false;
      if (c.anyPatternGroups && Array.isArray(c.anyPatternGroups)) {
        passed = c.anyPatternGroups.some(function(grp) {
          return grp.every(function(pat) { return pat.test(testString); });
        });
      } else if (c.requiredPatterns && Array.isArray(c.requiredPatterns)) {
        passed = c.requiredPatterns.every(function(pat) { return pat.test(testString); });
      } else {
        // Fallback hardcoded checks by ID
        if (c.id === 'purpose') {
          passed = /((produce|produces|producing|create|creates|creating|duplicate|duplicates|duplicating|copy|copies|copying|synthesize|synthesizes|synthesizing|make|makes|making|form|forms|forming|yield|yields|provide|provides|transfer|transfers|pass(es)?\s+on)\s+[^.!?\n]*(two|2|identical|daughter|new|exact|both|genetic\s+info|genetic\s+material)|(purpose|goal|role|function|objective)\s+(of\s+dna\s+replication\s+)?(is\s+to|serves\s+to|aims\s+to)[^.!?\n]*(produce|make|copy|duplicate|create|synthesize|ensure|pass)|(two|2)\s+(identical|daughter)\s+(dna|molecules|strands|double\s+helices|copies)|(dna\s+copies\s+for|replicate\s+for|duplicate\s+for)\s+(cell\s+division|mitosis|daughter\s+cells|next\s+generation)|(tạo\s+ra|nhân\s+đôi|sao\s+chép|tổng\s+hợp)\s+[^.!?\n]*(hai|2|phân\s+tử\s+dna\s+con|giống\s+nhau|thông\s+tin\s+di\s+truyền))/i.test(lower);
        } else if (c.id === 'helicase') {
          passed = /helicase/i.test(lower) && /(open|unwind|separate|break|split|unzip)/i.test(lower) &&
            !/helicase[^.!?\n]*(builds|synthesizes|adds\s+nucleotides)/i.test(lower);
        } else if (c.id === 'template') {
          passed = /(template|pattern)/i.test(lower) && /(original|parental|old|each|strand)/i.test(lower);
        } else if (c.id === 'polymerase5to3') {
          passed = /(dna\s+)?polymerase/i.test(lower) &&
            (lower.indexOf('5to3') !== -1 || /(5\s*prime\s*to\s*3\s*prime|5['′]?\s*[-–—>→to]+\s*3['′]?)/i.test(raw));
        } else if (c.id === 'leadingLagging') {
          passed = /leading/i.test(lower) && /lagging/i.test(lower) &&
            /(continuous|discontinuous|fragment|toward|away|fork)/i.test(lower) &&
            !/okazaki[^.!?\n]*on\s+(the\s+)?leading/i.test(lower);
        } else if (c.id === 'okazakiLigase') {
          passed = (
            (/okazaki/i.test(lower) && /(ligase|join|seal|connect)/i.test(lower)) ||
            (/ligase/i.test(lower) && /(fragment|join|seal|nick)/i.test(lower))
          ) && !/ligase[^.!?\n]*(adds\s+nucleotides)/i.test(lower);
        } else if (c.id === 'semiConservative') {
          passed = /semi-?conservative/i.test(lower) || (
            /(one|1)\s*(parental|original|old)/i.test(lower) && /(one|1)\s*new/i.test(lower)
          );
        }
      }

      if (passed && c.forbiddenPatterns && Array.isArray(c.forbiddenPatterns)) {
        const hasForbidden = c.forbiddenPatterns.some(function(pat) { return pat.test(testString); });
        if (hasForbidden) passed = false;
      }

      checks[c.id] = !!passed;
    });

    const passedCount = Object.values(checks).filter(Boolean).length;
    const isAllPassed = (passedCount === criteriaDefs.length) && (misconceptions.length === 0);

    return {
      checks: checks,
      passedCount: passedCount,
      isAllPassed: isAllPassed,
      misconceptions: misconceptions,
      wordCount: wordCount,
      tooShort: false
    };
  }

  function speakModelExplanation() {
    if (!('speechSynthesis' in window)) {
      explainSession.notice = 'Text-to-speech is unavailable in this browser. You can continue with the written explanation.';
      explainSession.noticeType = 'warning';
      reRenderExplain();
      return;
    }
    if (explainSession.isSpeakingModel) {
      cancelSpeech();
      explainSession.isSpeakingModel = false;
      reRenderExplain();
      return;
    }
    cancelSpeech();
    explainSession.isSpeakingModel = true;
    explainSession.isSpeakingLearner = false;
    explainSession.notice = '';

    const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
    const data = (currentTopic && currentTopic.explain) || window.BIOBRIDGE_DATA.explain;
    const modelText = data.modelExplanation;
    const utterance = new SpeechSynthesisUtterance(getSpeechText(modelText));
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    const voice = getPreferredVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = function() {
      explainSession.isSpeakingModel = false;
      reRenderExplain();
    };
    utterance.onerror = function() {
      explainSession.isSpeakingModel = false;
      reRenderExplain();
    };

    window.speechSynthesis.speak(utterance);
    reRenderExplain();
  }

  function speakLearnerResponse(text) {
    if (!('speechSynthesis' in window)) {
      explainSession.notice = 'Text-to-speech is unavailable in this browser. You can continue with the written explanation.';
      explainSession.noticeType = 'warning';
      reRenderExplain();
      return;
    }
    const cleanText = (text || '').trim();
    if (!cleanText) {
      explainSession.notice = 'Please write your explanation first before using Read Aloud.';
      explainSession.noticeType = 'info';
      reRenderExplain();
      return;
    }
    if (explainSession.isSpeakingLearner) {
      cancelSpeech();
      explainSession.isSpeakingLearner = false;
      reRenderExplain();
      return;
    }
    cancelSpeech();
    explainSession.isSpeakingLearner = true;
    explainSession.isSpeakingModel = false;
    explainSession.notice = '';

    const utterance = new SpeechSynthesisUtterance(getSpeechText(cleanText));
    utterance.lang = 'en-US';
    utterance.rate = 0.88;
    const voice = getPreferredVoice();
    if (voice) utterance.voice = voice;

    utterance.onend = function() {
      explainSession.isSpeakingLearner = false;
      reRenderExplain();
    };
    utterance.onerror = function() {
      explainSession.isSpeakingLearner = false;
      reRenderExplain();
    };

    window.speechSynthesis.speak(utterance);
    reRenderExplain();
  }

  function startExplainRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder) {
      explainSession.notice = 'Microphone recording is unavailable in this browser mode.\nYou can still complete this stage using WRITE mode.';
      explainSession.noticeType = 'warning';
      reRenderExplain();
      return;
    }

    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(function(stream) {
        explainSession.audioChunks = [];
        explainSession.mediaRecorder = new MediaRecorder(stream);
        explainSession.mediaRecorder.ondataavailable = function(e) {
          if (e.data && e.data.size > 0) {
            explainSession.audioChunks.push(e.data);
          }
        };
        explainSession.mediaRecorder.onstop = function() {
          stream.getTracks().forEach(function(track) { track.stop(); });
          explainSession.userAudioBlob = new Blob(explainSession.audioChunks, { type: 'audio/webm' });
          if (explainSession.userAudioUrl) URL.revokeObjectURL(explainSession.userAudioUrl);
          explainSession.userAudioUrl = URL.createObjectURL(explainSession.userAudioBlob);
          explainSession.isRecording = false;
          explainSession.notice = 'Recording saved! Click PLAY MY VOICE to listen.';
          explainSession.noticeType = 'success';
          reRenderExplain();
        };
        explainSession.mediaRecorder.start();
        explainSession.isRecording = true;
        explainSession.notice = '🔴 Recording in progress... Click STOP RECORDING when finished.';
        explainSession.noticeType = 'info';
        reRenderExplain();
      })
      .catch(function(err) {
        console.warn('[BioBridge Microphone] Access error:', err);
        explainSession.isRecording = false;
        explainSession.notice = 'Microphone recording is unavailable in this browser mode.\nYou can still complete this stage using WRITE mode.';
        explainSession.noticeType = 'warning';
        reRenderExplain();
      });
  }

  function stopExplainRecording() {
    if (explainSession.mediaRecorder && explainSession.mediaRecorder.state !== 'inactive') {
      explainSession.mediaRecorder.stop();
    }
  }

  function playExplainRecording() {
    if (explainSession.userAudioUrl) {
      try {
        const audio = new Audio(explainSession.userAudioUrl);
        audio.play().catch(function(e) {
          console.warn('[BioBridge] Play audio error:', e);
        });
      } catch (e) {
        console.warn('[BioBridge] Audio creation error:', e);
      }
    }
  }

  function reRenderExplain() {
    const container = document.getElementById('main-content');
    if (container && window.BioBridgeViews) {
      container.innerHTML = window.BioBridgeViews.renderExplain();
      window.BioBridgeViews.attachEvents('explain');
    }
  }

  function attachExplainEvents() {
    // 1. Tab switching (WRITE / SPEAK)
    const modeTabs = document.querySelectorAll('.explain-mode-tab');
    modeTabs.forEach(tab => {
      tab.addEventListener('click', function() {
        const mode = tab.getAttribute('data-explain-mode');
        if (window.BioBridgeState) {
          window.BioBridgeState.setExplainMode(mode);
        }
        reRenderExplain();
      });
    });

    // 2. Textarea auto-save with debounce & focus protection
    const textarea = document.getElementById('explain-textarea');
    if (textarea) {
      let explainAutosaveTimer = null;
      textarea.addEventListener('input', function(e) {
        const text = e.target.value;
        const tag = document.getElementById('explain-autosave-tag');
        if (tag) {
          tag.textContent = 'Saving...';
        }
        if (explainAutosaveTimer) {
          clearTimeout(explainAutosaveTimer);
        }
        explainAutosaveTimer = setTimeout(function() {
          if (window.BioBridgeState && typeof window.BioBridgeState.saveExplainResponse === 'function') {
            window.BioBridgeState.saveExplainResponse(text);
          }
          if (tag) {
            tag.textContent = '✓ Saved';
          }
        }, 300);
      });
    }

    // 3. Key terms chips clicking -> insert into textarea
    const termChips = document.querySelectorAll('.key-term-chip');
    termChips.forEach(chip => {
      chip.addEventListener('click', function() {
        const term = chip.getAttribute('data-term');
        const ta = document.getElementById('explain-textarea');
        if (ta && term) {
          const start = ta.selectionStart !== undefined ? ta.selectionStart : ta.value.length;
          const end = ta.selectionEnd !== undefined ? ta.selectionEnd : ta.value.length;
          const before = ta.value.substring(0, start);
          const after = ta.value.substring(end);
          const spaceBefore = (before.length > 0 && !before.endsWith(' ') && !before.endsWith('\n')) ? ' ' : '';
          const spaceAfter = (after.length > 0 && !after.startsWith(' ') && !after.startsWith('\n')) ? ' ' : ' ';
          ta.value = before + spaceBefore + term + spaceAfter + after;
          ta.focus();
          ta.selectionStart = ta.selectionEnd = start + spaceBefore.length + term.length + spaceAfter.length;
          if (window.BioBridgeState) {
            window.BioBridgeState.saveExplainResponse(ta.value);
          }
          const tag = document.getElementById('explain-autosave-tag');
          if (tag) tag.textContent = '✓ Saved';
        }
      });
    });

    // 4. CHECK MY EXPLANATION button
    const btnCheck = document.getElementById('btn-check-explanation');
    if (btnCheck) {
      btnCheck.addEventListener('click', function() {
        const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
        const ta = document.getElementById('explain-textarea');
        const text = (ta ? ta.value : (state.explain && state.explain.writtenResponse)) || '';
        const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
        const config = (currentTopic && currentTopic.explain) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.explain) || {};
        const evalResult = evaluateExplanation(text, config);
        if (window.BioBridgeState) {
          window.BioBridgeState.saveExplainResponse(text);
          window.BioBridgeState.recordExplainEvaluation(evalResult.checks, evalResult.isAllPassed, evalResult.tooShort, evalResult.wordCount);
        }
        explainSession.isEditing = false;
        reRenderExplain();
      });
    }

    // 4b. CONTINUE TO CHECK & REFLECT button
    const btnContinueCheckReflect = document.getElementById('btn-continue-check-reflect');
    if (btnContinueCheckReflect) {
      btnContinueCheckReflect.addEventListener('click', function(e) {
        const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
        const ta = document.getElementById('explain-textarea');
        const text = (ta ? ta.value : (state.explain && state.explain.writtenResponse)) || '';
        const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
        if (window.BioBridgeState) {
          if (text) {
            window.BioBridgeState.saveExplainResponse(text);
          }
          window.BioBridgeState.completeExplainStage();
        }
        const activeTid = (currentTopic && (currentTopic.id || (currentTopic.metadata && currentTopic.metadata.id))) || 'dna-replication';
        if (window.BioBridgeTopicStateAdapter && activeTid && activeTid !== 'dna-replication') {
          window.BioBridgeTopicStateAdapter.markStageComplete(activeTid, 'explain', 94);
        }
      });
    }

    // 5. EDIT RESPONSE button
    const btnEdit = document.getElementById('btn-edit-response');
    if (btnEdit) {
      btnEdit.addEventListener('click', function() {
        explainSession.isEditing = true;
        reRenderExplain();
        const ta = document.getElementById('explain-textarea');
        if (ta) ta.focus();
      });
    }

    // 6. READ ALOUD button
    const btnReadAloud = document.getElementById('btn-read-aloud');
    if (btnReadAloud) {
      btnReadAloud.addEventListener('click', function() {
        const state = window.BioBridgeState ? window.BioBridgeState.getState() : {};
        const ta = document.getElementById('explain-textarea');
        const text = (ta ? ta.value : (state.explain && state.explain.writtenResponse)) || '';
        speakLearnerResponse(text);
      });
    }

    // 7. LISTEN TO MODEL button
    const btnListenModel = document.getElementById('btn-listen-model');
    if (btnListenModel) {
      btnListenModel.addEventListener('click', function() {
        speakModelExplanation();
      });
    }

    // 8. RECORD button
    const btnRecord = document.getElementById('btn-record-voice');
    if (btnRecord) {
      btnRecord.addEventListener('click', function() {
        if (explainSession.isRecording) {
          stopExplainRecording();
        } else {
          startExplainRecording();
        }
      });
    }

    // 9. PLAY MY VOICE button
    const btnPlayVoice = document.getElementById('btn-play-voice');
    if (btnPlayVoice) {
      btnPlayVoice.addEventListener('click', function() {
        playExplainRecording();
      });
    }
  }

  // ==========================================================================
  // STAGE 8: CHECK & REFLECT SESSION & EVENT CONTROLLER
  // ==========================================================================
  const checkReflectSession = {
    selectedAnswers: {},
    clearestIdea: '',
    reviewTarget: '',
    confidence: '',
    showFinalCheckError: false,
    showReflectionError: false
  };

  function updateReflectionSubmitButtonState() {
    const btn = document.getElementById('btn-submit-reflection');
    if (!btn) return;
    const currentState = window.BioBridgeState ? window.BioBridgeState.getState() : {};
    const fc = (currentState.checkReflect && currentState.checkReflect.finalCheck) || {};
    const isFcSubmitted = !!fc.submitted && !(currentState.checkReflect && currentState.checkReflect.retrying);

    const hasClearest = !!(checkReflectSession.clearestIdea && checkReflectSession.clearestIdea.trim());
    const hasReview = !!(checkReflectSession.reviewTarget && checkReflectSession.reviewTarget.trim());
    const hasConfidence = !!(checkReflectSession.confidence && checkReflectSession.confidence.trim());

    const canSubmit = isFcSubmitted && hasClearest && hasReview && hasConfidence;

    if (canSubmit) {
      btn.disabled = false;
      btn.removeAttribute('disabled');
      btn.setAttribute('aria-disabled', 'false');
      btn.classList.remove('btn-disabled');
    } else {
      btn.disabled = true;
      btn.setAttribute('aria-disabled', 'true');
      btn.classList.add('btn-disabled');
    }
  }

  function reRenderCheckReflect(topicIdParam) {
    const activeTid = topicIdParam || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId)
      ? window.BioBridgeTopicRegistry.getCurrentTopicId()
      : 'dna-replication');
    const container = document.getElementById('main-content') || document.getElementById('view-container');
    if (container && window.BioBridgeViews && window.BioBridgeViews.renderCheckReflect) {
      container.innerHTML = window.BioBridgeViews.renderCheckReflect(activeTid);
      window.BioBridgeViews.attachEvents('check-reflect', activeTid);
    }
  }

  function attachCheckReflectEvents(topicIdParam) {
    const activeTid = topicIdParam || ((window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopicId)
      ? window.BioBridgeTopicRegistry.getCurrentTopicId()
      : 'dna-replication');
    const state = (window.BioBridgeTopicStateAdapter && activeTid !== 'dna-replication')
      ? window.BioBridgeTopicStateAdapter.loadTopicState(activeTid)
      : (window.BioBridgeState ? window.BioBridgeState.getState() : {});
    const checkReflect = state.checkReflect || {};
    const finalCheck = checkReflect.finalCheck || {};
    const reflection = checkReflect.reflection || {};

    // Synchronize session with state if draft or submitted exists
    if (!checkReflectSession.selectedAnswers || Object.keys(checkReflectSession.selectedAnswers).length === 0) {
      if (checkReflect.draftAnswers && Object.keys(checkReflect.draftAnswers).length > 0) {
        checkReflectSession.selectedAnswers = Object.assign({}, checkReflect.draftAnswers);
      } else if (finalCheck.answers && Object.keys(finalCheck.answers).length > 0) {
        checkReflectSession.selectedAnswers = Object.assign({}, finalCheck.answers);
      }
    }
    if (!checkReflectSession.clearestIdea) {
      checkReflectSession.clearestIdea = checkReflect.draftReflection?.clearestIdea || reflection.clearestIdea || '';
    }
    if (!checkReflectSession.reviewTarget) {
      checkReflectSession.reviewTarget = checkReflect.draftReflection?.reviewTarget || reflection.reviewTarget || '';
    }
    if (!checkReflectSession.confidence) {
      checkReflectSession.confidence = checkReflect.draftReflection?.confidence || reflection.confidence || '';
    }

    // Set initial button disabled/enabled state
    updateReflectionSubmitButtonState();

    // 1. Final Check option button click
    const checkOptBtns = document.querySelectorAll('.check-opt-btn');
    checkOptBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const qKey = e.currentTarget.getAttribute('data-q');
        const optVal = e.currentTarget.getAttribute('data-opt');
        if (!qKey || !optVal) return;

        checkReflectSession.selectedAnswers[qKey] = optVal;

        // Save in state draft to survive mode switches and page refreshes
        if (window.BioBridgeState && window.BioBridgeState.saveFinalCheckDraft) {
          window.BioBridgeState.saveFinalCheckDraft(checkReflectSession.selectedAnswers);
        } else if (window.BioBridgeState && state.checkReflect) {
          if (!state.checkReflect.draftAnswers) state.checkReflect.draftAnswers = {};
          state.checkReflect.draftAnswers[qKey] = optVal;
        }

        // Update visual selection
        const siblings = document.querySelectorAll(`.check-opt-btn[data-q="${qKey}"]`);
        siblings.forEach(s => s.classList.remove('selected'));
        e.currentTarget.classList.add('selected');

        // Hide validation banner if all 5 answered
        const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
        const questions = (window.BioBridgeViews && window.BioBridgeViews.getTopicFinalCheckQuestions)
          ? window.BioBridgeViews.getTopicFinalCheckQuestions(currentTopic)
          : ((currentTopic && currentTopic.finalCheck && currentTopic.finalCheck.questions) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.finalCheck && window.BIOBRIDGE_DATA.finalCheck.questions) || []);
        const allAnswered = questions.every((q, idx) => {
          const key = q.id || `q${idx + 1}`;
          return !!checkReflectSession.selectedAnswers[key];
        });
        if (allAnswered) {
          const valBanner = document.getElementById('final-check-validation');
          if (valBanner) valBanner.style.display = 'none';
          checkReflectSession.showFinalCheckError = false;
        }
      });
    });

    // 2. Submit Final Check button
    const btnSubmitCheck = document.getElementById('btn-submit-final-check');
    if (btnSubmitCheck) {
      btnSubmitCheck.addEventListener('click', function() {
        const currentTopic = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry && window.BioBridgeTopicRegistry.getCurrentTopic) ? window.BioBridgeTopicRegistry.getCurrentTopic() : null;
        const questions = (window.BioBridgeViews && window.BioBridgeViews.getTopicFinalCheckQuestions)
          ? window.BioBridgeViews.getTopicFinalCheckQuestions(currentTopic)
          : ((currentTopic && currentTopic.finalCheck && currentTopic.finalCheck.questions) || (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.finalCheck && window.BIOBRIDGE_DATA.finalCheck.questions) || []);
        const allAnswered = questions.every((q, idx) => {
          const qKey = q.id || `q${idx + 1}`;
          return !!checkReflectSession.selectedAnswers[qKey];
        });

        if (!allAnswered) {
          checkReflectSession.showFinalCheckError = true;
          const valBanner = document.getElementById('final-check-validation');
          if (valBanner) {
            valBanner.style.display = 'block';
            valBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          return;
        }

        checkReflectSession.showFinalCheckError = false;
        if (state.checkReflect) {
          state.checkReflect.retrying = false;
        }

        if (window.BioBridgeState) {
          window.BioBridgeState.submitFinalCheck(checkReflectSession.selectedAnswers);
        }
        reRenderCheckReflect(activeTid);
      });
    }

    // 3. Reflection option buttons (clearest & review)
    const reflectOptBtns = document.querySelectorAll('.reflect-opt-btn');
    reflectOptBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const promptType = e.currentTarget.getAttribute('data-prompt');
        const val = e.currentTarget.getAttribute('data-val');
        if (!promptType || !val) return;

        if (promptType === 'clearest') {
          checkReflectSession.clearestIdea = val;
        } else if (promptType === 'review') {
          checkReflectSession.reviewTarget = val;
        }

        if (window.BioBridgeState && window.BioBridgeState.saveReflectionDraft) {
          window.BioBridgeState.saveReflectionDraft(
            checkReflectSession.clearestIdea,
            checkReflectSession.reviewTarget,
            checkReflectSession.confidence
          );
        } else if (state.checkReflect) {
          if (!state.checkReflect.draftReflection) state.checkReflect.draftReflection = {};
          if (promptType === 'clearest') state.checkReflect.draftReflection.clearestIdea = val;
          if (promptType === 'review') state.checkReflect.draftReflection.reviewTarget = val;
        }

        const siblings = document.querySelectorAll(`.reflect-opt-btn[data-prompt="${promptType}"]`);
        siblings.forEach(s => s.classList.remove('selected'));
        e.currentTarget.classList.add('selected');

        if (checkReflectSession.clearestIdea && checkReflectSession.reviewTarget && checkReflectSession.confidence) {
          const valBanner = document.getElementById('reflection-validation');
          if (valBanner) valBanner.style.display = 'none';
          checkReflectSession.showReflectionError = false;
        }

        updateReflectionSubmitButtonState();
      });
    });

    // 4. Reflection confidence buttons
    const reflectConfBtns = document.querySelectorAll('.reflect-conf-btn');
    reflectConfBtns.forEach(btn => {
      btn.addEventListener('click', function(e) {
        const val = e.currentTarget.getAttribute('data-val');
        if (!val) return;

        checkReflectSession.confidence = val;
        if (window.BioBridgeState && window.BioBridgeState.saveReflectionDraft) {
          window.BioBridgeState.saveReflectionDraft(
            checkReflectSession.clearestIdea,
            checkReflectSession.reviewTarget,
            checkReflectSession.confidence
          );
        } else if (state.checkReflect) {
          if (!state.checkReflect.draftReflection) state.checkReflect.draftReflection = {};
          state.checkReflect.draftReflection.confidence = val;
        }

        const siblings = document.querySelectorAll('.reflect-conf-btn');
        siblings.forEach(s => {
          s.classList.remove('selected');
          s.style.background = '#FFFFFF';
          s.style.color = '#334155';
          s.style.borderColor = '#CBD5E1';
        });
        e.currentTarget.classList.add('selected');
        e.currentTarget.style.background = '#1E5E3A';
        e.currentTarget.style.color = '#FFFFFF';
        e.currentTarget.style.borderColor = '#1E5E3A';

        if (checkReflectSession.clearestIdea && checkReflectSession.reviewTarget && checkReflectSession.confidence) {
          const valBanner = document.getElementById('reflection-validation');
          if (valBanner) valBanner.style.display = 'none';
          checkReflectSession.showReflectionError = false;
        }

        updateReflectionSubmitButtonState();
      });
    });

    // 5. Submit Reflection button
    const btnSubmitReflect = document.getElementById('btn-submit-reflection');
    if (btnSubmitReflect) {
      btnSubmitReflect.addEventListener('click', function(e) {
        const currentState = window.BioBridgeState ? window.BioBridgeState.getState() : {};
        const fc = (currentState.checkReflect && currentState.checkReflect.finalCheck) || {};
        const isFcSubmitted = !!fc.submitted && !(currentState.checkReflect && currentState.checkReflect.retrying);

        // Doc 20A Section 4 & 10: Must not submit if Final Check is not submitted
        if (!isFcSubmitted) {
          e.preventDefault();
          return;
        }

        // Doc 20A Section 8: All 3 reflection prompts must be answered
        if (!checkReflectSession.clearestIdea || !checkReflectSession.reviewTarget || !checkReflectSession.confidence) {
          e.preventDefault();
          checkReflectSession.showReflectionError = true;
          const valBanner = document.getElementById('reflection-validation');
          if (valBanner) {
            valBanner.style.display = 'block';
            valBanner.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          }
          return;
        }

        checkReflectSession.showReflectionError = false;
        if (window.BioBridgeState) {
          window.BioBridgeState.submitReflection(
            checkReflectSession.clearestIdea,
            checkReflectSession.reviewTarget,
            checkReflectSession.confidence
          );
        }
        reRenderCheckReflect(activeTid);
      });
    }

    // 5b. Question review accordion toggle
    const accordionHdrs = document.querySelectorAll('[data-accordion-q]');
    accordionHdrs.forEach(hdr => {
      hdr.addEventListener('click', function() {
        const qId = hdr.getAttribute('data-accordion-q');
        if (!checkReflectSession.accordionOpen) checkReflectSession.accordionOpen = {};
        checkReflectSession.accordionOpen[qId] = !checkReflectSession.accordionOpen[qId];
        reRenderCheckReflect(activeTid);
      });
    });

    // 6. Retry Final Check button (from Mission Complete or Part A submitted)
    const btnRetryCheck = document.getElementById('btn-retry-final-check');
    if (btnRetryCheck) {
      btnRetryCheck.addEventListener('click', function() {
        if (window.BioBridgeState) {
          window.BioBridgeState.retryFinalCheck();
        }
        checkReflectSession.selectedAnswers = {};
        reRenderCheckReflect(activeTid);
      });
    }

    // 7. Cancel Retry button
    const btnCancelRetry = document.getElementById('btn-cancel-retry-check');
    if (btnCancelRetry) {
      btnCancelRetry.addEventListener('click', function() {
        if (window.BioBridgeState && window.BioBridgeState.cancelRetryFinalCheck) {
          window.BioBridgeState.cancelRetryFinalCheck();
        } else if (state.checkReflect) {
          state.checkReflect.retrying = false;
          if (state.checkReflect.finalCheck) {
            state.checkReflect.finalCheck.submitted = true;
          }
        }
        reRenderCheckReflect();
      });
    }
  }

  // ==========================================================================
  // MY PROGRESS EVENTS (docs/21_BUILD_MY_PROGRESS.md)
  // ==========================================================================
  function attachMyProgressEvents() {
    const btnExplore = document.getElementById('btn-bottom-primary-explore');
    if (btnExplore) {
      btnExplore.addEventListener('click', function() {
        if (typeof window !== 'undefined' && window.location) {
          window.location.hash = '#/learn';
        }
      });
    }

    const continueCard = document.getElementById('continue-learning-card');
    if (continueCard) {
      continueCard.addEventListener('click', function() {
        const dest = continueCard.getAttribute('data-route') || '#/learn/12';
        if (typeof window !== 'undefined' && window.location) {
          window.location.hash = dest;
        }
      });
    }
  }

  // Main App Initializer
  window.addEventListener('DOMContentLoaded', function() {
    if (window.BioBridgePlatform && typeof window.BioBridgePlatform.registerRoutes === 'function') {
      window.BioBridgePlatform.registerRoutes();
    }

    renderHeader();

    if (window.BioBridgeState) {
      window.BioBridgeState.subscribe(function(newState) {
        renderHeader();
        // Guard 1: Never destroy active DOM when user is actively typing in an input or textarea
        if (typeof document !== 'undefined' && document.activeElement) {
          const activeTag = (document.activeElement.tagName || '').toUpperCase();
          if (activeTag === 'INPUT' || activeTag === 'TEXTAREA' || document.activeElement.isContentEditable) {
            return;
          }
        }
        // Guard 2: Never re-render interactive stages from background state listeners (they manage their own UI)
        const currentHash = (window.BioBridgeRouter && typeof window.BioBridgeRouter.getCurrentHash === 'function')
          ? window.BioBridgeRouter.getCurrentHash()
          : (window.location.hash || '#/dna-replication');
        const currentPath = currentHash.split('?')[0];
        if (currentPath.indexOf('/explain') !== -1 ||
            currentPath.indexOf('/practice') !== -1 ||
            currentPath.indexOf('/visual-lab') !== -1 ||
            currentPath.indexOf('/unzip-copy') !== -1 ||
            currentPath.indexOf('/two-strands') !== -1 ||
            currentPath.indexOf('/profile') !== -1 ||
            currentPath.indexOf('/biolexicon') !== -1) {
          return;
        }

        const container = document.getElementById('main-content');
        if (container) {
          const registeredRoute = window.BioBridgeRouter && window.BioBridgeRouter.getRoute ? window.BioBridgeRouter.getRoute(currentPath) : null;
          if (registeredRoute && typeof registeredRoute.render === 'function') {
            container.innerHTML = registeredRoute.render();
            if (typeof registeredRoute.attachEvents === 'function') {
              registeredRoute.attachEvents();
            } else if (window.BioBridgeViews && window.BioBridgeViews.attachEvents) {
              window.BioBridgeViews.attachEvents(registeredRoute.id);
            }
          } else if (window.BioBridgeViews) {
            if (currentPath === '#/dna-replication') {
            container.innerHTML = window.BioBridgeViews.renderLanding();
            window.BioBridgeViews.attachEvents('landing');
          } else if (currentPath === '#/dna-replication/dashboard') {
            container.innerHTML = window.BioBridgeViews.renderDashboard();
            window.BioBridgeViews.attachEvents('dashboard');
          } else if (currentPath === '#/dna-replication/journey') {
            container.innerHTML = window.BioBridgeViews.renderJourney();
            window.BioBridgeViews.attachEvents('journey');
          } else if (currentPath === '#/dna-replication/discover') {
            container.innerHTML = window.BioBridgeViews.renderDiscover();
            window.BioBridgeViews.attachEvents('discover');
          } else if (currentPath === '#/dna-replication/biolexicon') {
            container.innerHTML = window.BioBridgeViews.renderBiolexicon();
            window.BioBridgeViews.attachEvents('biolexicon');
          } else if (currentPath === '#/my-progress/dna-replication' || currentPath === '#/my-progress/gene-expression' || (currentPath.indexOf('#/my-progress/') === 0 && currentPath !== '#/my-progress')) {
            container.innerHTML = window.BioBridgeViews.renderMyProgress();
            window.BioBridgeViews.attachEvents('my-progress');
          }
        }
      }
    });
  }

    if (window.BioBridgeTopicShell && typeof window.BioBridgeTopicShell.autoRegisterAll === 'function') {
      window.BioBridgeTopicShell.autoRegisterAll();
    }

    if (window.BioBridgeRouter) {
      window.BioBridgeRouter.init();
    }

    if (window.ScaffoldLens && typeof window.ScaffoldLens.init === 'function') {
      window.ScaffoldLens.init();
    }
  });
})();
