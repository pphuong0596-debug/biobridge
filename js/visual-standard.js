// ==========================================================================
// BIOBRIDGE — GLOBAL SCIENTIFIC VISUAL STANDARD FRAMEWORK
// Step 27E15 – Foundation for Platform-Wide 2.5D / Semi-3D Educational Visuals
// Source of truth: docs/27E15_GLOBAL_SCIENTIFIC_VISUAL_STANDARD.md
// ==========================================================================

(function() {
  'use strict';

  const BioBridgeVisualStandard = {
    VERSION: '1.0.0',

    // ------------------------------------------------------------------------
    // 1. SCIENTIFIC COLOR PALETTE & MAPPINGS (§12 & §13)
    // ------------------------------------------------------------------------
    PALETTE: {
      dna: {
        dark: '#14532D',
        primary: '#16A34A',
        light: '#86EFAC',
        soft: '#DCFCE7',
        border: '#22C55E'
      },
      rna: {
        dark: '#1E3A8A',
        primary: '#2563EB',
        light: '#93C5FD',
        soft: '#EFF6FF',
        border: '#3B82F6'
      },
      polypeptide: {
        dark: '#581C87',
        primary: '#7C3AED',
        light: '#C084FC',
        soft: '#FAF5FF',
        border: '#A855F7'
      },
      enzyme: {
        helicase: '#D97706',
        primase: '#EA580C',
        dnaPol: '#2563EB',
        dnaPolymerase: '#2563EB',
        rnaPol: '#0F766E',
        rnaPolymerase: '#0F766E',
        ligase: '#9333EA',
        ribosome: '#4F46E5'
      },
      enzymes: {
        helicase: '#D97706',
        primase: '#EA580C',
        dnaPol: '#2563EB',
        dnaPolymerase: '#2563EB',
        rnaPol: '#0F766E',
        rnaPolymerase: '#0F766E',
        ligase: '#9333EA',
        ribosome: '#4F46E5'
      },
      bases: {
        A: '#16A34A', // Adenine (Green)
        T: '#D97706', // Thymine (Amber)
        U: '#0284C7', // Uracil (Light blue)
        G: '#2563EB', // Guanine (Royal blue)
        C: '#7C3AED'  // Cytosine (Purple)
      },
      process: {
        active: '#F59E0B',
        highlight: '#FBBF24',
        warning: '#EF4444',
        success: '#10B981'
      }
    },

    // ------------------------------------------------------------------------
    // 2. SHARED 3D GRADIENTS & FILTER DEFINITIONS (§7)
    // ------------------------------------------------------------------------
    getSharedSvgDefs: function(prefix) {
      const p = prefix || 'gvs';
      return `
        <defs>
          <!-- Soft Drop Shadow Filter for 2.5D Depth -->
          <filter id="${p}-drop-shadow" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.10"/>
          </filter>
          <filter id="${p}-shadow-soft" x="-15%" y="-15%" width="130%" height="135%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.10"/>
          </filter>
          <filter id="${p}-shadow-elevated" x="-20%" y="-20%" width="140%" height="145%">
            <feDropShadow dx="0" dy="5" stdDeviation="4.5" flood-color="#0F172A" flood-opacity="0.14"/>
          </filter>
          <filter id="${p}-glow-active" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="3" result="blur"/>
            <feColorMatrix type="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 2 0"/>
            <feMerge>
              <feMergeNode/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>

          <!-- 3D DNA Helix Backbone Gradients -->
          <linearGradient id="${p}-dna-strand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#22C55E"/>
            <stop offset="50%" stop-color="#16A34A"/>
            <stop offset="100%" stop-color="#14532D"/>
          </linearGradient>
          <linearGradient id="${p}-dna-strand-light" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#4ADE80"/>
            <stop offset="60%" stop-color="#22C55E"/>
            <stop offset="100%" stop-color="#15803D"/>
          </linearGradient>

          <!-- 3D RNA Backbone Gradient -->
          <linearGradient id="${p}-rna-strand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="50%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </linearGradient>

          <!-- 3D Enzyme Molecular Surfaces -->
          <linearGradient id="${p}-helicase-surface" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#FDE68A"/>
            <stop offset="40%" stop-color="#F59E0B"/>
            <stop offset="85%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
          <linearGradient id="${p}-dna-pol-surface" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#93C5FD"/>
            <stop offset="45%" stop-color="#3B82F6"/>
            <stop offset="85%" stop-color="#1D4ED8"/>
            <stop offset="100%" stop-color="#1E40AF"/>
          </linearGradient>
          <linearGradient id="${p}-ligase-surface" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#E9D5FF"/>
            <stop offset="45%" stop-color="#A855F7"/>
            <stop offset="85%" stop-color="#7E22CE"/>
            <stop offset="100%" stop-color="#581C87"/>
          </linearGradient>

          <!-- 3D Radial Sphere Gradients for Nucleotides & Amino Acids -->
          <radialGradient id="${p}-sphere-A" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#86EFAC"/>
            <stop offset="65%" stop-color="#16A34A"/>
            <stop offset="100%" stop-color="#14532D"/>
          </radialGradient>
          <radialGradient id="${p}-sphere-T" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FDE68A"/>
            <stop offset="65%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#92400E"/>
          </radialGradient>
          <radialGradient id="${p}-sphere-U" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#BAE6FD"/>
            <stop offset="65%" stop-color="#0284C7"/>
            <stop offset="100%" stop-color="#075985"/>
          </radialGradient>
          <radialGradient id="${p}-sphere-G" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#BFDBFE"/>
            <stop offset="65%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1E3A8A"/>
          </radialGradient>
          <radialGradient id="${p}-sphere-C" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#DDD6FE"/>
            <stop offset="65%" stop-color="#7C3AED"/>
            <stop offset="100%" stop-color="#4C1D95"/>
          </radialGradient>

          <!-- Standard Directional Arrowhead -->
          <marker id="${p}-arrow-green" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 1 1 L 7 4 L 1 7 Z" fill="#16A34A"/>
          </marker>
          <marker id="${p}-arrow-blue" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 1 1 L 7 4 L 1 7 Z" fill="#2563EB"/>
          </marker>
          <marker id="${p}-arrow-amber" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
            <path d="M 1 1 L 7 4 L 1 7 Z" fill="#D97706"/>
          </marker>
        </defs>
      `;
    },

    // ------------------------------------------------------------------------
    // 3. SCIENTIFIC VISUAL CONTAINER COMPONENT (§5 & §31)
    // ------------------------------------------------------------------------
    createFrame: function(config) {
      const c = config || {};
      const id = c.id ? `id="${c.id}"` : '';
      const label = c.label || 'Scientific Simulation';
      const status = c.status || '';
      const svgContent = c.svg || '';
      const legend = c.legend ? `<div class="scientific-visual__legend">${c.legend}</div>` : '';
      const controls = c.controls ? `<div class="scientific-visual__controls">${c.controls}</div>` : '';

      return `
        <div class="scientific-visual" ${id}>
          <div class="scientific-visual__header">
            <span class="scientific-visual__label">${label}</span>
            ${status ? `<span class="scientific-visual__status">${status}</span>` : ''}
          </div>
          <div class="scientific-visual__canvas">
            ${svgContent}
          </div>
          ${legend}
          ${controls}
        </div>
      `;
    },

    // ------------------------------------------------------------------------
    // 4. SIMULATION INTERACTIVE PLAYER CONTROLS (§9 & §31)
    // ------------------------------------------------------------------------
    renderSimulationControls: function(currentStep, totalSteps, isPlaying) {
      const step = Number(currentStep) || 1;
      const total = Number(totalSteps) || 4;
      const playing = !!isPlaying;

      return `
        <div class="sim-controls-cluster" role="group" aria-label="Simulation Player Controls">
          <button class="sim-btn sim-btn-prev" type="button" data-sim-action="prev" ${step <= 1 ? 'disabled' : ''} title="Previous step" aria-label="Previous step">
            <span aria-hidden="true">◀</span> Prev
          </button>
          <button class="sim-btn sim-btn-play ${playing ? 'is-playing' : ''}" type="button" data-sim-action="toggle" title="${playing ? 'Pause simulation' : 'Play simulation'}" aria-label="${playing ? 'Pause simulation' : 'Play simulation'}">
            <span aria-hidden="true">${playing ? '❚❚' : '▶'}</span> ${playing ? 'Pause' : 'Play'}
          </button>
          <button class="sim-btn sim-btn-next" type="button" data-sim-action="next" ${step >= total ? 'disabled' : ''} title="Next step" aria-label="Next step">
            Next <span aria-hidden="true">▶</span>
          </button>
          <button class="sim-btn sim-btn-reset" type="button" data-sim-action="reset" title="Restart simulation" aria-label="Restart simulation">
            <span aria-hidden="true">⟲</span>
          </button>
        </div>
        <div class="sim-step-indicator">
          Step <strong class="sim-current-step">${step}</strong> / <strong>${total}</strong>
        </div>
      `;
    },

    // ------------------------------------------------------------------------
    // 5. VOLUMETRIC DIRECTION PILL BADGE (§7 & §11)
    // ------------------------------------------------------------------------
    renderDirectionBadge: function(text, subtext, colorStyle) {
      const style = colorStyle || 'green';
      const bg = style === 'amber' ? '#FEF3C7' : (style === 'blue' ? '#EFF6FF' : '#DCFCE7');
      const border = style === 'amber' ? '#D97706' : (style === 'blue' ? '#2563EB' : '#16A34A');
      const color = style === 'amber' ? '#92400E' : (style === 'blue' ? '#1E40AF' : '#15803D');

      return `
        <span class="gvs-direction-badge" style="display:inline-flex;align-items:center;gap:6px;padding:4px 12px;border-radius:20px;background:${bg};border:1.2px solid ${border};color:${color};font-size:11px;font-weight:800;letter-spacing:0.4px;">
          <span>${text}</span>
          ${subtext ? `<span style="font-weight:600;opacity:0.85;font-size:10px;">(${subtext})</span>` : ''}
        </span>
      `;
    },

    // ------------------------------------------------------------------------
    // 6. SHARED STANDARD ICONS (Step 27E56 §5 — Eliminates Empty Visual Placeholders)
    // ------------------------------------------------------------------------
    ICONS: {
      book: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/></svg>`,
      clock: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
      goalBio: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M4.93 19.07l14.14-14.14"/></svg>`,
      chart: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>`,
      target: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>`,
      lightbulb: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6M10 22h4M15 14a6 6 0 1 0-6 0c.7 1.1 1.5 2.5 1.5 4h3c0-1.5.8-2.9 1.5-4z"/></svg>`,
      clipboard: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1" ry="1"/></svg>`,
      dumbbell: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6.5 6.5 11 11M4 9l5-5M15 20l5-5M2 13l3-3M19 14l3-3"/></svg>`,
      flask: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 2v7.31L4.66 18.5A2 2 0 0 0 6.36 21h11.28a2 2 0 0 0 1.7-2.5L14 9.31V2"/><line x1="8.5" y1="2" x2="15.5" y2="2"/><path d="M7 16h10"/></svg>`,
      logo: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6c4 4 12 8 16 12M20 6c-4 4-12 8-16 12M6 8h12M7 12h10M6 16h12"/></svg>`,
      check: `<svg viewBox="0 0 20 20" width="18" height="18" fill="currentColor" aria-hidden="true"><path fill-rule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clip-rule="evenodd"/></svg>`,
      spark: `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3Z"/></svg>`
    }
  };

  // --------------------------------------------------------------------------
  // 7. GLOBAL BILINGUAL RESOLVER & RAW ID MAPPING (Step 27E56 §2, §12, §13, §24)
  // --------------------------------------------------------------------------
  const BioBridgeBilingualResolver = {
    DISPLAY_MAP: {
      prokVsEuk: {
        en: 'Prokaryotic vs Eukaryotic Genes',
        vi: 'Gene sinh vật nhân sơ và nhân thực'
      },
      prokaryoticEukaryotic: {
        en: 'Prokaryotic vs Eukaryotic Genes',
        vi: 'Gene sinh vật nhân sơ và nhân thực'
      },
      geneStructure: {
        en: 'Gene Structure (3 Functional Regions)',
        vi: 'Cấu trúc 3 vùng chức năng của gene'
      },
      regulatoryRegion: {
        en: 'Regulatory Region & Promoter',
        vi: 'Vùng điều hòa & Promoter'
      },
      transcribedRegion: {
        en: 'Transcribed Region & Exons/Introns',
        vi: 'Vùng phiên mã & Exon/Intron'
      },
      genomeScale: {
        en: 'From Gene to Genome Context',
        vi: 'Từ vị trí gene đến toàn cảnh hệ gene'
      },
      dnaVsRna: {
        en: 'DNA vs RNA & Three Types of RNA',
        vi: 'Phân biệt DNA, RNA và 3 loại RNA'
      },
      transcriptionMechanisms: {
        en: 'Transcription & Reverse Transcription',
        vi: 'Phiên mã và phiên mã ngược'
      },
      transcription: {
        en: 'Transcription & Reverse Transcription',
        vi: 'Phiên mã và phiên mã ngược'
      },
      codonsReadingFrame: {
        en: 'Codons & Reading Frame',
        vi: 'Codon và khung đọc'
      },
      codeProperties: {
        en: 'Properties of the Genetic Code',
        vi: 'Đặc điểm của mã di truyền'
      },
      readingDirection: {
        en: 'Reading Direction (5′→3′)',
        vi: 'Chiều đọc mã (5′→3′)'
      },
      startStopCodons: {
        en: 'Start & Stop Codons',
        vi: 'Codon mở đầu và kết thúc'
      },
      degeneracy: {
        en: 'Degeneracy of the Code',
        vi: 'Tính thoái hóa của mã di truyền'
      },
      specificity: {
        en: 'Specificity of the Code',
        vi: 'Tính đặc hiệu của mã di truyền'
      },
      universality: {
        en: 'Near Universality of the Code',
        vi: 'Tính phổ biến gần như toàn bộ'
      },
      tripletStructure: {
        en: 'Triplet Structure of Codons',
        vi: 'Cấu trúc bộ ba của codon'
      },
      leadingLagging: {
        en: 'Leading vs Lagging Strand Synthesis',
        vi: 'Tổng hợp mạch liên tục và gián đoạn'
      },
      twoStrands: {
        en: 'Two Strands – Two Strategies',
        vi: 'Hai mạch khuôn – Hai chiến lược tái bản'
      },
      unzipCopy: {
        en: 'Unzip & Copy Mechanism',
        vi: 'Cơ chế tháo xoắn và sao chép'
      },
      enzymes: {
        en: 'Replication Enzyme Machinery',
        vi: 'Hệ enzyme tái bản DNA'
      },
      semiConservative: {
        en: 'Semi-Conservative Principle',
        vi: 'Nguyên tắc bán bảo tồn'
      },
      none: {
        en: 'All core concepts mastered',
        vi: 'Đã nắm vững tất cả khái niệm'
      }
    },

    CONFIDENCE_MAP: {
      'Not confident': { en: 'Not confident', vi: 'Chưa tự tin' },
      'low': { en: 'Not confident', vi: 'Chưa tự tin' },
      'A bit unsure': { en: 'A bit unsure', vi: 'Còn phân vân' },
      'medium': { en: 'A bit unsure', vi: 'Còn phân vân' },
      'Ready to explain': { en: 'Ready to explain', vi: 'Sẵn sàng giải thích' },
      'high': { en: 'Ready to explain', vi: 'Sẵn sàng giải thích' }
    },

    resolveConceptLabel: function(keyOrText) {
      if (!keyOrText) return { en: 'All core concepts on track', vi: 'Tất cả khái niệm cốt lõi đều đạt' };
      if (typeof keyOrText === 'object') {
        const enVal = keyOrText.title || keyOrText.label || keyOrText.en || keyOrText.id || '';
        const viVal = keyOrText.titleVi || keyOrText.labelVi || keyOrText.vi || '';
        if (enVal && this.DISPLAY_MAP[enVal]) return this.DISPLAY_MAP[enVal];
        return { en: enVal, vi: viVal };
      }
      const raw = String(keyOrText).trim();
      if (this.DISPLAY_MAP[raw]) return this.DISPLAY_MAP[raw];
      return { en: raw, vi: '' };
    },

    resolveConfidence: function(conf) {
      if (!conf) return { en: 'In progress', vi: 'Đang học' };
      const raw = String(conf).trim();
      if (this.CONFIDENCE_MAP[raw]) return this.CONFIDENCE_MAP[raw];
      return { en: raw, vi: '' };
    },

    formatConceptCount: function(count, isBridge) {
      const c = Number(count) || 0;
      const en = c === 1 ? '1 concept' : c + ' concepts';
      const vi = c + ' khái niệm';
      if (isBridge === true) return vi;
      if (isBridge === false) return en;
      return { en: en, vi: vi, display: en + ' (' + vi + ')' };
    },

    renderBilingualLabel: function(en, vi, mode, options) {
      const opts = options || {};
      const isBridge = mode === 'bridge';
      const isImmersion = mode === 'immersion';
      if (isImmersion || !vi) {
        return `<span class="${opts.className || 'bilingual-en'}">${en}</span>`;
      }
      if (opts.inline) {
        return `<span class="${opts.className || 'bilingual-label'}">${en} <span class="bilingual-vi" style="font-size:0.9em; opacity:0.85; font-style:italic;">(${vi})</span></span>`;
      }
      return `
        <div class="${opts.className || 'bilingual-block'}">
          <div class="bilingual-en">${en}</div>
          <div class="bilingual-vi" style="font-size:0.88em; color:var(--text-secondary, #64748B); font-style:italic; margin-top:2px;">${vi}</div>
        </div>
      `;
    }
  };

  // Export to window
  if (typeof window !== 'undefined') {
    window.BioBridgeVisualStandard = BioBridgeVisualStandard;
    window.BioBridgeBilingualResolver = BioBridgeBilingualResolver;
    window.BioBridgeComponents = window.BioBridgeComponents || {};
    window.BioBridgeComponents.ICONS = Object.assign({}, window.BioBridgeComponents.ICONS || {}, BioBridgeVisualStandard.ICONS);
    window.BioBridgeComponents.renderBilingualLabel = BioBridgeBilingualResolver.renderBilingualLabel;
    window.BioBridgeComponents.resolveConceptLabel = BioBridgeBilingualResolver.resolveConceptLabel.bind(BioBridgeBilingualResolver);
    window.BioBridgeComponents.resolveConfidence = BioBridgeBilingualResolver.resolveConfidence.bind(BioBridgeBilingualResolver);
    window.BioBridgeComponents.formatConceptCount = BioBridgeBilingualResolver.formatConceptCount.bind(BioBridgeBilingualResolver);
  }
})();
