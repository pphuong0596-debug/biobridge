// ==========================================================================
// BIOBRIDGE — STEP 27E73
// TOPIC 4: GENETIC CODE — VISUAL LAB (CODON DECODER LAB)
// 5 Progressive Missions | Scientific 2.5D Canvas | Zero Giveaway Answers
// High-Contrast Interactive Selection Tokens | Concept Differentiation
// Parity with RNA Transcription & DNA Replication Lab Shell
// ==========================================================================

(function() {
  'use strict';

  var LAB_STATE = {
    currentMission: 1,
    missionsCompleted: { 1: false, 2: false, 3: false, 4: false, 5: false },
    m1Selection: null,
    m2Separators: [false, false, false, false], // between 5 codons
    m3Start: null,
    m3Stop: null,
    m4Decoded: { AUG: null, GCU: null, UUU: null, GGA: null },
    m5Choice: null,
    feedback: null,
    completedAll: false
  };

  function resetLab() {
    LAB_STATE.currentMission = 1;
    LAB_STATE.missionsCompleted = { 1: false, 2: false, 3: false, 4: false, 5: false };
    LAB_STATE.m1Selection = null;
    LAB_STATE.m2Separators = [false, false, false, false];
    LAB_STATE.m3Start = null;
    LAB_STATE.m3Stop = null;
    LAB_STATE.m4Decoded = { AUG: null, GCU: null, UUU: null, GGA: null };
    LAB_STATE.m5Choice = null;
    LAB_STATE.feedback = null;
    LAB_STATE.completedAll = false;
  }

  function renderVisualLabHtml(mode) {
    var isBridge = mode === 'bridge';
    var showVi = mode !== 'immersion';
    var m = LAB_STATE.currentMission;

    var missionsList = [
      { id: 1, title: '1. Reading Direction', titleVi: '1. Chiều đọc mã' },
      { id: 2, title: '2. Group Codons', titleVi: '2. Phân nhóm codon' },
      { id: 3, title: '3. Start & Stop', titleVi: '3. Mở đầu & Kết thúc' },
      { id: 4, title: '4. Decode Amino Acids', titleVi: '4. Giải mã amino acid' },
      { id: 5, title: '5. Distinguish Properties', titleVi: '5. Phân biệt đặc điểm' }
    ];

    var missionContentHtml = '';

    // ------------------------------------------------------------------------
    // MISSION 1: Reading Direction (5' -> 3' vs 3' -> 5')
    // ------------------------------------------------------------------------
    if (m === 1) {
      var is5to3 = LAB_STATE.m1Selection === '5to3';
      var is3to5 = LAB_STATE.m1Selection === '3to5';

      missionContentHtml = `
        <div class="lab-mission-card" style="padding:4px 0;">
          <h3 class="lab-mission-title" style="font-size:18px; font-weight:900; color:#1E1B4B; margin-bottom:8px;">
            Mission 1: Determine the Direction of Codon Reading on mRNA
            ${showVi ? `<span class="lab-mission-title-vi" style="display:block; font-size:14px; font-weight:700; color:#7C3AED; margin-top:4px;">Nhiệm vụ 1: Xác định chiều đọc các codon trên phân tử mRNA</span>` : ''}
          </h3>
          <p class="lab-instruction" style="font-size:14px; color:#475569; line-height:1.6; margin-bottom:20px;">
            In which direction does the ribosome translocate and read consecutive codons along the mRNA transcript during translation?
            ${showVi ? `<br><span class="lab-instruction-vi" style="color:#64748B;">Ribosome di chuyển đọc các codon trên mạch mRNA theo chiều nào trong quá trình dịch mã tạo chuỗi polypeptide?</span>` : ''}
          </p>

          <!-- mRNA Strand Visual Schematic -->
          <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:12px; padding:18px; margin-bottom:24px; text-align:center;">
            <div style="font-size:11.5px; font-weight:800; color:#64748B; margin-bottom:12px; text-transform:uppercase; letter-spacing:0.5px;">mRNA Sequence Under Translation</div>
            <div style="display:inline-flex; align-items:center; gap:8px; padding:10px 18px; background:#FFFFFF; border-radius:10px; border:1px solid #CBD5E1; box-shadow:0 2px 6px rgba(0,0,0,0.03);">
              <span style="font-weight:900; color:#0284C7; font-size:15px;">5′–</span>
              <span style="font-family:monospace; font-weight:900; font-size:16px; letter-spacing:3px; color:#1E293B;">AUG GCU UUU GGA UAA</span>
              <span style="font-weight:900; color:#EC4899; font-size:15px;">–3′</span>
            </div>
            <div style="margin-top:10px; font-size:12px; color:#64748B;">
              ${is5to3 ? '<strong style="color:#059669;">Ribosome Moving: 5′ ══════════════► 3′ (Towards 3′-end)</strong>' : (is3to5 ? '<strong style="color:#DC2626;">Ribosome Moving: 5′ ◄══════════════ 3′ (Towards 5′-end)</strong>' : 'Select a direction below to preview ribosome orientation:')}
            </div>
          </div>

          <!-- Interactive Choices with High Contrast -->
          <div class="lab-interactive-row" style="display:grid; grid-template-columns:1fr 1fr; gap:16px; margin:20px 0;">
            <button type="button" class="btn btn-outline lab-choice-btn ${is5to3 ? 'selected' : ''}" data-lab-choice="5to3" style="padding:18px; border-radius:12px; text-align:left; display:flex; flex-direction:column; justify-content:space-between; min-height:120px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:17px; color:${is5to3 ? '#5B21B6' : '#1E293B'};">5′ → 3′ Direction</strong>
                  <span class="lab-selection-pill">${is5to3 ? '✓ SELECTED' : '○ Click to pick'}</span>
                </div>
                <div style="font-size:13px; color:#4B5563; line-height:1.4;">Ribosome moves from 5′-terminus towards 3′-terminus</div>
                ${showVi ? `<div style="font-size:12px; color:#6B7280; margin-top:4px;">Từ đầu 5′ sang đầu 3′: Khung đọc di chuyển liên tục dọc phân tử mRNA</div>` : ''}
              </div>
              <div style="margin-top:10px; font-family:monospace; font-size:13px; font-weight:800; color:${is5to3 ? '#7C3AED' : '#64748B'};">5′ ══════► 3′</div>
            </button>

            <button type="button" class="btn btn-outline lab-choice-btn ${is3to5 ? 'selected' : ''}" data-lab-choice="3to5" style="padding:18px; border-radius:12px; text-align:left; display:flex; flex-direction:column; justify-content:space-between; min-height:120px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:17px; color:${is3to5 ? '#5B21B6' : '#1E293B'};">3′ → 5′ Direction</strong>
                  <span class="lab-selection-pill">${is3to5 ? '✓ SELECTED' : '○ Click to pick'}</span>
                </div>
                <div style="font-size:13px; color:#4B5563; line-height:1.4;">Ribosome moves in reverse from 3′-terminus towards 5′-terminus</div>
                ${showVi ? `<div style="font-size:12px; color:#6B7280; margin-top:4px;">Từ đầu 3′ sang đầu 5′: Ngược chiều tổng hợp và dịch mã sinh học</div>` : ''}
              </div>
              <div style="margin-top:10px; font-family:monospace; font-size:13px; font-weight:800; color:${is3to5 ? '#7C3AED' : '#64748B'};">5′ ◄══════ 3′</div>
            </button>
          </div>
        </div>
      `;
    }
    // ------------------------------------------------------------------------
    // MISSION 2: Group Continuous mRNA into Non-overlapping Codons
    // ------------------------------------------------------------------------
    else if (m === 2) {
      var sep0 = LAB_STATE.m2Separators[0];
      var sep1 = LAB_STATE.m2Separators[1];
      var sep2 = LAB_STATE.m2Separators[2];
      var sep3 = LAB_STATE.m2Separators[3];
      var sepCount = [sep0, sep1, sep2, sep3].filter(Boolean).length;

      missionContentHtml = `
        <div class="lab-mission-card" style="padding:4px 0;">
          <h3 class="lab-mission-title" style="font-size:18px; font-weight:900; color:#1E1B4B; margin-bottom:8px;">
            Mission 2: Partition Continuous mRNA into Non-overlapping Triplets
            ${showVi ? `<span class="lab-mission-title-vi" style="display:block; font-size:14px; font-weight:700; color:#7C3AED; margin-top:4px;">Nhiệm vụ 2: Phân chia chuỗi mRNA liên tục thành các bộ ba không gối chồng</span>` : ''}
          </h3>
          <p class="lab-instruction" style="font-size:14px; color:#475569; line-height:1.6; margin-bottom:16px;">
            The genetic code is read continuously 3 nucleotides at a time without gaps or overlapping. Click the 4 separator dividers (<strong>|</strong>) to partition the 15-nucleotide strand into 5 discrete reading codons:
            ${showVi ? `<br><span class="lab-instruction-vi" style="color:#64748B;">Mã di truyền được đọc liên tục từng 3 nucleotide, không gối chồng và không ngắt quãng. Hãy nhấn vào 4 vị trí phân cách (<strong>|</strong>) để chia chuỗi 15 nucleotide thành đúng 5 bộ ba:</span>` : ''}
          </p>

          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:12px;">
            <span style="font-size:13px; font-weight:800; color:${sepCount === 4 ? '#059669' : '#7C3AED'};">
              Codons Partitioned: ${sepCount + 1}/5 Codons (${sepCount}/4 Separators Placed)
            </span>
            <span style="font-size:12px; color:#64748B;">Rule: 15 Nucleotides ÷ 3 = Exactly 5 Codons</span>
          </div>

          <!-- Interactive Continuous Sequence Strip -->
          <div class="lab-sequence-bar" style="display:flex; align-items:center; justify-content:center; gap:6px; margin:20px 0; background:#F8FAFC; padding:20px 14px; border-radius:12px; border:1.5px solid #E2E8F0; overflow-x:auto;">
            <span style="font-weight:900; color:#0284C7; font-size:16px; margin-right:4px;">5′–</span>

            <!-- Triplet 1: AUG -->
            <div style="display:flex; flex-direction:column; align-items:center;">
              <span style="font-size:10px; font-weight:800; color:${sep0 ? '#059669' : '#64748B'}; margin-bottom:4px;">${sep0 ? 'Codon 1' : 'Bases 1-3'}</span>
              <div class="seq-triplet" style="background:${sep0 ? '#ECFDF5' : '#FFFFFF'}; border:1.5px solid ${sep0 ? '#10B981' : '#CBD5E1'}; padding:10px 14px; border-radius:8px; font-weight:900; font-size:16px; letter-spacing:2px; color:${sep0 ? '#065F46' : '#1E293B'}; transition:all 0.2s ease;">
                AUG
              </div>
            </div>

            <!-- Separator 1 -->
            <button type="button" class="sep-btn ${sep0 ? 'active' : ''}" data-sep-idx="0" style="width:28px; height:44px; border-radius:6px; border:1.5px dashed ${sep0 ? '#7C3AED' : '#94A3B8'}; background:${sep0 ? '#7C3AED' : '#F1F5F9'}; color:${sep0 ? '#FFF' : '#64748B'}; font-weight:900; font-size:14px; cursor:pointer;" title="Click to toggle separator 1">
              ${sep0 ? '✓' : '|'}
            </button>

            <!-- Triplet 2: GCU -->
            <div style="display:flex; flex-direction:column; align-items:center;">
              <span style="font-size:10px; font-weight:800; color:${sep0 && sep1 ? '#1D4ED8' : '#64748B'}; margin-bottom:4px;">${sep0 && sep1 ? 'Codon 2' : 'Bases 4-6'}</span>
              <div class="seq-triplet" style="background:${sep0 && sep1 ? '#EFF6FF' : '#FFFFFF'}; border:1.5px solid ${sep0 && sep1 ? '#3B82F6' : '#CBD5E1'}; padding:10px 14px; border-radius:8px; font-weight:900; font-size:16px; letter-spacing:2px; color:${sep0 && sep1 ? '#1E40AF' : '#1E293B'}; transition:all 0.2s ease;">
                GCU
              </div>
            </div>

            <!-- Separator 2 -->
            <button type="button" class="sep-btn ${sep1 ? 'active' : ''}" data-sep-idx="1" style="width:28px; height:44px; border-radius:6px; border:1.5px dashed ${sep1 ? '#7C3AED' : '#94A3B8'}; background:${sep1 ? '#7C3AED' : '#F1F5F9'}; color:${sep1 ? '#FFF' : '#64748B'}; font-weight:900; font-size:14px; cursor:pointer;" title="Click to toggle separator 2">
              ${sep1 ? '✓' : '|'}
            </button>

            <!-- Triplet 3: UUU -->
            <div style="display:flex; flex-direction:column; align-items:center;">
              <span style="font-size:10px; font-weight:800; color:${sep1 && sep2 ? '#7C3AED' : '#64748B'}; margin-bottom:4px;">${sep1 && sep2 ? 'Codon 3' : 'Bases 7-9'}</span>
              <div class="seq-triplet" style="background:${sep1 && sep2 ? '#FAF5FF' : '#FFFFFF'}; border:1.5px solid ${sep1 && sep2 ? '#8B5CF6' : '#CBD5E1'}; padding:10px 14px; border-radius:8px; font-weight:900; font-size:16px; letter-spacing:2px; color:${sep1 && sep2 ? '#5B21B6' : '#1E293B'}; transition:all 0.2s ease;">
                UUU
              </div>
            </div>

            <!-- Separator 3 -->
            <button type="button" class="sep-btn ${sep2 ? 'active' : ''}" data-sep-idx="2" style="width:28px; height:44px; border-radius:6px; border:1.5px dashed ${sep2 ? '#7C3AED' : '#94A3B8'}; background:${sep2 ? '#7C3AED' : '#F1F5F9'}; color:${sep2 ? '#FFF' : '#64748B'}; font-weight:900; font-size:14px; cursor:pointer;" title="Click to toggle separator 3">
              ${sep2 ? '✓' : '|'}
            </button>

            <!-- Triplet 4: GGA -->
            <div style="display:flex; flex-direction:column; align-items:center;">
              <span style="font-size:10px; font-weight:800; color:${sep2 && sep3 ? '#D97706' : '#64748B'}; margin-bottom:4px;">${sep2 && sep3 ? 'Codon 4' : 'Bases 10-12'}</span>
              <div class="seq-triplet" style="background:${sep2 && sep3 ? '#FFFBEB' : '#FFFFFF'}; border:1.5px solid ${sep2 && sep3 ? '#F59E0B' : '#CBD5E1'}; padding:10px 14px; border-radius:8px; font-weight:900; font-size:16px; letter-spacing:2px; color:${sep2 && sep3 ? '#92400E' : '#1E293B'}; transition:all 0.2s ease;">
                GGA
              </div>
            </div>

            <!-- Separator 4 -->
            <button type="button" class="sep-btn ${sep3 ? 'active' : ''}" data-sep-idx="3" style="width:28px; height:44px; border-radius:6px; border:1.5px dashed ${sep3 ? '#7C3AED' : '#94A3B8'}; background:${sep3 ? '#7C3AED' : '#F1F5F9'}; color:${sep3 ? '#FFF' : '#64748B'}; font-weight:900; font-size:14px; cursor:pointer;" title="Click to toggle separator 4">
              ${sep3 ? '✓' : '|'}
            </button>

            <!-- Triplet 5: UAA -->
            <div style="display:flex; flex-direction:column; align-items:center;">
              <span style="font-size:10px; font-weight:800; color:${sep3 ? '#E11D48' : '#64748B'}; margin-bottom:4px;">${sep3 ? 'Codon 5' : 'Bases 13-15'}</span>
              <div class="seq-triplet" style="background:${sep3 ? '#FFF1F2' : '#FFFFFF'}; border:1.5px solid ${sep3 ? '#F43F5E' : '#CBD5E1'}; padding:10px 14px; border-radius:8px; font-weight:900; font-size:16px; letter-spacing:2px; color:${sep3 ? '#9F1239' : '#1E293B'}; transition:all 0.2s ease;">
                UAA
              </div>
            </div>

            <span style="font-weight:900; color:#EC4899; font-size:16px; margin-left:4px;">–3′</span>
          </div>

          <!-- Non-overlapping vs Overlapping Concept Pill -->
          <div style="background:#F0FDF4; border:1px solid #BBF7D0; border-radius:10px; padding:12px 16px; font-size:12.5px; color:#166534; line-height:1.5;">
            <strong>Scientific Insight${showVi ? ' (Nguyên lý khoa học)' : ''}:</strong>
            Codons do not share nucleotides with adjacent codons. In this 15-nucleotide sequence, non-overlapping reading yields exactly <strong>5 codons</strong>. If the code were overlapping, 15 bases would generate 13 codons, causing single base mutations to alter up to 3 adjacent amino acids simultaneously.
          </div>
        </div>
      `;
    }
    // ------------------------------------------------------------------------
    // MISSION 3: Start and Stop Signals
    // ------------------------------------------------------------------------
    else if (m === 3) {
      var codonOptions = ['AUG', 'GCU', 'UUU', 'GGA', 'UAA'];

      missionContentHtml = `
        <div class="lab-mission-card" style="padding:4px 0;">
          <h3 class="lab-mission-title" style="font-size:18px; font-weight:900; color:#1E1B4B; margin-bottom:8px;">
            Mission 3: Designate Start & Stop Codons from the Sequence
            ${showVi ? `<span class="lab-mission-title-vi" style="display:block; font-size:14px; font-weight:700; color:#7C3AED; margin-top:4px;">Nhiệm vụ 3: Đánh dấu codon mở đầu và codon kết thúc từ chuỗi</span>` : ''}
          </h3>
          <p class="lab-instruction" style="font-size:14px; color:#475569; line-height:1.6; margin-bottom:18px;">
            Among the 5 codons present in our sequence [<strong>AUG, GCU, UUU, GGA, UAA</strong>], select the initiator codon that starts reading, and the termination codon that halts translation:
            ${showVi ? `<br><span class="lab-instruction-vi" style="color:#64748B;">Trong 5 bộ ba của chuỗi, hãy chọn đúng codon mở đầu thiết lập khung dịch mã và codon kết thúc làm dừng quá trình:</span>` : ''}
          </p>

          <div style="display:grid; grid-template-columns:1fr 1fr; gap:20px; margin:20px 0;">
            <!-- Start Codon Selector -->
            <div style="background:#F8FAFC; padding:18px; border-radius:12px; border:1.5px solid #E2E8F0;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <strong style="color:#065F46; font-size:15px;">Target A: Initiator / Start Codon</strong>
                <span style="font-size:11px; font-weight:800; padding:2px 8px; border-radius:6px; background:${LAB_STATE.m3Start ? '#DCFCE7' : '#F1F5F9'}; color:${LAB_STATE.m3Start ? '#166534' : '#64748B'};">
                  ${LAB_STATE.m3Start ? 'Selected: ' + LAB_STATE.m3Start : 'Select 1'}
                </span>
              </div>
              <div style="font-size:12px; color:#4B5563; margin-bottom:12px;">Sets reading frame & codes for Methionine (Met):</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${codonOptions.map(function(c) {
                  var sel = LAB_STATE.m3Start === c;
                  return `
                    <button type="button" class="btn btn-outline lab-start-btn ${sel ? 'selected' : ''}" data-start-codon="${c}" style="flex:1; min-width:54px; padding:10px 8px; font-family:monospace; font-size:14px; font-weight:900; border-radius:8px;">
                      ${c}
                      <span class="lab-selection-pill" style="display:block; margin-top:4px; font-size:9.5px; padding:1px 4px;">${sel ? '✓ PICK' : '○'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>

            <!-- Stop Codon Selector -->
            <div style="background:#F8FAFC; padding:18px; border-radius:12px; border:1.5px solid #E2E8F0;">
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:10px;">
                <strong style="color:#9F1239; font-size:15px;">Target B: Terminator / Stop Codon</strong>
                <span style="font-size:11px; font-weight:800; padding:2px 8px; border-radius:6px; background:${LAB_STATE.m3Stop ? '#FFE4E6' : '#F1F5F9'}; color:${LAB_STATE.m3Stop ? '#9F1239' : '#64748B'};">
                  ${LAB_STATE.m3Stop ? 'Selected: ' + LAB_STATE.m3Stop : 'Select 1'}
                </span>
              </div>
              <div style="font-size:12px; color:#4B5563; margin-bottom:12px;">Signals translation termination (no amino acid specified):</div>
              <div style="display:flex; flex-wrap:wrap; gap:8px;">
                ${codonOptions.map(function(c) {
                  var sel = LAB_STATE.m3Stop === c;
                  return `
                    <button type="button" class="btn btn-outline lab-stop-btn ${sel ? 'selected' : ''}" data-stop-codon="${c}" style="flex:1; min-width:54px; padding:10px 8px; font-family:monospace; font-size:14px; font-weight:900; border-radius:8px;">
                      ${c}
                      <span class="lab-selection-pill" style="display:block; margin-top:4px; font-size:9.5px; padding:1px 4px;">${sel ? '✓ PICK' : '○'}</span>
                    </button>
                  `;
                }).join('')}
              </div>
            </div>
          </div>

          <!-- Scientific Note -->
          <div style="background:#EFF6FF; border:1px solid #BFDBFE; border-radius:10px; padding:12px 16px; font-size:12.5px; color:#1E40AF;">
            <strong>Stop Codon Trio:</strong>
            Standard stop codons are <strong>UAA, UAG, and UGA</strong>. They do not bind any tRNA or encode any amino acid; instead, they bind protein Release Factors (RF) to release the completed polypeptide chain.
          </div>
        </div>
      `;
    }
    // ------------------------------------------------------------------------
    // MISSION 4: Decode Codons to Amino Acids
    // ------------------------------------------------------------------------
    else if (m === 4) {
      var d = LAB_STATE.m4Decoded;

      missionContentHtml = `
        <div class="lab-mission-card" style="padding:4px 0;">
          <h3 class="lab-mission-title" style="font-size:18px; font-weight:900; color:#1E1B4B; margin-bottom:8px;">
            Mission 4: Decode mRNA Codons into the Polypeptide Chain
            ${showVi ? `<span class="lab-mission-title-vi" style="display:block; font-size:14px; font-weight:700; color:#7C3AED; margin-top:4px;">Nhiệm vụ 4: Tra cứu và giải mã các codon thành chuỗi amino acid tương ứng</span>` : ''}
          </h3>
          <p class="lab-instruction" style="font-size:14px; color:#475569; line-height:1.6; margin-bottom:16px;">
            Use the genetic dictionary reference below to assign the designated amino acid to each translated codon:
            ${showVi ? `<br><span class="lab-instruction-vi" style="color:#64748B;">Sử dụng bảng đối chiếu mã di truyền bên dưới để chọn đúng amino acid cho từng codon:</span>` : ''}
          </p>

          <!-- Mini Codon Reference Lookup Card -->
          <div style="background:#FAF5FF; border:1.5px solid #DDD6FE; border-radius:10px; padding:12px 16px; margin-bottom:20px;">
            <div style="font-size:11.5px; font-weight:900; color:#6D28D9; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:8px;">
              📖 Codon Reference Dictionary${showVi ? ' (Tra cứu mã di truyền)' : ''}
            </div>
            <div style="display:flex; flex-wrap:wrap; gap:10px;">
              <span style="background:#ECFDF5; border:1px solid #A7F3D0; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#065F46;">AUG = Methionine (Met)</span>
              <span style="background:#EFF6FF; border:1px solid #BAE6FD; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#1E40AF;">GCU = Alanine (Ala)</span>
              <span style="background:#FAF5FF; border:1px solid #E9D5FF; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#6B21A8;">UUU = Phenylalanine (Phe)</span>
              <span style="background:#FFFBEB; border:1px solid #FDE68A; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#92400E;">GGA = Glycine (Gly)</span>
              <span style="background:#FFF1F2; border:1px solid #FECDD3; padding:4px 10px; border-radius:6px; font-size:12px; font-weight:800; color:#9F1239;">UAA = Stop${showVi ? ' / Kết thúc' : ''}</span>
            </div>
          </div>

          <!-- 4 Codon Decoding Selectors -->
          <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(140px, 1fr)); gap:14px; margin:20px 0;">
            <!-- Codon 1: AUG -->
            <div style="background:#FFFFFF; padding:16px; border-radius:10px; border:1.5px solid ${d.AUG === 'Met' ? '#10B981' : '#CBD5E1'}; text-align:center; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
              <div style="font-size:11px; font-weight:800; color:#64748B;">Codon 1 (Start)</div>
              <strong style="font-size:18px; color:#065F46; font-family:monospace; display:block; margin:4px 0 10px;">AUG</strong>
              <select class="lab-decode-select" data-codon="AUG" style="width:100%; padding:8px; border-radius:8px; border:1.5px solid ${d.AUG ? '#7C3AED' : '#CBD5E1'}; font-weight:700; font-size:12.5px; background:#F8FAFC;">
                <option value="">-- Choose AA --</option>
                <option value="Met" ${d.AUG === 'Met' ? 'selected' : ''}>Methionine (Met)</option>
                <option value="Ala" ${d.AUG === 'Ala' ? 'selected' : ''}>Alanine (Ala)</option>
                <option value="Phe" ${d.AUG === 'Phe' ? 'selected' : ''}>Phenylalanine (Phe)</option>
                <option value="Gly" ${d.AUG === 'Gly' ? 'selected' : ''}>Glycine (Gly)</option>
                <option value="Leu" ${d.AUG === 'Leu' ? 'selected' : ''}>Leucine (Leu)</option>
              </select>
            </div>

            <!-- Codon 2: GCU -->
            <div style="background:#FFFFFF; padding:16px; border-radius:10px; border:1.5px solid ${d.GCU === 'Ala' ? '#10B981' : '#CBD5E1'}; text-align:center; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
              <div style="font-size:11px; font-weight:800; color:#64748B;">Codon 2</div>
              <strong style="font-size:18px; color:#1E40AF; font-family:monospace; display:block; margin:4px 0 10px;">GCU</strong>
              <select class="lab-decode-select" data-codon="GCU" style="width:100%; padding:8px; border-radius:8px; border:1.5px solid ${d.GCU ? '#7C3AED' : '#CBD5E1'}; font-weight:700; font-size:12.5px; background:#F8FAFC;">
                <option value="">-- Choose AA --</option>
                <option value="Ala" ${d.GCU === 'Ala' ? 'selected' : ''}>Alanine (Ala)</option>
                <option value="Gly" ${d.GCU === 'Gly' ? 'selected' : ''}>Glycine (Gly)</option>
                <option value="Met" ${d.GCU === 'Met' ? 'selected' : ''}>Methionine (Met)</option>
                <option value="Val" ${d.GCU === 'Val' ? 'selected' : ''}>Valine (Val)</option>
                <option value="Ser" ${d.GCU === 'Ser' ? 'selected' : ''}>Serine (Ser)</option>
              </select>
            </div>

            <!-- Codon 3: UUU -->
            <div style="background:#FFFFFF; padding:16px; border-radius:10px; border:1.5px solid ${d.UUU === 'Phe' ? '#10B981' : '#CBD5E1'}; text-align:center; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
              <div style="font-size:11px; font-weight:800; color:#64748B;">Codon 3</div>
              <strong style="font-size:18px; color:#6B21A8; font-family:monospace; display:block; margin:4px 0 10px;">UUU</strong>
              <select class="lab-decode-select" data-codon="UUU" style="width:100%; padding:8px; border-radius:8px; border:1.5px solid ${d.UUU ? '#7C3AED' : '#CBD5E1'}; font-weight:700; font-size:12.5px; background:#F8FAFC;">
                <option value="">-- Choose AA --</option>
                <option value="Phe" ${d.UUU === 'Phe' ? 'selected' : ''}>Phenylalanine (Phe)</option>
                <option value="Leu" ${d.UUU === 'Leu' ? 'selected' : ''}>Leucine (Leu)</option>
                <option value="Pro" ${d.UUU === 'Pro' ? 'selected' : ''}>Proline (Pro)</option>
                <option value="Tyr" ${d.UUU === 'Tyr' ? 'selected' : ''}>Tyrosine (Tyr)</option>
                <option value="Cys" ${d.UUU === 'Cys' ? 'selected' : ''}>Cysteine (Cys)</option>
              </select>
            </div>

            <!-- Codon 4: GGA -->
            <div style="background:#FFFFFF; padding:16px; border-radius:10px; border:1.5px solid ${d.GGA === 'Gly' ? '#10B981' : '#CBD5E1'}; text-align:center; box-shadow:0 2px 8px rgba(0,0,0,0.03);">
              <div style="font-size:11px; font-weight:800; color:#64748B;">Codon 4</div>
              <strong style="font-size:18px; color:#92400E; font-family:monospace; display:block; margin:4px 0 10px;">GGA</strong>
              <select class="lab-decode-select" data-codon="GGA" style="width:100%; padding:8px; border-radius:8px; border:1.5px solid ${d.GGA ? '#7C3AED' : '#CBD5E1'}; font-weight:700; font-size:12.5px; background:#F8FAFC;">
                <option value="">-- Choose AA --</option>
                <option value="Gly" ${d.GGA === 'Gly' ? 'selected' : ''}>Glycine (Gly)</option>
                <option value="Val" ${d.GGA === 'Val' ? 'selected' : ''}>Valine (Val)</option>
                <option value="Ser" ${d.GGA === 'Ser' ? 'selected' : ''}>Serine (Ser)</option>
                <option value="Arg" ${d.GGA === 'Arg' ? 'selected' : ''}>Arginine (Arg)</option>
                <option value="Asp" ${d.GGA === 'Asp' ? 'selected' : ''}>Aspartate (Asp)</option>
              </select>
            </div>
          </div>

          <!-- Dynamic Growing Polypeptide Chain -->
          <div style="background:#F8FAFC; border:1.5px solid #E2E8F0; border-radius:10px; padding:16px; text-align:center; margin-top:16px;">
            <div style="font-size:11.5px; font-weight:800; color:#64748B; margin-bottom:8px; text-transform:uppercase;">Assembled Polypeptide Chain Output:</div>
            <div style="display:inline-flex; align-items:center; gap:8px; font-weight:900; font-size:14px;">
              <span style="padding:6px 14px; border-radius:20px; background:${d.AUG === 'Met' ? '#10B981' : '#E2E8F0'}; color:${d.AUG === 'Met' ? '#FFF' : '#64748B'};">
                [N-term: ${d.AUG || '?'}]
              </span>
              <span style="color:#94A3B8;">—</span>
              <span style="padding:6px 14px; border-radius:20px; background:${d.GCU === 'Ala' ? '#3B82F6' : '#E2E8F0'}; color:${d.GCU === 'Ala' ? '#FFF' : '#64748B'};">
                [${d.GCU || '?'}]
              </span>
              <span style="color:#94A3B8;">—</span>
              <span style="padding:6px 14px; border-radius:20px; background:${d.UUU === 'Phe' ? '#8B5CF6' : '#E2E8F0'}; color:${d.UUU === 'Phe' ? '#FFF' : '#64748B'};">
                [${d.UUU || '?'}]
              </span>
              <span style="color:#94A3B8;">—</span>
              <span style="padding:6px 14px; border-radius:20px; background:${d.GGA === 'Gly' ? '#F59E0B' : '#E2E8F0'}; color:${d.GGA === 'Gly' ? '#FFF' : '#64748B'};">
                [${d.GGA || '?'}]
              </span>
              <span style="color:#94A3B8;">—</span>
              <span style="padding:6px 14px; border-radius:20px; background:#FDA4AF; color:#9F1239;">
                [STOP: UAA]
              </span>
            </div>
          </div>
        </div>
      `;
    }
    // ------------------------------------------------------------------------
    // MISSION 5: Differentiating Core Properties of Genetic Code
    // ------------------------------------------------------------------------
    else if (m === 5) {
      var isDegen = LAB_STATE.m5Choice === 'degeneracy';
      var isSpec = LAB_STATE.m5Choice === 'specificity';
      var isUniv = LAB_STATE.m5Choice === 'universality';
      var isCont = LAB_STATE.m5Choice === 'continuous';

      missionContentHtml = `
        <div class="lab-mission-card" style="padding:4px 0;">
          <h3 class="lab-mission-title" style="font-size:18px; font-weight:900; color:#1E1B4B; margin-bottom:8px;">
            Mission 5: Differentiate the Core Properties of the Genetic Code
            ${showVi ? `<span class="lab-mission-title-vi" style="display:block; font-size:14px; font-weight:700; color:#7C3AED; margin-top:4px;">Nhiệm vụ 5: Phân biệt các đặc điểm cốt lõi của mã di truyền</span>` : ''}
          </h3>
          <p class="lab-instruction" style="font-size:14px; color:#475569; line-height:1.6; margin-bottom:16px;">
            Carefully analyze this empirical biological observation:
            ${showVi ? `<br><span class="lab-instruction-vi" style="color:#64748B;">Hãy phân tích kỹ hiện tượng thực nghiệm sinh học sau:</span>` : ''}
          </p>

          <!-- Empirical Observation Box -->
          <div style="background:#FAF5FF; border:1.5px solid #DDD6FE; border-radius:12px; padding:18px; margin-bottom:20px;">
            <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px;">
              <div style="display:flex; align-items:center; gap:8px;">
                <span style="background:#7C3AED; color:#FFF; font-weight:900; font-size:12px; padding:4px 10px; border-radius:6px;">OBSERVATION</span>
                <strong style="color:#1E1B4B; font-size:14.5px;">Four codons [GCU, GCC, GCA, GCG] all specify Alanine (Ala)</strong>
              </div>
              <div style="font-family:monospace; font-size:13px; font-weight:800; color:#6D28D9; background:#EDE9FE; padding:6px 12px; border-radius:8px;">
                4 Codons ➔ 1 Amino Acid (Ala)
              </div>
            </div>
            <div style="margin-top:10px; font-size:12.5px; color:#4B5563; line-height:1.5;">
              Which fundamental property of the genetic code does this phenomenon directly prove? Distinguish it from the other core properties:
              ${showVi ? `<div style="color:#6B7280; font-size:12px; margin-top:2px;">Hiện tượng này trực tiếp minh chứng cho đặc tính nào của mã di truyền? Hãy phân biệt chính xác với các đặc tính còn lại:</div>` : ''}
            </div>
          </div>

          <!-- 4 Distinct Conceptual Choices with High Contrast -->
          <div class="lab-interactive-row" style="display:grid; grid-template-columns:1fr 1fr; gap:14px; margin:20px 0;">
            <!-- Choice 1: Degeneracy -->
            <button type="button" class="btn btn-outline lab-m5-choice ${isDegen ? 'selected' : ''}" data-m5-choice="degeneracy" style="padding:16px; text-align:left; border-radius:12px; display:flex; flex-direction:column; justify-content:space-between; min-height:112px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:15px; color:${isDegen ? '#5B21B6' : '#1E293B'};">A. Degeneracy / Redundancy</strong>
                  <span class="lab-selection-pill">${isDegen ? '✓ SELECTED' : '○ Select'}</span>
                </div>
                <div style="font-size:12.5px; color:#4B5563; line-height:1.4;">Multiple different codons specify the same amino acid.</div>
                ${showVi ? `<div style="font-size:11.5px; color:#6B7280; margin-top:4px;">Tính thoái hóa: Nhiều codon khác nhau cùng mã hóa 1 amino acid.</div>` : ''}
              </div>
            </button>

            <!-- Choice 2: Specificity -->
            <button type="button" class="btn btn-outline lab-m5-choice ${isSpec ? 'selected' : ''}" data-m5-choice="specificity" style="padding:16px; text-align:left; border-radius:12px; display:flex; flex-direction:column; justify-content:space-between; min-height:112px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:15px; color:${isSpec ? '#5B21B6' : '#1E293B'};">B. Specificity${showVi ? ' (Tính đặc hiệu)' : ''}</strong>
                  <span class="lab-selection-pill">${isSpec ? '✓ SELECTED' : '○ Select'}</span>
                </div>
                <div style="font-size:12.5px; color:#4B5563; line-height:1.4;">Each codon codes strictly for 1 unique amino acid only.</div>
                ${showVi ? `<div style="font-size:11.5px; color:#6B7280; margin-top:4px;">Tính đặc hiệu: 1 codon chỉ mã hóa cho duy nhất 1 amino acid.</div>` : ''}
              </div>
            </button>

            <!-- Choice 3: Near Universality -->
            <button type="button" class="btn btn-outline lab-m5-choice ${isUniv ? 'selected' : ''}" data-m5-choice="universality" style="padding:16px; text-align:left; border-radius:12px; display:flex; flex-direction:column; justify-content:space-between; min-height:112px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:15px; color:${isUniv ? '#5B21B6' : '#1E293B'};">C. Near Universality</strong>
                  <span class="lab-selection-pill">${isUniv ? '✓ SELECTED' : '○ Select'}</span>
                </div>
                <div style="font-size:12.5px; color:#4B5563; line-height:1.4;">All living organisms share nearly identical codon rules.</div>
                ${showVi ? `<div style="font-size:11.5px; color:#6B7280; margin-top:4px;">Tính phổ biến: Mọi sinh vật đều dùng chung một bộ từ điển mã.</div>` : ''}
              </div>
            </button>

            <!-- Choice 4: Non-overlapping -->
            <button type="button" class="btn btn-outline lab-m5-choice ${isCont ? 'selected' : ''}" data-m5-choice="continuous" style="padding:16px; text-align:left; border-radius:12px; display:flex; flex-direction:column; justify-content:space-between; min-height:112px;">
              <div>
                <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:6px;">
                  <strong style="font-size:15px; color:${isCont ? '#5B21B6' : '#1E293B'};">D. Non-overlapping</strong>
                  <span class="lab-selection-pill">${isCont ? '✓ SELECTED' : '○ Select'}</span>
                </div>
                <div style="font-size:12.5px; color:#4B5563; line-height:1.4;">Triplets are read consecutively without sharing bases.</div>
                ${showVi ? `<div style="font-size:11.5px; color:#6B7280; margin-top:4px;">Tính không gối chồng: Các bộ ba đọc rời rạc, không dùng chung base.</div>` : ''}
              </div>
            </button>
          </div>
        </div>
      `;
    }

    var allDone = Object.values(LAB_STATE.missionsCompleted).every(Boolean);

    return `
      <div class="visual-lab-interactive-shell" style="background:#FFFFFF; border-radius:14px; border:1px solid #E2E8F0; padding:22px; box-shadow:0 4px 14px rgba(0,0,0,0.03);">
        <!-- Mission Header & Tabs -->
        <div class="lab-header" style="display:flex; justify-content:space-between; align-items:center; margin-bottom:20px; border-bottom:1.5px solid #F1F5F9; padding-bottom:16px; flex-wrap:wrap; gap:12px;">
          <div>
            <span class="badge badge-primary" style="background:#7C3AED; color:#FFF; font-weight:800; padding:4px 12px; border-radius:20px; font-size:11.5px; letter-spacing:0.5px;">STAGE 5: VISUAL LAB</span>
            <h2 style="margin:8px 0 4px; font-size:20px; font-weight:900; color:#1E1B4B;">Codon Decoder Lab</h2>
            ${showVi ? `<div style="font-size:13px; color:#6B7280;">Phòng thí nghiệm giải mã codon và kiểm chứng đặc tính mã di truyền</div>` : ''}
          </div>
          <div class="lab-mission-badges" style="display:flex; gap:8px;">
            ${missionsList.map(function(item) {
              var isCurrent = LAB_STATE.currentMission === item.id;
              var isDone = LAB_STATE.missionsCompleted[item.id];
              return `
                <button type="button" class="btn-mission-tab ${isCurrent ? 'active' : ''} ${isDone ? 'completed' : ''}" data-lab-mission="${item.id}" style="padding:7px 14px; border-radius:8px; font-size:12px; font-weight:800; border:1.5px solid ${isCurrent ? '#7C3AED' : (isDone ? '#10B981' : '#CBD5E1')}; background:${isCurrent ? '#F5F3FF' : (isDone ? '#ECFDF5' : '#FFF')}; color:${isCurrent ? '#6D28D9' : (isDone ? '#065F46' : '#64748B')}; cursor:pointer; display:flex; align-items:center; gap:4px;">
                  <span>Mission ${item.id}</span>
                  ${isDone ? '<span style="color:#059669;">✓</span>' : ''}
                </button>
              `;
            }).join('')}
          </div>
        </div>

        <!-- Central Interactive Workspace -->
        <div class="lab-canvas-wrap" style="margin-bottom:20px;">
          ${missionContentHtml}
        </div>

        <!-- Feedback & Action Bar -->
        <div class="lab-action-bar" style="display:flex; justify-content:space-between; align-items:center; margin-top:20px; border-top:1.5px solid #F1F5F9; padding-top:16px; flex-wrap:wrap; gap:12px;">
          <div class="lab-feedback-msg" style="font-size:13.5px; font-weight:700; max-width:65%;">
            ${LAB_STATE.feedback ? `
              <div style="padding:10px 14px; border-radius:8px; background:${LAB_STATE.feedback.pass ? '#ECFDF5' : '#FEF2F2'}; border:1px solid ${LAB_STATE.feedback.pass ? '#A7F3D0' : '#FECDD3'}; color:${LAB_STATE.feedback.pass ? '#065F46' : '#991B1B'}; line-height:1.45;">
                ${LAB_STATE.feedback.pass ? '✓ ' : '✗ '} ${LAB_STATE.feedback.text}
              </div>
            ` : '<span style="color:#64748B; font-weight:600;">Complete the mission task above, then click <strong>Check Mission →</strong> to verify.</span>'}
          </div>
          <div style="display:flex; gap:12px;">
            <button type="button" class="btn btn-outline" id="btn-lab-reset" style="padding:9px 18px; border-radius:8px; font-weight:700;">Reset Lab</button>
            <button type="button" class="btn btn-primary" id="btn-lab-check" style="background:#7C3AED; color:#FFF; padding:9px 22px; border-radius:8px; font-weight:800; border:none; cursor:pointer; box-shadow:0 2px 8px rgba(124, 58, 237, 0.25);">
              Check Mission →
            </button>
          </div>
        </div>

        ${allDone ? `
          <div class="lab-completion-panel" style="margin-top:24px; padding:22px; background:#ECFDF5; border:1.5px solid #34D399; border-radius:12px; text-align:center;">
            <h3 style="color:#065F46; margin:0 0 8px; font-size:18px; font-weight:900;">🎉 All 5 Missions Completed! Codon Decoding Mastered!</h3>
            <p style="color:#047857; margin:0 0 18px; font-size:14px; line-height:1.5;">
              You have successfully verified mRNA reading direction, partitioned non-overlapping codons, designated start/stop signals, synthesized the peptide chain, and mastered the degeneracy principle!
              ${showVi ? `<br><span style="font-size:13px; color:#065F46;">Bạn đã giải mã thành công các codon trên mRNA, phân biệt codon mở đầu/kết thúc và làm chủ tính thoái hóa của mã di truyền.</span>` : ''}
            </p>
            <a href="#/genetic-code/practice" class="btn btn-primary" style="background:#059669; color:#FFF; padding:11px 26px; border-radius:9px; font-weight:800; text-decoration:none; display:inline-block; box-shadow:0 4px 14px rgba(5, 150, 105, 0.3);">
              CONTINUE TO PRACTICE & GAMES →
            </a>
          </div>
        ` : ''}
      </div>
    `;
  }

  function attachVisualLabEvents(containerEl, onRerender, onCompleteStage) {
    if (!containerEl) return;

    // Mission tab switches
    var tabBtns = containerEl.querySelectorAll('[data-lab-mission]');
    tabBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var mId = parseInt(this.getAttribute('data-lab-mission'), 10);
        LAB_STATE.currentMission = mId;
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Reset button
    var resetBtn = containerEl.querySelector('#btn-lab-reset');
    if (resetBtn) {
      resetBtn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        resetLab();
        if (typeof onRerender === 'function') onRerender();
      });
      resetBtn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    }

    // Mission 1 Choice
    var m1Btns = containerEl.querySelectorAll('[data-lab-choice]');
    m1Btns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        LAB_STATE.m1Selection = this.getAttribute('data-lab-choice');
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Mission 2 Separator toggles
    var sepBtns = containerEl.querySelectorAll('[data-sep-idx]');
    sepBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var idx = parseInt(this.getAttribute('data-sep-idx'), 10);
        LAB_STATE.m2Separators[idx] = !LAB_STATE.m2Separators[idx];
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Mission 3 Start/Stop
    var startBtns = containerEl.querySelectorAll('[data-start-codon]');
    startBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        LAB_STATE.m3Start = this.getAttribute('data-start-codon');
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    var stopBtns = containerEl.querySelectorAll('[data-stop-codon]');
    stopBtns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        LAB_STATE.m3Stop = this.getAttribute('data-stop-codon');
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Mission 4 Dropdowns
    var decodeSelects = containerEl.querySelectorAll('.lab-decode-select');
    decodeSelects.forEach(function(sel) {
      sel.addEventListener('change', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var codon = this.getAttribute('data-codon');
        LAB_STATE.m4Decoded[codon] = this.value;
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
    });

    // Mission 5 Choice
    var m5Btns = containerEl.querySelectorAll('[data-m5-choice]');
    m5Btns.forEach(function(btn) {
      btn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        LAB_STATE.m5Choice = this.getAttribute('data-m5-choice');
        LAB_STATE.feedback = null;
        if (typeof onRerender === 'function') onRerender();
      });
      btn.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          this.click();
        }
      });
    });

    // Check button
    var checkBtn = containerEl.querySelector('#btn-lab-check');
    if (checkBtn) {
      checkBtn.addEventListener('click', function(e) {
        if (e && e.preventDefault) e.preventDefault();
        var m = LAB_STATE.currentMission;
        var pass = false;
        var msg = '';

        if (m === 1) {
          if (LAB_STATE.m1Selection === '5to3') {
            pass = true;
            msg = 'Correct! Ribosomes translocate and read mRNA strictly in the 5′ → 3′ direction.';
          } else if (LAB_STATE.m1Selection === '3to5') {
            msg = 'Incorrect. Translation does not run 3′ → 5′. Ribosomes strictly read mRNA in the 5′ → 3′ direction.';
          } else {
            msg = 'Please select a reading direction before checking.';
          }
        } else if (m === 2) {
          if (LAB_STATE.m2Separators.every(Boolean)) {
            pass = true;
            msg = 'Excellent! You partitioned the continuous sequence into 5 non-overlapping codons.';
          } else {
            msg = 'Please click all 4 separator lines to divide the 15-nucleotide sequence into 5 distinct codons.';
          }
        } else if (m === 3) {
          if (LAB_STATE.m3Start === 'AUG' && LAB_STATE.m3Stop === 'UAA') {
            pass = true;
            msg = 'Spot on! AUG is the universal start codon (Met) and UAA is the stop codon in this sequence.';
          } else {
            msg = 'Check your choices: Start codon is AUG (Methionine); Stop codon is UAA (Termination).';
          }
        } else if (m === 4) {
          var d = LAB_STATE.m4Decoded;
          if (d.AUG === 'Met' && d.GCU === 'Ala' && d.UUU === 'Phe' && d.GGA === 'Gly') {
            pass = true;
            msg = 'Correct decoding! Polypeptide chain synthesized: [Met]–[Ala]–[Phe]–[Gly]–(Stop).';
          } else {
            msg = 'Some codon assignments are incorrect. Review the lookup card: AUG=Met, GCU=Ala, UUU=Phe, GGA=Gly.';
          }
        } else if (m === 5) {
          var showViFb = (mode || '').toLowerCase() !== 'immersion';
          if (LAB_STATE.m5Choice === 'degeneracy') {
            pass = true;
            msg = 'Correct! Degeneracy' + (showViFb ? ' (Tính thoái hóa)' : '') + ' means multiple distinct codons (GCU, GCC, GCA, GCG) code for the same amino acid (Alanine).';
          } else if (LAB_STATE.m5Choice === 'specificity') {
            msg = 'Not quite! Specificity' + (showViFb ? ' (Tính đặc hiệu)' : '') + ' means 1 codon codes for strictly 1 amino acid. Here, MULTIPLE codons specify the same amino acid, which demonstrates Degeneracy' + (showViFb ? ' (Tính thoái hóa)' : '') + '.';
          } else if (LAB_STATE.m5Choice === 'universality') {
            msg = 'Incorrect. Universality means all living species share the same codon dictionary. Multiple codons for 1 amino acid is Degeneracy' + (showViFb ? ' (Tính thoái hóa)' : '') + '.';
          } else if (LAB_STATE.m5Choice === 'continuous') {
            msg = 'Incorrect. Non-overlapping/continuous refers to reading 3 bases sequentially. Multiple codons for 1 amino acid is Degeneracy' + (showViFb ? ' (Tính thoái hóa)' : '') + '.';
          } else {
            msg = 'Please select one of the four properties to test your answer.';
          }
        }

        LAB_STATE.feedback = { pass: pass, text: msg };
        if (pass) {
          LAB_STATE.missionsCompleted[m] = true;
          if (m < 5) {
            LAB_STATE.currentMission = m + 1;
          } else {
            LAB_STATE.completedAll = true;
            if (typeof onCompleteStage === 'function') {
              onCompleteStage();
            }
          }
        }

        if (typeof onRerender === 'function') onRerender();
      });
    }
  }

  // Export globally
  if (typeof window !== 'undefined') {
    window.BioBridgeGeneticCodeLab = {
      getState: function() { return LAB_STATE; },
      reset: resetLab,
      renderVisualLabHtml: renderVisualLabHtml,
      attachVisualLabEvents: attachVisualLabEvents
    };
  }
})();
