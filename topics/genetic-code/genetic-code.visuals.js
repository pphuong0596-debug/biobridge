// ==========================================================================
// BIOBRIDGE — STEP 27E73
// TOPIC 4: GENETIC CODE — SCIENTIFIC 2.5D VISUALS
// 100% Offline | Pure SVG | Zero External Assets | Zero Text Overlap
// ViewBox Standard: 460x180 (BioLexicon) & 360x170 (Banner/Card) & 680x180 (Stages 3 & 4)
// Minimum Text Size Standard: >= 11px (Zero sub-11px text)
// ==========================================================================

(function() {
  'use strict';

  function renderHeroVisual() {
    return `
      <svg class="topic-visual-svg topic-card-banner-svg" viewBox="0 0 360 170" width="100%" height="170" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="bg-gc-hero" x1="0" y1="0" x2="360" y2="170" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1E1035"/>
            <stop offset="50%" stop-color="#2E1065"/>
            <stop offset="100%" stop-color="#170A2C"/>
          </linearGradient>
          <radialGradient id="glow-gc-hero" cx="180" cy="85" r="110" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.35"/>
            <stop offset="100%" stop-color="#8B5CF6" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="mrna-backbone-gc" x1="20" y1="90" x2="340" y2="90" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#0284C7"/>
            <stop offset="50%" stop-color="#8B5CF6"/>
            <stop offset="100%" stop-color="#D946EF"/>
          </linearGradient>
        </defs>
        <rect width="360" height="170" fill="url(#bg-gc-hero)"/>
        <rect width="360" height="170" fill="url(#glow-gc-hero)"/>

        <!-- mRNA Backbone track -->
        <line x1="24" y1="92" x2="336" y2="92" stroke="#4C1D95" stroke-width="6" stroke-linecap="round"/>
        <line x1="24" y1="92" x2="336" y2="92" stroke="url(#mrna-backbone-gc)" stroke-width="2.4" stroke-linecap="round"/>

        <!-- 5' and 3' Terminus labels -->
        <text x="16" y="96" fill="#38BDF8" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">5′</text>
        <text x="344" y="96" fill="#F472B6" font-size="12.5" font-weight="900" text-anchor="middle" font-family="sans-serif">3′</text>

        <!-- Callout 1: AUG Start Codon (Top Left) -->
        <rect x="28" y="14" width="134" height="24" rx="6" fill="#064E3B" fill-opacity="0.9" stroke="#34D399" stroke-width="1.2"/>
        <text x="95" y="30.5" fill="#6EE7B7" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">Start: AUG (Met)</text>

        <!-- Callout 2: Codon Triplet Motif (Top Right) -->
        <rect x="182" y="14" width="150" height="24" rx="6" fill="#3B0764" fill-opacity="0.9" stroke="#C084FC" stroke-width="1.2"/>
        <text x="257" y="30.5" fill="#E9D5FF" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">Triplet Code (4³=64)</text>

        <!-- Codon Blocks on mRNA Track -->
        <!-- Codon 1: AUG (Start) -->
        <g transform="translate(40, 68)">
          <rect width="62" height="48" rx="8" fill="#047857" stroke="#34D399" stroke-width="1.8"/>
          <text x="31" y="30" fill="#ECFDF5" font-size="13.5" font-weight="900" text-anchor="middle" font-family="sans-serif">AUG</text>
        </g>

        <!-- Codon 2: GCU (Ala) -->
        <g transform="translate(112, 68)">
          <rect width="62" height="48" rx="8" fill="#1D4ED8" stroke="#60A5FA" stroke-width="1.8"/>
          <text x="31" y="30" fill="#EFF6FF" font-size="13.5" font-weight="900" text-anchor="middle" font-family="sans-serif">GCU</text>
        </g>

        <!-- Codon 3: UUU (Phe) -->
        <g transform="translate(184, 68)">
          <rect width="62" height="48" rx="8" fill="#6D28D9" stroke="#A78BFA" stroke-width="1.8"/>
          <text x="31" y="30" fill="#F5F3FF" font-size="13.5" font-weight="900" text-anchor="middle" font-family="sans-serif">UUU</text>
        </g>

        <!-- Codon 4: UAA (Stop) -->
        <g transform="translate(256, 68)">
          <rect width="62" height="48" rx="8" fill="#BE123C" stroke="#FDA4AF" stroke-width="1.8"/>
          <text x="31" y="30" fill="#FFF1F2" font-size="13.5" font-weight="900" text-anchor="middle" font-family="sans-serif">UAA</text>
        </g>

        <!-- Callout 3: Reading Frame 5' -> 3' (Bottom Center) -->
        <rect x="70" y="132" width="220" height="24" rx="6" fill="#1E1B4B" fill-opacity="0.95" stroke="#818CF8" stroke-width="1.2"/>
        <text x="180" y="148.5" fill="#C7D2FE" font-size="12" font-weight="800" text-anchor="middle" font-family="sans-serif">Reading Frame (5′ → 3′)</text>
      </svg>
    `;
  }

  function renderDiscoverVisual() {
    return `
      <svg class="stage-visual-svg" viewBox="0 0 460 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Discover Genetic Code Concept">
        <defs>
          <linearGradient id="bg-disc-gc" x1="0" y1="0" x2="460" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#F8FAFC"/>
            <stop offset="100%" stop-color="#EDE9FE"/>
          </linearGradient>
        </defs>
        <rect width="460" height="180" rx="14" fill="url(#bg-disc-gc)" stroke="#DDD6FE" stroke-width="1.5"/>
        
        <!-- Left: 4 RNA Bases -->
        <rect x="22" y="22" width="114" height="136" rx="10" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
        <text x="79" y="44" font-size="12.5" font-weight="900" fill="#6D28D9" text-anchor="middle">4 RNA Bases</text>
        <circle cx="50" cy="74" r="16" fill="#0284C7"/><text x="50" y="79" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">A</text>
        <circle cx="108" cy="74" r="16" fill="#DC2626"/><text x="108" y="79" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">U</text>
        <circle cx="50" cy="122" r="16" fill="#D97706"/><text x="50" y="127" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">G</text>
        <circle cx="108" cy="122" r="16" fill="#7C3AED"/><text x="108" y="127" font-size="13" font-weight="900" fill="#FFF" text-anchor="middle">C</text>

        <!-- Center arrow: 4^3 = 64 Triplet Codons -->
        <path d="M 148 90 L 194 90" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
        <polygon points="202,90 192,84 192,96" fill="#7C3AED"/>
        <rect x="146" y="52" width="70" height="24" rx="5" fill="#F5F3FF" stroke="#A78BFA" stroke-width="1.2"/>
        <text x="181" y="68" font-size="12" font-weight="900" fill="#5B21B6" text-anchor="middle">4³ = 64</text>

        <!-- Middle: 64 Codon Combinations -->
        <rect x="214" y="22" width="116" height="136" rx="10" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
        <text x="272" y="44" font-size="12.5" font-weight="900" fill="#6D28D9" text-anchor="middle">64 Codons</text>
        <rect x="226" y="58" width="92" height="24" rx="4" fill="#ECFDF5" stroke="#34D399" stroke-width="1.2"/>
        <text x="272" y="74.5" font-size="11.5" font-weight="800" fill="#065F46" text-anchor="middle">1 Start: AUG</text>
        <rect x="226" y="88" width="92" height="24" rx="4" fill="#F5F3FF" stroke="#A78BFA" stroke-width="1.2"/>
        <text x="272" y="104.5" font-size="11.5" font-weight="800" fill="#5B21B6" text-anchor="middle">60 Codons (AA)</text>
        <rect x="226" y="118" width="92" height="24" rx="4" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.2"/>
        <text x="272" y="134.5" font-size="11.5" font-weight="800" fill="#9F1239" text-anchor="middle">3 Stop Codons</text>

        <!-- Right arrow: Specifying 20 Amino Acids -->
        <path d="M 338 90 L 372 90" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
        <polygon points="380,90 370,84 370,96" fill="#7C3AED"/>

        <!-- Right: 20 Standard Amino Acids -->
        <rect x="382" y="22" width="68" height="136" rx="10" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
        <text x="416" y="52" font-size="20" font-weight="900" fill="#7C3AED" text-anchor="middle">20</text>
        <text x="416" y="72" font-size="11.5" font-weight="800" fill="#4B5563" text-anchor="middle">Amino</text>
        <text x="416" y="88" font-size="11.5" font-weight="800" fill="#4B5563" text-anchor="middle">Acids</text>
        <circle cx="416" cy="120" r="16" fill="#FDE68A" stroke="#F59E0B" stroke-width="1.5"/>
        <text x="416" y="125" font-size="12" font-weight="900" fill="#B45309" text-anchor="middle">AA</text>
      </svg>
    `;
  }

  function renderTermMiniVisual(termId) {
    function wrapSvg(inner, caption, label) {
      return `
        <svg class="term-schematic-svg" viewBox="0 0 460 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${label || caption}">
          <defs>
            <linearGradient id="gcCardBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#F8FAFC"/>
              <stop offset="60%" stop-color="#FAF5FF"/>
              <stop offset="100%" stop-color="#F3E8FF"/>
            </linearGradient>
            <linearGradient id="gcGreenGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#34D399"/>
              <stop offset="50%" stop-color="#10B981"/>
              <stop offset="100%" stop-color="#047857"/>
            </linearGradient>
            <linearGradient id="gcRedGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#FDA4AF"/>
              <stop offset="50%" stop-color="#F43F5E"/>
              <stop offset="100%" stop-color="#BE123C"/>
            </linearGradient>
            <filter id="gcDropSh" x="-10%" y="-10%" width="125%" height="130%">
              <feDropShadow dx="0" dy="3.5" stdDeviation="3.5" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
          </defs>
          <rect x="2" y="2" width="456" height="176" rx="14" fill="url(#gcCardBg)" stroke="#DDD6FE" stroke-width="1.2"/>
          ${inner}
        </svg>
        <div class="term-schematic-caption">${caption}</div>
      `;
    }

    switch (termId) {
      case 'geneticCode':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(24, 24)">
            <rect width="412" height="128" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <!-- Nucleic acid track -->
            <line x1="24" y1="38" x2="388" y2="38" stroke="#8B5CF6" stroke-width="4" stroke-linecap="round"/>
            <text x="24" y="26" font-size="12" font-weight="900" fill="#6D28D9">mRNA Codons (5′ ➔ 3′)</text>
            <rect x="24" y="46" width="60" height="26" rx="5" fill="#ECFDF5" stroke="#34D399" stroke-width="1.2"/><text x="54" y="63" font-size="12" font-weight="900" fill="#065F46" text-anchor="middle">AUG</text>
            <rect x="94" y="46" width="60" height="26" rx="5" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1.2"/><text x="124" y="63" font-size="12" font-weight="900" fill="#1E40AF" text-anchor="middle">GCU</text>
            <rect x="164" y="46" width="60" height="26" rx="5" fill="#FAF5FF" stroke="#C084FC" stroke-width="1.2"/><text x="194" y="63" font-size="12" font-weight="900" fill="#6B21A8" text-anchor="middle">UUU</text>
            <!-- Translation arrow -->
            <line x1="124" y1="78" x2="124" y2="88" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
            <!-- Polypeptide chain output -->
            <circle cx="54" cy="104" r="14" fill="#10B981"/><text x="54" y="108.5" font-size="11.5" font-weight="900" fill="#FFF" text-anchor="middle">Met</text>
            <circle cx="124" cy="104" r="14" fill="#2563EB"/><text x="124" y="108.5" font-size="11.5" font-weight="900" fill="#FFF" text-anchor="middle">Ala</text>
            <circle cx="194" cy="104" r="14" fill="#7C3AED"/><text x="194" y="108.5" font-size="11.5" font-weight="900" fill="#FFF" text-anchor="middle">Phe</text>
            <text x="312" y="92" font-size="13" font-weight="900" fill="#7C3AED">Universal Language</text>
          </g>
        `, 'Genetic code translates nucleotide triplets into amino acid sequences.', 'Genetic Code');

      case 'codon':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(48, 28)">
            <rect width="364" height="120" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="182" y="28" font-size="12.5" font-weight="900" fill="#6D28D9" text-anchor="middle">1 Codon = 3 Consecutive Bases on mRNA</text>
            <rect x="42" y="44" width="76" height="52" rx="8" fill="#1D4ED8" stroke="#60A5FA" stroke-width="1.5"/>
            <text x="80" y="78" font-size="22" font-weight="900" fill="#FFFFFF" text-anchor="middle">A</text>
            <rect x="134" y="44" width="76" height="52" rx="8" fill="#DC2626" stroke="#F87171" stroke-width="1.5"/>
            <text x="172" y="78" font-size="22" font-weight="900" fill="#FFFFFF" text-anchor="middle">U</text>
            <rect x="226" y="44" width="76" height="52" rx="8" fill="#D97706" stroke="#FBBF24" stroke-width="1.5"/>
            <text x="264" y="78" font-size="22" font-weight="900" fill="#FFFFFF" text-anchor="middle">G</text>
          </g>
        `, 'A codon is a three-nucleotide reading unit on mRNA.', 'Codon');

      case 'tripletCode':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(36, 28)">
            <rect width="388" height="120" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="194" y="28" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">4 Ribonucleotides in Triplet Combinations</text>
            <rect x="36" y="48" width="90" height="48" rx="8" fill="#F5F3FF" stroke="#A78BFA" stroke-width="1.5"/>
            <text x="81" y="78" font-size="19" font-weight="900" fill="#7C3AED" text-anchor="middle">4³ = 64</text>
            <text x="194" y="77" font-size="13" font-weight="800" fill="#4B5563" text-anchor="middle">encodes 20 Amino Acids</text>
            <rect x="262" y="48" width="90" height="48" rx="8" fill="#ECFDF5" stroke="#34D399" stroke-width="1.5"/>
            <text x="307" y="78" font-size="17" font-weight="900" fill="#065F46" text-anchor="middle">20 AA</text>
          </g>
        `, 'Triplet principle creates 64 codons, sufficient for 20 amino acids.', 'Triplet Code');

      case 'readingFrame':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(24, 26)">
            <rect width="412" height="124" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="30" y="30" font-size="12.5" font-weight="900" fill="#6D28D9">Reading Frame: Defined from Initiator AUG</text>
            <!-- mRNA track -->
            <line x1="30" y1="52" x2="382" y2="52" stroke="#8B5CF6" stroke-width="3" stroke-linecap="round"/>
            <g transform="translate(30, 66)">
              <rect x="0" y="0" width="80" height="38" rx="6" fill="#ECFDF5" stroke="#34D399" stroke-width="1.5"/>
              <text x="40" y="25" font-size="13.5" font-weight="900" fill="#065F46" text-anchor="middle">AUG</text>
            </g>
            <g transform="translate(120, 66)">
              <rect x="0" y="0" width="80" height="38" rx="6" fill="#EFF6FF" stroke="#60A5FA" stroke-width="1.5"/>
              <text x="40" y="25" font-size="13.5" font-weight="900" fill="#1E40AF" text-anchor="middle">GCU</text>
            </g>
            <g transform="translate(210, 66)">
              <rect x="0" y="0" width="80" height="38" rx="6" fill="#FAF5FF" stroke="#C084FC" stroke-width="1.5"/>
              <text x="40" y="25" font-size="13.5" font-weight="900" fill="#6B21A8" text-anchor="middle">UUU</text>
            </g>
            <g transform="translate(300, 66)">
              <rect x="0" y="0" width="80" height="38" rx="6" fill="#FFF1F2" stroke="#FDA4AF" stroke-width="1.5"/>
              <text x="40" y="25" font-size="13.5" font-weight="900" fill="#9F1239" text-anchor="middle">UAA</text>
            </g>
          </g>
        `, 'Continuous triplets defined from the start point form the reading frame.', 'Reading Frame');

      case 'startCodon':
      case 'aug':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(42, 28)">
            <rect width="376" height="120" rx="12" fill="#FFFFFF" stroke="#34D399" stroke-width="1.8"/>
            <rect x="24" y="30" width="108" height="60" rx="10" fill="url(#gcGreenGrad)"/>
            <text x="78" y="68" font-size="24" font-weight="900" fill="#FFFFFF" text-anchor="middle">AUG</text>
            <g transform="translate(152, 36)">
              <text x="0" y="18" font-size="14.5" font-weight="900" fill="#065F46">Universal Start Codon</text>
              <text x="0" y="40" font-size="12.5" font-weight="800" fill="#047857">Codes for Methionine (Met)</text>
              <text x="0" y="60" font-size="11.5" font-weight="700" fill="#6B7280">Sets translation reading frame</text>
            </g>
          </g>
        `, 'AUG acts as the start codon and encodes methionine.', 'Start Codon (AUG)');

      case 'stopCodon':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(32, 28)">
            <rect width="396" height="120" rx="12" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.8"/>
            <text x="198" y="28" font-size="13.5" font-weight="900" fill="#BE123C" text-anchor="middle">3 Universal Stop Codons</text>
            <g transform="translate(24, 46)">
              <rect width="102" height="52" rx="8" fill="url(#gcRedGrad)"/>
              <text x="51" y="80" font-size="19" font-weight="900" fill="#FFF" text-anchor="middle">UAA</text>
            </g>
            <g transform="translate(147, 46)">
              <rect width="102" height="52" rx="8" fill="url(#gcRedGrad)"/>
              <text x="51" y="80" font-size="19" font-weight="900" fill="#FFF" text-anchor="middle">UAG</text>
            </g>
            <g transform="translate(270, 46)">
              <rect width="102" height="52" rx="8" fill="url(#gcRedGrad)"/>
              <text x="51" y="80" font-size="19" font-weight="900" fill="#FFF" text-anchor="middle">UGA</text>
            </g>
          </g>
        `, 'UAA, UAG, and UGA signal the termination of translation.', 'Stop Codons');

      case 'uaa':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(64, 30)">
            <rect width="332" height="116" rx="12" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.5"/>
            <rect x="24" y="28" width="96" height="58" rx="8" fill="url(#gcRedGrad)"/>
            <text x="72" y="66" font-size="22" font-weight="900" fill="#FFF" text-anchor="middle">UAA</text>
            <g transform="translate(138, 44)">
              <text x="0" y="18" font-size="14.5" font-weight="900" fill="#BE123C">Stop Codon (Ochre)</text>
              <text x="0" y="38" font-size="12" font-weight="700" fill="#6B7280">Halts elongation</text>
            </g>
          </g>
        `, 'UAA is a canonical stop codon terminating protein elongation.', 'UAA');

      case 'uag':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(64, 30)">
            <rect width="332" height="116" rx="12" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.5"/>
            <rect x="24" y="28" width="96" height="58" rx="8" fill="url(#gcRedGrad)"/>
            <text x="72" y="66" font-size="22" font-weight="900" fill="#FFF" text-anchor="middle">UAG</text>
            <g transform="translate(138, 44)">
              <text x="0" y="18" font-size="14.5" font-weight="900" fill="#BE123C">Stop Codon (Amber)</text>
              <text x="0" y="38" font-size="12" font-weight="700" fill="#6B7280">Binds release factor</text>
            </g>
          </g>
        `, 'UAG triggers termination of translation at the ribosome.', 'UAG');

      case 'uga':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(64, 30)">
            <rect width="332" height="116" rx="12" fill="#FFFFFF" stroke="#FDA4AF" stroke-width="1.5"/>
            <rect x="24" y="28" width="96" height="58" rx="8" fill="url(#gcRedGrad)"/>
            <text x="72" y="66" font-size="22" font-weight="900" fill="#FFF" text-anchor="middle">UGA</text>
            <g transform="translate(138, 44)">
              <text x="0" y="18" font-size="14.5" font-weight="900" fill="#BE123C">Stop Codon (Opal)</text>
              <text x="0" y="38" font-size="12" font-weight="700" fill="#6B7280">Standard termination signal</text>
            </g>
          </g>
        `, 'UGA acts as a standard stop codon in translation.', 'UGA');

      case 'codonTable':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(24, 22)">
            <rect width="412" height="132" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="206" y="26" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">Codon Table (64 Combinations ➔ 20 Amino Acids)</text>
            <g transform="translate(18, 40)">
              <rect x="0" y="0" width="86" height="32" rx="5" fill="#F5F3FF" stroke="#DDD6FE"/><text x="43" y="21" font-size="11.5" font-weight="800" fill="#5B21B6" text-anchor="middle">UUU: Phe</text>
              <rect x="96" y="0" width="86" height="32" rx="5" fill="#F5F3FF" stroke="#DDD6FE"/><text x="139" y="21" font-size="11.5" font-weight="800" fill="#5B21B6" text-anchor="middle">UUC: Phe</text>
              <rect x="192" y="0" width="86" height="32" rx="5" fill="#ECFDF5" stroke="#A7F3D0"/><text x="235" y="21" font-size="11.5" font-weight="800" fill="#065F46" text-anchor="middle">AUG: Met</text>
              <rect x="288" y="0" width="86" height="32" rx="5" fill="#EFF6FF" stroke="#BAE6FD"/><text x="331" y="21" font-size="11.5" font-weight="800" fill="#0369A1" text-anchor="middle">GCU: Ala</text>
              <rect x="0" y="40" width="86" height="32" rx="5" fill="#EFF6FF" stroke="#BAE6FD"/><text x="43" y="61" font-size="11.5" font-weight="800" fill="#0369A1" text-anchor="middle">GCC: Ala</text>
              <rect x="96" y="40" width="86" height="32" rx="5" fill="#EFF6FF" stroke="#BAE6FD"/><text x="139" y="61" font-size="11.5" font-weight="800" fill="#0369A1" text-anchor="middle">GCA: Ala</text>
              <rect x="192" y="40" width="86" height="32" rx="5" fill="#FFF1F2" stroke="#FECDD3"/><text x="235" y="61" font-size="11.5" font-weight="800" fill="#9F1239" text-anchor="middle">UAA: Stop</text>
              <rect x="288" y="40" width="86" height="32" rx="5" fill="#FFF1F2" stroke="#FECDD3"/><text x="331" y="61" font-size="11.5" font-weight="800" fill="#9F1239" text-anchor="middle">UGA: Stop</text>
            </g>
          </g>
        `, 'The codon table maps 64 mRNA triplets to 20 amino acids and stop commands.', 'Codon Table');

      case 'degeneracy':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(32, 26)">
            <rect width="396" height="124" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="198" y="26" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">Degeneracy: Multiple Codons ➔ 1 Amino Acid</text>
            <g transform="translate(32, 40)">
              <rect x="0" y="0" width="64" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD"/><text x="32" y="18" font-size="11.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">GCU</text>
              <rect x="0" y="32" width="64" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD"/><text x="32" y="50" font-size="11.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">GCC</text>
              <rect x="74" y="0" width="64" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD"/><text x="106" y="18" font-size="11.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">GCA</text>
              <rect x="74" y="32" width="64" height="26" rx="5" fill="#EFF6FF" stroke="#93C5FD"/><text x="106" y="50" font-size="11.5" font-weight="900" fill="#1D4ED8" text-anchor="middle">GCG</text>
            </g>
            <path d="M 186 68 L 244 68" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>
            <polygon points="252,68 242,62 242,74" fill="#2563EB"/>
            <g transform="translate(268, 42)">
              <circle cx="26" cy="26" r="26" fill="#1D4ED8"/>
              <text x="26" y="31" font-size="14" font-weight="900" fill="#FFF" text-anchor="middle">Ala</text>
            </g>
          </g>
        `, 'Degeneracy allows multiple codons to specify the same amino acid.', 'Degeneracy');

      case 'specificity':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(32, 26)">
            <rect width="396" height="124" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="198" y="26" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">Specificity: 1 Codon ➔ Only 1 Amino Acid</text>
            <g transform="translate(36, 44)">
              <rect x="0" y="0" width="90" height="46" rx="8" fill="#F5F3FF" stroke="#7C3AED" stroke-width="1.8"/>
              <text x="45" y="29" font-size="16" font-weight="900" fill="#5B21B6" text-anchor="middle">UUU</text>
            </g>
            <path d="M 148 67 L 226 67" stroke="#7C3AED" stroke-width="3" stroke-linecap="round"/>
            <polygon points="234,67 224,61 224,73" fill="#7C3AED"/>
            <g transform="translate(248, 44)">
              <rect width="116" height="46" rx="8" fill="#7C3AED"/>
              <text x="58" y="29" font-size="13.5" font-weight="900" fill="#FFF" text-anchor="middle">Phenylalanine</text>
            </g>
          </g>
        `, 'Specificity means each codon encodes strictly one amino acid or stop.', 'Specificity');

      case 'universality':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(32, 26)">
            <rect width="396" height="124" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="198" y="26" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">Near Universality: Shared by Almost All Life</text>
            <g transform="translate(40, 42)">
              <circle cx="28" cy="28" r="28" fill="#0D9488"/><text x="28" y="33" font-size="11.5" font-weight="900" fill="#FFF" text-anchor="middle">Bacteria</text>
            </g>
            <g transform="translate(160, 42)">
              <circle cx="28" cy="28" r="28" fill="#16A34A"/><text x="28" y="33" font-size="11.5" font-weight="900" fill="#FFF" text-anchor="middle">Plants</text>
            </g>
            <g transform="translate(280, 42)">
              <circle cx="28" cy="28" r="28" fill="#7C3AED"/><text x="28" y="33" font-size="11.5" font-weight="900" fill="#FFF" text-anchor="middle">Humans</text>
            </g>
            <text x="198" y="112" font-size="12" font-weight="800" fill="#4B5563" text-anchor="middle">All read AUG as Methionine</text>
          </g>
        `, 'Nearly all living organisms share the exact same codon code.', 'Near Universality');

      case 'nonOverlapping':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(24, 26)">
            <rect width="412" height="124" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="206" y="26" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">Non-overlapping: Discrete Triplet Blocks</text>
            <g transform="translate(36, 44)">
              <rect x="0" y="0" width="94" height="46" rx="8" fill="#ECFDF5" stroke="#10B981" stroke-width="2"/>
              <text x="47" y="28" font-size="16" font-weight="900" fill="#065F46" text-anchor="middle">AUG</text>
              <text x="47" y="60" font-size="11.5" font-weight="800" fill="#047857" text-anchor="middle">Codon 1</text>
            </g>
            <g transform="translate(156, 44)">
              <rect x="0" y="0" width="94" height="46" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
              <text x="47" y="28" font-size="16" font-weight="900" fill="#1E40AF" text-anchor="middle">GCU</text>
              <text x="47" y="60" font-size="11.5" font-weight="800" fill="#1D4ED8" text-anchor="middle">Codon 2</text>
            </g>
            <g transform="translate(276, 44)">
              <rect x="0" y="0" width="94" height="46" rx="8" fill="#FAF5FF" stroke="#A855F7" stroke-width="2"/>
              <text x="47" y="28" font-size="16" font-weight="900" fill="#6B21A8" text-anchor="middle">UUU</text>
              <text x="47" y="60" font-size="11.5" font-weight="800" fill="#7E22CE" text-anchor="middle">Codon 3</text>
            </g>
          </g>
        `, 'No nucleotides are shared between adjacent codons in a reading frame.', 'Non-overlapping Code');

      case 'continuousCode':
        return wrapSvg(`
          <g filter="url(#gcDropSh)" transform="translate(32, 26)">
            <rect width="396" height="124" rx="12" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="1.5"/>
            <text x="198" y="26" font-size="13" font-weight="900" fill="#6D28D9" text-anchor="middle">Continuous (Comma-less) Reading</text>
            <g transform="translate(36, 46)">
              <rect x="0" y="0" width="68" height="38" rx="6" fill="#F5F3FF" stroke="#8B5CF6"/>
              <text x="34" y="25" font-size="13.5" font-weight="900" fill="#6D28D9" text-anchor="middle">AUG</text>
              <rect x="76" y="0" width="68" height="38" rx="6" fill="#F5F3FF" stroke="#8B5CF6"/>
              <text x="110" y="25" font-size="13.5" font-weight="900" fill="#6D28D9" text-anchor="middle">GCU</text>
              <rect x="152" y="0" width="68" height="38" rx="6" fill="#F5F3FF" stroke="#8B5CF6"/>
              <text x="186" y="25" font-size="13.5" font-weight="900" fill="#6D28D9" text-anchor="middle">UUU</text>
              <rect x="228" y="0" width="68" height="38" rx="6" fill="#F5F3FF" stroke="#8B5CF6"/>
              <text x="262" y="25" font-size="13.5" font-weight="900" fill="#6D28D9" text-anchor="middle">GGA</text>
            </g>
            <text x="198" y="108" font-size="12" font-weight="800" fill="#047857" text-anchor="middle">✓ Zero spacer gaps or punctuation between codons</text>
          </g>
        `, 'Codons are read continuously without gaps or commas.', 'Continuous Code');

      default:
        return wrapSvg(`
          <g transform="translate(68, 44)">
            <rect width="324" height="92" rx="10" fill="#F8FAFC" stroke="#CBD5E1"/>
            <text x="162" y="52" font-size="15" font-weight="800" fill="#64748B" text-anchor="middle">${termId}</text>
          </g>
        `, termId, termId);
    }
  }

  // Stage 3 Visual: Codons & Reading Frame
  function renderCodonsReadingFrameVisual(shiftOffset) {
    const shift = shiftOffset || 0;
    return `
      <svg class="stage-visual-svg" viewBox="0 0 680 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Codons and Reading Frame Diagram">
        <defs>
          <linearGradient id="s3Bg" x1="0" y1="0" x2="680" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#1E1035"/>
            <stop offset="100%" stop-color="#2D124D"/>
          </linearGradient>
        </defs>
        <rect width="680" height="180" rx="14" fill="url(#s3Bg)"/>
        
        <!-- mRNA Backbone -->
        <line x1="32" y1="80" x2="648" y2="80" stroke="#7C3AED" stroke-width="5" stroke-linecap="round"/>
        <text x="18" y="84" fill="#38BDF8" font-size="14" font-weight="900" text-anchor="middle">5′</text>
        <text x="662" y="84" fill="#F472B6" font-size="14" font-weight="900" text-anchor="middle">3′</text>

        <!-- Triplet Groupings (112px width for spacious layout) -->
        <!-- Codon 1: AUG -->
        <g transform="translate(28, 46)">
          <rect width="112" height="66" rx="10" fill="#064E3B" stroke="#34D399" stroke-width="2"/>
          <text x="56" y="38" fill="#ECFDF5" font-size="18" font-weight="900" text-anchor="middle">AUG</text>
          <text x="56" y="54" fill="#6EE7B7" font-size="11.5" font-weight="800" text-anchor="middle">Start (Met)</text>
        </g>

        <!-- Codon 2: GCU -->
        <g transform="translate(154, 46)">
          <rect width="112" height="66" rx="10" fill="#1E3A8A" stroke="#60A5FA" stroke-width="2"/>
          <text x="56" y="38" fill="#EFF6FF" font-size="18" font-weight="900" text-anchor="middle">GCU</text>
          <text x="56" y="54" fill="#93C5FD" font-size="11.5" font-weight="800" text-anchor="middle">Alanine</text>
        </g>

        <!-- Codon 3: UUU -->
        <g transform="translate(280, 46)">
          <rect width="112" height="66" rx="10" fill="#4C1D95" stroke="#A78BFA" stroke-width="2"/>
          <text x="56" y="38" fill="#F5F3FF" font-size="18" font-weight="900" text-anchor="middle">UUU</text>
          <text x="56" y="54" fill="#DDD6FE" font-size="11" font-weight="800" text-anchor="middle">Phenylalanine</text>
        </g>

        <!-- Codon 4: GGA -->
        <g transform="translate(406, 46)">
          <rect width="112" height="66" rx="10" fill="#78350F" stroke="#FBBF24" stroke-width="2"/>
          <text x="56" y="38" fill="#FFFBEB" font-size="18" font-weight="900" text-anchor="middle">GGA</text>
          <text x="56" y="54" fill="#FDE68A" font-size="11.5" font-weight="800" text-anchor="middle">Glycine</text>
        </g>

        <!-- Codon 5: UAA -->
        <g transform="translate(532, 46)">
          <rect width="112" height="66" rx="10" fill="#881337" stroke="#FDA4AF" stroke-width="2"/>
          <text x="56" y="38" fill="#FFF1F2" font-size="18" font-weight="900" text-anchor="middle">UAA</text>
          <text x="56" y="54" fill="#FECDD3" font-size="11.5" font-weight="800" text-anchor="middle">Stop</text>
        </g>

        <!-- Bottom Guidance Strip -->
        <text x="340" y="148" fill="#C4B5FD" font-size="13" font-weight="800" text-anchor="middle">
          Non-overlapping triplets read in 5′ → 3′ direction from the AUG start codon
        </text>
      </svg>
    `;
  }

  // Stage 4 Visual: Properties of Genetic Code
  function renderCodePropertiesVisual(activePropertyId) {
    return `
      <svg class="stage-visual-svg" viewBox="0 0 680 180" width="100%" height="auto" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Properties of Genetic Code Visual">
        <defs>
          <linearGradient id="s4Bg" x1="0" y1="0" x2="680" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stop-color="#FAF5FF"/>
            <stop offset="100%" stop-color="#EDE9FE"/>
          </linearGradient>
        </defs>
        <rect width="680" height="180" rx="14" fill="url(#s4Bg)" stroke="#C4B5FD" stroke-width="1.5"/>

        <!-- 6 Properties Badges (202x64 with clear typography) -->
        <g transform="translate(24, 20)">
          <rect width="202" height="64" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="16" y="26" font-size="12.5" font-weight="900" fill="#6D28D9">1. Triplet Code</text>
          <text x="16" y="48" font-size="11.2" font-weight="700" fill="#4B5563">4³ = 64 codons for 20 AA</text>
        </g>

        <g transform="translate(238, 20)">
          <rect width="202" height="64" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="16" y="26" font-size="12.5" font-weight="900" fill="#6D28D9">2. Specificity</text>
          <text x="16" y="48" font-size="11.2" font-weight="700" fill="#4B5563">1 codon = 1 amino acid</text>
        </g>

        <g transform="translate(452, 20)">
          <rect width="202" height="64" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="16" y="26" font-size="12.5" font-weight="900" fill="#6D28D9">3. Degeneracy</text>
          <text x="16" y="48" font-size="11.2" font-weight="700" fill="#4B5563">Multiple codons = 1 AA</text>
        </g>

        <g transform="translate(24, 96)">
          <rect width="202" height="64" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="16" y="26" font-size="12.5" font-weight="900" fill="#6D28D9">4. Near Universality</text>
          <text x="16" y="48" font-size="11.2" font-weight="700" fill="#4B5563">Shared by nearly all life</text>
        </g>

        <g transform="translate(238, 96)">
          <rect width="202" height="64" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="16" y="26" font-size="12.5" font-weight="900" fill="#6D28D9">5. Non-overlapping</text>
          <text x="16" y="48" font-size="11.2" font-weight="700" fill="#4B5563">Discrete adjacent triplets</text>
        </g>

        <g transform="translate(452, 96)">
          <rect width="202" height="64" rx="8" fill="#FFFFFF" stroke="#8B5CF6" stroke-width="1.5"/>
          <text x="16" y="26" font-size="12.5" font-weight="900" fill="#6D28D9">6. Continuous</text>
          <text x="16" y="48" font-size="11.2" font-weight="700" fill="#4B5563">Comma-less reading</text>
        </g>
      </svg>
    `;
  }

  // Export globally
  if (typeof window !== 'undefined') {
    window.BioBridgeGeneticCodeVisuals = {
      renderHeroVisual: renderHeroVisual,
      renderDiscoverVisual: renderDiscoverVisual,
      renderTermMiniVisual: renderTermMiniVisual,
      renderCodonsReadingFrameVisual: renderCodonsReadingFrameVisual,
      renderCodePropertiesVisual: renderCodePropertiesVisual
    };

    if (window.BIOBRIDGE_TOPIC_GENETIC_CODE) {
      window.BIOBRIDGE_TOPIC_GENETIC_CODE.visuals = window.BioBridgeGeneticCodeVisuals;
    }
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.get === 'function' && window.BioBridgeTopicRegistry.get('genetic-code')) {
      window.BioBridgeTopicRegistry.get('genetic-code').visuals = window.BioBridgeGeneticCodeVisuals;
    }
  }
})();
