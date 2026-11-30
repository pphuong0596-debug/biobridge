/**
 * BioBridge Visual Lab V2 - DNA Replication 2.5D Scientific Scene
 * Step 27E23: DNA Lagging Strand Science Fix
 * - Exactly 3 discrete Okazaki fragments in Mission 4 (each 5′➔3′ with 5′ RNA primer)
 * - Nicks between fragments before ligase
 * - Primers replaced by DNA in Mission 5, then Ligase seals nicks
 * - Mission 4 label: "Lagging Strand — Okazaki Fragments"
 * - After Mission 5 label: "Lagging Strand — Completed"
 * - Safe zoning without overlaps
 */
(function() {
  'use strict';

  var DNAVisualLabScene = {
    render: function(state, config, currentMode) {
      if (!state || !config) return '<div class="v2-scene-error">Scene data unavailable</div>';
      var currentMissionId = state.currentMission || 1;
      var placed = state.placedComponents || {};
      var completedMissions = state.completedMissions || [];
      var isCompleted = state.mode === 'completed' || state.mode === 'reviewOverview' || (completedMissions.length >= 5);
      var hintTier = state.hintTier || 0;

      // Biological State Flags (Progressive Reveal)
      var isM1Done = isCompleted || completedMissions.indexOf(1) !== -1 || placed.helicase;
      var isM2Done = isCompleted || completedMissions.indexOf(2) !== -1 || (placed.tag3p1 && placed.tag5p1 && placed.tag5p2 && placed.tag3p2) || (placed.polarityUpper && placed.polarityLower) || (state.identifiedElements && state.identifiedElements.templates);
      var isM3Done = isCompleted || completedMissions.indexOf(3) !== -1 || (placed.rnaPrimer && placed.dnaPolymerase) || (placed.leadingStrand && placed.dnaPolymerase);
      var isM4Done = isCompleted || completedMissions.indexOf(4) !== -1 || placed.okazakiFragment || (placed.laggingStrand && placed.okazakiFragment);
      var isM5Done = isCompleted || completedMissions.indexOf(5) !== -1 || placed.dnaLigase;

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
      <svg class="v2-scene-svg" viewBox="0 0 1000 540" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="DNA Replication Fork Progressive 2.5D Model">
        <defs>
          <linearGradient id="dna-parent-upper" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#1e3a8a"/>
            <stop offset="60%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
          <linearGradient id="dna-parent-lower" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#1e3a8a"/>
            <stop offset="60%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#1d4ed8"/>
          </linearGradient>
          <linearGradient id="dna-parent-helix" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="100%" stop-color="#334155"/>
          </linearGradient>
          <linearGradient id="dna-leading-strand" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#15803d"/>
            <stop offset="100%" stop-color="#22c55e"/>
          </linearGradient>
          <linearGradient id="dna-okazaki-strand" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#d97706"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </linearGradient>
          <radialGradient id="dna-helicase-grad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#4ade80"/>
            <stop offset="70%" stop-color="#16a34a"/>
            <stop offset="100%" stop-color="#14532d"/>
          </radialGradient>
          <radialGradient id="dna-pol-grad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#60a5fa"/>
            <stop offset="70%" stop-color="#2563eb"/>
            <stop offset="100%" stop-color="#1e40af"/>
          </radialGradient>
          <radialGradient id="dna-ligase-grad" cx="40%" cy="40%" r="60%">
            <stop offset="0%" stop-color="#c084fc"/>
            <stop offset="70%" stop-color="#9333ea"/>
            <stop offset="100%" stop-color="#581c87"/>
          </radialGradient>
          <filter id="dna-soft-shadow" x="-10%" y="-10%" width="130%" height="130%">
            <feDropShadow dx="2" dy="4" stdDeviation="4" flood-color="#0f172a" flood-opacity="0.12" />
          </filter>
        </defs>

        <!-- Background -->
        <rect width="1000" height="540" fill="#f8fafc" rx="16" />
        <g stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4,6">
          <line x1="80" y1="270" x2="920" y2="270" />
          <line x1="600" y1="40" x2="600" y2="500" />
        </g>

        <!-- Top Model Status Watermark -->
        <text x="30" y="38" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#94a3b8" letter-spacing="0.5">
          ${isCompleted ? 'COMPLETE REPLICATION FORK MODEL' : `REPLICATION FORK PROGRESS: MISSION ${currentMissionId} OF 5`}
        </text>

        <!-- ======================================================== -->
        <!-- 1. MISSION 1: CLOSED DUPLEX vs OPENED REPLICATION FORK -->
        <!-- ======================================================== -->
        ${!isM1Done ? `
          <!-- UNOPENED STATE: Entire DNA is a closed double helix -->
          <g id="dna-entire-closed-helix" filter="url(#dna-soft-shadow)">
            <path d="M 80 270 Q 180 200, 280 270 T 480 270 T 680 270 T 880 270" fill="none" stroke="url(#dna-parent-helix)" stroke-width="14" stroke-linecap="round"/>
            <path d="M 80 270 Q 180 340, 280 270 T 480 270 T 680 270 T 880 270" fill="none" stroke="#64748b" stroke-width="12" stroke-linecap="round" opacity="0.85"/>
            <!-- Closed Base Pair Rungs -->
            <g stroke="#94a3b8" stroke-width="4" stroke-linecap="round">
              <line x1="140" y1="235" x2="140" y2="305" />
              <line x1="220" y1="235" x2="220" y2="305" />
              <line x1="340" y1="235" x2="340" y2="305" />
              <line x1="420" y1="235" x2="420" y2="305" />
              <line x1="540" y1="235" x2="540" y2="305" />
              <line x1="620" y1="235" x2="620" y2="305" />
              <line x1="740" y1="235" x2="740" y2="305" />
              <line x1="820" y1="235" x2="820" y2="305" />
            </g>
            <rect x="360" y="325" width="280" height="30" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1"/>
            <text x="500" y="345" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="700" fill="#475569">
              Parental DNA Double Helix (Intact H-Bonds)
            </text>
          </g>
        ` : `
          <!-- OPENED STATE: Left section separated into fork, Right section closed -->
          <!-- Closed Duplex ahead of fork (Right) -->
          <g id="dna-closed-helix-right" filter="url(#dna-soft-shadow)">
            <path d="M 600 270 Q 670 210, 740 270 T 880 270" fill="none" stroke="url(#dna-parent-helix)" stroke-width="12" stroke-linecap="round"/>
            <path d="M 600 270 Q 670 330, 740 270 T 880 270" fill="none" stroke="#64748b" stroke-width="10" stroke-linecap="round" opacity="0.8"/>
            <g stroke="#94a3b8" stroke-width="4" stroke-linecap="round">
              <line x1="640" y1="240" x2="640" y2="300" />
              <line x1="680" y1="230" x2="680" y2="310" />
              <line x1="710" y1="250" x2="710" y2="290" />
              <line x1="770" y1="240" x2="770" y2="300" />
              <line x1="810" y1="230" x2="810" y2="310" />
              <line x1="840" y1="250" x2="840" y2="290" />
            </g>
            <text x="740" y="335" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="600" fill="#64748b">
              Closed Parental Duplex
            </text>
          </g>

          <!-- Upper Separated Template Strand -->
          <g id="dna-upper-template-strand" filter="url(#dna-soft-shadow)">
            <path d="M 120 130 C 260 130, 460 160, 600 270" fill="none" stroke="url(#dna-parent-upper)" stroke-width="12" stroke-linecap="round"/>
            <!-- Exposed template bases -->
            <g stroke="#3b82f6" stroke-width="4" stroke-linecap="round">
              <line x1="180" y1="130" x2="180" y2="155" />
              <line x1="230" y1="130" x2="230" y2="155" />
              <line x1="280" y1="130" x2="280" y2="155" />
              <line x1="330" y1="132" x2="330" y2="157" />
              <line x1="380" y1="136" x2="380" y2="161" />
              <line x1="430" y1="144" x2="430" y2="170" />
              <line x1="480" y1="158" x2="480" y2="186" />
              <line x1="530" y1="180" x2="530" y2="210" />
            </g>
          </g>

          <!-- Lower Separated Template Strand -->
          <g id="dna-lower-template-strand" filter="url(#dna-soft-shadow)">
            <path d="M 120 410 C 260 410, 460 380, 600 270" fill="none" stroke="url(#dna-parent-lower)" stroke-width="12" stroke-linecap="round"/>
            <g stroke="#3b82f6" stroke-width="4" stroke-linecap="round">
              <line x1="180" y1="410" x2="180" y2="385" />
              <line x1="230" y1="410" x2="230" y2="385" />
              <line x1="280" y1="410" x2="280" y2="385" />
              <line x1="330" y1="408" x2="330" y2="383" />
              <line x1="380" y1="404" x2="380" y2="379" />
              <line x1="430" y1="396" x2="430" y2="370" />
              <line x1="480" y1="382" x2="480" y2="354" />
              <line x1="530" y1="360" x2="530" y2="330" />
            </g>
          </g>

          <!-- Helicase at Fork Apex -->
          <g id="dna-helicase-enzyme" transform="translate(565, 230)" filter="url(#dna-soft-shadow)">
            <polygon points="35,0 70,18 70,58 35,76 0,58 0,18" fill="url(#dna-helicase-grad)" stroke="#15803d" stroke-width="2.5"/>
            <circle cx="35" cy="38" r="14" fill="#052e16" opacity="0.4"/>
            <text x="35" y="42" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="800" fill="#ffffff">HELICASE</text>
            <circle cx="20" cy="12" r="3" fill="#fef08a" />
            <circle cx="50" cy="62" r="3" fill="#fef08a" />
          </g>
          ${!isCompleted ? `
            <text x="655" y="258" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">Unwinding ➔</text>
          ` : ''}
        `}

        <!-- ======================================================== -->
        <!-- 2. MISSION 2: TEMPLATE STRAND POLARITY LABELS            -->
        <!-- ======================================================== -->
        <g id="dna-polarity-layer">
          <!-- Upper Left (3') -->
          ${(placed.tag3p1 || isM2Done) ? `
            <g transform="translate(65, 112)" filter="url(#dna-soft-shadow)">
              <rect x="0" y="0" width="44" height="32" rx="7" fill="#1e40af"/>
              <text x="22" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="800" fill="#ffffff">3′</text>
            </g>
          ` : ''}

          <!-- Upper Fork (5') -->
          ${(placed.tag5p1 || isM2Done) ? `
            <g transform="translate(525, 195)" filter="url(#dna-soft-shadow)">
              <rect x="0" y="0" width="40" height="28" rx="6" fill="#1e40af"/>
              <text x="20" y="19" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#ffffff">5′</text>
            </g>
          ` : ''}

          <!-- Lower Left (5') -->
          ${(placed.tag5p2 || isM2Done) ? `
            <g transform="translate(65, 396)" filter="url(#dna-soft-shadow)">
              <rect x="0" y="0" width="44" height="32" rx="7" fill="#7c3aed"/>
              <text x="22" y="22" text-anchor="middle" font-family="system-ui, sans-serif" font-size="15" font-weight="800" fill="#ffffff">5′</text>
            </g>
          ` : ''}

          <!-- Lower Fork (3') -->
          ${(placed.tag3p2 || isM2Done) ? `
            <g transform="translate(525, 315)" filter="url(#dna-soft-shadow)">
              <rect x="0" y="0" width="40" height="28" rx="6" fill="#7c3aed"/>
              <text x="20" y="19" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#ffffff">3′</text>
            </g>
          ` : ''}

          <!-- When Polarity is fully locked: display clear safe-zone direction banners -->
          ${isM2Done ? `
            <!-- Top Safe Zone (y=86): Above upper template (y=130) -->
            <rect x="180" y="86" width="240" height="22" rx="6" fill="#eff6ff" stroke="#bfdbfe" stroke-width="1"/>
            <text x="300" y="101" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#1d4ed8">
              Upper Template (3′ ➔ 5′ into fork)
            </text>

            <!-- Bottom Safe Zone (y=425): Below lower template (y=410) -->
            <rect x="180" y="425" width="240" height="22" rx="6" fill="#f5f3ff" stroke="#ddd6fe" stroke-width="1"/>
            <text x="300" y="440" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#6d28d9">
              Lower Template (5′ ➔ 3′ into fork)
            </text>
          ` : ''}
        </g>

        <!-- ======================================================== -->
        <!-- 3. MISSION 3: LEADING STRAND (CONTINUOUS SYNTHESIS)       -->
        <!-- ======================================================== -->
        <g id="dna-leading-strand-layer">
          ${isM3Done ? `
            <!-- RNA Primer on Upper Strand -->
            <rect x="160" y="158" width="40" height="20" rx="5" fill="#ea580c" filter="url(#dna-soft-shadow)"/>
            <text x="180" y="172" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="800" fill="#ffffff">5′ RNA</text>

            <!-- Continuous Daughter Strand -->
            <path d="M 200 168 C 320 168, 430 188, 520 235" fill="none" stroke="url(#dna-leading-strand)" stroke-width="8" stroke-linecap="round" filter="url(#dna-soft-shadow)"/>
            
            <!-- Complementary H-bonds -->
            <g stroke="#22c55e" stroke-width="2" stroke-dasharray="2,3" opacity="0.85">
              <line x1="280" y1="130" x2="280" y2="168" />
              <line x1="330" y1="132" x2="330" y2="168" />
              <line x1="380" y1="136" x2="380" y2="173" />
              <line x1="430" y1="144" x2="430" y2="184" />
              <line x1="480" y1="158" x2="480" y2="204" />
            </g>

            <polygon points="522,236 508,226 514,242" fill="#15803d" />
            <g transform="translate(528, 230)">
              <rect x="0" y="0" width="34" height="18" rx="4" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
              <text x="17" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#15803d">3′-OH</text>
            </g>

            <!-- DNA Pol III on Leading Strand -->
            <g transform="translate(440, 165)" filter="url(#dna-soft-shadow)">
              <ellipse cx="24" cy="20" rx="26" ry="20" fill="url(#dna-pol-grad)"/>
              <ellipse cx="20" cy="17" rx="13" ry="9" fill="#93c5fd" opacity="0.4"/>
              <text x="24" y="24" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#ffffff">Pol III</text>
            </g>

            <!-- Leading Safe Zone: Below leading daughter strand (y=168) -->
            <rect x="180" y="200" width="220" height="22" rx="6" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
            <text x="290" y="215" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#15803d">
              Leading Strand (5′ ➔ 3′ continuous)
            </text>
          ` : ''}
        </g>

        <!-- ======================================================== -->
        <!-- 4. MISSION 4: LAGGING STRAND & 3 OKAZAKI FRAGMENTS       -->
        <!-- ======================================================== -->
        <g id="dna-lagging-strand-layer">
          ${isM4Done ? `
            <!-- If Mission 5 is completely done, render the unbroken completed lagging strand -->
            ${isM5Done ? `
              <!-- Continuous Sealed Daughter Strand (After Ligase Seals all Nicks) -->
              <path d="M 505 344 C 440 355, 340 373, 140 373" fill="none" stroke="url(#dna-leading-strand)" stroke-width="8" stroke-linecap="round" filter="url(#dna-soft-shadow)"/>
              <polygon points="136,373 146,368 146,378" fill="#15803d" />
              <g transform="translate(98, 364)">
                <rect x="0" y="0" width="32" height="18" rx="4" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
                <text x="16" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#15803d">3′-OH</text>
              </g>
            ` : `
              <!-- BEFORE MISSION 5 COMPLETION: Strictly 3 DISCRETE Okazaki Fragments -->
              <!-- Okazaki Fragment 1 (Leftmost, earliest synthesized) -->
              <g id="dna-frag-1">
                <rect x="230" y="364" width="30" height="18" rx="4" fill="${currentMissionId === 5 ? '#16a34a' : '#ea580c'}" filter="url(#dna-soft-shadow)"/>
                <text x="245" y="377" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#ffffff">${currentMissionId === 5 ? 'DNA' : '5′ RNA'}</text>
                <path d="M 230 373 L 140 373" fill="none" stroke="${currentMissionId === 5 ? 'url(#dna-leading-strand)' : 'url(#dna-okazaki-strand)'}" stroke-width="8" stroke-linecap="round" filter="url(#dna-soft-shadow)"/>
                <polygon points="136,373 146,368 146,378" fill="${currentMissionId === 5 ? '#15803d' : '#d97706'}" />
                <!-- 3'-OH Badge Left of Arrowhead -->
                <g transform="translate(98, 364)">
                  <rect x="0" y="0" width="32" height="18" rx="4" fill="${currentMissionId === 5 ? '#f0fdf4' : '#fffbeb'}" stroke="${currentMissionId === 5 ? '#86efac' : '#fde68a'}" stroke-width="1"/>
                  <text x="16" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="${currentMissionId === 5 ? '#15803d' : '#d97706'}">3′-OH</text>
                </g>
                <!-- Dedicated Label Badge Above Strand -->
                <g transform="translate(142, 340)">
                  <rect x="0" y="0" width="84" height="18" rx="4" fill="#ffffff" fill-opacity="0.95" stroke="#fde68a" stroke-width="1" filter="url(#dna-soft-shadow)"/>
                  <text x="42" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#92400e">Okazaki 1 (5′➔3′)</text>
                </g>
              </g>

              <!-- Nick 1 (Between Fragment 1 and Fragment 2) -->
              <g id="dna-nick-1" transform="translate(268, 373)">
                <circle cx="0" cy="0" r="10" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,3" />
                <text x="0" y="-14" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#dc2626">NICK 1</text>
              </g>

              <!-- Okazaki Fragment 2 (Middle fragment) -->
              <g id="dna-frag-2">
                <rect x="365" y="360" width="30" height="18" rx="4" fill="${currentMissionId === 5 ? '#16a34a' : '#ea580c'}" filter="url(#dna-soft-shadow)"/>
                <text x="380" y="373" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#ffffff">${currentMissionId === 5 ? 'DNA' : '5′ RNA'}</text>
                <path d="M 365 369 L 278 373" fill="none" stroke="${currentMissionId === 5 ? 'url(#dna-leading-strand)' : 'url(#dna-okazaki-strand)'}" stroke-width="8" stroke-linecap="round" filter="url(#dna-soft-shadow)"/>
                <polygon points="274,373 284,368 284,378" fill="${currentMissionId === 5 ? '#15803d' : '#d97706'}" />
                <!-- 3'-OH Badge Directly Under Arrowhead -->
                <g transform="translate(256, 388)">
                  <rect x="0" y="0" width="32" height="18" rx="4" fill="${currentMissionId === 5 ? '#f0fdf4' : '#fffbeb'}" stroke="${currentMissionId === 5 ? '#86efac' : '#fde68a'}" stroke-width="1"/>
                  <text x="16" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="${currentMissionId === 5 ? '#15803d' : '#d97706'}">3′-OH</text>
                </g>
                <!-- Dedicated Label Badge Above Strand -->
                <g transform="translate(284, 338)">
                  <rect x="0" y="0" width="84" height="18" rx="4" fill="#ffffff" fill-opacity="0.95" stroke="#fde68a" stroke-width="1" filter="url(#dna-soft-shadow)"/>
                  <text x="42" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#92400e">Okazaki 2 (5′➔3′)</text>
                </g>
              </g>

              <!-- Nick 2 (Between Fragment 2 and Fragment 3) -->
              <g id="dna-nick-2" transform="translate(405, 362)">
                <circle cx="0" cy="0" r="10" fill="none" stroke="#ef4444" stroke-width="2" stroke-dasharray="3,3" />
                <text x="0" y="-14" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="#dc2626">NICK 2</text>
              </g>

              <!-- Okazaki Fragment 3 (Rightmost, near fork, newest) -->
              <g id="dna-frag-3">
                <rect x="475" y="335" width="30" height="18" rx="4" fill="${currentMissionId === 5 ? '#16a34a' : '#ea580c'}" filter="url(#dna-soft-shadow)"/>
                <text x="490" y="348" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8.5" font-weight="800" fill="#ffffff">${currentMissionId === 5 ? 'DNA' : '5′ RNA'}</text>
                <path d="M 475 344 C 445 352, 430 358, 415 362" fill="none" stroke="${currentMissionId === 5 ? 'url(#dna-leading-strand)' : 'url(#dna-okazaki-strand)'}" stroke-width="8" stroke-linecap="round" filter="url(#dna-soft-shadow)"/>
                <polygon points="411,362 421,357 421,367" fill="${currentMissionId === 5 ? '#15803d' : '#d97706'}" />
                <!-- 3'-OH Badge Directly Under Arrowhead -->
                <g transform="translate(396, 378)">
                  <rect x="0" y="0" width="32" height="18" rx="4" fill="${currentMissionId === 5 ? '#f0fdf4' : '#fffbeb'}" stroke="${currentMissionId === 5 ? '#86efac' : '#fde68a'}" stroke-width="1"/>
                  <text x="16" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9" font-weight="800" fill="${currentMissionId === 5 ? '#15803d' : '#d97706'}">3′-OH</text>
                </g>
                <!-- Dedicated Label Badge Above Strand -->
                <g transform="translate(410, 312)">
                  <rect x="0" y="0" width="84" height="18" rx="4" fill="#ffffff" fill-opacity="0.95" stroke="#fde68a" stroke-width="1" filter="url(#dna-soft-shadow)"/>
                  <text x="42" y="12.5" text-anchor="middle" font-family="system-ui, sans-serif" font-size="8" font-weight="700" fill="#92400e">Okazaki 3 (5′➔3′)</text>
                </g>
              </g>
            `}

            <!-- Central Clear Safe Zone (y=268 to 290): completely separated from Ligase (y=350) and Leading (y=222) -->
            <rect x="180" y="268" width="260" height="22" rx="6" fill="#fffbeb" stroke="#fde68a" stroke-width="1"/>
            <text x="310" y="283" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="700" fill="#b45309">
              ${isM5Done ? 'Lagging Strand — Completed' : 'Lagging Strand — Okazaki Fragments'}
            </text>

            ${currentMissionId === 5 && !isM5Done ? `
              <!-- Mission 5 Scientific Transition Note -->
              <rect x="180" y="295" width="260" height="20" rx="5" fill="#f0fdf4" stroke="#86efac" stroke-width="1"/>
              <text x="310" y="309" text-anchor="middle" font-family="system-ui, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">
                Primers replaced by DNA · Nicks await Ligase
              </text>
            ` : ''}
          ` : ''}
        </g>

        <!-- ======================================================== -->
        <!-- 5. MISSION 5: DNA LIGASE SEALS THE NICKS                  -->
        <!-- ======================================================== -->
        <g id="dna-ligase-layer">
          ${isM5Done ? `
            <!-- DNA Ligase clamped cleanly over Nick 1 (x=245) and Nick 2 (x=375) -->
            <g transform="translate(245, 355)" filter="url(#dna-soft-shadow)">
              <rect x="0" y="0" width="34" height="36" rx="7" fill="url(#dna-ligase-grad)" stroke="#6b21a8" stroke-width="2"/>
              <path d="M 9 18 L 25 18 M 17 9 L 17 27" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
              <text x="17" y="31" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ffffff">LIGASE</text>
            </g>
            <g transform="translate(375, 350)" filter="url(#dna-soft-shadow)">
              <rect x="0" y="0" width="34" height="36" rx="7" fill="url(#dna-ligase-grad)" stroke="#6b21a8" stroke-width="2"/>
              <path d="M 9 18 L 25 18 M 17 9 L 17 27" stroke="#ffffff" stroke-width="2.5" stroke-linecap="round"/>
              <text x="17" y="31" text-anchor="middle" font-size="7.5" font-weight="800" fill="#ffffff">LIGASE</text>
            </g>
          ` : ''}
        </g>

        <!-- ======================================================== -->
        <!-- 6. INTERACTIVE DROP TARGETS (MECHANISM-DRIVEN)            -->
        <!-- ======================================================== -->
        <g id="dna-interactive-drop-targets">
          <!-- Zone 1: Helicase at Replication Fork -->
          ${isDropZoneActive('zone-fork-helicase') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-fork-helicase') ? 'is-highlighted' : ''} ${isGhosted('zone-fork-helicase') ? 'is-ghosted' : ''}"
               data-zone-id="zone-fork-helicase" tabindex="0" role="button" aria-label="Drop Helicase at Replication Fork"
               transform="translate(540, 215)">
              <rect x="0" y="0" width="120" height="110" rx="18" fill="rgba(34, 197, 94, 0.15)" stroke="#16a34a" stroke-width="2.5" stroke-dasharray="6,6" />
              <circle cx="60" cy="55" r="32" fill="rgba(34, 197, 94, 0.25)" />
              <text x="60" y="50" text-anchor="middle" font-family="system-ui, sans-serif" font-size="13" font-weight="800" fill="#15803d">FORK REGION</text>
              <text x="60" y="68" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10.5" font-weight="700" fill="#166534">Place Helicase Here</text>
            </g>
          ` : ''}

          <!-- Zone 2: Upper Left (3') -->
          ${isDropZoneActive('zone-end-upper-left') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-end-upper-left') ? 'is-highlighted' : ''} ${isGhosted('zone-end-upper-left') ? 'is-ghosted' : ''}"
               data-zone-id="zone-end-upper-left" tabindex="0" role="button" aria-label="Label Upper Left End"
               transform="translate(55, 105)">
              <rect x="0" y="0" width="66" height="46" rx="10" fill="rgba(37, 99, 235, 0.15)" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4" />
              <text x="33" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">Drop 3′</text>
            </g>
          ` : ''}

          <!-- Zone 2: Upper Fork (5') -->
          ${isDropZoneActive('zone-end-upper-fork') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-end-upper-fork') ? 'is-highlighted' : ''} ${isGhosted('zone-end-upper-fork') ? 'is-ghosted' : ''}"
               data-zone-id="zone-end-upper-fork" tabindex="0" role="button" aria-label="Label Upper Fork End"
               transform="translate(515, 185)">
              <rect x="0" y="0" width="64" height="42" rx="10" fill="rgba(37, 99, 235, 0.15)" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,4" />
              <text x="32" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">Drop 5′</text>
            </g>
          ` : ''}

          <!-- Zone 2: Lower Left (5') -->
          ${isDropZoneActive('zone-end-lower-left') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-end-lower-left') ? 'is-highlighted' : ''} ${isGhosted('zone-end-lower-left') ? 'is-ghosted' : ''}"
               data-zone-id="zone-end-lower-left" tabindex="0" role="button" aria-label="Label Lower Left End"
               transform="translate(55, 390)">
              <rect x="0" y="0" width="66" height="46" rx="10" fill="rgba(124, 58, 237, 0.15)" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,4" />
              <text x="33" y="28" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#6d28d9">Drop 5′</text>
            </g>
          ` : ''}

          <!-- Zone 2: Lower Fork (3') -->
          ${isDropZoneActive('zone-end-lower-fork') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-end-lower-fork') ? 'is-highlighted' : ''} ${isGhosted('zone-end-lower-fork') ? 'is-ghosted' : ''}"
               data-zone-id="zone-end-lower-fork" tabindex="0" role="button" aria-label="Label Lower Fork End"
               transform="translate(515, 305)">
              <rect x="0" y="0" width="64" height="42" rx="10" fill="rgba(124, 58, 237, 0.15)" stroke="#7c3aed" stroke-width="2" stroke-dasharray="5,4" />
              <text x="32" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#6d28d9">Drop 3′</text>
            </g>
          ` : ''}

          <!-- Zone 3: RNA Primer on Leading Strand -->
          ${isDropZoneActive('zone-leading-primer') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-leading-primer') ? 'is-highlighted' : ''} ${isGhosted('zone-leading-primer') ? 'is-ghosted' : ''}"
               data-zone-id="zone-leading-primer" tabindex="0" role="button" aria-label="Place RNA Primer for Leading Strand"
               transform="translate(145, 145)">
              <rect x="0" y="0" width="75" height="44" rx="10" fill="rgba(234, 88, 12, 0.15)" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,4" />
              <text x="37" y="27" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#c2410c">RNA Primer</text>
            </g>
          ` : ''}

          <!-- Zone 3: DNA Polymerase III on Leading Strand -->
          ${isDropZoneActive('zone-leading-pol') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-leading-pol') ? 'is-highlighted' : ''} ${isGhosted('zone-leading-pol') ? 'is-ghosted' : ''}"
               data-zone-id="zone-leading-pol" tabindex="0" role="button" aria-label="Position DNA Polymerase III at 3'-OH"
               transform="translate(420, 150)">
              <rect x="0" y="0" width="95" height="50" rx="12" fill="rgba(2, 132, 199, 0.15)" stroke="#0284c7" stroke-width="2" stroke-dasharray="5,4" />
              <text x="47" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#0369a1">DNA Pol III</text>
            </g>
          ` : ''}

          <!-- Zone 4: Lagging RNA Primers -->
          ${isDropZoneActive('zone-lagging-primers') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-lagging-primers') ? 'is-highlighted' : ''} ${isGhosted('zone-lagging-primers') ? 'is-ghosted' : ''}"
               data-zone-id="zone-lagging-primers" tabindex="0" role="button" aria-label="Place RNA Primers for Lagging Strand"
               transform="translate(460, 310)">
              <rect x="0" y="0" width="80" height="44" rx="8" fill="rgba(234, 88, 12, 0.15)" stroke="#ea580c" stroke-width="2" stroke-dasharray="5,4" />
              <text x="40" y="27" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#c2410c">RNA Primers</text>
            </g>
          ` : ''}

          <!-- Zone 4: Okazaki Fragments -->
          ${isDropZoneActive('zone-okazaki-fragments') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-okazaki-fragments') ? 'is-highlighted' : ''} ${isGhosted('zone-okazaki-fragments') ? 'is-ghosted' : ''}"
               data-zone-id="zone-okazaki-fragments" tabindex="0" role="button" aria-label="Synthesize Okazaki Fragments"
               transform="translate(210, 345)">
              <rect x="0" y="0" width="180" height="50" rx="10" fill="rgba(217, 119, 6, 0.15)" stroke="#d97706" stroke-width="2" stroke-dasharray="6,4" />
              <text x="90" y="30" text-anchor="middle" font-family="system-ui, sans-serif" font-size="11" font-weight="800" fill="#b45309">3 Okazaki Fragments</text>
            </g>
          ` : ''}

          <!-- Zone 5: DNA Ligase Seal at Nicks -->
          ${isDropZoneActive('zone-ligase-seal') ? `
            <g class="v2-drop-zone ${isHighlighted('zone-ligase-seal') ? 'is-highlighted' : ''} ${isGhosted('zone-ligase-seal') ? 'is-ghosted' : ''}"
               data-zone-id="zone-ligase-seal" tabindex="0" role="button" aria-label="Deploy DNA Ligase to Seal Nicks"
               transform="translate(230, 340)">
              <rect x="0" y="0" width="190" height="55" rx="12" fill="rgba(147, 51, 234, 0.15)" stroke="#9333ea" stroke-width="2.5" stroke-dasharray="6,4" />
              <text x="95" y="26" text-anchor="middle" font-family="system-ui, sans-serif" font-size="12" font-weight="800" fill="#7e22ce">DNA LIGASE TARGET</text>
              <text x="95" y="44" text-anchor="middle" font-family="system-ui, sans-serif" font-size="10" font-weight="700" fill="#6b21a8">Seal Nicks Between Okazaki Fragments</text>
            </g>
          ` : ''}
        </g>
      </svg>
      `;
    }
  };

  window.BioBridgeDNAVisualLabScene = DNAVisualLabScene;
})();