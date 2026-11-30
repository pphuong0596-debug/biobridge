// ==========================================================================
// BIOBRIDGE — STEP 27E67B SGK CONTENT SOURCE PACK
// TOPIC 5: TRANSLATION (Dịch mã)
// Source: SGK Sinh học 12 — Bài 2 Mục 4b: Quá trình dịch mã (pp. 15–16)
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'translation',
      term: 'Translation',
      termVi: 'Dịch mã',
      phonetics: '/trænzˈleɪ.ʃən/',
      slowParts: ['trans', 'la', 'tion'],
      definition: 'The biological process by which the sequence of nucleotide triplets (codons) in mRNA directs the synthesis of a specific sequence of amino acids to form a polypeptide chain at the ribosome.',
      definitionVi: 'Quá trình sinh học trong đó trình tự các bộ ba nucleotide (codon) trên mRNA định hướng tổng hợp trình tự các amino acid để tạo thành chuỗi polypeptide tại ribosome.',
      exampleEn: 'Translation converts the genetic message from nucleic acid language into protein language.',
      exampleVi: 'Dịch mã chuyển đổi thông tin di truyền từ ngôn ngữ axit nucleic sang ngôn ngữ protein.',
      misconceptionNote: 'Translation synthesizes a polypeptide chain; full functional protein structure requires subsequent folding.',
      misconceptionNoteVi: 'Dịch mã tổng hợp chuỗi polypeptide; để trở thành protein chức năng hoàn chỉnh còn cần quá trình gấp cuộn sau dịch mã.',
      relatedTerms: ['Ribosome', 'mRNA', 'tRNA', 'Polypeptide'],
      visualKey: 'translation'
    },
    {
      id: 'ribosome',
      term: 'Ribosome',
      termVi: 'Ribosome',
      phonetics: '/ˈraɪ.bə.soʊm/',
      slowParts: ['ri', 'bo', 'some'],
      definition: 'The macromolecular cellular machine composed of ribosomal RNA (rRNA) and proteins that coordinates the reading of mRNA codons and peptide bond formation.',
      definitionVi: 'Bộ máy phân tử nội bào cấu tạo từ rRNA và protein, phối hợp đọc các codon trên mRNA và xúc tác hình thành liên kết peptide.',
      exampleEn: 'Ribosomes consist of a small subunit and a large subunit that assemble onto mRNA at the start codon.',
      exampleVi: 'Ribosome gồm một tiểu phần nhỏ và một tiểu phần lớn liên kết với nhau trên mRNA tại codon mở đầu.',
      misconceptionNote: 'Ribosomes exist as separate subunits in the cytoplasm and only unite into a functional unit during translation.',
      misconceptionNoteVi: 'Ribosome tồn tại dưới dạng hai tiểu phần rời rạc trong tế bào chất và chỉ kết hợp thành thể hoàn chỉnh khi dịch mã.',
      relatedTerms: ['Small ribosomal subunit', 'Large ribosomal subunit', 'A site', 'P site'],
      visualKey: 'ribosome'
    },
    {
      id: 'smallSubunit',
      term: 'Small ribosomal subunit',
      termVi: 'Tiểu phần nhỏ ribosome',
      phonetics: '/smɔːl ˈraɪ.bə.soʊ.məl ˈsʌbˌjuː.nɪt/',
      slowParts: ['small', 'sub', 'u', 'nit'],
      definition: 'The ribosomal component that binds mRNA and initiator tRNA at the AUG start codon during translation initiation.',
      definitionVi: 'Tiểu phần của ribosome có chức năng liên kết với mRNA và tRNA mở đầu tại codon mở đầu AUG trong giai đoạn khởi đầu.',
      exampleEn: 'Initiation begins when the small ribosomal subunit locates the start codon on mRNA.',
      exampleVi: 'Quá trình khởi đầu bắt đầu khi tiểu phần nhỏ của ribosome định vị đúng codon mở đầu trên mRNA.',
      misconceptionNote: 'The small subunit binds mRNA before the large subunit joins.',
      misconceptionNoteVi: 'Tiểu phần nhỏ liên kết với mRNA trước khi tiểu phần lớn gắn vào.',
      relatedTerms: ['Large ribosomal subunit', 'Initiator tRNA', 'Start codon'],
      visualKey: 'smallSubunit'
    },
    {
      id: 'largeSubunit',
      term: 'Large ribosomal subunit',
      termVi: 'Tiểu phần lớn ribosome',
      phonetics: '/lɑːrdʒ ˈraɪ.bə.soʊ.məl ˈsʌbˌjuː.nɪt/',
      slowParts: ['large', 'sub', 'u', 'nit'],
      definition: 'The ribosomal component containing the peptidyl transferase catalytic center and the three tRNA binding sites (A, P, E).',
      definitionVi: 'Tiểu phần ribosome chứa trung tâm xúc tác liên kết peptide và ba vị trí gắn tRNA (A, P, E).',
      exampleEn: 'The large subunit binds to complete the functional ribosome once initiator tRNA is seated.',
      exampleVi: 'Tiểu phần lớn kết hợp để tạo ribosome hoàn chỉnh sau khi tRNA mở đầu đã vào đúng vị trí.',
      misconceptionNote: 'Peptide bonds are catalyzed by rRNA in the large subunit, not the small subunit.',
      misconceptionNoteVi: 'Liên kết peptide được xúc tác bởi rRNA ở tiểu phần lớn, không phải ở tiểu phần nhỏ.',
      relatedTerms: ['Small ribosomal subunit', 'Peptide bond', 'A site', 'P site'],
      visualKey: 'largeSubunit'
    },
    {
      id: 'mrna',
      term: 'Messenger RNA (mRNA)',
      termVi: 'RNA thông tin (mRNA)',
      phonetics: '/ˈmes.ɪn.dʒɚ ˌɑːr.enˈeɪ/',
      slowParts: ['mes', 'sen', 'ger', 'RNA'],
      definition: 'The single-stranded RNA molecule transcribed from DNA that carries the genetic sequence of codons to the ribosome for protein synthesis.',
      definitionVi: 'Phân tử RNA mạch đơn được phiên mã từ DNA, mang trình tự các bộ ba codon đến ribosome để tổng hợp protein.',
      exampleEn: 'The mRNA molecule is decoded codon by codon in the 5′ to 3′ direction.',
      exampleVi: 'Phân tử mRNA được đọc theo từng codon theo chiều từ đầu 5′ đến 3′.',
      misconceptionNote: 'mRNA serves as a temporary transcript and is eventually degraded by cellular ribonucleases.',
      misconceptionNoteVi: 'mRNA đóng vai trò bản phiên mã trung gian và cuối cùng sẽ bị phân giải bởi các enzyme ribonuclease.',
      relatedTerms: ['Codon', 'Reading frame', 'Translation'],
      visualKey: 'mrna'
    },
    {
      id: 'trna',
      term: 'Transfer RNA (tRNA)',
      termVi: 'RNA vận chuyển (tRNA)',
      phonetics: '/ˈtræns.fɚ ˌɑːr.enˈeɪ/',
      slowParts: ['trans', 'fer', 'RNA'],
      definition: 'The cloverleaf-shaped adaptor RNA molecule that carries a specific amino acid at its 3′ CCA end and possesses an anticodon loop to match mRNA codons.',
      definitionVi: 'Phân tử RNA đóng vai trò thích ứng hình lá chẻ ba, mang amino acid đặc hiệu ở đầu 3′ và chứa bộ ba đối mã (anticodon) bổ sung với codon trên mRNA.',
      exampleEn: 'Each tRNA carries exactly one amino acid corresponding to its specific anticodon triplet.',
      exampleVi: 'Mỗi phân tử tRNA mang đúng một loại amino acid tương ứng với bộ ba đối mã anticodon đặc hiệu của nó.',
      misconceptionNote: 'tRNA brings amino acids to the ribosome; it does not code for them directly.',
      misconceptionNoteVi: 'tRNA vận chuyển amino acid đến ribosome; nó không trực tiếp mang mã di truyền mà chỉ khớp mã bổ sung.',
      relatedTerms: ['Anticodon', 'Amino acid', 'Initiator tRNA'],
      visualKey: 'trna'
    },
    {
      id: 'codon',
      term: 'Codon',
      termVi: 'Codon (Bộ ba mã hóa)',
      phonetics: '/ˈkoʊ.dɑːn/',
      slowParts: ['co', 'don'],
      definition: 'A sequence of three consecutive ribonucleotides on mRNA that specifies an amino acid or a termination signal.',
      definitionVi: 'Trình tự gồm ba ribonucleotide liên tiếp trên mRNA quy định một amino acid hoặc tín hiệu kết thúc.',
      exampleEn: 'The ribosome moves along mRNA three nucleotides at a time, reading one codon per step.',
      exampleVi: 'Ribosome dịch chuyển dọc theo mRNA mỗi lần ba nucleotide, đọc từng codon một.',
      misconceptionNote: 'Codons reside on mRNA, while anticodons reside on tRNA.',
      misconceptionNoteVi: 'Codon nằm trên mRNA, trong khi anticodon nằm trên tRNA.',
      relatedTerms: ['Anticodon', 'Reading frame', 'Start codon'],
      visualKey: 'codon'
    },
    {
      id: 'anticodon',
      term: 'Anticodon',
      termVi: 'Anticodon (Bộ ba đối mã)',
      phonetics: '/ˌæn.tiˈkoʊ.dɑːn/',
      slowParts: ['an', 'ti', 'co', 'don'],
      definition: 'A triplet of nucleotide bases on a tRNA molecule that base-pairs antiparallel and complementary with a corresponding codon on mRNA.',
      definitionVi: 'Bộ ba nucleotide trên phân tử tRNA bắt cặp bổ sung và đối song song với codon tương ứng trên mRNA.',
      exampleEn: 'An mRNA codon 5′–AUG–3′ pairs with an initiator tRNA anticodon 3′–UAC–5′.',
      exampleVi: 'Codon mRNA 5′–AUG–3′ bắt cặp với anticodon 3′–UAC–5′ trên tRNA mở đầu.',
      misconceptionNote: 'Anticodon base-pairs antiparallel to mRNA: 3′ to 5′ matches 5′ to 3′.',
      misconceptionNoteVi: 'Anticodon bắt cặp đối song song với mRNA: đầu 3′→5′ khớp với đầu 5′→3′ của codon.',
      relatedTerms: ['Codon', 'tRNA', 'Complementary base pairing'],
      visualKey: 'anticodon'
    },
    {
      id: 'aminoAcid',
      term: 'Amino acid',
      termVi: 'Amino acid',
      phonetics: '/əˈmiː.noʊ ˈæs.ɪd/',
      slowParts: ['a', 'mi', 'no', 'a', 'cid'],
      definition: 'The organic building block of proteins, linked together by peptide bonds during translation.',
      definitionVi: 'Đơn phân hữu cơ cấu tạo nên protein, được liên kết với nhau bằng các liên kết peptide trong quá trình dịch mã.',
      exampleEn: 'Twenty standard amino acids are specified by 61 sense codons in the genetic code.',
      exampleVi: '20 loại amino acid tiêu chuẩn được mã hóa bởi 61 codon có nghĩa trong bảng mã di truyền.',
      misconceptionNote: 'Amino acids do not bind mRNA directly; they are delivered exclusively by tRNAs.',
      misconceptionNoteVi: 'Amino acid không liên kết trực tiếp với mRNA mà luôn được vận chuyển bởi tRNA.',
      relatedTerms: ['Polypeptide', 'Peptide bond', 'tRNA'],
      visualKey: 'aminoAcid'
    },
    {
      id: 'initiatorTRNA',
      term: 'Initiator tRNA',
      termVi: 'tRNA mở đầu',
      phonetics: '/ɪˈnɪʃ.i.eɪ.t̬ɚ ˌtiː.ɑːr.enˈeɪ/',
      slowParts: ['initiator', 't R N A'],
      definition: 'The specialized tRNA carrying methionine (or fMet in prokaryotes) that binds the AUG start codon to begin translation.',
      definitionVi: 'Phân tử tRNA đặc hiệu mang methionine (hoặc fMet ở sinh vật nhân sơ) liên kết với codon mở đầu AUG để bắt đầu dịch mã.',
      exampleEn: 'The initiator tRNA enters directly into the P site of the assembled ribosome.',
      exampleVi: 'tRNA mở đầu tiến thẳng vào vị trí P của ribosome sau khi lắp ráp hoàn chỉnh.',
      misconceptionNote: 'Initiator tRNA is the only tRNA that enters the P site directly without first entering the A site.',
      misconceptionNoteVi: 'tRNA mở đầu là tRNA duy nhất đi thẳng vào vị trí P mà không qua vị trí A.',
      relatedTerms: ['Start codon', 'P site', 'Methionine'],
      visualKey: 'initiatorTRNA'
    },
    {
      id: 'aSite',
      term: 'A site (Aminoacyl site)',
      termVi: 'Vị trí A (Vị trí Aminoacyl)',
      phonetics: '/eɪ saɪt/',
      slowParts: ['A', 'site'],
      definition: 'The ribosomal binding site that accommodates an incoming aminoacyl-tRNA carrying the next amino acid to be added.',
      definitionVi: 'Vị trí trên ribosome đón nhận phân tử aminoacyl-tRNA mang amino acid kế tiếp chuẩn bị gắn vào chuỗi.',
      exampleEn: 'During elongation, each new aminoacyl-tRNA first enters the ribosomal A site.',
      exampleVi: 'Trong giai đoạn kéo dài, mỗi phân tử aminoacyl-tRNA mới đều bước vào vị trí A trước tiên.',
      misconceptionNote: 'The A site accepts all incoming aminoacyl-tRNAs except the initiator tRNA.',
      misconceptionNoteVi: 'Vị trí A tiếp nhận tất cả các aminoacyl-tRNA mới vào, ngoại trừ tRNA mở đầu.',
      relatedTerms: ['P site', 'E site', 'Elongation'],
      visualKey: 'aSite'
    },
    {
      id: 'pSite',
      term: 'P site (Peptidyl site)',
      termVi: 'Vị trí P (Vị trí Peptidyl)',
      phonetics: '/piː saɪt/',
      slowParts: ['P', 'site'],
      definition: 'The ribosomal binding site that holds the tRNA carrying the growing polypeptide chain.',
      definitionVi: 'Vị trí trên ribosome giữ phân tử tRNA đang mang chuỗi polypeptide đang kéo dài.',
      exampleEn: 'The peptide bond forms between the amino acid at the A site and the peptide chain at the P site.',
      exampleVi: 'Liên kết peptide được tạo thành giữa amino acid ở vị trí A và chuỗi peptide ở vị trí P.',
      misconceptionNote: 'After peptide bond formation, the tRNA in the P site becomes deacylated (empty).',
      misconceptionNoteVi: 'Sau khi liên kết peptide hình thành, tRNA ở vị trí P trở thành tRNA tự do (rỗng amino acid).',
      relatedTerms: ['A site', 'E site', 'Peptide bond'],
      visualKey: 'pSite'
    },
    {
      id: 'eSite',
      term: 'E site (Exit site)',
      termVi: 'Vị trí E (Vị trí thoát)',
      phonetics: '/iː saɪt/',
      slowParts: ['E', 'site'],
      definition: 'The ribosomal site where the deacylated (uncharged) tRNA is released from the ribosome after translocation.',
      definitionVi: 'Vị trí trên ribosome nơi tRNA đã giải phóng amino acid được tách rời và thoát khỏi ribosome.',
      exampleEn: 'The empty tRNA is discharged from the E site into the cytoplasm to be recharged.',
      exampleVi: 'tRNA tự do thoát ra ngoài từ vị trí E vào tế bào chất để tiếp tục được gắn amino acid mới.',
      misconceptionNote: 'tRNAs do not stay attached to the ribosome; they are recycled continuously.',
      misconceptionNoteVi: 'tRNA không bám vĩnh viễn vào ribosome mà được giải phóng và tái sử dụng liên tục.',
      relatedTerms: ['A site', 'P site', 'Translocation'],
      visualKey: 'eSite'
    },
    {
      id: 'peptideBond',
      term: 'Peptide bond',
      termVi: 'Liên kết peptide',
      phonetics: '/ˈpep.taɪd bɑːnd/',
      slowParts: ['pep', 'tide', 'bond'],
      definition: 'The covalent chemical bond formed between the carboxyl group of one amino acid and the amino group of another during elongation.',
      definitionVi: 'Liên kết cộng hóa trị hình thành giữa nhóm carboxyl của một amino acid với nhóm amino của amino acid kế tiếp.',
      exampleEn: 'Peptidyl transferase activity of rRNA catalyzes peptide bond formation inside the large subunit.',
      exampleVi: 'Hoạt tính peptidyl transferase của rRNA xúc tác tạo liên kết peptide bên trong tiểu phần lớn.',
      misconceptionNote: 'Peptide bond formation releases a water molecule (condensation reaction).',
      misconceptionNoteVi: 'Sự hình thành liên kết peptide là phản ứng trùng ngưng giải phóng một phân tử nước.',
      relatedTerms: ['Amino acid', 'Polypeptide', 'Large ribosomal subunit'],
      visualKey: 'peptideBond'
    },
    {
      id: 'polypeptide',
      term: 'Polypeptide',
      termVi: 'Chuỗi polypeptide',
      phonetics: '/ˌpɑː.liˈpep.taɪd/',
      slowParts: ['po', 'ly', 'pep', 'tide'],
      definition: 'A continuous, unbranched chain of amino acids joined by peptide bonds, synthesized during translation.',
      definitionVi: 'Chuỗi polymer liên tục, không phân nhánh gồm các amino acid nối với nhau bằng liên kết peptide.',
      exampleEn: 'The polypeptide chain grows amino-to-carboxyl as the ribosome translocates along mRNA.',
      exampleVi: 'Chuỗi polypeptide kéo dài theo chiều từ đầu amino đến đầu carboxyl khi ribosome di chuyển dọc mRNA.',
      misconceptionNote: 'A newly made polypeptide must fold into its 3D conformation to become an active protein.',
      misconceptionNoteVi: 'Chuỗi polypeptide mới tổng hợp cần gấp cuộn thành cấu trúc không gian 3D để trở thành protein có hoạt tính.',
      relatedTerms: ['Protein', 'Amino acid', 'Peptide bond'],
      visualKey: 'polypeptide'
    },
    {
      id: 'releaseFactor',
      term: 'Release factor',
      termVi: 'Yếu tố giải phóng',
      phonetics: '/rɪˈliːs ˈfæk.tɚ/',
      slowParts: ['re', 'lease', 'fac', 'tor'],
      definition: 'A protein that recognizes a stop codon (UAA, UAG, UGA) in the A site and promotes the hydrolysis and release of the completed polypeptide.',
      definitionVi: 'Protein nhận biết codon kết thúc (UAA, UAG, UGA) tại vị trí A, thúc đẩy thủy phân giải phóng chuỗi polypeptide hoàn chỉnh.',
      exampleEn: 'Because no tRNA matches stop codons, a release factor binds to terminate translation.',
      exampleVi: 'Vì không có tRNA nào tương ứng với codon kết thúc, yếu tố giải phóng sẽ gắn vào để dừng dịch mã.',
      misconceptionNote: 'Stop codons bind release factors, NOT a "stop tRNA".',
      misconceptionNoteVi: 'Codon kết thúc liên kết với yếu tố giải phóng (protein), KHÔNG phải là một "tRNA kết thúc".',
      relatedTerms: ['Stop codon', 'Termination', 'Polypeptide'],
      visualKey: 'releaseFactor'
    },
    {
      id: 'polysome',
      term: 'Polysome (Polyribosome)',
      termVi: 'Polysome (Polyribosome)',
      phonetics: '/ˈpɑː.li.soʊm/',
      slowParts: ['po', 'ly', 'some'],
      definition: 'A complex of multiple ribosomes simultaneously translating a single mRNA molecule, greatly increasing protein synthesis efficiency.',
      definitionVi: 'Phức hợp gồm nhiều ribosome cùng đồng thời trượt trên một phân tử mRNA, giúp tăng mạnh hiệu suất tổng hợp protein.',
      exampleEn: 'A single mRNA covered with polysomes can produce multiple identical polypeptide chains in a short period.',
      exampleVi: 'Một phân tử mRNA có phức hệ polysome có thể tạo ra nhiều chuỗi polypeptide giống hệt nhau trong thời gian ngắn.',
      misconceptionNote: 'Polysomes make multiple copies of the same polypeptide from one mRNA, not different proteins.',
      misconceptionNoteVi: 'Polysome tạo ra nhiều bản sao của cùng một loại polypeptide từ một mRNA, không phải tạo ra các protein khác nhau.',
      relatedTerms: ['Ribosome', 'mRNA', 'Translation efficiency'],
      visualKey: 'polysome'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'translation',
    title: 'Translation',
    titleVi: 'Dịch mã',
    storageKey: 'biobridge-translation-state',
    estimatedDurationMinutes: 36,
    accentColor: '#3B82F6',
    catalogStatus: 'coming-soon',
    status: 'coming-soon',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 2 — Quá trình dịch mã (Mục 4b)',
      pdfPages: '17–18',
      printedPages: '15–16',
      coreOnly: true
    },
    metadata: {
      id: 'translation',
      title: 'Translation',
      titleVi: 'Quá trình dịch mã',
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      domainVi: 'Di truyền phân tử',
      order: 5,
      status: 'active',
      catalogStatus: 'available',
      estimatedMinutes: 36,
      coreTermCount: 17,
      totalStages: 8,
      storageKey: 'biobridge-translation-state'
    },

    overview: {
      tagline: 'Discover how ribosomes, mRNA, and tRNA collaborate to synthesize polypeptide chains from codons.',
      taglineVi: 'Khám phá cách ribosome, mRNA và tRNA phối hợp để tổng hợp chuỗi polypeptide từ các codon.',
      description: 'Follow the molecular machinery of translation through initiation, elongation across A, P, and E sites, and termination at stop codons.',
      descriptionVi: 'Theo dõi cơ chế dịch mã ở mức độ phân tử qua 3 giai đoạn: khởi đầu, kéo dài qua các vị trí A, P, E và kết thúc tại codon kết thúc.',
      keyQuestion: 'How does the sequence of ribonucleotide codons on mRNA dictate the precise order of amino acids in a polypeptide chain?',
      keyQuestionVi: 'Trình tự các codon trên mRNA quy định chính xác thứ tự các amino acid trong chuỗi polypeptide như thế nào?'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', shortTitle: 'Discover', titleVi: 'Khám phá', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 3, progressOnComplete: 9, route: '#/translation/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', shortTitle: 'BioLexicon', titleVi: 'Từ vựng cốt lõi', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 8, progressOnComplete: 23, route: '#/translation/biolexicon' },
      { id: 'translationInitiation', order: 3, title: 'Components & Initiation', shortTitle: 'Initiation', titleVi: 'Thành phần & Khởi đầu', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 14, progressOnComplete: 40, route: '#/translation/initiation' },
      { id: 'elongationTermination', order: 4, title: 'Elongation & Termination', shortTitle: 'Elongation', titleVi: 'Kéo dài & Kết thúc', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 20, progressOnComplete: 55, route: '#/translation/elongation' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', shortTitle: 'Lab', titleVi: 'Phòng thí nghiệm ảo', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 26, progressOnComplete: 71, route: '#/translation/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', shortTitle: 'Practice', titleVi: 'Luyện tập & Thử thách', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 31, progressOnComplete: 85, route: '#/translation/practice' },
      { id: 'explain', order: 7, title: 'Explain', shortTitle: 'Explain', titleVi: 'Giải thích khoa học', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 34, progressOnComplete: 94, route: '#/translation/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', shortTitle: 'Check & Reflect', titleVi: 'Kiểm tra & Phản chiếu', duration: 2, minutes: 2, timeEstimate: '2 min', cumulativeMinutes: 36, progressOnComplete: 100, route: '#/translation/check-reflect' }
    ],

    discover: {
      title: 'From RNA Codons to Functional Proteins',
      titleVi: 'Từ các codon RNA đến protein chức năng',
      drivingQuestion: 'How does the nucleotide sequence of mRNA become an amino-acid sequence in a protein?',
      drivingQuestionVi: 'Bằng cách nào trình tự nucleotide trên mRNA được chuyển hóa thành trình tự amino acid trong phân tử protein?',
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
      },
      questions: [
        {
          id: 'q1',
          question: 'Where does the translation process take place in the cell?',
          questionVi: 'Quá trình dịch mã diễn ra ở đâu trong tế bào?',
          options: [
            { id: 'a', text: 'At the ribosome in the cytoplasm', textVi: 'Tại ribosome trong tế bào chất' },
            { id: 'b', text: 'Inside the nucleolus only', textVi: 'Chỉ bên trong hạch nhân' },
            { id: 'c', text: 'On DNA polymerase', textVi: 'Trên enzyme DNA polymerase' },
            { id: 'd', text: 'Inside lysosomes', textVi: 'Trong lysosome' }
          ],
          correctOptionId: 'a',
          explanation: 'Translation occurs at ribosomes located in the cytoplasm (free ribosomes or on the rough endoplasmic reticulum).',
          explanationVi: 'Dịch mã diễn ra tại các ribosome nằm trong tế bào chất (ribosome tự do hoặc gắn trên màng lưới nội chất hạt).'
        },
        {
          id: 'q2',
          question: 'Which RNA molecule transports specific amino acids to the ribosome?',
          questionVi: 'Phân tử RNA nào vận chuyển các amino acid đặc hiệu đến ribosome?',
          options: [
            { id: 'a', text: 'mRNA (messenger RNA)', textVi: 'mRNA (RNA thông tin)' },
            { id: 'b', text: 'snRNA', textVi: 'snRNA' },
            { id: 'c', text: 'tRNA (transfer RNA)', textVi: 'tRNA (RNA vận chuyển)' },
            { id: 'd', text: 'rRNA only', textVi: 'Chỉ riêng rRNA' }
          ],
          correctOptionId: 'c',
          explanation: 'tRNA carries a specific amino acid at its 3′ end and recognizes mRNA codons via its complementary anticodon.',
          explanationVi: 'tRNA mang amino acid đặc hiệu ở đầu 3′ và nhận diện codon trên mRNA nhờ bộ ba đối mã anticodon bổ sung.'
        },
        {
          id: 'q3',
          question: 'What occurs when the ribosome encounters a stop codon (UAA, UAG, UGA)?',
          questionVi: 'Hiện tượng gì xảy ra khi ribosome gặp một codon kết thúc (UAA, UAG, UGA)?',
          options: [
            { id: 'a', text: 'A special "stop amino acid" is inserted', textVi: 'Một "amino acid kết thúc" đặc biệt được gắn vào' },
            { id: 'b', text: 'Release factors bind, translation terminates, and the polypeptide is released', textVi: 'Yếu tố giải phóng gắn vào, dịch mã dừng lại và chuỗi polypeptide được giải phóng' },
            { id: 'c', text: 'The ribosome starts translating backwards', textVi: 'Ribosome bắt đầu dịch mã ngược lại' },
            { id: 'd', text: 'mRNA transforms into DNA', textVi: 'mRNA biến đổi thành DNA' }
          ],
          correctOptionId: 'b',
          explanation: 'Stop codons lack matching tRNAs; release factors bind, triggering the release of the newly formed polypeptide chain and ribosomal disassembly.',
          explanationVi: 'Các codon kết thúc không có tRNA tương ứng; yếu tố giải phóng gắn vào kích hoạt giải phóng chuỗi polypeptide và giải thể ribosome.'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS
    },

    visualLab: {
      title: 'Build the Translation Cycle',
      titleVi: 'Mô phỏng chu trình dịch mã',
      missions: [
        { id: 'm1', title: 'Small Subunit Binding', titleVi: 'Gắn tiểu phần nhỏ', instruction: 'Bind the small ribosomal subunit to the 5′ region of mRNA at the AUG codon.' },
        { id: 'm2', title: 'Initiator tRNA Placement', titleVi: 'Khớp tRNA mở đầu', instruction: 'Match initiator tRNA (anticodon 3′–UAC–5′ carrying Met) to start codon AUG.' },
        { id: 'm3', title: 'Large Subunit Assembly', titleVi: 'Lắp ráp tiểu phần lớn', instruction: 'Join the large ribosomal subunit to form a complete, functional ribosome with initiator tRNA in P site.' },
        { id: 'm4', title: 'A Site Entry & Peptide Bond', titleVi: 'Vào vị trí A & Tạo liên kết peptide', instruction: 'Bring an aminoacyl-tRNA into A site and catalyze peptide bond formation.' },
        { id: 'm5', title: 'Translocation A → P → E', titleVi: 'Chuyển vị trí A → P → E', instruction: 'Translocate ribosome 5′→3′: shift empty tRNA to E site and peptidyl-tRNA to P site.' },
        { id: 'm6', title: 'Termination & Release', titleVi: 'Kết thúc & Giải phóng polypeptide', instruction: 'Encounter a stop codon, recruit release factor, and release the completed polypeptide.' }
      ]
    },

    practice: {
      activities: [
        { id: 'translationComponents', type: 'matching', category: 'core', core: true, title: 'Translation Components', titleVi: 'Các thành phần dịch mã', description: 'Match ribosomes, mRNA, tRNA, and codons to their precise roles in translation.', descriptionVi: 'Ghép ribosome, mRNA, tRNA và codon với vai trò chính xác trong dịch mã.' },
        { id: 'codonAnticodonMatch', type: 'pairing', category: 'core', core: true, title: 'Codon–Anticodon Match', titleVi: 'Khớp cặp Codon – Anticodon', description: 'Pair 5′→3′ mRNA codons with their antiparallel 3′→5′ tRNA anticodons.', descriptionVi: 'Ghép cặp các codon mRNA 5′→3′ với anticodon tRNA 3′→5′ đối song song tương ứng.' },
        { id: 'orderTranslationStages', type: 'sequencing', category: 'core', core: true, title: 'Order Translation Stages', titleVi: 'Sắp xếp các giai đoạn dịch mã', description: 'Sequence the stages of translation correctly: initiation, elongation, termination.', descriptionVi: 'Sắp xếp đúng thứ tự các giai đoạn dịch mã: khởi đầu, kéo dài, kết thúc.' },
        { id: 'apeSiteDetective', type: 'scenario', category: 'challenge', title: 'A/P/E Site Detective', titleVi: 'Thử thách vị trí A, P, E', description: 'Identify what occupies the A, P, and E ribosomal sites at different moments of elongation.', descriptionVi: 'Xác định thành phần tại các vị trí A, P, E của ribosome ở các thời điểm kéo dài.' },
        { id: 'spotTranslationError', type: 'error-detection', category: 'challenge', title: 'Spot Translation Errors', titleVi: 'Phát hiện lỗi sai dịch mã', description: 'Detect misconceptions regarding start codons, stop signals, and peptide bond synthesis.', descriptionVi: 'Phát hiện các nhận định sai về codon mở đầu, tín hiệu kết thúc và liên kết peptide.' },
        { id: 'mistakeReview', type: 'adaptive-review', category: 'adaptive', title: 'Adaptive Mistake Review', titleVi: 'Ôn tập lỗi sai thích ứng', description: 'Revisit missed questions and solidify understanding of translation mechanics.', descriptionVi: 'Ôn tập lại các câu hỏi chưa làm đúng và củng cố vững chắc cơ chế dịch mã.' }
      ]
    },

    explain: {
      prompt: 'Explain how the ribosome, mRNA, and tRNA work together to synthesize a polypeptide from initiation to termination.',
      promptVi: 'Hãy giải thích cách ribosome, mRNA và tRNA phối hợp để tổng hợp chuỗi polypeptide từ giai đoạn khởi đầu đến kết thúc.',
      keyTerms: [
        { term: 'Translation', termVi: 'Dịch mã' },
        { term: 'Ribosome', termVi: 'Ribosome' },
        { term: 'Initiator tRNA', termVi: 'tRNA mở đầu' },
        { term: 'Start codon (AUG)', termVi: 'Codon mở đầu (AUG)' },
        { term: 'A site / P site / E site', termVi: 'Vị trí A, P, E' },
        { term: 'Peptide bond', termVi: 'Liên kết peptide' },
        { term: 'Translocation (5′→3′)', termVi: 'Chuyển vị (5′→3′)' },
        { term: 'Stop codon (UAA, UAG, UGA)', termVi: 'Codon kết thúc' },
        { term: 'Release factor', termVi: 'Yếu tố giải phóng' },
        { term: 'Polysome (Polyribosome)', termVi: 'Cụm polyribosome' }
      ],
      languageSupport: {
        transitions: ['First / Initially', 'Next / Subsequently', 'During elongation', 'Simultaneously', 'Finally / In termination'],
        signalWords: ['initiation complex', 'codon-anticodon pairing', 'peptidyl transferase', 'translocation', 'polypeptide release']
      },
      usefulFrames: [
        { en: 'Translation initiates when the small ribosomal subunit binds mRNA and locates the start codon AUG...', vi: 'Dịch mã bắt đầu khi tiểu phần nhỏ ribosome liên kết với mRNA và định vị codon mở đầu AUG...' },
        { en: 'During elongation, each incoming aminoacyl-tRNA docks at the A site, followed by peptide bond formation...', vi: 'Trong quá trình kéo dài, mỗi aminoacyl-tRNA gắn vào vị trí A, sau đó hình thành liên kết peptide...' },
        { en: 'The ribosome translocates strictly in the 5′ to 3′ direction along the mRNA transcript...', vi: 'Ribosome dịch chuyển nghiêm ngặt theo chiều 5′ đến 3′ dọc theo phân tử mRNA...' },
        { en: 'Termination occurs when a stop codon enters the A site and recruits a release factor...', vi: 'Quá trình kết thúc xảy ra khi một codon kết thúc tiến vào vị trí A và gắn yếu tố giải phóng...' }
      ],
      criteria: [
        { id: 'definition', label: '1. Defines translation as polypeptide synthesis from mRNA codons', labelVi: 'Định nghĩa đúng dịch mã', requiredPatterns: [/translation|polypeptide\s+synthesis|synthesiz(e|ing)\s+a\s+polypeptide|dịch\s+mã|tổng\s+hợp\s+polypeptide/i] },
        { id: 'subunits', label: '2. Identifies roles of small and large ribosomal subunits', labelVi: 'Vai trò 2 tiểu phần ribosome', requiredPatterns: [/small\s+(and\s+large\s+)?subunit|large\s+subunit|tiểu\s+phần\s+nhỏ|tiểu\s+phần\s+lớn/i] },
        { id: 'initiation', label: '3. Details initiation at AUG with initiator tRNA (Met)', labelVi: 'Khởi đầu tại AUG mang Met', requiredPatterns: [/start\s+codon|aug|initiator\s+trna|methionine|met|codon\s+mở\s+đầu/i] },
        { id: 'apeSites', label: '4. Explains elongation through A, P, E sites and peptide bonds', labelVi: 'Vị trí A, P, E & liên kết peptide', requiredPatterns: [/a\s+site|p\s+site|e\s+site|peptide\s+bond|vị\s+trí\s+[ape]|liên\s+kết\s+peptide/i] },
        { id: 'direction', label: '5. Identifies 5′ → 3′ movement of ribosome along mRNA', labelVi: 'Chiều di chuyển 5′ → 3′', requiredPatterns: [/5[′']?\s*(→|to|-)\s*3[′']?|5\s*to\s*3/i] },
        { id: 'termination', label: '6. Explains termination at stop codon with release factor', labelVi: 'Kết thúc bằng codon dừng & yếu tố giải phóng', requiredPatterns: [/stop\s+codon|uaa|uag|uga|release\s+factor|codon\s+kết\s+thúc|yếu\s+tố\s+giải\s+phóng/i] },
        { id: 'polysomes', label: '7. Highlights polyribosomes increasing translation efficiency', labelVi: 'Ý nghĩa của polysome', requiredPatterns: [/polysome|polyribosome|multiple\s+ribosomes|nhiều\s+ribosome|hiệu\s+suất/i] }
      ],
      rubric: [
        { id: 'r1', text: 'Defines translation as synthesis of a polypeptide based on mRNA codons', textVi: 'Định nghĩa đúng dịch mã là quá trình tổng hợp chuỗi polypeptide theo các codon trên mRNA' },
        { id: 'r2', text: 'Identifies roles of small and large ribosomal subunits', textVi: 'Nêu rõ vai trò của tiểu phần nhỏ và tiểu phần lớn ribosome' },
        { id: 'r3', text: 'Explains initiation at AUG start codon with initiator tRNA carrying Met', textVi: 'Giải thích đúng giai đoạn khởi đầu tại codon AUG cùng tRNA mở đầu mang Met' },
        { id: 'r4', text: 'Describes elongation across A, P, and E sites with peptide bond catalysis', textVi: 'Mô tả quá trình kéo dài qua các vị trí A, P, E và hình thành liên kết peptide' },
        { id: 'r5', text: 'Identifies 5′ → 3′ movement of ribosome along mRNA', textVi: 'Nêu đúng chiều di chuyển 5′ → 3′ của ribosome dọc theo mRNA' },
        { id: 'r6', text: 'Explains termination at stop codon (UAA/UAG/UGA) with release factor', textVi: 'Giải thích đúng giai đoạn kết thúc tại codon dừng nhờ yếu tố giải phóng' },
        { id: 'r7', text: 'Mentions polysome formation increasing protein synthesis efficiency', textVi: 'Nhắc đến hiện tượng polysome giúp tăng hiệu suất tổng hợp protein' }
      ],
      misconceptions: [
        {
          id: 'proteinDirectProduct',
          pattern: /translation\s+(directly\s+)?produces\s+a\s+functional\s+protein/i,
          feedback: 'Note: Translation synthesizes a linear polypeptide chain; post-translational folding and modifications are required to produce a functional protein.'
        },
        {
          id: 'trnaEntersEsite',
          pattern: /incoming\s+trna\s+enters\s+(at\s+the\s+)?e\s+site/i,
          feedback: 'Incoming aminoacyl-tRNAs enter at the A site; the E site is strictly the exit site for uncharged tRNAs.'
        }
      ],
      modelAnswerEn: 'Translation is the biological process by which ribosomes synthesize a specific polypeptide chain based on the sequence of codons on an mRNA molecule. In initiation, the small ribosomal subunit binds near the 5′ cap of mRNA and identifies the start codon AUG. The initiator tRNA carrying methionine binds to AUG in the P site, and the large subunit docks to complete the initiation complex. During elongation, an incoming aminoacyl-tRNA binds to the matching codon in the A site. A peptide bond is synthesized between amino acids by peptidyl transferase. The ribosome translocates 5′ to 3′ by one codon, moving the uncharged tRNA to the E site to exit, and shifting the peptidyl-tRNA into the P site, leaving the A site open. When the ribosome encounters a stop codon (UAA, UAG, UGA), release factors bind, triggering polypeptide release and subunit dissociation. Multiple ribosomes often translate one mRNA simultaneously forming polyribosomes to maximize protein output.',
      modelAnswerVi: 'Dịch mã là quá trình tổng hợp chuỗi polypeptide theo trình tự các codon trên phân tử mRNA. Giai đoạn khởi đầu: tiểu phần nhỏ ribosome gắn vào đầu 5′ của mRNA và tìm đến codon mở đầu AUG; tRNA mở đầu mang methionine khớp với AUG tại vị trí P; tiểu phần lớn liên kết tạo ribosome hoàn chỉnh. Giai đoạn kéo dài: aminoacyl-tRNA tiếp theo tiến vào vị trí A, hình thành liên kết peptide giữa các amino acid nhờ peptidyl transferase; ribosome dịch chuyển 5′ → 3′ đúng một bộ ba, đẩy tRNA rỗng sang vị trí E để rời đi và đưa chuỗi peptidyl-tRNA sang vị trí P, giải phóng vị trí A. Giai đoạn kết thúc: khi ribosome gặp codon kết thúc (UAA, UAG, UGA), yếu tố giải phóng gắn vào làm giải phóng chuỗi polypeptide và giải thể ribosome. Hiện tượng polyribosome cho phép nhiều ribosome cùng trượt trên 1 mRNA để tạo nhanh nhiều chuỗi polypeptide giống nhau.'
    },

    checkReflect: {
      title: 'Final Check & Reflection · Translation',
      titleVi: 'Kiểm tra cuối & Tự đánh giá · Dịch mã',
      finalCheck: {
        questions: [
          {
            id: 'fc1',
            question: 'What is the fundamental biological outcome of translation?',
            questionVi: 'Kết quả sinh học cơ bản của quá trình dịch mã là gì?',
            options: [
              { id: 'a', text: 'Synthesis of a polypeptide chain directed by mRNA sequence', textVi: 'Tổng hợp chuỗi polypeptide theo trình tự trên mRNA' },
              { id: 'b', text: 'Replication of genomic DNA', textVi: 'Nhân đôi DNA hệ gene' },
              { id: 'c', text: 'Transcription of pre-mRNA', textVi: 'Phiên mã tạo tiền mRNA' },
              { id: 'd', text: 'Direct synthesis of lipids and carbohydrates', textVi: 'Tổng hợp trực tiếp lipid và carbohydrate' }
            ],
            correctOptionId: 'a',
            explanation: 'Translation converts the sequence of ribonucleotide codons on mRNA into an amino acid sequence forming a polypeptide.',
            explanationVi: 'Dịch mã chuyển đổi trình tự các codon trên mRNA thành trình tự amino acid tạo nên chuỗi polypeptide.'
          },
          {
            id: 'fc2',
            question: 'Which component enters the ribosomal A site during the elongation cycle?',
            questionVi: 'Thành phần nào tiến vào vị trí A của ribosome trong chu trình kéo dài?',
            options: [
              { id: 'a', text: 'DNA polymerase enzyme', textVi: 'Enzyme DNA polymerase' },
              { id: 'b', text: 'An empty uncharged tRNA', textVi: 'Một phân tử tRNA tự do không mang amino acid' },
              { id: 'c', text: 'An aminoacyl-tRNA carrying the next amino acid', textVi: 'Phân tử aminoacyl-tRNA mang amino acid tiếp theo' },
              { id: 'd', text: 'The completed folded protein', textVi: 'Phân tử protein đã gấp cuộn hoàn chỉnh' }
            ],
            correctOptionId: 'c',
            explanation: 'During elongation, each incoming tRNA carrying its specific amino acid docks at the A site by codon-anticodon pairing.',
            explanationVi: 'Trong quá trình kéo dài, mỗi tRNA mang amino acid tương ứng gắn vào vị trí A theo nguyên tắc bổ sung codon-anticodon.'
          },
          {
            id: 'fc3',
            question: 'What happens to the initiator tRNA after the first peptide bond is formed and translocation occurs?',
            questionVi: 'Điều gì xảy ra với tRNA mở đầu sau khi liên kết peptide đầu tiên được tạo thành và chuyển vị diễn ra?',
            options: [
              { id: 'a', text: 'It remains permanently locked in the A site', textVi: 'Nó bị giữ cố định vĩnh viễn ở vị trí A' },
              { id: 'b', text: 'It shifts from P site to E site and exits the ribosome', textVi: 'Nó chuyển từ vị trí P sang vị trí E và rời khỏi ribosome' },
              { id: 'c', text: 'It transforms into a ribosome subunit', textVi: 'Nó biến đổi thành một tiểu phần ribosome' },
              { id: 'd', text: 'It degrades the mRNA molecule', textVi: 'Nó phân giải phân tử mRNA' }
            ],
            correctOptionId: 'b',
            explanation: 'Following peptide bond formation, translocation moves the deacylated initiator tRNA into the E site where it dissociates.',
            explanationVi: 'Sau khi liên kết peptide hình thành, chuyển vị dịch chuyển tRNA rỗng sang vị trí E để rời khỏi ribosome.'
          },
          {
            id: 'fc4',
            question: 'Why does translation terminate when the ribosome reaches UAA, UAG, or UGA?',
            questionVi: 'Tại sao dịch mã kết thúc khi ribosome gặp codon UAA, UAG hoặc UGA?',
            options: [
              { id: 'a', text: 'The mRNA immediately disintegrates', textVi: 'Phân tử mRNA ngay lập tức tan biến' },
              { id: 'b', text: 'All amino acids are depleted', textVi: 'Tất cả amino acid đã cạn kiệt' },
              { id: 'c', text: 'Ribosome runs out of ATP', textVi: 'Ribosome cạn năng lượng ATP' },
              { id: 'd', text: 'No standard tRNAs pair with stop codons; release factors bind to release the polypeptide', textVi: 'Không có tRNA bình thường nào bắt cặp với codon dừng; yếu tố giải phóng gắn vào để giải phóng polypeptide' }
            ],
            correctOptionId: 'd',
            explanation: 'Stop codons signal termination because they lack corresponding aminoacyl-tRNAs; release factors bind and hydrolyze the polypeptide from tRNA.',
            explanationVi: 'Codon kết thúc không có tRNA tương ứng; yếu tố giải phóng gắn vào thủy phân chuỗi polypeptide khỏi tRNA.'
          },
          {
            id: 'fc5',
            question: 'What is the primary biological significance of polyribosomes (polysomes)?',
            questionVi: 'Ý nghĩa sinh học quan trọng nhất của phức hệ polyribosome (polysome) là gì?',
            options: [
              { id: 'a', text: 'They transcribe DNA into RNA at multiple locations', textVi: 'Chúng phiên mã DNA thành RNA tại nhiều vị trí' },
              { id: 'b', text: 'They allow multiple identical polypeptides to be synthesized rapidly from one mRNA', textVi: 'Cho phép tổng hợp nhanh chóng nhiều chuỗi polypeptide giống nhau từ một phân tử mRNA' },
              { id: 'c', text: 'They mutate codons to generate genetic variation', textVi: 'Chúng gây đột biến các codon để tạo biến dị' },
              { id: 'd', text: 'They prevent translation from stopping', textVi: 'Chúng ngăn cản quá trình dịch mã dừng lại' }
            ],
            correctOptionId: 'b',
            explanation: 'Polysomes enable a cell to maximize protein production efficiency from a single mRNA transcript in a short timeframe.',
            explanationVi: 'Polyribosome giúp tế bào tăng tối đa hiệu suất tổng hợp protein từ một phân tử mRNA trong thời gian ngắn.'
          }
        ]
      },
      questions: [
        {
          id: 'q1',
          question: 'What is the fundamental biological outcome of translation?',
          questionVi: 'Kết quả sinh học cơ bản của quá trình dịch mã là gì?',
          options: [
            { id: 'a', text: 'Synthesis of a polypeptide chain directed by mRNA sequence', textVi: 'Tổng hợp chuỗi polypeptide theo trình tự trên mRNA' },
            { id: 'b', text: 'Replication of genomic DNA', textVi: 'Nhân đôi DNA hệ gene' },
            { id: 'c', text: 'Transcription of pre-mRNA', textVi: 'Phiên mã tạo tiền mRNA' },
            { id: 'd', text: 'Direct synthesis of lipids and carbohydrates', textVi: 'Tổng hợp trực tiếp lipid và carbohydrate' }
          ],
          correctOptionId: 'a',
          explanation: 'Translation converts the sequence of ribonucleotide codons on mRNA into an amino acid sequence forming a polypeptide.'
        },
        {
          id: 'q2',
          question: 'Which component enters the ribosomal A site during the elongation cycle?',
          questionVi: 'Thành phần nào tiến vào vị trí A của ribosome trong chu trình kéo dài?',
          options: [
            { id: 'a', text: 'DNA polymerase enzyme', textVi: 'Enzyme DNA polymerase' },
            { id: 'b', text: 'An empty uncharged tRNA', textVi: 'Một phân tử tRNA tự do không mang amino acid' },
            { id: 'c', text: 'An aminoacyl-tRNA carrying the next amino acid', textVi: 'Phân tử aminoacyl-tRNA mang amino acid tiếp theo' },
            { id: 'd', text: 'The completed folded protein', textVi: 'Phân tử protein đã gấp cuộn hoàn chỉnh' }
          ],
          correctOptionId: 'c',
          explanation: 'During elongation, each incoming tRNA carrying its specific amino acid docks at the A site by codon-anticodon pairing.'
        },
        {
          id: 'q3',
          question: 'What happens to the initiator tRNA after the first peptide bond is formed and translocation occurs?',
          questionVi: 'Điều gì xảy ra với tRNA mở đầu sau khi liên kết peptide đầu tiên được tạo thành và chuyển vị diễn ra?',
          options: [
            { id: 'a', text: 'It remains permanently locked in the A site', textVi: 'Nó bị giữ cố định vĩnh viễn ở vị trí A' },
            { id: 'b', text: 'It shifts from P site to E site and exits the ribosome', textVi: 'Nó chuyển từ vị trí P sang vị trí E và rời khỏi ribosome' },
            { id: 'c', text: 'It transforms into a ribosome subunit', textVi: 'Nó biến đổi thành một tiểu phần ribosome' },
            { id: 'd', text: 'It degrades the mRNA molecule', textVi: 'Nó phân giải phân tử mRNA' }
          ],
          correctOptionId: 'b',
          explanation: 'Following peptide bond formation, translocation moves the deacylated initiator tRNA into the E site where it dissociates.'
        },
        {
          id: 'q4',
          question: 'Why does translation terminate when the ribosome reaches UAA, UAG, or UGA?',
          questionVi: 'Tại sao dịch mã kết thúc khi ribosome gặp codon UAA, UAG hoặc UGA?',
          options: [
            { id: 'a', text: 'The mRNA immediately disintegrates', textVi: 'Phân tử mRNA ngay lập tức tan biến' },
            { id: 'b', text: 'All amino acids are depleted', textVi: 'Tất cả amino acid đã cạn kiệt' },
            { id: 'c', text: 'Ribosome runs out of ATP', textVi: 'Ribosome cạn năng lượng ATP' },
            { id: 'd', text: 'No standard tRNAs pair with stop codons; release factors bind to release the polypeptide', textVi: 'Không có tRNA bình thường nào bắt cặp với codon dừng; yếu tố giải phóng gắn vào để giải phóng polypeptide' }
          ],
          correctOptionId: 'd',
          explanation: 'Stop codons signal termination because they lack corresponding aminoacyl-tRNAs; release factors bind and hydrolyze the polypeptide from tRNA.'
        },
        {
          id: 'q5',
          question: 'What is the primary biological significance of polyribosomes (polysomes)?',
          questionVi: 'Ý nghĩa sinh học quan trọng nhất của phức hệ polyribosome (polysome) là gì?',
          options: [
            { id: 'a', text: 'They transcribe DNA into RNA at multiple locations', textVi: 'Chúng phiên mã DNA thành RNA tại nhiều vị trí' },
            { id: 'b', text: 'They allow multiple identical polypeptides to be synthesized rapidly from one mRNA', textVi: 'Cho phép tổng hợp nhanh chóng nhiều chuỗi polypeptide giống nhau từ một phân tử mRNA' },
            { id: 'c', text: 'They mutate codons to generate genetic variation', textVi: 'Chúng gây đột biến các codon để tạo biến dị' },
            { id: 'd', text: 'They prevent translation from stopping', textVi: 'Chúng ngăn cản quá trình dịch mã dừng lại' }
          ],
          correctOptionId: 'b',
          explanation: 'Polysomes enable a cell to maximize protein production efficiency from a single mRNA transcript in a short timeframe.'
        }
      ],
      reflectionPrompts: [
        { id: 'clearest', prompt: 'Clearest Idea', promptVi: 'Ý niệm rõ ràng nhất' },
        { id: 'target', prompt: 'Review Target', promptVi: 'Nội dung cần ôn thêm' },
        { id: 'confidence', prompt: 'Confidence Level', promptVi: 'Mức độ tự tin' }
      ]
    },

    routes: {
      landing: '#/translation',
      dashboard: '#/translation/dashboard',
      journey: '#/translation/journey',
      discover: '#/translation/discover',
      biolexicon: '#/translation/biolexicon',
      initiation: '#/translation/initiation',
      elongation: '#/translation/elongation',
      visualLab: '#/translation/visual-lab',
      practice: '#/translation/practice',
      practiceResult: '#/translation/practice-result',
      explain: '#/translation/explain',
      checkReflect: '#/translation/check-reflect',
      progress: '#/my-progress/translation'
    },

    compatibility: {
      storageKey: 'biobridge-translation-state',
      legacyStorageKey: 'biobridge-translation-state',
      routePrefix: '#/translation'
    }
  };

  // Register topic package
  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_TRANSLATION = TOPIC_PACKAGE;
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
      window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
    }
  }
})();
