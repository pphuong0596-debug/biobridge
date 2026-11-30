// ==========================================================================
// BIOBRIDGE — STEP 27E67B SGK CONTENT SOURCE PACK
// TOPIC 7: GENE MUTATION (Đột biến gene)
// Source: SGK Sinh học 12 — Bài 4: Đột biến gene (pp. 23–26)
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'geneMutation',
      term: 'Gene mutation',
      termVi: 'Đột biến gene',
      phonetics: '/dʒiːn mjuːˈteɪ.ʃən/',
      slowParts: ['gene', 'mu', 'ta', 'tion'],
      definition: 'A permanent alteration in the nucleotide sequence of a gene, involving one or several nucleotide pairs.',
      definitionVi: 'Những biến đổi vĩnh viễn trong cấu trúc của gene, liên quan đến một hoặc một số cặp nucleotide.',
      exampleEn: 'Gene mutations create new alleles and serve as the primary source of genetic variation in evolution.',
      exampleVi: 'Đột biến gene tạo ra các allele mới và là nguồn nguyên liệu sơ cấp của tiến hóa.',
      misconceptionNote: 'CRITICAL SCIENCE LOCK: Gene mutations alter nucleotides within a gene; do NOT confuse with chromosome structure mutations.',
      misconceptionNoteVi: 'QUY TẮC BẤT BIẾN: Đột biến gene là biến đổi nucleotide bên trong gene; KHÔNG được nhầm lẫn với đột biến cấu trúc nhiễm sắc thể.',
      relatedTerms: ['Point mutation', 'Allele', 'Substitution'],
      visualKey: 'geneMutation'
    },
    {
      id: 'pointMutation',
      term: 'Point mutation',
      termVi: 'Đột biến điểm',
      phonetics: '/pɔɪnt mjuːˈteɪ.ʃən/',
      slowParts: ['point', 'mu', 'ta', 'tion'],
      definition: 'A gene mutation that involves a change in exactly one single nucleotide pair in the DNA sequence.',
      definitionVi: 'Dạng đột biến gene chỉ liên quan đến sự biến đổi ở duy nhất một cặp nucleotide trong trình tự DNA.',
      exampleEn: 'The three classic forms of point mutations are substitution, insertion, and deletion of one base pair.',
      exampleVi: 'Ba dạng đột biến điểm kinh điển là thay thế, thêm và mất một cặp nucleotide.',
      misconceptionNote: 'Point mutation affects exactly one pair; changes involving multiple pairs are multi-site mutations.',
      misconceptionNoteVi: 'Đột biến điểm chỉ xảy ra tại đúng một cặp nucleotide; biến đổi nhiều cặp là đột biến nhiều điểm.',
      relatedTerms: ['Substitution', 'Insertion', 'Deletion'],
      visualKey: 'pointMutation'
    },
    {
      id: 'substitution',
      term: 'Base-pair substitution',
      termVi: 'Thay thế cặp nucleotide',
      phonetics: '/beɪs per ˌsʌb.stəˈtuː.ʃən/',
      slowParts: ['base-pair', 'substitution'],
      definition: 'A point mutation where one nucleotide pair in DNA is replaced by a different nucleotide pair.',
      definitionVi: 'Dạng đột biến điểm trong đó một cặp nucleotide trong DNA được thay bằng một cặp nucleotide khác.',
      exampleEn: 'Replacing an A–T pair with a G–C pair may alter a single codon without shifting the reading frame.',
      exampleVi: 'Thay thế một cặp A–T bằng một cặp G–C có thể làm đổi một codon mà không làm lệch khung đọc.',
      misconceptionNote: 'Substitution affects at most one amino acid (or none due to degeneracy); it does not shift reading frame.',
      misconceptionNoteVi: 'Đột biến thay thế ảnh hưởng tối đa một amino acid (hoặc không đổi do tính thoái hóa); không làm lệch khung đọc.',
      relatedTerms: ['Point mutation', 'Degeneracy', 'Codon'],
      visualKey: 'substitution'
    },
    {
      id: 'insertion',
      term: 'Nucleotide insertion',
      termVi: 'Thêm cặp nucleotide',
      phonetics: '/ˈnuː.kli.ə.taɪd ɪnˈsɝː.ʃən/',
      slowParts: ['nucleotide', 'insertion'],
      definition: 'A mutation where one or several extra nucleotide pairs are inserted into the coding sequence of a gene.',
      definitionVi: 'Dạng đột biến trong đó một hoặc một số cặp nucleotide được chèn thêm vào trình tự mã hóa của gene.',
      exampleEn: 'Inserting a single base pair alters the triplet reading frame downstream from the mutation site.',
      exampleVi: 'Thêm một cặp base duy nhất sẽ làm dịch chuyển khung đọc bộ ba từ vị trí đột biến về sau.',
      misconceptionNote: 'Inserting one base pair causes a frameshift; inserting exactly three bases adds one amino acid without frameshift.',
      misconceptionNoteVi: 'Thêm 1 cặp base gây đột biến lệch khung; thêm đúng 3 cặp base sẽ thêm 1 amino acid mà không làm lệch khung các bộ ba phía sau.',
      relatedTerms: ['Reading frame', 'Deletion', 'Frameshift'],
      visualKey: 'insertion'
    },
    {
      id: 'deletion',
      term: 'Nucleotide deletion',
      termVi: 'Mất cặp nucleotide',
      phonetics: '/ˈnuː.kli.ə.taɪd dɪˈliː.ʃən/',
      slowParts: ['nucleotide', 'deletion'],
      definition: 'A mutation where one or several nucleotide pairs are removed from the gene sequence.',
      definitionVi: 'Dạng đột biến trong đó một hoặc một số cặp nucleotide bị mất đi khỏi trình tự của gene.',
      exampleEn: 'Deleting one base pair shifts the reading frame, altering all subsequent amino acids and often creating premature stop codons.',
      exampleVi: 'Mất một cặp base làm lệch khung đọc, biến đổi toàn bộ các amino acid phía sau và thường tạo codon kết thúc sớm.',
      misconceptionNote: 'Deletion in a gene is not chromosome deletion; gene deletion removes nucleotide pairs inside DNA.',
      misconceptionNoteVi: 'Mất cặp nucleotide trong gene không phải mất đoạn NST; đây là đột biến mất cặp base trong DNA.',
      relatedTerms: ['Insertion', 'Reading frame', 'Point mutation'],
      visualKey: 'deletion'
    },
    {
      id: 'readingFrame',
      term: 'Reading frame',
      termVi: 'Khung đọc',
      phonetics: '/ˈriː.dɪŋ freɪm/',
      slowParts: ['read', 'ing', 'frame'],
      definition: 'The specific grouping of consecutive triplet nucleotides read by the ribosome from the start codon to the stop codon.',
      definitionVi: 'Cách phân nhóm liên tục các bộ ba nucleotide được ribosome đọc từ codon mở đầu đến codon kết thúc.',
      exampleEn: 'Insertions or deletions that are not multiples of three disrupt the open reading frame.',
      exampleVi: 'Đột biến thêm hoặc mất nucleotide không phải bội số của 3 sẽ phá vỡ khung đọc mở.',
      misconceptionNote: 'A frameshift changes every codon downstream, severely altering the resulting protein.',
      misconceptionNoteVi: 'Đột biến lệch khung làm biến đổi mọi codon phía sau, làm thay đổi nghiêm trọng cấu trúc protein.',
      relatedTerms: ['Insertion', 'Deletion', 'Codon'],
      visualKey: 'readingFrame'
    },
    {
      id: 'spontaneousMutation',
      term: 'Spontaneous mutation',
      termVi: 'Đột biến tự phát',
      phonetics: '/spɑːnˈteɪ.ni.əs mjuːˈteɪ.ʃən/',
      slowParts: ['spon', 'ta', 'ne', 'ous', 'mu', 'ta', 'tion'],
      definition: 'A genetic mutation that arises naturally within cells without deliberate exposure to external mutagens.',
      definitionVi: 'Đột biến gene phát sinh một cách tự nhiên trong tế bào mà không cần sự tác động có chủ ý của các tác nhân bên ngoài.',
      exampleEn: 'Spontaneous mutations can arise from baseline DNA replication errors or metabolic byproducts.',
      exampleVi: 'Đột biến tự phát có thể phát sinh do sai sót tự nhiên trong tái bản DNA hoặc các sản phẩm chuyển hóa nội bào.',
      misconceptionNote: 'Even with high-fidelity proofreading enzymes, a small baseline spontaneous mutation rate exists.',
      misconceptionNoteVi: 'Dù enzyme đọc sửa có độ chính xác rất cao, tế bào vẫn luôn tồn tại một tần số đột biến tự phát nhất định.',
      relatedTerms: ['Replication error', 'Mutagen', 'Evolutionary source'],
      visualKey: 'spontaneousMutation'
    },
    {
      id: 'mutagen',
      term: 'Mutagen',
      termVi: 'Tác nhân đột biến',
      phonetics: '/ˈmjuː.t̬ə.dʒən/',
      slowParts: ['mu', 'ta', 'gen'],
      definition: 'Any physical, chemical, or biological agent that significantly increases the frequency of mutation above the spontaneous baseline.',
      definitionVi: 'Bất kỳ tác nhân vật lí, hóa học hay sinh học nào làm gia tăng đáng kể tần số phát sinh đột biến so với mức tự phát.',
      exampleEn: 'Cells exposed to environmental mutagens display higher rates of point mutations.',
      exampleVi: 'Tế bào tiếp xúc với các tác nhân đột biến môi trường sẽ có tần số đột biến điểm cao hơn.',
      misconceptionNote: 'Mutagens increase mutation frequency; they do not dictate which specific gene will mutate.',
      misconceptionNoteVi: 'Tác nhân đột biến làm tăng tần số đột biến; chúng không định hướng chọn lọc gene cụ thể nào sẽ bị đột biến.',
      relatedTerms: ['Physical mutagen', 'Chemical mutagen', 'Biological mutagen'],
      visualKey: 'mutagen'
    },
    {
      id: 'physicalMutagen',
      term: 'Physical mutagen',
      termVi: 'Tác nhân vật lí',
      phonetics: '/ˈfɪz.ɪ.kəl ˈmjuː.t̬ə.dʒən/',
      slowParts: ['phys', 'i', 'cal', 'mu', 'ta', 'gen'],
      definition: 'Radiation forms such as ultraviolet (UV) light, X-rays, and gamma rays that cause DNA damage such as pyrimidine dimers.',
      definitionVi: 'Các dạng bức xạ như tia tử ngoại (UV), tia X và tia gamma gây tổn thương DNA, ví dụ làm hai thymine kế nhau liên kết tạo dimer.',
      exampleEn: 'UV radiation commonly causes adjacent thymine bases on the same strand to form covalent dimers.',
      exampleVi: 'Bức xạ UV thường làm hai gốc thymine kế nhau trên cùng một mạch gắn với nhau thành dimer thymine.',
      misconceptionNote: 'UV light penetrates skin surfaces; deeper ionizing radiation like X-rays penetrates body tissues.',
      misconceptionNoteVi: 'Tia UV chủ yếu tác động bề mặt; các bức xạ ion hóa như tia X có khả năng xuyên sâu vào mô.',
      relatedTerms: ['Mutagen', 'Chemical mutagen'],
      visualKey: 'physicalMutagen'
    },
    {
      id: 'chemicalMutagen',
      term: 'Chemical mutagen',
      termVi: 'Tác nhân hóa học',
      phonetics: '/ˈkem.ɪ.kəl ˈmjuː.t̬ə.dʒən/',
      slowParts: ['chem', 'i', 'cal', 'mu', 'ta', 'gen'],
      definition: 'Chemical compounds such as base analogs (5-BU), alkylating agents (EMS), and intercalating agents (acridine) that induce nucleotide alterations.',
      definitionVi: 'Các hợp chất hóa học như chất đồng đẳng của base (5-BU), chất alkyl hóa (EMS) và chất chèn acridine gây biến đổi nucleotide.',
      exampleEn: 'Chemical mutagens can substitute for normal bases or intercalate into the DNA helix.',
      exampleVi: 'Các tác nhân hóa học có thể thay thế base tự nhiên hoặc chèn vào giữa chuỗi xoắn kép DNA.',
      misconceptionNote: 'Different chemical mutagens induce distinct types of mutations (e.g. 5-BU causes substitutions; acridine causes insertions/deletions).',
      misconceptionNoteVi: 'Các tác nhân hóa học khác nhau gây ra các dạng đột biến khác nhau (5-BU gây thay thế; acridine gây thêm/mất).',
      relatedTerms: ['5-bromouracil', 'Mutagen', 'Substitution'],
      visualKey: 'chemicalMutagen'
    },
    {
      id: 'biologicalMutagen',
      term: 'Biological mutagen',
      termVi: 'Tác nhân sinh học',
      phonetics: '/ˌbaɪ.əˈlɑː.dʒɪ.kəl ˈmjuː.t̬ə.dʒən/',
      slowParts: ['bi', 'o', 'log', 'i', 'cal', 'mu', 'ta', 'gen'],
      definition: 'Biological entities such as certain viruses (e.g., HPV, retroviruses) whose genomic integration into host DNA disrupts normal genes.',
      definitionVi: 'Các thực thể sinh học như một số loại virus (như HPV, retrovirus) có khả năng cài xen hệ gene vào DNA vật chủ làm rối loạn gene.',
      exampleEn: 'Viral integration into a host chromosome can cause insertional mutagenesis.',
      exampleVi: 'Sự cài xen của virus vào nhiễm sắc thể vật chủ có thể gây đột biến do chèn đoạn.',
      misconceptionNote: 'Viruses can induce gene mutations as well as chromosomal rearrangements depending on integration site.',
      misconceptionNoteVi: 'Virus có thể gây đột biến gene hoặc tái cấu trúc nhiễm sắc thể tùy vào vị trí cài xen.',
      relatedTerms: ['Mutagen', 'Insertion'],
      visualKey: 'biologicalMutagen'
    },
    {
      id: '5BU',
      term: '5-Bromouracil (5-BU)',
      termVi: '5-Bromouracil (5-BU)',
      phonetics: '/faɪv ˌbroʊ.moʊˈjʊr.ə.sɪl/',
      slowParts: ['5', 'bro', 'mo', 'u', 'ra', 'cil'],
      definition: 'A chemical thymine base analog that pairs with adenine in its keto form but shifts into an enol form that pairs with guanine, inducing A–T → G–C substitutions.',
      definitionVi: 'Chất đồng đẳng của thymine có khả năng bắt cặp với adenine ở dạng thường, nhưng ở dạng hiếm lại bắt cặp với guanine, dẫn đến đột biến thay thế A–T thành G–C qua 3 lần nhân đôi.',
      exampleEn: 'SGK explicitly details how 5-BU causes A–T to G–C base pair substitutions through successive rounds of DNA replication.',
      exampleVi: 'SGK phân tích chi tiết cơ chế 5-BU làm thay thế cặp A–T bằng cặp G–C qua các chu kỳ nhân đôi DNA liên tiếp.',
      misconceptionNote: '5-BU causes a specific base-pair substitution; it does NOT cause deletion or frameshift.',
      misconceptionNoteVi: '5-BU gây ra đột biến thay thế cặp base đặc hiệu; nó KHÔNG gây ra đột biến mất cặp hay lệch khung.',
      relatedTerms: ['Chemical mutagen', 'Substitution', 'Replication error'],
      visualKey: '5BU'
    },
    {
      id: 'replicationError',
      term: 'Replication error',
      termVi: 'Sai sót trong tái bản DNA',
      phonetics: '/ˌrep.lɪˈkeɪ.ʃən ˈer.ɚ/',
      slowParts: ['rep', 'li', 'ca', 'tion', 'er', 'ror'],
      definition: 'The misincorporation of non-complementary nucleotides during DNA synthesis, often caused by temporary tautomeric shifts of nitrogenous bases.',
      definitionVi: 'Sự bắt cặp nhầm nucleotide không bổ sung trong quá trình tổng hợp DNA, thường do các base nitơ tồn tại ở dạng đồng phân hiếm (tautomer).',
      exampleEn: 'A rare tautomeric form of adenine pairs with cytosine instead of thymine, leading to an eventual A–T → G–C transition.',
      exampleVi: 'Dạng hiếm của adenine bắt cặp nhầm với cytosine thay vì thymine, dẫn đến thay thế cặp A–T thành G–C sau nhân đôi.',
      misconceptionNote: 'DNA Polymerase proofreading corrects >99% of errors, but rare uncorrected mistakes become mutations.',
      misconceptionNoteVi: 'Hoạt tính đọc sửa của DNA polymerase khắc phục >99% sai sót, nhưng số ít lỗi còn sót lại sẽ trở thành đột biến.',
      relatedTerms: ['Spontaneous mutation', 'Point mutation', 'DNA polymerase'],
      visualKey: 'replicationError'
    },
    {
      id: 'allele',
      term: 'Allele',
      termVi: 'Allele',
      phonetics: '/əˈliːl/',
      slowParts: ['al', 'lele'],
      definition: 'Any of the alternative versions of a gene that account for variations in inherited characters, produced primarily by gene mutations.',
      definitionVi: 'Các trạng thái biểu hiện khác nhau của cùng một gene quy định tính trạng, được tạo ra chủ yếu thông qua đột biến gene.',
      exampleEn: 'A point mutation in the normal allele creates a mutant allele that may produce an altered protein product.',
      exampleVi: 'Đột biến điểm ở allele bình thường tạo ra một allele đột biến có thể tạo ra sản phẩm protein biến đổi.',
      misconceptionNote: 'Alleles occupy the exact same locus on homologous chromosomes.',
      misconceptionNoteVi: 'Các allele của cùng một gene luôn nằm ở cùng một locus trên cặp nhiễm sắc thể tương đồng.',
      relatedTerms: ['Gene mutation', 'Genotype', 'Locus'],
      visualKey: 'allele'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'gene-mutation',
    title: 'Gene Mutation',
    titleVi: 'Đột biến gene',
    storageKey: 'biobridge-gene-mutation-state',
    estimatedDurationMinutes: 35,
    accentColor: '#F97316',
    catalogStatus: 'available',
    status: 'active',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 4: Đột biến gene',
      pdfPages: '25–28',
      printedPages: '23–26',
      coreOnly: true
    },
    metadata: {
      id: 'gene-mutation',
      title: 'Gene Mutation',
      titleVi: 'Đột biến gene',
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      domainVi: 'Di truyền phân tử',
      order: 7,
      status: 'active',
      catalogStatus: 'available',
      estimatedMinutes: 35,
      coreTermCount: 14,
      totalStages: 8,
      storageKey: 'biobridge-gene-mutation-state'
    },

    scienceGuardrails: {
      scope: 'point_mutations_single_pair',
      categories: ['substitution', 'insertion', 'deletion'],
      excludes: ['chromosomal_aberrations', 'polyploidy']
    },

    overview: {
      tagline: 'Understand how point mutations arise, alter codons and reading frames, and drive evolution.',
      taglineVi: 'Khám phá cơ chế phát sinh đột biến điểm, biến đổi codon và khung đọc, cùng vai trò trong tiến hóa.',
      description: 'Explore the molecular basis of point mutations (substitution, insertion, deletion), distinguish spontaneous errors from mutagens like 5-BU, and assess phenotypic consequences.',
      descriptionVi: 'Tìm hiểu cơ sở phân tử của đột biến điểm (thay thế, thêm, mất cặp base), phân biệt sai sót tự phát với tác nhân đột biến như 5-BU và đánh giá hậu quả kiểu hình.',
      keyQuestion: 'How can changing only one nucleotide pair alter a gene product or have no visible effect at all?',
      keyQuestionVi: 'Bằng cách nào chỉ biến đổi một cặp nucleotide duy nhất lại có thể làm thay đổi sản phẩm của gene hoặc hoàn toàn không gây ảnh hưởng gì?'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', shortTitle: 'Discover', titleVi: 'Khám phá', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 3, progressOnComplete: 9, route: '#/gene-mutation/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', shortTitle: 'BioLexicon', titleVi: 'Từ vựng cốt lõi', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 8, progressOnComplete: 23, route: '#/gene-mutation/biolexicon' },
      { id: 'mutationTypes', order: 3, title: 'Types of Gene Mutation', shortTitle: 'Types', titleVi: 'Các dạng đột biến', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 14, progressOnComplete: 40, route: '#/gene-mutation/types' },
      { id: 'causesRoles', order: 4, title: 'Causes, Mechanisms & Roles', shortTitle: 'Mechanisms', titleVi: 'Nguyên nhân & Vai trò', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 20, progressOnComplete: 55, route: '#/gene-mutation/mechanisms' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', shortTitle: 'Lab', titleVi: 'Phòng thí nghiệm ảo', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 26, progressOnComplete: 71, route: '#/gene-mutation/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', shortTitle: 'Practice', titleVi: 'Luyện tập & Thử thách', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 31, progressOnComplete: 85, route: '#/gene-mutation/practice' },
      { id: 'explain', order: 7, title: 'Explain', shortTitle: 'Explain', titleVi: 'Giải thích khoa học', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 34, progressOnComplete: 94, route: '#/gene-mutation/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', shortTitle: 'Check & Reflect', titleVi: 'Kiểm tra & Phản chiếu', duration: 2, minutes: 2, timeEstimate: '2 min', cumulativeMinutes: 35, progressOnComplete: 100, route: '#/gene-mutation/check-reflect' }
    ],

    discover: {
      title: 'Precision & Variation: When DNA Code Changes',
      titleVi: 'Độ chính xác & Biến dị: Khi mã DNA biến đổi',
      drivingQuestion: 'How can changing only one nucleotide pair alter a gene product or have no visible effect at all?',
      drivingQuestionVi: 'Bằng cách nào chỉ thay đổi một cặp nucleotide có thể làm biến đổi sản phẩm của gene hoặc hoàn toàn không gây biểu hiện nào?',
      keyIdea: 'Gene mutations are permanent changes in the nucleotide sequence of DNA, altering one base pair (point mutations) or multiple bases to generate new alleles.',
      keyIdeaVi: 'Đột biến gene là những biến đổi vĩnh viễn trong cấu trúc của gene, xảy ra tại một cặp base (đột biến điểm) hoặc nhiều cặp base tạo nên các alen mới.',
      scienceSentence: {
        prompt: 'A single base-pair insertion or deletion causes a frameshift mutation because [blank].',
        promptVi: 'Đột biến thêm hoặc mất một cặp base gây ra đột biến dịch khung bởi vì [khoảng trống].',
        example: 'it alters the reading frame of all subsequent codons down the mRNA sequence.',
        exampleVi: 'làm thay đổi khung đọc của toàn bộ các codon phía sau trên phân tử mRNA'
      },
      learningProfile: [
        { labelEn: 'Point Mutations', labelVi: 'Đột biến điểm: Thay thế, thêm, mất', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'Mutagens & Tautomers', labelVi: 'Tác nhân gây đột biến & Base hiếm', type: 'ready', status: 'Ready' },
        { labelEn: 'Frameshift & Consequences', labelVi: 'Dịch khung & Hậu quả kiểu hình', type: 'explore', status: 'Needs exploration' }
      ],
      startingPoint: {
        en: 'You already know how genetic information is encoded and expressed. Next, build the vocabulary to explore how nucleotide alterations arise and affect polypeptide products.',
        vi: 'Bạn đã biết cách thông tin di truyền được mã hóa và biểu hiện. Tiếp theo, hãy xây dựng vốn từ vựng để khám phá cơ chế phát sinh biến đổi nucleotide và ảnh hưởng của chúng lên sản phẩm polypeptide.'
      },
      questions: [
        {
          id: 'q1',
          question: 'What defines a point mutation in molecular biology?',
          questionVi: 'Định nghĩa nào đúng về đột biến điểm trong sinh học phân tử?',
          options: [
            { id: 'a', text: 'A change involving exactly one single nucleotide pair in a gene', textVi: 'Biến đổi liên quan đến đúng một cặp nucleotide trong gene' },
            { id: 'b', text: 'Loss of an entire chromosome arm', textVi: 'Mất toàn bộ một cánh nhiễm sắc thể' },
            { id: 'c', text: 'Duplication of the entire genome', textVi: 'Nhân đôi toàn bộ hệ gene' },
            { id: 'd', text: 'Reversal of an entire operon', textVi: 'Đảo chiều toàn bộ một operon' }
          ],
          correctOptionId: 'a',
          explanation: 'A point mutation is defined as a mutation involving alteration, insertion, or deletion of a single nucleotide pair.',
          explanationVi: 'Đột biến điểm được định nghĩa là biến đổi liên quan đến sự thay thế, thêm hoặc mất duy nhất một cặp nucleotide trong gene.'
        },
        {
          id: 'q2',
          question: 'Which of the following is a classic form of point mutation?',
          questionVi: 'Dạng nào sau đây là một dạng đột biến điểm kinh điển?',
          options: [
            { id: 'a', text: 'Translocation between two non-homologous chromosomes', textVi: 'Chuyển đoạn giữa hai nhiễm sắc thể không tương đồng' },
            { id: 'b', text: 'Trisomy 21 (Down syndrome chromosome aberration)', textVi: 'Thể ba nhiễm sắc thể 21 (đột biến số lượng NST)' },
            { id: 'c', text: 'Substitution of one nucleotide pair', textVi: 'Thay thế một cặp nucleotide' },
            { id: 'd', text: 'Polyploidization (genome duplication)', textVi: 'Đa bội hóa (tăng toàn bộ hệ gene)' }
          ],
          correctOptionId: 'c',
          explanation: 'Substitution of one nucleotide pair is a point mutation. Translocation, trisomy, and polyploidy are chromosomal mutations.',
          explanationVi: 'Thay thế một cặp nucleotide là đột biến điểm. Chuyển đoạn, thể ba và đa bội hóa là các dạng đột biến nhiễm sắc thể.'
        },
        {
          id: 'q3',
          question: 'Why does inserting or deleting a single nucleotide pair usually have a more severe effect than substituting one pair?',
          questionVi: 'Tại sao thêm hoặc mất một cặp nucleotide thường gây hậu quả nghiêm trọng hơn thay thế một cặp?',
          options: [
            { id: 'a', text: 'It breaks the entire DNA strand in half', textVi: 'Nó làm gãy đôi toàn bộ phân tử DNA' },
            { id: 'b', text: 'It shifts the triplet reading frame, altering all downstream codons', textVi: 'Nó làm dịch chuyển khung đọc bộ ba, làm thay đổi toàn bộ các codon phía sau' },
            { id: 'c', text: 'It completely stops DNA replication forever', textVi: 'Nó dừng vĩnh viễn quá trình tái bản DNA' },
            { id: 'd', text: 'It turns RNA into protein directly without ribosome', textVi: 'Nó biến RNA thành protein trực tiếp không cần ribosome' }
          ],
          correctOptionId: 'b',
          explanation: 'Because mRNA is read consecutively in triplets, adding or removing a base pair shifts the reading frame, modifying every downstream amino acid.',
          explanationVi: 'Do mRNA được đọc liên tục theo từng bộ ba, thêm hoặc mất 1 base làm lệch khung đọc, biến đổi toàn bộ trình tự amino acid phía sau.'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS
    },

    visualLab: {
      title: 'Point Mutation Builder',
      titleVi: 'Mô phỏng xây dựng đột biến điểm',
      missions: [
        { id: 'm1', title: 'Assemble Reference Gene Segment', titleVi: 'Xây dựng đoạn gene chuẩn', instruction: 'Construct a normal 15-base-pair gene segment and transcribe it to mRNA.' },
        { id: 'm2', title: 'Induce Base Substitution', titleVi: 'Gây đột biến thay thế cặp base', instruction: 'Replace one A–T pair with G–C; examine codon change and observe whether amino acid changes.' },
        { id: 'm3', title: 'Induce Nucleotide Insertion', titleVi: 'Gây đột biến thêm cặp nucleotide', instruction: 'Insert a G–C pair into codon 2; observe the reading-frame shift across downstream codons.' },
        { id: 'm4', title: 'Induce Nucleotide Deletion', titleVi: 'Gây đột biến mất cặp nucleotide', instruction: 'Delete one base pair and trace the resulting premature stop codon.' },
        { id: 'm5', title: 'Simulate 5-BU Mechanism', titleVi: 'Mô phỏng cơ chế tác động của 5-BU', instruction: 'Incorporate 5-BU during DNA replication; follow 3 replication cycles leading to A–T → G–C.' },
        { id: 'm6', title: 'Evaluate Biological Consequences', titleVi: 'Đánh giá hậu quả sinh học', instruction: 'Classify mutations into neutral, harmful, or beneficial contexts based on protein folding.' }
      ]
    },

    practice: {
      activities: [
        { id: 'mutationClassifier', type: 'classification', category: 'core', core: true, title: 'Mutation Type Classifier', titleVi: 'Phân loại dạng đột biến', description: 'Classify DNA sequence changes into substitution, insertion, and deletion.', descriptionVi: 'Phân loại các biến đổi trình tự DNA thành thay thế, thêm và mất cặp nucleotide.' },
        { id: 'beforeAfterSequence', type: 'sequence-analysis', category: 'core', core: true, title: 'Before & After Sequences', titleVi: 'Đối chiếu trình tự trước và sau', description: 'Compare wild-type and mutant DNA and deduce the exact mRNA and polypeptide changes.', descriptionVi: 'Đối chiếu DNA gốc và đột biến để suy ra thay đổi trên mRNA và chuỗi polypeptide.' },
        { id: 'readingFrameReasoning', type: 'reasoning', category: 'core', core: true, title: 'Reading-Frame Reasoning', titleVi: 'Lập luận về khung đọc', description: 'Determine whether a mutation causes a frameshift or in-frame alteration.', descriptionVi: 'Xác định đột biến gây lệch khung đọc hay giữ nguyên khung đọc bộ ba.' },
        { id: 'mutagenDetective', type: 'matching', category: 'challenge', title: 'Mutagen Detective', titleVi: 'Thử thách tác nhân đột biến', description: 'Match physical (UV), chemical (5-BU), and biological mutagens with their mechanisms.', descriptionVi: 'Ghép tác nhân vật lí (UV), hóa học (5-BU) và sinh học với cơ chế tác động tương ứng.' },
        { id: 'spotMutationError', type: 'error-detection', category: 'challenge', title: 'Spot the Mutation Claim Error', titleVi: 'Phát hiện nhận định sai', description: 'Detect misconceptions such as confusing gene mutations with chromosomal aberrations.', descriptionVi: 'Phát hiện nhận định sai như nhầm lẫn đột biến gene với đột biến nhiễm sắc thể.' },
        { id: 'mistakeReview', type: 'adaptive-review', category: 'adaptive', title: 'Adaptive Mistake Review', titleVi: 'Ôn tập lỗi sai thích ứng', description: 'Solidify understanding of point mutations, frameshifts, and evolutionary roles.', descriptionVi: 'Củng cố kiến thức về đột biến điểm, lệch khung đọc và vai trò tiến hóa.' }
      ]
    },

    explain: {
      prompt: 'Explain the three types of point mutations, describe how mutagens such as 5-BU induce alterations, and discuss the biological consequences of gene mutations.',
      promptVi: 'Hãy giải thích 3 dạng đột biến điểm, trình bày cơ chế gây đột biến của tác nhân hóa học như 5-BU và phân tích hậu quả sinh học của đột biến gene.',
      rubric: [
        { id: 'r1', text: 'Defines point mutation as change in one single nucleotide pair', textVi: 'Định nghĩa đúng đột biến điểm là biến đổi ở duy nhất 1 cặp nucleotide' },
        { id: 'r2', text: 'Distinguishes substitution, insertion, and deletion of a base pair', textVi: 'Phân biệt rõ 3 dạng: thay thế, thêm và mất 1 cặp nucleotide' },
        { id: 'r3', text: 'Explains frameshift caused by insertion/deletion versus localized effect of substitution', textVi: 'Giải thích hiện tượng lệch khung do thêm/mất so với tác động cục bộ của thay thế' },
        { id: 'r4', text: 'Describes the mechanism of 5-BU leading to A–T → G–C substitution through replication cycles', textVi: 'Mô tả đúng cơ chế 5-BU dẫn đến thay thế A–T thành G–C qua các lần nhân đôi' },
        { id: 'r5', text: 'Discusses biological roles: neutral, harmful, or beneficial depending on environmental context', textVi: 'Nêu rõ hậu quả sinh học: có hại, trung tính hoặc có lợi tùy thuộc vào môi trường' }
      ]
    },

    checkReflect: {
      questions: [
        {
          id: 'q1',
          question: 'What is the defining characteristic of a point mutation in DNA?',
          questionVi: 'Đặc điểm định nghĩa của một đột biến điểm trong DNA là gì?',
          options: [
            { id: 'a', text: 'It affects exactly one single nucleotide pair', textVi: 'Nó chỉ xảy ra ở duy nhất một cặp nucleotide' },
            { id: 'b', text: 'It alters thousands of base pairs simultaneously', textVi: 'Nó làm biến đổi hàng nghìn cặp base cùng lúc' },
            { id: 'c', text: 'It changes the chromosome number', textVi: 'Nó làm thay đổi số lượng nhiễm sắc thể' },
            { id: 'd', text: 'It only occurs in viral genomes', textVi: 'Nó chỉ xảy ra ở hệ gene của virus' }
          ],
          correctOptionId: 'a',
          explanation: 'Point mutations are localized changes confined to exactly one nucleotide pair in the genetic sequence.'
        },
        {
          id: 'q2',
          question: 'Which type of point mutation is most likely to alter the reading frame of a gene?',
          questionVi: 'Dạng đột biến điểm nào có khả năng cao nhất làm thay đổi khung đọc của gene?',
          options: [
            { id: 'a', text: 'Substitution of one nucleotide pair without indel', textVi: 'Thay thế một cặp nucleotide mà không thêm/mất' },
            { id: 'b', text: 'A silent codon substitution', textVi: 'Đột biến thay thế đồng nghĩa' },
            { id: 'c', text: 'Insertion or deletion of one nucleotide pair', textVi: 'Thêm hoặc mất một cặp nucleotide' },
            { id: 'd', text: 'Duplication of the entire chromosome', textVi: 'Lặp toàn bộ nhiễm sắc thể' }
          ],
          correctOptionId: 'c',
          explanation: 'Because triplets are read consecutively in groups of 3, inserting or deleting one base shifts the reading frame for all subsequent codons.'
        },
        {
          id: 'q3',
          question: 'Through what molecular mechanism does 5-bromouracil (5-BU) induce gene mutations?',
          questionVi: '5-bromouracil (5-BU) gây đột biến gene thông qua cơ chế phân tử nào?',
          options: [
            { id: 'a', text: 'It cuts the phosphodiester backbone of both strands', textVi: 'Cắt đứt khung phosphodiester của cả hai mạch DNA' },
            { id: 'b', text: 'It breaks the spindle fibers during anaphase', textVi: 'Làm đứt thoi vô sắc trong kì sau' },
            { id: 'c', text: 'It prevents tRNA from loading amino acids', textVi: 'Ngăn không cho tRNA gắn amino acid' },
            { id: 'd', text: 'It acts as a thymine analog that pairs with guanine in its rare form, causing A–T → G–C substitution', textVi: 'Đóng vai trò là chất đồng đẳng thymine bắt cặp nhầm với guanine ở dạng hiếm, gây thay thế A–T thành G–C' }
          ],
          correctOptionId: 'd',
          explanation: '5-BU is an analog of thymine; through tautomeric shifts and successive replication cycles, it causes an A–T to G–C substitution.'
        },
        {
          id: 'q4',
          question: 'Why are not all base-pair substitution mutations harmful to an organism?',
          questionVi: 'Tại sao không phải mọi đột biến thay thế cặp base đều gây hại cho sinh vật?',
          options: [
            { id: 'a', text: 'Because DNA is never translated into protein', textVi: 'Vì DNA không bao giờ được dịch mã thành protein' },
            { id: 'b', text: 'Due to genetic code degeneracy, a changed codon may still code for the identical amino acid', textVi: 'Do tính thoái hóa của mã di truyền, codon biến đổi có thể vẫn mã hóa cùng một loại amino acid' },
            { id: 'c', text: 'Because ribosomes automatically repair all mutations', textVi: 'Vì ribosome tự động sửa chữa mọi đột biến' },
            { id: 'd', text: 'Because mutations only happen in non-living cells', textVi: 'Vì đột biến chỉ xảy ra ở tế bào không sống' }
          ],
          correctOptionId: 'b',
          explanation: 'Because several codons can encode the same amino acid (degeneracy), silent substitutions leave the polypeptide sequence unaltered.'
        },
        {
          id: 'q5',
          question: 'What is the primary evolutionary role of gene mutations in nature?',
          questionVi: 'Vai trò tiến hóa quan trọng nhất của đột biến gene trong tự nhiên là gì?',
          options: [
            { id: 'a', text: 'They ensure that all individuals in a population are genetically identical', textVi: 'Đảm bảo mọi cá thể trong quần thể giống hệt nhau về di truyền' },
            { id: 'b', text: 'They protect organisms from all environmental changes', textVi: 'Bảo vệ sinh vật khỏi mọi biến đổi môi trường' },
            { id: 'c', text: 'They generate new alleles, providing primary raw material for natural selection', textVi: 'Tạo ra các allele mới, cung cấp nguồn nguyên liệu sơ cấp cho chọn lọc tự nhiên' },
            { id: 'd', text: 'They immediately cause speciation in one generation', textVi: 'Ngay lập tức tạo thành loài mới chỉ sau một thế hệ' }
          ],
          correctOptionId: 'c',
          explanation: 'Gene mutations are the ultimate origin of new alleles, creating the genetic diversity necessary for adaptation and evolution.'
        }
      ]
    },

    routes: {
      discover: '#/gene-mutation/discover',
      biolexicon: '#/gene-mutation/biolexicon',
      types: '#/gene-mutation/types',
      mechanisms: '#/gene-mutation/mechanisms',
      visualLab: '#/gene-mutation/visual-lab',
      practice: '#/gene-mutation/practice',
      practiceResult: '#/gene-mutation/practice-result',
      explain: '#/gene-mutation/explain',
      checkReflect: '#/gene-mutation/check-reflect',
      progress: '#/my-progress/gene-mutation'
    },

    compatibility: {
      storageKey: 'biobridge-gene-mutation-state',
      legacyStorageKey: 'biobridge-gene-mutation-state',
      routePrefix: '#/gene-mutation'
    }
  };

  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_GENE_MUTATION = TOPIC_PACKAGE;
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
      window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
    }
  }
})();
