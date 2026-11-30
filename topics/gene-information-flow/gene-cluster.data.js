/**
 * BIOBRIDGE — STEP 27E24
 * GENE & GENETIC INFORMATION FLOW CLUSTER DATA
 * Source: SGK Sinh học 12 Kết nối tri thức (Bài 2: Gene, quá trình truyền đạt thông tin di truyền và hệ gene)
 * 4 Sub-topics with flexible term counts:
 * - Topic A: genetic-information-flow (10 terms)
 * - Topic B: transcription (11 terms)
 * - Topic C: translation (12 terms)
 * - Topic D: gene-to-trait (8 terms)
 */
(function() {
  'use strict';

  // ==========================================================================
  // TOPIC A: GENE VÀ DÒNG THÔNG TIN DI TRUYỀN (Genetic Information Flow)
  // ==========================================================================
  var TopicA_Package = {
    metadata: {
      id: 'genetic-information-flow',
      clusterId: 'gene-information-flow',
      subTopicIndex: 1,
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      title: 'Genetic Information Flow',
      titleVi: 'Gene và Dòng thông tin di truyền',
      estimatedMinutes: 25,
      coreTermCount: 10,
      status: 'legacy',
      catalogStatus: 'legacy',
      hidden: true,
      supersededBy: ['gene-structure-genome', 'rna-transcription'],
      version: 1.0
    },

    goals: {
      biologyGoalEn: 'Learners describe the flow of genetic information from DNA to RNA to protein and understand the molecular basis of traits.',
      biologyGoalVi: 'Học sinh nêu được sơ đồ dòng thông tin di truyền từ DNA → RNA → protein và hiểu bản chất phân tử của tính trạng.',
      languageGoalEn: 'Learners accurately use scientific terms to contrast replication, transcription, and translation.',
      languageGoalVi: 'Học sinh phân biệt chính xác bằng tiếng Anh các quá trình: tái bản, phiên mã và dịch mã.'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', titleVi: 'Khởi động', minutes: 3, progressOnComplete: 10, route: '#/genetic-information-flow/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', titleVi: 'Từ vựng sinh học', minutes: 5, progressOnComplete: 25, route: '#/genetic-information-flow/biolexicon' },
      { id: 'coreConcept1', order: 3, title: 'Central Dogma Flow', titleVi: 'Dòng thông tin di truyền', minutes: 4, progressOnComplete: 42, route: '#/genetic-information-flow/central-dogma' },
      { id: 'coreConcept2', order: 4, title: 'Three Core Processes', titleVi: 'Ba quá trình phân tử', minutes: 4, progressOnComplete: 55, route: '#/genetic-information-flow/processes-comparison' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', titleVi: 'Phòng thí nghiệm ảo', minutes: 5, progressOnComplete: 72, route: '#/genetic-information-flow/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', titleVi: 'Luyện tập & Trò chơi', minutes: 4, progressOnComplete: 85, route: '#/genetic-information-flow/practice' },
      { id: 'explain', order: 7, title: 'Explain', titleVi: 'Giải thích khoa học', minutes: 3, progressOnComplete: 95, route: '#/genetic-information-flow/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', titleVi: 'Đánh giá & Phản hồi', minutes: 2, progressOnComplete: 100, route: '#/genetic-information-flow/check-reflect' }
    ],

    biolexicon: {
      totalCount: 10,
      terms: [
        { id: 'gene', term: 'Gene', termVi: 'Gen / Đoạn mang thông tin di truyền', phonetics: '/dʒiːn/', definition: 'A segment of DNA that carries information to produce a functional RNA or polypeptide product.', definitionVi: 'Một đoạn phân tử DNA mang thông tin mã hóa một sản phẩm chức năng (RNA hoặc chuỗi polypeptide).' },
        { id: 'geneticInformation', term: 'Genetic Information', termVi: 'Thông tin di truyền', phonetics: '/dʒəˈnet.ɪk ˌɪn.fəˈmeɪ.ʃən/', definition: 'The nucleotide sequence stored in DNA that dictates the structure and synthesis of cellular proteins.', definitionVi: 'Trình tự các nucleotide trong DNA quy định cấu trúc và quá trình tổng hợp protein của tế bào.' },
        { id: 'dna', term: 'DNA', termVi: 'Axit đêoxiribônuclêic', phonetics: '/ˌdiː.enˈeɪ/', definition: 'Double-stranded helical nucleic acid carrying the genetic instructions for development and reproduction.', definitionVi: 'Axit nucleic xoắn kép mang chỉ dẫn di truyền cho sự sinh trưởng, phát triển và sinh sản.' },
        { id: 'rna', term: 'RNA', termVi: 'Axit ribônuclêic', phonetics: '/ˌɑːr.enˈeɪ/', definition: 'Single-stranded nucleic acid containing ribose and uracil, acting as messenger and adapter in protein synthesis.', definitionVi: 'Axit nucleic chuỗi đơn chứa đường ribose và uracil, đóng vai trò truyền tin và vận chuyển.' },
        { id: 'protein', term: 'Protein', termVi: 'Prôtêin / Đại phân tử chức năng', phonetics: '/ˈprəʊ.tiːn/', definition: 'A biological macromolecule made of one or more polypeptide chains folded into a specific 3D shape.', definitionVi: 'Đại phân tử sinh học gồm một hoặc nhiều chuỗi polypeptide cuộn gập thành cấu trúc 3D đặc hiệu.' },
        { id: 'transcription', term: 'Transcription', termVi: 'Phiên mã (DNA → RNA)', phonetics: '/trænˈskrɪp.ʃən/', definition: 'The enzymatic synthesis of an RNA molecule from a DNA template strand by RNA polymerase.', definitionVi: 'Quá trình tổng hợp phân tử RNA dựa trên mạch khuôn DNA nhờ enzyme RNA polymerase.' },
        { id: 'translation', term: 'Translation', termVi: 'Dịch mã (mRNA → Protein)', phonetics: '/trænzˈleɪ.ʃən/', definition: 'The ribosomal process of decoding an mRNA sequence into a sequence of amino acids in a polypeptide.', definitionVi: 'Quá trình ribosome giải mã trình tự nucleotide trên mRNA thành chuỗi amino acid của protein.' },
        { id: 'geneExpression', term: 'Gene Expression', termVi: 'Biểu hiện gene', phonetics: '/dʒiːn ɪkˈspreʃ.ən/', definition: 'The complete multi-step process by which information from a gene is used in the synthesis of a functional product.', definitionVi: 'Quá trình hoàn chỉnh chuyển hóa thông tin từ gene thành sản phẩm chức năng tế bào.' },
        { id: 'trait', term: 'Phenotypic Trait', termVi: 'Tính trạng kiểu hình', phonetics: '/treɪt/', definition: 'A specific physical, physiological, or biochemical characteristic of an organism governed by protein action.', definitionVi: 'Đặc điểm hình thái, sinh lý hoặc hóa sinh cụ thể của sinh vật được quyết định bởi protein.' },
        { id: 'geneticCode', term: 'Genetic Code', termVi: 'Mã di truyền bộ ba', phonetics: '/dʒəˈnet.ɪk kəʊd/', definition: 'The set of triplet rules (codons) relating nucleotide sequences in mRNA to corresponding amino acids.', definitionVi: 'Quy tắc mã hóa dạng bộ ba (codon) liên hệ trình tự nucleotide trên mRNA với amino acid tương ứng.' }
      ]
    },

    routes: {
      landing: '#/genetic-information-flow',
      dashboard: '#/genetic-information-flow/dashboard',
      journey: '#/genetic-information-flow/journey',
      discover: '#/genetic-information-flow/discover',
      biolexicon: '#/genetic-information-flow/biolexicon',
      coreConcept1: '#/genetic-information-flow/central-dogma',
      coreConcept2: '#/genetic-information-flow/processes-comparison',
      visualLab: '#/genetic-information-flow/visual-lab',
      practice: '#/genetic-information-flow/practice',
      explain: '#/genetic-information-flow/explain',
      checkReflect: '#/genetic-information-flow/check-reflect',
      progress: '#/my-progress/genetic-information-flow'
    },

    compatibility: {
      legacyStorageKey: 'biobridge-genetic-information-flow-state',
      routePrefix: '#/genetic-information-flow'
    }
  };

  // ==========================================================================
  // TOPIC B: PHIÊN MÃ — TỪ DNA ĐẾN RNA (Transcription)
  // ==========================================================================
  var TopicB_Package = {
    metadata: {
      id: 'transcription',
      clusterId: 'gene-information-flow',
      subTopicIndex: 2,
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      title: 'Transcription',
      titleVi: 'Phiên mã — Từ DNA đến RNA',
      estimatedMinutes: 30,
      coreTermCount: 11,
      status: 'legacy',
      catalogStatus: 'legacy',
      hidden: true,
      supersededBy: ['rna-transcription'],
      version: 1.0
    },

    goals: {
      biologyGoalEn: 'Learners explain how RNA polymerase synthesizes mRNA from the 3′→5′ DNA template strand using complementary base pairing with Uracil.',
      biologyGoalVi: 'Học sinh giải thích được enzyme RNA polymerase đọc mạch khuôn DNA 3′→5′ để tổng hợp mRNA 5′→3′ theo nguyên tắc bổ sung có Uracil.',
      languageGoalEn: 'Learners use precise terms: template strand, coding strand, promoter, terminator, and transcription bubble.',
      languageGoalVi: 'Học sinh làm chủ thuật ngữ: mạch khuôn, mạch mã hóa, vùng khởi động, vùng kết thúc và bóng phiên mã.'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', titleVi: 'Khởi động', minutes: 3, progressOnComplete: 10, route: '#/transcription/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', titleVi: 'Từ vựng sinh học', minutes: 5, progressOnComplete: 24, route: '#/transcription/biolexicon' },
      { id: 'coreConcept1', order: 3, title: 'Initiation & Elongation', titleVi: 'Khởi đầu & Kéo dài', minutes: 5, progressOnComplete: 40, route: '#/transcription/initiation-elongation' },
      { id: 'coreConcept2', order: 4, title: 'Complementarity & Termination', titleVi: 'Nguyên tắc bổ sung & Kết thúc', minutes: 5, progressOnComplete: 55, route: '#/transcription/complementarity-termination' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', titleVi: 'Phòng thí nghiệm ảo', minutes: 6, progressOnComplete: 73, route: '#/transcription/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', titleVi: 'Luyện tập & Trò chơi', minutes: 4, progressOnComplete: 86, route: '#/transcription/practice' },
      { id: 'explain', order: 7, title: 'Explain', titleVi: 'Giải thích khoa học', minutes: 4, progressOnComplete: 95, route: '#/transcription/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', titleVi: 'Đánh giá & Phản hồi', minutes: 2, progressOnComplete: 100, route: '#/transcription/check-reflect' }
    ],

    biolexicon: {
      totalCount: 11,
      terms: [
        { id: 'transcription', term: 'Transcription', termVi: 'Quá trình phiên mã', phonetics: '/trænˈskrɪp.ʃən/', definition: 'The enzymatic copying of DNA sequence into an RNA transcript by RNA polymerase.', definitionVi: 'Quá trình tổng hợp chuỗi RNA bổ sung với mạch khuôn DNA nhờ RNA polymerase.' },
        { id: 'rnaPolymerase', term: 'RNA Polymerase', termVi: 'Enzyme RNA polymerase', phonetics: '/ˌɑːr.enˈeɪ pəˈlɪm.ər.eɪs/', definition: 'The principal enzyme that binds the promoter, unwinds DNA, and synthesizes RNA strictly in the 5′→3′ direction.', definitionVi: 'Enzyme chính gắn vào promoter, mở xoắn DNA và kéo dài chuỗi RNA theo chiều 5′→3′.' },
        { id: 'templateStrand', term: 'Template Strand', termVi: 'Mạch khuôn (3′ → 5′)', phonetics: '/ˈtem.plət strænd/', definition: 'The DNA strand running 3′→5′ that is read by RNA polymerase to synthesize complementary RNA.', definitionVi: 'Mạch đơn DNA có chiều 3′→5′ được RNA polymerase đọc để tạo chuỗi RNA bổ sung.' },
        { id: 'codingStrand', term: 'Coding Strand', termVi: 'Mạch mã hóa (5′ → 3′)', phonetics: '/ˈkəʊ.dɪŋ strænd/', definition: 'The non-template DNA strand running 5′→3′ with the same sequence as the RNA transcript, except T instead of U.', definitionVi: 'Mạch DNA không làm khuôn (5′→3′), có trình tự tương tự RNA ngoại trừ có T thay vì U.' },
        { id: 'promoter', term: 'Promoter', termVi: 'Vùng khởi động (Promoter)', phonetics: '/prəˈməʊ.tər/', definition: 'A specific DNA sequence upstream of a gene where RNA polymerase attaches to initiate transcription.', definitionVi: 'Vùng trình tự đặc hiệu ở đầu gene nơi RNA polymerase nhận biết và liên kết để bắt đầu phiên mã.' },
        { id: 'terminator', term: 'Terminator', termVi: 'Vùng kết thúc (Terminator)', phonetics: '/ˈtɜː.mɪ.neɪ.tər/', definition: 'A DNA sequence that signals RNA polymerase to stop transcription and release the RNA transcript.', definitionVi: 'Trình tự tín hiệu làm RNA polymerase dừng phiên mã và giải phóng phân tử RNA.' },
        { id: 'mrna', term: 'Messenger RNA (mRNA)', termVi: 'RNA thông tin (mRNA)', phonetics: '/ˈmes.ɪn.dʒər ˌɑːr.enˈeɪ/', definition: 'Single-stranded RNA carrying genetic codons from the nucleus to the cytoplasm for translation.', definitionVi: 'Phân tử RNA đơn mạch mang các bộ ba mã sao từ nhân ra tế bào chất để dịch mã.' },
        { id: 'complementaryBasePairing', term: 'Complementary Base Pairing', termVi: 'Nguyên tắc bổ sung trong phiên mã', phonetics: '/ˌkɒm.plɪˈmen.tər.i beɪs/', definition: 'A pairs with U, T pairs with A, G pairs with C, and C pairs with G during RNA synthesis.', definitionVi: 'A mạch khuôn liên kết với U; T liên kết với A; G liên kết với C; C liên kết với G.' },
        { id: 'uracil', term: 'Uracil (U)', termVi: 'Uracil (U)', phonetics: '/ˈjʊə.rə.sɪl/', definition: 'A pyrimidine nitrogenous base unique to RNA that pairs with Adenine in place of Thymine.', definitionVi: 'Base nitơ đặc trưng của RNA, tạo liên kết hydrogen bổ sung với Adenine thay cho Thymine.' },
        { id: 'direction5pTo3p', term: '5′ to 3′ Synthesis', termVi: 'Chiều tổng hợp 5′ → 3′', phonetics: '/faɪv praɪm tuː θriː praɪm/', definition: 'RNA chains are elongated strictly by adding ribonucleotides to the 3′-OH end of the growing RNA.', definitionVi: 'Chuỗi RNA được kéo dài nghiêm ngặt bằng cách gắn ribonucleotide mới vào đầu 3′-OH.' },
        { id: 'transcriptionBubble', term: 'Transcription Bubble', termVi: 'Bóng phiên mã', phonetics: '/trænˈskrɪp.ʃən ˈbʌb.əl/', definition: 'A transient locally unwound region of DNA (~12–14 base pairs) maintained by RNA polymerase during elongation.', definitionVi: 'Vùng DNA tách xoắn cục bộ do RNA polymerase duy trì trong quá trình kéo dài phiên mã.' }
      ]
    },

    routes: {
      landing: '#/transcription',
      dashboard: '#/transcription/dashboard',
      journey: '#/transcription/journey',
      discover: '#/transcription/discover',
      biolexicon: '#/transcription/biolexicon',
      coreConcept1: '#/transcription/initiation-elongation',
      coreConcept2: '#/transcription/complementarity-termination',
      visualLab: '#/transcription/visual-lab',
      practice: '#/transcription/practice',
      explain: '#/transcription/explain',
      checkReflect: '#/transcription/check-reflect',
      progress: '#/my-progress/transcription'
    },

    compatibility: {
      legacyStorageKey: 'biobridge-transcription-state',
      routePrefix: '#/transcription'
    }
  };

  // ==========================================================================
  // TOPIC C: DỊCH MÃ — TỪ mRNA ĐẾN CHUỖI POLYPEPTIDE (Translation)
  // ==========================================================================
  var TopicC_Package = {
    metadata: {
      id: 'translation',
      clusterId: 'gene-information-flow',
      subTopicIndex: 3,
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      title: 'Translation',
      titleVi: 'Dịch mã — Từ mRNA đến chuỗi Polypeptide',
      estimatedMinutes: 32,
      coreTermCount: 12,
      status: 'coming-soon',
      catalogStatus: 'coming-soon',
      version: 1.0
    },

    goals: {
      biologyGoalEn: 'Learners explain how ribosomes decode mRNA codons through tRNA anticodon recognition to synthesize a polypeptide.',
      biologyGoalVi: 'Học sinh giải thích được cách ribosome đọc các bộ ba codon trên mRNA qua khớp bổ sung anticodon của tRNA để tổng hợp polypeptide.',
      languageGoalEn: 'Learners accurately explain initiation (AUG/Met), peptide bond catalysis, and termination (UAA/UAG/UGA).',
      languageGoalVi: 'Học sinh giải thích chính xác các giai đoạn mở đầu (AUG), tạo liên kết peptide và kết thúc (UAA/UAG/UGA).'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', titleVi: 'Khởi động', minutes: 3, progressOnComplete: 9, route: '#/translation/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', titleVi: 'Từ vựng sinh học', minutes: 5, progressOnComplete: 23, route: '#/translation/biolexicon' },
      { id: 'coreConcept1', order: 3, title: 'Ribosome & Genetic Code', titleVi: 'Ribosome & Mã di truyền', minutes: 5, progressOnComplete: 39, route: '#/translation/ribosome-genetic-code' },
      { id: 'coreConcept2', order: 4, title: 'Elongation & Peptide Bond', titleVi: 'Kéo dài & Liên kết peptide', minutes: 5, progressOnComplete: 54, route: '#/translation/elongation-termination' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', titleVi: 'Phòng thí nghiệm ảo', minutes: 6, progressOnComplete: 72, route: '#/translation/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', titleVi: 'Luyện tập & Trò chơi', minutes: 4, progressOnComplete: 86, route: '#/translation/practice' },
      { id: 'explain', order: 7, title: 'Explain', titleVi: 'Giải thích khoa học', minutes: 3, progressOnComplete: 95, route: '#/translation/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', titleVi: 'Đánh giá & Phản hồi', minutes: 2, progressOnComplete: 100, route: '#/translation/check-reflect' }
    ],

    biolexicon: {
      totalCount: 12,
      terms: [
        { id: 'translation', term: 'Translation', termVi: 'Quá trình dịch mã', phonetics: '/trænzˈleɪ.ʃən/', definition: 'The cellular process at ribosomes where an mRNA codon sequence is converted into a specific amino acid sequence.', definitionVi: 'Quá trình tổng hợp chuỗi polypeptide dựa trên trình tự các codon của mRNA tại ribosome.' },
        { id: 'ribosome', term: 'Ribosome', termVi: 'Ribosome (Bộ máy dịch mã)', phonetics: '/ˈraɪ.bə.səʊm/', definition: 'The cellular ribonucleoprotein machine composed of small and large subunits with A, P, and E binding sites.', definitionVi: 'Bào quan không màng gồm tiểu đơn vị bé và lớn, mang 3 vị trí chức năng A, P, E.' },
        { id: 'mrna', term: 'mRNA Transcript', termVi: 'Bản phiên mã mRNA', phonetics: '/ˈmes.ɪn.dʒər ˌɑːr.enˈeɪ/', definition: 'The single-stranded template carrying genetic information in contiguous triplet codons from 5′ to 3′.', definitionVi: 'Mạch khuôn mang thông tin di truyền được đọc theo chiều 5′→3′ qua từng bộ ba.' },
        { id: 'trna', term: 'Transfer RNA (tRNA)', termVi: 'RNA vận chuyển (tRNA)', phonetics: '/ˈtræns.fɜːr ˌɑːr.enˈeɪ/', definition: 'An adaptor RNA carrying a specific amino acid at its 3′ end and an anticodon loop at the opposite end.', definitionVi: 'Phân tử RNA đóng vai trò vận chuyển amino acid tương ứng với bộ ba đối mã anticodon.' },
        { id: 'codon', term: 'Codon', termVi: 'Bộ ba mã sao (Codon)', phonetics: '/ˈkəʊ.dɒn/', definition: 'A three-nucleotide sequence in mRNA that codes for a specific amino acid or a stop signal.', definitionVi: 'Tổ hợp 3 nucleotide liên tiếp trên mRNA mã hóa một amino acid hoặc tín hiệu kết thúc.' },
        { id: 'anticodon', term: 'Anticodon', termVi: 'Bộ ba đối mã (Anticodon)', phonetics: '/ˌæn.tiˈkəʊ.dɒn/', definition: 'A triplet of nucleotides on a tRNA molecule that base-pairs antiparallel to a complementary mRNA codon.', definitionVi: 'Bộ ba nucleotide trên tRNA bắt cặp bổ sung và đối song với codon tương ứng trên mRNA.' },
        { id: 'aminoAcid', term: 'Amino Acid', termVi: 'Axit amin (Amino acid)', phonetics: '/əˈmiː.nəʊ ˈæs.ɪd/', definition: 'The monomer building block of proteins, specified by mRNA codons during translation.', definitionVi: 'Đơn phân cấu tạo nên chuỗi polypeptide và protein trong cơ thể sinh vật.' },
        { id: 'peptideBond', term: 'Peptide Bond', termVi: 'Liên kết peptide', phonetics: '/ˈpep.taɪd bɒnd/', definition: 'A covalent chemical bond formed between the carboxyl group of one amino acid and the amino group of the next.', definitionVi: 'Liên kết cộng hóa trị giữa nhóm carboxyl của amino acid này với nhóm amino của amino acid tiếp theo.' },
        { id: 'startCodon', term: 'Start Codon (AUG)', termVi: 'Codon mở đầu (AUG)', phonetics: '/stɑːt ˈkəʊ.dɒn/', definition: 'The codon AUG that signals the start of translation and codes for Methionine (in eukaryotes).', definitionVi: 'Bộ ba AUG trên mRNA báo hiệu bắt đầu dịch mã, quy định amino acid Methionine.' },
        { id: 'stopCodon', term: 'Stop Codons', termVi: 'Các codon kết thúc (UAA, UAG, UGA)', phonetics: '/stɒp ˈkəʊ.dɒnz/', definition: 'UAA, UAG, and UGA codons that signal termination of translation; no tRNA binds to them.', definitionVi: 'Các bộ ba UAA, UAG, UGA báo hiệu kết thúc dịch mã; không có tRNA mang amino acid tương ứng.' },
        { id: 'polypeptide', term: 'Polypeptide Chain', termVi: 'Chuỗi polypeptide', phonetics: '/ˌpɒl.iˈpep.taɪd/', definition: 'A linear polymer of amino acids joined by peptide bonds, the immediate product of translation.', definitionVi: 'Chuỗi dài các amino acid nối với nhau bằng liên kết peptide, sản phẩm trực tiếp của dịch mã.' },
        { id: 'readingFrame', term: 'Reading Frame', termVi: 'Khung đọc mã di truyền', phonetics: '/ˈriː.dɪŋ freɪm/', definition: 'The non-overlapping triplet grouping of nucleotides in mRNA established by the start codon AUG.', definitionVi: 'Cách phân chia các nucleotide thành từng bộ ba liên tiếp không gối lên nhau từ AUG.' }
      ]
    },

    routes: {
      landing: '#/translation',
      dashboard: '#/translation/dashboard',
      journey: '#/translation/journey',
      discover: '#/translation/discover',
      biolexicon: '#/translation/biolexicon',
      coreConcept1: '#/translation/ribosome-genetic-code',
      coreConcept2: '#/translation/elongation-termination',
      visualLab: '#/translation/visual-lab',
      practice: '#/translation/practice',
      explain: '#/translation/explain',
      checkReflect: '#/translation/check-reflect',
      progress: '#/my-progress/translation'
    },

    compatibility: {
      legacyStorageKey: 'biobridge-translation-state',
      routePrefix: '#/translation'
    }
  };

  // ==========================================================================
  // TOPIC D: TỪ GENE ĐẾN PROTEIN VÀ TÍNH TRẠNG (From Gene to Trait)
  // ==========================================================================
  var TopicD_Package = {
    metadata: {
      id: 'gene-to-trait',
      clusterId: 'gene-information-flow',
      subTopicIndex: 4,
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      title: 'From Gene to Trait',
      titleVi: 'Từ gene đến protein và tính trạng',
      estimatedMinutes: 24,
      coreTermCount: 8,
      status: 'legacy',
      catalogStatus: 'legacy',
      hidden: true,
      version: 1.0
    },

    goals: {
      biologyGoalEn: 'Learners connect DNA nucleotide sequences to protein folding, cellular functions, and outward phenotypic traits.',
      biologyGoalVi: 'Học sinh kết nối trình tự nucleotide của DNA với cấu trúc không gian của protein, chức năng tế bào và biểu hiện tính trạng.',
      languageGoalEn: 'Learners articulate how gene products (enzymes, structural proteins) mediate phenotypic expression.',
      languageGoalVi: 'Học sinh phân tích bằng tiếng Anh vai trò của sản phẩm gene (enzyme, protein cấu trúc) trong hình thành kiểu hình.'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', titleVi: 'Khởi động', minutes: 3, progressOnComplete: 12, route: '#/gene-to-trait/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', titleVi: 'Từ vựng sinh học', minutes: 4, progressOnComplete: 28, route: '#/gene-to-trait/biolexicon' },
      { id: 'coreConcept1', order: 3, title: 'Gene to Protein Pathway', titleVi: 'Con đường từ Gene đến Protein', minutes: 4, progressOnComplete: 46, route: '#/gene-to-trait/pathway' },
      { id: 'coreConcept2', order: 4, title: 'Proteins Manifest Traits', titleVi: 'Protein quyết định tính trạng', minutes: 4, progressOnComplete: 60, route: '#/gene-to-trait/phenotypic-manifestation' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', titleVi: 'Phòng thí nghiệm ảo', minutes: 5, progressOnComplete: 78, route: '#/gene-to-trait/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', titleVi: 'Luyện tập & Trò chơi', minutes: 3, progressOnComplete: 88, route: '#/gene-to-trait/practice' },
      { id: 'explain', order: 7, title: 'Explain', titleVi: 'Giải thích khoa học', minutes: 3, progressOnComplete: 95, route: '#/gene-to-trait/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', titleVi: 'Đánh giá & Phản hồi', minutes: 2, progressOnComplete: 100, route: '#/gene-to-trait/check-reflect' }
    ],

    biolexicon: {
      totalCount: 8,
      terms: [
        { id: 'geneProduct', term: 'Gene Product', termVi: 'Sản phẩm của gene', phonetics: '/dʒiːn ˈprɒd.ʌkt/', definition: 'The functional biochemical molecule (RNA or protein) resulting from the expression of a gene.', definitionVi: 'Phân tử sinh học chức năng (RNA hoặc protein) được tạo ra từ quá trình biểu hiện gene.' },
        { id: 'proteinFunction', term: 'Protein Function', termVi: 'Chức năng của protein', phonetics: '/ˈprəʊ.tiːn ˈfʌŋk.ʃən/', definition: 'The physiological role performed by a folded protein, including enzymatic catalysis, transport, and structural support.', definitionVi: 'Vai trò sinh học của protein sau khi cuộn gập: xúc tác sinh học, vận chuyển và cấu trúc.' },
        { id: 'enzyme', term: 'Enzyme', termVi: 'Enzyme sinh học', phonetics: '/ˈen.zaɪm/', definition: 'A biological catalyst (usually a protein) that speeds up chemical reactions essential for cell metabolism.', definitionVi: 'Chất xúc tác sinh học (thường là protein) làm tăng tốc độ các phản ứng trao đổi chất.' },
        { id: 'structuralProtein', term: 'Structural Protein', termVi: 'Protein cấu trúc', phonetics: '/ˈstrʌk.tʃər.əl ˈprəʊ.tiːn/', definition: 'Proteins that provide physical framework and mechanical stability to cells and tissues (e.g., collagen, keratin).', definitionVi: 'Các protein tạo nên bộ khung và độ bền cơ học cho tế bào và mô cơ thể.' },
        { id: 'phenotype', term: 'Phenotype', termVi: 'Kiểu hình (Tập hợp tính trạng)', phonetics: '/ˈfiː.nə.taɪp/', definition: 'The observable characteristics of an individual resulting from the interaction of its genotype with the environment.', definitionVi: 'Tập hợp các đặc điểm quan sát được của cơ thể do tương tác giữa kiểu gene và môi trường.' },
        { id: 'traitExpression', term: 'Trait Expression', termVi: 'Biểu hiện tính trạng', phonetics: '/treɪt ɪkˈspreʃ.ən/', definition: 'The process through which gene products actively manifest observable biological characteristics.', definitionVi: 'Cơ chế mà qua đó sản phẩm của gene trực tiếp biểu hiện thành các đặc điểm quan sát được.' },
        { id: 'mutationEffect', term: 'Mutation Effect', termVi: 'Tác động của đột biến', phonetics: '/mjuːˈteɪ.ʃən ɪˈfekt/', definition: 'Changes in gene sequences that alter protein 3D structure, causing altered function and modified phenotypes.', definitionVi: 'Biến đổi trong trình tự gene làm thay đổi cấu trúc không gian của protein, dẫn đến biến đổi tính trạng.' },
        { id: 'molecularToOrganism', term: 'Molecular-to-Organism Link', termVi: 'Cầu nối từ phân tử đến cơ thể', phonetics: '/məˈlek.jə.lər tuː ˈɔː.ɡən.ɪ.zəm/', definition: 'The hierarchical causal chain: DNA sequence → mRNA codon → amino acid sequence → protein folding → cellular phenotype → organism trait.', definitionVi: 'Mối quan hệ nhân quả phân tầng: trình tự DNA → mRNA → amino acid → protein → tế bào → tính trạng cơ thể.' }
      ]
    },

    routes: {
      landing: '#/gene-to-trait',
      dashboard: '#/gene-to-trait/dashboard',
      journey: '#/gene-to-trait/journey',
      discover: '#/gene-to-trait/discover',
      biolexicon: '#/gene-to-trait/biolexicon',
      coreConcept1: '#/gene-to-trait/pathway',
      coreConcept2: '#/gene-to-trait/phenotypic-manifestation',
      visualLab: '#/gene-to-trait/visual-lab',
      practice: '#/gene-to-trait/practice',
      explain: '#/gene-to-trait/explain',
      checkReflect: '#/gene-to-trait/check-reflect',
      progress: '#/my-progress/gene-to-trait'
    },

    compatibility: {
      legacyStorageKey: 'biobridge-gene-to-trait-state',
      routePrefix: '#/gene-to-trait'
    }
  };

  // Register all 4 sub-topic packages into the central BioBridgeTopicRegistry (fail-safe per topic)
  if (typeof window !== 'undefined' && window.BioBridgeTopicRegistry) {
    [TopicA_Package, TopicB_Package, TopicC_Package, TopicD_Package].forEach(function(pkg) {
      try {
        window.BioBridgeTopicRegistry.register(pkg);
      } catch (err) {
        console.error('[BioBridgeGeneClusterData] Failed to register sub-topic:', pkg && pkg.metadata && pkg.metadata.id, err);
      }
    });
  }

  // Export global packages
  window.BioBridgeGeneClusterData = {
    TopicA: TopicA_Package,
    TopicB: TopicB_Package,
    TopicC: TopicC_Package,
    TopicD: TopicD_Package,
    subTopics: [TopicA_Package, TopicB_Package, TopicC_Package, TopicD_Package]
  };
})();