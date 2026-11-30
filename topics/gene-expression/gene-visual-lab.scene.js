/**
 * BioBridge Visual Lab V2 - Gene Expression 2.5D Scientific Scene
 * Mechanism-First Progressive Construction (Step 27E21)
 * Action → Visible Biological Change → Explanation → Next Mission
 */
(function() {
  'use strict';

  var GeneVisualLabScene = {
    render: function(state, config, currentMode) {
      if (!state || !config) return '<div class="v2-scene-error">Scene data unavailable</div>';
      var currentMissionId = state.currentMission || 1;
      var placed = state.placedComponents || {};
      var completedMissions = state.completedMissions || [];
      var isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview' || (completedMissions.length >= 6);
      var hintTier = state.hintTier || 0;

      // Biological State Flags (Progressive Reveal)
      var isM1Done = isCompleted || completedMissions.indexOf(1) !== -1 || placed.dnaTemplate;
      var isM2Done = isCompleted || completedMissions.indexOf(2) !== -1 || placed.rnaPolymerase;
      var isM3Done = isCompleted || completedMissions.indexOf(3) !== -1 || placed.mrna;
      var isM4Done = isCompleted || completedMissions.indexOf(4) !== -1 || placed.ribosome;
      var isM5Done = isCompleted || completedMissions.indexOf(5) !== -1 || placed.trna;
      var isM6Done = isCompleted || completedMissions.indexOf(6) !== -1 || placed.polypeptide;

      // Drop target active check
      var isDropZoneActive = function(zoneId) {
        if (isCompleted && !state.isReplaySandbox) return false;
        var mission = (config.missions || []).find(function(m) { return m.id === currentMissionId; });
        if (!mission || !mission.targetMapping) return false;
        for (var tool in mission.targetMapping) {
          if (mission.targetMapping[tool] === zoneId && !placed[tool]) {
            return true;
          }
        }
        return false;
      };

      var isHighlighted = function(zoneId) {
        return hintTier >= 2 && isDropZoneActive(zoneId);
      };
      var isGhosted = function(zoneId) {
        return hintTier >= 3 && isDropZoneActive(zoneId);
      };

      return `
      <svg class="v2-scene-svg" viewBox="0 0 1000 540" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Gene Expression Central Dogma Progressive 2.5D Model">
        <defs>
          <linearGradient id="gene-dna-coding" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#3b82f6"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
          <linearGradient id="gene-dna-template" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#0284c7"/>
            <stop offset="100%" stop-color="#0369a1"/>
          </linearGradient>
          <radialGradient id="gene-rna-pol-grad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#22d3ee"/>
            <stop offset="60%" stop-color="#0891b2"/>
            <stop offset="100%" stop-color="#164e63"/>
          </radialGradient>
          <linearGradient id="gene-mrna-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#ef4444"/>
            <stop offset="100%" stop-color="#b91c1c"/>
          </linearGradient>
          <radialGradient id="gene-ribo-large" cx="40%" cy="35%" r="60%">
            <stop offset="0%" stop-color="#818cf8"/>
            <stop offset="70%" stop-color="#4f46e5"/>
            <stop offset="100%" stop-color="#312e81"/>
          </radialGradient>
          <radialGradient id="gene-ribo-small" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#a5b4fc"/>
            <stop offset="70%" stop-color="#6366f1"/>
            <stop offset="100%" stop-color="#3730a3"/>
          </radialGradient>
          <radialGradient id="gene-aa-met" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#f472b6"/>
            <stop offset="80%" stop-color="#db2777"/>
          </radialGradient>
          <radialGradient id="gene-aa-chain" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#e879f9"/>
            <stop offset="80%" stop-color="#c026d3"/>
          </radialGradient>
          <filter id="gene-soft-shadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.15" />
          </filter>
        </defs>

        <!-- Background -->
        <rect width="1000" height="540" fill="#f8fafc" rx="16" />

        <!-- Sub-compartment Divider -->
        <path d="M 460 30 Q 480 270, 460 510" fill="none" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="6,6"/>
        <text x="230" y="36" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#94a3b8" letter-spacing="1">
          PHASE 1: TRANSCRIPTION (NUCLEUS)
        </text>
        <text x="730" y="36" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#94a3b8" letter-spacing="1">
          PHASE 2: TRANSLATION (CYTOPLASM)
        </text>

        <!-- ======================================================== -->
        <!-- PART 1: TRANSCRIPTION (NUCLEUS)                           -->
        <!-- ======================================================== -->
        <g id="gene-transcription-region" filter="url(#gene-soft-shadow)">
          ${!isM2Done ? `
            <!-- BEFORE M2: Closed DNA duplex in nucleus -->
            <path d="M 50 120 L 440 120" stroke="url(#gene-dna-coding)" stroke-width="8" stroke-linecap="round"/>
            <text x="60" y="110" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">Coding Strand 5′</text>
            <text x="410" y="110" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">3′</text>

            <path d="M 50 160 L 440 160" stroke="${isM1Done ? '#0284c7' : '#94a3b8'}" stroke-width="${isM1Done ? 10 : 8}" stroke-linecap="round"/>
            <text x="60" y="180" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="${isM1Done ? '#0284c7' : '#64748b'}">
              ${isM1Done ? 'Template Strand 3′ (Selected ✓)' : 'Parental Strand 3′'}
            </text>
            <text x="410" y="180" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="${isM1Done ? '#0284c7' : '#64748b'}">5′</text>

            <!-- Base pair rungs between parallel strands -->
            <g stroke="#94a3b8" stroke-width="3">
              <line x1="100" y1="120" x2="100" y2="160" />
              <line x1="160" y1="120" x2="160" y2="160" />
              <line x1="220" y1="120" x2="220" y2="160" />
              <line x1="280" y1="120" x2="280" y2="160" />
              <line x1="340" y1="120" x2="340" y2="160" />
              <line x1="400" y1="120" x2="400" y2="160" />
            </g>
          ` : `
            <!-- AFTER M2: Local DNA opening into Transcription Bubble -->
            <!-- Coding Strand (Top arc) -->
            <path d="M 50 100 L 160 100 Q 240 60, 320 60 Q 400 60, 440 100" fill="none" stroke="url(#gene-dna-coding)" stroke-width="8" stroke-linecap="round"/>
            <text x="60" y="90" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">Coding Strand 5′</text>
            <text x="410" y="90" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">3′</text>

            <!-- Template Strand (Bottom arc) -->
            <path d="M 50 180 L 160 180 Q 240 220, 320 220 Q 400 220, 440 180" fill="none" stroke="url(#gene-dna-template)" stroke-width="9" stroke-linecap="round"/>
            <text x="60" y="200" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0369a1">Template Strand 3′</text>
            <text x="410" y="200" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0369a1">5′</text>

            <g stroke="#94a3b8" stroke-width="3">
              <line x1="80" y1="100" x2="80" y2="180" />
              <line x1="110" y1="100" x2="110" y2="180" />
              <line x1="140" y1="100" x2="140" y2="180" />
            </g>

            <!-- RNA Polymerase Enzyme -->
            <g transform="translate(250, 100)" filter="url(#gene-soft-shadow)">
              <ellipse cx="40" cy="40" rx="52" ry="46" fill="url(#gene-rna-pol-grad)"/>
              <ellipse cx="34" cy="36" rx="28" ry="24" fill="#a5f3fc" opacity="0.3"/>
              <text x="40" y="44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#ffffff">RNA Pol</text>
            </g>
          `}

          <!-- Template Strand Polarity Banner (Mission 1) -->
          ${isM1Done ? `
            <rect x="160" y="225" width="200" height="22" rx="6" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1"/>
            <text x="260" y="240" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#0284c7">
              Template Strand (3′ ➔ 5′ read)
            </text>
          ` : ''}

          <!-- Growing mRNA Transcript (Mission 3) -->
          ${isM3Done ? `
            <path d="M 330 150 C 370 150, 410 180, 460 250" fill="none" stroke="url(#gene-mrna-grad)" stroke-width="6" stroke-linecap="round" filter="url(#gene-soft-shadow)"/>
            <rect x="430" y="235" width="46" height="20" rx="6" fill="#dc2626"/>
            <text x="453" y="249" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#ffffff">5′ CAP</text>
            <text x="360" y="140" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#dc2626">
              mRNA (5′➔3′ with Uracil)
            </text>
          ` : ''}
        </g>

        <!-- ======================================================== -->
        <!-- PART 2: TRANSLATION (CYTOPLASM) - PROGRESSIVE            -->
        <!-- ======================================================== -->
        <g id="gene-translation-assembly" filter="url(#gene-soft-shadow)">
          ${!isM3Done ? `
            <!-- Before M3: Cytoplasm awaits mRNA transcript -->
            <rect x="520" y="220" width="400" height="120" rx="14" fill="#ffffff" stroke="#e2e8f0" stroke-dasharray="6,6"/>
            <text x="720" y="285" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="700" fill="#94a3b8">
              Cytoplasm (Awaiting mRNA from Nucleus)
            </text>
          ` : `
            <!-- mRNA transcript extends into Cytoplasm with triplet codons -->
            <path d="M 460 250 C 510 320, 560 360, 950 360" fill="none" stroke="url(#gene-mrna-grad)" stroke-width="6" stroke-linecap="round"/>
            <text x="930" y="380" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#dc2626">3′ Poly-A</text>

            <!-- Codons on mRNA -->
            <g font-family="monospace" font-size="11" font-weight="700" fill="#991b1b">
              <text x="640" y="375">AUG</text>
              <text x="680" y="375">CAG</text>
              <text x="720" y="375">GCC</text>
              <text x="760" y="375">UAA</text>
            </g>

            <!-- Ribosome Complex (Mission 4) -->
            ${isM4Done ? `
              <ellipse cx="700" cy="275" rx="110" ry="75" fill="url(#gene-ribo-large)" filter="url(#gene-soft-shadow)"/>
              <rect x="635" y="270" width="30" height="40" rx="6" fill="#312e81" opacity="0.6"/>
              <rect x="685" y="270" width="30" height="40" rx="6" fill="#312e81" opacity="0.6"/>
              <rect x="735" y="270" width="30" height="40" rx="6" fill="#312e81" opacity="0.6"/>
              <text x="650" y="295" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#ffffff">E</text>
              <text x="700" y="295" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#ffffff">P</text>
              <text x="750" y="295" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#ffffff">A</text>

              <ellipse cx="700" cy="385" rx="95" ry="40" fill="url(#gene-ribo-small)" filter="url(#gene-soft-shadow)"/>
              <text x="700" y="405" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#ffffff">
                RIBOSOME COMPLEX
              </text>
            ` : ''}

            <!-- Initiator tRNA (Mission 5) -->
            ${isM5Done ? `
              <g transform="translate(685, 235)">
                <path d="M 15 50 L 15 20 Q 5 15, 5 0 Q 25 15, 15 20" fill="none" stroke="#10b981" stroke-width="4" stroke-linecap="round"/>
                <rect x="3" y="48" width="24" height="16" rx="4" fill="#047857"/>
                <text x="15" y="60" text-anchor="middle" font-family="monospace" font-size="9" font-weight="800" fill="#ffffff">UAC</text>
                <circle cx="15" cy="-8" r="14" fill="url(#gene-aa-met)" filter="url(#gene-soft-shadow)"/>
                <text x="15" y="-4" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#ffffff">Met</text>
              </g>
            ` : ''}

            <!-- Polypeptide Chain & Release Factor (Mission 6) -->
            ${isM6Done ? `
              <g id="gene-polypeptide-chain">
                <circle cx="680" cy="180" r="11" fill="url(#gene-aa-chain)" />
                <text x="680" y="184" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#ffffff">Gln</text>
                <line x1="680" y1="180" x2="660" y2="155" stroke="#db2777" stroke-width="3"/>

                <circle cx="660" cy="155" r="11" fill="url(#gene-aa-chain)" />
                <text x="660" y="159" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#ffffff">Ala</text>
                <line x1="660" y1="155" x2="635" y2="140" stroke="#db2777" stroke-width="3"/>

                <circle cx="635" cy="140" r="11" fill="url(#gene-aa-chain)" />
                <text x="635" y="144" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#ffffff">Gly</text>
                <line x1="635" y1="140" x2="605" y2="135" stroke="#db2777" stroke-width="3"/>

                <circle cx="605" cy="135" r="12" fill="url(#gene-aa-met)" />
                <text x="605" y="139" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="800" fill="#ffffff">Met</text>
              </g>

              <g transform="translate(735, 260)" filter="url(#gene-soft-shadow)">
                <polygon points="15,0 30,12 30,38 0,38 0,12" fill="#d946ef"/>
                <text x="15" y="24" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#ffffff">RF</text>
                <text x="15" y="52" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#a21caf">Stop (UAA)</text>
              </g>

              <rect x="580" y="85" width="200" height="24" rx="6" fill="#fdf4ff" stroke="#f0abfc" stroke-width="1"/>
              <text x="680" y="101" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#a21caf">
                Polypeptide Chain Released
              </text>
            ` : ''}
          `}
        </g>

        <!-- ======================================================== -->
        <!-- INTERACTIVE DROP TARGETS (PROGRESSIVE)                   -->
        <!-- ======================================================== -->
        <g id="gene-interactive-drop-targets">
          <!-- Zone 1: Template Strand -->
          ${isDropZoneActive('zone-gene-template') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-gene-template') ? 'is-highlighted' : ''} ${isGhosted('zone-gene-template') ? 'is-ghosted' : ''}"
               data-zone-id="zone-gene-template" tabindex="0" role="button" aria-label="Select Template Strand"
               transform="translate(180, 140)">
              <rect x="0" y="0" width="160" height="46" rx="10" fill="rgba(2, 132, 199, 0.15)" stroke="#0284c7" stroke-width="2" stroke-dasharray="6,4"/>
              <text x="80" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#0369a1">Template (3′➔5′)</text>
            </g>
          ` : ''}

          <!-- Zone 2: RNA Polymerase at Promoter -->
          ${isDropZoneActive('zone-rna-pol') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-rna-pol') ? 'is-highlighted' : ''} ${isGhosted('zone-rna-pol') ? 'is-ghosted' : ''}"
               data-zone-id="zone-rna-pol" tabindex="0" role="button" aria-label="Place RNA Polymerase at Promoter"
               transform="translate(230, 80)">
              <rect x="0" y="0" width="120" height="100" rx="16" fill="rgba(8, 145, 178, 0.15)" stroke="#0891b2" stroke-width="2.5" stroke-dasharray="6,4"/>
              <text x="60" y="48" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#0e7490">RNA POL</text>
              <text x="60" y="66" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#155e75">Promoter</text>
            </g>
          ` : ''}

          <!-- Zone 3: mRNA Transcript -->
          ${isDropZoneActive('zone-mrna-transcript') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-mrna-transcript') ? 'is-highlighted' : ''} ${isGhosted('zone-mrna-transcript') ? 'is-ghosted' : ''}"
               data-zone-id="zone-mrna-transcript" tabindex="0" role="button" aria-label="Build mRNA Transcript"
               transform="translate(360, 160)">
              <rect x="0" y="0" width="110" height="50" rx="12" fill="rgba(220, 38, 38, 0.15)" stroke="#dc2626" stroke-width="2" stroke-dasharray="6,4"/>
              <text x="55" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#b91c1c">mRNA 5′➔3′</text>
            </g>
          ` : ''}

          <!-- Zone 4: Ribosome Complex -->
          ${isDropZoneActive('zone-ribosome-complex') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-ribosome-complex') ? 'is-highlighted' : ''} ${isGhosted('zone-ribosome-complex') ? 'is-ghosted' : ''}"
               data-zone-id="zone-ribosome-complex" tabindex="0" role="button" aria-label="Assemble Ribosome Complex at AUG"
               transform="translate(630, 240)">
              <rect x="0" y="0" width="140" height="130" rx="18" fill="rgba(79, 70, 229, 0.15)" stroke="#4f46e5" stroke-width="2.5" stroke-dasharray="6,4"/>
              <text x="70" y="60" text-anchor="middle" font-family="system-ui, sans-serif" font-size="14" font-weight="800" fill="#4338ca">RIBOSOME</text>
              <text x="70" y="80" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#3730a3">At AUG Codon</text>
            </g>
          ` : ''}

          <!-- Zone 5: tRNA Initiator -->
          ${isDropZoneActive('zone-trna-initiator') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-trna-initiator') ? 'is-highlighted' : ''} ${isGhosted('zone-trna-initiator') ? 'is-ghosted' : ''}"
               data-zone-id="zone-trna-initiator" tabindex="0" role="button" aria-label="Match tRNA Initiator at P-Site"
               transform="translate(680, 225)">
              <rect x="0" y="0" width="44" height="74" rx="8" fill="rgba(5, 150, 105, 0.15)" stroke="#059669" stroke-width="2" stroke-dasharray="5,4"/>
              <text x="22" y="38" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#047857">tRNA</text>
              <text x="22" y="52" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#065f46">UAC</text>
            </g>
          ` : ''}

          <!-- Zone 6: Polypeptide & Release -->
          ${isDropZoneActive('zone-polypeptide-release') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-polypeptide-release') ? 'is-highlighted' : ''} ${isGhosted('zone-polypeptide-release') ? 'is-ghosted' : ''}"
               data-zone-id="zone-polypeptide-release" tabindex="0" role="button" aria-label="Deploy Release Factor at Stop Codon"
               transform="translate(730, 245)">
              <rect x="0" y="0" width="56" height="66" rx="10" fill="rgba(217, 70, 239, 0.15)" stroke="#d946ef" stroke-width="2" stroke-dasharray="5,4"/>
              <text x="28" y="32" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#c026d3">Release</text>
              <text x="28" y="48" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="700" fill="#a21caf">Stop</text>
            </g>
          ` : ''}
        </g>
      </svg>
      `;
    }
  };

  window.BioBridgeGeneVisualLabScene = GeneVisualLabScene;
})();
