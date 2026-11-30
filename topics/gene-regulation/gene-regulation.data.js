// ==========================================================================
// BIOBRIDGE — STEP 27E67B SGK CONTENT SOURCE PACK
// TOPIC 6: GENE REGULATION (Điều hòa biểu hiện gene)
// Source: SGK Sinh học 12 — Bài 3: Điều hòa biểu hiện gene (pp. 18–22)
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'geneRegulation',
      term: 'Gene-expression regulation',
      termVi: 'Điều hòa biểu hiện gene',
      phonetics: '/dʒiːn ɪkˈspreʃ.ən ˌreɡ.jəˈleɪ.ʃən/',
      slowParts: ['gene', 'ex', 'pres', 'sion', 'reg', 'u', 'la', 'tion'],
      definition: 'The cellular control mechanisms that determine which genes are actively transcribed and translated, at what rate, and under which environmental conditions.',
      definitionVi: 'Cơ chế kiểm soát của tế bào nhằm quyết định gene nào được phiên mã và dịch mã, với tốc độ bao nhiêu và trong điều kiện môi trường nào.',
      exampleEn: 'Gene regulation allows E. coli to synthesize lactose-digesting enzymes only when lactose is present.',
      exampleVi: 'Điều hòa biểu hiện gene giúp E. coli chỉ tổng hợp các enzyme phân giải lactose khi có lactose trong môi trường.',
      misconceptionNote: 'Gene regulation does not alter the DNA sequence itself; it controls whether and how much the gene is expressed.',
      misconceptionNoteVi: 'Điều hòa biểu hiện gene không làm thay đổi trình tự DNA; nó kiểm soát việc gene có được biểu hiện hay không và mức độ biểu hiện.',
      relatedTerms: ['lac operon', 'Repressor protein', 'Operator'],
      visualKey: 'geneRegulation'
    },
    {
      id: 'lacOperon',
      term: 'lac operon',
      termVi: 'Operon lac',
      phonetics: '/læk ˈɑː.pə.rɑːn/',
      slowParts: ['lac', 'o', 'per', 'on'],
      definition: 'A functional genetic unit in E. coli consisting of a promoter (P), an operator (O), and three adjacent structural genes (lacZ, lacY, lacA) transcribed as a single polycistronic mRNA.',
      definitionVi: 'Một cụm gene chức năng ở E. coli gồm vùng khởi động (P), vùng vận hành (O) và ba gene cấu trúc liền kề (lacZ, lacY, lacA) cùng được phiên mã thành một phân tử mRNA chung.',
      exampleEn: 'The lac operon coordinates the metabolic response of E. coli to lactose availability.',
      exampleVi: 'Operon lac điều phối đáp ứng chuyển hóa của E. coli đối với sự có mặt của lactose.',
      misconceptionNote: 'CRITICAL SCIENCE LOCK: The regulatory gene lacI is located nearby but is NOT part of the lac operon itself.',
      misconceptionNoteVi: 'QUY TẮC BẤT BIẾN: Gene điều hòa lacI nằm phía trước nhưng KHÔNG thuộc cấu trúc của operon lac.',
      relatedTerms: ['Promoter', 'Operator', 'Structural gene', 'lacI'],
      visualKey: 'lacOperon'
    },
    {
      id: 'regulatoryGene',
      term: 'Regulatory gene',
      termVi: 'Gene điều hòa',
      phonetics: '/ˈreɡ.jə.lə.tɔːr.i dʒiːn/',
      slowParts: ['reg', 'u', 'la', 'to', 'ry', 'gene'],
      definition: 'A gene that codes for a regulatory protein (such as the lac repressor) that controls the transcription of other genes.',
      definitionVi: 'Gene mang thông tin mã hóa cho protein điều hòa (như protein ức chế) có chức năng kiểm soát sự phiên mã của các gene khác.',
      exampleEn: 'The regulatory gene operates under its own independent promoter and is expressed constitutively at a basal level.',
      exampleVi: 'Gene điều hòa hoạt động dưới sự kiểm soát của promoter độc lập và được biểu hiện liên tục ở mức cơ bản.',
      misconceptionNote: 'The regulatory gene is distinct from the structural genes it regulates.',
      misconceptionNoteVi: 'Gene điều hòa tách biệt với các gene cấu trúc mà nó điều hòa.',
      relatedTerms: ['lacI', 'Repressor protein', 'Operon'],
      visualKey: 'regulatoryGene'
    },
    {
      id: 'lacI',
      term: 'lacI gene',
      termVi: 'Gene lacI',
      phonetics: '/læk aɪ dʒiːn/',
      slowParts: ['lac', 'I', 'gene'],
      definition: 'The specific regulatory gene in E. coli situated upstream of the lac operon that continuously encodes the active lac repressor protein.',
      definitionVi: 'Gene điều hòa đặc hiệu ở E. coli nằm trước operon lac, liên tục tổng hợp protein ức chế lac có hoạt tính.',
      exampleEn: 'Even when lactose is absent, the lacI gene is continuously transcribed to maintain repressor abundance.',
      exampleVi: 'Ngay cả khi môi trường không có lactose, gene lacI vẫn liên tục được phiên mã để duy trì lượng protein ức chế.',
      misconceptionNote: 'lacI has its own promoter (P_i) and is not regulated by the lac operator.',
      misconceptionNoteVi: 'lacI có promoter riêng và không chịu sự kiểm soát của vùng vận hành operator của operon lac.',
      relatedTerms: ['Repressor protein', 'Regulatory gene', 'lac operon'],
      visualKey: 'lacI'
    },
    {
      id: 'promoter',
      term: 'Promoter (P)',
      termVi: 'Vùng khởi động (P)',
      phonetics: '/prəˈmoʊ.t̬ɚ/',
      slowParts: ['pro', 'mo', 'ter'],
      definition: 'The specific DNA nucleotide sequence where RNA polymerase binds to initiate transcription of the downstream structural genes.',
      definitionVi: 'Trình tự nucleotide đặc hiệu trên DNA nơi RNA polymerase nhận biết và bám vào để khởi đầu phiên mã.',
      exampleEn: 'RNA polymerase binds the promoter region before moving through the operator toward lacZ.',
      exampleVi: 'RNA polymerase liên kết với vùng khởi động trước khi trượt qua vùng vận hành để phiên mã lacZ.',
      misconceptionNote: 'The promoter is a binding site for RNA polymerase, not a protein-coding sequence.',
      misconceptionNoteVi: 'Vùng khởi động là vị trí bám của RNA polymerase, không phải là trình tự mã hóa protein.',
      relatedTerms: ['RNA polymerase', 'Operator', 'Transcription initiation'],
      visualKey: 'promoter'
    },
    {
      id: 'operator',
      term: 'Operator (O)',
      termVi: 'Vùng vận hành (O)',
      phonetics: '/ˈɑː.pə.reɪ.t̬ɚ/',
      slowParts: ['op', 'er', 'a', 'tor'],
      definition: 'The DNA regulatory switch region situated between the promoter and structural genes where the active repressor protein binds to block transcription.',
      definitionVi: 'Vùng trình tự điều hòa nằm giữa vùng khởi động và các gene cấu trúc, là nơi protein ức chế bám vào để ngăn cản phiên mã.',
      exampleEn: 'When the repressor protein is bound to the operator, RNA polymerase is physically blocked from progressing.',
      exampleVi: 'Khi protein ức chế bám vào vùng vận hành, nó ngăn cản không cho RNA polymerase trượt qua.',
      misconceptionNote: 'The operator acts as an on/off switch; it does not encode an amino acid sequence.',
      misconceptionNoteVi: 'Vùng vận hành đóng vai trò như công tắc đóng/mở; nó không mang mã tổng hợp amino acid.',
      relatedTerms: ['Promoter', 'Repressor protein', 'lac operon'],
      visualKey: 'operator'
    },
    {
      id: 'structuralGene',
      term: 'Structural gene',
      termVi: 'Gene cấu trúc',
      phonetics: '/ˈstrʌk.tʃɚ.əl dʒiːn/',
      slowParts: ['struc', 'tur', 'al', 'gene'],
      definition: 'A gene that encodes a functional non-regulatory protein or enzyme, such as the enzymes required for lactose uptake and breakdown.',
      definitionVi: 'Gene mang thông tin mã hóa cho protein hoặc enzyme thực hiện chức năng sinh hóa cụ thể trong tế bào.',
      exampleEn: 'The three structural genes in the lac operon encode enzymes for lactose metabolism.',
      exampleVi: 'Ba gene cấu trúc trong operon lac mã hóa các enzyme tham gia chuyển hóa lactose.',
      misconceptionNote: 'Structural genes are transcribed into mRNA, unlike the regulatory non-coding sequences (P and O).',
      misconceptionNoteVi: 'Các gene cấu trúc được phiên mã thành mRNA, khác với các trình tự điều hòa không mã hóa (P và O).',
      relatedTerms: ['lacZ', 'lacY', 'lacA', 'Enzyme'],
      visualKey: 'structuralGene'
    },
    {
      id: 'lacZ',
      term: 'lacZ gene',
      termVi: 'Gene lacZ',
      phonetics: '/læk ziː dʒiːn/',
      slowParts: ['lac', 'Z', 'gene'],
      definition: 'The first structural gene of the lac operon, encoding the enzyme β-galactosidase which cleaves lactose into glucose and galactose.',
      definitionVi: 'Gene cấu trúc đầu tiên của operon lac, mã hóa enzyme β-galactosidase thủy phân lactose thành glucose và galactose.',
      exampleEn: 'Expression of lacZ enables E. coli to use lactose as an energy and carbon source.',
      exampleVi: 'Sự biểu hiện của lacZ giúp E. coli sử dụng lactose làm nguồn năng lượng và carbon.',
      misconceptionNote: 'lacZ is the most heavily studied enzyme-coding gene of the lac operon.',
      misconceptionNoteVi: 'lacZ là gene mã hóa enzyme chính được nghiên cứu nhiều nhất trong operon lac.',
      relatedTerms: ['lacY', 'lacA', 'Lactose'],
      visualKey: 'lacZ'
    },
    {
      id: 'lacY',
      term: 'lacY gene',
      termVi: 'Gene lacY',
      phonetics: '/læk waɪ dʒiːn/',
      slowParts: ['lac', 'Y', 'gene'],
      definition: 'The second structural gene of the lac operon, encoding the membrane transport protein β-galactoside permease which facilitates lactose entry into the cell.',
      definitionVi: 'Gene cấu trúc thứ hai của operon lac, mã hóa protein màng permease giúp vận chuyển lactose từ môi trường vào trong tế bào.',
      exampleEn: 'lacY permease actively increases cellular permeability to lactose.',
      exampleVi: 'Permease do lacY mã hóa giúp tăng khả năng vận chuyển lactose qua màng tế bào.',
      misconceptionNote: 'Without permease, lactose cannot efficiently enter bacterial cells to trigger induction.',
      misconceptionNoteVi: 'Nếu không có permease, lactose không thể thấm hiệu quả vào tế bào để kích hoạt cảm ứng.',
      relatedTerms: ['lacZ', 'lacA', 'Cell membrane transport'],
      visualKey: 'lacY'
    },
    {
      id: 'lacA',
      term: 'lacA gene',
      termVi: 'Gene lacA',
      phonetics: '/læk eɪ dʒiːn/',
      slowParts: ['lac', 'A', 'gene'],
      definition: 'The third structural gene of the lac operon, encoding the enzyme β-galactoside transacetylase which transfers acetyl groups to galactosides.',
      definitionVi: 'Gene cấu trúc thứ ba của operon lac, mã hóa enzyme transacetylase chuyển nhóm acetyl đến các phân tử galactoside.',
      exampleEn: 'The three genes lacZ, lacY, and lacA are transcribed together onto a single polycistronic mRNA.',
      exampleVi: 'Cả ba gene lacZ, lacY và lacA cùng được phiên mã đồng thời thành một phân tử mRNA chung.',
      misconceptionNote: 'All three structural genes share one promoter and one operator switch.',
      misconceptionNoteVi: 'Cả ba gene cấu trúc dùng chung một vùng khởi động và một công tắc vận hành.',
      relatedTerms: ['lacZ', 'lacY', 'Operon'],
      visualKey: 'lacA'
    },
    {
      id: 'repressor',
      term: 'Repressor protein',
      termVi: 'Protein ức chế',
      phonetics: '/rɪˈpres.ɚ ˈproʊ.tiːn/',
      slowParts: ['re', 'pres', 'sor', 'pro', 'tein'],
      definition: 'An allosteric regulatory protein produced by the lacI gene that binds specifically to the operator to shut down transcription.',
      definitionVi: 'Protein điều hòa dị lập thể do gene lacI tổng hợp, có khả năng gắn đặc hiệu vào vùng vận hành để ngăn chặn phiên mã.',
      exampleEn: 'In the absence of lactose, the repressor maintains the lac operon in the OFF state.',
      exampleVi: 'Khi môi trường không có lactose, protein ức chế duy trì operon lac ở trạng thái TẮT (OFF).',
      misconceptionNote: 'The repressor changes shape when bound by an inducer, losing its affinity for the operator.',
      misconceptionNoteVi: 'Protein ức chế bị biến đổi cấu hình không gian khi liên kết với chất cảm ứng, làm mất khả năng bám vào operator.',
      relatedTerms: ['Operator', 'Inducer', 'lacI'],
      visualKey: 'repressor'
    },
    {
      id: 'RNApolymerase',
      term: 'RNA polymerase',
      termVi: 'RNA polymerase',
      phonetics: '/ˌɑːr.enˈeɪ pəˈlɪm.ə.reɪs/',
      slowParts: ['RNA', 'pol', 'y', 'mer', 'ase'],
      definition: 'The enzyme responsible for transcribing the structural genes of the lac operon into mRNA when the operator is clear of repressor.',
      definitionVi: 'Enzyme chịu trách nhiệm phiên mã các gene cấu trúc của operon lac thành mRNA khi vùng vận hành không bị protein ức chế chiếm giữ.',
      exampleEn: 'When the repressor detaches, RNA polymerase glides along DNA to transcribe lacZ, lacY, and lacA.',
      exampleVi: 'Khi protein ức chế tách ra, RNA polymerase trượt dọc trên DNA để phiên mã các gene lacZ, lacY và lacA.',
      misconceptionNote: 'RNA polymerase binds at the promoter; it is the operator that serves as the barrier.',
      misconceptionNoteVi: 'RNA polymerase bám tại promoter; chính vị trí operator mới đóng vai trò là rào cản vật lý.',
      relatedTerms: ['Promoter', 'Transcription', 'mRNA synthesis'],
      visualKey: 'RNApolymerase'
    },
    {
      id: 'lactose',
      term: 'Lactose',
      termVi: 'Đường lactose',
      phonetics: '/ˈlæk.toʊs/',
      slowParts: ['lac', 'tose'],
      definition: 'A disaccharide milk sugar composed of glucose and galactose that serves as an environmental nutrient and metabolic trigger for E. coli.',
      definitionVi: 'Đường đôi có trong sữa cấu tạo từ glucose và galactose, đóng vai trò là cơ chất dinh dưỡng và chất kích hoạt cảm ứng ở E. coli.',
      exampleEn: 'E. coli utilizes glucose preferentially, but expresses the lac operon when lactose is the available nutrient.',
      exampleVi: 'E. coli ưu tiên dùng glucose, nhưng sẽ kích hoạt operon lac khi lactose là nguồn đường có sẵn.',
      misconceptionNote: 'Lactose itself is converted in small amounts into allolactose, which acts as the direct molecular inducer.',
      misconceptionNoteVi: 'Lactose được chuyển hóa một lượng nhỏ thành allolactose, đóng vai trò là chất cảm ứng trực tiếp.',
      relatedTerms: ['Inducer', 'lacZ', 'Energy source'],
      visualKey: 'lactose'
    },
    {
      id: 'inducer',
      term: 'Inducer',
      termVi: 'Chất cảm ứng',
      phonetics: '/ɪnˈduː.sɚ/',
      slowParts: ['in', 'duc', 'er'],
      definition: 'A specific small molecule (derived from lactose) that binds to the repressor protein, altering its conformation so it can no longer bind the operator.',
      definitionVi: 'Phân tử nhỏ đặc hiệu (chuyển hóa từ lactose) liên kết với protein ức chế, làm biến đổi cấu hình khiến nó mất khả năng gắn vào operator.',
      exampleEn: 'Binding of the inducer to the repressor protein switches the lac operon from OFF to ON.',
      exampleVi: 'Sự liên kết của chất cảm ứng với protein ức chế làm chuyển trạng thái của operon lac từ TẮT sang BẬT.',
      misconceptionNote: 'The inducer inactivates the repressor; it does not bind directly to the operator DNA.',
      misconceptionNoteVi: 'Chất cảm ứng làm bất hoạt protein ức chế; nó không gắn trực tiếp vào DNA vùng vận hành.',
      relatedTerms: ['Repressor protein', 'Lactose', 'Operon ON/OFF'],
      visualKey: 'inducer'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'gene-regulation',
    title: 'Gene Regulation',
    titleVi: 'Điều hòa biểu hiện gene',
    storageKey: 'biobridge-gene-regulation-state',
    estimatedDurationMinutes: 35,
    accentColor: '#0EA5E9',
    catalogStatus: 'available',
    status: 'active',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 3: Điều hòa biểu hiện gene',
      pdfPages: '20–24',
      printedPages: '18–22',
      coreOnly: true
    },
    metadata: {
      id: 'gene-regulation',
      title: 'Gene Regulation',
      titleVi: 'Điều hòa biểu hiện gene',
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      domainVi: 'Di truyền phân tử',
      order: 6,
      status: 'active',
      catalogStatus: 'available',
      estimatedMinutes: 35,
      coreTermCount: 14,
      totalStages: 8,
      storageKey: 'biobridge-gene-regulation-state'
    },

    scienceGuardrails: {
      lacIOperonRelationship: 'outside_operon',
      operonComponents: ['promoter_P', 'operator_O', 'lacZ', 'lacY', 'lacA'],
      lacIRole: 'regulator_with_independent_promoter'
    },

    overview: {
      tagline: 'Understand how bacteria regulate enzyme synthesis using the classic lac operon mechanism.',
      taglineVi: 'Tìm hiểu cách vi khuẩn điều hòa tổng hợp enzyme thông qua cơ chế kinh điển của operon lac.',
      description: 'Explore the architecture of the lac operon, learn why lacI is outside the operon, and trace the causal chain of the OFF and ON states.',
      descriptionVi: 'Khám phá cấu trúc operon lac, hiểu rõ vì sao gene lacI nằm ngoài operon và làm chủ chuỗi nhân quả trong trạng thái ĐÓNG và MỞ.',
      keyQuestion: 'Why should E. coli produce lactose-metabolizing enzymes only when lactose is available in the environment?',
      keyQuestionVi: 'Tại sao vi khuẩn E. coli chỉ tổng hợp các enzyme phân giải lactose khi môi trường có lactose?'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', shortTitle: 'Discover', titleVi: 'Khám phá', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 3, progressOnComplete: 9, route: '#/gene-regulation/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', shortTitle: 'BioLexicon', titleVi: 'Từ vựng cốt lõi', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 8, progressOnComplete: 23, route: '#/gene-regulation/biolexicon' },
      { id: 'lacArchitecture', order: 3, title: 'Operon Architecture', shortTitle: 'Architecture', titleVi: 'Cấu trúc Operon', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 14, progressOnComplete: 40, route: '#/gene-regulation/architecture' },
      { id: 'lacMechanism', order: 4, title: 'OFF / ON Mechanism', shortTitle: 'Mechanism', titleVi: 'Cơ chế Đóng/Mở', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 20, progressOnComplete: 55, route: '#/gene-regulation/mechanism' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', shortTitle: 'Lab', titleVi: 'Phòng thí nghiệm ảo', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 26, progressOnComplete: 71, route: '#/gene-regulation/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', shortTitle: 'Practice', titleVi: 'Luyện tập & Thử thách', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 31, progressOnComplete: 85, route: '#/gene-regulation/practice' },
      { id: 'explain', order: 7, title: 'Explain', shortTitle: 'Explain', titleVi: 'Giải thích khoa học', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 34, progressOnComplete: 94, route: '#/gene-regulation/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', shortTitle: 'Check & Reflect', titleVi: 'Kiểm tra & Phản chiếu', duration: 2, minutes: 2, timeEstimate: '2 min', cumulativeMinutes: 35, progressOnComplete: 100, route: '#/gene-regulation/check-reflect' }
    ],

    discover: {
      title: 'Cellular Efficiency: Sensing Food & Conserving Energy',
      titleVi: 'Hiệu quả năng lượng tế bào: Cảm nhận dinh dưỡng & Tiết kiệm năng lượng',
      drivingQuestion: 'Why should E. coli produce lactose-metabolizing enzymes only when lactose is available?',
      drivingQuestionVi: 'Tại sao E. coli chỉ nên sản xuất các enzyme phân giải lactose khi môi trường có lactose?',
      keyIdea: 'The lac operon coordinates enzyme expression in response to lactose availability, switching ON when lactose is present and remaining OFF when absent.',
      keyIdeaVi: 'Operon Lac điều hòa sự biểu hiện enzyme theo sự có mặt của lactose, mở phiên mã khi có lactose và đóng lại khi không có lactose.',
      scienceSentence: {
        prompt: 'The lac operon remains inactive in the absence of lactose because [blank].',
        promptVi: 'Operon Lac ở trạng thái bất hoạt khi môi trường không có lactose bởi vì [khoảng trống].',
        example: 'active LacI repressor protein binds tightly to the operator, preventing RNA polymerase from transcribing.',
        exampleVi: 'protein ức chế LacI hoạt tính gắn chặt vào vùng vận hành operator, ngăn cản RNA polymerase phiên mã'
      },
      learningProfile: [
        { labelEn: 'Operon Architecture', labelVi: 'Cấu trúc Operon P-O-Z-Y-A', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'LacI Repressor Role', labelVi: 'Vai trò protein ức chế LacI', type: 'ready', status: 'Ready' },
        { labelEn: 'Induction Mechanism', labelVi: 'Cơ chế cảm ứng dị hóa', type: 'explore', status: 'Needs exploration' }
      ],
      startingPoint: {
        en: 'You already know how genes are transcribed and translated. Next, build the vocabulary to understand how cells control when and how much proteins are synthesized.',
        vi: 'Bạn đã biết cách gene được phiên mã và dịch mã. Tiếp theo, hãy xây dựng vốn từ vựng để hiểu cách tế bào điều hòa thời điểm và mức độ tổng hợp protein.'
      },
      questions: [
        {
          id: 'q1',
          question: 'What is the role of the operator (O) in the lac operon?',
          questionVi: 'Vai trò của vùng vận hành (O) trong operon lac là gì?',
          options: [
            { id: 'a', text: 'It acts as a physical on/off switch where the repressor protein binds', textVi: 'Đóng vai trò như công tắc bật/tắt nơi protein ức chế bám vào' },
            { id: 'b', text: 'It codes for the lactase enzyme', textVi: 'Mã hóa cho enzyme phân giải lactose' },
            { id: 'c', text: 'It transcribes rRNA', textVi: 'Phiên mã tạo rRNA' },
            { id: 'd', text: 'It replicates genomic DNA', textVi: 'Nhân đôi DNA hệ gene' }
          ],
          correctOptionId: 'a',
          explanation: 'The operator is a regulatory DNA sequence where the repressor binds to physically block RNA polymerase transcription.',
          explanationVi: 'Vùng vận hành là trình tự DNA điều hòa nơi protein ức chế gắn vào để ngăn cản RNA polymerase phiên mã.'
        },
        {
          id: 'q2',
          question: 'What happens when the lac repressor binds to the operator?',
          questionVi: 'Điều gì xảy ra khi protein ức chế bám vào vùng vận hành?',
          options: [
            { id: 'a', text: 'Enzyme production accelerates tenfold', textVi: 'Sản xuất enzyme tăng gấp 10 lần' },
            { id: 'b', text: 'The bacterial DNA is completely degraded', textVi: 'DNA của vi khuẩn bị phân hủy hoàn toàn' },
            { id: 'c', text: 'RNA polymerase is blocked and transcription of lacZ, lacY, lacA is prevented', textVi: 'RNA polymerase bị chặn lại và việc phiên mã lacZ, lacY, lacA bị ngăn cản' },
            { id: 'd', text: 'The bacterial cell immediately divides', textVi: 'Tế bào vi khuẩn lập tức phân chia' }
          ],
          correctOptionId: 'c',
          explanation: 'Repressor binding at the operator prevents RNA polymerase from progressing, keeping structural genes turned OFF.',
          explanationVi: 'Protein ức chế bám vào operator cản trở RNA polymerase trượt qua, giữ các gene cấu trúc ở trạng thái TẮT (OFF).'
        },
        {
          id: 'q3',
          question: 'Under which environmental condition does the lac operon switch to the active ON state?',
          questionVi: 'Trong điều kiện môi trường nào thì operon lac chuyển sang trạng thái hoạt động BẬT (ON)?',
          options: [
            { id: 'a', text: 'When the cell runs out of all genomic DNA', textVi: 'Khi tế bào cạn kiệt toàn bộ DNA hệ gene' },
            { id: 'b', text: 'When lactose (inducer) is present in the medium', textVi: 'Khi môi trường có đường lactose (chất cảm ứng)' },
            { id: 'c', text: 'When all external nutrients are completely absent', textVi: 'Khi hoàn toàn không có bất kỳ chất dinh dưỡng nào' },
            { id: 'd', text: 'Only in extreme heat above 100°C', textVi: 'Chỉ ở nhiệt độ cực cao trên 100°C' }
          ],
          correctOptionId: 'b',
          explanation: 'Lactose produces an inducer that binds the repressor, changing its shape so it detaches from the operator, allowing transcription.',
          explanationVi: 'Lactose tạo chất cảm ứng liên kết với protein ức chế, làm biến đổi cấu hình khiến nó tách khỏi operator, cho phép phiên mã diễn ra.'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS
    },

    visualLab: {
      title: 'Control the Lac Operon',
      titleVi: 'Mô phỏng đóng mở Operon Lac',
      missions: [
        { id: 'm1', title: 'Assemble Operon Map', titleVi: 'Lắp ráp bản đồ Operon', instruction: 'Arrange Promoter (P), Operator (O), and structural genes lacZ–lacY–lacA in order.' },
        { id: 'm2', title: 'Place Regulatory Gene lacI', titleVi: 'Xác định vị trí gene lacI', instruction: 'Place regulatory gene lacI upstream and outside the lac operon structure.' },
        { id: 'm3', title: 'Simulate No-Lactose OFF State', titleVi: 'Mô phỏng trạng thái không lactose', instruction: 'Express repressor from lacI and bind it to the operator; verify transcription is blocked.' },
        { id: 'm4', title: 'Add Lactose & Inactivate Repressor', titleVi: 'Thêm lactose & Bất hoạt protein ức chế', instruction: 'Introduce lactose molecules; bind inducer to repressor to alter its conformation.' },
        { id: 'm5', title: 'RNA Polymerase Transcription (ON State)', titleVi: 'Phiên mã các gene cấu trúc', instruction: 'Allow RNA polymerase to glide through operator and transcribe lacZ, lacY, and lacA.' },
        { id: 'm6', title: 'Lactose Depletion Reset', titleVi: 'Cạn kiệt lactose & Đóng operon', instruction: 'Observe enzymes digesting lactose; with inducer gone, repressor rebinds operator to turn operon OFF.' }
      ]
    },

    practice: {
      activities: [
        { id: 'operonParts', type: 'matching', category: 'core', core: true, title: 'Operon Components', titleVi: 'Thành phần Operon', description: 'Match Promoter, Operator, Structural Genes, and lacI to their definitions.', descriptionVi: 'Ghép vùng khởi động, vùng vận hành, gene cấu trúc và gene lacI với định nghĩa chính xác.' },
        { id: 'offVsOn', type: 'comparison', category: 'core', core: true, title: 'OFF vs ON States', titleVi: 'So sánh trạng thái Đóng và Mở', description: 'Classify cellular events between lactose-absent (OFF) and lactose-present (ON) conditions.', descriptionVi: 'Phân loại các diễn biến tế bào giữa hai điều kiện: không có lactose (TẮT) và có lactose (BẬT).' },
        { id: 'causeEffectChain', type: 'sequencing', category: 'core', core: true, title: 'Cause-and-Effect Chain', titleVi: 'Chuỗi nguyên nhân – kết quả', description: 'Order the molecular steps that occur when lactose enters an E. coli cell.', descriptionVi: 'Sắp xếp đúng thứ tự các bước phân tử xảy ra khi lactose xâm nhập vào tế bào E. coli.' },
        { id: 'whereIsLacI', type: 'identification', category: 'challenge', title: 'Where is lacI?', titleVi: 'Gene lacI nằm ở đâu?', description: 'Prove why the regulatory gene lacI is not part of the lac operon itself.', descriptionVi: 'Chứng minh lý do vì sao gene điều hòa lacI không thuộc cấu trúc của operon lac.' },
        { id: 'spotRegulationError', type: 'error-detection', category: 'challenge', title: 'Spot the Regulation Error', titleVi: 'Phát hiện lỗi sai cơ chế', description: 'Detect misconceptions regarding repressor binding, operator function, and inducer role.', descriptionVi: 'Phát hiện các nhận định sai về liên kết của protein ức chế, chức năng operator và vai trò chất cảm ứng.' },
        { id: 'mistakeReview', type: 'adaptive-review', category: 'adaptive', title: 'Adaptive Mistake Review', titleVi: 'Ôn tập lỗi sai thích ứng', description: 'Review challenging scenarios in prokaryotic gene regulation.', descriptionVi: 'Ôn tập lại các câu hỏi khó về điều hòa biểu hiện gene ở tế bào nhân sơ.' }
      ]
    },

    explain: {
      prompt: 'Explain how the lac operon switches from the OFF state to the ON state when lactose becomes available, and clarify the role of the regulatory gene lacI.',
      promptVi: 'Hãy giải thích cơ chế chuyển từ trạng thái TẮT sang BẬT của operon lac khi môi trường có lactose, đồng thời làm rõ vai trò của gene điều hòa lacI.',
      rubric: [
        { id: 'r1', text: 'Clarifies that regulatory gene lacI lies outside the lac operon', textVi: 'Làm rõ gene điều hòa lacI nằm ngoài cấu trúc của operon lac' },
        { id: 'r2', text: 'Describes repressor protein binding to operator in absence of lactose (OFF state)', textVi: 'Mô tả protein ức chế bám vào operator khi không có lactose làm operon đóng (OFF)' },
        { id: 'r3', text: 'Explains how lactose/inducer binds repressor and alters its shape in presence of lactose', textVi: 'Giải thích chất cảm ứng gắn vào protein ức chế làm biến đổi cấu hình không gian' },
        { id: 'r4', text: 'Explains detachment of repressor allowing RNA polymerase to transcribe lacZ, lacY, lacA', textVi: 'Nêu rõ protein ức chế tách khỏi operator giúp RNA polymerase phiên mã các gene cấu trúc' },
        { id: 'r5', text: 'Identifies biological significance of conserving cellular energy and resources', textVi: 'Chỉ ra ý nghĩa sinh học trong việc tiết kiệm năng lượng và vật chất của tế bào' }
      ]
    },

    checkReflect: {
      questions: [
        {
          id: 'q1',
          question: 'Which components constitute the structural architecture of the lac operon in E. coli?',
          questionVi: 'Những thành phần nào cấu tạo nên operon lac ở E. coli?',
          options: [
            { id: 'a', text: 'Promoter (P), Operator (O), and structural genes (lacZ, lacY, lacA)', textVi: 'Vùng khởi động (P), vùng vận hành (O) và các gene cấu trúc (lacZ, lacY, lacA)' },
            { id: 'b', text: 'Only the regulatory gene lacI', textVi: 'Chỉ duy nhất gene điều hòa lacI' },
            { id: 'c', text: 'Ribosomes and tRNA molecules', textVi: 'Ribosome và các phân tử tRNA' },
            { id: 'd', text: 'DNA polymerase and ligase', textVi: 'Enzyme DNA polymerase và ligase' }
          ],
          correctOptionId: 'a',
          explanation: 'The lac operon consists of promoter P, operator O, and structural genes lacZ, lacY, and lacA. Regulatory gene lacI is located outside the operon.'
        },
        {
          id: 'q2',
          question: 'What is the relationship between the regulatory gene lacI and the lac operon?',
          questionVi: 'Mối quan hệ giữa gene điều hòa lacI và operon lac là gì?',
          options: [
            { id: 'a', text: 'lacI is the fourth structural gene inside the operon', textVi: 'lacI là gene cấu trúc thứ tư nằm bên trong operon' },
            { id: 'b', text: 'lacI is located on a completely different organism', textVi: 'lacI nằm ở một loài sinh vật hoàn toàn khác' },
            { id: 'c', text: 'lacI is an independent regulatory gene situated upstream outside the operon', textVi: 'lacI là gene điều hòa độc lập nằm phía trước và ngoài operon' },
            { id: 'd', text: 'lacI is an RNA molecule that replaces mRNA', textVi: 'lacI là phân tử RNA thay thế mRNA' }
          ],
          correctOptionId: 'c',
          explanation: 'Constitutional rule: lacI possesses its own promoter and produces repressor protein; it is NOT part of the lac operon itself.'
        },
        {
          id: 'q3',
          question: 'When lactose is absent from the bacterial medium, what keeps the operon OFF?',
          questionVi: 'Khi môi trường nuôi cấy không có lactose, điều gì giữ cho operon ở trạng thái TẮT?',
          options: [
            { id: 'a', text: 'DNA polymerase destroys the promoter', textVi: 'DNA polymerase phá hủy vùng khởi động' },
            { id: 'b', text: 'Active repressor protein binds operator O and blocks RNA polymerase', textVi: 'Protein ức chế có hoạt tính bám vào operator O và ngăn chặn RNA polymerase' },
            { id: 'c', text: 'The bacterial cell loses all its ribosomes', textVi: 'Tế bào vi khuẩn mất toàn bộ ribosome' },
            { id: 'd', text: 'The structural genes mutate into non-coding DNA', textVi: 'Các gene cấu trúc đột biến thành DNA không mã hóa' }
          ],
          correctOptionId: 'b',
          explanation: 'In the absence of lactose, the active repressor maintains binding to the operator, physically stopping RNA polymerase from transcribing.'
        },
        {
          id: 'q4',
          question: 'What direct effect does the inducer have when lactose enters the cell?',
          questionVi: 'Chất cảm ứng có tác dụng trực tiếp gì khi lactose đi vào tế bào?',
          options: [
            { id: 'a', text: 'It acts as an RNA primer for transcription', textVi: 'Đóng vai trò như đoạn mồi RNA cho phiên mã' },
            { id: 'b', text: 'It destroys the operator DNA sequence', textVi: 'Nó phá hủy trình tự DNA vùng vận hành' },
            { id: 'c', text: 'It converts RNA into DNA', textVi: 'Nó biến đổi RNA thành DNA' },
            { id: 'd', text: 'It binds the repressor protein, altering its shape so it detaches from the operator', textVi: 'Gắn vào protein ức chế làm biến đổi cấu hình khiến nó rời khỏi vùng vận hành' }
          ],
          correctOptionId: 'd',
          explanation: 'The inducer binds allosterically to the repressor protein; the conformational change prevents the repressor from binding operator DNA.'
        },
        {
          id: 'q5',
          question: 'What is the overarching evolutionary advantage of gene regulation for bacterial cells?',
          questionVi: 'Lợi thế tiến hóa bao trùm của việc điều hòa biểu hiện gene đối với vi khuẩn là gì?',
          options: [
            { id: 'a', text: 'It prevents any mutations from ever occurring', textVi: 'Ngăn chặn hoàn toàn mọi đột biến có thể xảy ra' },
            { id: 'b', text: 'It conserves cellular energy and metabolites by producing enzymes only when needed', textVi: 'Tiết kiệm năng lượng và vật chất bằng cách chỉ sản xuất enzyme khi cần thiết' },
            { id: 'c', text: 'It eliminates the need for protein synthesis', textVi: 'Loại bỏ hoàn toàn nhu cầu tổng hợp protein' },
            { id: 'd', text: 'It allows the bacteria to live without carbon sources', textVi: 'Cho phép vi khuẩn sống mà không cần nguồn carbon' }
          ],
          correctOptionId: 'b',
          explanation: 'Gene regulation prevents wasteful enzyme synthesis, ensuring bacteria allocate limited energetic resources effectively to optimize survival.'
        }
      ]
    },

    routes: {
      discover: '#/gene-regulation/discover',
      biolexicon: '#/gene-regulation/biolexicon',
      architecture: '#/gene-regulation/architecture',
      mechanism: '#/gene-regulation/mechanism',
      visualLab: '#/gene-regulation/visual-lab',
      practice: '#/gene-regulation/practice',
      practiceResult: '#/gene-regulation/practice-result',
      explain: '#/gene-regulation/explain',
      checkReflect: '#/gene-regulation/check-reflect',
      progress: '#/my-progress/gene-regulation'
    },

    compatibility: {
      storageKey: 'biobridge-gene-regulation-state',
      legacyStorageKey: 'biobridge-gene-regulation-state',
      routePrefix: '#/gene-regulation'
    }
  };

  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_GENE_REGULATION = TOPIC_PACKAGE;
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
      window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
    }
  }
})();
