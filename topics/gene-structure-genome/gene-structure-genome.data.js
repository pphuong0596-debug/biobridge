// ==========================================================================
// BIOBRIDGE — STEP 27E27
// TOPIC 1: GENE STRUCTURE & GENOME (Gene, cấu trúc gene và hệ gene)
// Topic ID: gene-structure-genome | Grade 12 | Molecular Genetics
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'gene',
      term: 'Gene',
      termVi: 'Gene (Gen)',
      phonetics: '/dʒiːn/',
      slowParts: ['gene'],
      definition: 'A functional segment of DNA carrying information to produce a functional product — either an RNA molecule or, via RNA, a polypeptide/protein.',
      definitionVi: 'Một đoạn của phân tử DNA mang thông tin quy định một sản phẩm chức năng, có thể là phân tử RNA hoặc thông qua RNA tạo ra chuỗi polypeptide/protein tùy loại gene.',
      exampleEn: 'Some genes encode tRNA or rRNA directly, while protein-coding genes provide information for polypeptides via mRNA.',
      exampleVi: 'Một số gene mã hóa trực tiếp tRNA hoặc rRNA, trong khi các gene mã hóa protein cung cấp thông tin tạo polypeptide thông qua mRNA.',
      misconceptionNote: 'A gene does NOT always encode a protein; many essential genes produce functional non-coding RNAs (such as rRNA and tRNA).',
      misconceptionNoteVi: 'Không phải mọi gene đều mã hóa protein; nhiều gene tạo ra các phân tử RNA chức năng (như rRNA, tRNA).',
      relatedTerms: ['DNA', 'Genome', 'Transcribed Region'],
      visualKey: 'gene'
    },
    {
      id: 'genome',
      term: 'Genome',
      termVi: 'Hệ gene',
      phonetics: '/ˈdʒiː.noʊm/',
      slowParts: ['ge', 'nome'],
      definition: 'The complete set of genetic information (genetic material) of a cell or an organism, including all its chromosomes and organelle DNA.',
      definitionVi: 'Toàn bộ thông tin di truyền (toàn bộ vật chất di truyền) của một tế bào hoặc một cơ thể sinh vật.',
      exampleEn: 'The human nuclear genome spans 23 pairs of chromosomes in somatic cells and contains thousands of genes plus non-coding DNA.',
      exampleVi: 'Hệ gene nhân của người nằm trên bộ nhiễm sắc thể trong tế bào, bao gồm hàng chục nghìn gene cùng các trình tự DNA không mã hóa.',
      misconceptionNote: 'A genome is NOT a single chromosome; it encompasses the entire genetic complement of the cell or organism.',
      misconceptionNoteVi: 'Không nhầm hệ gene với một nhiễm sắc thể đơn lẻ; hệ gene là toàn bộ vật chất di truyền của tế bào hoặc cơ thể.',
      relatedTerms: ['Chromosome', 'Gene', 'DNA'],
      visualKey: 'genome'
    },
    {
      id: 'chromosome',
      term: 'Chromosome',
      termVi: 'Nhiễm sắc thể',
      phonetics: '/ˈkroʊ.mə.soʊm/',
      slowParts: ['chro', 'mo', 'some'],
      definition: 'An organized physical structure made of DNA (and associated proteins in eukaryotes) that packages and carries many genes.',
      definitionVi: 'Cấu trúc vật chất di truyền gồm phân tử DNA (liên kết với protein ở sinh vật nhân thực), đóng gói và mang nhiều gene.',
      exampleEn: 'A single eukaryotic chromosome can carry hundreds to thousands of individual genes arranged linearly along its DNA.',
      exampleVi: 'Một nhiễm sắc thể nhân thực có thể mang từ hàng trăm đến hàng nghìn gene sắp xếp dọc theo phân tử DNA.',
      misconceptionNote: 'One chromosome contains many genes, and an organism’s genome usually consists of multiple chromosomes (in eukaryotes).',
      misconceptionNoteVi: 'Một nhiễm sắc thể chứa rất nhiều gene, và ở sinh vật nhân thực hệ gene gồm nhiều nhiễm sắc thể hợp thành.',
      relatedTerms: ['DNA', 'Genome', 'Gene'],
      visualKey: 'chromosome'
    },
    {
      id: 'dna',
      term: 'DNA',
      termVi: 'DNA (Deoxyribonucleic acid)',
      phonetics: '/ˌdiː.enˈeɪ/',
      slowParts: ['D', 'N', 'A'],
      definition: 'The double-stranded nucleic acid macromolecule composed of nucleotide sequences that store hereditary information in cells.',
      definitionVi: 'Đại phân tử axit nucleic mạch kép cấu tạo từ các nucleotide, lưu giữ thông tin di truyền trong tế bào.',
      exampleEn: 'Genes are specific functional regions located along the much longer DNA molecule.',
      exampleVi: 'Các gene là những đoạn chức năng xác định nằm dọc trên phân tử DNA dài hơn nhiều.',
      misconceptionNote: 'Not every segment of a DNA molecule is a gene; genomes also include regulatory and intergenic DNA regions.',
      misconceptionNoteVi: 'Không phải toàn bộ phân tử DNA đều là gene; DNA còn chứa các vùng điều hòa và vùng gian gene.',
      relatedTerms: ['Gene', 'Chromosome', 'Genome'],
      visualKey: 'dna'
    },
    {
      id: 'regulatoryRegion',
      term: 'Regulatory Region',
      termVi: 'Vùng điều hòa',
      phonetics: '/ˈreɡ.jə.lə.tɔːr.i ˈriː.dʒən/',
      slowParts: ['reg', 'u', 'la', 'to', 'ry', 're', 'gion'],
      definition: 'The upstream DNA segment of a gene that contains control sequences (including the promoter) governing when and how strongly the gene is active.',
      definitionVi: 'Vùng nằm ở đầu gene chứa các trình tự kiểm soát (bao gồm vùng khởi động/promoter), giúp khởi động và điều hòa hoạt động của gene.',
      exampleEn: 'The regulatory region lies upstream of the transcribed region and controls gene activation.',
      exampleVi: 'Vùng điều hòa nằm phía trước vùng được phiên mã và kiểm soát thời điểm, mức độ hoạt động của gene.',
      misconceptionNote: 'The regulatory region is an essential functional part of a gene’s structure even though it does not encode amino acids.',
      misconceptionNoteVi: 'Vùng điều hòa là thành phần thiết yếu của cấu trúc gene dù không trực tiếp mã hóa amino acid.',
      relatedTerms: ['Promoter', 'Gene', 'Transcribed Region'],
      visualKey: 'regulatoryRegion'
    },
    {
      id: 'promoter',
      term: 'Promoter',
      termVi: 'Vùng khởi động (Promoter)',
      phonetics: '/prəˈmoʊ.t̬ɚ/',
      slowParts: ['pro', 'mo', 'ter'],
      definition: 'A key DNA sequence within the regulatory region that marks the starting site where cellular machinery recognizes and initiates reading the gene.',
      definitionVi: 'Trình tự DNA đặc hiệu nằm trong vùng điều hòa, là nơi nhận biết và khởi đầu quá trình đọc thông tin của gene.',
      exampleEn: 'Without a functional promoter in the regulatory region, the cell cannot properly initiate reading the gene.',
      exampleVi: 'Nếu thiếu promoter hoạt động trong vùng điều hòa, tế bào không thể khởi đầu đọc thông tin của gene đúng vị trí.',
      misconceptionNote: 'The promoter is a part inside the regulatory region, not the entire gene.',
      misconceptionNoteVi: 'Promoter nằm trong vùng điều hòa, đóng vai trò điểm khởi phát chứ không phải toàn bộ gene.',
      relatedTerms: ['Regulatory Region', 'Transcribed Region', 'Terminator'],
      visualKey: 'promoter'
    },
    {
      id: 'transcribedRegion',
      term: 'Transcribed Region',
      termVi: 'Vùng được phiên mã (Vùng mang thông tin)',
      phonetics: '/trænˈskraɪbd ˈriː.dʒən/',
      slowParts: ['tran', 'scribed', 're', 'gion'],
      definition: 'The central region of a gene that carries the genetic information copied into an RNA molecule; it may contain both coding and non-coding sequences.',
      definitionVi: 'Vùng trung tâm của gene mang thông tin di truyền được sao chép sang phân tử RNA; có thể bao gồm cả trình tự mã hóa và không mã hóa.',
      exampleEn: 'In many eukaryotic genes, the transcribed region contains alternating exons and introns, as well as untranslated ends.',
      exampleVi: 'Ở nhiều gene sinh vật nhân thực, vùng được phiên mã chứa xen kẽ các đoạn exon và intron cùng các vùng không dịch mã.',
      misconceptionNote: 'Do NOT equate the transcribed region with only the protein-coding sequence; it can also include non-coding segments or produce functional RNA.',
      misconceptionNoteVi: 'Không đồng nhất “vùng được phiên mã” với “vùng mã hóa protein” vì vùng này có thể chứa intron, vùng không dịch mã hoặc mã hóa RNA chức năng.',
      relatedTerms: ['Coding Sequence', 'Exon', 'Intron'],
      visualKey: 'transcribedRegion'
    },
    {
      id: 'terminator',
      term: 'Terminator',
      termVi: 'Vùng kết thúc (Terminator)',
      phonetics: '/ˈtɝː.mə.neɪ.t̬ɚ/',
      slowParts: ['ter', 'mi', 'na', 'tor'],
      definition: 'The downstream DNA region of a gene containing signals that mark the end boundary of the gene’s transcribed sequence.',
      definitionVi: 'Vùng nằm ở cuối gene mang tín hiệu báo hiệu điểm kết thúc quá trình đọc/sao chép thông tin của gene.',
      exampleEn: 'The termination region defines where the transcribed segment ends along the DNA strand.',
      exampleVi: 'Vùng kết thúc xác định ranh giới dừng lại của vùng mang thông tin dọc theo mạch DNA.',
      misconceptionNote: 'The termination region is a DNA structural boundary of the gene, distinct from downstream intergenic DNA.',
      misconceptionNoteVi: 'Vùng kết thúc là thành phần cấu trúc ở cuối gene, phân biệt với đoạn DNA gian gene nằm ngoài gene.',
      relatedTerms: ['Transcribed Region', 'Regulatory Region', 'Gene'],
      visualKey: 'terminator'
    },
    {
      id: 'exon',
      term: 'Exon',
      termVi: 'Đoạn Exon',
      phonetics: '/ˈek.sɑːn/',
      slowParts: ['ex', 'on'],
      definition: 'An expressed sequence segment within a split eukaryotic gene that is retained in the mature RNA product.',
      definitionVi: 'Đoạn trình tự trong cấu trúc gene phân mảnh ở sinh vật nhân thực được giữ lại trong phân tử RNA trưởng thành.',
      exampleEn: 'Many eukaryotic genes have multiple exons separated by introns within the transcribed region.',
      exampleVi: 'Nhiều gene ở sinh vật nhân thực có các đoạn exon xen kẽ với intron trong vùng mang thông tin.',
      misconceptionNote: 'Exons are retained segments in mature RNA; not every part of an exon necessarily codes for amino acids (ends can be untranslated).',
      misconceptionNoteVi: 'Exon là đoạn được giữ lại trong RNA trưởng thành (gồm cả phần mã hóa và có thể có phần không dịch mã ở hai đầu).',
      relatedTerms: ['Intron', 'Eukaryotic Gene', 'Transcribed Region'],
      visualKey: 'exon'
    },
    {
      id: 'intron',
      term: 'Intron',
      termVi: 'Đoạn Intron',
      phonetics: '/ˈɪn.trɑːn/',
      slowParts: ['in', 'tron'],
      definition: 'An intervening non-coding DNA segment found between exons in many eukaryotic genes that is removed from the RNA before final use.',
      definitionVi: 'Đoạn trình tự xen kẽ không mã hóa amino acid nằm giữa các exon ở nhiều gene sinh vật nhân thực, sẽ bị loại bỏ khi hoàn thiện RNA.',
      exampleEn: 'Introns interrupt the coding blocks of many eukaryotic genes, giving them a split (mosaic) architecture.',
      exampleVi: 'Các đoạn intron xen giữa các exon tạo nên cấu trúc phân mảnh đặc trưng ở nhiều gene nhân thực.',
      misconceptionNote: 'Introns are common in eukaryotic genes, though not 100% of eukaryotic genes contain introns.',
      misconceptionNoteVi: 'Intron rất phổ biến ở gene nhân thực, nhưng không nên nói tuyệt đối rằng mọi gene nhân thực đều có intron.',
      relatedTerms: ['Exon', 'Eukaryotic Gene', 'Transcribed Region'],
      visualKey: 'intron'
    },
    {
      id: 'codingSequence',
      term: 'Coding Sequence',
      termVi: 'Trình tự mã hóa',
      phonetics: '/ˈkoʊ.dɪŋ ˈsiː.kwəns/',
      slowParts: ['co', 'ding', 'se', 'quence'],
      definition: 'The specific portion of a gene’s information region that directly specifies the order of units in its functional product (such as amino acids in a polypeptide).',
      definitionVi: 'Phần trình tự cụ thể trong vùng mang thông tin trực tiếp quy định trật tự các đơn phân của sản phẩm (ví dụ: trật tự amino acid của polypeptide).',
      exampleEn: 'In many prokaryotic protein-coding genes, the coding sequence is continuous without interrupting introns.',
      exampleVi: 'Ở nhiều gene mã hóa protein của sinh vật nhân sơ, trình tự mã hóa liên tục và không bị gián đoạn bởi intron.',
      misconceptionNote: 'Coding sequence is only one part inside a protein-coding gene’s transcribed region — not the whole gene.',
      misconceptionNoteVi: 'Trình tự mã hóa chỉ là một phần bên trong vùng được phiên mã của gene mã hóa protein, không đồng nhất với toàn bộ gene.',
      relatedTerms: ['Transcribed Region', 'Exon', 'Prokaryotic Gene'],
      visualKey: 'codingSequence'
    },
    {
      id: 'prokaryoticGene',
      term: 'Prokaryotic Gene',
      termVi: 'Gene ở sinh vật nhân sơ',
      phonetics: '/ˌproʊˌkær.iˈɑː.t̬ɪk dʒiːn/',
      slowParts: ['pro', 'kar', 'y', 'ot', 'ic', 'gene'],
      definition: 'A gene found in prokaryotes (such as bacteria); typically compact, and many protein-coding prokaryotic genes have a continuous coding region.',
      definitionVi: 'Gene ở sinh vật nhân sơ (như vi khuẩn); thường có cấu trúc gọn, nhiều gene mã hóa protein có vùng mã hóa liên tục.',
      exampleEn: 'Many bacterial genes lack introns in their coding region, making their architecture compact and streamlined.',
      exampleVi: 'Nhiều gene mã hóa protein ở vi khuẩn có vùng mã hóa liên tục không có intron, giúp cấu trúc gọn nhẹ.',
      misconceptionNote: 'Avoid saying "every prokaryotic gene is continuous without exception"; say "many protein-coding prokaryotic genes have a continuous coding region."',
      misconceptionNoteVi: 'Tránh nói tuyệt đối “mọi gene nhân sơ đều liên tục”; chính xác là “nhiều gene mã hóa protein ở sinh vật nhân sơ có vùng mã hóa liên tục”.',
      relatedTerms: ['Eukaryotic Gene', 'Coding Sequence', 'Genome'],
      visualKey: 'prokaryoticGene'
    },
    {
      id: 'eukaryoticGene',
      term: 'Eukaryotic Gene',
      termVi: 'Gene ở sinh vật nhân thực',
      phonetics: '/ˌjuːˌkær.iˈɑː.t̬ɪk dʒiːn/',
      slowParts: ['eu', 'kar', 'y', 'ot', 'ic', 'gene'],
      definition: 'A gene found in eukaryotes (animals, plants, fungi, protists); many eukaryotic genes have a split architecture containing exons separated by introns.',
      definitionVi: 'Gene ở sinh vật nhân thực; nhiều gene có cấu trúc phân mảnh gồm các đoạn exon xen kẽ với các đoạn intron.',
      exampleEn: 'In eukaryotic cells, genes reside on linear chromosomes inside the nucleus and often contain alternating exons and introns.',
      exampleVi: 'Ở tế bào nhân thực, các gene nằm trên nhiễm sắc thể dạng thẳng trong nhân và nhiều gene có cấu trúc exon – intron phân mảnh.',
      misconceptionNote: 'Avoid saying "every eukaryotic gene is split"; say "many eukaryotic genes contain exons and introns."',
      misconceptionNoteVi: 'Tránh nói tuyệt đối “mọi gene nhân thực đều phân mảnh”; chính xác là “nhiều gene ở sinh vật nhân thực có exon và intron”.',
      relatedTerms: ['Exon', 'Intron', 'Prokaryotic Gene'],
      visualKey: 'eukaryoticGene'
    }
  ];

  // Enrich BioLexicon terms with shared DNA-reference fields (vi, ipa, simpleExplanation, languageFrames)
  var LANGUAGE_FRAMES = {
    gene: { frame: 'A ______ is a DNA segment that carries information for a ______.', example: 'A gene is a DNA segment that carries information for a functional RNA or polypeptide product.', morphology: 'From Greek genos (origin/birth) — basic functional unit of heredity.', related: ['dna', 'genome', 'transcribedRegion'] },
    genome: { frame: 'The ______ encompasses the complete ______ of a cell or organism.', example: 'The genome encompasses the complete genetic material of a cell or organism.', morphology: 'gene + -ome (complete set/whole) — never a single chromosome.', related: ['chromosome', 'gene', 'dna'] },
    chromosome: { frame: 'Each ______ packages long ______ carrying hundreds to thousands of genes.', example: 'Each chromosome packages long DNA carrying hundreds to thousands of genes.', morphology: 'chroma (color) + soma (body) — organized DNA-protein unit.', related: ['dna', 'genome', 'gene'] },
    dna: { frame: '______ stores hereditary instructions along its ______ sequence.', example: 'DNA stores hereditary instructions along its nucleotide sequence.', morphology: 'Deoxyribonucleic acid — double-stranded macromolecule.', related: ['gene', 'chromosome', 'genome'] },
    regulatoryRegion: { frame: 'The ______ sits upstream and controls ______.', example: 'The regulatory region sits upstream and controls when and how strongly a gene is active.', morphology: 'regulate (control) + region (zone) — includes the promoter.', related: ['promoter', 'gene', 'transcribedRegion'] },
    promoter: { frame: 'The ______ lies within the regulatory region and marks ______.', example: 'The promoter lies within the regulatory region and marks the starting site for reading a gene.', morphology: 'pro- (forward) + mover — initiates gene activity.', related: ['regulatoryRegion', 'transcribedRegion', 'terminator'] },
    transcribedRegion: { frame: 'The ______ carries genetic information copied into ______.', example: 'The transcribed region carries genetic information copied into RNA, including coding and/or non-coding parts.', morphology: 'trans- (across) + scribe (write) — NOT identical to protein-coding only.', related: ['codingSequence', 'exon', 'intron'] },
    terminator: { frame: 'The ______ provides a downstream signal that marks ______.', example: 'The terminator provides a downstream signal that marks the end boundary of the gene.', morphology: 'terminus (boundary/end) — defines where reading stops.', related: ['transcribedRegion', 'regulatoryRegion', 'gene'] },
    exon: { frame: 'In split eukaryotic genes, ______ are segments that are ______.', example: 'In split eukaryotic genes, exons are segments that are retained in mature RNA.', morphology: 'EXpressed regiON — kept in the mature transcript.', related: ['intron', 'eukaryoticGene', 'transcribedRegion'] },
    intron: { frame: '______ are intervening non-coding segments located between ______.', example: 'Introns are intervening non-coding segments located between exons and removed during maturation.', morphology: 'INTervening regiON — spliced out before final RNA use.', related: ['exon', 'eukaryoticGene', 'transcribedRegion'] },
    codingSequence: { frame: 'The ______ is the specific portion inside a gene that directly specifies ______.', example: 'The coding sequence is the specific portion inside a gene that directly specifies the amino-acid order.', morphology: 'Subset within the transcribed region of protein-coding genes.', related: ['transcribedRegion', 'exon', 'prokaryoticGene'] },
    prokaryoticGene: { frame: 'Many protein-coding ______ have a ______ coding region.', example: 'Many protein-coding prokaryotic genes have a continuous coding region without introns.', morphology: 'pro- (before) + karyon (nucleus) — compact bacterial gene organization.', related: ['eukaryoticGene', 'codingSequence', 'genome'] },
    eukaryoticGene: { frame: 'Many ______ have a split architecture composed of ______ and ______.', example: 'Many eukaryotic genes have a split architecture composed of exons and introns.', morphology: 'eu- (true) + karyon (nucleus) — nuclear genes on linear chromosomes.', related: ['exon', 'intron', 'prokaryoticGene'] }
  };

  BIOLEXICON_TERMS.forEach(function(t) {
    t.vi = t.termVi;
    t.ipa = t.phonetics;
    t.simpleExplanation = t.exampleEn;
  });

  // Build scaffold dictionary automatically from BioLexicon + key phrases
  var SCAFFOLD_DICT = {};
  BIOLEXICON_TERMS.forEach(function(t) {
    SCAFFOLD_DICT[t.term.toLowerCase()] = {
      term: t.term,
      vi: t.termVi,
      shortEn: t.definition,
      shortVi: t.definitionVi,
      phonetics: t.phonetics
    };
  });
  SCAFFOLD_DICT['termination region'] = {
    term: 'Termination Region',
    vi: 'Vùng kết thúc',
    shortEn: 'Downstream end region of a gene carrying signals to end transcription.',
    shortVi: 'Vùng ở cuối gene mang tín hiệu kết thúc quá trình phiên mã.'
  };
  SCAFFOLD_DICT['continuous coding region'] = {
    term: 'Continuous Coding Region',
    vi: 'Vùng mã hóa liên tục',
    shortEn: 'A coding region without interrupting introns, typical of many prokaryotic protein-coding genes.',
    shortVi: 'Vùng mã hóa không bị gián đoạn bởi intron, đặc trưng ở nhiều gene mã hóa protein nhân sơ.'
  };
  SCAFFOLD_DICT['split gene'] = {
    term: 'Split Gene',
    vi: 'Gene phân mảnh',
    shortEn: 'A gene whose transcribed region contains alternating exons and introns, common in eukaryotes.',
    shortVi: 'Gene có vùng mang thông tin gồm các đoạn exon xen kẽ intron, phổ biến ở sinh vật nhân thực.'
  };
  SCAFFOLD_DICT['polypeptide'] = {
    term: 'Polypeptide',
    vi: 'Chuỗi polypeptide',
    shortEn: 'A chain of amino acids specified by a protein-coding gene via mRNA.',
    shortVi: 'Chuỗi amino acid được quy định bởi gene mã hóa protein thông qua mRNA.'
  };
  SCAFFOLD_DICT['nucleus'] = {
    term: 'Nucleus',
    vi: 'Nhân tế bào',
    shortEn: 'Membrane-bound organelle in eukaryotic cells that houses nuclear chromosomes.',
    shortVi: 'Bào quan có màng bao bọc ở tế bào nhân thực, chứa các nhiễm sắc thể nhân.'
  };
  SCAFFOLD_DICT['intergenic dna'] = {
    term: 'Intergenic DNA',
    vi: 'DNA gian gene',
    shortEn: 'DNA stretches located between individual genes along a chromosome.',
    shortVi: 'Các đoạn DNA nằm giữa các gene khác nhau trên nhiễm sắc thể.'
  };

  var STAGES = [
    {
      id: 'discover',
      order: 1,
      title: 'Discover',
      titleVi: 'Khởi động & Khám phá',
      shortTitle: 'Discover',
      duration: 3,
      minutes: 3,
      cumulativeTime: 3,
      cumulativeMinutes: 3,
      progressOnComplete: 9,
      route: '#/gene-structure-genome/discover',
      descEn: 'Diagnostic pre-check on gene concept and biological scale from cell to gene.',
      descVi: 'Kiểm tra khởi động về khái niệm gene và thang tổ chức từ tế bào đến gene.'
    },
    {
      id: 'biolexicon',
      order: 2,
      title: 'BioLexicon',
      titleVi: 'Từ vựng Sinh học',
      shortTitle: 'BioLexicon',
      duration: 5,
      minutes: 5,
      cumulativeTime: 8,
      cumulativeMinutes: 8,
      progressOnComplete: 24,
      route: '#/gene-structure-genome/biolexicon',
      descEn: 'Master ' + BIOLEXICON_TERMS.length + ' essential scientific terms with audio, pronunciation, and 2.5D visuals.',
      descVi: 'Làm chủ ' + BIOLEXICON_TERMS.length + ' thuật ngữ khoa học cốt lõi kèm phát âm, giọng đọc chậm và hình ảnh trực quan.'
    },
    {
      id: 'geneStructure',
      order: 3,
      title: 'Gene Structure',
      titleVi: 'Cấu trúc chung của gene',
      shortTitle: 'Gene Structure',
      duration: 5,
      minutes: 5,
      cumulativeTime: 13,
      cumulativeMinutes: 13,
      progressOnComplete: 38,
      route: '#/gene-structure-genome/gene-structure',
      descEn: 'Inspect a gene on DNA and explore its regulatory, transcribed, and termination regions.',
      descVi: 'Khám phá vị trí gene trên DNA và 3 vùng chức năng: vùng điều hòa, vùng được phiên mã và vùng kết thúc.'
    },
    {
      id: 'prokaryoticEukaryotic',
      order: 4,
      title: 'Prokaryotic vs Eukaryotic Genes',
      titleVi: 'Gene ở sinh vật nhân sơ và nhân thực',
      shortTitle: 'Prok vs Euk',
      duration: 5,
      minutes: 5,
      cumulativeTime: 18,
      cumulativeMinutes: 18,
      progressOnComplete: 53,
      route: '#/gene-structure-genome/prokaryotic-eukaryotic',
      descEn: 'Contrast prokaryotic and eukaryotic gene architectures (exons/introns) and connect genes to the genome.',
      descVi: 'Phân biệt cấu trúc gene nhân sơ và nhân thực (exon/intron) và mở rộng sang khái niệm hệ gene.'
    },
    {
      id: 'visualLab',
      order: 5,
      title: 'Visual Lab',
      titleVi: 'Phòng thí nghiệm mô phỏng',
      shortTitle: 'Visual Lab',
      duration: 6,
      minutes: 6,
      cumulativeTime: 24,
      cumulativeMinutes: 24,
      progressOnComplete: 71,
      route: '#/gene-structure-genome/visual-lab',
      descEn: 'Build a Gene Model through 6 progressive missions from DNA locus to whole genome context.',
      descVi: 'Lắp ráp mô hình gene qua 6 nhiệm vụ tương tác từ định vị gene trên DNA đến toàn cảnh hệ gene.'
    },
    {
      id: 'practiceGames',
      order: 6,
      title: 'Practice & Games',
      titleVi: 'Luyện tập & Trò chơi',
      shortTitle: 'Practice',
      duration: 4,
      minutes: 4,
      cumulativeTime: 28,
      cumulativeMinutes: 28,
      progressOnComplete: 82,
      route: '#/gene-structure-genome/practice',
      descEn: 'Complete 3 core activities plus optional challenges and adaptive Mistake Review.',
      descVi: 'Hoàn thành 3 hoạt động cốt lõi cùng thử thách mở rộng và ôn tập lỗi sai thích ứng.'
    },
    {
      id: 'explain',
      order: 7,
      title: 'Explain',
      titleVi: 'Giải thích Khoa học',
      shortTitle: 'Explain',
      duration: 4,
      minutes: 4,
      cumulativeTime: 32,
      cumulativeMinutes: 32,
      progressOnComplete: 94,
      route: '#/gene-structure-genome/explain',
      descEn: 'Articulate general gene structure, prokaryotic vs eukaryotic genes, and genome in scientific English.',
      descVi: 'Trình bày bằng tiếng Anh khoa học về cấu trúc chung của gene, phân biệt nhân sơ/nhân thực và hệ gene.'
    },
    {
      id: 'checkReflect',
      order: 8,
      title: 'Check & Reflect',
      titleVi: 'Kiểm tra & Phản tư',
      shortTitle: 'Check & Reflect',
      duration: 2,
      minutes: 2,
      cumulativeTime: 34,
      cumulativeMinutes: 34,
      progressOnComplete: 100,
      route: '#/gene-structure-genome/check-reflect',
      descEn: '5-question final concept check and self-reflection to guide personalized review.',
      descVi: 'Bài kiểm tra cuối 5 câu và phản tư để xác định trọng tâm ôn tập cá nhân hóa.'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'gene-structure-genome',
    metadata: {
      id: 'gene-structure-genome',
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      domainVi: 'Di truyền phân tử',
      title: 'Gene Structure & Genome',
      titleVi: 'Gene, cấu trúc gene và hệ gene',
      estimatedMinutes: 34,
      coreTermCount: BIOLEXICON_TERMS.length,
      visualLabMissions: 6,
      practiceActivitiesCount: 6,
      status: 'active',
      accentKey: 'emerald-teal',
      version: 1.0
    },

    overview: {
      badge: 'BIOLOGY 12 · MOLECULAR GENETICS',
      heroTitle: 'GENE STRUCTURE & GENOME',
      tagline: 'Explore what a gene is, how its functional regions are organized on DNA, how prokaryotic and eukaryotic genes differ, and how all genetic information forms a genome.',
      taglineVi: 'Khám phá khái niệm gene, cấu trúc 3 vùng chức năng của gene trên DNA, sự khác biệt giữa gene nhân sơ và nhân thực, và khái niệm hệ gene.'
    },

    goals: {
      biologyGoal: 'Explain the concept of a gene, describe its general three-region structure, distinguish typical prokaryotic and eukaryotic gene architectures, and define a genome.',
      biologyGoalEn: 'Explain the concept of a gene, describe its general three-region structure, distinguish typical prokaryotic and eukaryotic gene architectures, and define a genome.',
      biologyGoalVi: 'Nêu khái niệm gene, mô tả cấu trúc chung 3 vùng của gene, phân biệt đặc điểm gene ở sinh vật nhân sơ và nhân thực, và giải thích khái niệm hệ gene.',
      languageGoal: 'Use precise scientific English terms (regulatory region, promoter, transcribed region, terminator, exon, intron, genome) to describe structure and compare gene organization.',
      languageGoalEn: 'Use precise scientific English terms (regulatory region, promoter, transcribed region, terminator, exon, intron, genome) to describe structure and compare gene organization.',
      languageGoalVi: 'Sử dụng chính xác các thuật ngữ tiếng Anh khoa học (regulatory region, promoter, transcribed region, terminator, exon, intron, genome) để mô tả cấu trúc và so sánh tổ chức gene.'
    },

    stages: STAGES,

    biolexicon: {
      title: 'Key Biology Terms',
      titleVi: 'Thuật ngữ Sinh học cốt lõi',
      totalCount: BIOLEXICON_TERMS.length,
      terms: BIOLEXICON_TERMS,
      languageFrames: LANGUAGE_FRAMES
    },

    scaffoldDictionary: SCAFFOLD_DICT,

    discover: {
      title: 'Gene, Gene Structure & Genome Organization',
      titleVi: 'Gene, cấu trúc gene và tổ chức hệ gene',
      drivingQuestion: 'What is a gene, and how is it organized within a genome?',
      drivingQuestionVi: 'Gene là gì và được tổ chức như thế nào trong hệ gene?',
      drivingQuestionEn: 'What is a gene, and how is it organized within a genome?',
      keyIdea: 'A gene is a functional segment of DNA organized within chromosomes, and all genetic material together forms a genome.',
      keyIdeaVi: 'Gene là một đoạn chức năng trên DNA nằm trên nhiễm sắc thể, và toàn bộ vật chất di truyền của tế bào/cơ thể hợp thành hệ gene.',
      scienceSentence: {
        prompt: 'A gene is organized within a chromosome, whereas a genome encompasses [blank].',
        promptVi: 'Gene được tổ chức bên trong nhiễm sắc thể, trong khi hệ gene bao gồm [khoảng trống].',
        example: 'the complete set of genetic material of a cell or organism.',
        exampleVi: 'toàn bộ vật chất di truyền của tế bào hoặc cơ thể'
      },
      learningProfile: [
        { labelEn: '3 Gene Regions', labelVi: '3 vùng của gene', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'Exons & Introns', labelVi: 'Exon & Intron', type: 'ready', status: 'Ready' },
        { labelEn: 'Genome Architecture', labelVi: 'Cấu trúc hệ gene', type: 'explore', status: 'Needs exploration' }
      ],
      startingPoint: {
        en: 'You already know genes are segments of DNA. Next, build the vocabulary to understand regulatory regions, exons, introns, and whole genomes.',
        vi: 'Bạn đã biết gene là một đoạn của phân tử DNA. Tiếp theo, hãy xây dựng vốn từ vựng để tìm hiểu các vùng điều hòa, exon, intron và toàn bộ hệ gene.'
      },
      profileDimensions: [
        { id: 'geneConcept', labelEn: 'Gene concept', labelVi: 'Khái niệm gene' },
        { id: 'geneStructure', labelEn: 'Gene structure', labelVi: 'Cấu trúc chung của gene' },
        { id: 'genomeOrg', labelEn: 'Genome organization', labelVi: 'Tổ chức hệ gene' }
      ],
      zoomScales: [
        { id: 'cell', order: 1, labelEn: 'Cell', labelVi: 'Tế bào', descEn: 'The fundamental living unit containing the organism’s genetic material.', descVi: 'Đơn vị sống cơ bản chứa vật chất di truyền của cơ thể.' },
        { id: 'nucleus', order: 2, labelEn: 'Nucleus', labelVi: 'Nhân tế bào', descEn: 'In eukaryotic cells, the nucleus houses the linear nuclear chromosomes.', descVi: 'Ở tế bào nhân thực, nhân tế bào chứa bộ nhiễm sắc thể dạng thẳng.' },
        { id: 'chromosome', order: 3, labelEn: 'Chromosome', labelVi: 'Nhiễm sắc thể', descEn: 'A tightly packaged DNA-protein structure carrying hundreds to thousands of genes.', descVi: 'Cấu trúc đóng gói DNA cùng protein, mang hàng trăm đến hàng nghìn gene.' },
        { id: 'dna', order: 4, labelEn: 'DNA Helix', labelVi: 'Phân tử DNA', descEn: 'The long double-stranded nucleotide polymer storing hereditary information.', descVi: 'Phân tử mạch kép dài cấu tạo từ nucleotide lưu giữ thông tin di truyền.' },
        { id: 'gene', order: 5, labelEn: 'Gene Region', labelVi: 'Vùng Gene', descEn: 'A specific organized segment of DNA carrying information for a functional RNA or polypeptide/protein product.', descVi: 'Một đoạn xác định có tổ chức trên DNA mang thông tin tạo sản phẩm chức năng (RNA hoặc polypeptide/protein).' }
      ],
      questions: [
        {
          id: 'd1',
          dimension: 'geneConcept',
          promptEn: 'Which statement best describes a gene?',
          promptVi: 'Phát biểu nào mô tả chính xác nhất về một gene?',
          options: [
            {
              textEn: 'A segment of DNA that carries information to produce a functional product — either RNA directly or a polypeptide/protein via RNA.',
              textVi: 'Một đoạn phân tử DNA mang thông tin tạo ra sản phẩm chức năng — có thể là phân tử RNA hoặc thông qua RNA tạo ra polypeptide/protein.'
            },
            {
              textEn: 'A segment of DNA that only and exclusively encodes structural proteins.',
              textVi: 'Một đoạn phân tử DNA chỉ duy nhất mã hóa các protein cấu trúc.'
            },
            {
              textEn: 'An entire chromosome found inside the cell nucleus.',
              textVi: 'Toàn bộ một chiếc nhiễm sắc thể nằm trong nhân tế bào.'
            },
            {
              textEn: 'A carbohydrate molecule that provides energy for cell division.',
              textVi: 'Một phân tử carbohydrate cung cấp năng lượng cho phân bào.'
            }
          ],
          correctIndex: 0,
          feedbackCorrectEn: 'Spot on! A gene is a functional DNA segment whose product can be a functional RNA (like tRNA or rRNA) or, through RNA, a polypeptide/protein.',
          feedbackCorrectVi: 'Chính xác! Gene là đoạn DNA mang thông tin tạo sản phẩm chức năng (RNA hoặc thông qua RNA tạo polypeptide/protein), không chỉ giới hạn ở protein.',
          feedbackWrongEn: 'Careful: a gene is smaller than a whole chromosome, and it does NOT only encode proteins — many genes produce functional RNA molecules!',
          feedbackWrongVi: 'Lưu ý: gene chỉ là một đoạn trên DNA (nhỏ hơn nhiễm sắc thể) và không chỉ mã hóa protein — nhiều gene tạo ra phân tử RNA chức năng!'
        },
        {
          id: 'd2',
          dimension: 'genomeOrg',
          promptEn: 'Which level is largest in organizational scale?',
          promptVi: 'Cấp độ nào có quy mô tổ chức lớn nhất?',
          options: [
            { textEn: 'A single exon inside a gene', textVi: 'Một đoạn exon trong gene' },
            { textEn: 'One gene along a DNA molecule', textVi: 'Một gene trên phân tử DNA' },
            { textEn: 'One individual chromosome', textVi: 'Một nhiễm sắc thể đơn lẻ' },
            { textEn: 'The genome of a cell or organism', textVi: 'Hệ gene (genome) của tế bào hoặc cơ thể' }
          ],
          correctIndex: 3,
          feedbackCorrectEn: 'Correct! Organizational scale increases from exon → gene → chromosome → genome (the complete genetic material of the cell or organism).',
          feedbackCorrectVi: 'Đúng rồi! Thang tổ chức tăng dần: exon → gene → nhiễm sắc thể → hệ gene (toàn bộ vật chất di truyền của tế bào hoặc cơ thể).',
          feedbackWrongEn: 'Think about nested scale: many exons form part of a gene, many genes sit on a chromosome, and ALL genetic material together forms the genome.',
          feedbackWrongVi: 'Hãy nghĩ theo bậc bao hàm: nhiều gene nằm trên một nhiễm sắc thể, và TOÀN BỘ vật chất di truyền của tế bào/cơ thể tạo nên hệ gene (genome).'
        }
      ]
    },

    stage3GeneStructure: {
      titleEn: 'Gene Structure',
      titleVi: 'Cấu trúc chung của gene',
      subtitleEn: 'Understand the concept of a gene, locate it on DNA, and inspect its three functional regions.',
      subtitleVi: 'Hiểu bản chất khái niệm gene, xác định vị trí gene trên DNA và phân tích 3 vùng chức năng chính.',
      geneConceptCard: {
        en: 'A gene is an organized segment of DNA carrying information to produce a functional product — either an RNA molecule (such as rRNA or tRNA) or, via RNA, a polypeptide/protein depending on the gene type.',
        vi: 'Gene là một đoạn của phân tử DNA mang thông tin tạo ra một sản phẩm chức năng, có thể là phân tử RNA (như rRNA, tRNA) hoặc thông qua RNA tạo ra chuỗi polypeptide/protein tùy loại gene.'
      },
      regions: [
        {
          id: 'regulatory',
          nameEn: 'Regulatory Region',
          nameVi: 'Vùng điều hòa',
          badge: 'REGION 1 · UPSTREAM',
          color: '#D97706',
          bgSoft: '#FEF3C7',
          shortEn: 'Located at the start of the gene; contains the promoter and regulatory elements that initiate and control gene activity.',
          shortVi: 'Nằm ở đầu gene; chứa vùng khởi động (promoter) và các trình tự điều hòa giúp khởi động và kiểm soát hoạt động của gene.',
          detailEn: 'The regulatory region acts like the control panel of the gene. Its promoter signals where reading should begin, while other regulatory elements determine when and how strongly the gene is active in different cells.',
          detailVi: 'Vùng điều hòa hoạt động như “bảng điều khiển” của gene. Vùng khởi động (promoter) đánh dấu nơi bắt đầu đọc thông tin, còn các trình tự điều hòa khác kiểm soát thời điểm và mức độ hoạt động của gene.'
        },
        {
          id: 'transcribed',
          nameEn: 'Transcribed Region',
          nameVi: 'Vùng được phiên mã (Vùng mang thông tin)',
          badge: 'REGION 2 · CENTRAL',
          color: '#0D7C7B',
          bgSoft: '#E6F7F6',
          shortEn: 'Carries the genetic information copied into RNA. Note: NOT identical to “protein-coding region only”!',
          shortVi: 'Mang thông tin di truyền được sao chép sang RNA. Lưu ý: KHÔNG đồng nhất hoàn toàn với “vùng mã hóa protein”!',
          detailEn: 'The transcribed region holds the sequence copied into RNA. Depending on the gene, it may encode functional RNA directly, or contain coding sequences plus non-coding parts (such as introns and untranslated segments).',
          detailVi: 'Vùng được phiên mã chứa trình tự được sao chép sang RNA. Tùy loại gene, vùng này có thể mã hóa trực tiếp RNA chức năng, hoặc chứa trình tự mã hóa protein xen kẽ/kèm theo các phần không mã hóa (intron, vùng không dịch mã).'
        },
        {
          id: 'termination',
          nameEn: 'Termination Region',
          nameVi: 'Vùng kết thúc',
          badge: 'REGION 3 · DOWNSTREAM',
          color: '#DC2626',
          bgSoft: '#FEE2E2',
          shortEn: 'Located at the end of the gene; carries the terminator signal defining where copying of the gene stops.',
          shortVi: 'Nằm ở cuối gene; mang tín hiệu kết thúc (terminator) xác định ranh giới dừng quá trình đọc thông tin của gene.',
          detailEn: 'The termination region provides a clear downstream boundary for the gene, ensuring that only this gene’s information is copied without running into neighboring DNA regions.',
          detailVi: 'Vùng kết thúc tạo ranh giới rõ ràng ở cuối gene, đảm bảo quá trình sao chép dừng đúng vị trí mà không đọc tràn sang đoạn DNA lân cận.'
        }
      ],
      keyIdeaEn: 'A gene is an organized DNA region with distinct functional parts.',
      keyIdeaVi: 'Gene là một đoạn DNA có tổ chức chặt chẽ gồm các vùng chức năng riêng biệt.',
      misconceptionEn: 'Misconception: “A gene = only the protein-coding part.” In reality, a gene includes regulatory and termination regions too, and its transcribed region is not limited to protein-coding sequences.',
      misconceptionVi: 'Hiểu nhầm phổ biến: “Gene chỉ là đoạn mã hóa protein.” Thực tế, gene còn gồm vùng điều hòa, vùng kết thúc, và vùng được phiên mã không đồng nhất hoàn toàn với vùng mã hóa protein.',
      quickCheck: {
        promptEn: 'Which statement accurately describes the transcribed region of a gene?',
        promptVi: 'Phát biểu nào mô tả đúng về vùng được phiên mã của một gene?',
        options: [
          { en: 'It carries information copied into RNA and may include coding sequences as well as non-coding parts or functional RNA sequences.', vi: 'Nó mang thông tin được sao chép sang RNA và có thể bao gồm trình tự mã hóa cùng các phần không mã hóa hoặc mã hóa RNA chức năng.' },
          { en: 'It is always 100% identical to the amino-acid coding sequence of a protein.', vi: 'Nó luôn đồng nhất 100% với đoạn mã hóa amino acid của protein.' },
          { en: 'It is the upstream site where the promoter controls whether the gene is switched on.', vi: 'Nó là vị trí đầu gene nơi promoter kiểm soát bật/tắt gene.' }
        ],
        correctIndex: 0,
        feedbackCorrectEn: 'Correct! The transcribed region carries the information copied into RNA and must not be confused with “protein-coding region only”.',
        feedbackCorrectVi: 'Chính xác! Vùng được phiên mã mang thông tin sao chép sang RNA và không đồng nhất với chỉ riêng vùng mã hóa protein.',
        feedbackWrongEn: 'Remember the Science Lock rule: do not equate the transcribed region with only a protein-coding segment, and remember the promoter belongs to the regulatory region.',
        feedbackWrongVi: 'Nhớ quy tắc khoa học: không đồng nhất vùng được phiên mã với chỉ riêng vùng mã hóa protein, và promoter nằm ở vùng điều hòa.'
      }
    },

    stage4ProkVsEuk: {
      titleEn: 'Prokaryotic vs Eukaryotic Genes',
      titleVi: 'Gene ở sinh vật nhân sơ và nhân thực',
      subtitleEn: 'Compare typical prokaryotic and eukaryotic gene architectures, inspect exons & introns, and zoom out to the genome.',
      subtitleVi: 'So sánh đặc điểm cấu trúc gene nhân sơ và nhân thực, khám phá exon & intron, và hiểu khái niệm hệ gene.',
      prokaryoticSummary: {
        titleEn: 'Prokaryotic Genes (e.g., Bacteria)',
        titleVi: 'Gene ở sinh vật nhân sơ (VD: Vi khuẩn)',
        bulletsEn: [
          'Generally compact and streamlined on circular chromosomal DNA in the nucleoid.',
          'Many protein-coding prokaryotic genes have a continuous coding region (no interrupting introns).',
          'Closely spaced along the DNA with minimal non-coding space between genes.'
        ],
        bulletsVi: [
          'Thường gọn nhẹ, nằm trên phân tử DNA vòng ở vùng nhân.',
          'Nhiều gene mã hóa protein ở sinh vật nhân sơ có vùng mã hóa liên tục (không bị gián đoạn bởi intron).',
          'Các gene sắp xếp sát nhau, ít DNA không mã hóa xen kẽ.'
        ]
      },
      eukaryoticSummary: {
        titleEn: 'Eukaryotic Genes (Plants, Animals, Fungi)',
        titleVi: 'Gene ở sinh vật nhân thực (Động vật, Thực vật, Nấm)',
        bulletsEn: [
          'Located primarily on linear chromosomes inside the nucleus (plus small organelle DNA).',
          'Many eukaryotic genes have a split (mosaic) architecture with alternating exons and introns.',
          'Exons are retained in mature RNA; introns are intervening non-coding segments removed during RNA maturation.'
        ],
        bulletsVi: [
          'Chủ yếu nằm trên các nhiễm sắc thể dạng thẳng trong nhân tế bào (và một phần nhỏ ở bào quan).',
          'Nhiều gene ở sinh vật nhân thực có cấu trúc phân mảnh gồm các đoạn exon xen kẽ với intron.',
          'Exon được giữ lại trong RNA trưởng thành; intron là đoạn không mã hóa xen giữa bị loại bỏ.'
        ]
      },
      classifyItems: [
        { id: 'c1', textEn: 'Many protein-coding genes have a continuous coding region', textVi: 'Nhiều gene mã hóa protein có vùng mã hóa liên tục', group: 'prokaryotic' },
        { id: 'c2', textEn: 'Many genes contain alternating exons and introns (split structure)', textVi: 'Nhiều gene chứa các đoạn exon xen kẽ intron (cấu trúc phân mảnh)', group: 'eukaryotic' },
        { id: 'c3', textEn: 'Generally more compact organization on circular nucleoid DNA', textVi: 'Tổ chức thường gọn hơn trên phân tử DNA vòng ở vùng nhân', group: 'prokaryotic' },
        { id: 'c4', textEn: 'Nuclear genes organized along linear chromosomes inside a membrane-bound nucleus', textVi: 'Các gene nhân nằm trên nhiễm sắc thể thẳng bên trong nhân có màng bao bọc', group: 'eukaryotic' }
      ],
      genomeSection: {
        titleEn: 'From Individual Genes to the Genome',
        titleVi: 'Từ từng gene riêng lẻ đến Hệ gene (Genome)',
        bodyEn: 'A genome is the complete set of genetic information (all genetic material) of a cell or an organism. It includes all genes — both protein-coding and RNA-coding — plus regulatory and non-coding DNA sequences across the full chromosome complement (and organelle DNA in eukaryotes).',
        bodyVi: 'Hệ gene (genome) là toàn bộ thông tin di truyền (toàn bộ vật chất di truyền) của một tế bào hoặc một cơ thể sinh vật. Hệ gene bao gồm tất cả các gene (mã hóa protein và mã hóa RNA) cùng các trình tự điều hòa và không mã hóa trên toàn bộ bộ nhiễm sắc thể.',
        scaleChain: [
          { label: 'Gene', labelVi: 'Gene', detail: 'One functional DNA unit' },
          { label: 'DNA Molecule', labelVi: 'Phân tử DNA', detail: 'Long double helix carrying many genes' },
          { label: 'Chromosome', labelVi: 'Nhiễm sắc thể', detail: 'Packaged DNA + proteins' },
          { label: 'Genome', labelVi: 'Hệ gene', detail: 'Complete genetic material of a cell/organism' }
        ]
      },
      keyIdeaEn: 'Gene architecture differs between prokaryotes and eukaryotes, and all genetic material together forms the genome.',
      keyIdeaVi: 'Kiến trúc gene khác nhau giữa sinh vật nhân sơ và nhân thực; toàn bộ vật chất di truyền hợp thành hệ gene.',
      misconceptionEn: 'Misconception: “All genes have the exact same internal organization” or “One chromosome equals the whole genome.” Avoid absolutes: many (not 100%) prokaryotic coding genes are continuous, and many (not 100%) eukaryotic genes are split into exons and introns.',
      misconceptionVi: 'Hiểu nhầm: “Mọi gene đều có cấu trúc bên trong giống hệt nhau” hoặc “Một nhiễm sắc thể là cả hệ gene.” Không nói tuyệt đối: nhiều (không phải 100%) gene nhân sơ liên tục và nhiều (không phải 100%) gene nhân thực có exon/intron.'
    },

    practice: {
      requiredActivityIds: ['genePartMatch', 'prokOrEuk', 'genomeOrganization'],
      activities: [
        {
          id: 'genePartMatch',
          type: 'matching',
          core: true,
          titleEn: 'Gene Part Match',
          titleVi: 'Ghép cấu trúc & chức năng gene',
          descEn: 'Match each gene region or element with its accurate biological role.',
          descVi: 'Ghép đúng mỗi vùng/thành phần cấu trúc của gene với vai trò sinh học tương ứng.',
          pairs: [
            { id: 'p1', left: 'Regulatory Region', leftVi: 'Vùng điều hòa', right: 'Controls where and when gene transcription is initiated; includes the promoter and may include other regulatory sequences.', rightVi: 'Kiểm soát vị trí và thời điểm bắt đầu phiên mã gene; chứa promoter và các trình tự điều hòa khác.', conceptId: 'regulatoryRegion' },
            { id: 'p2', left: 'Transcribed Region', leftVi: 'Vùng được phiên mã', right: 'The DNA region that is copied into an RNA transcript.', rightVi: 'Vùng DNA được sao chép thành phân tử RNA phiên mã.', conceptId: 'transcribedRegion' },
            { id: 'p3', left: 'Termination Region', leftVi: 'Vùng kết thúc', right: 'Contains signals associated with ending transcription.', rightVi: 'Chứa các tín hiệu gắn liền với việc kết thúc quá trình phiên mã.', conceptId: 'terminationRegion' },
            { id: 'p4', left: 'Exon', leftVi: 'Đoạn Exon', right: 'A segment of a eukaryotic gene whose sequence is retained in the mature RNA after RNA processing.', rightVi: 'Đoạn gene nhân thực có trình tự được giữ lại trong RNA trưởng thành sau quá trình chế bản RNA.', conceptId: 'exonIntron' },
            { id: 'p5', left: 'Intron', leftVi: 'Đoạn Intron', right: 'An intervening sequence transcribed into the primary RNA transcript but removed during RNA processing.', rightVi: 'Trình tự xen kẽ được phiên mã vào RNA sơ khai nhưng bị loại bỏ trong quá trình chế bản RNA.', conceptId: 'exonIntron' }
          ]
        },
        {
          id: 'prokOrEuk',
          type: 'classification',
          core: true,
          titleEn: 'Prokaryote or Eukaryote?',
          titleVi: 'Nhân sơ hay Nhân thực?',
          descEn: 'Classify 6 gene and genome architecture cards into Typical Prokaryotic vs Typical Eukaryotic.',
          descVi: 'Phân loại 6 đặc điểm cấu trúc gene vào nhóm Nhân sơ điển hình hoặc Nhân thực điển hình.',
          cards: [
            { id: 'k1', textEn: 'Many protein-coding genes have a continuous coding region without introns.', textVi: 'Nhiều gene mã hóa protein có vùng mã hóa liên tục không có intron.', answer: 'prokaryotic', conceptId: 'prokVsEuk' },
            { id: 'k2', textEn: 'Many genes have a split architecture composed of alternating exons and introns.', textVi: 'Nhiều gene có cấu trúc phân mảnh gồm các exon và intron xen kẽ.', answer: 'eukaryotic', conceptId: 'prokVsEuk' },
            { id: 'k3', textEn: 'Genes are typically compactly arranged on circular chromosomal DNA in the nucleoid.', textVi: 'Các gene thường sắp xếp gọn trên phân tử DNA vòng tại vùng nhân.', answer: 'prokaryotic', conceptId: 'prokVsEuk' },
            { id: 'k4', textEn: 'Nuclear genes sit on multiple linear chromosomes enclosed within a nucleus.', textVi: 'Các gene nhân nằm trên nhiều nhiễm sắc thể thẳng bên trong nhân tế bào.', answer: 'eukaryotic', conceptId: 'prokVsEuk' },
            { id: 'k5', textEn: 'Minimal non-coding intervening DNA inside typical protein-coding genes.', textVi: 'Ít trình tự xen kẽ không mã hóa bên trong các gene mã hóa protein điển hình.', answer: 'prokaryotic', conceptId: 'prokVsEuk' },
            { id: 'k6', textEn: 'Introns must be removed while exons are joined to form mature RNA in split genes.', textVi: 'Ở gene phân mảnh, intron được loại bỏ còn exon được giữ lại tạo RNA trưởng thành.', answer: 'eukaryotic', conceptId: 'exonIntron' }
          ]
        },
        {
          id: 'genomeOrganization',
          type: 'sequence',
          core: true,
          titleEn: 'Genome Builder / Organization',
          titleVi: 'Sắp xếp thang tổ chức Hệ gene',
          descEn: 'Build the correct biological hierarchy from smallest unit to largest genome scale, plus standard gene region order.',
          descVi: 'Sắp xếp đúng thứ tự thang tổ chức vật chất di truyền từ nhỏ đến lớn và trật tự các vùng của một gene.',
          rounds: [
            {
              id: 'r1',
              promptEn: 'Order from SMALLEST functional level (1) to LARGEST organizational scale (4):',
              promptVi: 'Sắp xếp từ cấp độ NHỎ NHẤT (1) đến quy mô LỚN NHẤT (4):',
              correctOrder: ['Exon / Coding segment', 'Gene', 'Chromosome', 'Genome'],
              items: [
                { id: 's3', label: 'Chromosome', labelVi: 'Nhiễm sắc thể' },
                { id: 's1', label: 'Exon / Coding segment', labelVi: 'Exon / Đoạn mã hóa' },
                { id: 's4', label: 'Genome', labelVi: 'Hệ gene (Genome)' },
                { id: 's2', label: 'Gene', labelVi: 'Một Gene' }
              ],
              conceptId: 'genomeConcept'
            },
            {
              id: 'r2',
              promptEn: 'Order the three general regions of a gene from UPSTREAM start (1) to DOWNSTREAM end (3):',
              promptVi: 'Sắp xếp 3 vùng cấu trúc chung của một gene từ đầu gene (1) đến cuối gene (3):',
              correctOrder: ['Regulatory Region (with Promoter)', 'Transcribed Region', 'Termination Region (Terminator)'],
              items: [
                { id: 'g3', label: 'Termination Region (Terminator)', labelVi: 'Vùng kết thúc (Terminator)' },
                { id: 'g1', label: 'Regulatory Region (with Promoter)', labelVi: 'Vùng điều hòa (chứa Promoter)' },
                { id: 'g2', label: 'Transcribed Region', labelVi: 'Vùng được phiên mã' }
              ],
              conceptId: 'geneStructure'
            }
          ]
        },
        {
          id: 'spotError',
          type: 'error-detection',
          core: false,
          titleEn: 'Spot the Error',
          titleVi: 'Phát hiện lỗi sai khoa học',
          descEn: 'Identify scientifically inaccurate claims about genes, gene structure, and genomes.',
          descVi: 'Nhận diện các phát biểu sai lệch khoa học về gene, cấu trúc gene và hệ gene.',
          questions: [
            {
              id: 'se1',
              statementEn: 'A student writes: “Every gene is a DNA segment that directly makes a protein, and the transcribed region only contains protein-coding bases.”',
              statementVi: 'Một học sinh viết: “Mọi gene đều là đoạn DNA trực tiếp tạo protein, và vùng được phiên mã chỉ chứa các base mã hóa protein.”',
              options: [
                {
                  textEn: 'Some genes produce functional RNAs rather than proteins. The transcribed region may also contain non-coding sequences such as introns.',
                  textVi: 'Một số gene tạo RNA chức năng thay vì protein. Vùng được phiên mã cũng có thể chứa các trình tự không mã hóa như intron.'
                },
                {
                  textEn: 'All genes exclusively code for proteins without exception.',
                  textVi: 'Mọi gene đều chỉ mã hóa protein không có ngoại lệ.'
                },
                {
                  textEn: 'Genes are composed of lipids rather than DNA.',
                  textVi: 'Gene được cấu tạo từ lipid chứ không phải DNA.'
                }
              ],
              correctIndex: 0,
              conceptId: 'geneConcept'
            },
            {
              id: 'se2',
              statementEn: 'A textbook summary mistakenly says: “A human chromosome is the entire human genome, and 100% of eukaryotic genes contain introns.”',
              statementVi: 'Một bản tóm tắt ghi nhầm: “Một nhiễm sắc thể người là toàn bộ hệ gene người, và 100% gene nhân thực đều có intron.”',
              options: [
                {
                  textEn: 'A genome is the complete genetic material, not a single chromosome. Many eukaryotic genes contain introns, but not all.',
                  textVi: 'Hệ gene là toàn bộ vật chất di truyền, không phải một nhiễm sắc thể đơn lẻ. Nhiều gene nhân thực có intron, nhưng không phải tất cả.'
                },
                {
                  textEn: 'Each individual chromosome contains the complete genome.',
                  textVi: 'Mỗi nhiễm sắc thể chứa trọn vẹn toàn bộ hệ gene.'
                },
                {
                  textEn: 'Eukaryotic genes never contain introns; only bacteria have introns.',
                  textVi: 'Gene nhân thực không bao giờ có intron; chỉ vi khuẩn mới có.'
                }
              ],
              correctIndex: 0,
              conceptId: 'genomeConcept'
            }
          ]
        },
        {
          id: 'structureChallenge',
          type: 'scenario',
          core: false,
          titleEn: 'Gene Structure Challenge',
          titleVi: 'Thử thách Cấu trúc Gene',
          descEn: 'Reconstruct the general 3-region gene architecture, then explore the internal mosaic organization of a typical eukaryotic gene.',
          descVi: 'Tái thiết lập cấu trúc 3 vùng chung của gene, sau đó khám phá cấu trúc phân mảnh bên trong gene nhân thực điển hình.',
          step1: {
            stepNum: 1,
            totalSteps: 2,
            titleEn: 'Step 1 of 2 — Build the General Gene Structure',
            titleVi: 'Bước 1 / 2 — Thiết lập Cấu trúc Chung của Gene',
            instructionEn: 'Place the 3 fundamental gene regions onto the unlabeled model based on their position and role:',
            instructionVi: 'Gắn đúng 3 vùng chức năng chính lên mô hình gene chưa có nhãn dựa theo vị trí và vai trò:',
            hintEn: 'Think about which region comes before the DNA sequence that is transcribed (at the 5\' upstream end). Promoter sequences are located in the regulatory region.',
            hintVi: 'Hãy nghĩ xem vùng nào nằm phía trước (đầu 5\' upstream) đoạn DNA được phiên mã. Trình tự promoter nằm ở vùng điều hòa.',
            slots: [
              {
                id: 'slot-zone-a',
                target: 'regulatoryRegion',
                zoneLabel: 'Zone A',
                zoneDesc: 'Upstream Region (Before transcription start; controls initiation)',
                zoneDescVi: 'Vùng đầu 5\' Upstream (Trước vị trí khởi đầu; điều hòa khởi động phiên mã)'
              },
              {
                id: 'slot-zone-b',
                target: 'transcribedRegion',
                zoneLabel: 'Zone B',
                zoneDesc: 'Central Region (Copied into RNA transcript)',
                zoneDescVi: 'Vùng Trung tâm (Được phiên mã thành phân tử RNA)'
              },
              {
                id: 'slot-zone-c',
                target: 'terminationRegion',
                zoneLabel: 'Zone C',
                zoneDesc: 'Downstream Region (Signals the end of transcription)',
                zoneDescVi: 'Vùng cuối 3\' Downstream (Báo hiệu kết thúc phiên mã)'
              }
            ],
            labels: [
              { id: 'regulatoryRegion', text: 'Regulatory Region', textVi: 'Vùng điều hòa', conceptId: 'regulatoryRegion' },
              { id: 'transcribedRegion', text: 'Transcribed Region', textVi: 'Vùng được phiên mã', conceptId: 'transcribedRegion' },
              { id: 'terminationRegion', text: 'Termination Region', textVi: 'Vùng kết thúc', conceptId: 'terminationRegion' }
            ]
          },
          step2: {
            stepNum: 2,
            totalSteps: 2,
            titleEn: 'Step 2 of 2 — Explore a Typical Eukaryotic Gene',
            titleVi: 'Bước 2 / 2 — Khám phá Cấu trúc Gene Nhân thực Điển hình',
            instructionEn: 'Zoom into the Transcribed Region. Identify the expressed blocks and intervening segments in this typical mosaic architecture:',
            instructionVi: 'Phóng to vùng được phiên mã: Nhận diện các khối biểu hiện và các đoạn xen kẽ trong cấu trúc phân mảnh điển hình:',
            hintEn: 'Exons are retained in mature mRNA after splicing; introns are intervening sequences removed during RNA processing.',
            hintVi: 'Exon được giữ lại trong mRNA trưởng thành sau cắt nối; intron là các đoạn xen kẽ bị loại bỏ trong quá trình hoàn thiện RNA.',
            slots: [
              {
                id: 'slot-seg-1',
                target: 'exon',
                segType: 'block',
                segLabel: 'Segment 1 (Block)',
                segDesc: 'Retained in mature RNA after processing',
                segDescVi: 'Được giữ lại trong RNA trưởng thành sau hoàn thiện'
              },
              {
                id: 'slot-seg-2',
                target: 'intron',
                segType: 'connector',
                segLabel: 'Segment 2 (Intervening)',
                segDesc: 'Intervening sequence removed during splicing',
                segDescVi: 'Đoạn xen kẽ bị cắt bỏ trong quá trình hoàn thiện'
              },
              {
                id: 'slot-seg-3',
                target: 'exon',
                segType: 'block',
                segLabel: 'Segment 3 (Block)',
                segDesc: 'Retained in mature RNA after processing',
                segDescVi: 'Được giữ lại trong RNA trưởng thành sau hoàn thiện'
              },
              {
                id: 'slot-seg-4',
                target: 'intron',
                segType: 'connector',
                segLabel: 'Segment 4 (Intervening)',
                segDesc: 'Intervening sequence removed during splicing',
                segDescVi: 'Đoạn xen kẽ bị cắt bỏ trong quá trình hoàn thiện'
              },
              {
                id: 'slot-seg-5',
                target: 'exon',
                segType: 'block',
                segLabel: 'Segment 5 (Block)',
                segDesc: 'Retained in mature RNA after processing',
                segDescVi: 'Được giữ lại trong RNA trưởng thành sau hoàn thiện'
              }
            ],
            labels: [
              { id: 'exon', text: 'Exon', textVi: 'Đoạn Exon', conceptId: 'exonIntron' },
              { id: 'intron', text: 'Intron', textVi: 'Đoạn Intron', conceptId: 'exonIntron' }
            ]
          },
          slots: [
            { id: 'slot-zone-a', target: 'regulatoryRegion', label: 'Zone A' },
            { id: 'slot-zone-b', target: 'transcribedRegion', label: 'Zone B' },
            { id: 'slot-zone-c', target: 'terminationRegion', label: 'Zone C' }
          ],
          labels: [
            { id: 'regulatoryRegion', text: 'Regulatory Region', textVi: 'Vùng điều hòa', conceptId: 'regulatoryRegion' },
            { id: 'transcribedRegion', text: 'Transcribed Region', textVi: 'Vùng được phiên mã', conceptId: 'transcribedRegion' },
            { id: 'terminationRegion', text: 'Termination Region', textVi: 'Vùng kết thúc', conceptId: 'terminationRegion' },
            { id: 'exon', text: 'Exon', textVi: 'Đoạn Exon', conceptId: 'exonIntron' },
            { id: 'intron', text: 'Intron', textVi: 'Đoạn Intron', conceptId: 'exonIntron' }
          ],
          questions: [
            {
              id: 'sc1',
              promptEn: 'A researcher deletes the promoter inside a gene’s regulatory region while leaving the transcribed region intact. What is the most direct consequence?',
              promptVi: 'Nhà nghiên cứu xóa bỏ promoter nằm trong vùng điều hòa của gene nhưng giữ nguyên vùng được phiên mã. Hệ quả trực tiếp nhất là gì?',
              options: [
                { textEn: 'The cell cannot properly recognize the start site to initiate reading this gene.', textVi: 'Tế bào không thể nhận diện đúng vị trí khởi đầu để kích hoạt đọc thông tin của gene này.' },
                { textEn: 'The entire genome immediately disappears from the cell.', textVi: 'Toàn bộ hệ gene lập tức biến mất khỏi tế bào.' },
                { textEn: 'Introns turn into prokaryotic chromosomes.', textVi: 'Các đoạn intron biến thành nhiễm sắc thể nhân sơ.' }
              ],
              correctIndex: 0,
              conceptId: 'regulatoryRegion'
            },
            {
              id: 'sc2',
              promptEn: 'You inspect a newly sequenced gene from a flowering plant and find 4 exons separated by 3 introns inside its transcribed region. Which architecture does this exemplify?',
              promptVi: 'Bạn phân tích một gene ở thực vật có hoa và thấy vùng được phiên mã gồm 4 đoạn exon xen kẽ 3 đoạn intron. Đây là kiểu kiến trúc nào?',
              options: [
                { textEn: 'A typical split (mosaic) eukaryotic gene architecture.', textVi: 'Kiến trúc gene phân mảnh điển hình ở sinh vật nhân thực.' },
                { textEn: 'A continuous prokaryotic coding architecture.', textVi: 'Kiến trúc vùng mã hóa liên tục ở sinh vật nhân sơ.' },
                { textEn: 'An entire plant genome consisting of only one gene.', textVi: 'Toàn bộ hệ gene thực vật chỉ gồm duy nhất một gene.' }
              ],
              correctIndex: 0,
              conceptId: 'exonIntron'
            },
            {
              id: 'sc3',
              promptEn: 'Which comparison accurately distinguishes DNA, a gene, a chromosome, and a genome?',
              promptVi: 'So sánh nào phân biệt chính xác DNA, gene, nhiễm sắc thể và hệ gene?',
              options: [
                { textEn: 'DNA is the chemical molecule; a gene is a functional DNA segment; a chromosome packages long DNA with many genes; the genome is the complete genetic material of the cell or organism.', textVi: 'DNA là phân tử hóa học; gene là đoạn chức năng trên DNA; NST đóng gói DNA mang nhiều gene; hệ gene là toàn bộ vật chất di truyền của tế bào/cơ thể.' },
                { textEn: 'Gene and genome are exact synonyms for one double helix.', textVi: 'Gene và hệ gene là hai từ đồng nghĩa hoàn toàn.' },
                { textEn: 'A chromosome is smaller than a single promoter.', textVi: 'Một nhiễm sắc thể nhỏ hơn một vùng promoter.' }
              ],
              correctIndex: 0,
              conceptId: 'genomeConcept'
            }
          ]
        },
        {
          id: 'mistakeReview',
          type: 'adaptive-review',
          core: false,
          adaptive: true,
          titleEn: 'Mistake Review',
          titleVi: 'Ôn tập lỗi sai thích ứng',
          descEn: 'Targeted review cards automatically unlocked whenever a concept mistake is recorded in Practice.',
          descVi: 'Thẻ ôn tập trọng tâm tự động mở khóa khi bạn gặp lỗi sai khái niệm trong quá trình luyện tập.'
        }
      ],
      mistakeCards: {
        geneConcept: {
          titleEn: 'Gene Concept (Functional Product)',
          titleVi: 'Khái niệm Gene (Sản phẩm chức năng)',
          questionEn: 'Why is it inaccurate to say “a gene only encodes a protein”?',
          questionVi: 'Vì sao nói “một gene chỉ mã hóa protein” là chưa chính xác?',
          options: [
            'Because a gene’s functional product can be RNA directly (such as rRNA or tRNA) or, via RNA, a polypeptide/protein.',
            'Because genes never relate to proteins at all.',
            'Because genes are made of amino acids.'
          ],
          correctIndex: 0,
          explainEn: 'Science Lock: A gene is a segment of DNA carrying information for a functional product — either RNA or a polypeptide/protein via RNA.'
        },
        regulatoryRegion: {
          titleEn: 'Regulatory Region & Promoter',
          titleVi: 'Vùng điều hòa & Promoter',
          questionEn: 'Where is the promoter located, and what is its main role in gene structure?',
          questionVi: 'Promoter nằm ở đâu và có vai trò chính gì trong cấu trúc gene?',
          options: [
            'Inside the upstream regulatory region, marking the start site and helping initiate/control gene activity.',
            'At the downstream end of the gene to stop copying.',
            'Between exons as a non-coding intron.'
          ],
          correctIndex: 0,
          explainEn: 'The regulatory region sits upstream and contains the promoter to initiate and regulate gene activity.'
        },
        transcribedRegion: {
          titleEn: 'Transcribed Region vs Coding Sequence',
          titleVi: 'Vùng được phiên mã vs Trình tự mã hóa',
          questionEn: 'What distinguishes the transcribed region from a “protein-coding region only”?',
          questionVi: 'Điểm khác biệt giữa vùng được phiên mã và “chỉ riêng vùng mã hóa protein” là gì?',
          options: [
            'The transcribed region is copied into RNA and may include coding sequences plus non-coding parts (introns, untranslated regions) or functional RNA.',
            'The transcribed region is never copied into RNA.',
            'The transcribed region lies outside the gene.'
          ],
          correctIndex: 0,
          explainEn: 'Never equate the entire transcribed region with only amino-acid coding bases.'
        },
        terminationRegion: {
          titleEn: 'Termination Region',
          titleVi: 'Vùng kết thúc',
          questionEn: 'What is the function of the termination region (terminator) of a gene?',
          questionVi: 'Chức năng của vùng kết thúc (terminator) của gene là gì?',
          options: [
            'It provides the downstream signal marking the end boundary where copying of the gene stops.',
            'It starts gene expression at the upstream end.',
            'It packages the entire chromosome.'
          ],
          correctIndex: 0,
          explainEn: 'The termination region sits at the downstream end of the gene and signals termination.'
        },
        geneStructure: {
          titleEn: 'Three-Region Gene Order',
          titleVi: 'Trật tự 3 vùng của Gene',
          questionEn: 'What is the canonical upstream-to-downstream order of a gene’s three main regions?',
          questionVi: 'Thứ tự đúng từ đầu gene đến cuối gene của 3 vùng chức năng là gì?',
          options: [
            'Regulatory Region → Transcribed Region → Termination Region',
            'Termination Region → Regulatory Region → Transcribed Region',
            'Transcribed Region → Termination Region → Regulatory Region'
          ],
          correctIndex: 0,
          explainEn: 'A gene is organized sequentially: Regulatory region → Transcribed region → Termination region.'
        },
        prokVsEuk: {
          titleEn: 'Prokaryotic vs Eukaryotic Gene Architecture',
          titleVi: 'Kiến trúc Gene Nhân sơ vs Nhân thực',
          questionEn: 'Which phrasing accurately compares prokaryotic and eukaryotic genes?',
          questionVi: 'Cách diễn đạt nào so sánh chính xác gene nhân sơ và nhân thực?',
          options: [
            'Many protein-coding prokaryotic genes have a continuous coding region, whereas many eukaryotic genes have exons and introns.',
            '100% of prokaryotic genes are continuous and 100% of eukaryotic genes have introns.',
            'Prokaryotic genes have introns while eukaryotic genes never have introns.'
          ],
          correctIndex: 0,
          explainEn: 'Use scientifically accurate non-absolute phrasing: many prokaryotic protein-coding genes are continuous; many eukaryotic genes are split (exons & introns).'
        },
        exonIntron: {
          titleEn: 'Exons & Introns',
          titleVi: 'Đoạn Exon & Intron',
          questionEn: 'In a split eukaryotic gene, how do exons differ from introns?',
          questionVi: 'Trong gene phân mảnh ở sinh vật nhân thực, exon khác intron như thế nào?',
          options: [
            'Exons are retained in the mature RNA product, whereas introns are intervening non-coding segments removed during maturation.',
            'Introns are retained in mature RNA and exons are discarded.',
            'Both exons and introns are found exclusively in bacterial promoters.'
          ],
          correctIndex: 0,
          explainEn: 'Exons stay in the mature RNA; introns are intervening non-coding segments that are removed.'
        },
        genomeConcept: {
          titleEn: 'Genome vs Chromosome',
          titleVi: 'Hệ gene vs Nhiễm sắc thể',
          questionEn: 'How is a genome defined relative to chromosomes and genes?',
          questionVi: 'Hệ gene (genome) được định nghĩa như thế nào so với nhiễm sắc thể và gene?',
          options: [
            'The genome is the complete set of genetic information (all genetic material) of a cell or organism — not a single chromosome.',
            'A genome is one single gene inside a chromosome.',
            'A genome is only one chromosome out of the cell’s set.'
          ],
          correctIndex: 0,
          explainEn: 'A genome encompasses ALL genetic material of the cell or organism.'
        }
      }
    },

    explain: {
      title: 'Explain Your Understanding',
      titleVi: 'Giải thích kiến thức của bạn',
      promptEn: 'Explain the general structure of a gene and distinguish a typical prokaryotic gene from a typical eukaryotic gene. What is a genome?',
      promptVi: 'Hãy giải thích cấu trúc chung của một gene và phân biệt gene điển hình ở sinh vật nhân sơ với gene ở sinh vật nhân thực. Hệ gene (genome) là gì?',
      keyTerms: [
        { term: 'gene', vi: 'gen' },
        { term: 'DNA segment', vi: 'đoạn DNA' },
        { term: 'functional product', vi: 'sản phẩm chức năng' },
        { term: 'regulatory region', vi: 'vùng điều hòa' },
        { term: 'promoter', vi: 'vùng khởi động' },
        { term: 'transcribed region', vi: 'vùng được phiên mã' },
        { term: 'termination region', vi: 'vùng kết thúc' },
        { term: 'prokaryotic gene', vi: 'gene nhân sơ' },
        { term: 'continuous coding region', vi: 'vùng mã hóa liên tục' },
        { term: 'eukaryotic gene', vi: 'gene nhân thực' },
        { term: 'exons', vi: 'exon' },
        { term: 'introns', vi: 'intron' },
        { term: 'genome', vi: 'hệ gene' }
      ],
      languageSupport: {
        transitions: ['First,', 'Next,', 'In contrast,', 'Whereas', 'Finally,'],
        signalWords: ['consists of', 'carries information for', 'is retained in', 'is removed during', 'encompasses all']
      },
      usefulFrames: [
        { en: 'A gene is a segment of DNA that carries information for a functional product (RNA or polypeptide/protein).', vi: 'Gene là một đoạn DNA mang thông tin tạo sản phẩm chức năng (RNA hoặc polypeptide/protein).' },
        { en: 'Its general structure consists of a regulatory region (promoter), a transcribed region, and a termination region.', vi: 'Cấu trúc chung gồm vùng điều hòa (promoter), vùng được phiên mã và vùng kết thúc.' },
        { en: 'Many prokaryotic protein-coding genes have a continuous coding region, whereas many eukaryotic genes contain exons and introns.', vi: 'Nhiều gene mã hóa protein nhân sơ có vùng mã hóa liên tục, còn nhiều gene nhân thực có exon và intron.' },
        { en: 'A genome is the complete set of genetic material of a cell or organism.', vi: 'Hệ gene là toàn bộ vật chất di truyền của một tế bào hoặc cơ thể.' }
      ],
      wordBank: [
        'gene', 'DNA segment', 'functional product (RNA or protein)', 'regulatory region',
        'promoter', 'transcribed region', 'termination region', 'terminator',
        'prokaryotic', 'continuous coding region', 'eukaryotic', 'exons', 'introns', 'genome'
      ],
      sentenceStarters: [
        'A gene is a segment of DNA that carries information to produce a functional product (RNA or polypeptide/protein)...',
        'In general, a gene consists of three main regions: a regulatory region (with a promoter), a transcribed region, and a termination region...',
        'Typically, many prokaryotic protein-coding genes have a continuous coding region, whereas many eukaryotic genes contain exons and introns...',
        'Finally, a genome is the complete set of genetic material of a cell or organism...'
      ],
      modelAnswerEn: 'A gene is an organized segment of DNA carrying information to produce a functional product, which can be an RNA molecule or a polypeptide/protein via RNA. Its general structure consists of three main parts: an upstream regulatory region (containing the promoter that controls gene initiation), a central transcribed region that carries the genetic information copied into RNA, and a downstream termination region (terminator) that marks where copying stops. Typical prokaryotic genes are compact and many protein-coding prokaryotic genes have a continuous coding region, whereas many eukaryotic genes have a split architecture made of exons separated by non-coding introns. At the largest scale, a genome is the complete set of genetic information (all genetic material) of a cell or organism, encompassing all genes, chromosomes, and non-coding DNA.',
      criteria: [
        {
          id: 'geneConcept',
          label: 'Gene concept',
          labelEn: 'Gene concept (DNA segment for functional RNA or polypeptide/protein)',
          labelVi: 'Khái niệm gene (đoạn DNA tạo sản phẩm chức năng RNA hoặc protein)',
          hint: 'Define a gene as a DNA segment carrying information for a functional RNA or polypeptide/protein product.',
          hintVi: 'Nêu khái niệm gene là đoạn DNA mang thông tin tạo sản phẩm chức năng (RNA hoặc polypeptide/protein).',
          patterns: ['\\bgene\\b', '\\bdna\\b|\\bsegment\\b|\\bfunctional\\b|\\brna\\b|\\bpolypeptide\\b|\\bprotein\\b']
        },
        {
          id: 'regulatoryRegion',
          label: 'Regulatory region',
          labelEn: 'Regulatory region / promoter',
          labelVi: 'Vùng điều hòa / promoter',
          hint: 'Mention the upstream regulatory region (and promoter) that controls initiation.',
          hintVi: 'Nhắc tới vùng điều hòa (chứa promoter) ở đầu gene.',
          patterns: ['regulat\\w*|promoter']
        },
        {
          id: 'transcribedRegion',
          label: 'Transcribed region',
          labelEn: 'Transcribed region (information-bearing region)',
          labelVi: 'Vùng được phiên mã (mang thông tin)',
          hint: 'Describe the central transcribed region carrying information copied to RNA.',
          hintVi: 'Mô tả vùng được phiên mã mang thông tin sao chép sang RNA.',
          patterns: ['transcrib\\w*|information region|coding region|coding sequence']
        },
        {
          id: 'terminationRegion',
          label: 'Termination region',
          labelEn: 'Termination region / terminator',
          labelVi: 'Vùng kết thúc / terminator',
          hint: 'Mention the downstream termination region (terminator) marking where copying ends.',
          hintVi: 'Nhắc tới vùng kết thúc (terminator) ở cuối gene.',
          patterns: ['terminat\\w*']
        },
        {
          id: 'prokaryoticChar',
          label: 'Prokaryotic gene',
          labelEn: 'Prokaryotic gene characteristic (compact / continuous coding region)',
          labelVi: 'Đặc điểm gene nhân sơ (gọn / vùng mã hóa liên tục)',
          hint: 'Note that many prokaryotic protein-coding genes are compact with a continuous coding region.',
          hintVi: 'Nêu đặc điểm nhiều gene mã hóa protein ở sinh vật nhân sơ có vùng mã hóa liên tục.',
          patterns: ['prokaryot\\w*', 'continuous|compact|no intron|without intron|uninterrupted|liên tục']
        },
        {
          id: 'eukaryoticExonIntron',
          label: 'Eukaryotic exons & introns',
          labelEn: 'Eukaryotic gene characteristic (exons & introns / split)',
          labelVi: 'Đặc điểm gene nhân thực (exon & intron / phân mảnh)',
          hint: 'Note that many eukaryotic genes have a split structure with exons and introns.',
          hintVi: 'Nêu đặc điểm nhiều gene ở sinh vật nhân thực có exon và intron (phân mảnh).',
          patterns: ['eukaryot\\w*|split|mosaic|phân mảnh', 'exon\\w*|intron\\w*']
        },
        {
          id: 'genomeConcept',
          label: 'Genome concept',
          labelEn: 'Genome concept (complete genetic information/material)',
          labelVi: 'Khái niệm hệ gene (toàn bộ vật chất/thông tin di truyền)',
          hint: 'Define a genome as the complete genetic information/material of a cell or organism.',
          hintVi: 'Định nghĩa hệ gene là toàn bộ thông tin/vật chất di truyền của tế bào hoặc cơ thể.',
          patterns: ['\\bgenome\\b|hệ gene', 'complete|entire|all|whole|total|genetic material|genetic information|toàn bộ']
        }
      ]
    },

    checkReflect: {
      finalCheck: [
        {
          id: 'fc1',
          conceptId: 'geneConcept',
          conceptTitle: 'Gene Concept',
          conceptTitleVi: 'Khái niệm Gene',
          questionEn: '1. Which definition of a gene is scientifically accurate?',
          questionVi: '1. Định nghĩa nào về gene là chính xác về mặt khoa học?',
          options: [
            { en: 'A segment of DNA carrying information to produce a functional product — either RNA directly or a polypeptide/protein via RNA.', vi: 'Một đoạn phân tử DNA mang thông tin tạo ra sản phẩm chức năng — có thể là RNA trực tiếp hoặc thông qua RNA tạo polypeptide/protein.' },
            { en: 'A segment of DNA that exclusively produces enzymes and never produces RNA.', vi: 'Một đoạn DNA chỉ tạo ra enzyme và không bao giờ tạo RNA.' },
            { en: 'The entire collection of chromosomes inside a eukaryotic cell.', vi: 'Toàn bộ tập hợp nhiễm sắc thể bên trong tế bào nhân thực.' },
            { en: 'Only the intron portions located between exons.', vi: 'Chỉ các đoạn intron nằm giữa các exon.' }
          ],
          correctIndex: 0,
          feedbackEn: 'Correct! A gene encodes a functional product, which can be a functional RNA or a polypeptide/protein depending on the gene.',
          feedbackVi: 'Chính xác! Gene mang thông tin mã hóa cho một sản phẩm chức năng — có thể là phân tử RNA hoặc chuỗi polypeptide/protein tùy theo loại gene.'
        },
        {
          id: 'fc2',
          conceptId: 'geneStructure',
          conceptTitle: 'General Gene Structure',
          conceptTitleVi: 'Cấu trúc chung của Gene',
          questionEn: '2. What is the general structural organization of a gene along DNA from start to end?',
          questionVi: '2. Cấu trúc chung của một gene dọc theo DNA từ đầu đến cuối gồm những vùng nào?',
          options: [
            { en: 'Termination region → Transcribed region → Regulatory region', vi: 'Vùng kết thúc → Vùng được phiên mã → Vùng điều hòa' },
            { en: 'Chromosome → Intron → Promoter', vi: 'Nhiễm sắc thể → Intron → Promoter' },
            { en: 'Regulatory region → Transcribed region → Termination region', vi: 'Vùng điều hòa → Vùng được phiên mã → Vùng kết thúc' },
            { en: 'Only a protein-coding sequence with no start or end boundaries', vi: 'Chỉ có một đoạn mã hóa protein không có vùng đầu và vùng cuối' }
          ],
          correctIndex: 2,
          feedbackEn: 'Correct! Every typical gene follows the organized sequence: regulatory region → transcribed region → termination region.',
          feedbackVi: 'Chính xác! Một gene điển hình luôn gồm 3 vùng theo thứ tự: Vùng điều hòa → Vùng được phiên mã → Vùng kết thúc.'
        },
        {
          id: 'fc3',
          conceptId: 'threeRegions',
          conceptTitle: 'Three Functional Regions',
          conceptTitleVi: 'Ba vùng chức năng của Gene',
          questionEn: '3. Which pairing of gene region and function is correct?',
          questionVi: '3. Cặp ghép vùng cấu trúc của gene và chức năng nào sau đây đúng?',
          options: [
            { en: 'Transcribed region: strictly identical to amino-acid coding bases only, with zero non-coding segments.', vi: 'Vùng được phiên mã: luôn đồng nhất 100% với các base mã hóa amino acid, không có phần không mã hóa.' },
            { en: 'Regulatory region: contains the promoter controlling initiation; Termination region: signals where copying ends.', vi: 'Vùng điều hòa: chứa promoter kiểm soát khởi đầu; Vùng kết thúc: mang tín hiệu dừng sao chép.' },
            { en: 'Termination region: contains the promoter where reading begins.', vi: 'Vùng kết thúc: chứa promoter nơi bắt đầu đọc gene.' },
            { en: 'Regulatory region: encodes exons and introns directly into protein.', vi: 'Vùng điều hòa: trực tiếp mã hóa exon và intron thành protein.' }
          ],
          correctIndex: 1,
          feedbackEn: 'Correct! The regulatory region (with promoter) controls initiation, the transcribed region carries information copied to RNA, and the termination region signals the end.',
          feedbackVi: 'Chính xác! Vùng điều hòa (chứa promoter) kiểm soát khởi đầu phiên mã, vùng được phiên mã mang thông tin tạo RNA, và vùng kết thúc mang tín hiệu dừng phiên mã.'
        },
        {
          id: 'fc4',
          conceptId: 'prokVsEuk',
          conceptTitle: 'Prokaryotic vs Eukaryotic Genes',
          conceptTitleVi: 'Gene nhân sơ và nhân thực',
          questionEn: '4. Which statement best compares prokaryotic and eukaryotic genes?',
          questionVi: '4. Phát biểu nào so sánh chính xác nhất giữa gene ở sinh vật nhân sơ và nhân thực?',
          options: [
            { en: 'All prokaryotic genes have introns, while all eukaryotic genes are continuous.', vi: 'Mọi gene nhân sơ đều có intron, còn mọi gene nhân thực đều liên tục.' },
            { en: 'Prokaryotes do not possess regulatory or termination regions.', vi: 'Sinh vật nhân sơ không có vùng điều hòa và vùng kết thúc.' },
            { en: 'Every single eukaryotic gene without exception must have at least 10 introns.', vi: 'Mọi gene nhân thực không ngoại lệ đều phải có ít nhất 10 intron.' },
            { en: 'Many protein-coding prokaryotic genes have a continuous coding region, whereas many eukaryotic genes contain exons and introns.', vi: 'Nhiều gene mã hóa protein ở sinh vật nhân sơ có vùng mã hóa liên tục, còn nhiều gene ở sinh vật nhân thực có exon và intron.' }
          ],
          correctIndex: 3,
          feedbackEn: 'Correct! Many protein-coding prokaryotic genes are continuous, while many eukaryotic genes have split exon-intron structures.',
          feedbackVi: 'Chính xác! Nhiều gene mã hóa protein ở sinh vật nhân sơ có vùng mã hóa liên tục, trong khi nhiều gene ở sinh vật nhân thực có cấu trúc phân mảnh (gồm exon và intron).'
        },
        {
          id: 'fc5',
          conceptId: 'genomeConcept',
          conceptTitle: 'Genome Organization',
          conceptTitleVi: 'Khái niệm Hệ gene',
          questionEn: '5. What is a genome?',
          questionVi: '5. Hệ gene (genome) là gì?',
          options: [
            { en: 'A single chromosome chosen from a somatic cell.', vi: 'Một chiếc nhiễm sắc thể đơn lẻ được chọn từ tế bào sinh dưỡng.' },
            { en: 'The complete set of genetic information (all genetic material) of a cell or organism.', vi: 'Toàn bộ thông tin di truyền (toàn bộ vật chất di truyền) của một tế bào hoặc một cơ thể sinh vật.' },
            { en: 'Only one promoter and one exon on a DNA molecule.', vi: 'Chỉ gồm một promoter và một exon trên phân tử DNA.' },
            { en: 'The set of proteins currently floating in the cytoplasm.', vi: 'Tập hợp các phân tử protein đang tồn tại trong tế bào chất.' }
          ],
          correctIndex: 1,
          feedbackEn: 'Correct! A genome is the entire genetic complement of a cell or organism, never just a single chromosome.',
          feedbackVi: 'Chính xác! Hệ gene (genome) là toàn bộ thông tin di truyền (toàn bộ vật chất di truyền) của một tế bào hoặc một cơ thể sinh vật.'
        }
      ],
      reflectionOptions: {
        clearestOptions: [
          'Gene concept (DNA segment for RNA or polypeptide/protein)',
          'Three regions: regulatory, transcribed, and termination',
          'Prokaryotic vs Eukaryotic genes (continuous vs exons/introns)',
          'Scale from gene → chromosome → genome'
        ],
        clearestOptionsVi: [
          'Khái niệm gene (đoạn DNA tạo RNA hoặc polypeptide/protein)',
          'Ba vùng chức năng: điều hòa, được phiên mã và kết thúc',
          'Gene nhân sơ và nhân thực (liên tục vs exon/intron)',
          'Thang tổ chức từ gene → nhiễm sắc thể → hệ gene'
        ],
        unsureOptions: [
          'Distinguishing transcribed region from coding sequence',
          'Role of promoter inside the regulatory region',
          'Exons vs introns in eukaryotic genes',
          'Difference between chromosome and genome',
          'None — I feel confident with all core concepts'
        ],
        unsureOptionsVi: [
          'Phân biệt vùng được phiên mã và trình tự mã hóa',
          'Vai trò của promoter trong vùng điều hòa',
          'Exon và intron ở gene sinh vật nhân thực',
          'Khác biệt giữa nhiễm sắc thể và hệ gene',
          'Không — Tôi đã tự tin với toàn bộ khái niệm cốt lõi'
        ],
        reviewTargets: [
          { id: 'geneConcept', label: 'Gene Concept', labelVi: 'Khái niệm Gene', route: '#/gene-structure-genome/gene-structure?review=1' },
          { id: 'geneStructure', label: 'General Gene Structure (3 Regions)', labelVi: 'Cấu trúc chung 3 vùng của Gene', route: '#/gene-structure-genome/gene-structure?review=1' },
          { id: 'prokVsEuk', label: 'Prokaryotic vs Eukaryotic Genes (Exons & Introns)', labelVi: 'Gene nhân sơ & nhân thực (Exon/Intron)', route: '#/gene-structure-genome/prokaryotic-eukaryotic?review=1' },
          { id: 'genomeConcept', label: 'Genome Organization & Scale', labelVi: 'Hệ gene & Thang tổ chức', route: '#/gene-structure-genome/prokaryotic-eukaryotic?review=1' },
          { id: 'biolexicon', label: 'BioLexicon Terminology', labelVi: 'Thuật ngữ BioLexicon', route: '#/gene-structure-genome/biolexicon?review=1' }
        ],
        confidenceOptions: ['Not confident', 'A bit unsure', 'Ready to explain'],
        confidenceOptionsVi: ['Chưa tự tin', 'Còn phân vân', 'Sẵn sàng giải thích']
      }
    },

    reviewTargetsSupport: {
      geneConcept: { title: 'Gene Concept', titleVi: 'Khái niệm Gene', route: '#/gene-structure-genome/gene-structure?review=1' },
      geneStructure: { title: 'General Gene Structure', titleVi: 'Cấu trúc chung của Gene', route: '#/gene-structure-genome/gene-structure?review=1' },
      threeRegions: { title: 'Three Functional Regions', titleVi: 'Ba vùng chức năng của Gene', route: '#/gene-structure-genome/gene-structure?review=1' },
      prokVsEuk: { title: 'Prokaryotic vs Eukaryotic Genes', titleVi: 'Gene nhân sơ & nhân thực', route: '#/gene-structure-genome/prokaryotic-eukaryotic?review=1' },
      exonIntron: { title: 'Exons & Introns', titleVi: 'Exon & Intron', route: '#/gene-structure-genome/prokaryotic-eukaryotic?review=1' },
      genomeConcept: { title: 'Genome Organization', titleVi: 'Hệ gene (Genome)', route: '#/gene-structure-genome/prokaryotic-eukaryotic?review=1' },
      biolexicon: { title: 'BioLexicon Terms', titleVi: 'Thuật ngữ BioLexicon', route: '#/gene-structure-genome/biolexicon?review=1' }
    },

    routes: {
      landing: '#/gene-structure-genome',
      dashboard: '#/gene-structure-genome/dashboard',
      journey: '#/gene-structure-genome/journey',
      discover: '#/gene-structure-genome/discover',
      biolexicon: '#/gene-structure-genome/biolexicon',
      geneStructure: '#/gene-structure-genome/gene-structure',
      prokaryoticEukaryotic: '#/gene-structure-genome/prokaryotic-eukaryotic',
      visualLab: '#/gene-structure-genome/visual-lab',
      practice: '#/gene-structure-genome/practice',
      practiceResult: '#/gene-structure-genome/practice-result',
      explain: '#/gene-structure-genome/explain',
      checkReflect: '#/gene-structure-genome/check-reflect',
      progress: '#/my-progress/gene-structure-genome'
    },

    compatibility: {
      storageKey: 'biobridge-gene-structure-genome-state',
      legacyStorageKey: 'biobridge-gene-structure-genome-state',
      routePrefix: '#/gene-structure-genome'
    }
  };

  // Export globally
  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_GENE_STRUCTURE_GENOME = TOPIC_PACKAGE;

    // Fail-safe registration into central BioBridgeTopicRegistry
    try {
      if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
        window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
      }
    } catch (err) {
      console.error('[GeneStructureGenome] Failed to register topic package:', err);
    }
  }
})();
