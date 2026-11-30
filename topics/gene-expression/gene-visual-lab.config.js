/**
 * BioBridge Visual Lab V2 - Gene Expression Configuration
 * Mechanism-First Redesign (Step 27E21)
 * Action → Visible Biological Change → Explanation → Next Mission
 */
(function() {
  'use strict';

  var GENE_CONFIG = {
    topicId: 'gene-expression',
    topicName: 'Gene Expression',
    topicNameVi: 'Biểu hiện Gene',
    practiceRoute: '#/gene-expression/practice',
    progressRoute: '#/my-progress',
    journeyRoute: '#/gene-expression/journey?review=1',

    tools: [
      {
        id: 'dnaTemplate',
        name: 'Template Strand (3′➔5′)',
        nameVi: 'Mạch khuôn (3′➔5′)',
        icon: '3′══5′',
        badge: 'DNA',
        color: '#0284c7',
        role: 'Non-coding strand read by RNA Polymerase'
      },
      {
        id: 'rnaPolymerase',
        name: 'RNA Polymerase',
        nameVi: 'RNA Polymerase',
        icon: '🧬🫧',
        badge: 'ENZYME',
        color: '#0891b2',
        role: 'Binds promoter and unwinds DNA de novo'
      },
      {
        id: 'mrna',
        name: 'mRNA Transcript (5′➔3′)',
        nameVi: 'Chuỗi mRNA (5′➔3′)',
        icon: '∿∿∿',
        badge: 'RNA',
        color: '#dc2626',
        role: 'Complementary ribonucleotides containing Uracil'
      },
      {
        id: 'ribosome',
        name: 'Ribosome Complex',
        nameVi: 'Phức hệ Ribosome',
        icon: '🍔🔬',
        badge: 'COMPLEX',
        color: '#4f46e5',
        role: 'Small and large subunits assembling at AUG codon'
      },
      {
        id: 'trna',
        name: 'Initiator tRNA (UAC)-Met',
        nameVi: 'tRNA mở đầu mang Met',
        icon: '🌱🔑',
        badge: 'tRNA',
        color: '#059669',
        role: 'Anticodon pairs complementarily with mRNA codon'
      },
      {
        id: 'polypeptide',
        name: 'Release Factor & Chain',
        nameVi: 'Yếu tố giải phóng & Chuỗi',
        icon: '⛓️🌟',
        badge: 'PRODUCT',
        role: 'Peptide bond formation and translation termination'
      }
    ],

    missions: [
      {
        id: 1,
        name: 'Choose Template Strand',
        nameVi: 'Chọn mạch khuôn DNA (Template Strand)',
        goal: 'Identify and place the 3′➔5′ template strand for transcription.',
        goalVi: 'Xác định và gắn mạch khuôn 3′➔5′ để làm khuôn phiên mã.',
        action: 'Select the 3′➔5′ DNA template strand for transcription.',
        actionVi: 'Chọn mạch khuôn DNA 3′➔5′ để làm khuôn phiên mã.',
        requiredTools: ['dnaTemplate'],
        targetMapping: {
          dnaTemplate: 'zone-gene-template'
        },
        scienceRule: 'RNA Polymerase reads the template strand strictly 3′➔5′ to produce an antiparallel 5′➔3′ mRNA transcript.',
        scienceRuleVi: 'RNA Polymerase đọc mạch khuôn theo chiều 3′➔5′ để tổng hợp phân tử mRNA đối song 5′➔3′.',
        hintText: 'Only the 3′→5′ DNA strand serves as the template for transcription.',
        hintTextVi: 'Chỉ có mạch DNA có chiều 3′→5′ mới đóng vai trò làm mạch khuôn cho phiên mã.',
        hintHighlight: 'The lower DNA strand in the transcription bubble is highlighted.',
        hintGhost: 'Drop the Template Strand directly into the highlighted template zone.',
        successMessage: '✓ 3′ ➔ 5′ template strand selected. RNA Polymerase only transcribes from this strand.'
      },
      {
        id: 2,
        name: 'Start Transcription',
        nameVi: 'Khởi đầu phiên mã với RNA Polymerase',
        goal: 'Position RNA Polymerase at the promoter to open the transcription bubble.',
        goalVi: 'Đặt RNA Polymerase vào vùng điều hòa để mở bóng phiên mã.',
        action: 'Position RNA Polymerase at the promoter to open the transcription bubble.',
        actionVi: 'Đặt RNA Polymerase vào vùng promoter để mở bóng phiên mã.',
        requiredTools: ['rnaPolymerase'],
        targetMapping: {
          rnaPolymerase: 'zone-rna-pol'
        },
        scienceRule: 'RNA Polymerase binds the promoter and initiates transcription de novo without an RNA primer.',
        scienceRuleVi: 'RNA Polymerase liên kết với promoter và tự khởi đầu tổng hợp phân tử RNA mà không cần đoạn mồi.',
        hintText: 'RNA Polymerase binds at the promoter upstream of the coding sequence.',
        hintTextVi: 'RNA Polymerase liên kết với vùng promoter ngược dòng trình tự mã hóa.',
        hintHighlight: 'The transcription bubble promoter region is highlighted.',
        hintGhost: 'Place RNA Polymerase inside the transcription bubble on the promoter.',
        successMessage: '✓ RNA Polymerase bound to the promoter and opened the local transcription bubble.'
      },
      {
        id: 3,
        name: 'Build mRNA Transcript',
        nameVi: 'Kéo dài chuỗi phân tử mRNA (5′➔3′)',
        goal: 'Assemble complementary ribonucleotides (A, U, G, C) into the mRNA transcript.',
        goalVi: 'Tổng hợp chuỗi phân tử mRNA theo chiều 5′➔3′.',
        action: 'Synthesize complementary ribonucleotides (A, U, G, C) into the mRNA transcript.',
        actionVi: 'Kéo dài chuỗi mRNA theo nguyên tắc bổ sung A-U, T-A, G-C, C-G.',
        requiredTools: ['mrna'],
        targetMapping: {
          mrna: 'zone-mrna-transcript'
        },
        scienceRule: 'Complementary base pairing in transcription: A➔U, T➔A, G➔C, C➔G; transcript grows 5′➔3′.',
        scienceRuleVi: 'Nguyên tắc bổ sung: A➔U, T➔A, G➔C, C➔G; phân tử mRNA kéo dài theo chiều 5′➔3′.',
        hintText: 'In RNA, Uracil (U) pairs with Adenine (A) in place of Thymine (T).',
        hintTextVi: 'Trong phân tử RNA, Uracil (U) liên kết bổ sung với Adenine (A) thay thế cho Thymine (T).',
        hintHighlight: 'The growing mRNA transcript zone is highlighted.',
        hintGhost: 'Drop the mRNA transcript to complete the transcription phase.',
        successMessage: '✓ mRNA transcript synthesized in 5′ ➔ 3′ direction incorporating Uracil (U).'
      },
      {
        id: 4,
        name: 'Assemble Translation Complex',
        nameVi: 'Lắp ráp phức hệ Ribosome dịch mã',
        goal: 'Position the Ribosome subunits onto the mRNA transcript at the AUG start codon.',
        goalVi: 'Đặt phức hệ Ribosome lên phân tử mRNA ngay tại codon mở đầu AUG.',
        action: 'Position Ribosome subunits onto the mRNA transcript at the AUG start codon.',
        actionVi: 'Đặt các tiểu phần ribosome lên mRNA tại codon mở đầu AUG.',
        requiredTools: ['ribosome'],
        targetMapping: {
          ribosome: 'zone-ribosome-complex'
        },
        scienceRule: 'Ribosome binds mRNA and scans for the AUG start codon to establish the reading frame.',
        scienceRuleVi: 'Ribosome liên kết với mRNA và tìm đúng codon mở đầu AUG để thiết lập khung đọc mã.',
        hintText: 'Small subunit binds mRNA first, followed by the large subunit at AUG.',
        hintTextVi: 'Tiểu phần bé gắn vào mRNA trước, sau đó tiểu phần lớn gắn vào tại vị trí AUG.',
        hintHighlight: 'The Ribosome translation target zone around AUG is highlighted.',
        hintGhost: 'Drop the Ribosome complex encompassing the AUG codon.',
        successMessage: '✓ Ribosome initiation complex assembled at the AUG start codon.'
      },
      {
        id: 5,
        name: 'Match Codon / Anticodon',
        nameVi: 'Khớp bộ ba đối mã (Codon - Anticodon)',
        goal: 'Deliver initiator tRNA with UAC anticodon carrying Methionine (Met) to the AUG codon.',
        goalVi: 'Đưa tRNA mang bộ ba đối mã UAC và amino acid Methionine (Met) khớp vào codon AUG.',
        action: 'Deliver initiator tRNA with UAC anticodon carrying Methionine (Met) to the AUG codon.',
        actionVi: 'Đưa tRNA mở đầu (UAC) mang Met vào vị trí P khớp với AUG.',
        requiredTools: ['trna'],
        targetMapping: {
          trna: 'zone-trna-initiator'
        },
        scienceRule: 'tRNA anticodon UAC pairs complementarily with mRNA codon AUG at the ribosomal P-site.',
        scienceRuleVi: 'Bộ ba đối mã UAC của tRNA khớp bổ sung với codon AUG của mRNA tại vị trí P của ribosome.',
        hintText: 'The AUG start codon pairs with the UAC anticodon on the initiator tRNA.',
        hintTextVi: 'Codon mở đầu AUG liên kết bổ sung với anticodon UAC trên tRNA mở đầu.',
        hintHighlight: 'The ribosomal P-site channel is highlighted.',
        hintGhost: 'Dock the initiator tRNA into the P-site of the ribosome.',
        successMessage: '✓ Initiator tRNA anticodon (UAC) base-paired with AUG start codon.'
      },
      {
        id: 6,
        name: 'Build Polypeptide & Terminate',
        nameVi: 'Kéo dài và giải phóng chuỗi Polypeptide',
        goal: 'Form peptide bonds and deploy Release Factor at the stop codon to release the polypeptide.',
        goalVi: 'Hình thành liên kết peptide và gắn Yếu tố giải phóng tại codon kết thúc để hoàn tất dịch mã.',
        action: 'Form peptide bonds and deploy Release Factor at the stop codon to release the polypeptide.',
        actionVi: 'Tạo liên kết peptide và gắn Yếu tố giải phóng tại codon kết thúc.',
        requiredTools: ['polypeptide'],
        targetMapping: {
          polypeptide: 'zone-polypeptide-release'
        },
        scienceRule: 'Peptide bonds link amino acids; Release Factor recognizes stop codons, releasing the nascent polypeptide.',
        scienceRuleVi: 'Liên kết peptide nối các amino acid; Yếu tố giải phóng nhận diện codon kết thúc và giải phóng chuỗi polypeptide.',
        hintText: 'Stop codons (UAA, UAG, UGA) bind protein release factors, not amino acids.',
        hintTextVi: 'Các codon kết thúc (UAA, UAG, UGA) không mã hóa amino acid mà gắn yếu tố giải phóng.',
        hintHighlight: 'The ribosomal A-site and exit tunnel are highlighted.',
        hintGhost: 'Place the Release Factor and polypeptide chain to complete translation.',
        successMessage: '✓ Peptide bonds formed and polypeptide chain released at stop codon.'
      }
    ],

    evidence: [
      { text: 'DNA template strand (3′➔5′) accurately identified for non-overlapping transcription.', textVi: 'Mạch khuôn DNA 3′➔5′ được nhận diện chính xác cho quá trình phiên mã.' },
      { text: 'RNA Polymerase synthesized mRNA transcript in 5′➔3′ direction incorporating Uracil (U).', textVi: 'RNA Polymerase tổng hợp chuỗi mRNA theo chiều 5′➔3′ có chứa Uracil (U).' },
      { text: 'Ribosomal initiation complex assembled around the AUG start codon.', textVi: 'Phức hệ khởi đầu ribosome được lắp ráp hoàn chỉnh xung quanh codon mở đầu AUG.' },
      { text: 'tRNA anticodon matched complementarily with mRNA codon (AUG ➔ UAC carrying Met).', textVi: 'Anticodon của tRNA khớp bổ sung chính xác với codon trên mRNA (AUG ➔ UAC mang Met).' },
      { text: 'Peptide bonds formed sequentially and nascent polypeptide chain released at stop codon.', textVi: 'Các liên kết peptide hình thành tuần tự và giải phóng chuỗi polypeptide tại codon kết thúc.' }
    ],

    scienceRules: [
      { text: 'Central Dogma: Genetic flow proceeds DNA ➔ RNA (Transcription) ➔ Polypeptide (Translation).', textVi: 'Dòng thông tin di truyền: DNA ➔ RNA (Phiên mã) ➔ Polypeptide (Dịch mã).' },
      { text: 'Transcription Polarity: RNA is synthesized strictly 5′➔3′ complementary to 3′➔5′ template.', textVi: 'Chiều phiên mã: Chuỗi RNA luôn được tổng hợp theo chiều 5′➔3′ bổ sung cho mạch khuôn 3′➔5′.' },
      { text: 'RNA Specificity: RNA contains Uracil (U) instead of Thymine (T) and ribose sugar.', textVi: 'Tính chất RNA: RNA chứa base Uracil (U) thay cho Thymine (T) và đường ribose.' },
      { text: 'Genetic Code: Triplet codons specify amino acids; AUG initiates, while UAA/UAG/UGA terminate.', textVi: 'Mã di truyền: Các bộ ba mã hóa amino acid; AUG khởi đầu, UAA/UAG/UGA kết thúc.' },
      { text: 'Polypeptide vs Protein: Translation yields a linear polypeptide requiring folding to become active protein.', textVi: 'Polypeptide và Protein: Dịch mã tạo chuỗi polypeptide thẳng, cần cuộn gập thành cấu trúc 3D mới là protein.' }
    ],

    rules: [
      { text: 'Central Dogma: Genetic flow proceeds DNA ➔ RNA (Transcription) ➔ Polypeptide (Translation).', textVi: 'Dòng thông tin di truyền: DNA ➔ RNA (Phiên mã) ➔ Polypeptide (Dịch mã).' },
      { text: 'Transcription Polarity: RNA is synthesized strictly 5′➔3′ complementary to 3′➔5′ template.', textVi: 'Chiều phiên mã: Chuỗi RNA luôn được tổng hợp theo chiều 5′➔3′ bổ sung cho mạch khuôn 3′➔5′.' },
      { text: 'RNA Specificity: RNA contains Uracil (U) instead of Thymine (T) and ribose sugar.', textVi: 'Tính chất RNA: RNA chứa base Uracil (U) thay cho Thymine (T) và đường ribose.' },
      { text: 'Genetic Code: Triplet codons specify amino acids; AUG initiates, while UAA/UAG/UGA terminate.', textVi: 'Mã di truyền: Các bộ ba mã hóa amino acid; AUG khởi đầu, UAA/UAG/UGA kết thúc.' },
      { text: 'Polypeptide vs Protein: Translation yields a linear polypeptide requiring folding to become active protein.', textVi: 'Polypeptide và Protein: Dịch mã tạo chuỗi polypeptide thẳng, cần cuộn gập thành cấu trúc 3D mới là protein.' }
    ]
  };

  window.BioBridgeGeneVisualLabConfig = GENE_CONFIG;
})();
