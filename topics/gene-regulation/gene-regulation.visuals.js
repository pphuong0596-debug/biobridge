// ==========================================================================
// BIOBRIDGE — TOPIC 6: GENE REGULATION (ĐIỀU HÒA BIỂU HIỆN GENE)
// COMPREHENSIVE 2.5D VISUAL ENGINE
// Includes: Hero Visual, Stage 3 Operon Architecture, Stage 4 OFF/ON Mechanism, BioLexicon 14 Term Models
// Science Alignment: SGK Sinh học 12 — Bài 3: Điều hòa biểu hiện gene (pp. 18–22)
// ==========================================================================

(function() {
  'use strict';

  var TOPIC_ID = 'gene-regulation';
  var currentStage4State = 'off'; // 'off' or 'on'

  function getLearningMode() {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      var m = window.BioBridgeState.getLearningMode();
      if (m) return m.toLowerCase();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return (window.PlatformPreferencesStore.getLearningMode() || '').toLowerCase();
    }
    if (typeof window !== 'undefined' && window.LearningModeEngine && typeof window.LearningModeEngine.getCurrentMode === 'function') {
      return window.LearningModeEngine.getCurrentMode();
    }
    return 'scaffold';
  }

  // ==========================================================================
  // 1. TOPIC HERO VISUAL (Landing Page)
  // ==========================================================================
  function renderHeroVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    return `
      <svg viewBox="0 0 320 200" width="100%" height="auto" style="display:block; max-width:300px; margin:0 auto;" role="img" aria-label="Lac Operon Hero Visual">
        <defs>
          <linearGradient id="heroGeneI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C084FC"/>
            <stop offset="100%" stop-color="#7E22CE"/>
          </linearGradient>
          <linearGradient id="heroPromoter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="100%" stop-color="#2563EB"/>
          </linearGradient>
          <linearGradient id="heroOperator" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="100%" stop-color="#D97706"/>
          </linearGradient>
          <linearGradient id="heroGenes" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399"/>
            <stop offset="100%" stop-color="#059669"/>
          </linearGradient>
          <linearGradient id="heroRepressor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F87171"/>
            <stop offset="100%" stop-color="#DC2626"/>
          </linearGradient>
          <filter id="heroDrop" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="4" stdDeviation="4" flood-color="#0F172A" flood-opacity="0.15"/>
          </filter>
        </defs>

        <!-- Bacterial DNA Strand Base -->
        <rect x="10" y="110" width="300" height="16" rx="4" fill="#E2E8F0" stroke="#CBD5E1" stroke-width="1.5"/>

        <!-- Regulatory Gene lacI (Outside Operon) -->
        <g transform="translate(18, 102)" filter="url(#heroDrop)">
          <rect x="0" y="0" width="55" height="32" rx="6" fill="url(#heroGeneI)"/>
          <text x="27.5" y="16" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">lacI</text>
          <text x="27.5" y="27" text-anchor="middle" font-size="7.5" font-weight="700" fill="#F3E8FF">Regulator</text>
        </g>

        <!-- Spacer Divider -->
        <line x1="82" y1="95" x2="82" y2="140" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="3,3"/>

        <!-- lac Operon Bracket -->
        <path d="M92,85 L92,80 L205,80 L302,80 L302,85" fill="none" stroke="#0F8B8D" stroke-width="2"/>
        <text x="197" y="75" text-anchor="middle" font-size="9" font-weight="900" fill="#0F8B8D">lac OPERON</text>

        <!-- Promoter (P) -->
        <g transform="translate(90, 102)" filter="url(#heroDrop)">
          <rect x="0" y="0" width="35" height="32" rx="5" fill="url(#heroPromoter)"/>
          <text x="17.5" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">P</text>
          <text x="17.5" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#DBEAFE">Promoter</text>
        </g>

        <!-- Operator (O) -->
        <g transform="translate(130, 102)" filter="url(#heroDrop)">
          <rect x="0" y="0" width="35" height="32" rx="5" fill="url(#heroOperator)"/>
          <text x="17.5" y="16" text-anchor="middle" font-size="11" font-weight="900" fill="#FFFFFF">O</text>
          <text x="17.5" y="26" text-anchor="middle" font-size="7" font-weight="700" fill="#FEF3C7">Switch</text>
        </g>

        <!-- Structural Genes (lacZ, lacY, lacA) -->
        <g transform="translate(170, 102)" filter="url(#heroDrop)">
          <rect x="0" y="0" width="42" height="32" rx="5" fill="url(#heroGenes)"/>
          <text x="21" y="20" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">lacZ</text>
        </g>
        <g transform="translate(216, 102)" filter="url(#heroDrop)">
          <rect x="0" y="0" width="42" height="32" rx="5" fill="url(#heroGenes)"/>
          <text x="21" y="20" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">lacY</text>
        </g>
        <g transform="translate(262, 102)" filter="url(#heroDrop)">
          <rect x="0" y="0" width="42" height="32" rx="5" fill="url(#heroGenes)"/>
          <text x="21" y="20" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">lacA</text>
        </g>

        <!-- Active Repressor docking onto Operator -->
        <g transform="translate(133, 40)" filter="url(#heroDrop)">
          <path d="M0,8 C0,0 28,0 28,8 L28,26 C28,34 0,34 0,26 Z" fill="url(#heroRepressor)"/>
          <text x="14" y="18" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">REPRESSOR</text>
          <line x1="14" y1="34" x2="14" y2="58" stroke="#DC2626" stroke-width="2" stroke-dasharray="3,2"/>
        </g>

        <!-- Bottom Status -->
        <text x="160" y="165" text-anchor="middle" font-size="10" font-weight="800" fill="#475569">
          ${isImmersion ? 'E. coli lac Operon · Molecular On/Off Switch' : 'Operon Lac ở vi khuẩn E. coli · Công tắc phân tử Bật/Tắt'}
        </text>
      </svg>
    `;
  }

  // ==========================================================================
  // 1B. STAGE 1 DISCOVER VISUAL MODEL (3D Biological E. coli Operon System)
  // ==========================================================================
  function renderDiscoverVisual() {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';
    var showVi = !isImmersion;

    return `
      <svg viewBox="0 0 340 220" width="100%" height="auto" style="display:block; max-width:320px; margin:0 auto;" role="img" aria-label="E. coli lac Operon Diagnostic Model">
        <defs>
          <linearGradient id="discCellBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#F0FDFA"/>
            <stop offset="100%" stop-color="#CCFBF1"/>
          </linearGradient>
          <linearGradient id="discDnaTrack" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stop-color="#CBD5E1"/>
            <stop offset="50%" stop-color="#94A3B8"/>
            <stop offset="100%" stop-color="#CBD5E1"/>
          </linearGradient>
          <linearGradient id="discLacI" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#C084FC"/>
            <stop offset="50%" stop-color="#9333EA"/>
            <stop offset="100%" stop-color="#6B21A8"/>
          </linearGradient>
          <linearGradient id="discPromoter" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60A5FA"/>
            <stop offset="50%" stop-color="#2563EB"/>
            <stop offset="100%" stop-color="#1D4ED8"/>
          </linearGradient>
          <linearGradient id="discOperator" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#FBBF24"/>
            <stop offset="50%" stop-color="#D97706"/>
            <stop offset="100%" stop-color="#B45309"/>
          </linearGradient>
          <linearGradient id="discLacZ" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#34D399"/>
            <stop offset="100%" stop-color="#047857"/>
          </linearGradient>
          <linearGradient id="discLacY" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#2DD4BF"/>
            <stop offset="100%" stop-color="#0F766E"/>
          </linearGradient>
          <linearGradient id="discLacA" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#38BDF8"/>
            <stop offset="100%" stop-color="#0369A1"/>
          </linearGradient>
          <radialGradient id="discRepSphere" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#F87171"/>
            <stop offset="60%" stop-color="#DC2626"/>
            <stop offset="100%" stop-color="#7F1D1D"/>
          </radialGradient>
          <radialGradient id="discLactoseGlu" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FDE047"/>
            <stop offset="60%" stop-color="#F59E0B"/>
            <stop offset="100%" stop-color="#B45309"/>
          </radialGradient>
          <radialGradient id="discLactoseGal" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#FDBA74"/>
            <stop offset="60%" stop-color="#EA580C"/>
            <stop offset="100%" stop-color="#9A3412"/>
          </radialGradient>
          <filter id="disc3dShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#0F172A" flood-opacity="0.2"/>
          </filter>
        </defs>

        <!-- Outer Frame -->
        <rect x="4" y="4" width="332" height="212" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

        <!-- Bacterial Cell Body (E. coli capsule) -->
        <rect x="12" y="12" width="316" height="196" rx="22" fill="url(#discCellBg)" stroke="#0D9488" stroke-width="2" filter="url(#disc3dShadow)"/>

        <!-- Cell Wall Label Banner -->
        <rect x="22" y="18" width="296" height="18" rx="8" fill="#FFFFFF" stroke="#99F6E4" stroke-width="1"/>
        <text x="170" y="30" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0F766E" letter-spacing="0.4">
          E. COLI CELL · ${isImmersion ? 'lac OPERON DUAL-STATE REGULATION' : 'ĐIỀU HÒA OPERON LAC'}
        </text>

        <!-- Extracellular Lactose molecules (Disaccharide Inducers) -->
        <g transform="translate(230, 42)" filter="url(#disc3dShadow)">
          <circle cx="10" cy="10" r="8" fill="url(#discLactoseGlu)"/>
          <text x="10" y="13" text-anchor="middle" font-size="6" font-weight="900" fill="#78350F">Glu</text>
          <circle cx="24" cy="10" r="8" fill="url(#discLactoseGal)"/>
          <text x="24" y="13" text-anchor="middle" font-size="6" font-weight="900" fill="#FFFFFF">Gal</text>
          <line x1="16" y1="10" x2="18" y2="10" stroke="#78350F" stroke-width="1.5"/>
          <text x="17" y="27" text-anchor="middle" font-size="7" font-weight="800" fill="#B45309">
            ${isImmersion ? 'Lactose (Inducer)' : 'Lactose (Cảm ứng)'}
          </text>
        </g>

        <!-- Regulatory Gene lacI Outside Operon Callout -->
        <g transform="translate(22, 46)">
          <rect x="0" y="0" width="85" height="42" rx="6" fill="#FAF5FF" stroke="#C084FC" stroke-width="1.2"/>
          <text x="42.5" y="14" text-anchor="middle" font-size="8" font-weight="900" fill="#6B21A8">
            ${isImmersion ? 'REGULATORY GENE' : 'GENE ĐIỀU HÒA'}
          </text>
          <text x="42.5" y="26" text-anchor="middle" font-size="9" font-weight="900" fill="#9333EA">lacI</text>
          <text x="42.5" y="37" text-anchor="middle" font-size="6.5" font-weight="700" fill="#7E22CE">
            ${isImmersion ? 'Constitutive (Always ON)' : 'Phiên mã liên tục'}
          </text>
        </g>

        <!-- Arrow from lacI to Repressor -->
        <path d="M65,90 L65,108 L110,108" fill="none" stroke="#9333EA" stroke-width="1.5" stroke-dasharray="3,2"/>

        <!-- Repressor Protein Tetramer Complex -->
        <g transform="translate(108, 92)" filter="url(#disc3dShadow)">
          <circle cx="12" cy="12" r="9" fill="url(#discRepSphere)"/>
          <circle cx="26" cy="12" r="9" fill="url(#discRepSphere)"/>
          <circle cx="19" cy="22" r="9" fill="url(#discRepSphere)"/>
          <text x="19" y="17" text-anchor="middle" font-size="7" font-weight="900" fill="#FFFFFF">Repressor</text>
          <text x="19" y="37" text-anchor="middle" font-size="6.5" font-weight="800" fill="#991B1B">
            ${isImmersion ? 'Active Tetramer' : 'Protein ức chế'}
          </text>
        </g>

        <!-- Bacterial DNA Chromosome Segment (Track) -->
        <rect x="22" y="142" width="296" height="10" rx="3" fill="url(#discDnaTrack)"/>

        <!-- Gene lacI on DNA track (Purple) -->
        <g transform="translate(26, 131)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="46" height="24" rx="4" fill="url(#discLacI)" stroke="#581C87" stroke-width="1"/>
          <text x="23" y="15" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">lacI</text>
        </g>

        <!-- Independent Divider Line -->
        <line x1="77" y1="126" x2="77" y2="162" stroke="#64748B" stroke-width="1.5" stroke-dasharray="2,2"/>
        <text x="77" y="172" text-anchor="middle" font-size="6" font-weight="800" fill="#64748B">
          ${isImmersion ? 'OUTSIDE OPERON' : 'NGOÀI OPERON'}
        </text>

        <!-- lac Operon Bracket -->
        <path d="M84,124 L84,118 L196,118 L312,118 L312,124" fill="none" stroke="#0F766E" stroke-width="1.8"/>
        <text x="198" y="114" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0F766E" letter-spacing="0.5">
          lac OPERON ${isImmersion ? 'PROPER' : '(CỤM GENE)'}
        </text>

        <!-- Promoter (P) on DNA -->
        <g transform="translate(84, 131)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="34" height="24" rx="4" fill="url(#discPromoter)" stroke="#1E3A8A" stroke-width="1"/>
          <text x="17" y="13" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">P</text>
          <text x="17" y="21" text-anchor="middle" font-size="6" font-weight="700" fill="#DBEAFE">Promoter</text>
        </g>

        <!-- Operator (O) on DNA (Switch) -->
        <g transform="translate(122, 131)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="34" height="24" rx="4" fill="url(#discOperator)" stroke="#78350F" stroke-width="1"/>
          <text x="17" y="13" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">O</text>
          <text x="17" y="21" text-anchor="middle" font-size="6" font-weight="700" fill="#FEF3C7">Operator</text>
        </g>

        <!-- Structural Genes on DNA -->
        <g transform="translate(160, 131)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="46" height="24" rx="4" fill="url(#discLacZ)" stroke="#064E3B" stroke-width="1"/>
          <text x="23" y="13" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">lacZ</text>
          <text x="23" y="21" text-anchor="middle" font-size="5.5" font-weight="700" fill="#D1FAE5">β-Gal</text>
        </g>

        <g transform="translate(210, 131)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="46" height="24" rx="4" fill="url(#discLacY)" stroke="#134E4A" stroke-width="1"/>
          <text x="23" y="13" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">lacY</text>
          <text x="23" y="21" text-anchor="middle" font-size="5.5" font-weight="700" fill="#CCFBF1">Permease</text>
        </g>

        <g transform="translate(260, 131)" filter="url(#disc3dShadow)">
          <rect x="0" y="0" width="50" height="24" rx="4" fill="url(#discLacA)" stroke="#0C4A6E" stroke-width="1"/>
          <text x="25" y="13" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">lacA</text>
          <text x="25" y="21" text-anchor="middle" font-size="5.5" font-weight="700" fill="#E0F2FE">Transacetylase</text>
        </g>

        <!-- Repressor Binding Guide Line to Operator -->
        <path d="M136,115 L136,128" fill="none" stroke="#DC2626" stroke-width="1.8" stroke-dasharray="2,2"/>
        <polygon points="133,127 136,131 139,127" fill="#DC2626"/>

        <!-- Bottom Informational Bar -->
        <rect x="22" y="180" width="296" height="22" rx="6" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="1"/>
        <text x="170" y="194" text-anchor="middle" font-size="7.5" font-weight="800" fill="#334155">
          ${isImmersion ? 'OFF: Repressor docks O · ON: Lactose inactives Repressor -> RNA Pol glides' : 'TẮT: Protein ức chế bám O · BẬT: Lactose bất hoạt Repressor -> Phiên mã mở'}
        </text>
      </svg>
    `;
  }

  // ==========================================================================
  // 2. STAGE 3: OPERON LAC ARCHITECTURE (CẤU TRÚC OPERON LAC)
  // ==========================================================================
  function renderStage3Visual(topicId) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';
    var isBridge = mode === 'bridge';

    return `
      <div class="operon-architecture-wrap card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:16px; flex-wrap:wrap; gap:10px;">
          <div>
            <span class="badge" style="background:#E0F2FE; color:#0369A1; border:1px solid #BAE6FD; font-weight:800; font-size:11px; padding:4px 10px; border-radius:12px;">
              SGK SINH HỌC 12 · MỤC 1 & 2
            </span>
            <h3 style="font-size:18px; font-weight:800; color:#0F172A; margin:6px 0 2px;">
              ${isImmersion ? 'Structural Architecture of the lac Operon' : 'Cấu trúc hoàn chỉnh của Operon Lac và Gene điều hòa lacI'}
            </h3>
            ${!isImmersion ? `<div style="font-size:13px; color:#475569;">Quy tắc cốt lõi: Gene điều hòa lacI nằm ngoài cấu trúc của operon lac.</div>` : ''}
          </div>
          <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:8px; padding:6px 12px; font-size:12px; font-weight:700; color:#DC2626;">
            🛡️ ${isImmersion ? 'CONSTITUTIONAL SCIENCE RULE: lacI is OUTSIDE the operon' : 'QUY TẮC BẤT BIẾN: lacI KHÔNG thuộc operon lac'}
          </div>
        </div>

        <!-- 2.5D Interactive SVG Genetic Map -->
        <svg viewBox="0 0 920 300" width="100%" height="auto" style="display:block; margin:0 auto; max-width:900px;" role="img" aria-label="lac Operon Architecture Detailed Diagram">
          <defs>
            <linearGradient id="dnaTrack" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stop-color="#E2E8F0"/>
              <stop offset="50%" stop-color="#CBD5E1"/>
              <stop offset="100%" stop-color="#E2E8F0"/>
            </linearGradient>

            <linearGradient id="gradLacI" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#C084FC"/>
              <stop offset="100%" stop-color="#7E22CE"/>
            </linearGradient>

            <linearGradient id="gradPromoter" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#60A5FA"/>
              <stop offset="100%" stop-color="#1D4ED8"/>
            </linearGradient>

            <linearGradient id="gradOperator" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FBBF24"/>
              <stop offset="100%" stop-color="#D97706"/>
            </linearGradient>

            <linearGradient id="gradLacZ" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#34D399"/>
              <stop offset="100%" stop-color="#047857"/>
            </linearGradient>

            <linearGradient id="gradLacY" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#2DD4BF"/>
              <stop offset="100%" stop-color="#0F766E"/>
            </linearGradient>

            <linearGradient id="gradLacA" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#0369A1"/>
            </linearGradient>

            <filter id="boxShadow" x="-10%" y="-10%" width="120%" height="120%">
              <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#0F172A" flood-opacity="0.12"/>
            </filter>
          </defs>

          <!-- Outer Container Box -->
          <rect x="5" y="5" width="910" height="290" rx="14" fill="#F8FAFC" stroke="#E2E8F0" stroke-width="1.5"/>

          <!-- 1. REGION A: REGULATORY GENE lacI (OUTSIDE OPERON) -->
          <rect x="25" y="25" width="220" height="250" rx="12" fill="#FAF5FF" stroke="#E9D5FF" stroke-width="1.8"/>
          <text x="135" y="48" text-anchor="middle" font-size="12" font-weight="900" fill="#6B21A8" letter-spacing="0.5">
            ${isImmersion ? 'REGULATORY GENE (OUTSIDE)' : 'GENE ĐIỀU HÒA (NGOÀI OPERON)'}
          </text>
          <text x="135" y="65" text-anchor="middle" font-size="9.5" fill="#7E22CE">
            ${isImmersion ? 'Has independent promoter · Constitutively active' : 'Có promoter riêng · Phiên mã liên tục'}
          </text>

          <!-- Promoter P_i of lacI -->
          <g transform="translate(45, 120)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="50" height="52" rx="8" fill="#A855F7" stroke="#7E22CE" stroke-width="1.5"/>
            <text x="25" y="24" text-anchor="middle" font-size="12" font-weight="900" fill="#FFFFFF">P_i</text>
            <text x="25" y="40" text-anchor="middle" font-size="8" font-weight="800" fill="#F3E8FF">Promoter</text>
          </g>

          <!-- lacI Coding Sequence -->
          <g transform="translate(105, 115)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="120" height="62" rx="8" fill="url(#gradLacI)" stroke="#6B21A8" stroke-width="1.5"/>
            <text x="60" y="26" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacI</text>
            <text x="60" y="42" text-anchor="middle" font-size="8.5" font-weight="800" fill="#F3E8FF">
              ${isImmersion ? 'Codes for Repressor' : 'Mã hóa Protein ức chế'}
            </text>
            <text x="60" y="54" text-anchor="middle" font-size="7.5" fill="#E9D5FF">
              ${isImmersion ? 'Active Tetramer' : 'Dạng 4 tiểu phần'}
            </text>
          </g>

          <!-- 2. REGION B: lac OPERON PROPER -->
          <rect x="270" y="25" width="625" height="250" rx="12" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="1.8"/>
          <text x="582" y="48" text-anchor="middle" font-size="13" font-weight="900" fill="#065F46" letter-spacing="1">
            ${isImmersion ? 'lac OPERON PROPER (FUNCTIONAL UNIT)' : 'CẤU TRÚC OPERON LAC (CỤM GENE CHỨC NĂNG)'}
          </text>
          <text x="582" y="65" text-anchor="middle" font-size="9.5" fill="#047857">
            ${isImmersion ? 'Single Promoter · Single Operator Switch · Polycistronic mRNA' : 'Chung 1 Promoter · Chung 1 Operator · Tạo 1 phân tử mRNA chung'}
          </text>

          <!-- DNA Backbone -->
          <rect x="285" y="138" width="595" height="16" rx="4" fill="url(#dnaTrack)" stroke="#94A3B8" stroke-width="1.5"/>

          <!-- Promoter (P) -->
          <g transform="translate(295, 115)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="85" height="62" rx="8" fill="url(#gradPromoter)" stroke="#1E40AF" stroke-width="1.5"/>
            <text x="42.5" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">P</text>
            <text x="42.5" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#DBEAFE">PROMOTER</text>
            <text x="42.5" y="53" text-anchor="middle" font-size="8" fill="#BFDBFE">
              ${isImmersion ? 'RNA Pol Binds' : 'RNA Pol bám'}
            </text>
          </g>

          <!-- Operator (O) -->
          <g transform="translate(390, 115)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="85" height="62" rx="8" fill="url(#gradOperator)" stroke="#B45309" stroke-width="1.5"/>
            <text x="42.5" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">O</text>
            <text x="42.5" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#FEF3C7">OPERATOR</text>
            <text x="42.5" y="53" text-anchor="middle" font-size="8" fill="#FDE68A">
              ${isImmersion ? 'On/Off Switch' : 'Vị trí bám Repressor'}
            </text>
          </g>

          <!-- Structural Gene 1: lacZ -->
          <g transform="translate(485, 115)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="125" height="62" rx="8" fill="url(#gradLacZ)" stroke="#065F46" stroke-width="1.5"/>
            <text x="62.5" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacZ</text>
            <text x="62.5" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#D1FAE5">β-GALACTOSIDASE</text>
            <text x="62.5" y="53" text-anchor="middle" font-size="8" fill="#A7F3D0">
              ${isImmersion ? 'Hydrolyzes Lactose' : 'Thủy phân lactose'}
            </text>
          </g>

          <!-- Structural Gene 2: lacY -->
          <g transform="translate(620, 115)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="125" height="62" rx="8" fill="url(#gradLacY)" stroke="#115E59" stroke-width="1.5"/>
            <text x="62.5" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacY</text>
            <text x="62.5" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#CCFBF1">PERMEASE</text>
            <text x="62.5" y="53" text-anchor="middle" font-size="8" fill="#99F6E4">
              ${isImmersion ? 'Transports Lactose' : 'Bơm vận chuyển lactose'}
            </text>
          </g>

          <!-- Structural Gene 3: lacA -->
          <g transform="translate(755, 115)" filter="url(#boxShadow)">
            <rect x="0" y="0" width="125" height="62" rx="8" fill="url(#gradLacA)" stroke="#075985" stroke-width="1.5"/>
            <text x="62.5" y="24" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">lacA</text>
            <text x="62.5" y="40" text-anchor="middle" font-size="9" font-weight="800" fill="#E0F2FE">TRANSACETYLASE</text>
            <text x="62.5" y="53" text-anchor="middle" font-size="8" fill="#BAE6FD">
              ${isImmersion ? 'Transfers Acetyl' : 'Chuyển nhóm acetyl'}
            </text>
          </g>

          <!-- Polycistronic mRNA Bracket Indicator -->
          <path d="M495,200 L495,215 L685,215 L870,215 L870,200" fill="none" stroke="#059669" stroke-width="2" stroke-dasharray="4,4"/>
          <text x="682" y="235" text-anchor="middle" font-size="11" font-weight="900" fill="#047857">
            ${isImmersion ? 'Transcribed as a SINGLE Polycistronic mRNA molecule (lacZ–lacY–lacA)' : 'Cùng được phiên mã thành MỘT phân tử mARN đa cistron chung'}
          </text>
        </svg>

        <!-- Summary Cards Grid -->
        <div style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin-top:20px;">
          <div style="background:#FAF5FF; border:1px solid #E9D5FF; border-radius:10px; padding:14px;">
            <div style="font-size:12px; font-weight:800; color:#7E22CE; text-transform:uppercase; margin-bottom:4px;">
              ${isImmersion ? '1. Regulatory Gene (lacI)' : '1. Gene điều hòa (lacI)'}
            </div>
            <p style="font-size:13px; color:#4B5563; line-height:1.5; margin:0;">
              ${isImmersion ?
                'Possesses its own promoter (P_i) and operates continuously (constitutively) independent of lactose levels, producing the allosteric repressor protein.' :
                'Nằm phía trước operon lac, có promoter riêng và liên tục phiên mã tạo ra protein ức chế bất kể môi trường có hay không có lactose.'
              }
            </p>
          </div>

          <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:10px; padding:14px;">
            <div style="font-size:12px; font-weight:800; color:#047857; text-transform:uppercase; margin-bottom:4px;">
              ${isImmersion ? '2. Structural Genes Unit (P - O - Z - Y - A)' : '2. Cụm Operon Lac (P - O - Z - Y - A)'}
            </div>
            <p style="font-size:13px; color:#4B5563; line-height:1.5; margin:0;">
              ${isImmersion ?
                'All three structural genes share one promoter and one operator switch, ensuring that β-galactosidase, permease, and transacetylase are synthesized in equimolar coordination.' :
                'Cả ba gene cấu trúc lacZ, lacY, lacA dùng chung một vùng khởi động P và công tắc O, bảo đảm các enzyme phân giải lactose được tổng hợp đồng bộ cùng lúc.'
              }
            </p>
          </div>
        </div>
      </div>
    `;
  }

  // ==========================================================================
  // 3. STAGE 4: OFF / ON REGULATION MECHANISM (CƠ CHẾ ĐÓNG / MỞ OPERON)
  // ==========================================================================
  function renderStage4Visual(topicId) {
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    return `
      <div class="operon-mechanism-interactive card" style="background:#FFFFFF; border:1px solid #CBD5E1; border-radius:16px; padding:24px; box-shadow:0 4px 16px rgba(0,0,0,0.04);">
        <!-- Interactive State Toggle Bar -->
        <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:18px; flex-wrap:wrap; gap:12px; border-bottom:1px solid #E2E8F0; padding-bottom:16px;">
          <div>
            <div style="font-size:11px; font-weight:800; color:#0EA5E9; text-transform:uppercase; letter-spacing:0.5px;">
              ${isImmersion ? 'MOLECULAR DUAL-STATE SWITCH' : 'CƠ CHẾ ĐIỀU HÒA 2 TRẠNG THÁI'}
            </div>
            <h3 style="font-size:18px; font-weight:800; color:#1E293B; margin:4px 0 0;">
              ${isImmersion ? 'Compare: Lactose Absent (OFF) vs Lactose Present (ON)' : 'So sánh: Môi trường Không có Lactose (TẮT) vs Có Lactose (BẬT)'}
            </h3>
          </div>

          <!-- Switcher Buttons -->
          <div style="display:flex; gap:8px; background:#F1F5F9; padding:4px; border-radius:10px;">
            <button type="button" id="btn-toggle-lac-off" class="btn-lac-state-toggle ${currentStage4State === 'off' ? 'active' : ''}" style="padding:8px 16px; border-radius:8px; border:none; font-weight:800; font-size:12px; cursor:pointer; background:${currentStage4State === 'off' ? '#DC2626' : 'transparent'}; color:${currentStage4State === 'off' ? '#FFFFFF' : '#64748B'};">
              🛑 ${isImmersion ? 'STATE 1: NO LACTOSE (OFF)' : 'STATE 1 (TRẠNG THÁI 1): KHÔNG LACTOSE (OFF)'}
            </button>
            <button type="button" id="btn-toggle-lac-on" class="btn-lac-state-toggle ${currentStage4State === 'on' ? 'active' : ''}" style="padding:8px 16px; border-radius:8px; border:none; font-weight:800; font-size:12px; cursor:pointer; background:${currentStage4State === 'on' ? '#16A34A' : 'transparent'}; color:${currentStage4State === 'on' ? '#FFFFFF' : '#64748B'};">
              🟢 ${isImmersion ? 'STATE 2: LACTOSE PRESENT (ON)' : 'STATE 2 (TRẠNG THÁI 2): CÓ LACTOSE (ON)'}
            </button>
          </div>
        </div>

        <!-- Dynamic Scene Viewport -->
        <div id="lac-mechanism-viewport">
          ${currentStage4State === 'off' ? renderStateOffVisual(isImmersion) : renderStateOnVisual(isImmersion)}
        </div>
      </div>
    `;
  }

  // State 1: Lactose Absent (OFF)
  function renderStateOffVisual(isImmersion) {
    return `
      <div>
        <div style="background:#FEF2F2; border:1px solid #FECACA; border-radius:10px; padding:12px 16px; margin-bottom:16px; display:flex; align-items:center; gap:12px;">
          <span style="font-size:24px;">🛑</span>
          <div>
            <div style="font-size:14px; font-weight:800; color:#991B1B;">
              ${isImmersion ? 'When lactose is ABSENT: Repressor binds Operator -> Operon is OFF' : 'Khi môi trường KHÔNG có lactose: Protein ức chế bám Operator -> Operon ĐÓNG (TẮT)'}
            </div>
            <div style="font-size:12.5px; color:#B91C1C;">
              ${isImmersion ? 'RNA polymerase is physically blocked at the operator barrier. No enzymes are produced, conserving cellular energy.' : 'RNA polymerase bị chặn lại không thể trượt qua vùng vận hành. Không có mARN hay enzyme nào được tạo ra, giúp tiết kiệm năng lượng.'}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 900 280" width="100%" height="auto" style="display:block; margin:0 auto; max-width:880px;" role="img" aria-label="Operon OFF State Diagram">
          <defs>
            <linearGradient id="offRnaPol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#F97316"/>
              <stop offset="100%" stop-color="#C2410C"/>
            </linearGradient>
            <linearGradient id="offRepressor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#EF4444"/>
              <stop offset="100%" stop-color="#991B1B"/>
            </linearGradient>
          </defs>

          <!-- Bacterial DNA Backbone -->
          <rect x="20" y="140" width="860" height="18" rx="4" fill="#CBD5E1"/>

          <!-- lacI -->
          <rect x="40" y="125" width="100" height="48" rx="8" fill="#7E22CE"/>
          <text x="90" y="154" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacI</text>

          <!-- Divider -->
          <line x1="165" y1="110" x2="165" y2="190" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,4"/>

          <!-- Promoter P -->
          <rect x="190" y="125" width="90" height="48" rx="8" fill="#2563EB"/>
          <text x="235" y="154" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">P</text>

          <!-- Operator O -->
          <rect x="295" y="125" width="90" height="48" rx="8" fill="#D97706"/>
          <text x="340" y="154" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">O</text>

          <!-- Structural Genes -->
          <rect x="400" y="125" width="140" height="48" rx="8" fill="#64748B" opacity="0.6"/>
          <text x="470" y="154" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacZ (Inactive)</text>

          <rect x="555" y="125" width="140" height="48" rx="8" fill="#64748B" opacity="0.6"/>
          <text x="625" y="154" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacY (Inactive)</text>

          <rect x="710" y="125" width="140" height="48" rx="8" fill="#64748B" opacity="0.6"/>
          <text x="780" y="154" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacA (Inactive)</text>

          <!-- Active Repressor Bound firmly to Operator -->
          <g transform="translate(315, 60)">
            <path d="M0,0 C0,-15 50,-15 50,0 L50,55 C50,65 0,65 0,55 Z" fill="url(#offRepressor)"/>
            <text x="25" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">ACTIVE</text>
            <text x="25" y="38" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">REPRESSOR</text>
            <text x="25" y="50" text-anchor="middle" font-size="7" font-weight="800" fill="#FEE2E2">DOCKED</text>
          </g>

          <!-- RNA Polymerase physically blocked -->
          <g transform="translate(180, 50)">
            <ellipse cx="40" cy="30" rx="42" ry="28" fill="url(#offRnaPol)"/>
            <text x="40" y="26" text-anchor="middle" font-size="9" font-weight="900" fill="#FFFFFF">RNA POLYMERASE</text>
            <text x="40" y="38" text-anchor="middle" font-size="8" font-weight="800" fill="#FFEDD5">BLOCKED AT P</text>
            <!-- Red Block Barrier -->
            <line x1="84" y1="5" x2="84" y2="55" stroke="#EF4444" stroke-width="4"/>
          </g>

          <!-- No mRNA indicator -->
          <text x="640" y="225" text-anchor="middle" font-size="13" font-weight="900" fill="#DC2626">
            ❌ ${isImmersion ? 'ZERO TRANSCRIPTION · NO mRNA SYNTHESIZED · OPERON OFF' : 'KHÔNG CÓ PHIÊN MÃ · KHÔNG CÓ mARN TẠO THÀNH · OPERON ĐÓNG'}
          </text>
        </svg>
      </div>
    `;
  }

  // State 2: Lactose Present (ON)
  function renderStateOnVisual(isImmersion) {
    return `
      <div>
        <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:10px; padding:12px 16px; margin-bottom:16px; display:flex; align-items:center; gap:12px;">
          <span style="font-size:24px;">🟢</span>
          <div>
            <div style="font-size:14px; font-weight:800; color:#166534;">
              ${isImmersion ? 'When lactose is PRESENT: Inducer binds Repressor -> Operon is ON' : 'Khi môi trường CÓ lactose: Chất cảm ứng gắn Protein ức chế -> Operon MỞ (BẬT)'}
            </div>
            <div style="font-size:12.5px; color:#15803D;">
              ${isImmersion ? 'Allolactose alters repressor conformation; inactive repressor detaches. RNA polymerase transcribes polycistronic mRNA to produce enzymes.' : 'Chất cảm ứng làm biến đổi cấu hình protein ức chế khiến nó tách khỏi operator. RNA polymerase tự do phiên mã tạo mRNA và dịch mã ra các enzyme.'}
            </div>
          </div>
        </div>

        <svg viewBox="0 0 900 280" width="100%" height="auto" style="display:block; margin:0 auto; max-width:880px;" role="img" aria-label="Operon ON State Diagram">
          <defs>
            <linearGradient id="onRnaPol" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#38BDF8"/>
              <stop offset="100%" stop-color="#0284C7"/>
            </linearGradient>
            <linearGradient id="onRepressor" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#FCA5A5"/>
              <stop offset="100%" stop-color="#EF4444"/>
            </linearGradient>
            <radialGradient id="inducerBall" cx="35%" cy="35%" r="65%">
              <stop offset="0%" stop-color="#FEF08A"/>
              <stop offset="50%" stop-color="#EAB308"/>
              <stop offset="100%" stop-color="#A16207"/>
            </radialGradient>
          </defs>

          <!-- Bacterial DNA Backbone -->
          <rect x="20" y="115" width="860" height="18" rx="4" fill="#CBD5E1"/>

          <!-- lacI -->
          <rect x="40" y="100" width="100" height="48" rx="8" fill="#7E22CE"/>
          <text x="90" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacI</text>

          <!-- Divider -->
          <line x1="165" y1="85" x2="165" y2="165" stroke="#94A3B8" stroke-width="1.5" stroke-dasharray="4,4"/>

          <!-- Promoter P -->
          <rect x="190" y="100" width="90" height="48" rx="8" fill="#2563EB"/>
          <text x="235" y="129" text-anchor="middle" font-size="14" font-weight="900" fill="#FFFFFF">P</text>

          <!-- Operator O (Open) -->
          <rect x="295" y="100" width="90" height="48" rx="8" fill="#10B981" stroke="#059669" stroke-width="2"/>
          <text x="340" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">O (OPEN)</text>

          <!-- Structural Genes Active -->
          <rect x="400" y="100" width="140" height="48" rx="8" fill="#059669"/>
          <text x="470" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacZ (Active)</text>

          <rect x="555" y="100" width="140" height="48" rx="8" fill="#0D9488"/>
          <text x="625" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacY (Active)</text>

          <rect x="710" y="100" width="140" height="48" rx="8" fill="#0284C7"/>
          <text x="780" y="129" text-anchor="middle" font-size="13" font-weight="900" fill="#FFFFFF">lacA (Active)</text>

          <!-- Inactive Repressor bound to Allolactose (Floating away) -->
          <g transform="translate(300, 15)">
            <path d="M0,0 C0,-12 45,-12 45,0 L45,35 C45,45 0,45 0,35 Z" fill="url(#onRepressor)" opacity="0.85"/>
            <text x="22" y="18" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFFFFF">INACTIVE</text>
            <text x="22" y="30" text-anchor="middle" font-size="6.5" font-weight="800" fill="#FFFFFF">REPRESSOR</text>
            <!-- Allolactose Inducers docked to repressor -->
            <circle cx="-6" cy="18" r="9" fill="url(#inducerBall)"/>
            <text x="-6" y="21" text-anchor="middle" font-size="6.5" font-weight="900" fill="#422006">L</text>
            <circle cx="51" cy="18" r="9" fill="url(#inducerBall)"/>
            <text x="51" y="21" text-anchor="middle" font-size="6.5" font-weight="900" fill="#422006">L</text>
            <!-- Detachment Arrow -->
            <path d="M22,46 L22,65 M16,58 L22,65 L28,58" fill="none" stroke="#EF4444" stroke-width="2" stroke-linecap="round"/>
          </g>

          <!-- RNA Polymerase gliding smoothly through Operator -->
          <g transform="translate(430, 42)">
            <ellipse cx="38" cy="24" rx="38" ry="22" fill="url(#onRnaPol)"/>
            <text x="38" y="22" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFFFFF">RNA POLYMERASE</text>
            <text x="38" y="32" text-anchor="middle" font-size="7.5" font-weight="800" fill="#E0F2FE">TRANSCRIBING →</text>
          </g>

          <!-- Polycistronic mRNA Ribbon Produced -->
          <g transform="translate(400, 180)">
            <rect x="0" y="0" width="450" height="18" rx="5" fill="#F59E0B"/>
            <text x="225" y="13" text-anchor="middle" font-size="10" font-weight="900" fill="#FFFFFF">
              ${isImmersion ? 'POLYCISTRONIC mRNA TRANSCRIPT (5′ → 3′)' : 'PHÂN TỬ mARN ĐA CISTRON (lacZ–lacY–lacA)'}
            </text>
          </g>

          <!-- Translated Enzymes -->
          <g transform="translate(440, 225)">
            <circle cx="0" cy="0" r="16" fill="#10B981"/>
            <text x="0" y="4" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">β-Gal</text>
          </g>
          <g transform="translate(620, 225)">
            <circle cx="0" cy="0" r="16" fill="#14B8A6"/>
            <text x="0" y="4" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">Perm</text>
          </g>
          <g transform="translate(775, 225)">
            <circle cx="0" cy="0" r="16" fill="#0EA5E9"/>
            <text x="0" y="4" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">Trans</text>
          </g>
        </svg>
      </div>
    `;
  }

  function attachStage4Events() {
    var btnOff = document.getElementById('btn-toggle-lac-off');
    var btnOn = document.getElementById('btn-toggle-lac-on');
    var vp = document.getElementById('lac-mechanism-viewport');
    var mode = getLearningMode();
    var isImmersion = mode === 'immersion';

    if (btnOff && btnOn && vp) {
      btnOff.addEventListener('click', function() {
        currentStage4State = 'off';
        btnOff.style.background = '#DC2626';
        btnOff.style.color = '#FFFFFF';
        btnOn.style.background = 'transparent';
        btnOn.style.color = '#64748B';
        vp.innerHTML = renderStateOffVisual(isImmersion);
      });

      btnOn.addEventListener('click', function() {
        currentStage4State = 'on';
        btnOn.style.background = '#16A34A';
        btnOn.style.color = '#FFFFFF';
        btnOff.style.background = 'transparent';
        btnOff.style.color = '#64748B';
        vp.innerHTML = renderStateOnVisual(isImmersion);
      });
    }
  }

  // ==========================================================================
  // 4. BIOLEXICON 14 TERM VISUAL MODELS (2.5D/3D Enhanced Biological SVGs)
  // ==========================================================================
  function renderTermVisual(termKey) {
    var rawMode = getLearningMode();
    var isImmersion = rawMode === 'immersion';

    switch (termKey) {
      case 'geneRegulation':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="Gene Regulation Concept">
            <defs>
              <linearGradient id="tvRegBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#F0FDF4"/>
                <stop offset="100%" stop-color="#DCFCE7"/>
              </linearGradient>
              <linearGradient id="tvRegSwitch" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stop-color="#10B981"/>
                <stop offset="100%" stop-color="#047857"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="url(#tvRegBg)" stroke="#86EFAC" stroke-width="1.5"/>
            <!-- DNA Track -->
            <rect x="18" y="54" width="124" height="12" rx="3" fill="#CBD5E1"/>
            <!-- Switch Knob -->
            <g transform="translate(62, 38)">
              <rect x="0" y="0" width="36" height="42" rx="8" fill="url(#tvRegSwitch)" stroke="#065F46" stroke-width="1.5"/>
              <circle cx="18" cy="16" r="6" fill="#FDE047"/>
              <text x="18" y="34" text-anchor="middle" font-size="7" font-weight="900" fill="#FFFFFF">ON/OFF</text>
            </g>
            <text x="80" y="26" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065F46">GENE REGULATION</text>
            <text x="80" y="102" text-anchor="middle" font-size="7.5" font-weight="800" fill="#047857">
              ${isImmersion ? 'Enzyme Conservation' : 'Điều hòa biểu hiện'}
            </text>
          </svg>
        `;

      case 'lacOperon':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="lac Operon Model">
            <defs>
              <linearGradient id="tvOperonBg" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#F8FAFC"/>
                <stop offset="100%" stop-color="#E2E8F0"/>
              </linearGradient>
            </defs>
            <rect x="6" y="8" width="148" height="104" rx="10" fill="url(#tvOperonBg)" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="80" y="22" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0F766E">lac OPERON (P-O-Z-Y-A)</text>
            <!-- Bracket -->
            <path d="M14,32 L14,28 L146,28 L146,32" fill="none" stroke="#0F766E" stroke-width="1.5"/>
            <!-- DNA Strip -->
            <rect x="12" y="48" width="136" height="10" rx="3" fill="#94A3B8"/>
            <!-- P -->
            <rect x="16" y="42" width="22" height="22" rx="4" fill="#2563EB"/>
            <text x="27" y="56" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">P</text>
            <!-- O -->
            <rect x="42" y="42" width="22" height="22" rx="4" fill="#D97706"/>
            <text x="53" y="56" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">O</text>
            <!-- lacZ -->
            <rect x="68" y="42" width="24" height="22" rx="4" fill="#059669"/>
            <text x="80" y="56" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFF">Z</text>
            <!-- lacY -->
            <rect x="96" y="42" width="22" height="22" rx="4" fill="#0D9488"/>
            <text x="107" y="56" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFF">Y</text>
            <!-- lacA -->
            <rect x="122" y="42" width="22" height="22" rx="4" fill="#0284C7"/>
            <text x="133" y="56" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFF">A</text>
            <!-- Polycistronic mRNA indicator -->
            <path d="M70,72 L142,72" stroke="#059669" stroke-width="2.5" stroke-linecap="round"/>
            <text x="80" y="86" text-anchor="middle" font-size="7" font-weight="800" fill="#047857">1 Polycistronic mRNA</text>
            <text x="80" y="102" text-anchor="middle" font-size="7" font-weight="800" fill="#475569">
              ${isImmersion ? 'Shared Promoter & Operator' : 'Chung Promoter & Operator'}
            </text>
          </svg>
        `;

      case 'regulatoryGene':
      case 'lacI':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="lacI Regulatory Gene">
            <defs>
              <linearGradient id="tvLacIGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#C084FC"/>
                <stop offset="100%" stop-color="#7E22CE"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#FAF5FF" stroke="#E9D5FF" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#6B21A8">
              ${isImmersion ? 'REGULATORY GENE lacI' : 'GENE ĐIỀU HÒA lacI'}
            </text>
            <!-- lacI Gene on DNA -->
            <rect x="16" y="44" width="60" height="28" rx="6" fill="url(#tvLacIGrad)" stroke="#581C87" stroke-width="1"/>
            <text x="46" y="62" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">lacI</text>
            <!-- Arrow to Repressor -->
            <path d="M78,58 L98,58" stroke="#9333EA" stroke-width="2" stroke-dasharray="3,2"/>
            <polygon points="98,55 104,58 98,61" fill="#9333EA"/>
            <!-- Repressor Sphere -->
            <circle cx="120" cy="58" r="14" fill="#DC2626" stroke="#991B1B" stroke-width="1.5"/>
            <text x="120" y="62" text-anchor="middle" font-size="7.5" font-weight="900" fill="#FFF">Rep</text>
            <text x="80" y="90" text-anchor="middle" font-size="7" font-weight="900" fill="#7E22CE">
              ${isImmersion ? 'OUTSIDE OPERON' : 'NGOÀI OPERON'}
            </text>
            <text x="80" y="103" text-anchor="middle" font-size="6.5" font-weight="700" fill="#6B21A8">
              ${isImmersion ? 'Constitutive Expression' : 'Có promoter riêng · Phiên mã liên tục'}
            </text>
          </svg>
        `;

      case 'promoter':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="Promoter">
            <defs>
              <linearGradient id="tvPromGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#60A5FA"/>
                <stop offset="100%" stop-color="#1D4ED8"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#1E40AF">
              ${isImmersion ? 'PROMOTER (P REGION)' : 'PROMOTER (VÙNG KHỞI ĐỘNG P)'}
            </text>
            <!-- DNA Track -->
            <rect x="14" y="56" width="132" height="12" rx="3" fill="#CBD5E1"/>
            <!-- Promoter Box -->
            <rect x="35" y="44" width="70" height="34" rx="6" fill="url(#tvPromGrad)" stroke="#1E3A8A" stroke-width="1.5"/>
            <text x="70" y="62" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">P</text>
            <text x="70" y="73" text-anchor="middle" font-size="6.5" font-weight="800" fill="#DBEAFE">Promoter</text>
            <!-- RNA Pol Arrow Landing -->
            <ellipse cx="120" cy="40" rx="16" ry="10" fill="#F97316" opacity="0.9"/>
            <text x="120" y="43" text-anchor="middle" font-size="5.5" font-weight="900" fill="#FFF">RNA Pol</text>
            <path d="M110,48 L85,48" stroke="#F97316" stroke-width="1.5" stroke-dasharray="2,2"/>
            <text x="80" y="96" text-anchor="middle" font-size="7.5" font-weight="800" fill="#1D4ED8">
              ${isImmersion ? 'RNA Polymerase Binding Site' : 'Vị trí RNA Polymerase bám vào'}
            </text>
          </svg>
        `;

      case 'operator':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="Operator Switch">
            <defs>
              <linearGradient id="tvOperGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#FBBF24"/>
                <stop offset="100%" stop-color="#B45309"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B45309">
              ${isImmersion ? 'OPERATOR (O REGION)' : 'OPERATOR (VÙNG VẬN HÀNH O)'}
            </text>
            <!-- DNA Track -->
            <rect x="14" y="56" width="132" height="12" rx="3" fill="#CBD5E1"/>
            <!-- Operator Box -->
            <rect x="45" y="44" width="70" height="34" rx="6" fill="url(#tvOperGrad)" stroke="#78350F" stroke-width="1.5"/>
            <text x="80" y="62" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">O</text>
            <text x="80" y="73" text-anchor="middle" font-size="6.5" font-weight="800" fill="#FEF3C7">Operator</text>
            <!-- Repressor docking icon -->
            <rect x="72" y="28" width="16" height="14" rx="3" fill="#DC2626"/>
            <text x="80" y="38" text-anchor="middle" font-size="6" font-weight="900" fill="#FFF">Rep</text>
            <text x="80" y="96" text-anchor="middle" font-size="7.5" font-weight="800" fill="#B45309">
              ${isImmersion ? 'On/Off Switch · Repressor Dock' : 'Công tắc đóng/mở · Vị trí bám Protein ức chế'}
            </text>
          </svg>
        `;

      case 'repressor':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="Repressor Protein">
            <defs>
              <radialGradient id="tvRepSphere" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#F87171"/>
                <stop offset="60%" stop-color="#DC2626"/>
                <stop offset="100%" stop-color="#7F1D1D"/>
              </radialGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#FEF2F2" stroke="#FECACA" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#991B1B">
              ${isImmersion ? 'REPRESSOR PROTEIN' : 'PROTEIN ỨC CHẾ (REPRESSOR)'}
            </text>
            <!-- Tetrameric 3D lobes -->
            <g transform="translate(56, 32)">
              <circle cx="16" cy="16" r="14" fill="url(#tvRepSphere)"/>
              <circle cx="34" cy="16" r="14" fill="url(#tvRepSphere)"/>
              <circle cx="25" cy="30" r="14" fill="url(#tvRepSphere)"/>
              <text x="25" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFF">4</text>
              <text x="25" y="35" text-anchor="middle" font-size="6" font-weight="800" fill="#FEE2E2">SUBUNITS</text>
            </g>
            <text x="80" y="92" text-anchor="middle" font-size="7.5" font-weight="900" fill="#DC2626">
              ${isImmersion ? 'Active Tetramer · Binds Operator' : 'Cấu trúc 4 tiểu phần · Bám Operator'}
            </text>
            <text x="80" y="103" text-anchor="middle" font-size="6.5" font-weight="700" fill="#7F1D1D">
              ${isImmersion ? 'Allosteric site binds Allolactose' : 'Có trung tâm dị lập thể gắn lactose'}
            </text>
          </svg>
        `;

      case 'RNApolymerase':
      case 'rnaPolymerase':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="RNA Polymerase">
            <defs>
              <linearGradient id="tvRnaPolGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38BDF8"/>
                <stop offset="100%" stop-color="#0284C7"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0369A1">RNA POLYMERASE</text>
            <!-- Large Holoenzyme Ellipse -->
            <g transform="translate(80, 56)">
              <ellipse cx="0" cy="0" rx="46" ry="24" fill="url(#tvRnaPolGrad)" stroke="#075985" stroke-width="1.5"/>
              <text x="0" y="-3" text-anchor="middle" font-size="8.5" font-weight="900" fill="#FFF">RNA POLYMERASE</text>
              <text x="0" y="9" text-anchor="middle" font-size="6.5" font-weight="800" fill="#E0F2FE">Transcription Engine</text>
            </g>
            <text x="80" y="96" text-anchor="middle" font-size="7.5" font-weight="800" fill="#0284C7">
              ${isImmersion ? 'Transcribes lacZ, lacY, lacA into mRNA' : 'Trượt qua P-O để phiên mã lacZ, lacY, lacA'}
            </text>
          </svg>
        `;

      case 'lactose':
      case 'inducer':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="Lactose & Inducer">
            <defs>
              <radialGradient id="tvGlu" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#FDE047"/>
                <stop offset="70%" stop-color="#F59E0B"/>
                <stop offset="100%" stop-color="#B45309"/>
              </radialGradient>
              <radialGradient id="tvGal" cx="35%" cy="35%" r="65%">
                <stop offset="0%" stop-color="#FDBA74"/>
                <stop offset="70%" stop-color="#EA580C"/>
                <stop offset="100%" stop-color="#9A3412"/>
              </radialGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#FFFBEB" stroke="#FDE68A" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#B45309">
              ${isImmersion ? 'LACTOSE / INDUCER' : 'ĐƯỜNG LACTOSE & CHẤT CẢM ỨNG'}
            </text>
            <!-- 3D Disaccharide pair -->
            <g transform="translate(80, 56)">
              <circle cx="-16" cy="0" r="16" fill="url(#tvGlu)" stroke="#92400E" stroke-width="1"/>
              <text x="-16" y="4" text-anchor="middle" font-size="8" font-weight="900" fill="#78350F">Glu</text>
              <circle cx="16" cy="0" r="16" fill="url(#tvGal)" stroke="#7C2D12" stroke-width="1"/>
              <text x="16" y="4" text-anchor="middle" font-size="8" font-weight="900" fill="#FFFFFF">Gal</text>
              <!-- Glycosidic bond -->
              <line x1="-3" y1="0" x2="3" y2="0" stroke="#78350F" stroke-width="3"/>
            </g>
            <text x="80" y="93" text-anchor="middle" font-size="7.5" font-weight="900" fill="#D97706">
              ${isImmersion ? 'Allolactose Inactivates Repressor' : 'Chuyển hóa thành Allolactose bất hoạt Repressor'}
            </text>
            <text x="80" y="104" text-anchor="middle" font-size="6.5" font-weight="700" fill="#92400E">
              ${isImmersion ? 'Induces lac operon ON' : 'Kích hoạt mở Operon'}
            </text>
          </svg>
        `;

      case 'structuralGene':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="Structural Genes">
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#F0FDF4" stroke="#86EFAC" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065F46">
              ${isImmersion ? 'STRUCTURAL GENES (lacZ–lacY–lacA)' : 'CÁC GENE CẤU TRÚC (lacZ–lacY–lacA)'}
            </text>
            <!-- 3 gene blocks -->
            <rect x="18" y="44" width="36" height="26" rx="5" fill="#047857"/>
            <text x="36" y="60" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">lacZ</text>
            <rect x="62" y="44" width="36" height="26" rx="5" fill="#0F766E"/>
            <text x="80" y="60" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">lacY</text>
            <rect x="106" y="44" width="36" height="26" rx="5" fill="#0369A1"/>
            <text x="124" y="60" text-anchor="middle" font-size="9" font-weight="900" fill="#FFF">lacA</text>
            <text x="80" y="90" text-anchor="middle" font-size="7.5" font-weight="900" fill="#047857">
              ${isImmersion ? 'Equimolar Coordinated Synthesis' : 'Tổng hợp đồng lượng 3 enzyme'}
            </text>
            <text x="80" y="103" text-anchor="middle" font-size="6.5" font-weight="700" fill="#065F46">
              ${isImmersion ? 'Single polycistronic mRNA' : 'Chung một phân tử mARN đa cistron'}
            </text>
          </svg>
        `;

      case 'lacZ':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="lacZ Beta-Galactosidase">
            <defs>
              <linearGradient id="tvLacZGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#34D399"/>
                <stop offset="100%" stop-color="#047857"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#065F46">lacZ · β-GALACTOSIDASE</text>
            <rect x="25" y="38" width="110" height="36" rx="8" fill="url(#tvLacZGrad)" stroke="#064E3B" stroke-width="1.2"/>
            <text x="80" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">lacZ</text>
            <text x="80" y="67" text-anchor="middle" font-size="7" font-weight="800" fill="#D1FAE5">β-Galactosidase Enzyme</text>
            <text x="80" y="93" text-anchor="middle" font-size="7.5" font-weight="900" fill="#047857">
              ${isImmersion ? 'Splits Lactose -> Glucose + Galactose' : 'Thủy phân Lactose thành Glucose + Galactose'}
            </text>
          </svg>
        `;

      case 'lacY':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="lacY Permease">
            <defs>
              <linearGradient id="tvLacYGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#2DD4BF"/>
                <stop offset="100%" stop-color="#0F766E"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#F0FDFA" stroke="#99F6E4" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0F766E">lacY · PERMEASE</text>
            <rect x="25" y="38" width="110" height="36" rx="8" fill="url(#tvLacYGrad)" stroke="#134E4A" stroke-width="1.2"/>
            <text x="80" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">lacY</text>
            <text x="80" y="67" text-anchor="middle" font-size="7" font-weight="800" fill="#CCFBF1">Membrane Permease Channel</text>
            <text x="80" y="93" text-anchor="middle" font-size="7.5" font-weight="900" fill="#0D9488">
              ${isImmersion ? 'Transports Lactose Into Cell' : 'Bơm vận chuyển lactose vào tế bào'}
            </text>
          </svg>
        `;

      case 'lacA':
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto" role="img" aria-label="lacA Transacetylase">
            <defs>
              <linearGradient id="tvLacAGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stop-color="#38BDF8"/>
                <stop offset="100%" stop-color="#0369A1"/>
              </linearGradient>
            </defs>
            <rect x="8" y="10" width="144" height="100" rx="10" fill="#F0F9FF" stroke="#BAE6FD" stroke-width="1.5"/>
            <text x="80" y="24" text-anchor="middle" font-size="8.5" font-weight="900" fill="#0369A1">lacA · TRANSACETYLASE</text>
            <rect x="25" y="38" width="110" height="36" rx="8" fill="url(#tvLacAGrad)" stroke="#0C4A6E" stroke-width="1.2"/>
            <text x="80" y="55" text-anchor="middle" font-size="12" font-weight="900" fill="#FFF">lacA</text>
            <text x="80" y="67" text-anchor="middle" font-size="7" font-weight="800" fill="#E0F2FE">Transacetylase Enzyme</text>
            <text x="80" y="93" text-anchor="middle" font-size="7.5" font-weight="900" fill="#0284C7">
              ${isImmersion ? 'Transfers Acetyl to Galactosides' : 'Chuyển nhóm acetyl giải độc dẫn xuất'}
            </text>
          </svg>
        `;

      default:
        return `
          <svg viewBox="0 0 160 120" width="100%" height="auto">
            <rect x="10" y="10" width="140" height="100" rx="8" fill="#F8FAFC" stroke="#CBD5E1"/>
            <text x="80" y="65" text-anchor="middle" font-size="10" font-weight="800" fill="#64748B">${termKey}</text>
          </svg>
        `;
    }
  }

  // ==========================================================================
  // MODULE EXPORT
  // ==========================================================================
  var GeneRegulationVisuals = {
    renderHeroVisual: renderHeroVisual,
    renderDiscoverVisual: renderDiscoverVisual,
    renderStage3Visual: renderStage3Visual,
    renderStage4Visual: renderStage4Visual,
    renderMechanism1: renderStage3Visual,
    renderMechanism2: renderStage4Visual,
    attachStage4Events: attachStage4Events,
    renderTermVisual: renderTermVisual
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeGeneRegulationVisuals = GeneRegulationVisuals;
    window.BIOBRIDGE_TOPIC_GENE_REGULATION_VISUALS = GeneRegulationVisuals;
  }
})();
