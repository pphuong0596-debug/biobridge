// ==========================================================================
// BIOBRIDGE — STEP 27E67B SGK CONTENT SOURCE PACK
// TOPIC 8: CHROMOSOME (Nhiễm sắc thể)
// Source: SGK Sinh học 12 — Bài 7: Cấu trúc và chức năng của nhiễm sắc thể (pp. 36–39)
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'chromosome',
      term: 'Chromosome',
      termVi: 'Nhiễm sắc thể',
      phonetics: '/ˈkroʊ.mə.soʊm/',
      slowParts: ['chro', 'mo', 'some'],
      definition: 'A cellular structure composed of DNA tightly bound to histone proteins that carries, preserves, and transmits genetic information in eukaryotic cells.',
      definitionVi: 'Cấu trúc nội bào cấu tạo từ phân tử DNA liên kết chặt chẽ với các protein histone, có chức năng lưu giữ, bảo quản và truyền đạt thông tin di truyền ở sinh vật nhân thực.',
      exampleEn: 'Each eukaryotic chromosome contains a single, very long double-stranded DNA molecule compacted by proteins.',
      exampleVi: 'Mỗi nhiễm sắc thể nhân thực chứa một phân tử DNA xoắn kép rất dài được cuộn chặt bởi các protein.',
      misconceptionNote: 'CRITICAL SCIENCE LOCK: Chromosomes exist in decondensed chromatin state during interphase and condense fully during cell division.',
      misconceptionNoteVi: 'QUY TẮC BẤT BIẾN: Nhiễm sắc thể tồn tại ở dạng sợi nhiễm sắc dãn xoắn ở kì trung gian và chỉ đóng xoắn tối đa khi bước vào phân bào.',
      relatedTerms: ['Chromatin', 'Nucleosome', 'Centromere'],
      visualKey: 'chromosome'
    },
    {
      id: 'chromatin',
      term: 'Chromatin',
      termVi: 'Chất nhiễm sắc',
      phonetics: '/ˈkroʊ.mə.t̬ɪn/',
      slowParts: ['chro', 'ma', 'tin'],
      definition: 'The complex of genomic DNA and histone proteins that forms the chromosome material inside the interphase eukaryotic nucleus.',
      definitionVi: 'Phức hệ gồm phân tử DNA và các protein histone tạo nên chất liệu của nhiễm sắc thể bên trong nhân tế bào ở kì trung gian.',
      exampleEn: 'Decondensed chromatin allows RNA polymerase access to genes for transcription during interphase.',
      exampleVi: 'Chất nhiễm sắc ở trạng thái dãn xoắn cho phép RNA polymerase tiếp cận các gene để phiên mã trong kì trung gian.',
      misconceptionNote: 'Chromatin and chromosome are different structural compaction states of the exact same DNA-protein material.',
      misconceptionNoteVi: 'Chất nhiễm sắc và nhiễm sắc thể là các mức độ đóng xoắn khác nhau của cùng một phức hệ DNA và protein.',
      relatedTerms: ['Chromosome', 'Nucleosome', 'Histone'],
      visualKey: 'chromatin'
    },
    {
      id: 'nucleosome',
      term: 'Nucleosome',
      termVi: 'Nucleosome',
      phonetics: '/ˈnuː.kliː.ə.soʊm/',
      slowParts: ['nu', 'cle', 'o', 'some'],
      definition: 'The fundamental structural subunit of chromatin, consisting of approximately 146 base pairs of DNA wrapped ~1.65 times around an octamer of core histone proteins.',
      definitionVi: 'Đơn vị cấu trúc cơ bản của chất nhiễm sắc, gồm đoạn DNA dài khoảng 146 cặp nucleotide quấn quanh khối cầu gồm 8 phân tử histone (khoảng 1¾ vòng).',
      exampleEn: 'Under the electron microscope, interphase chromatin resembles beads on a string, where each bead is a nucleosome.',
      exampleVi: 'Dưới kính hiển vi điện tử, sợi nhiễm sắc trông giống như chuỗi hạt ngọc, trong đó mỗi hạt là một nucleosome.',
      misconceptionNote: 'A nucleosome is a DNA-protein complex, not an organelle or a single protein.',
      misconceptionNoteVi: 'Nucleosome là phức hợp DNA-protein, không phải bào quan hay một protein đơn lẻ.',
      relatedTerms: ['Histone octamer', 'Linker DNA', 'Chromatin fiber'],
      visualKey: 'nucleosome'
    },
    {
      id: 'histone',
      term: 'Histone protein',
      termVi: 'Protein histone',
      phonetics: '/ˈhɪs.toʊn ˈproʊ.tiːn/',
      slowParts: ['his', 'tone', 'pro', 'tein'],
      definition: 'Small, basic, positively charged proteins rich in lysine and arginine that bind tightly to the negatively charged phosphate backbone of DNA.',
      definitionVi: 'Các protein nhỏ mang tính kiềm, tích điện dương giàu lysine và arginine liên kết chặt chẽ với khung đường-phosphate tích điện âm của DNA.',
      exampleEn: 'Core histones (H2A, H2B, H3, H4) assemble into octamers around which genomic DNA winds.',
      exampleVi: 'Các protein histone lõi (H2A, H2B, H3, H4) liên kết tạo thành khối bát tử mà quanh đó phân tử DNA cuộn chặt.',
      misconceptionNote: 'Histones do not carry genetic codes; their primary role is structural packaging and regulation.',
      misconceptionNoteVi: 'Histone không mang mã di truyền; vai trò chính của chúng là đóng gói cấu trúc và điều hòa biểu hiện.',
      relatedTerms: ['Histone octamer', 'Nucleosome', 'DNA packaging'],
      visualKey: 'histone'
    },
    {
      id: 'histoneOctamer',
      term: 'Histone octamer',
      termVi: 'Khối tám histone (Bát tử histone)',
      phonetics: '/ˈhɪs.toʊn ɑːkˈtæm.ɚ/',
      slowParts: ['his', 'tone', 'oc', 'ta', 'mer'],
      definition: 'The protein core of a nucleosome comprising two copies each of four core histones: H2A, H2B, H3, and H4.',
      definitionVi: 'Khối lõi protein của nucleosome gồm hai phân tử của mỗi loại trong số 4 histone lõi: H2A, H2B, H3 và H4.',
      exampleEn: 'The double helix winds around the cylindrical histone octamer to form the nucleosome core particle.',
      exampleVi: 'Phân tử xoắn kép quấn quanh khối trụ tám histone để tạo thành phần lõi của nucleosome.',
      misconceptionNote: 'The octamer contains 8 histone molecules of 4 distinct types, not 8 different types of histones.',
      misconceptionNoteVi: 'Khối tám gồm 8 phân tử thuộc 4 loại histone khác nhau (mỗi loại 2 phân tử), không phải 8 loại khác nhau.',
      relatedTerms: ['Histone', 'Nucleosome', 'Linker DNA'],
      visualKey: 'histoneOctamer'
    },
    {
      id: 'linkerDNA',
      term: 'Linker DNA',
      termVi: 'Đoạn DNA nối',
      phonetics: '/ˈlɪŋ.kɚ ˌdiː.enˈeɪ/',
      slowParts: ['link', 'er', 'DNA'],
      definition: 'The stretch of double-stranded DNA between two adjacent nucleosomes, typically associated with histone H1.',
      definitionVi: 'Đoạn DNA xoắn kép nối giữa hai nucleosome kế tiếp nhau trong chuỗi sợi nhiễm sắc, thường liên kết với histone H1.',
      exampleEn: 'Linker DNA segments allow chromatin to flex and coil into higher-order fibers.',
      exampleVi: 'Các đoạn DNA nối giúp chuỗi nucleosome có thể uốn dẻo và đóng xoắn thành các mức cấu trúc cao hơn.',
      misconceptionNote: 'Linker DNA is continuous with nucleosomal DNA; the DNA strand itself is not cut.',
      misconceptionNoteVi: 'DNA nối là sự nối tiếp liên tục của mạch DNA, phân tử DNA không hề bị đứt rời giữa các nucleosome.',
      relatedTerms: ['Nucleosome', 'Chromatin fiber'],
      visualKey: 'linkerDNA'
    },
    {
      id: 'chromatinFiber',
      term: 'Chromatin fiber',
      termVi: 'Sợi nhiễm sắc',
      phonetics: '/ˈkroʊ.mə.t̬ɪn ˈfaɪ.bɚ/',
      slowParts: ['chro', 'ma', 'tin', 'fi', 'ber'],
      definition: 'The structural fiber produced when the nucleosome chain (~10 nm) folds into loops organized by condensin proteins, forming higher-order chromatin structure.',
      definitionVi: 'Sợi cấu trúc hình thành khi chuỗi nucleosome (~10 nm) cuộn gập thành các quai nhờ protein condensin, tạo nên cấu trúc chất nhiễm sắc có tổ chức cao.',
      exampleEn: 'The chromatin fiber condenses progressively as the cell prepares for nuclear division.',
      exampleVi: 'Sợi nhiễm sắc co xoắn từng mức khi tế bào chuẩn bị bước vào phân chia nhân.',
      misconceptionNote: 'The ~10 nm fiber is the basic nucleosome chain; higher-order coiling requires scaffold proteins.',
      misconceptionNoteVi: 'Sợi ~10 nm là chuỗi nucleosome cơ bản; việc cuộn xoắn mức cao hơn cần sự tham gia của các protein khung.',
      relatedTerms: ['Condensin', 'Chromosome scaffold', 'Nucleosome'],
      visualKey: 'chromatinFiber'
    },
    {
      id: 'condensin',
      term: 'Condensin',
      termVi: 'Condensin (Protein đóng xoắn)',
      phonetics: '/kənˈden.sɪn/',
      slowParts: ['con', 'den', 'sin'],
      definition: 'A multi-protein complex that organizes chromatin loops and drives large-scale chromosome condensation during prophase.',
      definitionVi: 'Phức hệ đa protein có chức năng tổ chức các quai nhiễm sắc và thúc đẩy sự co xoắn cực đại của nhiễm sắc thể trong kì đầu.',
      exampleEn: 'Condensin complexes clamp chromatin loops onto the non-histone scaffold.',
      exampleVi: 'Phức hệ condensin liên kết các quai nhiễm sắc vào khung protein phi histone.',
      misconceptionNote: 'Condensin facilitates chromosome packaging for division; it does not unwind DNA for transcription.',
      misconceptionNoteVi: 'Condensin thúc đẩy đóng xoắn nhiễm sắc thể để phân bào; nó không có vai trò dãn xoắn để phiên mã.',
      relatedTerms: ['Chromosome scaffold', 'Chromatin fiber', 'Centromere'],
      visualKey: 'condensin'
    },
    {
      id: 'chromosomeScaffold',
      term: 'Chromosome scaffold',
      termVi: 'Khung nhiễm sắc thể',
      phonetics: '/ˈkroʊ.mə.soʊm ˈskæf.oʊld/',
      slowParts: ['chro', 'mo', 'some', 'scaf', 'fold'],
      definition: 'The central protein backbone consisting of non-histone proteins to which loops of chromatin fibers anchor during metaphase.',
      definitionVi: 'Trục protein trung tâm gồm các protein phi histone nơi các quai sợi nhiễm sắc bám vào để định hình nhiễm sắc thể kì giữa.',
      exampleEn: 'Even after histones are chemically extracted, the chromosome scaffold retains the characteristic shape of the chromosome.',
      exampleVi: 'Ngay cả khi tách bỏ histone bằng hóa chất, khung nhiễm sắc thể vẫn duy trì hình thái đặc trưng của nhiễm sắc thể.',
      misconceptionNote: 'The scaffold is composed of non-histone structural proteins, not DNA.',
      misconceptionNoteVi: 'Khung nhiễm sắc thể cấu tạo từ các protein phi histone, không phải cấu tạo từ DNA.',
      relatedTerms: ['Condensin', 'Chromatid', 'Metaphase chromosome'],
      visualKey: 'chromosomeScaffold'
    },
    {
      id: 'chromatid',
      term: 'Chromatid (Sister chromatid)',
      termVi: 'Nhiễm sắc tử (Cromait)',
      phonetics: '/ˈkroʊ.mə.t̬ɪd/',
      slowParts: ['chro', 'ma', 'tid'],
      definition: 'One of the two identical copies of a replicated chromosome joined together at the centromere before anaphase.',
      definitionVi: 'Một trong hai bản sao giống hệt nhau của nhiễm sắc thể sau nhân đôi, dính liền với nhau tại tâm động trước kì sau.',
      exampleEn: 'At metaphase, each duplicated chromosome consists of two sister chromatids (~700 nm diameter each).',
      exampleVi: 'Ở kì giữa, mỗi nhiễm sắc thể kép gồm hai chromatid chị em (đường kính khoảng 700 nm mỗi sợi).',
      misconceptionNote: 'Sister chromatids separate during anaphase to become independent daughter chromosomes.',
      misconceptionNoteVi: 'Hai chromatid chị em tách nhau ở kì sau để trở thành hai nhiễm sắc thể đơn độc lập.',
      relatedTerms: ['Centromere', 'Chromosome', 'Duplicated chromosome'],
      visualKey: 'chromatid'
    },
    {
      id: 'centromere',
      term: 'Centromere',
      termVi: 'Tâm động',
      phonetics: '/ˈsen.trə.mɪr/',
      slowParts: ['cen', 'tro', 'mere'],
      definition: 'The constricted chromosomal region where sister chromatids are joined and where kinetochores assemble for spindle fiber attachment.',
      definitionVi: 'Vùng eo hẹp trên nhiễm sắc thể nối hai chromatid chị em và là nơi hình thành thể động để thoi vô sắc đính vào.',
      exampleEn: 'The centromere divides the chromosome into two arms and ensures proper segregation during cell division.',
      exampleVi: 'Tâm động chia nhiễm sắc thể thành hai cánh và đảm bảo sự phân li chính xác trong phân bào.',
      misconceptionNote: 'The centromere is a defined DNA region, not a protein ball.',
      misconceptionNoteVi: 'Tâm động là một vùng trình tự DNA xác định trên nhiễm sắc thể, không phải một hạt protein.',
      relatedTerms: ['Chromatid', 'Kinetochore', 'Spindle fiber'],
      visualKey: 'centromere'
    },
    {
      id: 'locus',
      term: 'Locus (plural: loci)',
      termVi: 'Locus gene (Vị trí gene)',
      phonetics: '/ˈloʊ.kəs/',
      slowParts: ['lo', 'cus'],
      definition: 'The specific, fixed physical position of a gene or DNA marker on a chromosome.',
      definitionVi: 'Vị trí vật lý cố định, xác định của một gene hoặc đoạn chỉ thị DNA trên nhiễm sắc thể.',
      exampleEn: 'Genes are arranged linearly along chromosomes, with each gene residing at its characteristic locus.',
      exampleVi: 'Các gene được sắp xếp dọc theo chiều dài nhiễm sắc thể, mỗi gene chiếm một locus đặc trưng.',
      misconceptionNote: 'A locus is a physical coordinate; different alleles of the same gene occupy the identical locus.',
      misconceptionNoteVi: 'Locus là tọa độ vị trí; các allele khác nhau của cùng một gene luôn nằm ở cùng một locus.',
      relatedTerms: ['Allele', 'Homologous chromosomes', 'Linear gene arrangement'],
      visualKey: 'locus'
    },
    {
      id: 'homologousChromosomes',
      term: 'Homologous chromosomes',
      termVi: 'Cặp nhiễm sắc thể tương đồng',
      phonetics: '/həˈmɑː.lə.ɡəs ˈkroʊ.mə.soʊmz/',
      slowParts: ['ho', 'mol', 'o', 'gous', 'chro', 'mo', 'somes'],
      definition: 'A pair of chromosomes of identical length, centromere location, and gene sequence (locus order), one inherited from each parent.',
      definitionVi: 'Cặp nhiễm sắc thể có cùng kích thước, hình thái, vị trí tâm động và trình tự các locus gene giống nhau, một có nguồn gốc từ bố và một từ mẹ.',
      exampleEn: 'Homologous chromosomes carry alleles for the same traits at matching loci.',
      exampleVi: 'Cặp nhiễm sắc thể tương đồng mang các allele quy định cùng một tính trạng tại các locus tương ứng.',
      misconceptionNote: 'Homologous chromosomes carry the same genes at the same loci, but their alleles may differ (heterozygous).',
      misconceptionNoteVi: 'Nhiễm sắc thể tương đồng mang cùng các gene ở cùng vị trí, nhưng các allele có thể khác nhau (dị hợp tử).',
      relatedTerms: ['Locus', 'Allele', 'Diploid cell'],
      visualKey: 'homologousChromosomes'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'chromosome',
    title: 'Chromosome Structure & Function',
    titleVi: 'Cấu trúc và chức năng của nhiễm sắc thể',
    storageKey: 'biobridge-chromosome-state',
    estimatedDurationMinutes: 35,
    accentColor: '#8B5CF6',
    catalogStatus: 'available',
    status: 'available',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 7: Cấu trúc và chức năng của nhiễm sắc thể',
      pdfPages: '38–41',
      printedPages: '36–39',
      coreOnly: true
    },
    metadata: {
      id: 'chromosome',
      title: 'Chromosome Structure & Function',
      titleVi: 'Cấu trúc và chức năng của nhiễm sắc thể',
      grade: 12,
      subject: 'biology',
      domain: 'Chromosomal Inheritance',
      domainVi: 'Di truyền nhiễm sắc thể',
      order: 8,
      status: 'available',
      catalogStatus: 'available',
      estimatedMinutes: 35,
      coreTermCount: 13,
      totalStages: 8,
      storageKey: 'biobridge-chromosome-state'
    },

    overview: {
      tagline: 'Discover how meters of genomic DNA package into microscopic chromosomes to preserve and transmit life code.',
      taglineVi: 'Khám phá cách hàng mét phân tử DNA được đóng gói thành các nhiễm sắc thể siêu vi để bảo quản và truyền đạt thông tin di truyền.',
      description: 'Explore the ultrastructural compaction hierarchy: DNA double helix, histone octamer, nucleosome, chromatin fiber, and condensed metaphase chromosome, while mastering locus organization and biological functions.',
      descriptionVi: 'Tìm hiểu cấu trúc siêu hiển vi của nhiễm sắc thể qua các mức đóng xoắn: DNA, bát tử histone, nucleosome, sợi nhiễm sắc và nhiễm sắc thể kì giữa, đồng thời làm chủ sự phân bố locus gene và chức năng sinh học.',
      keyQuestion: 'How can about two metres of DNA in a human cell fit inside a microscopic nucleus and still remain organized and accessible?',
      keyQuestionVi: 'Bằng cách nào khoảng 2 mét DNA trong một tế bào người có thể xếp gọn trong nhân tế bào hiển vi mà vẫn ngăn nắp và thực hiện được chức năng?'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', shortTitle: 'Discover', titleVi: 'Khám phá', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 3, progressOnComplete: 9, route: '#/chromosome/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', shortTitle: 'BioLexicon', titleVi: 'Từ vựng cốt lõi', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 8, progressOnComplete: 23, route: '#/chromosome/biolexicon' },
      { id: 'chromosomePackaging', order: 3, title: 'Chromosome Packaging', shortTitle: 'Packaging', titleVi: 'Mức độ đóng xoắn', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 14, progressOnComplete: 40, route: '#/chromosome/packaging' },
      { id: 'geneOrganization', order: 4, title: 'Gene Organization & Function', shortTitle: 'Function', titleVi: 'Phân bố gene & Chức năng', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 20, progressOnComplete: 55, route: '#/chromosome/function' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', shortTitle: 'Lab', titleVi: 'Phòng thí nghiệm ảo', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 26, progressOnComplete: 71, route: '#/chromosome/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', shortTitle: 'Practice', titleVi: 'Luyện tập & Thử thách', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 31, progressOnComplete: 85, route: '#/chromosome/practice' },
      { id: 'explain', order: 7, title: 'Explain', shortTitle: 'Explain', titleVi: 'Giải thích khoa học', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 34, progressOnComplete: 94, route: '#/chromosome/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', shortTitle: 'Check & Reflect', titleVi: 'Kiểm tra & Phản chiếu', duration: 2, minutes: 2, timeEstimate: '2 min', cumulativeMinutes: 35, progressOnComplete: 100, route: '#/chromosome/check-reflect' }
    ],

    discover: {
      title: 'Packaging Genomic DNA into Chromosomes',
      titleVi: 'Đóng gói phân tử DNA vào nhiễm sắc thể',
      drivingQuestion: 'How can about two metres of DNA in a human cell fit inside a microscopic nucleus and still remain organized?',
      drivingQuestionVi: 'Làm thế nào khoảng hai mét DNA trong tế bào người có thể xếp gọn trong một nhân tế bào hiển vi mà vẫn duy trì trật tự chính xác?',
      keyIdea: 'Eukaryotic chromosomes package long DNA molecules with histone proteins into multi-level coiled chromatin structures to ensure genetic preservation and orderly segregation.',
      keyIdeaVi: 'Nhiễm sắc thể nhân thực đóng gói các phân tử DNA dài cùng protein histone thành cấu trúc cuộn xoắn nhiều cấp độ để bảo tồn và phân li chính xác thông tin di truyền.',
      scienceSentence: {
        prompt: 'Genomic DNA is packaged into nucleosomes and higher-order chromatin fibers because [blank].',
        promptVi: 'DNA hệ gene được đóng gói thành nucleosome và các sợi nhiễm sắc mức cao hơn bởi vì [khoảng trống].',
        example: 'metres of DNA must fit inside the cell nucleus and segregate without breaking.',
        exampleVi: 'hàng mét DNA phải được xếp gọn trong nhân tế bào và phân li an toàn mà không bị đứt gãy'
      },
      learningProfile: [
        { labelEn: 'Nucleosome & Histones', labelVi: 'Nucleosome & Protein Histone', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'Coiling Hierarchy', labelVi: 'Các mức cuộn xoắn 10nm-30nm-300nm-700nm', type: 'ready', status: 'Ready' },
        { labelEn: 'Centromeres & Telomeres', labelVi: 'Tâm động & Đầu mút Telomere', type: 'explore', status: 'Needs exploration' }
      ],
      startingPoint: {
        en: 'You already know that genes reside on DNA molecules. Next, build the vocabulary to understand how DNA is organized and packaged into functional chromosomes.',
        vi: 'Bạn đã biết các gene nằm trên phân tử DNA. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách DNA được tổ chức và đóng gói thành các nhiễm sắc thể chức năng.'
      },
      questions: [
        {
          id: 'q1',
          question: 'What fundamental structural unit forms when DNA wraps around a histone octamer?',
          questionVi: 'Đơn vị cấu trúc cơ bản nào hình thành khi phân tử DNA quấn quanh khối tám phân tử histone?',
          options: [
            { id: 'a', text: 'Nucleosome', textVi: 'Nucleosome' },
            { id: 'b', text: 'Ribosome', textVi: 'Ribosome' },
            { id: 'c', text: 'Centromere', textVi: 'Tâm động' },
            { id: 'd', text: 'Polysome', textVi: 'Polysome' }
          ],
          correctOptionId: 'a',
          explanation: 'The nucleosome is the basic structural unit of chromatin, consisting of DNA wound around a histone octamer.',
          explanationVi: 'Nucleosome là đơn vị cấu trúc cơ bản của chất nhiễm sắc, gồm đoạn DNA quấn quanh khối bát tử protein histone.'
        },
        {
          id: 'q2',
          question: 'What is the biological definition of a gene locus on a chromosome?',
          questionVi: 'Định nghĩa sinh học nào đúng về locus gene trên nhiễm sắc thể?',
          options: [
            { id: 'a', text: 'The chemical bond linking DNA to histone', textVi: 'Liên kết hóa học nối DNA với histone' },
            { id: 'b', text: 'The spindle fiber attachment point', textVi: 'Điểm đính của thoi vô sắc' },
            { id: 'c', text: 'The specific, fixed physical position of a gene on a chromosome', textVi: 'Vị trí vật lý xác định, cố định của một gene trên nhiễm sắc thể' },
            { id: 'd', text: 'The entire length of a chromatid arm', textVi: 'Toàn bộ chiều dài của một cánh nhiễm sắc thể' }
          ],
          correctOptionId: 'c',
          explanation: 'A locus is the specific physical coordinate or location of a gene along the length of a chromosome.',
          explanationVi: 'Locus là vị trí vật lý cụ thể, xác định của một gene dọc theo chiều dài của nhiễm sắc thể.'
        },
        {
          id: 'q3',
          question: 'Why do chromosomes condense to their maximum thickness during cell division?',
          questionVi: 'Tại sao nhiễm sắc thể co xoắn cực đại trong quá trình phân bào?',
          options: [
            { id: 'a', text: 'To speed up transcription of structural genes', textVi: 'Để đẩy nhanh quá trình phiên mã các gene cấu trúc' },
            { id: 'b', text: 'To facilitate accurate movement and separation without tangling or breaking', textVi: 'Để thuận lợi cho sự di chuyển và phân li chính xác mà không bị rối hay đứt gãy' },
            { id: 'c', text: 'To destroy excess DNA nucleotides', textVi: 'Để tiêu hủy lượng nucleotide DNA dư thừa' },
            { id: 'd', text: 'To allow tRNA molecules to bind the DNA directly', textVi: 'Để cho phép các phân tử tRNA bám trực tiếp vào DNA' }
          ],
          correctOptionId: 'b',
          explanation: 'Condensation packages long DNA molecules into dense, compact bodies that can be moved smoothly by spindle fibers without snagging.',
          explanationVi: 'Sự co xoắn giúp phân tử DNA dài được thu nhỏ gọn gàng, giúp thoi vô sắc kéo phân li dễ dàng mà không bị vướng mắc hay đứt.'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS
    },

    visualLab: {
      title: 'Build a Chromosome',
      titleVi: 'Mô phỏng lắp ráp nhiễm sắc thể',
      missions: [
        { id: 'm1', title: 'Assemble Nucleosome', titleVi: 'Lắp ráp nucleosome', instruction: 'Wind ~146 base pairs of DNA double helix around a core octamer of histones.' },
        { id: 'm2', title: 'Build Nucleosome Chain', titleVi: 'Tạo chuỗi nucleosome', instruction: 'Link successive nucleosomes with linker DNA to form the ~10 nm beads-on-a-string fiber.' },
        { id: 'm3', title: 'Higher-Order Fiber Coiling', titleVi: 'Đóng xoắn sợi nhiễm sắc', instruction: 'Coil the nucleosome chain into thicker chromatin loops using condensin scaffold complexes.' },
        { id: 'm4', title: 'Metaphase Compaction', titleVi: 'Co xoắn cực đại kì giữa', instruction: 'Compact chromatin loops into the duplicated metaphase chromosome with sister chromatids and centromere.' },
        { id: 'm5', title: 'Map Loci on Homologs', titleVi: 'Định vị locus trên cặp tương đồng', instruction: 'Place corresponding gene loci at identical coordinates on a pair of homologous chromosomes.' },
        { id: 'm6', title: 'Condensation vs Decondensation Cycle', titleVi: 'Chu trình đóng xoắn – dãn xoắn', instruction: 'Observe decondensation during interphase for gene expression and condensation for faithful division.' }
      ]
    },

    practice: {
      activities: [
        { id: 'packagingOrder', type: 'sequencing', category: 'core', core: true, title: 'Packaging Sequence', titleVi: 'Thứ tự các mức đóng xoắn', description: 'Order the compaction hierarchy from DNA double helix to metaphase chromosome.', descriptionVi: 'Sắp xếp các mức độ đóng xoắn từ chuỗi xoắn kép DNA đến nhiễm sắc thể kì giữa.' },
        { id: 'labelChromosomeParts', type: 'labeling', category: 'core', core: true, title: 'Label Chromosome Parts', titleVi: 'Chú thích cấu trúc nhiễm sắc thể', description: 'Identify nucleosome, histone octamer, linker DNA, chromatids, and centromere.', descriptionVi: 'Xác định đúng nucleosome, khối bát tử histone, DNA nối, chromatid và tâm động.' },
        { id: 'locusHomologs', type: 'matching', category: 'core', core: true, title: 'Locus & Homologs', titleVi: 'Locus & Cặp tương đồng', description: 'Understand how genes are arranged linearly at matching loci on homologous chromosomes.', descriptionVi: 'Hiểu cách các gene sắp xếp tuyến tính tại các locus tương ứng trên cặp NST tương đồng.' },
        { id: 'condensedOrDecondensed', type: 'classification', category: 'challenge', title: 'Condensed or Decondensed?', titleVi: 'Đóng xoắn hay dãn xoắn?', description: 'Connect chromosome compaction state with cellular processes (transcription vs division).', descriptionVi: 'Liên hệ trạng thái đóng xoắn của nhiễm sắc thể với các quá trình tế bào (phiên mã vs phân bào).' },
        { id: 'functionDetective', type: 'reasoning', category: 'challenge', title: 'Function Detective', titleVi: 'Thử thách chức năng nhiễm sắc thể', description: 'Analyze how chromosome organization preserves and faithfully transmits genetic information.', descriptionVi: 'Phân tích cách tổ chức của nhiễm sắc thể bảo quản và truyền đạt chính xác thông tin di truyền.' },
        { id: 'mistakeReview', type: 'adaptive-review', category: 'adaptive', title: 'Adaptive Mistake Review', titleVi: 'Ôn tập lỗi sai thích ứng', description: 'Review challenging concepts in chromosome ultrastructure and gene organization.', descriptionVi: 'Ôn tập lại các khái niệm khó về cấu trúc siêu hiển vi và sự phân bố gene trên nhiễm sắc thể.' }
      ]
    },

    explain: {
      prompt: 'Explain the ultrastructural hierarchy of eukaryotic chromosomes from DNA to metaphase chromosome, and describe the primary biological functions of chromosomes.',
      promptVi: 'Hãy giải thích các mức độ cấu trúc siêu hiển vi của nhiễm sắc thể nhân thực từ DNA đến nhiễm sắc thể kì giữa, và trình bày các chức năng sinh học chính của nhiễm sắc thể.',
      rubric: [
        { id: 'r1', text: 'Describes DNA winding around histone octamer to form nucleosomes', textVi: 'Mô tả đoạn DNA quấn quanh khối bát tử histone tạo thành nucleosome' },
        { id: 'r2', text: 'Traces progressive coiling from ~10 nm fiber to higher-order chromatin loops and scaffold', textVi: 'Trình bày đúng trình tự từ sợi nucleosome ~10 nm đến các quai nhiễm sắc bám vào khung' },
        { id: 'r3', text: 'Identifies duplicated metaphase chromosome structure with sister chromatids and centromere', textVi: 'Nêu rõ cấu trúc nhiễm sắc thể kép kì giữa gồm hai chromatid và tâm động' },
        { id: 'r4', text: 'Explains linear arrangement of genes at specific loci along homologous chromosomes', textVi: 'Giải thích sự sắp xếp tuyến tính của các gene tại các locus trên cặp tương đồng' },
        { id: 'r5', text: 'Synthesizes primary functions: storing, preserving, and faithfully transmitting genetic information', textVi: 'Tổng kết các chức năng chính: lưu giữ, bảo quản và truyền đạt thông tin di truyền' }
      ]
    },

    checkReflect: {
      questions: [
        {
          id: 'q1',
          question: 'What is the composition of the protein core of a single nucleosome?',
          questionVi: 'Thành phần khối lõi protein của một nucleosome đơn lẻ gồm những gì?',
          options: [
            { id: 'a', text: 'An octamer of 8 histone molecules (two each of H2A, H2B, H3, H4)', textVi: 'Khối tám gồm 8 phân tử histone (mỗi loại H2A, H2B, H3, H4 có 2 phân tử)' },
            { id: 'b', text: 'Eight molecules of RNA polymerase', textVi: 'Tám phân tử RNA polymerase' },
            { id: 'c', text: 'A single giant tubulin ring', textVi: 'Một vòng protein tubulin khổng lồ' },
            { id: 'd', text: 'Four molecules of condensin and four of ligase', textVi: 'Bốn phân tử condensin và bốn phân tử ligase' }
          ],
          correctOptionId: 'a',
          explanation: 'The nucleosome core comprises an octamer of 8 core histones: two copies each of H2A, H2B, H3, and H4.'
        },
        {
          id: 'q2',
          question: 'What is the correct sequential order of chromosome packaging from smallest to largest?',
          questionVi: 'Thứ tự đóng gói cấu trúc nhiễm sắc thể từ nhỏ nhất đến lớn nhất là gì?',
          options: [
            { id: 'a', text: 'Metaphase chromosome → nucleosome → DNA → histone', textVi: 'Nhiễm sắc thể kì giữa → nucleosome → DNA → histone' },
            { id: 'b', text: 'Centromere → locus → gene → chromosome', textVi: 'Tâm động → locus → gene → nhiễm sắc thể' },
            { id: 'c', text: 'DNA double helix → nucleosome chain → chromatin loops on scaffold → metaphase chromatid', textVi: 'Chuỗi xoắn kép DNA → chuỗi nucleosome → quai nhiễm sắc trên khung → chromatid kì giữa' },
            { id: 'd', text: 'Chromatin fiber → DNA helix → nucleosome → histone', textVi: 'Sợi nhiễm sắc → xoắn kép DNA → nucleosome → histone' }
          ],
          correctOptionId: 'c',
          explanation: 'DNA wraps around histones into nucleosomes, which coil into fibers and loops anchored to a scaffold to form the condensed chromosome.'
        },
        {
          id: 'q3',
          question: 'What is the relationship between alleles and loci on a pair of homologous chromosomes?',
          questionVi: 'Mối quan hệ giữa các allele và locus trên cặp nhiễm sắc thể tương đồng là gì?',
          options: [
            { id: 'a', text: 'Alleles of the same gene are located on entirely different chromosome types', textVi: 'Các allele của cùng một gene nằm ở các loại nhiễm sắc thể hoàn toàn khác nhau' },
            { id: 'b', text: 'Alleles of the same gene occupy the exact same corresponding locus on homologous chromosomes', textVi: 'Các allele của cùng một gene luôn chiếm cùng một locus tương ứng trên cặp NST tương đồng' },
            { id: 'c', text: 'A locus is an allele that has mutated into a chromosome', textVi: 'Locus là một allele đã bị đột biến thành nhiễm sắc thể' },
            { id: 'd', text: 'Homologous chromosomes never share matching loci', textVi: 'Các nhiễm sắc thể tương đồng không bao giờ có locus tương ứng' }
          ],
          correctOptionId: 'b',
          explanation: 'Homologous chromosomes possess the same linear sequence of gene loci; corresponding positions house alleles for the same trait.'
        },
        {
          id: 'q4',
          question: 'At which cell cycle phase do chromosomes decondense into open chromatin to enable gene transcription?',
          questionVi: 'Ở giai đoạn nào của chu kỳ tế bào thì nhiễm sắc thể dãn xoắn thành chất nhiễm sắc để tạo điều kiện cho phiên mã?',
          options: [
            { id: 'a', text: 'Metaphase', textVi: 'Kì giữa' },
            { id: 'b', text: 'Anaphase', textVi: 'Kì sau' },
            { id: 'c', text: 'Telophase compaction', textVi: 'Co xoắn kì cuối' },
            { id: 'd', text: 'Interphase', textVi: 'Kì trung gian' }
          ],
          correctOptionId: 'd',
          explanation: 'During interphase, chromatin decondenses, allowing transcription enzymes like RNA polymerase to access DNA sequences.'
        },
        {
          id: 'q5',
          question: 'What are the two foundational biological functions of chromosomes in eukaryotic organisms?',
          questionVi: 'Hai chức năng sinh học nền tảng của nhiễm sắc thể ở sinh vật nhân thực là gì?',
          options: [
            { id: 'a', text: 'Generating cellular ATP and synthesizing lipids', textVi: 'Tạo năng lượng ATP và tổng hợp lipid cho tế bào' },
            { id: 'b', text: 'Preserving/storing genetic information and faithfully transmitting it across generations', textVi: 'Lưu giữ, bảo quản thông tin di truyền và truyền đạt chính xác qua các thế hệ' },
            { id: 'c', text: 'Pumping ions across the plasma membrane', textVi: 'Bơm các ion qua màng sinh chất' },
            { id: 'd', text: 'Digesting cellular waste inside vacuoles', textVi: 'Phân giải chất thải tế bào bên trong không bào' }
          ],
          correctOptionId: 'b',
          explanation: 'Chromosomes function as the structural carriers that store, organize, protect, and accurately distribute the genetic blueprint.'
        }
      ]
    },

    routes: {
      discover: '#/chromosome/discover',
      biolexicon: '#/chromosome/biolexicon',
      packaging: '#/chromosome/packaging',
      function: '#/chromosome/function',
      visualLab: '#/chromosome/visual-lab',
      practice: '#/chromosome/practice',
      practiceResult: '#/chromosome/practice-result',
      explain: '#/chromosome/explain',
      checkReflect: '#/chromosome/check-reflect',
      progress: '#/my-progress/chromosome'
    },

    compatibility: {
      storageKey: 'biobridge-chromosome-state',
      legacyStorageKey: 'biobridge-chromosome-state',
      routePrefix: '#/chromosome'
    }
  };

  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_CHROMOSOME = TOPIC_PACKAGE;
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
      window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
    }
  }
})();
