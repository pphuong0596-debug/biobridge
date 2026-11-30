// ==========================================================================
// BIOBRIDGE — STEP 27E61
// TOPIC 4: GENETIC CODE (Mã di truyền)
// Topic ID: genetic-code | Grade 12 | Molecular Genetics
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'geneticCode',
      term: 'Genetic code',
      termVi: 'Mã di truyền',
      phonetics: '/dʒəˈnet.ɪk koʊd/',
      slowParts: ['ge', 'net', 'ic', 'code'],
      definition: 'The biochemical dictionary of rules by which the sequence of nucleotide triplets (codons) on mRNA translates into specific amino acids in a polypeptide chain.',
      definitionVi: 'Hệ thống quy ước đối chiếu giữa trình tự các bộ ba nucleotide (codon) trên phân tử mRNA với các amino acid tương ứng trong chuỗi polypeptide.',
      exampleEn: 'The genetic code governs how the language of nucleic acids is deciphered into the language of proteins.',
      exampleVi: 'Mã di truyền chi phối cách thức thông tin từ ngôn ngữ axit nucleic được dịch giải thành ngôn ngữ protein.',
      misconceptionNote: 'The genetic code is read as codons on mRNA, not as single nucleotides on DNA polymerase.',
      misconceptionNoteVi: 'Mã di truyền được đọc theo từng codon trên phân tử mRNA, không phải là từng nucleotide đơn lẻ do DNA polymerase đọc.',
      relatedTerms: ['Codon', 'Triplet code', 'mRNA'],
      visualKey: 'geneticCode'
    },
    {
      id: 'codon',
      term: 'Codon',
      termVi: 'Codon / Bộ ba mã hóa',
      phonetics: '/ˈkoʊ.dɑːn/',
      slowParts: ['co', 'don'],
      definition: 'A specific sequence of three consecutive ribonucleotides on mRNA that encodes a particular amino acid or signals the termination of translation.',
      definitionVi: 'Tổ hợp gồm ba ribonucleotide liên tiếp trên phân tử mRNA mã hóa cho một amino acid xác định hoặc báo hiệu kết thúc dịch mã.',
      exampleEn: 'The codon AUG specifies the amino acid methionine and serves as the universal start codon in standard translation.',
      exampleVi: 'Codon AUG quy định amino acid methionine và đóng vai trò là codon mở đầu dịch mã chuẩn trong tế bào.',
      misconceptionNote: 'A codon belongs to mRNA; do not confuse it with an anticodon on tRNA or a triplet on DNA.',
      misconceptionNoteVi: 'Codon là bộ ba trên mRNA; tránh nhầm lẫn với anticodon (bộ ba đối mã) trên tRNA hay triplet trên mạch khuôn DNA.',
      relatedTerms: ['Triplet code', 'Start codon', 'Stop codon'],
      visualKey: 'codon'
    },
    {
      id: 'tripletCode',
      term: 'Triplet code',
      termVi: 'Mã bộ ba',
      phonetics: '/ˈtrɪp.lət koʊd/',
      slowParts: ['trip', 'let', 'code'],
      definition: 'The fundamental biological principle that groups of three nitrogenous bases encode individual amino acids, yielding 4³ = 64 distinct possible codons.',
      definitionVi: 'Nguyên lý sinh học cơ bản chỉ ra rằng cứ ba base liên tiếp mã hóa một amino acid, tạo ra tổng cộng 4³ = 64 bộ ba khác nhau.',
      exampleEn: 'Because four nucleotides taken in pairs yield only 16 combinations, a triplet code of 64 codons is necessary to specify the 20 standard amino acids.',
      exampleVi: 'Do 4 loại nucleotide xếp đôi chỉ tạo được 16 tổ hợp, mã bộ ba với 64 codon là điều kiện tối thiểu để mã hóa 20 loại amino acid tiêu chuẩn.',
      misconceptionNote: 'Triplet means 3 bases per codon, not that each amino acid has 3 codons.',
      misconceptionNoteVi: 'Mã bộ ba nghĩa là mỗi codon gồm 3 nucleotide, không có nghĩa là mỗi amino acid luôn có 3 codon mã hóa.',
      relatedTerms: ['Codon', 'Genetic code', 'mRNA'],
      visualKey: 'tripletCode'
    },
    {
      id: 'startCodon',
      term: 'Start codon',
      termVi: 'Codon mở đầu',
      phonetics: '/stɑːrt ˈkoʊ.dɑːn/',
      slowParts: ['start', 'co', 'don'],
      definition: 'The specific mRNA triplet (predominantly 5′–AUG–3′) that signals the ribosome to initiate translation and establishes the correct reading frame.',
      definitionVi: 'Bộ ba đặc hiệu trên mRNA (phổ biến nhất là 5′–AUG–3′) ra tín hiệu cho ribosome bắt đầu dịch mã và định vị đúng khung đọc.',
      exampleEn: 'Translation does not start at the absolute 5′ end of mRNA; it begins precisely at the first functional start codon.',
      exampleVi: 'Dịch mã không bắt đầu ngay tại đầu tận cùng 5′ của mRNA mà khởi động chính xác tại codon mở đầu đầu tiên.',
      misconceptionNote: 'AUG is not merely a start signal; it also actively codes for the amino acid methionine (or fMet in prokaryotes).',
      misconceptionNoteVi: 'AUG không chỉ là tín hiệu mở đầu đơn thuần; nó còn mã hóa cho amino acid methionine (hoặc fMet ở sinh vật nhân sơ).',
      relatedTerms: ['AUG', 'Codon', 'Stop codon'],
      visualKey: 'startCodon'
    },
    {
      id: 'stopCodon',
      term: 'Stop codon',
      termVi: 'Codon kết thúc',
      phonetics: '/stɑːp ˈkoʊ.dɑːn/',
      slowParts: ['stop', 'co', 'don'],
      definition: 'Any of three specific mRNA triplets (UAA, UAG, UGA) that signal the termination of protein synthesis and do not code for any amino acid.',
      definitionVi: 'Một trong ba bộ ba đặc hiệu trên mRNA (UAA, UAG, UGA) báo hiệu kết thúc tổng hợp chuỗi polypeptide và không mã hóa amino acid nào.',
      exampleEn: 'When the ribosome encounters a stop codon, release factors bind to release the completed polypeptide chain.',
      exampleVi: 'Khi ribosome trượt đến gặp một codon kết thúc, các yếu tố giải phóng sẽ gắn vào để tách chuỗi polypeptide đã hoàn chỉnh ra.',
      misconceptionNote: 'Stop codons do NOT code for an amino acid called "stop"; they lack corresponding tRNAs and terminate translation.',
      misconceptionNoteVi: 'Codon kết thúc KHÔNG mã hóa cho amino acid nào có tên là "kết thúc"; chúng không có tRNA tương ứng mà làm dừng dịch mã.',
      relatedTerms: ['Codon', 'Start codon', 'mRNA'],
      visualKey: 'stopCodon'
    },
    {
      id: 'aug',
      term: 'AUG codon',
      termVi: 'Codon AUG (Methionine / Khởi đầu)',
      phonetics: '/ˌeɪ.juːˈdʒiː ˈkoʊ.dɑːn/',
      slowParts: ['A U G', 'codon'],
      definition: 'The standard universal start codon on mRNA (5′–AUG–3′) which sets the reading frame and encodes the amino acid methionine.',
      definitionVi: 'Codon mở đầu chuẩn phổ biến trên mRNA (5′–AUG–3′), có chức năng xác định khung đọc và mã hóa amino acid methionine.',
      exampleEn: 'Every nascent polypeptide chain typically begins with a methionine specified by the AUG codon.',
      exampleVi: 'Mỗi chuỗi polypeptide mới sinh thường bắt đầu bằng một amino acid methionine do codon AUG mã hóa.',
      misconceptionNote: 'AUG codes for methionine even when located inside the middle of a protein coding sequence, not just at the start.',
      misconceptionNoteVi: 'AUG vẫn mã hóa methionine bình thường khi nằm ở giữa chuỗi mã hóa của gene, không chỉ riêng ở vị trí mở đầu.',
      relatedTerms: ['Start codon', 'Codon', 'Amino acid'],
      visualKey: 'aug'
    },
    {
      id: 'mrna',
      term: 'Messenger RNA (mRNA)',
      termVi: 'RNA thông tin (mRNA)',
      phonetics: '/ˈmes.ɪn.dʒɚ ˌɑːr.enˈeɪ/',
      slowParts: ['mes', 'sen', 'ger', 'RNA'],
      definition: 'The single-stranded RNA molecule transcribed from DNA that carries the sequence of triplet codons translated into protein at ribosomes.',
      definitionVi: 'Phân tử RNA mạch đơn được phiên mã từ DNA, mang trình tự các bộ ba codon được dịch mã thành protein tại ribosome.',
      exampleEn: 'The mRNA strand is read in the 5′ to 3′ direction during codon translation.',
      exampleVi: 'Mạch mRNA được đọc theo chiều từ đầu 5′ đến 3′ trong quá trình dịch mã các codon.',
      misconceptionNote: 'mRNA carries codons; it serves as the direct template for translation.',
      misconceptionNoteVi: 'mRNA là phân tử trực tiếp mang các codon làm khuôn để tổng hợp chuỗi polypeptide.',
      relatedTerms: ['Codon', 'Genetic code', 'Amino acid'],
      visualKey: 'mrna'
    },
    {
      id: 'aminoAcid',
      term: 'Amino acid',
      termVi: 'Amino acid',
      phonetics: '/əˈmiː.noʊ ˈæs.ɪd/',
      slowParts: ['a', 'mi', 'no', 'a', 'cid'],
      definition: 'The chemical monomer unit of proteins; 20 standard amino acids are encoded by 61 sense codons in the genetic code.',
      definitionVi: 'Đơn phân hóa học cấu tạo nên protein; 20 loại amino acid tiêu chuẩn được mã hóa bởi 61 bộ ba có nghĩa trong bảng mã di truyền.',
      exampleEn: 'Each amino acid in a polypeptide chain is specified by one or more codons on mRNA.',
      exampleVi: 'Mỗi amino acid trong chuỗi polypeptide được quy định bởi một hoặc nhiều codon trên mRNA.',
      misconceptionNote: 'Amino acids are delivered by tRNAs corresponding to the codons on mRNA.',
      misconceptionNoteVi: 'Amino acid được vận chuyển tới ribosome bởi các tRNA tương ứng với codon trên mRNA.',
      relatedTerms: ['Codon', 'Degeneracy', 'Specificity'],
      visualKey: 'aminoAcid'
    },
    {
      id: 'nonOverlapping',
      term: 'Non-overlapping code',
      termVi: 'Mã không gối chồng',
      phonetics: '/ˌnɑːn.oʊ.vɚˈlæp.ɪŋ koʊd/',
      slowParts: ['non', 'o', 'ver', 'lap', 'ping', 'code'],
      definition: 'The principle that each nucleotide on mRNA is part of only one codon in a given reading frame, with no base shared between adjacent codons.',
      definitionVi: 'Nguyên tắc khẳng định mỗi nucleotide trên mRNA chỉ thuộc về một bộ ba duy nhất trong một khung đọc, các bộ ba không dùng chung nucleotide.',
      exampleEn: 'In the sequence 5′–AUGGCU–3′, the first codon is AUG and the next is GCU; the bases do not overlap into UGG or GGC.',
      exampleVi: 'Trong chuỗi 5′–AUGGCU–3′, bộ ba thứ nhất là AUG và kế tiếp là GCU; các base không gối nhau thành UGG hay GGC.',
      misconceptionNote: 'If codons overlapped, a single nucleotide mutation would alter three consecutive amino acids instead of just one.',
      misconceptionNoteVi: 'Nếu mã di truyền gối chồng, đột biến một nucleotide đơn lẻ sẽ làm biến đổi đồng thời 3 amino acid liên tiếp thay vì chỉ 1.',
      relatedTerms: ['Codon', 'Triplet code', 'Specificity'],
      visualKey: 'nonOverlapping'
    },
    {
      id: 'degeneracy',
      term: 'Degeneracy',
      termVi: 'Tính thoái hóa của mã di truyền',
      phonetics: '/dɪˈdʒen.ər.ə.si/',
      slowParts: ['de', 'gen', 'er', 'a', 'cy'],
      definition: 'The property of the genetic code whereby multiple distinct codons can specify the same single amino acid (also called redundancy).',
      definitionVi: 'Đặc điểm của mã di truyền khi nhiều bộ ba codon khác nhau có thể cùng mã hóa cho một loại amino acid (còn gọi là tính dư thừa).',
      exampleEn: 'Alanine is specified by four distinct codons (GCU, GCC, GCA, GCG), illustrating the degeneracy of the genetic code.',
      exampleVi: 'Alanine được mã hóa bởi 4 codon khác nhau (GCU, GCC, GCA, GCG), minh họa cho tính thoái hóa của mã di truyền.',
      misconceptionNote: 'Degeneracy means multiple codons -> one amino acid. It does NOT mean one codon codes for multiple different amino acids.',
      misconceptionNoteVi: 'Tính thoái hóa nghĩa là nhiều codon -> cùng một amino acid. KHÔNG PHẢI là một codon mã hóa cho nhiều amino acid khác nhau.',
      relatedTerms: ['Specificity', 'Codon', 'Genetic code'],
      visualKey: 'degeneracy'
    },
    {
      id: 'specificity',
      term: 'Specificity',
      termVi: 'Tính đặc hiệu của mã di truyền',
      phonetics: '/ˌspes.əˈfɪs.ə.t̬i/',
      slowParts: ['spe', 'ci', 'fic', 'i', 'ty'],
      definition: 'The property that each individual codon specifies exactly one amino acid or one unambiguous termination command, never multiple amino acids.',
      definitionVi: 'Đặc điểm khẳng định mỗi một codon nhất định chỉ mã hóa cho duy nhất một loại amino acid (hoặc một lệnh kết thúc), không bao giờ mập mờ.',
      exampleEn: 'Because of specificity, the codon UUU always codes for phenylalanine and never for any other amino acid.',
      exampleVi: 'Nhờ tính đặc hiệu, codon UUU luôn luôn chỉ mã hóa cho phenylalanine và không bao giờ mã hóa cho amino acid khác.',
      misconceptionNote: 'Do not confuse specificity (1 codon = 1 amino acid) with degeneracy (many codons = 1 amino acid). They are distinct complementary rules.',
      misconceptionNoteVi: 'Tránh nhầm tính đặc hiệu (1 codon chỉ mã hóa 1 amino acid) với tính thoái hóa (nhiều codon cùng mã hóa 1 amino acid).',
      relatedTerms: ['Degeneracy', 'Codon', 'Genetic code'],
      visualKey: 'specificity'
    },
    {
      id: 'universality',
      term: 'Near universality',
      termVi: 'Tính phổ biến gần như toàn bộ',
      phonetics: '/nɪər ˌjuː.nə.vɚˈsæl.ə.t̬i/',
      slowParts: ['near', 'u', 'ni', 'ver', 'sal', 'i', 'ty'],
      definition: 'The property that almost all living organisms, from bacteria to humans, share the identical codon assignments, reflecting a single common evolutionary origin.',
      definitionVi: 'Đặc điểm cho thấy gần như toàn bộ các loài sinh vật từ vi khuẩn tới con người đều dùng chung một bộ mã di truyền, chứng minh nguồn gốc thống nhất của sự sống.',
      exampleEn: 'Human insulin can be produced in E. coli bacteria because the bacterium decodes human mRNA codons using the same universal code.',
      exampleVi: 'Vi khuẩn E. coli có thể tổng hợp insulin của người vì vi khuẩn giải mã các codon trên mRNA của người theo đúng bảng mã chung.',
      misconceptionNote: 'It is "nearly universal", not absolutely universal; minor variations exist in mitochondrial genomes and certain ciliates.',
      misconceptionNoteVi: 'Mã di truyền mang tính "gần như phổ biến" chứ không tuyệt đối 100%; có một số ngoại lệ nhỏ trong ti thể và một vài loài động vật nguyên sinh.',
      relatedTerms: ['Genetic code', 'Codon', 'Triplet code'],
      visualKey: 'universality'
    }
  ];

  var BIOLEXICON_LANGUAGE_FRAMES = {
    geneticCode: { frame: 'The ______ specifies how sequences of three nucleotides translate into ______.', example: 'The genetic code specifies how sequences of three nucleotides translate into amino acids.', morphology: 'The biochemical dictionary of life.', related: ['codon', 'tripletCode', 'mrna'] },
    codon: { frame: 'A ______ consists of ______ consecutive nucleotides on mRNA.', example: 'A codon consists of three consecutive nucleotides on mRNA.', morphology: 'Unit of genetic code on mRNA.', related: ['tripletCode', 'startCodon', 'stopCodon'] },
    tripletCode: { frame: 'Because bases are read in triplets, four nucleotides can form ______ different codons.', example: 'Because bases are read in triplets, four nucleotides can form 64 different codons.', morphology: '4³ = 64 possible combinations.', related: ['codon', 'geneticCode', 'mrna'] },
    startCodon: { frame: 'The codon ______ commonly establishes the reading frame and codes for ______.', example: 'The codon AUG commonly establishes the reading frame and codes for methionine.', morphology: 'Initiation signal on mRNA.', related: ['aug', 'codon', 'stopCodon'] },
    stopCodon: { frame: 'When a ______ is reached, translation halts because it codes for ______ amino acid.', example: 'When a stop codon is reached, translation halts because it codes for no amino acid.', morphology: 'Termination signal on mRNA.', related: ['codon', 'startCodon', 'mrna'] },
    aug: { frame: 'The triplet ______ acts as the standard start codon and codes for ______.', example: 'The triplet AUG acts as the standard start codon and codes for methionine.', morphology: '5′–AUG–3′ start and Met codon.', related: ['startCodon', 'codon', 'aminoAcid'] },
    mrna: { frame: 'The molecule ______ carries codons read by ribosomes during ______.', example: 'The molecule mRNA carries codons read by ribosomes during translation.', morphology: 'Messenger RNA transcript.', related: ['codon', 'geneticCode', 'aminoAcid'] },
    aminoAcid: { frame: 'In proteins, each ______ is specified by one or more ______ on mRNA.', example: 'In proteins, each amino acid is specified by one or more codons on mRNA.', morphology: 'Monomer building block of polypeptides.', related: ['codon', 'degeneracy', 'specificity'] },
    nonOverlapping: { frame: 'In a ______ code, each nucleotide belongs to only ______ codon in that frame.', example: 'In a non-overlapping code, each nucleotide belongs to only one codon in that frame.', morphology: 'Separate discrete triplets.', related: ['codon', 'tripletCode', 'specificity'] },
    degeneracy: { frame: 'The property of ______ means that multiple codons can code for the ______ amino acid.', example: 'The property of degeneracy means that multiple codons can code for the same amino acid.', morphology: 'Many-to-one codon-to-amino-acid relationship.', related: ['specificity', 'codon', 'geneticCode'] },
    specificity: { frame: 'Due to ______, one codon codes for ______ one specific amino acid.', example: 'Due to specificity, one codon codes for only one specific amino acid.', morphology: 'Unambiguous coding rule.', related: ['degeneracy', 'codon', 'geneticCode'] },
    universality: { frame: 'The code is described as ______ because nearly all organisms share the ______ codon assignments.', example: 'The code is described as nearly universal because nearly all organisms share the same codon assignments.', morphology: 'Shared evolutionary heritage.', related: ['geneticCode', 'codon', 'tripletCode'] }
  };

  var BIOLEXICON_VI_SUPPORT = {};
  BIOLEXICON_TERMS.forEach(function(t) {
    t.vi = t.termVi;
    t.ipa = t.phonetics;
    t.simpleExplanation = t.exampleEn;
    BIOLEXICON_VI_SUPPORT[t.id] = t.definitionVi || t.exampleVi || t.misconceptionNoteVi || '';
  });

  var TOPIC_PACKAGE = {
    id: 'genetic-code',
    title: 'Genetic Code',
    titleVi: 'Mã di truyền',
    storageKey: 'biobridge-genetic-code-state',
    estimatedDurationMinutes: 35,
    accentColor: '#7C3AED',
    catalogStatus: 'available',
    status: 'active',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 2 — Mã di truyền và quá trình dịch mã (Mục 4a: Mã di truyền)',
      pdfPages: '16',
      printedPages: '14',
      coreOnly: true
    },
    metadata: {
      id: 'genetic-code',
      title: 'Genetic Code',
      titleVi: 'Mã di truyền',
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      domainVi: 'Di truyền phân tử',
      order: 4,
      status: 'active',
      catalogStatus: 'available',
      estimatedMinutes: 35,
      coreTermCount: 12,
      totalStages: 8,
      storageKey: 'biobridge-genetic-code-state'
    },

    overview: {
      tagline: 'Learn how mRNA codons encode information and explore the core properties of the genetic code.',
      taglineVi: 'Tìm hiểu cách các codon trên mRNA mã hóa thông tin và khám phá những đặc điểm cốt lõi của mã di truyền.',
      description: 'Explore the triplet nature of the genetic code, learn how codons on mRNA are read in the 5′→3′ direction within a defined reading frame, identify the start (AUG) and stop (UAA, UAG, UGA) codons, and master the six canonical properties of the code: triplet, specificity, degeneracy, near universality, non-overlapping, and continuous reading.',
      descriptionVi: 'Khám phá bản chất mã bộ ba của mã di truyền, tìm hiểu cách các codon trên mRNA được đọc theo chiều 5′→3′ trong một khung đọc xác định, phân biệt codon mở đầu (AUG) và các codon kết thúc (UAA, UAG, UGA), đồng thời làm chủ 6 đặc điểm cốt lõi của mã di truyền: mã bộ ba, tính đặc hiệu, tính thoái hóa, tính phổ biến gần như toàn bộ, tính không gối chồng và tính liên tục.',
      keyQuestion: 'How can only four types of RNA nucleotides specify twenty distinct amino acids with high fidelity?',
      keyQuestionVi: 'Bằng cách nào chỉ với 4 loại nucleotide trên mRNA mà tế bào có thể mã hóa chính xác 20 loại amino acid khác nhau?'
    },

    goals: {
      biologyGoal: 'Define the genetic code, explain the triplet nature (4³ = 64 codons), state the reading direction (5′→3′), distinguish start and stop codons, and explain specificity, degeneracy, near universality, non-overlapping, and continuous reading.',
      biologyGoalVi: 'Định nghĩa mã di truyền, giải thích bản chất mã bộ ba (4³ = 64 codon), xác định chiều đọc mã (5′→3′), phân biệt codon mở đầu và codon kết thúc, đồng thời giải thích rõ tính đặc hiệu, tính thoái hóa, tính phổ biến gần như toàn bộ, tính không gối chồng và tính liên tục.',
      languageGoal: 'Accurately pronounce and use core terminology in English and Vietnamese: genetic code, codon, triplet code, reading frame, start codon, stop codon, degeneracy, specificity, near universality, non-overlapping, and continuous code.',
      languageGoalVi: 'Phát âm và vận dụng chính xác các thuật ngữ song ngữ: genetic code (mã di truyền), codon (bộ ba mã hóa), triplet code (mã bộ ba), reading frame (khung đọc), start codon (codon mở đầu), stop codon (codon kết thúc), degeneracy (tính thoái hóa), specificity (tính đặc hiệu), universality (tính phổ biến).'
    },

    stages: [
      {
        id: 'discover',
        order: 1,
        title: 'Discover',
        shortTitle: 'Discover',
        titleVi: 'Khám phá',
        subtitle: 'How can four bases encode twenty amino acids?',
        subtitleVi: 'Bốn loại base có thể mã hóa hai mươi amino acid như thế nào?',
        duration: 3,
        minutes: 3,
        durationMinutes: 3,
        timeEstimate: '3 min',
        cumulativeMinutes: 3,
        progressOnComplete: 9,
        route: '#/genetic-code/discover'
      },
      {
        id: 'biolexicon',
        order: 2,
        title: 'BioLexicon',
        shortTitle: 'BioLexicon',
        titleVi: 'BioLexicon (Từ vựng cốt lõi)',
        subtitle: '12 core bilingual academic terms with audio',
        subtitleVi: '12 thuật ngữ học thuật song ngữ chuẩn phát âm',
        duration: 5,
        minutes: 5,
        durationMinutes: 5,
        timeEstimate: '5 min',
        cumulativeMinutes: 8,
        progressOnComplete: 24,
        route: '#/genetic-code/biolexicon'
      },
      {
        id: 'codonsReadingFrame',
        order: 3,
        title: 'Codons & Reading Frame',
        shortTitle: 'Codons & Frame',
        titleVi: 'Codon và khung đọc',
        subtitle: 'Triplet reading 5′→3′ from a defined start point',
        subtitleVi: 'Đọc bộ ba theo chiều 5′→3′ từ điểm khởi đầu xác định',
        duration: 6,
        minutes: 6,
        durationMinutes: 6,
        timeEstimate: '6 min',
        cumulativeMinutes: 14,
        progressOnComplete: 40,
        route: '#/genetic-code/codons-reading-frame'
      },
      {
        id: 'codeProperties',
        order: 4,
        title: 'Properties of the Genetic Code',
        shortTitle: 'Properties',
        titleVi: 'Đặc điểm của mã di truyền',
        subtitle: 'Triplet, specific, degenerate, universal, non-overlapping, continuous',
        subtitleVi: 'Mã bộ ba, đặc hiệu, thoái hóa, phổ biến, không gối chồng, liên tục',
        duration: 5,
        minutes: 5,
        durationMinutes: 5,
        timeEstimate: '5 min',
        cumulativeMinutes: 19,
        progressOnComplete: 54,
        route: '#/genetic-code/code-properties'
      },
      {
        id: 'visualLab',
        order: 5,
        title: 'Visual Lab',
        shortTitle: 'Visual Lab',
        titleVi: 'Phòng thí nghiệm ảo',
        subtitle: 'Codon Decoder Lab — 5 interactive missions',
        subtitleVi: 'Phòng thí nghiệm giải mã codon — 5 thử thách tương tác',
        duration: 6,
        minutes: 6,
        durationMinutes: 6,
        timeEstimate: '6 min',
        cumulativeMinutes: 25,
        progressOnComplete: 71,
        route: '#/genetic-code/visual-lab'
      },
      {
        id: 'practiceGames',
        order: 6,
        title: 'Practice & Games',
        shortTitle: 'Practice',
        titleVi: 'Luyện tập & Thử thách',
        subtitle: 'Codon decoding, property match, spot the error',
        subtitleVi: 'Giải mã codon, ghép nối đặc điểm, phát hiện lỗi sai',
        duration: 5,
        minutes: 5,
        durationMinutes: 5,
        timeEstimate: '5 min',
        cumulativeMinutes: 30,
        progressOnComplete: 85,
        route: '#/genetic-code/practice'
      },
      {
        id: 'explain',
        order: 7,
        title: 'Explain',
        shortTitle: 'Explain',
        titleVi: 'Giải thích khoa học',
        subtitle: 'Synthesize how codons encode biological information',
        subtitleVi: 'Tổng hợp cách codon mã hóa thông tin sinh học',
        duration: 3,
        minutes: 3,
        durationMinutes: 3,
        timeEstimate: '3 min',
        cumulativeMinutes: 33,
        progressOnComplete: 94,
        route: '#/genetic-code/explain'
      },
      {
        id: 'checkReflect',
        order: 8,
        title: 'Check & Reflect',
        shortTitle: 'Check & Reflect',
        titleVi: 'Kiểm tra & Phản chiếu',
        subtitle: '5 final check questions & 3 reflection prompts',
        subtitleVi: '5 câu hỏi đánh giá & 3 câu hỏi phản tư chặng học',
        duration: 2,
        minutes: 2,
        durationMinutes: 2,
        timeEstimate: '2 min',
        cumulativeMinutes: 35,
        progressOnComplete: 100,
        route: '#/genetic-code/check-reflect'
      }
    ],

    discover: {
      title: 'How Can Four RNA Bases Encode Many Amino Acids?',
      titleVi: 'Bốn loại base của RNA có thể mã hóa nhiều amino acid như thế nào?',
      drivingQuestion: 'How can a sequence made from only four RNA bases encode many different amino acids?',
      drivingQuestionVi: 'Làm thế nào một trình tự chỉ gồm bốn loại nucleotide RNA có thể mã hóa nhiều amino acid khác nhau?',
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
      },
      questions: [
        {
          id: 'q1',
          question: 'A codon contains how many nucleotides?',
          questionVi: 'Một codon gồm có bao nhiêu nucleotide?',
          options: [
            { id: 'a', text: '1 nucleotide', textVi: '1 nucleotide' },
            { id: 'b', text: '2 nucleotides', textVi: '2 nucleotide' },
            { id: 'c', text: '3 nucleotides', textVi: '3 nucleotide' },
            { id: 'd', text: '4 nucleotides', textVi: '4 nucleotide' }
          ],
          correctOptionId: 'c',
          correctIndex: 2,
          explanation: 'The genetic code is a triplet code; exactly three consecutive ribonucleotides on mRNA constitute one codon.',
          explanationVi: 'Mã di truyền là mã bộ ba; đúng ba ribonucleotide liên tiếp trên mRNA tạo thành một codon.',
          feedbackCorrect: 'Exactly right! Exactly three consecutive nucleotides on mRNA form one codon.',
          feedbackCorrectVi: 'Chính xác! Đúng ba ribonucleotide liên tiếp trên phân tử mRNA tạo thành một codon.',
          feedbackIncorrect: 'Recall the triplet nature: 4^3 = 64 combinations are needed to code for 20 amino acids.',
          feedbackIncorrectVi: 'Hãy nhớ lại bản chất mã bộ ba: 4^3 = 64 tổ hợp cần thiết để mã hóa 20 loại amino acid.'
        },
        {
          id: 'q2',
          question: 'Which codon commonly starts translation?',
          questionVi: 'Codon nào thường bắt đầu quá trình dịch mã?',
          options: [
            { id: 'a', text: 'AUG', textVi: 'AUG' },
            { id: 'b', text: 'UAA', textVi: 'UAA' },
            { id: 'c', text: 'UAG', textVi: 'UAG' },
            { id: 'd', text: 'UGA', textVi: 'UGA' }
          ],
          correctOptionId: 'a',
          correctIndex: 0,
          explanation: '5′–AUG–3′ is the canonical start codon in standard translation, establishing the reading frame and encoding methionine.',
          explanationVi: '5′–AUG–3′ là codon mở đầu chuẩn trong dịch mã, có vai trò thiết lập khung đọc và mã hóa methionine.',
          feedbackCorrect: 'Correct! 5′-AUG-3′ establishes the reading frame and specifies methionine.',
          feedbackCorrectVi: 'Chính xác! 5′-AUG-3′ thiết lập khung đọc và mã hóa methionine.',
          feedbackIncorrect: 'UAA, UAG, and UGA are stop codons. Translation begins at AUG.',
          feedbackIncorrectVi: 'UAA, UAG và UGA là các codon kết thúc. Quá trình dịch mã khởi đầu tại AUG.'
        },
        {
          id: 'q3',
          question: 'Why can several different codons specify the same amino acid?',
          questionVi: 'Vì sao nhiều codon khác nhau có thể cùng quy định một loại amino acid?',
          options: [
            { id: 'a', text: 'Because of the degeneracy of the genetic code', textVi: 'Do tính thoái hóa của mã di truyền' },
            { id: 'b', text: 'Because codons overlap with one another', textVi: 'Do các codon gối chồng lên nhau' },
            { id: 'c', text: 'Because one codon codes for multiple amino acids', textVi: 'Do một codon mã hóa nhiều amino acid' },
            { id: 'd', text: 'Because translation only uses four total codons', textVi: 'Do dịch mã chỉ sử dụng tổng cộng bốn codon' }
          ],
          correctOptionId: 'a',
          correctIndex: 0,
          explanation: 'Degeneracy (redundancy) means that multiple distinct codons can specify the same amino acid (for example, alanine is encoded by four codons).',
          explanationVi: 'Tính thoái hóa (dư thừa) nghĩa là nhiều codon khác nhau có thể cùng quy định một loại amino acid (ví dụ: alanine có 4 codon cùng mã hóa).',
          feedbackCorrect: 'Well done! Degeneracy (redundancy) means multiple codons can code for the same amino acid.',
          feedbackCorrectVi: 'Rất tốt! Tính thoái hóa (dư thừa) nghĩa là nhiều codon khác nhau cùng mã hóa cho một loại amino acid.',
          feedbackIncorrect: 'This property is called degeneracy (or redundancy), which protects the cell from point mutations.',
          feedbackIncorrectVi: 'Đặc tính này được gọi là tính thoái hóa (dư thừa), giúp bảo vệ tế bào khỏi đột biến điểm.'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS,
      languageFrames: BIOLEXICON_LANGUAGE_FRAMES,
      viSupport: BIOLEXICON_VI_SUPPORT
    },

    codonsReadingFrame: {
      title: 'Codons & Reading Frame',
      titleVi: 'Codon và khung đọc',
      sequenceEn: '5′–AUG GCU UUU GGA UAA–3′',
      triplets: [
        { codon: 'AUG', name: 'Start / Methionine', nameVi: 'Mở đầu / Methionine', type: 'start', color: '#10B981' },
        { codon: 'GCU', name: 'Alanine', nameVi: 'Alanine', type: 'amino', color: '#0284C7' },
        { codon: 'UUU', name: 'Phenylalanine', nameVi: 'Phenylalanine', type: 'amino', color: '#7C3AED' },
        { codon: 'GGA', name: 'Glycine', nameVi: 'Glycine', type: 'amino', color: '#D97706' },
        { codon: 'UAA', name: 'Stop Codon', nameVi: 'Codon kết thúc', type: 'stop', color: '#EF4444' }
      ],
      keyIdea: 'The genetic code is read on mRNA as consecutive, non-overlapping triplets from a defined reading frame established at the start codon.',
      keyIdeaVi: 'Mã di truyền được đọc trên mRNA theo các bộ ba liên tiếp, không gối chồng, bắt đầu từ một khung đọc xác định tại codon mở đầu.',
      misconception: 'A codon is not a single nucleotide and is not read by DNA polymerase; it is a 3-nucleotide unit on mRNA read by ribosomes during translation.',
      misconceptionVi: 'Codon không phải là một nucleotide đơn lẻ và không do DNA polymerase đọc; codon là một đơn vị gồm 3 nucleotide trên mRNA được ribosome đọc trong dịch mã.'
    },

    codeProperties: {
      title: 'Properties of the Genetic Code',
      titleVi: 'Đặc điểm của mã di truyền',
      properties: [
        {
          id: 'triplet',
          num: '1',
          name: 'Triplet Nature',
          nameVi: 'Mã bộ ba',
          summary: 'Each codon consists of 3 consecutive nucleotides; 4³ = 64 codons code for 20 amino acids + 3 stop signals.',
          summaryVi: 'Mỗi codon gồm 3 nucleotide liên tiếp; 4³ = 64 bộ ba mã hóa cho 20 loại amino acid + 3 bộ ba kết thúc.',
          guard: 'Triplet means 3 bases per codon, not that each amino acid has 3 codons.',
          guardVi: 'Mã bộ ba nghĩa là 3 base tạo 1 codon, không phải mỗi amino acid luôn có 3 codon.'
        },
        {
          id: 'specificity',
          num: '2',
          name: 'Specificity (Unambiguous)',
          nameVi: 'Tính đặc hiệu',
          summary: 'Each codon specifies only ONE amino acid or stop signal. There is zero ambiguity in codon meaning.',
          summaryVi: 'Mỗi codon chỉ mã hóa cho DUY NHẤT một loại amino acid hoặc tín hiệu dừng. Không có sự mập mờ.',
          guard: '1 codon = 1 amino acid. Do not say 1 amino acid = 1 codon (that is degeneracy).',
          guardVi: '1 codon chỉ mã hóa 1 amino acid. Đừng nói 1 amino acid chỉ có 1 codon (đó là tính thoái hóa).'
        },
        {
          id: 'degeneracy',
          num: '3',
          name: 'Degeneracy (Redundancy)',
          nameVi: 'Tính thoái hóa',
          summary: 'Most amino acids are encoded by multiple codons (e.g., Leucine and Arginine each have 6 codons).',
          summaryVi: 'Hầu hết các amino acid được mã hóa bởi nhiều codon khác nhau (ví dụ: Leucine và Arginine có tới 6 codon).',
          guard: 'Multiple codons -> same amino acid. This protects organisms against point mutations.',
          guardVi: 'Nhiều codon -> cùng 1 amino acid. Đặc điểm này giúp bảo vệ cơ thể khỏi đột biến điểm.'
        },
        {
          id: 'universality',
          num: '4',
          name: 'Near Universality',
          nameVi: 'Tính phổ biến gần như toàn bộ',
          summary: 'Almost all living organisms share identical codon assignments, proving common ancestry of all life on Earth.',
          summaryVi: 'Gần như toàn bộ sinh giới dùng chung một bộ mã di truyền, chứng minh nguồn gốc chung của sinh giới.',
          guard: 'Use "nearly universal", not absolute universal (minor exceptions exist in mitochondria).',
          guardVi: 'Dùng từ "gần như phổ biến", không tuyệt đối 100% (có một số ngoại lệ nhỏ ở ti thể).'
        },
        {
          id: 'nonOverlapping',
          num: '5',
          name: 'Non-overlapping',
          nameVi: 'Tính không gối chồng',
          summary: 'Each nucleotide belongs to exactly one codon in a given reading frame; adjacent codons do not share bases.',
          summaryVi: 'Mỗi nucleotide chỉ thuộc về một codon duy nhất trong khung đọc; các codon liền kề không dùng chung base.',
          guard: 'In AUGGCU, AUG is codon 1 and GCU is codon 2; bases are never shared between them.',
          guardVi: 'Trong AUGGCU, AUG là codon 1 và GCU là codon 2; các base không bao giờ gối lên nhau.'
        },
        {
          id: 'continuous',
          num: '6',
          name: 'Continuous (Comma-less)',
          nameVi: 'Tính liên tục (Không dấu phẩy)',
          summary: 'Codons are read continuously one after another from the start codon without gaps, pauses, or spacer bases.',
          summaryVi: 'Các codon được đọc liên tục kế tiếp nhau từ codon mở đầu, không có nucleotide đệm hay khoảng cách.',
          guard: 'There are no "comma" nucleotides between triplets; reading proceeds step-by-step.',
          guardVi: 'Không có nucleotide làm "dấu phẩy" giữa các bộ ba; quá trình đọc diễn ra liên tục.'
        }
      ]
    },

    visualLab: {
      title: 'Codon Decoder Lab',
      titleVi: 'Phòng thí nghiệm giải mã codon',
      missions: [
        {
          id: 'm1',
          title: 'Find Reading Direction',
          titleVi: 'Xác định chiều đọc mã',
          instruction: 'Select the correct direction in which ribosomes read mRNA codons during translation.',
          instructionVi: 'Chọn đúng chiều di chuyển của ribosome khi đọc các codon trên phân tử mRNA.',
          expected: '5to3'
        },
        {
          id: 'm2',
          title: 'Group into Codons',
          titleVi: 'Phân nhóm các bộ ba (Codon)',
          instruction: 'Divide the mRNA sequence 5′–AUGGCUUUUGGAUAA–3′ into consecutive non-overlapping triplets.',
          instructionVi: 'Chia chuỗi mRNA 5′–AUGGCUUUUGGAUAA–3′ thành các bộ ba liên tiếp không gối chồng.',
          expected: ['AUG', 'GCU', 'UUU', 'GGA', 'UAA']
        },
        {
          id: 'm3',
          title: 'Identify Start and Stop Signals',
          titleVi: 'Xác định codon mở đầu và kết thúc',
          instruction: 'Identify which codon initiates translation and which codon halts translation.',
          instructionVi: 'Đánh dấu chính xác codon nào mở đầu dịch mã và codon nào kết thúc dịch mã.',
          expected: { start: 'AUG', stop: 'UAA' }
        },
        {
          id: 'm4',
          title: 'Decode Codons to Amino Acids',
          titleVi: 'Giải mã codon thành amino acid',
          instruction: 'Match each codon with its corresponding amino acid using the codon reference.',
          instructionVi: 'Đối chiếu từng codon với amino acid tương ứng bằng công cụ tra cứu mã di truyền.',
          expected: { AUG: 'Met', GCU: 'Ala', UUU: 'Phe', GGA: 'Gly' }
        },
        {
          id: 'm5',
          title: 'Discover Degeneracy',
          titleVi: 'Khám phá tính thoái hóa',
          instruction: 'Observe multiple codons specifying Alanine (GCU, GCC, GCA, GCG) and state the biological property.',
          instructionVi: 'Quan sát các codon cùng mã hóa Alanine (GCU, GCC, GCA, GCG) và rút ra tính chất sinh học.',
          expected: 'degeneracy'
        }
      ]
    },

    practice: {
      title: 'Practice & Challenges — Genetic Code',
      titleVi: 'Luyện tập & Thử thách — Mã di truyền',
      description: 'Strengthen your understanding of codons, reading frames, and fundamental properties through interactive challenges.',
      descriptionVi: 'Củng cố hiểu biết về codon, khung đọc và các đặc tính cơ bản qua các thử thách tương tác.',
      activities: [
        {
          id: 'codonDecoder',
          type: 'sequence',
          core: true,
          category: 'core',
          order: 1,
          title: 'Codon Decoder Challenge',
          titleVi: 'Thử thách giải mã Codon',
          description: 'Read the target mRNA sequence, identify start/stop codons, and calculate the resulting amino acid chain length.',
          descriptionVi: 'Đọc chuỗi mRNA đích, xác định codon mở đầu/kết thúc và tính toán độ dài chuỗi amino acid tạo thành.',
          skill: 'Skill: Codon Decoding',
          level: 'FOUNDATION',
          time: '≈2 min'
        },
        {
          id: 'propertyMatch',
          type: 'matching',
          core: true,
          category: 'core',
          order: 2,
          title: 'Property Match',
          titleVi: 'Ghép nối đặc điểm mã di truyền',
          description: 'Match the 6 core properties of the genetic code (triplet, degeneracy, specificity, universality, non-overlapping, continuous) to their exact definitions.',
          descriptionVi: 'Ghép nối 6 đặc điểm cốt lõi của mã di truyền với định nghĩa và bản chất khoa học tương ứng.',
          skill: 'Skill: Conceptual Precision',
          level: 'FOUNDATION +',
          time: '≈2 min'
        },
        {
          id: 'spotError',
          type: 'error-detection',
          core: true,
          category: 'core',
          order: 3,
          title: 'Spot the Error',
          titleVi: 'Phát hiện lỗi sai khoa học',
          description: 'Critically analyze 4 statements on start/stop codons, ambiguity, degeneracy, and reading direction to spot errors.',
          descriptionVi: 'Phân tích phản biện 4 nhận định về codon mở đầu/kết thúc, tính thoái hóa, tính đặc hiệu và chiều đọc để tìm ra lỗi sai.',
          skill: 'Skill: Critical Evaluation',
          level: 'INTERMEDIATE',
          time: '≈2 min'
        }
      ]
    },

    practiceGames: {
      activities: [
        { id: 'codonDecoder', title: 'Codon Decoder Challenge' },
        { id: 'propertyMatch', title: 'Property Match' },
        { id: 'spotError', title: 'Spot the Error' }
      ]
    },

    explain: {
      title: 'Explain the Genetic Code in Your Own Words',
      titleVi: 'Giải thích mã di truyền bằng lời văn của bạn',
      subtitle: 'Use academic English to explain how nucleotide triplets encode the diversity of proteins.',
      subtitleVi: 'Sử dụng tiếng Anh học thuật để giải thích cách các bộ ba nucleotide mã hóa cho sự đa dạng của protein.',
      prompt: 'Explain the nature, structure, reading direction, and core properties of the genetic code in your own words, using precise scientific terminology.',
      promptVi: 'Hãy giải thích bản chất, cấu trúc, chiều đọc và các đặc tính cốt lõi của mã di truyền bằng lời của bạn, sử dụng chính xác các thuật ngữ khoa học.',
      instruction: 'Write a comprehensive scientific explanation addressing: (1) what a codon is, (2) the 5′ → 3′ reading direction, (3) the start and stop codons, and (4) the core properties (triplet, degeneracy, specificity, universality, non-overlapping).',
      instructionVi: 'Viết bài giải thích khoa học bao gồm: (1) định nghĩa codon, (2) chiều đọc mã 5′ → 3′, (3) codon mở đầu và kết thúc, và (4) các đặc tính cốt lõi (mã bộ ba, tính thoái hóa, tính đặc hiệu, tính phổ biến, tính không gối chồng).',
      placeholder: 'Explain the genetic code here... (e.g., The genetic code is a triplet code read strictly 5′ to 3′ on mRNA. Each codon consists of three nucleotides...)',
      keyTerms: [
        { id: 'tripletCode', term: 'triplet code', vi: 'mã bộ ba' },
        { id: 'codon', term: 'codon', vi: 'bộ ba mã sao' },
        { id: 'readingFrame', term: 'reading frame', vi: 'khung đọc mã' },
        { id: 'fiveToThree', term: '5′ → 3′', vi: 'chiều 5′ → 3′' },
        { id: 'startCodon', term: 'start codon (AUG)', vi: 'codon mở đầu' },
        { id: 'stopCodon', term: 'stop codon', vi: 'codon kết thúc' },
        { id: 'degeneracy', term: 'degeneracy', vi: 'tính thoái hóa' },
        { id: 'specificity', term: 'specificity', vi: 'tính đặc hiệu' },
        { id: 'universality', term: 'near universality', vi: 'tính phổ biến' },
        { id: 'nonOverlapping', term: 'non-overlapping', vi: 'không gối chồng' },
        { id: 'continuous', term: 'continuous reading', vi: 'đọc liên tục' }
      ],
      usefulFrames: [
        {
          en: "The genetic code is read as ______ along the mRNA in the 5′ → 3′ direction.",
          vi: "Mã di truyền được đọc dưới dạng ______ dọc theo phân tử mRNA theo chiều 5′ → 3′."
        },
        {
          en: "Each codon consists of three consecutive nucleotides that specify ______.",
          vi: "Mỗi codon gồm ba nucleotide liên tiếp quy định ______."
        },
        {
          en: "AUG serves as the universal start codon encoding ______, while UAA, UAG, and UGA act as ______.",
          vi: "AUG đóng vai trò là codon mở đầu quy định ______, trong khi UAA, UAG, UGA làm nhiệm vụ ______."
        },
        {
          en: "Degeneracy means that ______, whereas specificity ensures that ______.",
          vi: "Tính thoái hóa có nghĩa là ______, trong khi tính đặc hiệu đảm bảo rằng ______."
        },
        {
          en: "Because the code is nearly universal across all living organisms, ______.",
          vi: "Bởi vì bộ mã có tính phổ biến ở hầu hết sinh vật, ______."
        },
        {
          en: "Non-overlapping reading ensures that each nucleotide belongs to ______.",
          vi: "Cách đọc không gối chồng đảm bảo mỗi nucleotide chỉ thuộc về ______."
        }
      ],
      languageSupport: {
        transitions: ["First", "Furthermore", "Specifically", "In contrast", "Consequently", "Ultimately"],
        signalWords: ["triplet", "codon", "5′ → 3′", "reading frame", "degeneracy", "specificity", "universal", "amino acid"]
      },
      criteria: [
        {
          id: 'tripletNature',
          label: 'Triplet Nature (4³ = 64 codons)',
          labelVi: 'Bản chất mã bộ ba (4³ = 64 codon)',
          hint: 'Explain that the genetic code is a triplet code (3 nucleotides per codon, yielding 4³ = 64 combinations).',
          hintVi: 'Giải thích mã di truyền là mã bộ ba (3 nucleotide tạo 1 codon, tổng cộng 4³ = 64 tổ hợp).',
          requiredPatterns: [/triplet|three\s+nucleotide|3\s+nucleotide|4\^3|64/i]
        },
        {
          id: 'readingDirection',
          label: 'Reading Direction (5′ → 3′)',
          labelVi: 'Chiều đọc mã (5′ → 3′)',
          hint: 'State clearly that codons are read in the 5′ to 3′ direction along the mRNA transcript.',
          hintVi: 'Nêu rõ các codon được đọc theo chiều 5′ → 3′ dọc theo mạch mRNA.',
          requiredPatterns: [/5to3|5['′]?\s*[-–—>→to]+\s*3['′]?/i]
        },
        {
          id: 'startSignal',
          label: 'Start Codon: AUG (Methionine)',
          labelVi: 'Codon mở đầu: AUG (Methionine)',
          hint: 'Identify AUG as the start codon that initiates reading and encodes methionine.',
          hintVi: 'Xác định AUG là codon mở đầu thiết lập khung dịch mã và mã hóa methionine.',
          requiredPatterns: [/aug/i, /start|methionine|met/i]
        },
        {
          id: 'stopSignals',
          label: 'Stop Codons (UAA, UAG, UGA)',
          labelVi: 'Codon kết thúc (UAA, UAG, UGA)',
          hint: 'Mention that UAA, UAG, and UGA terminate translation without specifying an amino acid.',
          hintVi: 'Nêu các codon kết thúc (UAA, UAG, UGA) làm dừng dịch mã và không mã hóa amino acid.',
          requiredPatterns: [/stop|terminat/i, /uaa|uag|uga/i]
        },
        {
          id: 'degeneracyProp',
          label: 'Degeneracy (Redundancy)',
          labelVi: 'Tính thoái hóa (nhiều codon = 1 AA)',
          hint: 'Define degeneracy: multiple different codons code for the same amino acid.',
          hintVi: 'Định nghĩa tính thoái hóa: nhiều codon khác nhau cùng mã hóa cho một loại amino acid.',
          requiredPatterns: [/degeneracy|degenerate|redundant|redundancy|multiple\s+codon|several\s+codon/i]
        },
        {
          id: 'specificityProp',
          label: 'Specificity (Unambiguity)',
          labelVi: 'Tính đặc hiệu (1 codon = 1 AA duy nhất)',
          hint: 'Define specificity: each codon specifies only one unique amino acid (no ambiguity).',
          hintVi: 'Định nghĩa tính đặc hiệu: một codon chỉ mã hóa cho duy nhất một loại amino acid.',
          requiredPatterns: [/specific|specificity|unambiguous|one\s+codon[^.!?\n]*(one|single|strictly)/i]
        },
        {
          id: 'universalityProp',
          label: 'Near Universality',
          labelVi: 'Tính phổ biến (dùng chung cho mọi loài)',
          hint: 'Explain universality: nearly all living organisms share the exact same genetic code.',
          hintVi: 'Giải thích tính phổ biến: hầu hết mọi loài sinh vật đều dùng chung một bộ mã di truyền.',
          requiredPatterns: [/universal|universality|all\s+organism|all\s+species|shared\s+by/i]
        },
        {
          id: 'nonOverlappingProp',
          label: 'Non-overlapping & Continuous',
          labelVi: 'Tính không gối chồng & liên tục',
          hint: 'Clarify that codons are read consecutively without overlapping bases or punctuation.',
          hintVi: 'Làm rõ rằng các codon được đọc liên tục, rời rạc, không dùng chung base và không ngắt quãng.',
          requiredPatterns: [/non-overlapping|nonoverlapping|continuous|comma-less|without\s+overlap/i]
        }
      ],
      rubric: [
        { id: 'tripletNature', text: 'Correct definition of codon as an mRNA nucleotide triplet', textVi: 'Định nghĩa đúng codon là bộ ba ribonucleotide trên mRNA' },
        { id: 'readingDirection', text: 'Accurate reading direction (5′ → 3′) along mRNA', textVi: 'Xác định đúng chiều đọc mã 5′ → 3′ trên mRNA' },
        { id: 'startSignal', text: 'Accurate identification of start codon (AUG) and methionine', textVi: 'Chỉ ra đúng codon mở đầu (AUG) và methionine' },
        { id: 'stopSignals', text: 'Accurate identification of stop codons (UAA/UAG/UGA)', textVi: 'Chỉ ra đúng các codon kết thúc (UAA, UAG, UGA)' },
        { id: 'degeneracyProp', text: 'Definition of degeneracy (multiple codons = same amino acid)', textVi: 'Nêu rõ tính thoái hóa (nhiều codon cùng mã hóa 1 amino acid)' },
        { id: 'specificityProp', text: 'Definition of specificity (one codon = one amino acid or stop)', textVi: 'Nêu rõ tính đặc hiệu (mỗi codon chỉ mã hóa 1 amino acid)' },
        { id: 'universalityProp', text: 'Explanation of near universality across living organisms', textVi: 'Giải thích tính phổ biến gần như toàn bộ ở sinh vật' },
        { id: 'nonOverlappingProp', text: 'Clarification of non-overlapping and continuous reading', textVi: 'Làm rõ tính không gối chồng và tính liên tục' }
      ],
      misconceptions: [
        {
          id: 'ambiguityVsDegeneracy',
          pattern: /degeneracy[^.!?\n]*(one\s+codon[^.!?\n]*multiple\s+amino|single\s+codon[^.!?\n]*different\s+amino)/i,
          feedback: "Notice: Degeneracy means MULTIPLE codons specify the same amino acid, NOT that one codon codes for multiple amino acids (which would be ambiguous and does not occur)."
        },
        {
          id: 'stopCodonsEncodeAA',
          pattern: /stop\s+codon[^.!?\n]*(code\s+for|specify|produce|yield)\s+(an\s+)?amino\s+acid/i,
          feedback: "Stop codons (UAA, UAG, UGA) do NOT encode any amino acid; they bind release factors to terminate translation."
        },
        {
          id: 'reading3to5',
          pattern: /codons?[^.!?\n]*(read|translated)[^.!?\n]*3to5|3to5[^.!?\n]*codons?/i,
          feedback: "Codons on mRNA are translated strictly in the 5′ → 3′ direction, not 3′ → 5′."
        }
      ],
      modelExplanation: "The genetic code is a triplet code read strictly in the 5′ to 3′ direction along the mRNA transcript. With 4 ribonucleotide bases (A, U, G, C), there are 4³ = 64 possible codons that specify 20 standard amino acids and translation signals. Translation begins at the start codon AUG, which also encodes methionine and establishes the non-overlapping reading frame. Translation terminates at one of three stop codons (UAA, UAG, UGA), which do not code for any amino acid. The genetic code possesses four fundamental properties: (1) Degeneracy, where multiple distinct codons can specify the same amino acid; (2) Specificity, meaning each individual codon encodes strictly one amino acid without ambiguity; (3) Near Universality, as nearly all living organisms share the same codon dictionary, demonstrating common descent; and (4) Non-overlapping, continuous reading, where nucleotides are read three by three without gaps or shared bases.",
      modelAnswerEn: "The genetic code is a triplet code read strictly in the 5′ to 3′ direction along the mRNA transcript. With 4 ribonucleotide bases (A, U, G, C), there are 4³ = 64 possible codons that specify 20 standard amino acids and translation signals. Translation begins at the start codon AUG, which also encodes methionine and establishes the non-overlapping reading frame. Translation terminates at one of three stop codons (UAA, UAG, UGA), which do not code for any amino acid. The genetic code possesses four fundamental properties: (1) Degeneracy, where multiple distinct codons can specify the same amino acid; (2) Specificity, meaning each individual codon encodes strictly one amino acid without ambiguity; (3) Near Universality, as nearly all living organisms share the same codon dictionary, demonstrating common descent; and (4) Non-overlapping, continuous reading, where nucleotides are read three by three without gaps or shared bases.",
      modelAnswerVi: "Mã di truyền là mã bộ ba được đọc nghiêm ngặt theo chiều 5′ → 3′ dọc theo mạch mRNA. Với 4 loại ribonucleotide (A, U, G, C), có 4³ = 64 codon mã hóa cho 20 loại amino acid và các tín hiệu dịch mã. Quá trình dịch mã bắt đầu tại codon mở đầu AUG, codon này cũng mã hóa cho methionine và thiết lập khung đọc không gối chồng. Dịch mã kết thúc tại một trong ba codon kết thúc (UAA, UAG, UGA), các codon này không mã hóa cho amino acid nào. Mã di truyền có bốn đặc tính cốt lõi: (1) Tính thoái hóa: nhiều codon khác nhau cùng mã hóa một loại amino acid; (2) Tính đặc hiệu: mỗi codon chỉ mã hóa cho duy nhất một loại amino acid; (3) Tính phổ biến: hầu hết mọi sinh vật đều dùng chung một bộ từ điển mã, chứng minh nguồn gốc chung của sự sống; và (4) Tính không gối chồng và liên tục: các nucleotide được đọc từng cụm 3 base liên tiếp không ngắt quãng và không dùng chung base."
    },

    checkReflect: {
      title: 'Final Check & Reflection · Genetic Code',
      titleVi: 'Kiểm tra cuối & Tự đánh giá · Mã di truyền',
      questions: [
        { id: 'fc1', question: 'How many nucleotides make up one codon?' },
        { id: 'fc2', question: 'Which statement best describes the specificity of the genetic code?' },
        { id: 'fc3', question: 'Which phenomenon explains why multiple codons encode the same amino acid?' },
        { id: 'fc4', question: 'Which is the canonical start codon establishing the reading frame?' },
        { id: 'fc5', question: 'Why is the genetic code described as "nearly universal"?' }
      ],
      reflectionPrompts: [
        { id: 'clearest', prompt: 'Clearest Idea', promptVi: 'Ý niệm rõ ràng nhất' },
        { id: 'target', prompt: 'Review Target', promptVi: 'Nội dung cần ôn thêm' },
        { id: 'confidence', prompt: 'Confidence Level', promptVi: 'Mức độ tự tin' }
      ],
      finalCheck: {
        questions: [
          {
            id: 'fc1',
            question: 'How many nucleotides make up one codon?',
            questionVi: 'Một codon gồm bao nhiêu nucleotide?',
            options: [
              { id: 'a', text: '1 nucleotide', textVi: '1 nucleotide' },
              { id: 'b', text: '2 nucleotides', textVi: '2 nucleotide' },
              { id: 'c', text: '3 nucleotides', textVi: '3 nucleotide' },
              { id: 'd', text: '4 nucleotides', textVi: '4 nucleotide' }
            ],
            correctOptionId: 'c',
            explanation: 'The genetic code is a triplet code; exactly 3 consecutive ribonucleotides on mRNA constitute one codon.',
            explanationVi: 'Mã di truyền là mã bộ ba; đúng 3 ribonucleotide liên tiếp trên mRNA tạo thành một codon.'
          },
          {
            id: 'fc2',
            question: 'Which statement best describes the specificity of the genetic code?',
            questionVi: 'Phát biểu nào mô tả đúng nhất tính đặc hiệu của mã di truyền?',
            options: [
              { id: 'a', text: 'One codon can encode many different amino acids', textVi: 'Một codon có thể mã hóa cho nhiều amino acid khác nhau' },
              { id: 'b', text: 'Each codon specifies only one amino acid or stop signal', textVi: 'Mỗi codon chỉ mã hóa cho một loại amino acid hoặc tín hiệu dừng' },
              { id: 'c', text: 'Every amino acid is encoded by only one codon', textVi: 'Mỗi amino acid chỉ có một codon duy nhất mã hóa' },
              { id: 'd', text: 'Codons overlap each other during translation', textVi: 'Các codon gối chồng lên nhau trong quá trình dịch mã' }
            ],
            correctOptionId: 'b',
            explanation: 'Specificity means unambiguous coding: a given codon codes for exactly one amino acid, never several.',
            explanationVi: 'Tính đặc hiệu nghĩa là tính không mập mờ: một codon nhất định chỉ mã hóa cho đúng một loại amino acid.'
          },
          {
            id: 'fc3',
            question: 'Which statement demonstrates degeneracy of the genetic code?',
            questionVi: 'Phát biểu nào thể hiện tính thoái hóa của mã di truyền?',
            options: [
              { id: 'a', text: 'Several different codons can encode the same amino acid', textVi: 'Nhiều codon khác nhau có thể cùng mã hóa cho một amino acid' },
              { id: 'b', text: 'Each codon contains three nucleotides', textVi: 'Mỗi codon chứa ba nucleotide' },
              { id: 'c', text: 'UAA is a stop codon that halts protein synthesis', textVi: 'UAA là một codon kết thúc dừng tổng hợp protein' },
              { id: 'd', text: 'Codons are always read in the 5′ to 3′ direction', textVi: 'Codon luôn được đọc theo chiều 5′ đến 3′' }
            ],
            correctOptionId: 'a',
            explanation: 'Degeneracy (redundancy) means that multiple distinct codons (e.g. GCU, GCC, GCA, GCG) encode the same amino acid (Alanine).',
            explanationVi: 'Tính thoái hóa nghĩa là nhiều bộ ba khác nhau (ví dụ: GCU, GCC, GCA, GCG) cùng mã hóa cho một amino acid (Alanine).'
          },
          {
            id: 'fc4',
            question: 'Which set contains the three standard stop codons?',
            questionVi: 'Nhóm nào gồm ba codon kết thúc chuẩn?',
            options: [
              { id: 'a', text: 'AUG, UAA, UAG', textVi: 'AUG, UAA, UAG' },
              { id: 'b', text: 'UAA, UAG, UGA', textVi: 'UAA, UAG, UGA' },
              { id: 'c', text: 'AUG, UGA, GUG', textVi: 'AUG, UGA, GUG' },
              { id: 'd', text: 'UUU, UUC, UUA', textVi: 'UUU, UUC, UUA' }
            ],
            correctOptionId: 'b',
            explanation: '5′–UAA–3′, 5′–UAG–3′, and 5′–UGA–3′ are the three universal termination codons that signal the end of translation.',
            explanationVi: '5′–UAA–3′, 5′–UAG–3′ và 5′–UGA–3′ là ba bộ ba kết thúc chuẩn báo hiệu chấm dứt dịch mã.'
          },
          {
            id: 'fc5',
            question: 'Why is the genetic code described as nearly universal rather than absolutely universal?',
            questionVi: 'Vì sao mã di truyền được mô tả là gần như phổ biến thay vì hoàn toàn phổ biến?',
            options: [
              { id: 'a', text: 'Codons have different lengths in different organisms', textVi: 'Codon có độ dài khác nhau ở các sinh vật khác nhau' },
              { id: 'b', text: 'Some biological systems (like mitochondria) use a few codons differently', textVi: 'Một số hệ thống sinh học (như ti thể) sử dụng một vài codon khác biệt' },
              { id: 'c', text: 'Only animals use codons, while bacteria use individual bases', textVi: 'Chỉ động vật dùng codon, còn vi khuẩn dùng các base riêng lẻ' },
              { id: 'd', text: 'Plants do not use stop codons to terminate translation', textVi: 'Thực vật không sử dụng codon kết thúc để dừng dịch mã' }
            ],
            correctOptionId: 'b',
            explanation: 'While nearly all life shares the exact same codon table, rare exceptions exist (such as mitochondrial genomes and some ciliates), making it nearly universal.',
            explanationVi: 'Mặc dù gần như toàn bộ sinh giới dùng chung bảng mã di truyền, một số ngoại lệ nhỏ (như hệ gene ti thể hay trùng cỏ) khiến mã di truyền mang tính gần như phổ biến.'
          }
        ]
      },

      reflection: {
        clearestIdeaQuestion: 'What idea about the genetic code is now clearest to you?',
        clearestIdeaQuestionVi: 'Khái niệm nào về mã di truyền hiện rõ ràng nhất với bạn?',
        clearestIdeaOptions: [
          'Codons and triplet structure (4³ = 64)',
          'Reading frame established at start codon (AUG)',
          'Start codon (AUG) vs Stop codons (UAA, UAG, UGA)',
          'Core properties: Specificity, degeneracy, universality'
        ],
        clearestIdeaOptionsVi: [
          'Cấu trúc bộ ba và 64 codon (4³ = 64)',
          'Khung đọc xác định bắt đầu từ codon mở đầu (AUG)',
          'Codon mở đầu (AUG) và 3 codon kết thúc (UAA, UAG, UGA)',
          'Các đặc điểm: Tính đặc hiệu, thoái hóa, phổ biến'
        ],
        reviewQuestion: 'What do you still want to review about the genetic code?',
        reviewQuestionVi: 'Bạn vẫn muốn ôn tập lại phần nào về mã di truyền?',
        reviewTargetOptions: [
          'Reading direction and reading frame',
          'Difference between specificity and degeneracy',
          'The three stop codons (UAA, UAG, UGA)',
          'Near universality and exceptions in mitochondria',
          'None — I feel confident with all genetic code concepts'
        ],
        reviewTargetOptionsVi: [
          'Chiều đọc mã và khung đọc',
          'Phân biệt tính đặc hiệu và tính thoái hóa',
          'Ba codon kết thúc (UAA, UAG, UGA)',
          'Tính phổ biến gần như toàn bộ và ngoại lệ ở ti thể',
          'Không cần ôn thêm — Tôi hoàn toàn tự tin'
        ],
        confidenceQuestion: 'How confident do you feel explaining the genetic code?',
        confidenceQuestionVi: 'Mức độ tự tin của bạn khi giải thích về mã di truyền?',
        confidenceOptions: ['Not confident', 'A bit unsure', 'Ready to explain'],
        confidenceOptionsVi: ['Chưa tự tin', 'Còn phân vân', 'Sẵn sàng giải thích']
      }
    },

    routes: {
      landing: '#/genetic-code',
      dashboard: '#/genetic-code/dashboard',
      journey: '#/genetic-code/journey',
      discover: '#/genetic-code/discover',
      biolexicon: '#/genetic-code/biolexicon',
      codonsReadingFrame: '#/genetic-code/codons-reading-frame',
      codeProperties: '#/genetic-code/code-properties',
      visualLab: '#/genetic-code/visual-lab',
      practice: '#/genetic-code/practice',
      practiceResult: '#/genetic-code/practice-result',
      explain: '#/genetic-code/explain',
      checkReflect: '#/genetic-code/check-reflect',
      progress: '#/my-progress/genetic-code'
    },

    compatibility: {
      storageKey: 'biobridge-genetic-code-state',
      legacyStorageKey: 'biobridge-genetic-code-state',
      routePrefix: '#/genetic-code'
    }
  };

  // Export globally
  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_GENETIC_CODE = TOPIC_PACKAGE;

    try {
      if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
        window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
      }
    } catch (err) {
      console.error('[GeneticCode] Failed to register topic package:', err);
    }
  }
})();
