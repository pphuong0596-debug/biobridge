// BioBridge - Content Data
// Source of truth: docs/04_CONTENT_DATA.json
window.BIOBRIDGE_DATA = {
  project: {
    name: "BioBridge",
    module: "DNA Replication",
    moduleVi: "Tái bản DNA",
    subject: "Biology 12",
    unit: "Molecular Genetics",
    defaultLearningMode: "scaffold",
    totalLearningTime: 35,
    coreTermsCount: 12
  },

  // Canonical 8-stage Journey Configuration (docs/25C_STAGE_CONFIG_EXTRACTION.md)
  stages: [
    {
      id: "discover",
      legacyStateKey: "discover",
      type: "diagnostic",
      order: 1,
      title: "Discover",
      shortTitle: "Discover",
      name: "Discover",
      titleVi: "Khởi động",
      nameVi: "Khởi động",
      minutes: 3,
      duration: 3,
      cumulativeMinutes: 3,
      cumulativeTime: 3,
      progressOnComplete: 9,
      route: "#/dna-replication/discover",
      required: true,
      reviewable: true,
      startLabel: "START DISCOVER",
      resumeLabel: "CONTINUE TO DISCOVER",
      ctaLabel: "START DISCOVER",
      completionType: "diagnostic-complete"
    },
    {
      id: "biolexicon",
      legacyStateKey: "biolexicon",
      type: "vocabulary",
      order: 2,
      title: "BioLexicon",
      shortTitle: "BioLexicon",
      name: "BioLexicon",
      titleVi: "Từ vựng sinh học",
      nameVi: "Từ vựng sinh học",
      minutes: 5,
      duration: 5,
      cumulativeMinutes: 8,
      cumulativeTime: 8,
      progressOnComplete: 23,
      route: "#/dna-replication/biolexicon",
      required: true,
      reviewable: true,
      startLabel: "START BIOLEXICON",
      resumeLabel: "CONTINUE TO BIOLEXICON",
      ctaLabel: "CONTINUE TO BIOLEXICON",
      completionType: "vocabulary-explored"
    },
    {
      id: "unzipCopy",
      legacyStateKey: "unzipCopy",
      type: "concept-building",
      order: 3,
      title: "Unzip & Copy",
      shortTitle: "Unzip & Copy",
      name: "Unzip & Copy",
      titleVi: "Mở xoắn & Sao chép",
      nameVi: "Mở xoắn & Sao chép",
      minutes: 6,
      duration: 6,
      cumulativeMinutes: 14,
      cumulativeTime: 14,
      progressOnComplete: 40,
      route: "#/dna-replication/unzip-copy",
      required: true,
      reviewable: true,
      startLabel: "START UNZIP & COPY",
      resumeLabel: "CONTINUE TO UNZIP & COPY",
      ctaLabel: "CONTINUE TO UNZIP & COPY",
      completionType: "interactive-guided"
    },
    {
      id: "twoStrands",
      legacyStateKey: "twoStrands",
      type: "comparison",
      order: 4,
      title: "Two Strands — Two Strategies",
      shortTitle: "Two Strands",
      name: "Two Strands — Two Strategies",
      titleVi: "Hai mạch — Hai chiến lược",
      nameVi: "Hai mạch — Hai chiến lược",
      minutes: 4,
      duration: 4,
      cumulativeMinutes: 18,
      cumulativeTime: 18,
      progressOnComplete: 51,
      route: "#/dna-replication/two-strands",
      required: true,
      reviewable: true,
      startLabel: "START TWO STRANDS",
      resumeLabel: "CONTINUE TO TWO STRANDS",
      ctaLabel: "CONTINUE TO TWO STRANDS",
      completionType: "comparison-challenge"
    },
    {
      id: "visualLab",
      legacyStateKey: "visualLab",
      type: "interactive-lab",
      order: 5,
      title: "Visual Lab",
      shortTitle: "Visual Lab",
      name: "Visual Lab",
      titleVi: "Phòng thí nghiệm ảo",
      nameVi: "Phòng thí nghiệm ảo",
      minutes: 6,
      duration: 6,
      cumulativeMinutes: 24,
      cumulativeTime: 24,
      progressOnComplete: 69,
      route: "#/dna-replication/visual-lab",
      required: true,
      reviewable: true,
      startLabel: "START VISUAL LAB",
      resumeLabel: "CONTINUE TO VISUAL LAB",
      ctaLabel: "CONTINUE TO VISUAL LAB",
      completionType: "lab-construction"
    },
    {
      id: "practiceGames",
      legacyStateKey: "practiceGames",
      type: "practice",
      order: 6,
      title: "Practice & Games",
      shortTitle: "Practice & Games",
      name: "Practice & Games",
      titleVi: "Luyện tập & Trò chơi",
      nameVi: "Luyện tập & Trò chơi",
      minutes: 5,
      duration: 5,
      cumulativeMinutes: 29,
      cumulativeTime: 29,
      progressOnComplete: 83,
      route: "#/dna-replication/practice",
      aliases: ["#/dna-replication/practice-result"],
      required: true,
      reviewable: true,
      startLabel: "START PRACTICE & GAMES",
      resumeLabel: "CONTINUE TO PRACTICE & GAMES",
      ctaLabel: "CONTINUE TO PRACTICE & GAMES",
      completionType: "practice-core-complete",
      requiredActivityIds: ["enzymeMatch", "leadingLagging", "sequenceBuilder"]
    },
    {
      id: "explain",
      legacyStateKey: "explain",
      type: "production",
      order: 7,
      title: "Explain",
      shortTitle: "Explain",
      name: "Explain",
      titleVi: "Giải thích",
      nameVi: "Giải thích",
      minutes: 4,
      duration: 4,
      cumulativeMinutes: 33,
      cumulativeTime: 33,
      progressOnComplete: 94,
      route: "#/dna-replication/explain",
      required: true,
      reviewable: true,
      startLabel: "START EXPLAIN",
      resumeLabel: "CONTINUE TO EXPLAIN",
      ctaLabel: "CONTINUE TO EXPLAIN",
      completionType: "explanation-evaluated"
    },
    {
      id: "checkReflect",
      legacyStateKey: "checkReflect",
      type: "reflection-assessment",
      order: 8,
      title: "Check & Reflect",
      shortTitle: "Check & Reflect",
      name: "Check & Reflect",
      titleVi: "Kiểm tra & Phản chiếu",
      nameVi: "Kiểm tra & Phản chiếu",
      minutes: 2,
      duration: 2,
      cumulativeMinutes: 35,
      cumulativeTime: 35,
      progressOnComplete: 100,
      route: "#/dna-replication/check-reflect",
      required: true,
      reviewable: true,
      startLabel: "START CHECK & REFLECT",
      resumeLabel: "CONTINUE TO CHECK & REFLECT",
      ctaLabel: "CONTINUE TO CHECK & REFLECT",
      completionType: "final-check-reflection"
    }
  ],

  // Direct reference alias for legacy consumer compatibility
  get journey() {
    return this.stages;
  },

  goals: {
    biologyGoal: "Explain the mechanism and principles of DNA replication.",
    biologyGoalDetail: "Explain how DNA replicates and why the process is semi-conservative.",
    languageGoal: "Use scientific English to describe sequence, function, cause and comparison.",
    languageGoalDetail: "Use key scientific English terms to describe DNA replication accurately."
  },

  summaryMetrics: {
    time: "35 min",
    timeLabel: "Learning journey",
    terms: "12",
    termsLabel: "Core Biology terms",
    labSteps: "5",
    labStepsLabel: "Interactive lab steps",
    challenges: "6",
    challengesLabel: "Practice activities"
  },

  discover: {
    title: "Why Must DNA Be Copied?",
    titleVi: "Vì sao DNA cần được tái bản?",
    intro: "Before a cell divides, its DNA must be copied so that each daughter cell receives a complete set of genetic information.",
    introVi: "Trước khi tế bào phân chia, DNA phải được nhân đôi để mỗi tế bào con nhận được một bản sao đầy đủ thông tin di truyền.",
    keyIdea: "DNA replication occurs before cell division to preserve genetic information.",
    keyIdeaVi: "Tái bản DNA diễn ra trước khi phân bào nhằm bảo toàn thông tin di truyền.",
    questions: [
      {
        id: "d1",
        question: "Why must DNA be replicated before cell division?",
        questionVi: "Vì sao DNA phải được nhân đôi trước khi tế bào phân chia?",
        options: [
          "So each daughter cell receives a complete copy of genetic information",
          "So DNA can leave the nucleus",
          "So proteins can enter the cell",
          "So chromosomes disappear"
        ],
        optionsVi: [
          "Để mỗi tế bào con nhận được một bản sao đầy đủ thông tin di truyền",
          "Để DNA có thể rời khỏi nhân tế bào",
          "Để protein có thể đi vào trong tế bào",
          "Để các nhiễm sắc thể biến mất"
        ],
        correctIndex: 0,
        feedbackCorrect: "Correct. DNA is copied before cell division so each daughter cell receives a complete set of genetic information.",
        feedbackCorrectVi: "Chính xác. DNA được nhân đôi trước khi phân bào để mỗi tế bào con nhận được bộ thông tin di truyền hoàn chỉnh.",
        feedbackIncorrect: "Think about what each new daughter cell needs after cell division.",
        feedbackIncorrectVi: "Hãy suy nghĩ xem mỗi tế bào con mới cần gì sau khi phân chia tế bào."
      },
      {
        id: "d2",
        question: "Which base pairs with adenine in DNA?",
        questionVi: "Base nào bắt cặp với adenine trong phân tử DNA?",
        options: [
          "Cytosine",
          "Guanine",
          "Thymine",
          "Uracil"
        ],
        optionsVi: [
          "Cytosine (C)",
          "Guanine (G)",
          "Thymine (T)",
          "Uracil (U)"
        ],
        correctIndex: 2,
        feedbackCorrect: "Correct. In DNA, adenine pairs with thymine.",
        feedbackCorrectVi: "Chính xác. Trong phân tử DNA, adenine bắt cặp bổ sung với thymine (A–T).",
        feedbackIncorrect: "Remember the DNA base-pairing rule: A–T and G–C.",
        feedbackIncorrectVi: "Hãy nhớ nguyên tắc bổ sung trong DNA: A liên kết với T và G liên kết với C."
      },
      {
        id: "d3",
        question: "Which statement best describes complementary base pairing?",
        questionVi: "Phát biểu nào mô tả đúng nhất về nguyên tắc bổ sung giữa các base?",
        options: [
          "A pairs with T, and G pairs with C",
          "A pairs with G, and T pairs with C",
          "All bases can pair with each other",
          "Only A and T can form pairs"
        ],
        optionsVi: [
          "A liên kết với T, và G liên kết với C",
          "A liên kết với G, và T liên kết với C",
          "Tất cả các base đều có thể bắt cặp với nhau",
          "Chỉ có A và T mới có thể tạo thành cặp"
        ],
        correctIndex: 0,
        feedbackCorrect: "Correct. Complementary base pairing follows A–T and G–C.",
        feedbackCorrectVi: "Chính xác. Nguyên tắc bổ sung tuân thủ A–T và G–C.",
        feedbackIncorrect: "Review the standard DNA base-pairing rules.",
        feedbackIncorrectVi: "Hãy xem lại quy tắc bắt cặp bổ sung chuẩn trong phân tử DNA."
      }
    ]
  },

  biolexicon: {
    title: "Build Your DNA Replication Vocabulary",
    titleVi: "Xây dựng vốn từ về tái bản DNA",
    instruction: "Explore all 12 core terms before continuing.",
    terms: [
      {
        id: "dnaReplication",
        term: "DNA replication",
        vi: "Tái bản DNA",
        ipa: "/ˌdiː.enˈeɪ ˌrep.ləˈkeɪ.ʃən/",
        slowParts: ["D N A", "replication"],
        definition: "The process by which a DNA molecule is copied to produce two DNA molecules.",
        simpleExplanation: "DNA makes a copy of itself before cell division."
      },
      {
        id: "templateStrand",
        term: "template strand",
        vi: "mạch khuôn",
        ipa: "/ˈtem.plət strænd/",
        slowParts: ["template", "strand"],
        definition: "An original DNA strand that guides the formation of a complementary new strand.",
        simpleExplanation: "The original strand is used as a pattern for building a new strand."
      },
      {
        id: "replicationFork",
        term: "replication fork",
        vi: "chạc tái bản",
        ipa: "/ˌrep.ləˈkeɪ.ʃən fɔːrk/",
        slowParts: ["replication", "fork"],
        definition: "The Y-shaped region where the DNA double helix is opened and new DNA strands are synthesized.",
        simpleExplanation: "This is the region where DNA opens and copying takes place."
      },
      {
        id: "helicase",
        term: "helicase",
        vi: "enzyme helicase",
        ipa: "/ˈhel.ɪ.keɪs/",
        slowParts: ["helicase"],
        definition: "An enzyme that unwinds and separates the two strands of the DNA double helix.",
        simpleExplanation: "Helicase opens the DNA double helix."
      },
      {
        id: "dnaPolymerase",
        term: "DNA polymerase",
        vi: "enzyme DNA polymerase",
        ipa: "/ˌdiː.enˈeɪ pəˈlɪm.ə.reɪs/",
        slowParts: ["D N A", "polymerase"],
        definition: "An enzyme that adds complementary nucleotides to a growing DNA strand.",
        simpleExplanation: "DNA polymerase builds new DNA in the 5′ → 3′ direction."
      },
      {
        id: "primer",
        term: "primer",
        vi: "đoạn mồi",
        ipa: "/ˈpraɪ.mɚ/",
        slowParts: ["primer"],
        definition: "A short nucleic acid segment that provides a starting point for DNA synthesis.",
        simpleExplanation: "DNA polymerase needs a primer before it can begin adding DNA nucleotides."
      },
      {
        id: "leadingStrand",
        term: "leading strand",
        vi: "mạch dẫn đầu",
        ipa: "/ˈliː.dɪŋ strænd/",
        slowParts: ["leading", "strand"],
        definition: "The new DNA strand synthesized continuously in the same general direction as replication-fork movement.",
        simpleExplanation: "The leading strand is made continuously toward the replication fork."
      },
      {
        id: "laggingStrand",
        term: "lagging strand",
        vi: "mạch chậm",
        ipa: "/ˈlæɡ.ɪŋ strænd/",
        slowParts: ["lagging", "strand"],
        definition: "The new DNA strand synthesized discontinuously as short DNA fragments.",
        simpleExplanation: "The lagging strand is built in separate Okazaki fragments."
      },
      {
        id: "okazakiFragment",
        term: "Okazaki fragment",
        vi: "đoạn Okazaki",
        ipa: "/ˌoʊ.kəˈzɑː.ki ˈfræɡ.mənt/",
        slowParts: ["Okazaki", "fragment"],
        definition: "A short segment of newly synthesized DNA formed on the lagging strand.",
        simpleExplanation: "Okazaki fragments are short DNA pieces made on the lagging strand."
      },
      {
        id: "dnaLigase",
        term: "DNA ligase",
        vi: "enzyme DNA ligase",
        ipa: "/ˌdiː.enˈeɪ ˈlaɪ.ɡeɪs/",
        slowParts: ["D N A", "ligase"],
        definition: "An enzyme that joins adjacent DNA fragments by sealing breaks in the sugar-phosphate backbone.",
        simpleExplanation: "DNA ligase joins completed DNA fragments together."
      },
      {
        id: "complementaryBasePairing",
        term: "complementary base pairing",
        vi: "nguyên tắc bổ sung",
        ipa: "/ˌkɑːm.pləˈmen.t̬ɚ.i beɪs ˈper.ɪŋ/",
        slowParts: ["complementary", "base", "pairing"],
        definition: "The specific pairing of DNA bases in which adenine pairs with thymine and guanine pairs with cytosine.",
        simpleExplanation: "A pairs with T, and G pairs with C."
      },
      {
        id: "semiConservativeReplication",
        term: "semi-conservative replication",
        vi: "tái bản bán bảo tồn",
        ipa: "/ˌsem.i kənˈsɝː.və.t̬ɪv ˌrep.ləˈkeɪ.ʃən/",
        slowParts: ["semi-conservative", "replication"],
        definition: "A replication process in which each daughter DNA molecule contains one original strand and one newly synthesized strand.",
        simpleExplanation: "Each new DNA molecule contains one old strand and one new strand."
      }
    ],

    viSupport: {
      dnaReplication: "Quá trình nhân đôi phân tử DNA trước khi tế bào phân bào, đảm bảo truyền đạt thông tin di truyền chính xác sang các tế bào con.",
      templateStrand: "Mạch đơn DNA ban đầu đóng vai trò làm mẫu để hướng dẫn tổng hợp nên mạch mới bổ sung.",
      replicationFork: "Vùng hình chữ Y nơi chuỗi xoắn kép DNA được tháo xoắn và tách mạch để tổng hợp DNA mới.",
      helicase: "Enzyme bẻ gãy các liên kết hydro giữa hai mạch để tách chuỗi xoắn kép DNA thành hai mạch đơn.",
      dnaPolymerase: "Enzyme gắn các nucleotide tự do theo nguyên tắc bổ sung để kéo dài mạch mới theo chiều 5' → 3'.",
      primer: "Đoạn RNA ngắn cung cấp nhóm 3'-OH tự do để enzyme DNA polymerase có thể bắt đầu tổng hợp mạch mới.",
      leadingStrand: "Mạch mới được tổng hợp liên tục cùng chiều với hướng di chuyển của chạc tái bản.",
      laggingStrand: "Mạch mới được tổng hợp ngắt quãng ngược hướng di chuyển của chạc tái bản, tạo thành các đoạn Okazaki.",
      okazakiFragment: "Các đoạn DNA ngắn được tổng hợp trên mạch chậm trước khi được nối lại bởi enzyme DNA ligase.",
      dnaLigase: "Enzyme tạo liên kết phosphodiester hàn gắn các đoạn Okazaki trên mạch chậm thành mạch hoàn chỉnh.",
      complementaryBasePairing: "Nguyên tắc bắt cặp đặc hiệu giữa các base: Adenine liên kết với Thymine (A–T), Guanine liên kết với Cytosine (G–C).",
      semiConservativeReplication: "Nguyên tắc bán bảo tồn: mỗi phân tử DNA con tạo thành giữ lại một mạch khuôn cũ từ mẹ và một mạch mới tổng hợp."
    },

    aliases: {
      "dna polymerase": "dnaPolymerase",
      "polymerase": "dnaPolymerase",
      "dna ligase": "dnaLigase",
      "ligase": "dnaLigase",
      "helicase": "helicase",
      "primer": "primer",
      "rna primer": "primer",
      "leading strand": "leadingStrand",
      "leading strands": "leadingStrand",
      "lagging strand": "laggingStrand",
      "lagging strands": "laggingStrand",
      "okazaki fragment": "okazakiFragment",
      "okazaki fragments": "okazakiFragment",
      "okazaki": "okazakiFragment",
      "template strand": "templateStrand",
      "template strands": "templateStrand",
      "replication fork": "replicationFork",
      "replication forks": "replicationFork",
      "semi-conservative replication": "semiConservativeReplication",
      "semi conservative replication": "semiConservativeReplication",
      "semiconservative replication": "semiConservativeReplication",
      "semi-conservative": "semiConservativeReplication",
      "semiconservative": "semiConservativeReplication",
      "complementary base pairing": "complementaryBasePairing",
      "base pairing": "complementaryBasePairing",
      "dna replication": "dnaReplication"
    },

    ipa: {
      dnaReplication: '/ˌdiː.enˈeɪ ˌrep.ləˈkeɪ.ʃən/',
      templateStrand: '/ˈtem.plət strænd/',
      replicationFork: '/ˌrep.ləˈkeɪ.ʃən fɔːrk/',
      helicase: '/ˈhel.ɪ.keɪs/',
      dnaPolymerase: '/ˌdiː.enˈeɪ pəˈlɪm.ə.reɪs/',
      primer: '/ˈpraɪ.mɚ/',
      leadingStrand: '/ˈliː.dɪŋ strænd/',
      laggingStrand: '/ˈlæɡ.ɪŋ strænd/',
      okazakiFragment: '/ˌoʊ.kəˈzɑː.ki ˈfræɡ.mənt/',
      dnaLigase: '/ˌdiː.enˈeɪ ˈlaɪ.ɡeɪs/',
      complementaryBasePairing: '/ˌkɑːm.pləˈmen.t̬ɚ.i beɪs ˈper.ɪŋ/',
      semiConservativeReplication: '/ˌsem.i kənˈsɝː.və.t̬ɪv ˌrep.ləˈkeɪ.ʃən/'
    },

    slowParts: {
      dnaReplication: ["D N A", "replication"],
      templateStrand: ["template", "strand"],
      replicationFork: ["replication", "fork"],
      helicase: ["helicase"],
      dnaPolymerase: ["D N A", "polymerase"],
      primer: ["primer"],
      leadingStrand: ["leading", "strand"],
      laggingStrand: ["lagging", "strand"],
      okazakiFragment: ["Okazaki", "fragment"],
      dnaLigase: ["D N A", "ligase"],
      complementaryBasePairing: ["complementary", "base", "pairing"],
      semiConservativeReplication: ["semi-conservative", "replication"]
    },

    languageFrames: {
      dnaPolymerase: {
        frame: "The function of ______ is to ______.",
        example: "The function of DNA polymerase is to add complementary nucleotides to a growing DNA strand.",
        morphology: "polymerase (-ase → enzyme)",
        related: ['templateStrand', 'primer', 'leadingStrand', 'laggingStrand']
      },
      helicase: {
        frame: "The function of ______ is to ______.",
        example: "The function of helicase is to unwind and separate the two strands of the DNA double helix.",
        morphology: "helicase (helix + -ase → unwinding enzyme)",
        related: ['replicationFork', 'dnaPolymerase', 'templateStrand']
      },
      replicationFork: {
        frame: "The ______ is the Y-shaped region where ______.",
        example: "The replication fork is the Y-shaped region where DNA strands are separated and copied.",
        morphology: "replication fork (branching Y-shaped structure)",
        related: ['helicase', 'leadingStrand', 'laggingStrand']
      },
      primer: {
        frame: "A ______ provides the starting point for ______.",
        example: "A primer provides the starting point for DNA polymerase to begin synthesis.",
        morphology: "primer (prime [first] → starting sequence)",
        related: ['dnaPolymerase', 'laggingStrand', 'okazakiFragment']
      },
      leadingStrand: {
        frame: "The ______ is synthesized continuously toward the ______.",
        example: "The leading strand is synthesized continuously toward the replication fork in the 5′ → 3′ direction.",
        morphology: "leading (leads forward continuously)",
        related: ['laggingStrand', 'dnaPolymerase', 'replicationFork']
      },
      laggingStrand: {
        frame: "The ______ is synthesized discontinuously as short ______.",
        example: "The lagging strand is synthesized discontinuously as short Okazaki fragments in the 5′ → 3′ direction.",
        morphology: "lagging (lags behind in fragments)",
        related: ['okazakiFragment', 'dnaLigase', 'leadingStrand']
      },
      okazakiFragment: {
        frame: "______ are short segments of DNA formed on the ______ strand.",
        example: "Okazaki fragments are short segments of DNA formed on the lagging strand.",
        morphology: "named after Reiji & Tsuneko Okazaki",
        related: ['laggingStrand', 'dnaLigase', 'primer']
      },
      dnaLigase: {
        frame: "The role of ______ is to seal breaks between ______.",
        example: "The role of DNA ligase is to seal breaks between adjacent Okazaki fragments.",
        morphology: "ligase (ligare [to bind] + -ase → joining enzyme)",
        related: ['okazakiFragment', 'laggingStrand', 'dnaPolymerase']
      },
      complementaryBasePairing: {
        frame: "According to ______ , adenine pairs with ______ and guanine pairs with ______.",
        example: "According to complementary base pairing, adenine pairs with thymine (A–T) and guanine pairs with cytosine (G–C).",
        morphology: "complementary (matching partner bases)",
        related: ['templateStrand', 'dnaPolymerase', 'semiConservativeReplication']
      },
      semiConservativeReplication: {
        frame: "In ______ , each new molecule contains one ______ strand and one ______ strand.",
        example: "In semi-conservative replication, each new molecule contains one original strand and one newly synthesized strand.",
        morphology: "semi- (half) + conservative (preserved)",
        related: ['templateStrand', 'dnaReplication', 'complementaryBasePairing']
      },
      dnaReplication: {
        frame: "The process of ______ ensures that each daughter cell receives ______.",
        example: "The process of DNA replication ensures that each daughter cell receives a complete copy of genetic information.",
        morphology: "replication (replica [exact copy] + -tion)",
        related: ['semiConservativeReplication', 'templateStrand', 'dnaPolymerase']
      },
      templateStrand: {
        frame: "A ______ serves as a pattern for building a ______.",
        example: "A template strand serves as a pattern for building a complementary new DNA strand.",
        morphology: "template (master pattern / guide)",
        related: ['complementaryBasePairing', 'dnaPolymerase', 'leadingStrand']
      }
    }
  },

  scaffoldDictionary: {
    // 1. Biological Science Terms & Key Lesson Phrases
    "complementary": {
      type: "academic-science",
      vi: "bổ sung; tương ứng",
      enDefinition: "forming a matching pair according to a biological rule",
      viSupport: "Trong tái bản DNA, các base bổ sung bắt cặp đặc hiệu: A–T và G–C."
    },
    "strand": {
      type: "academic-science",
      vi: "mạch / chuỗi DNA",
      enDefinition: "a single chain of nucleotides linked together in a nucleic acid",
      viSupport: "Một trong hai chuỗi đơn polynucleotide tạo nên chuỗi xoắn kép DNA."
    },
    "strands": {
      type: "academic-science",
      vi: "mạch / chuỗi DNA",
      enDefinition: "single chains of nucleotides linked together in nucleic acids",
      viSupport: "Các chuỗi đơn polynucleotide cấu tạo nên phân tử DNA."
    },
    "template": {
      type: "academic-science",
      vi: "mạch khuôn / khuôn mẫu",
      enDefinition: "a biological pattern or guide directing the synthesis of a complementary molecule",
      viSupport: "Mạch DNA gốc được dùng làm khuôn mẫu để xây dựng mạch mới bổ sung."
    },
    "templates": {
      type: "academic-science",
      vi: "mạch khuôn / khuôn mẫu",
      enDefinition: "biological patterns or guides directing the synthesis of complementary molecules",
      viSupport: "Các mạch DNA gốc được dùng làm khuôn mẫu."
    },
    "fork": {
      type: "academic-science",
      vi: "chạc tái bản",
      enDefinition: "the Y-shaped junction where double-stranded DNA opens during replication",
      viSupport: "Điểm chẽ ba hình chữ Y nơi chuỗi xoắn kép DNA mở ra để tổng hợp mạch mới."
    },
    "forks": {
      type: "academic-science",
      vi: "chạc tái bản",
      enDefinition: "the Y-shaped junctions where double-stranded DNA opens during replication",
      viSupport: "Các điểm chẽ ba hình chữ Y nơi chuỗi xoắn kép DNA mở ra."
    },
    "genetic information": {
      type: "academic-science",
      vi: "thông tin di truyền",
      enDefinition: "the hereditary instructions stored in DNA sequences that direct cell traits",
      viSupport: "Thông tin mã hóa bởi trình tự các base trên DNA quy định tính trạng của sinh vật."
    },
    "daughter cell": {
      type: "academic-science",
      vi: "tế bào con",
      enDefinition: "either of the two new cells formed when a parent cell divides",
      viSupport: "Tế bào mới hình thành sau phân chia tế bào, nhận bộ thông tin di truyền hoàn chỉnh."
    },
    "daughter cells": {
      type: "academic-science",
      vi: "tế bào con",
      enDefinition: "new cells produced when a parent cell divides",
      viSupport: "Các tế bào mới nhận bộ thông tin di truyền từ tế bào mẹ."
    },
    "daughter strand": {
      type: "academic-science",
      vi: "mạch mới (mạch con)",
      enDefinition: "the newly synthesized DNA strand produced during DNA replication",
      viSupport: "Mạch DNA vừa mới được tổng hợp dựa trên mạch khuôn của mẹ."
    },
    "daughter strands": {
      type: "academic-science",
      vi: "mạch mới (mạch con)",
      enDefinition: "newly synthesized DNA strands produced during DNA replication",
      viSupport: "Các mạch DNA vừa mới được tổng hợp dựa trên mạch khuôn của mẹ."
    },
    "parental strand": {
      type: "academic-science",
      vi: "mạch mẹ (mạch gốc)",
      enDefinition: "the original pre-existing DNA strand serving as a template",
      viSupport: "Mạch DNA gốc ban đầu từ phân tử mẹ trước khi nhân đôi."
    },
    "parental strands": {
      type: "academic-science",
      vi: "mạch mẹ (mạch gốc)",
      enDefinition: "original pre-existing DNA strands serving as templates",
      viSupport: "Các mạch DNA ban đầu được giữ lại làm khuôn."
    },
    "parent strand": {
      type: "academic-science",
      vi: "mạch mẹ (mạch gốc)",
      enDefinition: "the original pre-existing DNA strand serving as a template",
      viSupport: "Mạch DNA gốc ban đầu từ phân tử mẹ."
    },
    "cell division": {
      type: "academic-science",
      vi: "phân chia tế bào (phân bào)",
      enDefinition: "the biological process by which a parent cell divides into daughter cells",
      viSupport: "Quá trình phân bào (nguyên phân hoặc giảm phân) tạo ra các tế bào mới."
    },
    "nucleotide": {
      type: "academic-science",
      vi: "nucleotide (đơn phân DNA)",
      enDefinition: "the monomer building block of DNA consisting of sugar, phosphate, and a nitrogenous base",
      viSupport: "Đơn phân cấu tạo nên chuỗi DNA gồm đường deoxyribose, phosphat và một base nitơ."
    },
    "nucleotides": {
      type: "academic-science",
      vi: "các nucleotide",
      enDefinition: "monomer building blocks of nucleic acids",
      viSupport: "Các đơn vị đơn phân tự do được ghép vào để tạo mạch DNA mới."
    },
    "base": {
      type: "academic-science",
      vi: "base nitơ (A, T, G, C)",
      enDefinition: "a nitrogen-containing biological molecule forming the genetic code in DNA",
      viSupport: "Các base nitơ tạo nên các bậc thang trong chuỗi xoắn kép DNA."
    },
    "bases": {
      type: "academic-science",
      vi: "các base nitơ",
      enDefinition: "nitrogenous bases (adenine, thymine, guanine, cytosine) in nucleic acids",
      viSupport: "Các phân tử base nitơ bắt cặp đặc hiệu theo A–T và G–C."
    },
    "base pair": {
      type: "academic-science",
      vi: "cặp base",
      enDefinition: "two complementary nitrogenous bases connected by hydrogen bonds",
      viSupport: "Cặp bazơ nitơ bổ sung liên kết với nhau bằng liên kết hydro (A=T, G≡C)."
    },
    "base pairs": {
      type: "academic-science",
      vi: "các cặp base",
      enDefinition: "pairs of complementary nucleotides across two DNA strands",
      viSupport: "Các cặp bazơ nitơ bổ sung trong chuỗi xoắn kép DNA."
    },
    "adenine": {
      type: "academic-science",
      vi: "Adenine (base A)",
      enDefinition: "a purine nitrogenous base that pairs specifically with thymine in DNA",
      viSupport: "Base nitơ nhóm purin bắt cặp với thymine bằng 2 liên kết hydro."
    },
    "thymine": {
      type: "academic-science",
      vi: "Thymine (base T)",
      enDefinition: "a pyrimidine nitrogenous base that pairs specifically with adenine in DNA",
      viSupport: "Base nitơ nhóm pyrimidine bắt cặp với adenine bằng 2 liên kết hydro."
    },
    "guanine": {
      type: "academic-science",
      vi: "Guanine (base G)",
      enDefinition: "a purine nitrogenous base that pairs specifically with cytosine in DNA",
      viSupport: "Base nitơ nhóm purin bắt cặp với cytosine bằng 3 liên kết hydro."
    },
    "cytosine": {
      type: "academic-science",
      vi: "Cytosine (base C)",
      enDefinition: "a pyrimidine nitrogenous base that pairs specifically with guanine in DNA",
      viSupport: "Base nitơ nhóm pyrimidine bắt cặp với guanine bằng 3 liên kết hydro."
    },
    "double helix": {
      type: "academic-science",
      vi: "chuỗi xoắn kép",
      enDefinition: "the three-dimensional spiral structure of two antiparallel DNA strands",
      viSupport: "Cấu trúc hai mạch polynucleotide xoắn đều quanh một trục tưởng tượng."
    },
    "antiparallel": {
      type: "academic-science",
      vi: "đối song song (ngược chiều)",
      enDefinition: "running in opposite directions; one strand runs 5′ to 3′ while the partner runs 3′ to 5′",
      viSupport: "Hai mạch DNA chạy song song nhưng theo hai chiều hóa học ngược nhau."
    },
    "hydrogen bond": {
      type: "academic-science",
      vi: "liên kết hydro",
      enDefinition: "a weak chemical bond between complementary nitrogenous bases in DNA",
      viSupport: "Liên kết hydro yếu giữa các base (A–T có 2 liên kết, G–C có 3 liên kết)."
    },
    "hydrogen bonds": {
      type: "academic-science",
      vi: "các liên kết hydro",
      enDefinition: "weak chemical bonds holding complementary base pairs together in DNA",
      viSupport: "Các liên kết hydro giữ hai mạch DNA với nhau nhưng dễ bị enzyme helicase bẻ gãy."
    },
    "phosphodiester bond": {
      type: "academic-science",
      vi: "liên kết phosphodiester",
      enDefinition: "a covalent bond forming the sugar-phosphate backbone of DNA",
      viSupport: "Liên kết cộng hóa trị bền vững nối các nucleotide trên cùng một mạch DNA."
    },
    "phosphodiester bonds": {
      type: "academic-science",
      vi: "các liên kết phosphodiester",
      enDefinition: "covalent bonds linking adjacent nucleotides along a nucleic acid strand",
      viSupport: "Các liên kết hóa học bền vững tạo nên khung xương DNA."
    },
    "sugar-phosphate backbone": {
      type: "academic-science",
      vi: "khung đường - phosphat",
      enDefinition: "the structural alternating sugar and phosphate chain of DNA",
      viSupport: "Khung sườn cấu trúc bên ngoài của chuỗi polynucleotide."
    },
    "5' to 3'": {
      type: "academic-science",
      vi: "chiều 5' đến 3'",
      enDefinition: "the mandatory chemical direction in which new DNA strands are synthesized",
      viSupport: "Chiều duy nhất mà enzyme DNA polymerase có thể gắn thêm nucleotide mới (vào đầu 3'-OH)."
    },
    "5' → 3'": {
      type: "academic-science",
      vi: "chiều 5' đến 3'",
      enDefinition: "the mandatory chemical direction in which new DNA strands are synthesized",
      viSupport: "Chiều duy nhất mà enzyme DNA polymerase có thể kéo dài mạch mới."
    },
    "5' to 3' direction": {
      type: "academic-science",
      vi: "chiều 5' đến 3'",
      enDefinition: "the orientation of DNA chain growth catalyzed by DNA polymerase",
      viSupport: "Chiều kéo dài chuỗi DNA từ đầu 5'-phosphate đến đầu 3'-OH."
    },
    "3' to 5'": {
      type: "academic-science",
      vi: "chiều 3' đến 5'",
      enDefinition: "the direction in which the template strand is read by DNA polymerase",
      viSupport: "Chiều đọc mạch khuôn của enzyme DNA polymerase."
    },
    "3' → 5'": {
      type: "academic-science",
      vi: "chiều 3' đến 5'",
      enDefinition: "the direction in which the template strand is read by DNA polymerase",
      viSupport: "Chiều đọc mạch khuôn của enzyme DNA polymerase."
    },
    "origin of replication": {
      type: "academic-science",
      vi: "điểm khởi đầu tái bản",
      enDefinition: "a specific DNA sequence where replication is initiated",
      viSupport: "Vị trí đặc hiệu trên phân tử DNA nơi các enzyme bắt đầu tháo xoắn để sao chép."
    },
    "replication bubble": {
      type: "academic-science",
      vi: "bong bóng tái bản",
      enDefinition: "an unwound open region of DNA where replication occurs bidirectionally",
      viSupport: "Vùng DNA mở rộng gồm hai chạc tái bản tiến về hai hướng."
    },
    "replication bubbles": {
      type: "academic-science",
      vi: "các bong bóng tái bản",
      enDefinition: "unwound regions of DNA where replication occurs",
      viSupport: "Các vùng mở xoắn trên nhiễm sắc thể sinh vật nhân thực."
    },
    "single-strand binding protein": {
      type: "academic-science",
      vi: "protein gắn mạch đơn (SSB)",
      enDefinition: "proteins that bind single DNA strands to prevent them from reannealing",
      viSupport: "Protein bám vào mạch đơn giữ hai mạch tách rời trong quá trình sao chép."
    },
    "single-strand binding proteins": {
      type: "academic-science",
      vi: "protein gắn mạch đơn (SSB)",
      enDefinition: "proteins stabilizing separated single strands of DNA",
      viSupport: "Các protein ổn định mạch đơn sau khi tháo xoắn."
    },
    "ssb": {
      type: "academic-science",
      vi: "protein SSB (gắn mạch đơn)",
      enDefinition: "single-strand DNA-binding proteins preventing premature annealing",
      viSupport: "Protein giữ hai mạch đơn không dính trở lại với nhau."
    },
    "rna primer": {
      type: "academic-science",
      vi: "đoạn mồi RNA",
      enDefinition: "a short RNA segment providing a 3'-OH starting point for DNA polymerase",
      viSupport: "Đoạn mồi ngắn do enzyme primase tổng hợp để cung cấp đầu 3'-OH tự do."
    },

    // 2. Academic Science Verbs & Core Lesson Vocabulary
    "accurately": {
      type: "academic",
      vi: "chính xác; đúng đắn",
      enDefinition: "in a way that is correct, exact, and without errors",
      viSupport: "Đảm bảo sao chép chính xác mà không để xảy ra sai sót đột biến."
    },
    "accurate": {
      type: "academic",
      vi: "chính xác; chuẩn xác",
      enDefinition: "correct in all details; exact",
      viSupport: "Tính chuẩn xác của quá trình nhân đôi DNA."
    },
    "copy": {
      type: "academic",
      vi: "sao chép; nhân bản",
      enDefinition: "to duplicate or make an identical version of genetic material",
      viSupport: "Tạo ra bản sao tương đồng từ bản mẫu DNA gốc."
    },
    "copies": {
      type: "academic",
      vi: "các bản sao",
      enDefinition: "reproduced duplicates of biological molecules",
      viSupport: "Các bản sao của phân tử DNA."
    },
    "copied": {
      type: "academic",
      vi: "được sao chép",
      enDefinition: "duplicated to produce an exact replica",
      viSupport: "Được nhân đôi trước khi tế bào bước vào phân chia."
    },
    "copying": {
      type: "academic",
      vi: "việc sao chép",
      enDefinition: "the act of duplicating DNA",
      viSupport: "Hoạt động sao chép vật chất di truyền."
    },
    "original": {
      type: "academic",
      vi: "ban đầu; gốc",
      enDefinition: "present from the beginning; the parental DNA molecule or strand",
      viSupport: "Phân tử hoặc mạch mẹ ban đầu trước khi nhân đôi."
    },
    "continuous": {
      type: "academic-science",
      vi: "liên tục",
      enDefinition: "forming an unbroken, uninterrupted sequence without stopping",
      viSupport: "Tổng hợp kéo dài liên tục cùng chiều mở của chạc tái bản (mạch dẫn đầu)."
    },
    "discontinuous": {
      type: "academic-science",
      vi: "ngắt quãng; gián đoạn",
      enDefinition: "occurring in separate segments or interrupted steps",
      viSupport: "Tổng hợp thành từng đoạn ngắn rời rạc (mạch chậm)."
    },
    "synthesize": {
      type: "academic-science",
      vi: "tổng hợp",
      enDefinition: "to assemble or build a biological molecule from constituent units",
      viSupport: "Gắn các nucleotide lại với nhau để tạo thành chuỗi DNA mới."
    },
    "synthesized": {
      type: "academic-science",
      vi: "được tổng hợp",
      enDefinition: "built or assembled from nucleotides",
      viSupport: "Được tạo thành từ các nucleotide tự do theo nguyên tắc bổ sung."
    },
    "synthesizes": {
      type: "academic-science",
      vi: "tổng hợp",
      enDefinition: "builds or produces a biological molecule",
      viSupport: "Enzyme tiến hành tổng hợp mạch mới."
    },
    "synthesizing": {
      type: "academic-science",
      vi: "đang tổng hợp",
      enDefinition: "actively assembling a polymer chain",
      viSupport: "Quá trình đang kéo dài chuỗi polynucleotide."
    },
    "synthesis": {
      type: "academic-science",
      vi: "sự tổng hợp",
      enDefinition: "the chemical creation of complex molecules from simpler components",
      viSupport: "Quá trình tổng hợp chuỗi DNA mới."
    },
    "toward": {
      type: "academic",
      vi: "về phía; hướng tới",
      enDefinition: "in the direction of a specified point",
      viSupport: "Cùng hướng (ví dụ: tổng hợp hướng về phía chạc tái bản)."
    },
    "away from": {
      type: "academic",
      vi: "xa khỏi; ngược hướng",
      enDefinition: "moving in a direction increasing distance from a reference point",
      viSupport: "Ngược hướng (ví dụ: tổng hợp đi ra xa khỏi chạc tái bản)."
    },
    "fragment": {
      type: "academic-science",
      vi: "đoạn; mảnh",
      enDefinition: "a small piece or separate section of a larger biological polymer",
      viSupport: "Đoạn ngắn rời rạc (như đoạn Okazaki trên mạch chậm)."
    },
    "fragments": {
      type: "academic-science",
      vi: "các đoạn; mảnh",
      enDefinition: "short pieces or separate sections of a larger biological polymer",
      viSupport: "Các đoạn ngắn rời rạc (như các đoạn Okazaki)."
    },
    "join": {
      type: "academic",
      vi: "nối lại; liên kết",
      enDefinition: "to connect or bond separate fragments into an unbroken chain",
      viSupport: "Hàn gắn các đoạn Okazaki lại bằng enzyme ligase."
    },
    "joins": {
      type: "academic",
      vi: "nối; liên kết",
      enDefinition: "connects or bonds two pieces together",
      viSupport: "Enzyme DNA ligase nối các đoạn DNA lại với nhau."
    },
    "joined": {
      type: "academic",
      vi: "được nối lại",
      enDefinition: "bonded together into a continuous chain",
      viSupport: "Được gắn kết thành mạch liên tục hoàn chỉnh."
    },
    "joining": {
      type: "academic",
      vi: "việc nối; liên kết",
      enDefinition: "the act of sealing breaks between fragments",
      viSupport: "Quá trình nối các đoạn Okazaki."
    },
    "separate": {
      type: "academic",
      vi: "tách rời",
      enDefinition: "to divide or part paired structures from each other",
      viSupport: "Tách hai mạch đơn của chuỗi xoắn kép DNA."
    },
    "separates": {
      type: "academic",
      vi: "tách",
      enDefinition: "divides paired molecular structures",
      viSupport: "Helicase tách hai mạch đơn DNA."
    },
    "separated": {
      type: "academic",
      vi: "đã tách rời",
      enDefinition: "divided into single individual strands",
      viSupport: "Hai mạch đơn đã được tách ra để làm khuôn."
    },
    "separating": {
      type: "academic",
      vi: "việc tách",
      enDefinition: "the action of dividing paired strands",
      viSupport: "Hành động tách rời hai mạch polynucleotide."
    },
    "unzip": {
      type: "academic-science",
      vi: "mở xoắn; tách mạch",
      enDefinition: "to separate the two strands of a DNA double helix",
      viSupport: "Tách hai mạch đơn của chuỗi xoắn kép DNA (nhờ enzyme helicase)."
    },
    "unzips": {
      type: "academic-science",
      vi: "mở xoắn; tách mạch",
      enDefinition: "separates the two strands of a DNA double helix",
      viSupport: "Enzyme helicase mở xoắn và tách hai mạch DNA."
    },
    "unwind": {
      type: "academic-science",
      vi: "tháo xoắn",
      enDefinition: "to untwist the double-helical structure of DNA",
      viSupport: "Làm duỗi xoắn chuỗi xoắn kép DNA để enzyme tiếp cận."
    },
    "unwinds": {
      type: "academic-science",
      vi: "tháo xoắn",
      enDefinition: "untwists double-stranded helical nucleic acids",
      viSupport: "Enzyme helicase làm tháo xoắn phân tử DNA."
    },
    "unwound": {
      type: "academic-science",
      vi: "đã tháo xoắn",
      enDefinition: "opened from a helical to a relaxed separated state",
      viSupport: "Vùng DNA đã được mở xoắn để sao chép."
    },
    "unwinding": {
      type: "academic-science",
      vi: "sự tháo xoắn",
      enDefinition: "the process of opening up the DNA double helix",
      viSupport: "Quá trình tháo xoắn phân tử DNA."
    },
    "replicate": {
      type: "academic-science",
      vi: "tái bản; nhân đôi",
      enDefinition: "to duplicate genetic material to make an identical copy",
      viSupport: "Tạo ra bản sao tương đồng của phân tử DNA."
    },
    "replicates": {
      type: "academic-science",
      vi: "nhân đôi; tái bản",
      enDefinition: "duplicates genetic material",
      viSupport: "Phân tử DNA tự nhân đôi."
    },
    "replicated": {
      type: "academic-science",
      vi: "đã được nhân đôi",
      enDefinition: "duplicated into two identical copies",
      viSupport: "DNA đã hoàn tất quá trình nhân đôi."
    },
    "replicating": {
      type: "academic-science",
      vi: "đang nhân đôi",
      enDefinition: "in the process of duplicating",
      viSupport: "Đang diễn ra quá trình nhân đôi DNA."
    },
    "replication": {
      type: "academic-science",
      vi: "sự tái bản; sự nhân đôi",
      enDefinition: "the biological process of duplicating DNA molecules",
      viSupport: "Cơ chế nhân đôi bộ máy di truyền ở sinh vật."
    },
    "mechanism": {
      type: "academic",
      vi: "cơ chế",
      enDefinition: "the detailed system of biochemical steps performing a function",
      viSupport: "Trình tự và quy luật hoạt động của các enzyme trong tế bào."
    },
    "mechanisms": {
      type: "academic",
      vi: "các cơ chế",
      enDefinition: "systems of biochemical interactions",
      viSupport: "Các cơ chế sinh học phân tử."
    },
    "process": {
      type: "academic",
      vi: "quá trình; tiến trình",
      enDefinition: "a series of biological events leading to a result",
      viSupport: "Diễn biến nối tiếp nhau để hoàn thành sao chép DNA."
    },
    "processes": {
      type: "academic",
      vi: "các quá trình",
      enDefinition: "series of biological events",
      viSupport: "Các tiến trình sinh học trong tế bào."
    },
    "sequence": {
      type: "academic-science",
      vi: "trình tự",
      enDefinition: "the specific linear order of nucleotides in nucleic acids",
      viSupport: "Thứ tự sắp xếp các base nitơ (A, T, G, C) trên mạch DNA."
    },
    "sequences": {
      type: "academic-science",
      vi: "các trình tự",
      enDefinition: "linear orders of nucleotides in DNA or RNA",
      viSupport: "Các trình tự nucleotide trên hệ gen."
    },
    "function": {
      type: "academic",
      vi: "chức năng; vai trò",
      enDefinition: "the biological activity or purpose of an enzyme or structure",
      viSupport: "Nhiệm vụ sinh học chuyên biệt của phân tử hoặc enzyme."
    },
    "functions": {
      type: "academic",
      vi: "các chức năng",
      enDefinition: "biological activities or purposes",
      viSupport: "Các vai trò sinh học khác nhau."
    },
    "compare": {
      type: "academic",
      vi: "so sánh",
      enDefinition: "to examine similarities and differences between entities",
      viSupport: "Đối chiếu giữa hai đối tượng sinh học (như mạch dẫn đầu và mạch chậm)."
    },
    "compares": {
      type: "academic",
      vi: "so sánh",
      enDefinition: "examines differences and similarities",
      viSupport: "Đối chiếu các đặc điểm khoa học."
    },
    "compared": {
      type: "academic",
      vi: "được so sánh",
      enDefinition: "examined for differences and similarities",
      viSupport: "Được đặt cạnh nhau để đối chiếu."
    },
    "comparing": {
      type: "academic",
      vi: "việc so sánh",
      enDefinition: "the act of analyzing similarities and differences",
      viSupport: "Hoạt động phân tích so sánh các cơ chế."
    },
    "identify": {
      type: "academic",
      vi: "xác định; nhận diện",
      enDefinition: "to recognize and name a specific component or function",
      viSupport: "Nhận biết chính xác tên gọi hoặc vai trò của enzyme/cấu trúc."
    },
    "identifies": {
      type: "academic",
      vi: "nhận diện",
      enDefinition: "recognizes and names a component",
      viSupport: "Chỉ ra đúng cấu trúc hoặc loại phân tử."
    },
    "identified": {
      type: "academic",
      vi: "đã xác định",
      enDefinition: "recognized and named correctly",
      viSupport: "Đã được nhận biết chính xác."
    },
    "identifying": {
      type: "academic",
      vi: "việc xác định",
      enDefinition: "the act of recognizing components",
      viSupport: "Quá trình xác định các thành phần sinh học."
    },
    "explain": {
      type: "academic",
      vi: "giải thích",
      enDefinition: "to describe how and why a biological phenomenon occurs",
      viSupport: "Trình bày rõ ràng nguyên nhân và cơ chế hoạt động sinh học."
    },
    "explains": {
      type: "academic",
      vi: "giải thích",
      enDefinition: "describes how and why a phenomenon occurs",
      viSupport: "Trình bày cơ chế sinh học."
    },
    "explained": {
      type: "academic",
      vi: "đã giải thích",
      enDefinition: "described clearly with reasoning",
      viSupport: "Đã được làm rõ về mặt khoa học."
    },
    "explaining": {
      type: "academic",
      vi: "việc giải thích",
      enDefinition: "the act of describing mechanisms",
      viSupport: "Hành động giải thích cơ chế."
    },
    "evidence": {
      type: "academic",
      vi: "bằng chứng; chứng cứ khoa học",
      enDefinition: "experimental data that supports a scientific claim or model",
      viSupport: "Cơ sở dữ liệu thực nghiệm chứng minh giả thuyết khoa học."
    },
    "confidence": {
      type: "academic",
      vi: "sự tự tin; độ chắc chắn",
      enDefinition: "the degree of certainty in a scientific answer or conclusion",
      viSupport: "Mức độ tin cậy vào kết luận khoa học."
    },
    "review": {
      type: "academic",
      vi: "ôn tập; xem lại",
      enDefinition: "to re-examine key concepts and feedback to reinforce mastery",
      viSupport: "Xem lại và củng cố các khái niệm trọng tâm."
    },
    "reviews": {
      type: "academic",
      vi: "ôn tập; đánh giá",
      enDefinition: "re-examines concepts to reinforce learning",
      viSupport: "Xem lại nội dung đã học."
    },
    "reviewed": {
      type: "academic",
      vi: "đã ôn tập",
      enDefinition: "re-examined and studied again",
      viSupport: "Đã được củng cố lại."
    },
    "reviewing": {
      type: "academic",
      vi: "việc ôn tập",
      enDefinition: "the act of revisiting learning materials",
      viSupport: "Hoạt động ôn luyện kiến thức."
    }
  },

  unzipCopy: {
    title: "Unzip & Copy",
    titleVi: "Mở xoắn & Sao chép",
    subtitle: "How does one DNA molecule become two?",
    subtitleVi: "DNA mở xoắn và bắt đầu tái bản như thế nào?",
    steps: [
      {
        number: 1,
        label: "OPEN",
        labelVi: "MỞ XOẮN",
        title: "DNA opens at the replication fork",
        titleVi: "DNA tháo xoắn và hai mạch mẹ tách nhau tại chạc tái bản",
        summary: "Helicase opens the double helix.",
        summaryVi: "Helicase tháo xoắn chuỗi xoắn kép.",
        text: "Helicase unwinds the double helix and separates the two original DNA strands by breaking hydrogen bonds.",
        textVi: "DNA tháo xoắn và hai mạch mẹ tách nhau tại chạc tái bản."
      },
      {
        number: 2,
        label: "TEMPLATE",
        labelVi: "MẠCH KHUÔN",
        title: "Each parental strand acts as a template",
        titleVi: "Mỗi mạch DNA mẹ đóng vai trò là mạch khuôn",
        summary: "Each original strand serves as a template.",
        summaryVi: "Mỗi mạch mẹ đóng vai trò làm khuôn mẫu.",
        text: "Each separated parental strand guides the formation of a complementary new strand. Each original strand acts as a template.",
        textVi: "Mỗi mạch DNA mẹ đóng vai trò là mạch khuôn để hướng dẫn tổng hợp mạch mới bổ sung."
      },
      {
        number: 3,
        label: "PAIR",
        labelVi: "BẮT CẶP",
        title: "Complementary nucleotides pair with each template strand",
        titleVi: "Các nucleotide tự do bắt cặp bổ sung với mạch khuôn theo A–T và G–C",
        summary: "Complementary bases pair: A–T and G–C.",
        summaryVi: "Các base bổ sung bắt cặp: A–T và G–C.",
        text: "A pairs with T, and G pairs with C. Specific hydrogen bonds stabilize each complementary pair (A–T: 2 bonds, G–C: 3 bonds).",
        textVi: "Các nucleotide tự do bắt cặp bổ sung với mạch khuôn theo A–T và G–C."
      },
      {
        number: 4,
        label: "BUILD",
        labelVi: "TỔNG HỢP",
        title: "DNA polymerase extends the new strand 5′ → 3′",
        titleVi: "DNA polymerase kéo dài mạch DNA mới theo chiều 5′ → 3′",
        summary: "DNA polymerase extends new DNA 5′ → 3′.",
        summaryVi: "DNA polymerase kéo dài mạch mới 5′ → 3′.",
        text: "DNA polymerase adds complementary nucleotides to the growing DNA strand. New DNA is synthesized only in the 5′ → 3′ direction.",
        textVi: "DNA polymerase kéo dài mạch DNA mới theo chiều 5′ → 3′."
      }
    ],

    stepDetails: [
      {
        num: 1,
        tagEn: "STEP 1: OPEN",
        tagVi: "BƯỚC 1: MỞ XOẮN",
        tagBridge: "STEP 1: OPEN • MỞ XOẮN",
        title: "DNA opens at the replication fork",
        titleVi: "DNA tháo xoắn và hai mạch mẹ tách nhau tại chạc tái bản",
        desc: "Helicase unwinds the double helix and separates the two original DNA strands by breaking hydrogen bonds.",
        descVi: "DNA tháo xoắn và hai mạch mẹ tách nhau tại chạc tái bản.",
        summary: "Helicase opens the double helix.",
        summaryVi: "Helicase tháo xoắn chuỗi xoắn kép."
      },
      {
        num: 2,
        tagEn: "STEP 2: TEMPLATE",
        tagVi: "BƯỚC 2: MẠCH KHUÔN",
        tagBridge: "STEP 2: TEMPLATE • MẠCH KHUÔN",
        title: "Each parental strand acts as a template",
        titleVi: "Mỗi mạch DNA mẹ đóng vai trò là mạch khuôn",
        desc: "Each separated parental strand guides the formation of a complementary new strand. Each original strand acts as a template.",
        descVi: "Mỗi mạch DNA mẹ đóng vai trò là mạch khuôn.",
        summary: "Each original strand serves as a template.",
        summaryVi: "Mỗi mạch mẹ làm khuôn mẫu."
      },
      {
        num: 3,
        tagEn: "STEP 3: PAIR",
        tagVi: "BƯỚC 3: BẮT CẶP",
        tagBridge: "STEP 3: PAIR • BẮT CẶP",
        title: "Complementary nucleotides pair with each template strand",
        titleVi: "Các nucleotide tự do bắt cặp bổ sung với mạch khuôn theo A–T và G–C",
        desc: "Complementary nucleotides pair with each template strand. Specific hydrogen bonds stabilize each complementary pair (A–T: 2 bonds, G–C: 3 bonds).",
        descVi: "Các nucleotide tự do bắt cặp bổ sung với mạch khuôn theo A–T và G–C.",
        summary: "Complementary bases pair: A–T and G–C.",
        summaryVi: "Các base bổ sung bắt cặp: A–T và G–C."
      },
      {
        num: 4,
        tagEn: "STEP 4: BUILD",
        tagVi: "BƯỚC 4: TỔNG HỢP",
        tagBridge: "STEP 4: BUILD • TỔNG HỢP",
        title: "DNA polymerase extends the new strand 5′ → 3′",
        titleVi: "DNA polymerase kéo dài mạch DNA mới theo chiều 5′ → 3′",
        desc: "DNA polymerase adds complementary nucleotides to the growing DNA strand. New DNA is synthesized only in the 5′ → 3′ direction.",
        descVi: "DNA polymerase kéo dài mạch DNA mới theo chiều 5′ → 3′.",
        summary: "DNA polymerase extends new DNA 5′ → 3′.",
        summaryVi: "DNA polymerase kéo dài mạch mới 5′ → 3′."
      }
    ],
    sequenceExample: {
      template: "3′ — A T G C C A — 5′",
      newStrand: "5′ — T A C G G T — 3′"
    },
    keyIdea: "Each original DNA strand acts as a template for a new complementary strand.",
    keyIdeaVi: "Mỗi mạch DNA mẹ đóng vai trò là mạch khuôn để tổng hợp mạch mới bổ sung.",
    keyIdeaSub: "Both new DNA strands are synthesized in the 5′ → 3′ direction.",
    keyIdeaSubVi: "Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.",
    scienceSentences: "DNA replication begins when helicase opens the double helix. A new DNA strand forms by complementary base pairing.",
    scienceSentencesVi: "Quá trình tái bản DNA bắt đầu khi helicase mở chuỗi xoắn kép. Mạch DNA mới hình thành theo nguyên tắc bắt cặp bổ sung.",
    noticeItems: [
      { en: "Helicase opens the double helix.", vi: "Helicase mở xoắn chuỗi xoắn kép." },
      { en: "Each original strand serves as a template.", vi: "Mỗi mạch mẹ đóng vai trò làm mạch khuôn." },
      { en: "Complementary base pairing follows A–T and G–C.", vi: "Bắt cặp bổ sung theo nguyên tắc A–T và G–C." },
      { en: "DNA polymerase adds complementary nucleotides.", vi: "DNA polymerase gắn các nucleotide bổ sung." },
      { en: "New DNA is synthesized 5′ → 3′.", vi: "Mạch mới luôn được tổng hợp theo chiều 5′ → 3′." }
    ],
    coreTerms: [
      { id: "helicase", en: "helicase", vi: "enzyme tháo xoắn" },
      { id: "templateStrand", en: "template strand", vi: "mạch khuôn" },
      { id: "basePairing", en: "complementary base pairing", vi: "bắt cặp bổ sung" },
      { id: "dnaPolymerase", en: "DNA polymerase", vi: "enzyme DNA polymerase" }
    ],
    misconceptions: [
      {
        claim: "The same enzyme opens DNA and builds new DNA.",
        claimVi: "Cùng một enzyme vừa mở xoắn vừa tổng hợp DNA mới.",
        fact: "Helicase opens DNA. DNA polymerase builds new DNA.",
        factVi: "Helicase mở xoắn DNA. DNA polymerase tổng hợp DNA mới."
      },
      {
        claim: "New DNA can be synthesized in either direction.",
        claimVi: "DNA mới có thể được tổng hợp theo bất kỳ chiều nào.",
        fact: "New DNA is synthesized only in the 5′ → 3′ direction.",
        factVi: "Mạch DNA mới chỉ được tổng hợp theo chiều 5′ → 3′."
      }
    ],
    quickCheck: {
      question: "Which statement is correct?",
      questionVi: "Khẳng định nào sau đây là chính xác?",
      options: [
        "DNA polymerase opens the DNA double helix.",
        "Helicase opens the DNA and exposes template strands.",
        "DNA polymerase synthesizes new DNA in the 3′ → 5′ direction."
      ],
      optionsVi: [
        "DNA polymerase mở xoắn chuỗi xoắn kép DNA.",
        "Helicase mở xoắn DNA và làm lộ các mạch khuôn.",
        "DNA polymerase tổng hợp mạch mới theo chiều 3′ → 5′."
      ],
      correctIndex: 1,
      feedbackCorrect: "Correct ✓ Helicase opens the double helix and exposes the template strands.",
      feedbackCorrectVi: "Chính xác ✓ Helicase mở xoắn chuỗi xoắn kép và làm lộ các mạch khuôn.",
      feedbackIncorrect: "Not quite. Review which enzyme opens DNA and which enzyme builds new DNA.",
      feedbackIncorrectVi: "Chưa chính xác. Hãy ôn lại enzyme nào mở xoắn DNA và enzyme nào tổng hợp mạch mới."
    }
  },

  twoStrands: {
    title: "Two Strands — Two Strategies",
    titleVi: "Hai mạch — Hai chiến lược",
    subtitle: "Continuous vs. Discontinuous Synthesis",
    subtitleVi: "Tổng hợp liên tục và gián đoạn tại chạc tái bản",
    goldenRule: {
      header: "MANDATORY SCIENTIFIC PRINCIPLE",
      headerVi: "NGUYÊN TẮC BẮT BUỘC",
      main: "Both New Strands Are Synthesized Strictly in the 5′ → 3′ Direction",
      mainVi: "Cả hai mạch mới đều được tổng hợp tuyệt đối theo chiều 5′ → 3′",
      desc: "Because DNA polymerase can only add nucleotides to a free 3′-OH group, it moves strictly in the 5′ → 3′ direction. Since the two template strands run in opposite directions (antiparallel), one new strand is synthesized continuously toward the replication fork, while the other must be synthesized discontinuously away from the fork.",
      descVi: "Vì DNA polymerase chỉ có thể gắn nucleotide vào nhóm 3′-OH tự do, nó di chuyển tuyệt đối theo chiều 5′ → 3′. Do hai mạch khuôn có chiều đối song song ngược nhau, một mạch mới được tổng hợp liên tục hướng về phía chạc tái bản, trong khi mạch kia phải được tổng hợp gián đoạn ra xa khỏi chạc."
    },
    leadingStrand: {
      name: "Leading Strand",
      nameVi: "Mạch dẫn đầu",
      summary: "New DNA is synthesized continuously 5′ → 3′ toward the replication fork.",
      summaryVi: "Mạch DNA mới được tổng hợp liên tục theo chiều 5′ → 3′ hướng về phía chạc tái bản.",
      features: [
        {
          label: "Continuous synthesis",
          labelVi: "Tổng hợp liên tục",
          detail: "Elongates smoothly without interruption in the exact direction the fork unzips.",
          detailVi: "Kéo dài liên tục không ngắt quãng cùng chiều với hướng mở của chạc tái bản."
        },
        {
          label: "One initial RNA primer",
          labelVi: "Một đoạn mồi RNA ban đầu",
          detail: "Requires only a single primer at the origin to initiate synthesis.",
          detailVi: "Chỉ cần một đoạn mồi ban đầu tại điểm gốc để bắt đầu tổng hợp."
        },
        {
          label: "Toward the replication fork",
          labelVi: "Hướng về phía chạc tái bản",
          detail: "DNA polymerase follows right behind helicase as parental strands open.",
          detailVi: "DNA polymerase di chuyển ngay sau helicase khi các mạch mẹ mở ra."
        },
        {
          label: "Direction 5′ → 3′",
          labelVi: "Chiều tổng hợp 5′ → 3′",
          detail: "New nucleotides are added to the growing 3′-OH end.",
          detailVi: "Các nucleotide mới luôn được gắn vào đầu 3′-OH tự do."
        }
      ]
    },
    laggingStrand: {
      name: "Lagging Strand",
      nameVi: "Mạch theo sau",
      summary: "New DNA is synthesized discontinuously as Okazaki fragments. Each fragment is extended 5′ → 3′ away from the replication fork.",
      summaryVi: "Mạch DNA mới được tổng hợp gián đoạn thành các đoạn Okazaki. Mỗi đoạn được kéo dài theo chiều 5′ → 3′ ra xa khỏi chạc tái bản.",
      features: [
        {
          label: "Discontinuous synthesis",
          labelVi: "Tổng hợp gián đoạn",
          detail: "Synthesized discontinuously in short Okazaki fragments, each extended 5′ → 3′ away from the replication fork.",
          detailVi: "Tổng hợp ngắt quãng thành các đoạn Okazaki ngắn, mỗi đoạn được kéo dài theo chiều 5′ → 3′ ra xa khỏi chạc tái bản."
        },
        {
          label: "Multiple RNA primers",
          labelVi: "Nhiều đoạn mồi RNA",
          detail: "Each individual Okazaki fragment requires its own fresh primer to provide a starting 3′-OH.",
          detailVi: "Mỗi đoạn Okazaki cần một đoạn mồi riêng để cung cấp đầu 3′-OH khởi đầu."
        },
        {
          label: "Away from the replication fork",
          labelVi: "Ra xa khỏi chạc tái bản",
          detail: "Synthesis points away from the fork, in the direction opposite to helicase unwinding.",
          detailVi: "Hướng tổng hợp đi ra xa khỏi chạc, ngược chiều với hướng mở của helicase."
        },
        {
          label: "DNA ligase joins adjacent completed fragments",
          labelVi: "DNA ligase nối các đoạn",
          detail: "Seals backbone nicks by forming phosphodiester bonds to create a continuous strand.",
          detailVi: "Hàn gắn các vết đứt giữa các đoạn Okazaki kế cận bằng liên kết phosphodiester để tạo thành mạch liên tục."
        }
      ]
    },
    comparisonTable: [
      {
        feature: "Synthesis Pattern",
        featureVi: "Hình thức tổng hợp",
        leading: "Continuous",
        leadingVi: "Liên tục",
        lagging: "Discontinuous in Okazaki fragments",
        laggingVi: "Gián đoạn thành các đoạn Okazaki"
      },
      {
        feature: "Direction Relative to Fork",
        featureVi: "Hướng so với chạc tái bản",
        leading: "Toward the replication fork",
        leadingVi: "Cùng chiều mở chạc",
        lagging: "Away from the replication fork",
        laggingVi: "Ngược chiều mở chạc"
      },
      {
        feature: "Chemical Synthesis Direction",
        featureVi: "Chiều tổng hợp hóa học",
        leading: "Strictly 5′ → 3′",
        leadingVi: "Tuyệt đối theo chiều 5′ → 3′",
        lagging: "Strictly 5′ → 3′ (per fragment)",
        laggingVi: "Tuyệt đối theo chiều 5′ → 3′ (từng đoạn)"
      },
      {
        feature: "RNA Primers Required",
        featureVi: "Số đoạn mồi RNA cần thiết",
        leading: "Only 1 initial primer",
        leadingVi: "Chỉ 1 đoạn mồi ban đầu",
        lagging: "Multiple primers (one per Okazaki fragment)",
        laggingVi: "Nhiều đoạn mồi (1 cho mỗi đoạn Okazaki)"
      },
      {
        feature: "Okazaki Fragments",
        featureVi: "Đoạn Okazaki",
        leading: "None",
        leadingVi: "Không có",
        lagging: "Present (synthesized and joined)",
        laggingVi: "Có (được tổng hợp và nối lại)"
      },
      {
        feature: "DNA Ligase Role",
        featureVi: "Vai trò của DNA ligase",
        leading: "Minimal (at circular end/origin)",
        leadingVi: "Tối thiểu (tại điểm kết thúc/khởi đầu)",
        lagging: "Essential to seal nicks between adjacent fragments",
        laggingVi: "Thiết yếu để hàn gắn vết đứt giữa các đoạn kế cận"
      },
      {
        feature: "Template Orientation into Fork",
        featureVi: "Chiều mạch khuôn hướng vào chạc",
        leading: "3′ → 5′ into the fork",
        leadingVi: "3′ → 5′ hướng vào chạc",
        lagging: "5′ → 3′ into the fork",
        laggingVi: "5′ → 3′ hướng vào chạc"
      }
    ],
    misconceptions: [
      {
        claim: "“The lagging strand is synthesized in the 3′ → 5′ direction.”",
        claimVi: "“Mạch theo sau được tổng hợp theo chiều 3′ → 5′.”",
        fact: "DNA polymerase NEVER synthesizes 3′ → 5′. Both strands are synthesized strictly 5′ → 3′. The lagging strand moves away from the fork precisely so it can grow 5′ → 3′.",
        factVi: "DNA polymerase KHÔNG BAO GIỜ tổng hợp 3′ → 5′. Cả hai mạch đều được tổng hợp tuyệt đối theo chiều 5′ → 3′. Mạch theo sau tổng hợp ra xa khỏi chạc chính là để đảm bảo chiều 5′ → 3′."
      },
      {
        claim: "“Okazaki fragments are found on both new strands.”",
        claimVi: "“Các đoạn Okazaki xuất hiện trên cả hai mạch mới.”",
        fact: "Okazaki fragments only form on the lagging strand due to discontinuous synthesis. The leading strand is completely continuous.",
        factVi: "Các đoạn Okazaki chỉ hình thành trên mạch theo sau do tổng hợp gián đoạn. Mạch dẫn đầu hoàn toàn liên tục."
      },
      {
        claim: "“DNA ligase builds new DNA by adding nucleotides.”",
        claimVi: "“DNA ligase tổng hợp DNA mới bằng cách gắn nucleotide.”",
        fact: "DNA polymerase adds nucleotides. DNA ligase only seals nicks in the sugar-phosphate backbone by forming phosphodiester bonds.",
        factVi: "DNA polymerase gắn các nucleotide. DNA ligase chỉ hàn gắn các vết đứt trên khung đường-phosphate bằng cách tạo liên kết phosphodiester."
      }
    ],
    quickCheck: {
      question: "Which statement accurately describes synthesis on the two DNA template strands?",
      questionVi: "Khẳng định nào sau đây mô tả chính xác quá trình tổng hợp trên hai mạch khuôn DNA?",
      options: [
        "The leading strand is synthesized 5′ → 3′, while the lagging strand is synthesized 3′ → 5′.",
        "Both new strands are synthesized 5′ → 3′; the leading strand is continuous and the lagging strand is discontinuous.",
        "Okazaki fragments form on both strands because DNA polymerase needs multiple primers.",
        "DNA ligase continuously adds nucleotides to both strands toward the replication fork."
      ],
      optionsVi: [
        "Mạch dẫn đầu được tổng hợp 5′ → 3′, trong khi mạch theo sau được tổng hợp 3′ → 5′.",
        "Cả hai mạch mới đều được tổng hợp 5′ → 3′; mạch dẫn đầu liên tục và mạch theo sau gián đoạn.",
        "Các đoạn Okazaki hình thành trên cả hai mạch vì DNA polymerase cần nhiều đoạn mồi.",
        "DNA ligase liên tục gắn các nucleotide vào cả hai mạch hướng về phía chạc tái bản."
      ],
      feedbacks: [
        "Incorrect. DNA polymerase can only synthesize DNA in the 5′ → 3′ direction. It never synthesizes 3′ → 5′ on either strand.",
        "✓ Correct! Both new strands grow strictly 5′ → 3′. The leading strand extends continuously toward the fork, while the lagging strand forms discontinuous Okazaki fragments away from the fork.",
        "Incorrect. Okazaki fragments only form on the lagging strand due to its discontinuous synthesis. The leading strand requires only a single initial primer.",
        "Incorrect. DNA polymerase adds complementary nucleotides, not DNA ligase. DNA ligase only seals nicks between adjacent Okazaki fragments."
      ],
      feedbacksVi: [
        "Chưa chính xác. DNA polymerase chỉ có thể tổng hợp DNA theo chiều 5′ → 3′. Nó không bao giờ tổng hợp 3′ → 5′ trên bất kỳ mạch nào.",
        "✓ Chính xác! Cả hai mạch mới đều kéo dài tuyệt đối theo chiều 5′ → 3′. Mạch dẫn đầu kéo dài liên tục hướng về phía chạc, trong khi mạch theo sau tạo thành các đoạn Okazaki gián đoạn ra xa khỏi chạc.",
        "Chưa chính xác. Các đoạn Okazaki chỉ hình thành trên mạch theo sau do tổng hợp gián đoạn. Mạch dẫn đầu chỉ cần một đoạn mồi ban đầu.",
        "Chưa chính xác. DNA polymerase gắn các nucleotide bổ sung, không phải DNA ligase. DNA ligase chỉ hàn gắn các vết đứt giữa các đoạn Okazaki kế cận."
      ],
      correctIndex: 1
    }
  },

  visualLab: {
    title: "Build the Replication Fork",
    titleVi: "Xây dựng chạc tái bản DNA",
    subtitle: "Build a scientifically accurate replication fork by placing each component in its correct role.",
    toolbox: [
      "HELICASE",
      "RNA PRIMER",
      "DNA POLYMERASE",
      "DNA LIGASE",
      "LEADING STRAND",
      "LAGGING STRAND",
      "OKAZAKI FRAGMENT"
    ],
    components: [
      {
        id: "helicase",
        name: "HELICASE",
        label: "HELICASE",
        nameVi: "Enzyme helicase",
        labelVi: "Enzyme helicase",
        role: "Unwinds and separates the DNA double helix at the replication fork.",
        description: "Unwinds and separates the DNA double helix at the replication fork.",
        targetZone: "zone-fork",
        targetSlots: ["zone-fork"],
        icon: "helicase"
      },
      {
        id: "rnaPrimer",
        name: "RNA PRIMER",
        label: "RNA PRIMER",
        nameVi: "Đoạn mồi RNA",
        labelVi: "Đoạn mồi RNA",
        role: "Provides free 3′-OH starting point for DNA synthesis at the 5′ end of fragments.",
        description: "Provides free 3′-OH starting point for DNA synthesis at the 5′ end of fragments.",
        targetZone: "zone-primer",
        targetSlots: ["zone-primer"],
        icon: "primer"
      },
      {
        id: "dnaPolymerase",
        name: "DNA POLYMERASE",
        label: "DNA POLYMERASE",
        nameVi: "Enzyme DNA polymerase",
        labelVi: "Enzyme DNA polymerase",
        role: "Adds complementary nucleotides to the growing 3′ end in the 5′ → 3′ direction.",
        description: "Adds complementary nucleotides to the growing 3′ end in the 5′ → 3′ direction.",
        targetZone: "zone-polymerase",
        targetSlots: ["zone-polymerase"],
        icon: "dnaPolymerase"
      },
      {
        id: "dnaLigase",
        name: "DNA LIGASE",
        label: "DNA LIGASE",
        nameVi: "Enzyme DNA ligase",
        labelVi: "Enzyme DNA ligase",
        role: "Seals nicks between adjacent completed Okazaki fragments behind the fork.",
        description: "Seals nicks between adjacent completed Okazaki fragments behind the fork.",
        targetZone: "zone-ligase",
        targetSlots: ["zone-ligase"],
        icon: "dnaLigase"
      },
      {
        id: "leadingStrand",
        name: "LEADING STRAND",
        label: "LEADING STRAND",
        nameVi: "Mạch dẫn đầu",
        labelVi: "Mạch dẫn đầu",
        role: "Synthesized continuously toward the replication fork in the 5′ → 3′ direction.",
        description: "Synthesized continuously toward the replication fork in the 5′ → 3′ direction.",
        targetZone: "zone-leading",
        targetSlots: ["zone-leading"],
        icon: "leadingStrand"
      },
      {
        id: "laggingStrand",
        name: "LAGGING STRAND",
        label: "LAGGING STRAND",
        nameVi: "Mạch theo sau",
        labelVi: "Mạch theo sau",
        role: "Synthesized discontinuously away from the replication fork as Okazaki fragments.",
        description: "Synthesized discontinuously away from the replication fork as Okazaki fragments.",
        targetZone: "zone-lagging",
        targetSlots: ["zone-lagging"],
        icon: "laggingStrand"
      },
      {
        id: "okazakiFragment",
        name: "OKAZAKI FRAGMENT",
        label: "OKAZAKI FRAGMENT",
        nameVi: "Đoạn Okazaki",
        labelVi: "Đoạn Okazaki",
        role: "Short newly synthesized DNA fragments formed exclusively on the lagging strand.",
        description: "Short newly synthesized DNA fragments formed exclusively on the lagging strand.",
        targetZone: "zone-okazaki",
        targetSlots: ["zone-okazaki"],
        icon: "okazakiFragment"
      }
    ],
    slots: [
      { id: "zone-fork", acceptedComponentIds: ["helicase"], name: "HELICASE", label: "[Target Fork]", x: 630, y: 205, radius: 32 },
      { id: "zone-leading", acceptedComponentIds: ["leadingStrand"], name: "LEADING STRAND", label: "[Upper New Strand]", x: 380, y: 150 },
      { id: "zone-lagging", acceptedComponentIds: ["laggingStrand"], name: "LAGGING STRAND", label: "[Lower New Strand]", x: 380, y: 310 },
      { id: "zone-primer", acceptedComponentIds: ["rnaPrimer"], name: "RNA PRIMER", label: "[Starting Point 5′]", x: 195, y: 150 },
      { id: "zone-polymerase", acceptedComponentIds: ["dnaPolymerase"], name: "DNA POLYMERASE", label: "[Extending 3′ End]", x: 535, y: 150 },
      { id: "zone-okazaki", acceptedComponentIds: ["okazakiFragment"], name: "OKAZAKI FRAGMENT", label: "[Discontinuous Segments]", x: 350, y: 295 },
      { id: "zone-ligase", acceptedComponentIds: ["dnaLigase"], name: "DNA LIGASE", label: "[Seals Fragment Nicks]", x: 235, y: 295 }
    ],
    missions: [
      { id: 1, title: "Open the DNA", titleVi: "Mở xoắn DNA", desc: "Helicase unwinds the double helix at the fork.", descVi: "Helicase tháo xoắn và tách mạch kép tại chạc tái bản.", condition: "helicase" },
      { id: 2, title: "Identify the template strands", titleVi: "Xác định các mạch khuôn", desc: "Upper 3′ → 5′ and lower 5′ → 3′ templates.", descVi: "Mạch khuôn trên 3′ → 5′ và mạch khuôn dưới 5′ → 3′.", condition: "templates" },
      { id: 3, title: "Build the leading strand", titleVi: "Xây dựng mạch dẫn đầu", desc: "Continuous 5′ → 3′ synthesis toward fork.", descVi: "Tổng hợp liên tục theo chiều 5′ → 3′ hướng vào chạc.", condition: "leadingStrand" },
      { id: 4, title: "Build the lagging strand", titleVi: "Xây dựng mạch theo sau", desc: "Discontinuous Okazaki fragments away from fork.", descVi: "Tổng hợp gián đoạn thành các đoạn Okazaki rời xa chạc.", condition: "laggingAndOkazaki" },
      { id: 5, title: "Join the fragments", titleVi: "Nối các đoạn Okazaki", desc: "DNA Ligase seals nicks between completed fragments.", descVi: "DNA Ligase hàn gắn các đoạn hoàn chỉnh liền kề.", condition: "dnaLigase" }
    ],
    scienceChecklist: [
      { id: 1, text: "Helicase is positioned at the replication fork.", textVi: "Helicase nằm tại vị trí chạc tái bản.", condition: "helicase" },
      { id: 2, text: "The leading strand is synthesized continuously.", textVi: "Mạch dẫn đầu được tổng hợp liên tục.", condition: "leadingStrand" },
      { id: 3, text: "The lagging strand is synthesized discontinuously as Okazaki fragments.", textVi: "Mạch theo sau được tổng hợp gián đoạn thành các đoạn Okazaki.", condition: "laggingAndOkazaki" },
      { id: 4, text: "RNA primers begin new DNA synthesis.", textVi: "Đoạn mồi RNA khởi đầu quá trình tổng hợp DNA mới.", condition: "rnaPrimer" },
      { id: 5, text: "DNA ligase joins adjacent completed fragments.", textVi: "DNA ligase nối liền các đoạn hoàn chỉnh liền kề.", condition: "dnaLigase" },
      { id: 6, text: "Both new DNA strands are synthesized 5′ → 3′.", textVi: "Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.", condition: "bothStrands" }
    ],
    validation: {
      "zone-fork": {
        accepted: "helicase",
        successMsg: "Correct placement ✓ Helicase is positioned at the replication fork to unwind parental DNA.",
        errors: {
          dnaPolymerase: "Not quite. DNA polymerase synthesizes new DNA at growing 3′ ends, not at the replication fork.",
          dnaLigase: "Not quite. DNA ligase seals completed Okazaki fragments behind the fork, not at the replication fork.",
          default: "Not quite. Check the role of this component. Helicase unwinds the double helix at the replication fork."
        }
      },
      "zone-leading": {
        accepted: "leadingStrand",
        successMsg: "Correct placement ✓ Leading strand is synthesized continuously toward the replication fork (5′ → 3′).",
        errors: {
          okazakiFragment: "Not quite. Check the role of this component. Okazaki fragments only form on the lagging strand, never on the continuous leading strand.",
          default: "Not quite. The upper strand is synthesized continuously as the leading strand."
        }
      },
      "zone-lagging": {
        accepted: "laggingStrand",
        successMsg: "Correct placement ✓ Lagging strand is synthesized discontinuously away from the replication fork.",
        errors: {
          leadingStrand: "Not quite. The leading strand is continuous; the lower strand is synthesized discontinuously as the lagging strand.",
          default: "Not quite. The lower strand is synthesized discontinuously in Okazaki fragments away from the fork."
        }
      },
      "zone-primer": {
        accepted: "rnaPrimer",
        successMsg: "Correct placement ✓ RNA primers begin new DNA synthesis and provide free 3′-OH starting points.",
        errors: {
          default: "Not quite. RNA primers provide the initial 3′-OH needed by DNA polymerase to start synthesis."
        }
      },
      "zone-polymerase": {
        accepted: "dnaPolymerase",
        successMsg: "Correct placement ✓ DNA polymerase binds to growing 3′ ends and adds complementary nucleotides strictly 5′ → 3′.",
        errors: {
          default: "Not quite. DNA polymerase adds nucleotides to growing 3′ ends in the 5′ → 3′ direction."
        }
      },
      "zone-okazaki": {
        accepted: "okazakiFragment",
        successMsg: "Correct placement ✓ Okazaki fragments are short DNA pieces formed exclusively on the lagging strand.",
        errors: {
          leadingStrand: "Not quite. Okazaki fragments belong on the discontinuous lagging strand, never on the leading strand.",
          default: "Not quite. Okazaki fragments are short segments synthesized away from the fork."
        }
      },
      "zone-ligase": {
        accepted: "dnaLigase",
        successMsg: "Correct placement ✓ DNA ligase joins adjacent completed Okazaki fragments by sealing backbone nicks.",
        errors: {
          helicase: "Not quite. Helicase unwinds at the replication fork; DNA ligase seals completed Okazaki fragments behind the fork.",
          default: "Not quite. DNA ligase seals nicks between adjacent completed Okazaki fragments behind the fork."
        }
      }
    },
    controls: ["RESET", "HINT", "CHECK"],
    completionMessage: "VISUAL LAB COMPLETE ✓"
  },

  practice: {
    title: "Choose Your Practice Path",
    titleVi: "Chọn lộ trình luyện tập của bạn",
    description: "Strengthen your understanding through short challenges that move from recall to scientific reasoning.",
    requiredActivityIds: ["enzymeMatch", "leadingLagging", "sequenceBuilder"],
    recommendedPath: ["Enzyme Match", "Leading or Lagging?", "Sequence Builder"],
    recommendedMessage: "Complete the three core activities first, then choose a challenge or review activity.",
    activities: [
      {
        id: "enzymeMatch",
        num: "01",
        title: "Enzyme Match",
        titleVi: "Nối enzyme và vai trò",
        desc: "Match functions to enzymes",
        level: "FOUNDATION",
        skill: "Vocabulary + Function",
        estimatedTime: "≈1 min",
        badge: "START HERE",
        type: "matching",
        category: "core",
        required: true,
        pairs: [
          {
            id: "helicase",
            name: "Helicase",
            role: "opens/unwinds the DNA double helix",
            roleVi: "tháo xoắn và tách hai mạch DNA",
            feedback: "Helicase breaks hydrogen bonds between base pairs, unwinding parental DNA at the fork."
          },
          {
            id: "dnaPolymerase",
            name: "DNA polymerase",
            role: "adds complementary nucleotides to growing DNA",
            roleVi: "bổ sung nucleotide tự do để tổng hợp mạch mới",
            feedback: "DNA polymerase synthesizes new DNA 5′ → 3′ by adding complementary dNTPs."
          },
          {
            id: "rnaPrimer",
            name: "RNA primer",
            role: "provides a starting 3′-OH",
            roleVi: "cung cấp đầu 3′-OH tự do để khởi đầu tổng hợp",
            feedback: "RNA primer provides the free 3′-OH end that DNA polymerase requires to begin synthesis."
          },
          {
            id: "dnaLigase",
            name: "DNA ligase",
            role: "seals nicks between adjacent DNA fragments",
            roleVi: "nối các đoạn DNA (đoạn Okazaki) liền mạch",
            feedback: "DNA ligase catalyzes phosphodiester bonds to join adjacent Okazaki fragments."
          }
        ]
      },
      {
        id: "leadingOrLagging",
        aliases: ["leadingLagging"],
        num: "02",
        title: "Leading or Lagging?",
        titleVi: "Mạch dẫn đầu hay mạch theo sau?",
        desc: "Differentiate leading and lagging strands",
        level: "FOUNDATION +",
        skill: "Classification",
        estimatedTime: "≈1 min",
        badge: "CORE PRACTICE",
        type: "classification",
        category: "core",
        required: true,
        statements: [
          {
            id: "continuous",
            text: "Continuous synthesis",
            textVi: "Tổng hợp liên tục",
            answer: "leading",
            explanation: "The leading strand is synthesized continuously in the direction of fork progression.",
            explanationVi: "Mạch dẫn đầu được tổng hợp liên tục cùng chiều với hướng mở của chạc chữ Y."
          },
          {
            id: "okazaki",
            text: "Okazaki fragments",
            textVi: "Các đoạn ngắn Okazaki",
            answer: "lagging",
            explanation: "The lagging strand is synthesized discontinuously as short Okazaki fragments.",
            explanationVi: "Mạch theo sau được tổng hợp gián đoạn thành các đoạn ngắn Okazaki."
          },
          {
            id: "multiplePrimers",
            text: "Multiple RNA primers",
            textVi: "Cần nhiều đoạn mồi RNA",
            answer: "lagging",
            explanation: "Each Okazaki fragment on the lagging strand requires its own RNA primer.",
            explanationVi: "Mỗi đoạn Okazaki trên mạch theo sau đều cần một đoạn mồi RNA riêng biệt để khởi đầu."
          },
          {
            id: "towardFork",
            text: "Toward replication fork",
            textVi: "Hướng vào chạc tái bản",
            answer: "leading",
            explanation: "Leading strand synthesis moves continuously into the unwinding fork.",
            explanationVi: "Sự tổng hợp mạch dẫn đầu tiến liên tục hướng vào phía trong chạc chữ Y đang mở rộng."
          },
          {
            id: "awayFromFork",
            text: "Away from replication fork",
            textVi: "Rời xa chạc tái bản",
            answer: "lagging",
            explanation: "Lagging strand synthesis proceeds away from the fork because of 5′ → 3′ antiparallel polarity.",
            explanationVi: "Sự tổng hợp mạch theo sau đi ngược hướng (rời xa chạc) do tính chất đối song song và quy tắc 5′ → 3′."
          },
          {
            id: "synth5to3",
            text: "Synthesized 5′ → 3′",
            textVi: "Tổng hợp theo chiều 5′ → 3′",
            answer: "both",
            explanation: "Crucial rule: DNA polymerase can ONLY synthesize 5′ → 3′ on BOTH strands!",
            explanationVi: "Quy tắc cốt lõi: DNA polymerase CHỈ có thể tổng hợp theo chiều 5′ → 3′ trên CẢ HAI mạch!"
          },
          {
            id: "requiresPrimer",
            text: "Requires a primer",
            textVi: "Cần có đoạn mồi khởi đầu",
            answer: "both",
            explanation: "DNA polymerase cannot start de novo on either strand; both require an RNA primer with a 3′-OH.",
            explanationVi: "DNA polymerase không thể tự khởi đầu tổng hợp từ con số không; cả hai mạch đều cần đoạn mồi RNA cung cấp đầu 3′-OH tự do."
          },
          {
            id: "usesPolymerase",
            text: "Uses DNA polymerase",
            textVi: "Sử dụng enzyme DNA polymerase",
            answer: "both",
            explanation: "DNA polymerase is the primary catalytic enzyme adding nucleotides to both strands.",
            explanationVi: "DNA polymerase là enzyme xúc tác chính bổ sung và lắp ráp nucleotide trên cả hai mạch mới."
          }
        ]
      },
      {
        id: "sequenceBuilder",
        num: "03",
        title: "Sequence Builder",
        titleVi: "Sắp xếp trình tự tái bản",
        desc: "Sequence DNA replication events",
        level: "INTERMEDIATE",
        skill: "Sequence + Mechanism",
        estimatedTime: "≈1 min",
        badge: "CORE PRACTICE",
        type: "sequence",
        category: "core",
        required: true,
        steps: [
          { id: 1, text: "Helicase opens the DNA double helix.", textVi: "Helicase tháo xoắn và tách hai mạch chuỗi xoắn kép DNA.", explanation: "Replication begins when helicase unwinds parental strands.", explanationVi: "Quá trình tái bản bắt đầu khi helicase bẻ gãy liên kết hydro để tách hai mạch mẹ." },
          { id: 2, text: "The original strands act as templates.", textVi: "Hai mạch gốc ban đầu đóng vai trò làm mạch khuôn.", explanation: "Each unwound parental strand serves as a template.", explanationVi: "Mỗi mạch đơn mẹ sau khi mở xoắn làm khuôn để tổng hợp mạch mới bổ sung." },
          { id: 3, text: "RNA primers provide starting points.", textVi: "Các đoạn mồi RNA cung cấp vị trí khởi đầu.", explanation: "Primers supply the free 3′-OH needed by DNA polymerase.", explanationVi: "Đoạn mồi RNA cung cấp nhóm 3′-OH tự do mà DNA polymerase bắt buộc phải có để bắt đầu gắn nucleotide." },
          { id: 4, text: "DNA polymerase adds complementary nucleotides.", textVi: "DNA polymerase lắp ráp các nucleotide tự do theo nguyên tắc bổ sung.", explanation: "Polymerase builds new strands in the 5′ → 3′ direction.", explanationVi: "Polymerase kéo dài mạch mới theo chiều 5′ → 3′ theo nguyên tắc bổ sung A-T, G-C." },
          { id: 5, text: "Leading strand synthesis proceeds continuously.", textVi: "Mạch dẫn đầu được tổng hợp liên tục hướng vào chạc tái bản.", explanation: "Leading synthesis continues toward the fork.", explanationVi: "Mạch dẫn đầu được tổng hợp liên tục cùng chiều với chiều tháo xoắn của chạc chữ Y." },
          { id: 6, text: "Lagging strand forms Okazaki fragments.", textVi: "Mạch theo sau được tổng hợp gián đoạn tạo thành các đoạn Okazaki.", explanation: "Lagging synthesis runs away from the fork in segments.", explanationVi: "Mạch theo sau được tổng hợp rời xa chạc tái bản thành từng đoạn Okazaki rời rạc." },
          { id: 7, text: "DNA ligase joins completed fragments.", textVi: "DNA ligase nối liền các đoạn Okazaki lại với nhau.", explanation: "Ligase seals nicks to make a continuous lagging strand.", explanationVi: "Ligase tạo liên kết phosphodiester hàn gắn các đoạn Okazaki tạo thành mạch liên tục hoàn chỉnh." }
        ]
      },
      {
        id: "spotTheError",
        num: "04",
        title: "Spot the Error",
        titleVi: "Phát hiện lỗi sai",
        desc: "Find incorrect statements or labels in a DNA replication model.",
        level: "INTERMEDIATE +",
        skill: "Error Detection",
        estimatedTime: "≈1 min",
        badge: "CHALLENGE",
        type: "error-detection",
        category: "challenge",
        required: false,
        statementBank: [
          {
            id: "laggingDirection",
            statement: "The lagging strand is synthesized 3′ → 5′.",
            statementVi: "Mạch theo sau được tổng hợp theo chiều 3′ → 5′.",
            isError: true,
            correction: "Both new strands are synthesized 5′ → 3′.",
            correctionVi: "Cả hai mạch mới đều được tổng hợp theo chiều 5′ → 3′.",
            explanation: "DNA polymerase cannot add nucleotides in the 3′ → 5′ direction under any circumstances. The lagging strand is synthesized 5′ → 3′ in discontinuous fragments.",
            explanationVi: "DNA polymerase không bao giờ có thể gắn nucleotide theo chiều 3′ → 5′. Mạch theo sau được tổng hợp theo chiều 5′ → 3′ thành các đoạn gián đoạn.",
            mistakeKey: "bothStrands5to3"
          },
          {
            id: "bothStrandsDirection",
            statement: "Both new DNA strands are synthesized 5′ → 3′.",
            statementVi: "Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.",
            isError: false,
            correction: null,
            correctionVi: null,
            explanation: "Accurate! DNA polymerases strictly add complementary nucleotides to a free 3′-OH group on both strands in the 5′ → 3′ direction.",
            explanationVi: "Chính xác! DNA polymerase chỉ gắn nucleotide bổ sung vào nhóm 3′-OH tự do trên cả hai mạch theo chiều 5′ → 3′.",
            mistakeKey: "bothStrands5to3"
          },
          {
            id: "fragmentLocations",
            statement: "Okazaki fragments occur on both new strands.",
            statementVi: "Các đoạn Okazaki xuất hiện trên cả hai mạch mới.",
            isError: true,
            correction: "Okazaki fragments form only on the lagging strand.",
            correctionVi: "Các đoạn Okazaki chỉ hình thành trên mạch theo sau (lagging strand).",
            explanation: "The leading strand is synthesized continuously as a single unbroken strand. Okazaki fragments only form on the lagging strand.",
            explanationVi: "Mạch dẫn đầu được tổng hợp liên tục thành một dải liền mạch. Các đoạn Okazaki chỉ hình thành trên mạch theo sau.",
            mistakeKey: "okazakiLagging"
          },
          {
            id: "okazakiLaggingOnly",
            statement: "Okazaki fragments form only on the lagging strand.",
            statementVi: "Các đoạn Okazaki chỉ hình thành trên mạch theo sau.",
            isError: false,
            correction: null,
            correctionVi: null,
            explanation: "Accurate! Because synthesis on the lagging template runs away from the unwinding fork, it is synthesized discontinuously as Okazaki fragments.",
            explanationVi: "Chính xác! Vì hướng tổng hợp trên mạch khuôn ngược chiều với chiều tháo xoắn của chạc, nên nó được tổng hợp gián đoạn thành các đoạn Okazaki.",
            mistakeKey: "okazakiLagging"
          },
          {
            id: "ligaseRole",
            statement: "DNA ligase adds new nucleotides to extend DNA.",
            statementVi: "DNA ligase bổ sung các nucleotide mới để kéo dài mạch DNA.",
            isError: true,
            correction: "DNA ligase seals nicks between adjacent DNA fragments; DNA polymerase adds nucleotides.",
            correctionVi: "DNA ligase nối liền các vết nứt giữa các đoạn DNA kề nhau; DNA polymerase mới là enzyme bổ sung nucleotide.",
            explanation: "DNA polymerase adds nucleotides. DNA ligase only seals breaks in the sugar-phosphate backbone between adjacent fragments.",
            explanationVi: "DNA polymerase bổ sung nucleotide. DNA ligase chỉ hàn gắn các đứt gãy trên khung đường - phosphate giữa các đoạn kề nhau.",
            mistakeKey: "ligaseRole"
          },
          {
            id: "helicaseForkRole",
            statement: "Helicase separates the parental DNA strands at the replication fork.",
            statementVi: "Helicase tách hai mạch DNA mẹ tại chạc tái bản.",
            isError: false,
            correction: null,
            correctionVi: null,
            explanation: "Accurate! Helicase breaks hydrogen bonds between parental bases, unwinding the double helix and forming the replication fork.",
            explanationVi: "Chính xác! Helicase bẻ gãy các liên kết hydro giữa các base mẹ, mở xoắn chuỗi xoắn kép và hình thành chạc tái bản.",
            mistakeKey: "helicaseRole"
          },
          {
            id: "primerQuantityLagging",
            statement: "One RNA primer is enough for the entire lagging strand.",
            statementVi: "Chỉ cần một đoạn mồi RNA duy nhất cho toàn bộ mạch theo sau.",
            isError: true,
            correction: "The lagging strand requires multiple RNA primers, one for each Okazaki fragment.",
            correctionVi: "Mạch theo sau cần nhiều đoạn mồi RNA, mỗi đoạn mồi cho một đoạn Okazaki.",
            explanation: "Because synthesis on the lagging strand is discontinuous, each Okazaki fragment requires its own RNA primer to supply a starting 3′-OH.",
            explanationVi: "Vì quá trình tổng hợp trên mạch theo sau diễn ra gián đoạn, mỗi đoạn Okazaki đều cần một đoạn mồi RNA riêng để cung cấp đầu 3′-OH khởi đầu.",
            mistakeKey: "primerLagging"
          },
          {
            id: "polymerase3PrimeEnd",
            statement: "DNA polymerase adds complementary nucleotides to the growing 3′ end.",
            statementVi: "DNA polymerase bổ sung nucleotide bổ sung vào đầu 3′ đang kéo dài.",
            isError: false,
            correction: null,
            correctionVi: null,
            explanation: "Accurate! DNA polymerase requires a free 3′-OH group and elongates DNA exclusively toward the 3′ end.",
            explanationVi: "Chính xác! DNA polymerase bắt buộc phải có nhóm 3′-OH tự do và chỉ kéo dài chuỗi DNA hướng về phía đầu 3′.",
            mistakeKey: "bothStrands5to3"
          }
        ],
        cases: [
          {
            id: "laggingDirection",
            statement: "The lagging strand is synthesized 3′ → 5′.",
            statementVi: "Mạch theo sau được tổng hợp theo chiều 3′ → 5′.",
            isError: true,
            correction: "Both new strands are synthesized 5′ → 3′.",
            correctionVi: "Cả hai mạch mới đều được tổng hợp theo chiều 5′ → 3′.",
            explanation: "DNA polymerase cannot add nucleotides in the 3′ → 5′ direction under any circumstances. The lagging strand is synthesized 5′ → 3′ in discontinuous fragments.",
            explanationVi: "DNA polymerase không bao giờ có thể gắn nucleotide theo chiều 3′ → 5′. Mạch theo sau được tổng hợp theo chiều 5′ → 3′ thành các đoạn gián đoạn.",
            mistakeKey: "bothStrands5to3"
          },
          {
            id: "bothStrandsDirection",
            statement: "Both new DNA strands are synthesized 5′ → 3′.",
            statementVi: "Cả hai mạch DNA mới đều được tổng hợp theo chiều 5′ → 3′.",
            isError: false,
            correction: null,
            correctionVi: null,
            explanation: "Accurate! DNA polymerases strictly add complementary nucleotides to a free 3′-OH group on both strands.",
            explanationVi: "Chính xác! DNA polymerase chỉ gắn nucleotide bổ sung vào nhóm 3′-OH tự do trên cả hai mạch.",
            mistakeKey: "bothStrands5to3"
          },
          {
            id: "fragmentLocations",
            statement: "Okazaki fragments occur on both new strands.",
            statementVi: "Các đoạn Okazaki xuất hiện trên cả hai mạch mới.",
            isError: true,
            correction: "Okazaki fragments form only on the lagging strand.",
            correctionVi: "Các đoạn Okazaki chỉ hình thành trên mạch theo sau.",
            explanation: "The leading strand is synthesized continuously as a single unbroken strand. Okazaki fragments only form on the lagging strand.",
            explanationVi: "Mạch dẫn đầu được tổng hợp liên tục thành một dải liền mạch. Các đoạn Okazaki chỉ hình thành trên mạch theo sau.",
            mistakeKey: "okazakiLagging"
          },
          {
            id: "ligaseRole",
            statement: "DNA ligase adds new nucleotides to extend DNA.",
            statementVi: "DNA ligase bổ sung các nucleotide mới để kéo dài mạch DNA.",
            isError: true,
            correction: "DNA ligase seals nicks between adjacent DNA fragments; DNA polymerase adds nucleotides.",
            correctionVi: "DNA ligase nối liền các vết nứt giữa các đoạn DNA kề nhau; DNA polymerase mới là enzyme bổ sung nucleotide.",
            explanation: "DNA polymerase adds nucleotides. DNA ligase only seals breaks in the sugar-phosphate backbone between adjacent fragments.",
            explanationVi: "DNA polymerase bổ sung nucleotide. DNA ligase chỉ hàn gắn các đứt gãy trên khung đường - phosphate giữa các đoạn kề nhau.",
            mistakeKey: "ligaseRole"
          }
        ]
      },
      {
        id: "replicationChallenge",
        num: "05",
        title: "Replication Challenge",
        titleVi: "Thử thách tái bản DNA",
        desc: "Apply the 5′ → 3′ rule and DNA replication principles to a new problem.",
        level: "ADVANCED",
        skill: "Scientific Reasoning",
        estimatedTime: "≈2 min",
        badge: "CHALLENGE",
        type: "scenario",
        category: "challenge",
        required: false,
        scenarios: [
          {
            id: "ligaseMutation",
            title: "DNA Ligase Mutation",
            titleVi: "Đột biến làm mất chức năng DNA Ligase",
            scenario: "A mutation makes DNA ligase completely non-functional, while all other replication enzymes function normally.",
            scenarioVi: "Một đột biến khiến enzyme DNA ligase hoàn toàn mất chức năng sinh học, trong khi mọi enzyme tái bản khác vẫn hoạt động bình thường.",
            question: "What is the most likely consequence observed during DNA replication in this mutant cell?",
            questionVi: "Hậu quả quan sát được trực tiếp nhất trong quá trình tái bản DNA ở tế bào đột biến này là gì?",
            mistakeKey: "ligaseRole",
            options: [
              {
                id: "a",
                text: "The parental DNA double helix cannot unwind at the replication fork.",
                textVi: "Chuỗi xoắn kép DNA mẹ không thể mở xoắn tại chạc tái bản.",
                isCorrect: false,
                feedback: "Helicase unwinds the double helix, which does not require DNA ligase.",
                feedbackVi: "Helicase tháo xoắn chuỗi xoắn kép, quá trình này hoàn toàn không cần đến DNA ligase."
              },
              {
                id: "b",
                text: "Okazaki fragments can be synthesized but cannot be properly joined into one continuous lagging strand.",
                textVi: "Các đoạn Okazaki vẫn được tổng hợp nhưng không thể nối lại thành một mạch theo sau liên tục.",
                isCorrect: true,
                feedback: "Without DNA ligase to seal the phosphodiester bonds between fragments, the lagging strand remains in disconnected pieces.",
                feedbackVi: "Nếu thiếu DNA ligase để nối liền liên kết phosphodiester giữa các đoạn, mạch theo sau sẽ vẫn tồn tại dưới dạng các mảnh Okazaki rời rạc."
              },
              {
                id: "c",
                text: "RNA primers cannot be formed on either strand.",
                textVi: "Đoạn mồi RNA không thể hình thành trên cả hai mạch.",
                isCorrect: false,
                feedback: "RNA primers are synthesized independently of DNA ligase.",
                feedbackVi: "Đoạn mồi RNA được tổng hợp bởi primase, hoàn toàn độc lập với DNA ligase."
              },
              {
                id: "d",
                text: "DNA polymerase fails to add complementary nucleotides on the leading strand.",
                textVi: "DNA polymerase không thể lắp ráp nucleotide bổ sung trên mạch dẫn đầu.",
                isCorrect: false,
                feedback: "Leading strand synthesis proceeds continuously and does not require ligase to add nucleotides.",
                feedbackVi: "Mạch dẫn đầu được tổng hợp liên tục bởi DNA polymerase và không cần ligase để gắn các nucleotide."
              }
            ]
          },
          {
            id: "helicaseMutation",
            title: "Helicase Inactivation",
            titleVi: "Bất hoạt enzyme Helicase",
            scenario: "A temperature-sensitive mutation causes helicase to lose function as soon as the cell temperature increases.",
            scenarioVi: "Một đột biến mẫn cảm với nhiệt độ khiến enzyme helicase mất hoàn toàn chức năng ngay khi nhiệt độ tế bào tăng lên.",
            question: "What is the primary consequence when helicase cannot function?",
            questionVi: "Hậu quả chính xảy ra khi helicase không thể hoạt động là gì?",
            mistakeKey: "helicaseRole",
            options: [
              {
                id: "a",
                text: "The parental DNA double helix cannot be properly unwound at the replication fork.",
                textVi: "Chuỗi xoắn kép DNA mẹ không thể được mở xoắn tại chạc tái bản.",
                isCorrect: true,
                feedback: "Helicase is required to break hydrogen bonds and unwind the parental strands at the fork.",
                feedbackVi: "Helicase là enzyme bắt buộc để bẻ gãy liên kết hydro và mở xoắn hai mạch mẹ tại chạc chữ Y."
              },
              {
                id: "b",
                text: "DNA polymerase synthesizes DNA in the 3′ → 5′ direction instead.",
                textVi: "DNA polymerase sẽ tổng hợp mạch DNA theo chiều 3′ → 5′ để thay thế.",
                isCorrect: false,
                feedback: "DNA polymerases can never synthesize DNA in the 3′ → 5′ direction under any cellular condition.",
                feedbackVi: "DNA polymerase tuyệt đối không bao giờ tổng hợp DNA theo chiều 3′ → 5′ trong bất kỳ điều kiện tế bào nào."
              },
              {
                id: "c",
                text: "Okazaki fragments are formed normally but cannot be ligated together.",
                textVi: "Các đoạn Okazaki vẫn hình thành bình thường nhưng không thể nối lại với nhau.",
                isCorrect: false,
                feedback: "Joining Okazaki fragments is catalyzed by DNA ligase, not helicase.",
                feedbackVi: "Nối các đoạn Okazaki là vai trò xúc tác của DNA ligase chứ không phải helicase."
              },
              {
                id: "d",
                text: "RNA primers are synthesized continuously along the entire double helix without unwinding.",
                textVi: "Các đoạn mồi RNA được tổng hợp liên tục dọc theo chuỗi xoắn kép mà không cần mở xoắn.",
                isCorrect: false,
                feedback: "Without unwinding, parental template strands are inaccessible for primer pairing.",
                feedbackVi: "Nếu không mở xoắn, các mạch khuôn mẹ sẽ không thể tiếp cận để bắt cặp mồi RNA."
              }
            ]
          },
          {
            id: "primerInhibition",
            title: "RNA Primer Inhibition",
            titleVi: "Ức chế hình thành đoạn mồi RNA",
            scenario: "A chemical inhibitor prevents RNA primers from being formed on parental DNA strands.",
            scenarioVi: "Một chất ức chế hóa học ngăn cản hoàn toàn việc hình thành các đoạn mồi RNA trên các mạch khuôn DNA.",
            question: "What consequence occurs when RNA primers cannot be formed?",
            questionVi: "Hậu quả gì sẽ xảy ra khi các đoạn mồi RNA không thể hình thành?",
            mistakeKey: "primerRole",
            options: [
              {
                id: "a",
                text: "DNA ligase replaces DNA polymerase and extends the DNA chain.",
                textVi: "DNA ligase sẽ thay thế DNA polymerase để kéo dài chuỗi DNA.",
                isCorrect: false,
                feedback: "DNA ligase only seals nicks and cannot synthesize new DNA strands.",
                feedbackVi: "DNA ligase chỉ hàn gắn các đứt gãy phosphodiester, không thể tự tổng hợp mạch DNA mới."
              },
              {
                id: "b",
                text: "DNA polymerase lacks the starting 3′-OH required to initiate new DNA synthesis.",
                textVi: "DNA polymerase thiếu đầu 3′-OH tự do bắt buộc để khởi đầu tổng hợp chuỗi DNA mới.",
                isCorrect: true,
                feedback: "DNA polymerase cannot initiate synthesis de novo; it strictly requires a free 3′-OH provided by an RNA primer.",
                feedbackVi: "DNA polymerase không thể tự khởi đầu tổng hợp mạch mới; nó bắt buộc phải có đầu 3′-OH tự do do đoạn mồi RNA cung cấp."
              },
              {
                id: "c",
                text: "Only Okazaki fragments are synthesized while the leading strand is completely blocked.",
                textVi: "Chỉ có các đoạn Okazaki được tổng hợp trong khi mạch dẫn đầu bị chặn hoàn toàn.",
                isCorrect: false,
                feedback: "Both leading and lagging strands require RNA primers to initiate synthesis.",
                feedbackVi: "Cả hai mạch dẫn đầu và theo sau đều bắt buộc phải có đoạn mồi RNA để khởi đầu."
              },
              {
                id: "d",
                text: "Helicase can no longer break hydrogen bonds between parental base pairs.",
                textVi: "Helicase không còn có thể bẻ gãy các liên kết hydro giữa các cặp base mẹ.",
                isCorrect: false,
                feedback: "Helicase unwinding occurs independently of primer formation.",
                feedbackVi: "Hoạt tính mở xoắn của helicase diễn ra độc lập với quá trình tạo đoạn mồi."
              }
            ]
          }
        ],
        scenario: "A mutation makes DNA ligase completely non-functional, while all other replication enzymes function normally.",
        scenarioVi: "Một đột biến khiến enzyme DNA ligase hoàn toàn mất chức năng sinh học, trong khi mọi enzyme tái bản khác vẫn hoạt động bình thường.",
        question: "What is the most likely consequence observed during DNA replication in this mutant cell?",
        questionVi: "Hậu quả quan sát được trực tiếp nhất trong quá trình tái bản DNA ở tế bào đột biến này là gì?",
        options: [
          {
            id: "a",
            text: "The parental DNA double helix cannot unwind at the replication fork.",
            textVi: "Chuỗi xoắn kép DNA mẹ không thể mở xoắn tại chạc tái bản.",
            isCorrect: false,
            feedback: "Helicase unwinds the double helix, which does not require DNA ligase.",
            feedbackVi: "Helicase tháo xoắn chuỗi xoắn kép, quá trình này hoàn toàn không cần đến DNA ligase."
          },
          {
            id: "b",
            text: "Okazaki fragments can be synthesized but cannot be properly joined into one continuous lagging strand.",
            textVi: "Các đoạn Okazaki vẫn được tổng hợp nhưng không thể nối lại thành một mạch theo sau liên tục.",
            isCorrect: true,
            feedback: "Without DNA ligase to seal the phosphodiester bonds between fragments, the lagging strand remains in disconnected pieces.",
            feedbackVi: "Nếu thiếu DNA ligase để nối liền liên kết phosphodiester giữa các đoạn, mạch theo sau sẽ vẫn tồn tại dưới dạng các mảnh Okazaki rời rạc."
          },
          {
            id: "c",
            text: "RNA primers cannot be formed on either strand.",
            textVi: "Đoạn mồi RNA không thể hình thành trên cả hai mạch.",
            isCorrect: false,
            feedback: "RNA primers are synthesized independently of DNA ligase.",
            feedbackVi: "Đoạn mồi RNA được tổng hợp bởi primase, hoàn toàn độc lập với DNA ligase."
          },
          {
            id: "d",
            text: "DNA polymerase fails to add complementary nucleotides on the leading strand.",
            textVi: "DNA polymerase không thể lắp ráp nucleotide bổ sung trên mạch dẫn đầu.",
            isCorrect: false,
            feedback: "Leading strand synthesis proceeds continuously and does not require ligase to add nucleotides.",
            feedbackVi: "Mạch dẫn đầu được tổng hợp liên tục bởi DNA polymerase và không cần ligase để gắn các nucleotide."
          }
        ]
      },
      {
        id: "mistakeReview",
        num: "06",
        title: "Mistake Review",
        titleVi: "Ôn tập lỗi sai",
        desc: "Learn from your previous mistakes",
        level: "ADAPTIVE",
        skill: "Reflection + Retrieval",
        estimatedTime: "1–3 min",
        badge: "ADAPTIVE REVIEW",
        type: "adaptive-review",
        category: "adaptive",
        required: false,
        questionCatalog: {
          direction5to3: {
            id: "direction5to3",
            title: "5′ → 3′ Synthesis Direction",
            titleVi: "Chiều tổng hợp 5′ → 3′",
            context: "You previously confused the direction in which DNA strands are synthesized.",
            contextVi: "Bạn đã từng nhầm lẫn về chiều tổng hợp mạch DNA.",
            question: "In what direction does DNA polymerase synthesize both new DNA strands?",
            options: ["3′ → 5′", "5′ → 3′", "Either direction"],
            correctAnswer: "5′ → 3′",
            hint: "DNA polymerase can only attach incoming nucleotides to an available 3′-OH group.",
            hintVi: "DNA polymerase chỉ có thể gắn nucleotide mới vào đầu 3′-OH tự do.",
            explanation: "Both leading and lagging DNA strands are synthesized only in the 5′ → 3′ direction.",
            explanationVi: "Cả mạch dẫn đầu và mạch chậm đều chỉ được tổng hợp theo chiều 5′ → 3′.",
            tag: "5′ → 3′",
            defaultSource: "Leading or Lagging?"
          },
          enzymeRoles: {
            id: "enzymeRoles",
            title: "Enzyme Specialization",
            titleVi: "Chuyên biệt hóa của các enzyme",
            context: "You previously confused the distinct functions of replication enzymes.",
            contextVi: "Bạn đã từng nhầm lẫn vai trò chuyên biệt của các enzyme tái bản.",
            question: "Which enzyme is responsible for synthesizing new complementary DNA strands?",
            options: ["Helicase", "DNA polymerase", "DNA ligase"],
            correctAnswer: "DNA polymerase",
            hint: "Think about the enzyme that reads parental templates and matches complementary nucleotides.",
            hintVi: "Hãy nghĩ về enzyme đọc mạch khuôn và gắn các nucleotide bổ sung.",
            explanation: "DNA polymerase synthesizes new DNA strands by adding complementary nucleotides. Helicase unwinds the helix, and DNA ligase seals nicks.",
            explanationVi: "DNA polymerase tổng hợp mạch DNA mới bằng các nucleotide bổ sung. Helicase tháo xoắn và DNA ligase hàn gắn vết nối.",
            tag: "Enzymes",
            defaultSource: "Enzyme Match"
          },
          leadingLagging: {
            id: "leadingLagging",
            title: "Leading vs Lagging Strand Synthesis",
            titleVi: "Tổng hợp mạch dẫn đầu và mạch chậm",
            context: "You previously confused how leading and lagging strand synthesis differ.",
            contextVi: "Bạn đã từng nhầm lẫn cơ chế khác nhau giữa mạch dẫn đầu và mạch chậm.",
            question: "How is the lagging strand synthesized compared to the leading strand?",
            options: [
              "Continuously toward the replication fork",
              "Discontinuously away from the replication fork in segments",
              "Continuously without requiring RNA primers"
            ],
            correctAnswer: "Discontinuously away from the replication fork in segments",
            hint: "Because the replication fork opens in one direction while polymerase must synthesize 5′ → 3′, one strand must form in pieces.",
            hintVi: "Vì chạc tái bản mở theo một chiều mà enzyme chỉ tổng hợp 5′ → 3′, một mạch phải tổng hợp thành từng đoạn.",
            explanation: "The lagging strand is synthesized discontinuously away from the fork as Okazaki fragments, whereas the leading strand is continuous.",
            explanationVi: "Mạch chậm được tổng hợp gián đoạn rời xa chạc tái bản thành các đoạn Okazaki, trong khi mạch dẫn đầu liên tục hướng về chạc.",
            tag: "Strand Types",
            defaultSource: "Leading or Lagging?"
          },
          okazakiFragments: {
            id: "okazakiFragments",
            title: "Okazaki Fragments",
            titleVi: "Các đoạn Okazaki",
            context: "You previously confused where Okazaki fragments are synthesized.",
            contextVi: "Bạn đã từng nhầm lẫn về vị trí xuất hiện của đoạn Okazaki.",
            question: "Where are Okazaki fragments formed?",
            options: ["Leading strand only", "Lagging strand only", "Both new DNA strands"],
            correctAnswer: "Lagging strand only",
            hint: "Recall which strand must be synthesized away from the fork in short discontinuous stretches.",
            hintVi: "Nhớ lại mạch nào phải tổng hợp rời xa chạc tái bản thành từng đoạn gián đoạn ngắn.",
            explanation: "Okazaki fragments are formed exclusively on the lagging strand due to discontinuous 5′ → 3′ synthesis away from the fork.",
            explanationVi: "Đoạn Okazaki chỉ hình thành trên mạch chậm do quá trình tổng hợp gián đoạn 5′ → 3′ rời xa chạc tái bản.",
            tag: "Okazaki",
            defaultSource: "Leading or Lagging?"
          },
          primerRole: {
            id: "primerRole",
            title: "Role of RNA Primer",
            titleVi: "Vai trò của đoạn mồi RNA",
            context: "You previously confused why RNA primers are required for DNA synthesis.",
            contextVi: "Bạn đã từng nhầm lẫn vì sao cần có đoạn mồi RNA.",
            question: "Why is an RNA primer required before DNA synthesis can begin?",
            options: [
              "It provides a free 3′-OH for DNA polymerase to begin extension.",
              "It joins completed Okazaki fragments.",
              "It separates the parental DNA strands."
            ],
            correctAnswer: "It provides a free 3′-OH for DNA polymerase to begin extension.",
            hint: "DNA polymerase cannot begin synthesis de novo without an existing 3′-OH group.",
            hintVi: "DNA polymerase không thể tự khởi đầu tổng hợp nếu thiếu nhóm 3′-OH có sẵn.",
            explanation: "DNA polymerase requires a free 3′-OH provided by an RNA primer to attach the first deoxyribonucleotide.",
            explanationVi: "DNA polymerase cần đầu 3′-OH tự do từ đoạn mồi RNA để gắn nucleotide đầu tiên.",
            tag: "Primers",
            defaultSource: "Spot the Error"
          },
          ligaseRole: {
            id: "ligaseRole",
            title: "Role of DNA Ligase",
            titleVi: "Vai trò của DNA Ligase",
            context: "You previously confused the role of DNA ligase during lagging-strand synthesis.",
            contextVi: "Bạn đã từng nhầm lẫn vai trò của DNA ligase trên mạch chậm.",
            question: "What is the role of DNA ligase during lagging-strand synthesis?",
            options: [
              "It opens the parental DNA double helix.",
              "It adds complementary nucleotides.",
              "It seals nicks between adjacent completed Okazaki fragments."
            ],
            correctAnswer: "It seals nicks between adjacent completed Okazaki fragments.",
            hint: "DNA ligase forms phosphodiester bonds to join adjacent fragments together into a continuous strand.",
            hintVi: "DNA ligase tạo liên kết phosphodiester để nối các đoạn kề nhau thành mạch liên tục.",
            explanation: "DNA ligase seals nicks in the sugar-phosphate backbone between adjacent Okazaki fragments.",
            explanationVi: "DNA ligase hàn gắn các vết đứt trên khung đường-phosphate giữa các đoạn Okazaki liền kề.",
            tag: "DNA Ligase",
            defaultSource: "Replication Challenge"
          },
          helicaseRole: {
            id: "helicaseRole",
            title: "Role of Helicase",
            titleVi: "Vai trò của Helicase",
            context: "You previously confused the role of helicase during DNA replication.",
            contextVi: "Bạn đã từng nhầm lẫn vai trò của enzyme helicase.",
            question: "What happens if helicase cannot function during DNA replication?",
            options: [
              "DNA polymerase synthesizes DNA in the 3′ → 5′ direction.",
              "Okazaki fragments cannot be joined by DNA ligase.",
              "The parental DNA strands cannot be properly separated at the replication fork."
            ],
            correctAnswer: "The parental DNA strands cannot be properly separated at the replication fork.",
            hint: "Helicase breaks hydrogen bonds to unzip the double helix and expose templates at the replication fork.",
            hintVi: "Helicase cắt đứt liên kết hydro để tháo xoắn chuỗi kép và mở lộ mạch khuôn.",
            explanation: "Helicase unwinds the double helix and separates parental strands at the fork; without it, templates remain inaccessible.",
            explanationVi: "Helicase tháo xoắn và tách hai mạch tại chạc tái bản; nếu thiếu nó, hai mạch khuôn không thể mở ra.",
            tag: "Helicase",
            defaultSource: "Spot the Error"
          },
          replicationSequence: {
            id: "replicationSequence",
            title: "Replication Sequence",
            titleVi: "Trình tự tái bản DNA",
            context: "You previously confused the chronological sequence of replication events.",
            contextVi: "Bạn đã từng nhầm lẫn thứ tự thời gian của các bước tái bản.",
            question: "Which event must occur first before DNA synthesis can begin?",
            options: [
              "Helicase unwinds the parental DNA double helix.",
              "DNA ligase joins Okazaki fragments.",
              "DNA polymerase adds complementary nucleotides."
            ],
            correctAnswer: "Helicase unwinds the parental DNA double helix.",
            hint: "Before polymerase can read bases, the double helix must be opened to expose single-stranded templates.",
            hintVi: "Trước khi enzyme có thể đọc base, chuỗi xoắn kép phải được mở ra để lộ mạch khuôn đơn.",
            explanation: "Helicase must first unwind parental DNA to expose templates before RNA priming and synthesis can occur.",
            explanationVi: "Helicase phải tháo xoắn trước để lộ mạch khuôn thì quá trình đặt mồi và tổng hợp mới diễn ra được.",
            tag: "Sequence",
            defaultSource: "Sequence Builder"
          },
          // Legacy aliases for backward compatibility
          bothStrands5to3: {
            id: "direction5to3",
            title: "5′ → 3′ Synthesis Direction",
            titleVi: "Chiều tổng hợp 5′ → 3′",
            context: "You previously confused the direction in which DNA strands are synthesized.",
            contextVi: "Bạn đã từng nhầm lẫn về chiều tổng hợp mạch DNA.",
            question: "In what direction does DNA polymerase synthesize both new DNA strands?",
            options: ["3′ → 5′", "5′ → 3′", "Either direction"],
            correctAnswer: "5′ → 3′",
            hint: "DNA polymerase can only attach incoming nucleotides to an available 3′-OH group.",
            hintVi: "DNA polymerase chỉ có thể gắn nucleotide mới vào đầu 3′-OH tự do.",
            explanation: "Both leading and lagging DNA strands are synthesized only in the 5′ → 3′ direction.",
            explanationVi: "Cả mạch dẫn đầu và mạch chậm đều chỉ được tổng hợp theo chiều 5′ → 3′.",
            tag: "5′ → 3′",
            defaultSource: "Leading or Lagging?"
          },
          leadingVsLagging: {
            id: "leadingLagging",
            title: "Leading vs Lagging Strand Synthesis",
            titleVi: "Tổng hợp mạch dẫn đầu và mạch chậm",
            context: "You previously confused how leading and lagging strand synthesis differ.",
            contextVi: "Bạn đã từng nhầm lẫn cơ chế khác nhau giữa mạch dẫn đầu và mạch chậm.",
            question: "How is the lagging strand synthesized compared to the leading strand?",
            options: [
              "Continuously toward the replication fork",
              "Discontinuously away from the replication fork in segments",
              "Continuously without requiring RNA primers"
            ],
            correctAnswer: "Discontinuously away from the replication fork in segments",
            hint: "Because the replication fork opens in one direction while polymerase must synthesize 5′ → 3′, one strand must form in pieces.",
            hintVi: "Vì chạc tái bản mở theo một chiều mà enzyme chỉ tổng hợp 5′ → 3′, một mạch phải tổng hợp thành từng đoạn.",
            explanation: "The lagging strand is synthesized discontinuously away from the fork as Okazaki fragments, whereas the leading strand is continuous.",
            explanationVi: "Mạch chậm được tổng hợp gián đoạn rời xa chạc tái bản thành các đoạn Okazaki, trong khi mạch dẫn đầu liên tục hướng về chạc.",
            tag: "Strand Types",
            defaultSource: "Leading or Lagging?"
          },
          okazakiLagging: {
            id: "okazakiFragments",
            title: "Okazaki Fragments",
            titleVi: "Các đoạn Okazaki",
            context: "You previously confused where Okazaki fragments are synthesized.",
            contextVi: "Bạn đã từng nhầm lẫn về vị trí xuất hiện của đoạn Okazaki.",
            question: "Where are Okazaki fragments formed?",
            options: ["Leading strand only", "Lagging strand only", "Both new DNA strands"],
            correctAnswer: "Lagging strand only",
            hint: "Recall which strand must be synthesized away from the fork in short discontinuous stretches.",
            hintVi: "Nhớ lại mạch nào phải tổng hợp rời xa chạc tái bản thành từng đoạn gián đoạn ngắn.",
            explanation: "Okazaki fragments are formed exclusively on the lagging strand due to discontinuous 5′ → 3′ synthesis away from the fork.",
            explanationVi: "Đoạn Okazaki chỉ hình thành trên mạch chậm do quá trình tổng hợp gián đoạn 5′ → 3′ rời xa chạc tái bản.",
            tag: "Okazaki",
            defaultSource: "Leading or Lagging?"
          },
          primerLagging: {
            id: "primerRole",
            title: "Role of RNA Primer",
            titleVi: "Vai trò của đoạn mồi RNA",
            context: "You previously confused why RNA primers are required for DNA synthesis.",
            contextVi: "Bạn đã từng nhầm lẫn vì sao cần có đoạn mồi RNA.",
            question: "Why is an RNA primer required before DNA synthesis can begin?",
            options: [
              "It provides a free 3′-OH for DNA polymerase to begin extension.",
              "It joins completed Okazaki fragments.",
              "It separates the parental DNA strands."
            ],
            correctAnswer: "It provides a free 3′-OH for DNA polymerase to begin extension.",
            hint: "DNA polymerase cannot begin synthesis de novo without an existing 3′-OH group.",
            hintVi: "DNA polymerase không thể tự khởi đầu tổng hợp nếu thiếu nhóm 3′-OH có sẵn.",
            explanation: "DNA polymerase requires a free 3′-OH provided by an RNA primer to attach the first deoxyribonucleotide.",
            explanationVi: "DNA polymerase cần đầu 3′-OH tự do từ đoạn mồi RNA để gắn nucleotide đầu tiên.",
            tag: "Primers",
            defaultSource: "Spot the Error"
          },
          sequenceMechanism: {
            id: "replicationSequence",
            title: "Replication Sequence",
            titleVi: "Trình tự tái bản DNA",
            context: "You previously confused the chronological sequence of replication events.",
            contextVi: "Bạn đã từng nhầm lẫn thứ tự thời gian của các bước tái bản.",
            question: "Which event must occur first before DNA synthesis can begin?",
            options: [
              "Helicase unwinds the parental DNA double helix.",
              "DNA ligase joins Okazaki fragments.",
              "DNA polymerase adds complementary nucleotides."
            ],
            correctAnswer: "Helicase unwinds the parental DNA double helix.",
            hint: "Before polymerase can read bases, the double helix must be opened to expose single-stranded templates.",
            hintVi: "Trước khi enzyme có thể đọc base, chuỗi xoắn kép phải được mở ra để lộ mạch khuôn đơn.",
            explanation: "Helicase must first unwind parental DNA to expose templates before RNA priming and synthesis can occur.",
            explanationVi: "Helicase phải tháo xoắn trước để lộ mạch khuôn thì quá trình đặt mồi và tổng hợp mới diễn ra được.",
            tag: "Sequence",
            defaultSource: "Sequence Builder"
          }
        },
        corePillars: [
          {
            id: "direction5to3",
            title: "5′ → 3′ Synthesis Direction",
            titleVi: "Chiều tổng hợp 5′ → 3′",
            desc: "Both leading and lagging strands are synthesized strictly in the 5′ → 3′ direction.",
            question: "In what direction does DNA polymerase synthesize both new DNA strands?",
            options: ["3′ → 5′", "5′ → 3′", "Either direction"],
            correctAnswer: "5′ → 3′",
            hint: "DNA polymerase can only attach nucleotides to a free 3′-OH group.",
            explanation: "Both leading and lagging DNA strands are synthesized strictly in the 5′ → 3′ direction."
          },
          {
            id: "enzymeRoles",
            title: "Enzyme Specialization",
            titleVi: "Chức năng enzyme",
            desc: "Helicase unwinds; DNA polymerase builds complementary DNA; DNA ligase seals nicks.",
            question: "Which enzyme seals nicks between adjacent Okazaki fragments?",
            options: ["Helicase", "DNA ligase", "RNA primer"],
            correctAnswer: "DNA ligase",
            hint: "Think about the enzyme that joins adjacent fragments by reforming the phosphodiester backbone.",
            explanation: "DNA ligase seals nicks in the sugar-phosphate backbone between adjacent DNA fragments."
          },
          {
            id: "leadingLagging",
            title: "Leading vs Lagging Strand Synthesis",
            titleVi: "Mạch dẫn đầu và mạch chậm",
            desc: "Leading strand is continuous toward fork; lagging strand is discontinuous away from fork.",
            question: "Where are Okazaki fragments formed?",
            options: ["Leading strand only", "Lagging strand only", "Both strands"],
            correctAnswer: "Lagging strand only",
            hint: "Only the strand synthesized discontinuously away from the replication fork forms Okazaki fragments.",
            explanation: "Okazaki fragments occur exclusively on the lagging strand; the leading strand is continuous."
          }
        ]
      }
    ]
  },

  explain: {
    title: "Explain DNA Replication in Your Own Words",
    titleVi: "Giải thích quá trình tái bản DNA bằng lời của bạn",
    subtitle: "Use scientific English to explain the mechanism clearly and accurately.",
    subtitleVi: "Sử dụng tiếng Anh khoa học để giải thích cơ chế một cách rõ ràng và chính xác.",
    prompt: "Explain the mechanism of DNA replication in your own words, using scientific English accurately.",
    instruction: "Use scientific English to explain the mechanism clearly and accurately.",
    instructionVi: "Sử dụng tiếng Anh khoa học để giải thích cơ chế một cách rõ ràng và chính xác.",
    keyTerms: [
      { id: "helicase", term: "helicase", vi: "enzyme tháo xoắn" },
      { id: "templateStrand", term: "template strand", vi: "mạch khuôn" },
      { id: "replicationFork", term: "replication fork", vi: "chạc tái bản" },
      { id: "dnaPolymerase", term: "DNA polymerase", vi: "enzyme DNA polymerase" },
      { id: "primer", term: "primer", vi: "đoạn mồi" },
      { id: "leadingStrand", term: "leading strand", vi: "mạch dẫn đầu" },
      { id: "laggingStrand", term: "lagging strand", vi: "mạch chậm" },
      { id: "okazakiFragment", term: "Okazaki fragment", vi: "đoạn Okazaki" },
      { id: "dnaLigase", term: "DNA ligase", vi: "enzyme DNA ligase" },
      { id: "fiveToThree", term: "5′ → 3′", vi: "chiều 5′ → 3′" },
      { id: "semiConservative", term: "semi-conservative replication", vi: "tái bản bán bảo tồn" }
    ],
    usefulFrames: [
      {
        en: "DNA replication begins when ______.",
        vi: "Tái bản DNA bắt đầu khi ______."
      },
      {
        en: "Each original DNA strand acts as ______.",
        vi: "Mỗi mạch khuôn ban đầu đóng vai trò là ______."
      },
      {
        en: "DNA polymerase synthesizes ______ in the 5′ → 3′ direction.",
        vi: "DNA polymerase tổng hợp ______ theo chiều 5′ → 3′."
      },
      {
        en: "The leading strand is ______, while the lagging strand is ______.",
        vi: "Mạch dẫn đầu được tổng hợp ______, trong khi mạch chậm được tổng hợp ______."
      },
      {
        en: "RNA primers ______.",
        vi: "Đoạn mồi RNA ______."
      },
      {
        en: "DNA ligase ______.",
        vi: "Enzyme DNA ligase ______."
      },
      {
        en: "The process is called semi-conservative because ______.",
        vi: "Quá trình được gọi là bán bảo tồn vì ______."
      }
    ],
    sentenceFrames: [
      {
        en: "DNA replication begins when ______.",
        vi: "Tái bản DNA bắt đầu khi ______."
      },
      {
        en: "Each original DNA strand acts as ______.",
        vi: "Mỗi mạch khuôn ban đầu đóng vai trò là ______."
      },
      {
        en: "DNA polymerase synthesizes ______ in the 5′ → 3′ direction.",
        vi: "DNA polymerase tổng hợp ______ theo chiều 5′ → 3′."
      },
      {
        en: "The leading strand is ______, while the lagging strand is ______.",
        vi: "Mạch dẫn đầu được tổng hợp ______, trong khi mạch chậm được tổng hợp ______."
      },
      {
        en: "RNA primers ______.",
        vi: "Đoạn mồi RNA ______."
      },
      {
        en: "DNA ligase ______.",
        vi: "Enzyme DNA ligase ______."
      },
      {
        en: "The process is called semi-conservative because ______.",
        vi: "Quá trình được gọi là bán bảo tồn vì ______."
      }
    ],
    languageSupport: {
      transitions: ["first", "then", "while", "finally", "because"],
      signalWords: ["continuous", "discontinuous", "toward", "away from", "template", "complementary"]
    },
    misconceptions: [
      {
        id: "lagging3to5",
        description: "Lagging strand synthesized 3′ → 5′",
        pattern: /lagging\s+strand[^.!?\n]*(synthesiz|made|built|produced|form)[^.!?\n]*3to5|3to5[^.!?\n]*lagging\s+strand/i,
        negativePattern: /(not|never|cannot|neither|no|incorrect|false)/i,
        feedback: "Both new strands are synthesized 5′ → 3′. The lagging strand is NOT synthesized 3′ → 5′.",
        severity: "error"
      },
      {
        id: "okazakiLeading",
        description: "Okazaki fragments on leading strand",
        pattern: /okazaki[^.!?\n]*on\s+(the\s+)?leading\s+strand|leading\s+strand[^.!?\n]*(has|forms|contains|produces)[^.!?\n]*okazaki/i,
        negativePattern: /(not|never|cannot|no|only on lagging)/i,
        feedback: "Okazaki fragments form only on the lagging strand, not on the leading strand.",
        severity: "error"
      },
      {
        id: "ligaseAddsNucleotides",
        description: "DNA ligase adds nucleotides",
        pattern: /ligase[^.!?\n]*(adds\s+nucleotides|synthesizes\s+dna|builds\s+dna)/i,
        negativePattern: null,
        feedback: "DNA ligase seals nicks between adjacent fragments; DNA polymerase adds nucleotides.",
        severity: "error"
      },
      {
        id: "helicaseBuildsDna",
        description: "Helicase builds DNA",
        pattern: /helicase[^.!?\n]*(builds\s+dna|synthesizes|adds\s+nucleotides)/i,
        negativePattern: null,
        feedback: "Helicase opens and unwinds DNA; it does not synthesize DNA.",
        severity: "error"
      },
      {
        id: "primerJoinsFragments",
        description: "Primer joins fragments",
        pattern: /primer[^.!?\n]*(joins|seals|connects)\s+(the\s+)?fragments/i,
        negativePattern: null,
        feedback: "Primers provide starting points; DNA ligase seals adjacent completed fragments.",
        severity: "error"
      }
    ],
    criteria: [
      {
        id: "purpose",
        label: "Purpose / process of DNA replication",
        conceptId: "purposeOfReplication",
        requiredPatterns: [
          /((produce|produces|producing|create|creates|creating|duplicate|duplicates|duplicating|copy|copies|copying|synthesize|synthesizes|synthesizing|make|makes|making|form|forms|forming|yield|yields|provide|provides|transfer|transfers|pass(es)?\s+on)\s+[^.!?\n]*(two|2|identical|daughter|new|exact|both|genetic\s+info|genetic\s+material)|(purpose|goal|role|function|objective)\s+(of\s+dna\s+replication\s+)?(is\s+to|serves\s+to|aims\s+to)[^.!?\n]*(produce|make|copy|duplicate|create|synthesize|ensure|pass)|(two|2)\s+(identical|daughter)\s+(dna|molecules|strands|double\s+helices|copies)|(dna\s+copies\s+for|replicate\s+for|duplicate\s+for)\s+(cell\s+division|mitosis|daughter\s+cells|next\s+generation)|(tạo\s+ra|nhân\s+đôi|sao\s+chép|tổng\s+hợp)\s+[^.!?\n]*(hai|2|phân\s+tử\s+dna\s+con|giống\s+nhau|thông\s+tin\s+di\s+truyền))/i
        ],
        forbiddenPatterns: [],
        hint: "Consider explaining why DNA replication occurs or what it produces.",
        hintVi: "Hãy giải thích mục đích của quá trình tái bản DNA và sản phẩm tạo thành."
      },
      {
        id: "helicase",
        label: "Helicase opens/separates DNA",
        conceptId: "helicaseRole",
        requiredPatterns: [/helicase/i, /(open|unwind|separate|break|split|unzip)/i],
        forbiddenPatterns: [/helicase[^.!?\n]*(builds|synthesizes|adds\s+nucleotides)/i],
        hint: "Consider explaining how helicase opens or unwinds the DNA double helix.",
        hintVi: "Hãy giải thích vai trò của enzyme helicase trong việc tháo xoắn và tách hai mạch."
      },
      {
        id: "template",
        label: "Original strands act as templates",
        conceptId: "templateStrand",
        requiredPatterns: [/(template|pattern)/i, /(original|parental|old|each|strand)/i],
        forbiddenPatterns: [],
        hint: "Consider explaining how each parental strand acts as a template.",
        hintVi: "Hãy giải thích vai trò mạch khuôn của mỗi mạch đơn ban đầu."
      },
      {
        id: "polymerase5to3",
        label: "DNA polymerase synthesizes new DNA 5′ → 3′",
        conceptId: "direction5to3",
        requiredPatterns: [/(dna\s+)?polymerase/i, /(5to3|5\s*prime\s*to\s*3\s*prime|5['′]?\s*[-–—>→to]+\s*3['′]?)/i],
        forbiddenPatterns: [],
        hint: "Consider explaining how DNA polymerase synthesizes new DNA in the 5′ → 3′ direction.",
        hintVi: "Hãy giải thích cách DNA polymerase tổng hợp mạch mới theo chiều 5′ → 3′."
      },
      {
        id: "leadingLagging",
        label: "Leading vs lagging distinction",
        conceptId: "leadingLagging",
        requiredPatterns: [/leading/i, /lagging/i, /(continuous|discontinuous|fragment|toward|away|fork)/i],
        forbiddenPatterns: [/okazaki[^.!?\n]*on\s+(the\s+)?leading/i],
        hint: "Consider contrasting how the leading and lagging strands are synthesized.",
        hintVi: "Hãy phân biệt sự tổng hợp liên tục ở mạch dẫn đầu và gián đoạn ở mạch chậm."
      },
      {
        id: "okazakiLigase",
        label: "Okazaki fragments + DNA ligase",
        conceptId: "primerLigase",
        anyPatternGroups: [
          [/okazaki/i, /(ligase|join|seal|connect)/i],
          [/ligase/i, /(fragment|join|seal|nick)/i]
        ],
        forbiddenPatterns: [/ligase[^.!?\n]*(adds\s+nucleotides)/i],
        hint: "Consider explaining the formation of Okazaki fragments and how DNA ligase joins them.",
        hintVi: "Hãy giải thích các đoạn Okazaki và vai trò nối của DNA ligase."
      },
      {
        id: "semiConservative",
        label: "Semi-conservative outcome",
        conceptId: "semiConservative",
        anyPatternGroups: [
          [/semi-?conservative/i],
          [/(one|1)\s*(parental|original|old)/i, /(one|1)\s*new/i]
        ],
        forbiddenPatterns: [],
        hint: "Consider explaining why the replication process is semi-conservative.",
        hintVi: "Hãy giải thích vì sao quá trình tái bản được gọi là bán bảo tồn."
      }
    ],
    modelExplanation: "DNA replication begins when helicase opens the DNA double helix and separates the two parental strands. Each original strand acts as a template. DNA polymerase synthesizes new DNA in the 5′ → 3′ direction by complementary base pairing. The leading strand is synthesized continuously toward the replication fork, while the lagging strand is synthesized discontinuously away from the fork as Okazaki fragments. RNA primers provide starting points for DNA synthesis, and DNA ligase joins adjacent completed fragments. The process is semi-conservative because each daughter DNA molecule contains one parental strand and one newly synthesized strand."
  },

  finalCheck: {
    title: "Final Check",
    titleVi: "Kiểm tra cuối",
    subtitle: "Answer all 5 questions to verify your core understanding of DNA replication.",
    subtitleVi: "Trả lời cả 5 câu hỏi để kiểm tra mức độ nắm vững cơ chế tái bản DNA.",
    questions: [
      {
        id: "q1",
        legacyId: "f1",
        conceptId: "purposeOfReplication",
        concept: "Purpose of DNA replication",
        conceptVi: "Mục đích tái bản DNA",
        question: "Why must DNA be replicated before cell division?",
        questionVi: "Tại sao DNA phải được nhân đôi trước khi phân bào?",
        options: [
          "So each daughter cell receives a complete copy of genetic information.",
          "So DNA can leave the nucleus.",
          "So proteins can enter the cell.",
          "So chromosomes disappear."
        ],
        optionsVi: [
          "Để mỗi tế bào con nhận được một bản sao thông tin di truyền hoàn chỉnh.",
          "Để DNA có thể rời khỏi nhân.",
          "Để protein có thể đi vào tế bào.",
          "Để nhiễm sắc thể biến mất."
        ],
        correctAnswer: "So each daughter cell receives a complete copy of genetic information.",
        correctIndex: 0,
        explanation: "DNA replication ensures genetic continuity so that each new cell inherits an exact and complete copy of the genetic material.",
        explanationVi: "Tái bản DNA đảm bảo tính liên tục của vật chất di truyền, giúp mỗi tế bào con nhận đủ bộ nhiễm sắc thể chính xác."
      },
      {
        id: "q2",
        legacyId: "f2",
        conceptId: "enzymeRoles",
        concept: "Helicase and DNA polymerase",
        conceptVi: "Helicase và DNA polymerase",
        question: "Which statement correctly describes helicase and DNA polymerase?",
        questionVi: "Phát biểu nào mô tả đúng vai trò của helicase và DNA polymerase?",
        options: [
          "Helicase joins Okazaki fragments; DNA polymerase opens the double helix.",
          "Helicase opens the DNA double helix; DNA polymerase adds complementary nucleotides.",
          "Both enzymes only join DNA fragments.",
          "DNA polymerase opens DNA while helicase adds nucleotides."
        ],
        optionsVi: [
          "Helicase nối các đoạn Okazaki; DNA polymerase mở xoắn kép.",
          "Helicase mở xoắn kép DNA; DNA polymerase lắp ráp các nucleotide bổ sung.",
          "Cả hai enzyme chỉ có nhiệm vụ nối các đoạn DNA.",
          "DNA polymerase mở DNA trong khi helicase bổ sung nucleotide."
        ],
        correctAnswer: "Helicase opens the DNA double helix; DNA polymerase adds complementary nucleotides.",
        correctIndex: 1,
        explanation: "Helicase unwinds the double helix at the replication fork, while DNA polymerase adds complementary nucleotides 5′ → 3′ to build new strands.",
        explanationVi: "Helicase phá vỡ liên kết hydro để tháo xoắn tại chạc chữ Y; DNA polymerase tổng hợp mạch mới theo chiều 5′ → 3′."
      },
      {
        id: "q3",
        legacyId: "f3",
        conceptId: "leadingLagging",
        concept: "Leading vs lagging strands",
        conceptVi: "Mạch dẫn đầu và mạch chậm",
        question: "Which statement correctly compares the leading and lagging strands?",
        questionVi: "Phát biểu nào so sánh chính xác giữa mạch sớm (leading) và mạch muộn (lagging)?",
        options: [
          "Both are synthesized continuously.",
          "The leading strand is discontinuous and the lagging strand is continuous.",
          "The leading strand is synthesized continuously, while the lagging strand is synthesized discontinuously as Okazaki fragments.",
          "Only the leading strand uses DNA polymerase."
        ],
        optionsVi: [
          "Cả hai mạch đều được tổng hợp liên tục.",
          "Mạch sớm được tổng hợp gián đoạn và mạch muộn liên tục.",
          "Mạch sớm được tổng hợp liên tục, trong khi mạch muộn được tổng hợp gián đoạn thành các đoạn Okazaki.",
          "Chỉ có mạch sớm mới cần dùng DNA polymerase."
        ],
        correctAnswer: "The leading strand is synthesized continuously, while the lagging strand is synthesized discontinuously as Okazaki fragments.",
        correctIndex: 2,
        explanation: "Because DNA polymerase moves only 5′ → 3′, the leading strand is synthesized continuously toward the fork, whereas the lagging strand forms discontinuously as Okazaki fragments away from the fork.",
        explanationVi: "Vì DNA polymerase chỉ di chuyển theo chiều 5′ → 3′, mạch sớm được tổng hợp liên tục theo chiều chạc ba, còn mạch muộn ngắt quãng thành các đoạn Okazaki rời rạc."
      },
      {
        id: "q4",
        legacyId: "f4",
        conceptId: "direction5to3",
        concept: "5′ → 3′ synthesis",
        conceptVi: "Chiều tổng hợp 5′ → 3′",
        question: "In what direction does DNA polymerase synthesize both new DNA strands?",
        questionVi: "DNA polymerase tổng hợp cả hai mạch mới theo chiều nào?",
        options: [
          "3′ → 5′",
          "5′ → 3′",
          "Either direction",
          "Leading 5′ → 3′, lagging 3′ → 5′"
        ],
        optionsVi: [
          "3′ → 5′",
          "5′ → 3′",
          "Cả hai chiều tùy ý",
          "Mạch sớm 5′ → 3′, mạch muộn 3′ → 5′"
        ],
        correctAnswer: "5′ → 3′",
        correctIndex: 1,
        explanation: "Both new DNA strands are synthesized strictly only in the 5′ → 3′ direction because nucleotides can only be added to a free 3′-OH group.",
        explanationVi: "Cả hai mạch mới đều chỉ được tổng hợp theo chiều 5′ → 3′ vì nucleotide chỉ có thể gắn thêm vào đầu 3′-OH tự do."
      },
      {
        id: "q5",
        legacyId: "f5",
        conceptId: "primerLigase",
        concept: "Primer and DNA ligase roles",
        conceptVi: "Vai trò của primer và DNA ligase",
        question: "Which statement correctly describes the roles of an RNA primer and DNA ligase?",
        questionVi: "Phát biểu nào mô tả đúng vai trò của đoạn mồi RNA primer và DNA ligase?",
        options: [
          "The primer opens DNA and ligase adds nucleotides.",
          "The primer provides a starting 3′-OH, while DNA ligase seals nicks between adjacent completed DNA fragments.",
          "The primer joins Okazaki fragments and ligase separates the strands.",
          "Both perform the same function."
        ],
        optionsVi: [
          "Đoạn mồi mở DNA và ligase bổ sung nucleotide.",
          "Đoạn mồi cung cấp đầu 3′-OH khởi đầu, trong khi DNA ligase hàn gắn khoảng hở giữa các đoạn DNA liền kề.",
          "Đoạn mồi nối các đoạn Okazaki và ligase tách hai mạch.",
          "Cả hai đảm nhận chức năng hoàn toàn giống nhau."
        ],
        correctAnswer: "The primer provides a starting 3′-OH, while DNA ligase seals nicks between adjacent completed DNA fragments.",
        correctIndex: 1,
        explanation: "An RNA primer provides the initial free 3′-OH needed for DNA polymerase to begin synthesis; DNA ligase seals phosphodiester nicks between adjacent Okazaki fragments.",
        explanationVi: "Đoạn mồi RNA primer cung cấp nhóm 3′-OH cần thiết cho DNA polymerase; DNA ligase xúc tác liên kết phosphodiester nối các đoạn Okazaki."
      }
    ]
  },

  reflection: {
    title: "Reflect",
    titleVi: "Phản chiếu & Tự đánh giá",
    clearestIdeaQuestion: "What idea is now clearest to you?",
    clearestIdeaQuestionVi: "Khái niệm nào hiện tại rõ ràng nhất với bạn?",
    clearestIdeaOptions: [
      "Purpose of DNA replication",
      "Enzyme roles (helicase, polymerase, primer, ligase)",
      "Leading and lagging strand synthesis",
      "5′ → 3′ synthesis direction",
      "Semi-conservative replication"
    ],
    clearestIdeaOptionsVi: [
      "Mục đích của tái bản DNA",
      "Vai trò của các enzyme (helicase, polymerase, primer, ligase)",
      "Tổng hợp mạch sớm và mạch muộn",
      "Chiều tổng hợp 5′ → 3′",
      "Cơ chế bán bảo tồn"
    ],
    reviewQuestion: "What do you still want to review?",
    reviewQuestionVi: "Bạn vẫn muốn ôn tập thêm nội dung nào?",
    reviewOptions: [
      "Primer and DNA ligase roles",
      "5′ → 3′ synthesis direction",
      "Leading and lagging strand synthesis",
      "Enzyme roles",
      "Purpose of DNA replication",
      "Nothing right now"
    ],
    reviewOptionsVi: [
      "Vai trò của primer và DNA ligase",
      "Chiều tổng hợp 5′ → 3′",
      "Tổng hợp mạch sớm và mạch muộn",
      "Vai trò của các enzyme",
      "Mục đích tái bản DNA",
      "Không cần thêm lúc này"
    ],
    confidenceQuestion: "How confident do you feel explaining DNA replication?",
    confidenceQuestionVi: "Bạn cảm thấy tự tin như thế nào khi giải thích quá trình tái bản DNA?",
    confidenceOptions: [
      "Not confident",
      "A bit unsure",
      "Ready to explain"
    ],
    confidenceOptionsVi: [
      "Chưa tự tin",
      "Hơi phân vân",
      "Sẵn sàng giải thích"
    ]
  },

  reviewTargetsSupport: {
    primerLigase: {
      title: "Primer and DNA ligase roles",
      titleVi: "Vai trò của primer và DNA ligase",
      tips: [
        "What an RNA primer does: provides a starting 3′-OH for DNA polymerase",
        "How DNA ligase joins fragments: seals phosphodiester nicks between Okazaki fragments"
      ],
      tipsVi: [
        "Vai trò RNA primer: cung cấp đầu 3′-OH cho DNA polymerase khởi đầu",
        "Vai trò DNA ligase: hàn gắn liên kết phosphodiester giữa các đoạn Okazaki"
      ],
      route: "#/dna-replication/biolexicon?term=dnaLigase"
    },
    purposeOfReplication: {
      title: "Purpose of DNA replication",
      titleVi: "Mục đích tái bản DNA",
      tips: [
        "Why DNA replicates before cell division: genetic continuity in daughter cells",
        "Each daughter cell receives an exact, complete copy of chromosomes"
      ],
      tipsVi: [
        "Vì sao DNA nhân đôi trước phân bào: duy trì thông tin di truyền cho tế bào con",
        "Mỗi tế bào con nhận bản sao chính xác của bộ nhiễm sắc thể"
      ],
      route: "#/dna-replication/discover"
    },
    enzymeRoles: {
      title: "Enzyme roles",
      titleVi: "Vai trò của các enzyme",
      tips: [
        "Helicase unwinds the double helix at the replication fork",
        "DNA polymerase synthesizes complementary strands using matching nucleotides"
      ],
      tipsVi: [
        "Helicase tháo xoắn tại chạc chữ Y",
        "DNA polymerase gắn nucleotide tự do theo nguyên tắc bổ sung"
      ],
      route: "#/dna-replication/biolexicon?term=helicase"
    },
    leadingLagging: {
      title: "Leading and lagging strand synthesis",
      titleVi: "Tổng hợp mạch sớm và mạch muộn",
      tips: [
        "Leading strand: synthesized continuously toward replication fork",
        "Lagging strand: synthesized discontinuously away from fork as Okazaki fragments"
      ],
      tipsVi: [
        "Mạch sớm (leading): tổng hợp liên tục theo chiều chạc ba",
        "Mạch muộn (lagging): tổng hợp ngắt quãng rời rạc thành các đoạn Okazaki"
      ],
      route: "#/dna-replication/two-strands"
    },
    direction5to3: {
      title: "5′ → 3′ synthesis direction",
      titleVi: "Chiều tổng hợp 5′ → 3′",
      tips: [
        "DNA polymerase can only add nucleotides to the free 3′-OH end",
        "Both new strands are synthesized strictly in the 5′ → 3′ direction"
      ],
      tipsVi: [
        "DNA polymerase chỉ có thể gắn nucleotide vào đầu 3′-OH tự do",
        "Cả hai mạch mới đều được kéo dài theo chiều 5′ → 3′"
      ],
      route: "#/dna-replication/unzip-copy"
    }
  },

  postJourney: {
    defaultReferenceResult: {
      finalCheckCorrect: 4,
      finalCheckTotal: 5,
      reviewTarget: "Primer and DNA ligase roles",
      clearestIdea: "Leading and lagging strand synthesis",
      confidence: "Ready to explain",
      suggestedReviewMinutes: 3,
      optionalReviewActivity: "Retry Spot the Error"
    },
    nextTopic: {
      title: "Gene Expression",
      titleVi: "Biểu hiện gene",
      status: "Available later"
    }
  }
};

// ==========================================================================
// STAGE CONFIG DERIVED HELPERS (docs/25C_STAGE_CONFIG_EXTRACTION.md)
// ==========================================================================

// Get stage configuration by canonical ID (returns null on unknown ID)
window.BIOBRIDGE_DATA.getStageConfig = function(stageId) {
  if (!stageId || typeof stageId !== 'string') return null;
  const stages = window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages;
  if (!stages || !Array.isArray(stages)) return null;
  for (let i = 0; i < stages.length; i++) {
    if (stages[i].id === stageId) {
      return stages[i];
    }
  }
  return null;
};

// Get stage configuration by route or route alias (returns null on unknown route)
window.BIOBRIDGE_DATA.getStageByRoute = function(route) {
  if (!route || typeof route !== 'string') return null;
  const cleanRoute = route.split('?')[0];
  const stages = window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages;
  if (!stages || !Array.isArray(stages)) return null;
  for (let i = 0; i < stages.length; i++) {
    const s = stages[i];
    if (s.route === cleanRoute) return s;
    if (s.aliases && s.aliases.indexOf(cleanRoute) !== -1) return s;
  }
  return null;
};

// Get next stage in sequential order (returns null if stageId is invalid or last stage)
window.BIOBRIDGE_DATA.getNextStage = function(stageId) {
  if (!stageId) return null;
  const stages = window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages;
  if (!stages || !Array.isArray(stages)) return null;
  const idx = stages.findIndex(function(s) { return s.id === stageId; });
  if (idx >= 0 && idx < stages.length - 1) {
    return stages[idx + 1];
  }
  return null;
};

// Get previous stage in sequential order (returns null if stageId is invalid or first stage)
window.BIOBRIDGE_DATA.getPreviousStage = function(stageId) {
  if (!stageId) return null;
  const stages = window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.stages;
  if (!stages || !Array.isArray(stages)) return null;
  const idx = stages.findIndex(function(s) { return s.id === stageId; });
  if (idx > 0) {
    return stages[idx - 1];
  }
  return null;
};

// Get milestone progress percentage for a stage (returns null on unknown ID)
window.BIOBRIDGE_DATA.getStageProgress = function(stageId) {
  const stage = window.BIOBRIDGE_DATA.getStageConfig(stageId);
  return stage ? stage.progressOnComplete : null;
};

// Get allocated minutes for a stage (returns null on unknown ID)
window.BIOBRIDGE_DATA.getStageMinutes = function(stageId) {
  const stage = window.BIOBRIDGE_DATA.getStageConfig(stageId);
  return stage ? stage.minutes : null;
};

// ==========================================================================
// INTERACTIVE CONFIG DERIVED HELPERS (docs/25D_INTERACTIVE_CONFIG_EXTRACTION.md)
// ==========================================================================

// Visual Lab config getter
window.BIOBRIDGE_DATA.getVisualLabConfig = function() {
  return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.visualLab) || null;
};

// Practice config getter
window.BIOBRIDGE_DATA.getPracticeConfig = function() {
  return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice) || null;
};

// Get practice activity by ID or alias (returns null on unknown ID per §42)
window.BIOBRIDGE_DATA.getPracticeActivity = function(activityId) {
  if (!activityId || typeof activityId !== 'string') return null;
  const practice = window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice;
  const activities = practice && practice.activities;
  if (!activities || !Array.isArray(activities)) return null;
  for (let i = 0; i < activities.length; i++) {
    const act = activities[i];
    if (act.id === activityId) return act;
    if (act.aliases && Array.isArray(act.aliases) && act.aliases.indexOf(activityId) !== -1) {
      return act;
    }
  }
  return null;
};

// Get required practice activities list
window.BIOBRIDGE_DATA.getRequiredPracticeActivities = function() {
  const stage = window.BIOBRIDGE_DATA.getStageConfig && window.BIOBRIDGE_DATA.getStageConfig('practiceGames');
  if (stage && Array.isArray(stage.requiredActivityIds) && stage.requiredActivityIds.length > 0) {
    return stage.requiredActivityIds;
  }
  const practice = window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.practice;
  if (practice && Array.isArray(practice.requiredActivityIds) && practice.requiredActivityIds.length > 0) {
    return practice.requiredActivityIds;
  }
  return ["enzymeMatch", "leadingLagging", "sequenceBuilder"];
};

// Determine if practice is complete based on required activities
window.BIOBRIDGE_DATA.isPracticeComplete = function(state) {
  const s = state || (window.BioBridgeState && window.BioBridgeState.getState && window.BioBridgeState.getState()) || {};
  const p = (s && s.practice) || {};
  const req = window.BIOBRIDGE_DATA.getRequiredPracticeActivities();
  const legacyMap = {
    enzymeMatch: 'enzymeMatchCompleted',
    leadingLagging: 'leadingLaggingCompleted',
    leadingOrLagging: 'leadingLaggingCompleted',
    sequenceBuilder: 'sequenceBuilderCompleted'
  };
  return req.every(function(actId) {
    const key = legacyMap[actId] || (actId + 'Completed');
    return !!p[key];
  });
};

// Explain config getter
window.BIOBRIDGE_DATA.getExplainConfig = function() {
  return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.explain) || null;
};

// Final check config getter
window.BIOBRIDGE_DATA.getFinalCheckConfig = function() {
  return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.finalCheck) || null;
};

// Reflection config getter
window.BIOBRIDGE_DATA.getReflectionConfig = function() {
  return (window.BIOBRIDGE_DATA && window.BIOBRIDGE_DATA.reflection) || null;
};

// ==========================================================================
// TOPIC PACKAGE DEFINITION (docs/25E_TOPIC_PACKAGE_REGISTRY.md)
// ==========================================================================

const dnaReplicationTopicPackage = {
  metadata: {
    id: "dna-replication",
    grade: 12,
    subject: "biology",
    domain: "Molecular Genetics",
    title: "DNA Replication",
    titleVi: "Tái bản DNA",
    estimatedMinutes: 35,
    coreTermCount: 12,
    status: "reference",
    version: 1
  },
  // Reuse existing configuration objects by reference (Zero duplication)
  goals: window.BIOBRIDGE_DATA.goals,
  stages: window.BIOBRIDGE_DATA.stages,
  discover: window.BIOBRIDGE_DATA.discover,
  biolexicon: window.BIOBRIDGE_DATA.biolexicon,
  conceptStages: {
    unzipCopy: window.BIOBRIDGE_DATA.unzipCopy,
    twoStrands: window.BIOBRIDGE_DATA.twoStrands
  },
  unzipCopy: window.BIOBRIDGE_DATA.unzipCopy,
  twoStrands: window.BIOBRIDGE_DATA.twoStrands,
  visualLab: window.BIOBRIDGE_DATA.visualLab,
  practice: window.BIOBRIDGE_DATA.practice,
  explain: window.BIOBRIDGE_DATA.explain,
  finalCheck: window.BIOBRIDGE_DATA.finalCheck,
  reflection: window.BIOBRIDGE_DATA.reflection,
  reviewTargetsSupport: window.BIOBRIDGE_DATA.reviewTargetsSupport,
  scaffoldDictionary: window.BIOBRIDGE_DATA.scaffoldDictionary,
  assets: {
    visualNamespace: "dna-replication",
    rendererKeys: [
      "helicase", "replicationFork", "leadingLagging", "basePairing",
      "semiConservative", "polymerase", "ligase", "primer", "okazaki"
    ]
  },
  routes: {
    discover: "#/dna-replication/discover",
    biolexicon: "#/dna-replication/biolexicon",
    unzipCopy: "#/dna-replication/unzip-copy",
    twoStrands: "#/dna-replication/two-strands",
    visualLab: "#/dna-replication/visual-lab",
    practiceGames: "#/dna-replication/practice",
    explain: "#/dna-replication/explain",
    checkReflect: "#/dna-replication/check-reflect",
    progress: "#/my-progress/dna-replication"
  },
  compatibility: {
    legacyStorageKey: "biobridge-dna-replication-state",
    legacyRoutePrefix: "#/dna-replication"
  }
};

window.BIOBRIDGE_DATA.topicPackage = dnaReplicationTopicPackage;
window.BIOBRIDGE_TOPIC_DNA_REPLICATION = dnaReplicationTopicPackage;

// ==========================================================================
// TOPIC REGISTRY (docs/25E_TOPIC_PACKAGE_REGISTRY.md)
// ==========================================================================

window.BioBridgeTopicRegistry = (function() {
  const _registry = {};

  return {
    register: function(topicPackage) {
      try {
        if (!topicPackage || !topicPackage.metadata || !topicPackage.metadata.id) {
          console.error('[BioBridgeTopicRegistry] Invalid topic package: missing metadata.id', topicPackage);
          return null;
        }
        _registry[topicPackage.metadata.id] = topicPackage;
        if (typeof window !== 'undefined' && window.BioBridgeTopicShell && typeof window.BioBridgeTopicShell.registerTopic === 'function') {
          window.BioBridgeTopicShell.registerTopic(topicPackage.metadata.id);
        }
        return topicPackage;
      } catch (err) {
        console.error('[BioBridgeTopicRegistry] Failed to register topic package:', err);
        return null;
      }
    },

    unregister: function(topicId) {
      if (!topicId || typeof topicId !== 'string') return false;
      if (Object.prototype.hasOwnProperty.call(_registry, topicId)) {
        delete _registry[topicId];
        return true;
      }
      return false;
    },

    get: function(topicId) {
      if (!topicId || typeof topicId !== 'string') return null;
      return _registry[topicId] || null;
    },

    has: function(topicId) {
      if (!topicId || typeof topicId !== 'string') return false;
      return Object.prototype.hasOwnProperty.call(_registry, topicId);
    },

    list: function(options) {
      const all = Object.values(_registry);
      if (options === 'all' || (options && options.includeLegacy)) {
        return all;
      }
      return all.filter(function(pkg) {
        if (!pkg) return false;
        const meta = pkg.metadata || {};
        if (meta.id === 'gene-expression' || meta.id === 'transcription' || meta.status === 'legacy' || meta.catalogStatus === 'legacy' || meta.hidden === true) {
          return false;
        }
        return true;
      });
    },

    getAll: function() {
      return this.list('all');
    },

    listActive: function() {
      return Object.values(_registry).filter(function(pkg) {
        if (!pkg) return false;
        const meta = pkg.metadata || {};
        if (meta.id === 'gene-expression' || meta.id === 'transcription' || meta.status === 'legacy' || meta.catalogStatus === 'legacy' || meta.hidden === true) {
          return false;
        }
        return true;
      });
    },

    getActiveTopics: function() {
      return this.listActive();
    },

    getMetadata: function(topicId) {
      const pkg = this.get(topicId);
      return pkg ? pkg.metadata : null;
    },

    resolveTopicFromRoute: function(route) {
      if (!route || typeof route !== 'string') return null;
      const clean = route.split('?')[0];

      // Inspect all registered topics dynamically (docs/26C §4-§7)
      for (const topicId of Object.keys(_registry)) {
        const pkg = _registry[topicId];
        if (!pkg || !pkg.metadata || !pkg.metadata.id) continue;

        const id = pkg.metadata.id;
        const prefix = (pkg.compatibility && (pkg.compatibility.routePrefix || pkg.compatibility.legacyRoutePrefix))
          || ('#/' + id);

        // Check prefix match (exact or sub-path)
        if (clean === prefix || clean.indexOf(prefix + '/') === 0) {
          return id;
        }

        // Check progress route match: #/my-progress/<id> or declared progress route
        const progressRoute = (pkg.routes && pkg.routes.progress) || ('#/my-progress/' + id);
        if (clean === progressRoute || clean.indexOf(progressRoute + '/') === 0) {
          return id;
        }

        // Check explicit routes declared in package.routes
        if (pkg.routes && typeof pkg.routes === 'object') {
          for (const rk of Object.keys(pkg.routes)) {
            const rVal = pkg.routes[rk];
            if (rVal && (clean === rVal || clean.indexOf(rVal + '/') === 0)) {
              return id;
            }
          }
        }
      }

      return null;
    },

    getCurrentTopicId: function(route) {
      const r = route || (typeof window !== 'undefined' && window.location && window.location.hash) || '';
      return this.resolveTopicFromRoute(r);
    },

    getCurrentTopic: function(route) {
      const id = this.getCurrentTopicId(route);
      return id ? this.get(id) : null;
    },

    resolveLegacyTopic: function() {
      return 'dna-replication';
    }
  };
})();

// Register DNA Replication Reference Topic immediately on data load
window.BioBridgeTopicRegistry.register(dnaReplicationTopicPackage);

// ==========================================================================
// TOPIC STATE ADAPTER (docs/25E_TOPIC_PACKAGE_REGISTRY.md & docs/26C §9-§14)
// ==========================================================================

window.BioBridgeTopicStateAdapter = {
  getStorageKey: function(topicId) {
    if (!topicId || typeof topicId !== 'string') return null;

    // 1. Look up registered topic package (docs/26C §9, §10)
    const reg = window.BioBridgeTopicRegistry;
    const pkg = reg ? reg.get(topicId) : null;
    if (pkg) {
      if (pkg.compatibility && pkg.compatibility.legacyStorageKey) {
        return pkg.compatibility.legacyStorageKey;
      }
      if (pkg.compatibility && pkg.compatibility.storageKey) {
        return pkg.compatibility.storageKey;
      }
      if (pkg.metadata && pkg.metadata.id) {
        return 'biobridge-' + pkg.metadata.id + '-state';
      }
    }

    // 2. Backward compatibility fallback for legacy DNA replication only (§13)
    if (topicId === 'dna-replication') {
      return 'biobridge-dna-replication-state';
    }

    // 3. Unknown / unregistered topic safety (§11: zero silent fallback)
    return null;
  },

  supports: function(topicId) {
    return !!this.getStorageKey(topicId);
  },

  getState: function(topicId) {
    if (window.BioBridgeState && typeof window.BioBridgeState.getState === 'function') {
      return window.BioBridgeState.getState(topicId);
    }
    return this.load(topicId) || { topicId: topicId, progress: 0, completedStages: [] };
  },

  getTopicState: function(topicId) {
    const s = this.getState(topicId);
    if (s && !s.topicId) s.topicId = topicId;
    return s || { topicId: topicId, progress: 0, completedStages: [] };
  },

  load: function(topicId) {
    const key = this.getStorageKey(topicId);
    if (!key) return null;
    try {
      if (typeof localStorage === 'undefined') return null;
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch (e) {
      console.warn('BioBridgeTopicStateAdapter.load: Could not load state for ' + topicId, e);
      return null;
    }
  },

  loadTopicState: function(topicId) {
    return this.load(topicId);
  },

  save: function(topicId, state) {
    const key = this.getStorageKey(topicId);
    if (!key || !state) return false;
    try {
      if (typeof localStorage === 'undefined') return false;
      localStorage.setItem(key, JSON.stringify(state));
      return true;
    } catch (e) {
      console.warn('BioBridgeTopicStateAdapter.save: Could not save state for ' + topicId, e);
      return false;
    }
  },

  saveTopicState: function(topicId, state) {
    return this.save(topicId, state);
  },

  setLearningMode: function(mode) {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.setLearningMode === 'function') {
      return window.BioBridgeState.setLearningMode(mode);
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.setLearningMode === 'function') {
      return window.PlatformPreferencesStore.setLearningMode(mode);
    }
    return false;
  },

  getLearningMode: function() {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.getLearningMode === 'function') {
      return window.BioBridgeState.getLearningMode();
    }
    if (typeof window !== 'undefined' && window.PlatformPreferencesStore && typeof window.PlatformPreferencesStore.getLearningMode === 'function') {
      return window.PlatformPreferencesStore.getLearningMode();
    }
    return 'scaffold';
  },

  saveFinalCheckDraft: function(answers, topicId) {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.saveFinalCheckDraft === 'function') {
      return window.BioBridgeState.saveFinalCheckDraft(answers, topicId);
    }
    return null;
  },

  saveExplainResponse: function(resp, topicId) {
    if (typeof window !== 'undefined' && window.BioBridgeState && typeof window.BioBridgeState.saveExplainResponse === 'function') {
      return window.BioBridgeState.saveExplainResponse(resp, topicId);
    }
    return null;
  },

  // Read-only generic Topic Summary helper (docs/27C §26-§29 & docs/27D §28) – Zero side effects
  getTopicSummary: function(topicId) {
    if (!topicId || typeof topicId !== 'string') return null;
    const reg = window.BioBridgeTopicRegistry;
    if (!reg || typeof reg.get !== 'function') return null;
    const pkg = reg.get(topicId);
    if (!pkg) return null;

    const saved = this.load(topicId);
    const stages = Array.isArray(pkg.stages) ? pkg.stages : [];
    const totalStagesCount = stages.length || 8;
    const estimatedMinutes = (pkg.metadata && typeof pkg.metadata.estimatedMinutes === 'number')
      ? pkg.metadata.estimatedMinutes
      : 35;
    const coreTermCount = (pkg.metadata && typeof pkg.metadata.coreTermCount === 'number')
      ? pkg.metadata.coreTermCount
      : ((pkg.biolexicon && Array.isArray(pkg.biolexicon.terms)) ? pkg.biolexicon.terms.length : 12);

    const rawCompletedStages = (saved && Array.isArray(saved.completedStages)) ? saved.completedStages.slice() : [];

    // Canonical stage validation & deduplication (Step 27E55 §1, §6)
    const stageIdSet = (stages && stages.length > 0)
      ? stages.map(function(s) { return s.id; })
      : ['discover', 'biolexicon', 'unzipCopy', 'twoStrands', 'visualLab', 'practiceGames', 'explain', 'checkReflect'];

    const normalizedCompletedStages = [];
    rawCompletedStages.forEach(function(sid) {
      const canonicalId = (sid === 'practice') ? 'practiceGames' : sid;
      if (stageIdSet.indexOf(canonicalId) !== -1 && normalizedCompletedStages.indexOf(canonicalId) === -1) {
        normalizedCompletedStages.push(canonicalId);
      }
    });

    let rawProgress = (saved && typeof saved.progress === 'number')
      ? Math.max(0, Math.min(100, saved.progress))
      : 0;

    if (saved && rawProgress === 0 && normalizedCompletedStages.length > 0 && stages.length > 0) {
      stages.forEach(function(s) {
        if (normalizedCompletedStages.indexOf(s.id) !== -1 && typeof s.progressOnComplete === 'number') {
          if (s.progressOnComplete > rawProgress) {
            rawProgress = s.progressOnComplete;
          }
        }
      });
    }

    // If progress > 0 was stored without explicit completedStages array, infer completed stages from stage milestones
    let effectiveCompletedStages = normalizedCompletedStages;
    if (saved && effectiveCompletedStages.length === 0 && rawProgress > 0 && stages.length > 0) {
      effectiveCompletedStages = stages.filter(function(s) {
        return typeof s.progressOnComplete === 'number' && s.progressOnComplete <= rawProgress;
      }).map(function(s) { return s.id; });
    }

    const completedStagesCount = Math.max(0, Math.min(totalStagesCount, effectiveCompletedStages.length));

    const isCompleted = !!(saved && (
      saved.journeyCompleted === true ||
      rawProgress >= 100 ||
      (totalStagesCount > 0 && completedStagesCount >= totalStagesCount)
    ));

    if (isCompleted && stages.length > 0 && effectiveCompletedStages.length < stages.length) {
      effectiveCompletedStages = stages.map(function(s) { return s.id; });
    }

    const progress = isCompleted ? 100 : rawProgress;
    const isStarted = !!(saved && (
      isCompleted ||
      progress > 0 ||
      completedStagesCount > 0 ||
      (saved.discoverAnswers && typeof saved.discoverAnswers === 'object' && Object.keys(saved.discoverAnswers).length > 0) ||
      (Array.isArray(saved.exploredTerms) && saved.exploredTerms.length > 0)
    ));

    // Derive timeCompleted from saved state or highest completed stage cumulativeTime
    let derivedTimeCompleted = 0;
    if (saved && typeof saved.timeCompleted === 'number') {
      derivedTimeCompleted = Math.max(0, saved.timeCompleted);
    } else if (effectiveCompletedStages.length > 0 && stages.length > 0) {
      stages.forEach(function(s) {
        if (effectiveCompletedStages.indexOf(s.id) !== -1) {
          const cum = typeof s.cumulativeTime === 'number' ? s.cumulativeTime : (typeof s.cumulativeMinutes === 'number' ? s.cumulativeMinutes : 0);
          if (cum > derivedTimeCompleted) {
            derivedTimeCompleted = cum;
          }
        }
      });
    }

    const timeCompleted = isCompleted
      ? estimatedMinutes
      : derivedTimeCompleted;

    const timeRemaining = isCompleted
      ? 0
      : ((saved && typeof saved.timeRemaining === 'number' && typeof saved.timeCompleted === 'number')
          ? Math.max(0, saved.timeRemaining)
          : Math.max(0, estimatedMinutes - timeCompleted));

    let exploredTermsCount = 0;
    if (saved && typeof saved.exploredTermsCount === 'number') {
      exploredTermsCount = Math.max(0, Math.min(coreTermCount, saved.exploredTermsCount));
    } else if (saved && Array.isArray(saved.exploredTerms)) {
      exploredTermsCount = Math.min(coreTermCount, saved.exploredTerms.length);
    }

    const pState = (typeof window !== 'undefined' && window.PlatformStateStore && typeof window.PlatformStateStore.load === 'function')
      ? window.PlatformStateStore.load()
      : null;
    const activityEntry = (pState && pState.topicActivity && pState.topicActivity[topicId])
      ? pState.topicActivity[topicId]
      : null;

    let resumeStage = null;
    if (!isCompleted) {
      const validStageIds = stages.map(function(s) { return s.id; });
      if (saved && typeof saved.resumeStage === 'string' && saved.resumeStage && (validStageIds.length === 0 || validStageIds.indexOf(saved.resumeStage) !== -1)) {
        resumeStage = saved.resumeStage;
      } else if (saved && typeof saved.currentStage === 'string' && saved.currentStage && (validStageIds.length === 0 || validStageIds.indexOf(saved.currentStage) !== -1) && effectiveCompletedStages.indexOf(saved.currentStage) === -1) {
        resumeStage = saved.currentStage;
      } else if (activityEntry && typeof activityEntry.lastRoute === 'string' && stages.length > 0) {
        const cleanActRoute = activityEntry.lastRoute.split('?')[0];
        if (cleanActRoute.indexOf('practice-result') === -1 && cleanActRoute.indexOf('my-progress') === -1) {
          const matchedFromAct = stages.find(function(s) { return s.route === cleanActRoute; });
          if (matchedFromAct && effectiveCompletedStages.indexOf(matchedFromAct.id) === -1) {
            resumeStage = matchedFromAct.id;
          }
        }
      }
      if (!resumeStage) {
        if (stages.length > 0) {
          const nextStageObj = stages.find(function(s) {
            return effectiveCompletedStages.indexOf(s.id) === -1;
          });
          resumeStage = nextStageObj ? nextStageObj.id : stages[0].id;
        } else {
          resumeStage = 'discover';
        }
      }
    }

    const activeStageObj = (!isCompleted && stages.length > 0)
      ? (stages.find(function(s) { return s.id === resumeStage; }) || stages[0])
      : (stages.length > 0 ? stages[stages.length - 1] : null);

    const currentStageTitle = isCompleted
      ? 'Completed ✓'
      : ((activeStageObj && (activeStageObj.title || activeStageObj.shortTitle || activeStageObj.name)) || resumeStage || 'Discover');
    const currentStageTitleVi = isCompleted
      ? 'Đã hoàn thành ✓'
      : ((activeStageObj && (activeStageObj.titleVi || activeStageObj.nameVi)) || '');
    const currentStageOrder = isCompleted
      ? totalStagesCount
      : ((activeStageObj && typeof activeStageObj.order === 'number') ? activeStageObj.order : 1);

    const routePrefix = (pkg.compatibility && (pkg.compatibility.routePrefix || pkg.compatibility.legacyRoutePrefix))
      || ('#/' + topicId);
    const progressRoute = (pkg.routes && pkg.routes.progress)
      || ('#/my-progress/' + topicId);

    let resumeRoute = routePrefix;
    if (isCompleted) {
      resumeRoute = progressRoute;
    } else if (isStarted) {
      const stageConfig = stages.find(function(s) { return s.id === resumeStage; });
      if (stageConfig && stageConfig.route) {
        resumeRoute = stageConfig.route;
      } else if (pkg.routes && resumeStage && pkg.routes[resumeStage]) {
        resumeRoute = pkg.routes[resumeStage];
      } else {
        resumeRoute = routePrefix + '/dashboard';
      }
    }

    // Resolve most recent lastActiveAt across PlatformStateStore.topicActivity and saved state
    const savedActiveAt = (saved && typeof saved.lastActiveAt === 'string' && saved.lastActiveAt) ? saved.lastActiveAt : null;
    const platActiveAt = (activityEntry && typeof activityEntry.lastActiveAt === 'string' && activityEntry.lastActiveAt) ? activityEntry.lastActiveAt : null;
    let lastActiveAt = null;
    if (savedActiveAt && platActiveAt) {
      const tSaved = Date.parse(savedActiveAt);
      const tPlat = Date.parse(platActiveAt);
      lastActiveAt = (!isNaN(tPlat) && (isNaN(tSaved) || tPlat >= tSaved)) ? platActiveAt : savedActiveAt;
    } else {
      lastActiveAt = platActiveAt || savedActiveAt || null;
    }

    // Final Check score derivation (docs/27E §14: real score from Topic state, never default 5/5)
    const questions = (pkg.finalCheck && Array.isArray(pkg.finalCheck.questions)) ? pkg.finalCheck.questions : [];
    const finalCheckTotal = questions.length || 5;
    let finalCheckScore = null;
    let finalCheckSubmitted = false;

    const fcObj = (saved && saved.checkReflect && saved.checkReflect.finalCheck)
      ? saved.checkReflect.finalCheck
      : (saved && saved.finalCheck && typeof saved.finalCheck === 'object' ? saved.finalCheck : null);

    if (fcObj && (fcObj.submitted === true || (fcObj.submitted === undefined && typeof fcObj.score === 'number')) && typeof fcObj.score === 'number') {
      finalCheckScore = fcObj.score;
      finalCheckSubmitted = true;
    } else if (saved && typeof saved.finalCheckScore === 'number') {
      finalCheckScore = saved.finalCheckScore;
      finalCheckSubmitted = true;
    } else if (saved && typeof saved.finalCheckCorrect === 'number') {
      finalCheckScore = saved.finalCheckCorrect;
      finalCheckSubmitted = true;
    }

    const finalCheckDisplay = finalCheckScore !== null
      ? (finalCheckScore + ' / ' + finalCheckTotal)
      : 'Not completed';

    const topicTitle = (pkg.metadata && pkg.metadata.title) || topicId;
    const topicTitleVi = (pkg.metadata && pkg.metadata.titleVi) || '';
    const journeyReviewRoute = (pkg.routes && pkg.routes.journey)
      ? (pkg.routes.journey + '?review=1')
      : (routePrefix + '/journey?review=1');

    // Review Targets derivation (docs/27E §18–§20, §25: strictly isolated per topicId)
    const supportMap = (pkg.reviewTargetsSupport && typeof pkg.reviewTargetsSupport === 'object')
      ? pkg.reviewTargetsSupport
      : {};

    function ensureReviewParam(r) {
      if (!r || typeof r !== 'string') return journeyReviewRoute;
      if (r.indexOf('review=1') !== -1) return r;
      return r.indexOf('?') !== -1 ? (r + '&review=1') : (r + '?review=1');
    }

    function resolveTargetForTopic(rawItem, sourceType, defaultPriority) {
      if (!rawItem) return null;
      let rawKey = '';
      let rawTitle = '';
      let rawRoute = null;
      let rawDesc = '';
      let rawTitleVi = '';

      if (typeof rawItem === 'string') {
        rawKey = rawItem.trim();
        rawTitle = rawItem.trim();
      } else if (typeof rawItem === 'object') {
        rawKey = String(rawItem.conceptKey || rawItem.conceptId || rawItem.id || rawItem.title || rawItem.name || '').trim();
        rawTitle = String(rawItem.title || rawItem.conceptTitle || rawItem.name || rawKey || '').trim();
        rawTitleVi = String(rawItem.titleVi || rawItem.conceptTitleVi || '').trim();
        rawDesc = String(rawItem.description || '').trim();
        if (typeof rawItem.route === 'string' && rawItem.route.trim()) {
          rawRoute = rawItem.route.trim();
        }
      }

      if (!rawKey && !rawTitle) return null;
      const lowerTitle = rawTitle.toLowerCase();
      if (lowerTitle === 'nothing right now' || lowerTitle === 'không cần thêm lúc này' || lowerTitle === 'none') {
        return null;
      }

      // Match against package Final Check questions or reviewTargetsSupport
      let matchedQ = questions.find(function(q) {
        return q.id === rawKey || q.legacyId === rawKey || q.conceptId === rawKey ||
          (q.concept && q.concept.toLowerCase() === lowerTitle);
      }) || null;

      const lookupKey = (matchedQ && matchedQ.conceptId) ? matchedQ.conceptId : rawKey;
      let sup = supportMap[lookupKey] || supportMap[rawKey] || null;
      let resolvedConceptKey = lookupKey || rawKey;

      if (!sup) {
        const normSearch = lowerTitle.replace(/[&–—-]/g, ' ').replace(/\s+/g, ' ').trim();
        const supKeys = Object.keys(supportMap);
        for (let i = 0; i < supKeys.length; i++) {
          const k = supKeys[i];
          const entry = supportMap[k];
          if (!entry) continue;
          const entryTitle = (entry.title || '').toLowerCase();
          const entryTitleNorm = entryTitle.replace(/[&–—-]/g, ' ').replace(/\s+/g, ' ').trim();
          const entryVi = (entry.titleVi || '').toLowerCase();
          if (
            k.toLowerCase() === rawKey.toLowerCase() ||
            entryTitle === lowerTitle ||
            entryTitleNorm === normSearch ||
            (entryVi && entryVi === lowerTitle) ||
            (normSearch.length >= 5 && (entryTitleNorm.indexOf(normSearch) !== -1 || normSearch.indexOf(entryTitleNorm) !== -1))
          ) {
            sup = entry;
            resolvedConceptKey = k;
            break;
          }
        }
      }

      // Keyword-based concept match within this topic's supportMap
      if (!sup) {
        if ((lowerTitle.indexOf('leading') !== -1 || lowerTitle.indexOf('lagging') !== -1 || lowerTitle.indexOf('okazaki') !== -1) && supportMap.leadingLagging) {
          sup = supportMap.leadingLagging;
          resolvedConceptKey = 'leadingLagging';
        } else if ((lowerTitle.indexOf('primer') !== -1 || lowerTitle.indexOf('ligase') !== -1) && supportMap.primerLigase) {
          sup = supportMap.primerLigase;
          resolvedConceptKey = 'primerLigase';
        } else if ((lowerTitle.indexOf('5') !== -1 || lowerTitle.indexOf('direction') !== -1) && supportMap.direction5to3) {
          sup = supportMap.direction5to3;
          resolvedConceptKey = 'direction5to3';
        } else if ((lowerTitle.indexOf('helicase') !== -1 || lowerTitle.indexOf('enzyme') !== -1) && supportMap.enzymeRoles) {
          sup = supportMap.enzymeRoles;
          resolvedConceptKey = 'enzymeRoles';
        } else if ((lowerTitle.indexOf('purpose') !== -1) && supportMap.purposeOfReplication) {
          sup = supportMap.purposeOfReplication;
          resolvedConceptKey = 'purposeOfReplication';
        } else if ((lowerTitle.indexOf('anticodon') !== -1 || lowerTitle.indexOf('trna') !== -1) && supportMap.trnaAnticodon) {
          sup = supportMap.trnaAnticodon;
          resolvedConceptKey = 'trnaAnticodon';
        } else if ((lowerTitle.indexOf('codon') !== -1 || lowerTitle.indexOf('mrna') !== -1) && supportMap.mrnaCodon) {
          sup = supportMap.mrnaCodon;
          resolvedConceptKey = 'mrnaCodon';
        } else if ((lowerTitle.indexOf('template') !== -1 || lowerTitle.indexOf('transcription') !== -1 || lowerTitle.indexOf('coding strand') !== -1) && supportMap.transcriptionTemplate) {
          sup = supportMap.transcriptionTemplate;
          resolvedConceptKey = 'transcriptionTemplate';
        } else if ((lowerTitle.indexOf('base pairing') !== -1 || lowerTitle.indexOf('uracil') !== -1 || lowerTitle.indexOf('a pairs with u') !== -1) && supportMap.basePairingRna) {
          sup = supportMap.basePairingRna;
          resolvedConceptKey = 'basePairingRna';
        } else if ((lowerTitle.indexOf('peptide') !== -1 || lowerTitle.indexOf('polypeptide') !== -1) && supportMap.polypeptideFormation) {
          sup = supportMap.polypeptideFormation;
          resolvedConceptKey = 'polypeptideFormation';
        }
      }

      const isHumanPhrase = rawTitle.indexOf(' ') !== -1 || rawTitle.indexOf('–') !== -1 || rawTitle.indexOf('&') !== -1;
      const resolvedTitle = (typeof rawItem === 'object' && rawItem.title)
        ? rawItem.title
        : (isHumanPhrase ? rawTitle : ((sup && sup.title) || (matchedQ && matchedQ.concept) || rawTitle));

      const resolvedTitleVi = rawTitleVi || (sup && sup.titleVi) || (matchedQ && matchedQ.conceptVi) || '';
      const resolvedDesc = rawDesc || (sup && Array.isArray(sup.tips) ? sup.tips.join('. ') : '') || ('Review ' + resolvedTitle + ' in ' + topicTitle + '.');

      // Strictly enforce topic-isolated route (never route Gene target to DNA or vice versa)
      let targetRoute = null;
      if (rawRoute && (rawRoute.indexOf(routePrefix + '/') === 0 || rawRoute === routePrefix)) {
        targetRoute = ensureReviewParam(rawRoute);
      } else if (sup && sup.route && (sup.route.indexOf(routePrefix + '/') === 0 || sup.route === routePrefix)) {
        targetRoute = ensureReviewParam(sup.route);
      } else {
        targetRoute = journeyReviewRoute;
      }

      return {
        topicId: topicId,
        topicTitle: topicTitle,
        topicTitleVi: topicTitleVi,
        conceptKey: resolvedConceptKey || resolvedTitle,
        title: resolvedTitle,
        titleVi: resolvedTitleVi,
        description: resolvedDesc,
        source: sourceType || 'system',
        priority: (rawItem && rawItem.priority) || defaultPriority || 'Recommended',
        route: targetRoute,
        lastActiveAt: lastActiveAt
      };
    }

    const systemReviewTargets = [];
    const allReviewTargets = [];
    const seenTargetKeys = {};

    function addTargetItem(targetObj) {
      if (!targetObj) return;
      const dedupeKey = (targetObj.topicId + '::' + (targetObj.conceptKey || '').toLowerCase() + '::' + (targetObj.title || '').toLowerCase());
      if (seenTargetKeys[dedupeKey]) return;
      seenTargetKeys[dedupeKey] = true;
      if (targetObj.source === 'system') {
        systemReviewTargets.push(targetObj);
      }
      allReviewTargets.push(targetObj);
    }

    if (saved) {
      // 1. Explicit systemReviewTargets array in state
      if (Array.isArray(saved.systemReviewTargets)) {
        saved.systemReviewTargets.forEach(function(item) {
          addTargetItem(resolveTargetForTopic(item, 'system', 'Recommended'));
        });
      }
      // 2. Explicit reviewTargets array in state
      if (Array.isArray(saved.reviewTargets)) {
        saved.reviewTargets.forEach(function(item) {
          const src = (item && item.source) ? item.source : 'system';
          addTargetItem(resolveTargetForTopic(item, src, src === 'reflection' ? 'Optional review' : 'Recommended'));
        });
      }
      // 3. Final Check incorrectConcepts / results
      const incList = (fcObj && Array.isArray(fcObj.incorrectConcepts))
        ? fcObj.incorrectConcepts
        : (Array.isArray(saved.incorrectConcepts) ? saved.incorrectConcepts : []);
      if (incList.length > 0 && (finalCheckScore === null || finalCheckScore < finalCheckTotal)) {
        incList.forEach(function(cId) {
          addTargetItem(resolveTargetForTopic(cId, 'system', 'Recommended'));
        });
      } else if (fcObj && Array.isArray(fcObj.results) && (finalCheckScore === null || finalCheckScore < finalCheckTotal)) {
        fcObj.results.forEach(function(res) {
          if (res && res.isCorrect === false) {
            addTargetItem(resolveTargetForTopic(res.conceptId || res.conceptTitle || res.id, 'system', 'Recommended'));
          }
        });
      }
      // 4. Unresolved practice mistakes
      if (saved.practice && Array.isArray(saved.practice.mistakes)) {
        saved.practice.mistakes.forEach(function(m) {
          const isUnresolved = (typeof m === 'object' && m !== null) ? !m.resolved : true;
          if (isUnresolved) {
            addTargetItem(resolveTargetForTopic(m, 'system', 'Practice review'));
          }
        });
      }
      // 5. Reflection reviewTarget (docs/27E §25)
      const refObj = (saved.checkReflect && saved.checkReflect.reflection)
        ? saved.checkReflect.reflection
        : (saved.reflection && typeof saved.reflection === 'object' ? saved.reflection : null);
      const rawRefTarget = (refObj && typeof refObj.reviewTarget === 'string' && refObj.reviewTarget.trim())
        ? refObj.reviewTarget.trim()
        : (typeof saved.reviewTarget === 'string' ? saved.reviewTarget.trim() : '');
      if (rawRefTarget) {
        addTargetItem(resolveTargetForTopic(rawRefTarget, 'reflection', 'Reflection review'));
      }
    }

    // Readiness & Completion state (docs/27E §15)
    const completionState = isCompleted
      ? 'Completed'
      : (isStarted ? 'In Progress' : 'Not Started');

    let readinessState = completionState;
    if (systemReviewTargets.length > 0) {
      readinessState = 'Needs Review';
    }

    // Learning Evidence items for this Topic (docs/27E §16, §17, §20)
    const evidenceItems = [];
    if (saved && (isStarted || isCompleted || finalCheckSubmitted || effectiveCompletedStages.length > 0)) {
      if (effectiveCompletedStages.length > 0) {
        const completedTitles = stages.filter(function(s) {
          return effectiveCompletedStages.indexOf(s.id) !== -1;
        }).map(function(s) {
          return s.shortTitle || s.title || s.name || s.id;
        });
        const stgCount = isCompleted ? totalStagesCount : completedStagesCount;
        evidenceItems.push({
          id: topicId + '-stages',
          topicId: topicId,
          topicTitle: topicTitle,
          topicTitleVi: topicTitleVi,
          type: 'stages',
          title: 'Completed Stages (' + stgCount + ' / ' + totalStagesCount + ')',
          titleVi: 'Các chặng đã hoàn thành (' + stgCount + ' / ' + totalStagesCount + ')',
          detail: completedTitles.length > 0 ? completedTitles.join(' • ') : (stgCount + ' stages completed'),
          statusText: stgCount + ' / ' + totalStagesCount + ' stages',
          route: isCompleted ? progressRoute : resumeRoute,
          lastActiveAt: lastActiveAt
        });
      }

      const isPracticeDone = effectiveCompletedStages.indexOf('practiceGames') !== -1 || saved.practiceCompleted === true;
      if (isPracticeDone) {
        evidenceItems.push({
          id: topicId + '-practice',
          topicId: topicId,
          topicTitle: topicTitle,
          topicTitleVi: topicTitleVi,
          type: 'practice',
          title: 'Practice & Games',
          titleVi: 'Luyện tập & Trò chơi',
          detail: topicTitle + ' core practice completed',
          statusText: 'Completed ✓',
          route: (pkg.routes && pkg.routes.practiceGames ? pkg.routes.practiceGames + '?review=1' : routePrefix + '/practice?review=1'),
          lastActiveAt: lastActiveAt
        });
      }

      const isExplainDone = effectiveCompletedStages.indexOf('explain') !== -1 ||
        !!(saved.explain && (saved.explain.completed || saved.explain.submitted));
      if (isExplainDone) {
        evidenceItems.push({
          id: topicId + '-explain',
          topicId: topicId,
          topicTitle: topicTitle,
          topicTitleVi: topicTitleVi,
          type: 'explain',
          title: 'Scientific Explanation',
          titleVi: 'Giải thích khoa học',
          detail: topicTitle + ' explanation completed',
          statusText: 'Completed ✓',
          route: (pkg.routes && pkg.routes.explain ? pkg.routes.explain + '?review=1' : routePrefix + '/explain?review=1'),
          lastActiveAt: lastActiveAt
        });
      }

      if (finalCheckSubmitted && finalCheckScore !== null) {
        evidenceItems.push({
          id: topicId + '-final-check',
          topicId: topicId,
          topicTitle: topicTitle,
          topicTitleVi: topicTitleVi,
          type: 'final-check',
          title: 'Final Check',
          titleVi: 'Kiểm tra cuối',
          detail: topicTitle + ' Final Check: ' + finalCheckScore + ' / ' + finalCheckTotal,
          statusText: finalCheckScore + ' / ' + finalCheckTotal,
          route: (pkg.routes && pkg.routes.checkReflect ? pkg.routes.checkReflect + '?review=1' : routePrefix + '/check-reflect?review=1'),
          lastActiveAt: lastActiveAt
        });
      }

      const refData = (saved.checkReflect && saved.checkReflect.reflection)
        ? saved.checkReflect.reflection
        : (saved.reflection && typeof saved.reflection === 'object' ? saved.reflection : null);
      const hasReflection = !!(refData && (refData.submitted || refData.clearestIdea || refData.reviewTarget || refData.confidence));
      if (hasReflection) {
        const refParts = [];
        if (refData.clearestIdea) refParts.push('Clearest: ' + refData.clearestIdea);
        if (refData.reviewTarget) refParts.push('Review: ' + refData.reviewTarget);
        evidenceItems.push({
          id: topicId + '-reflection',
          topicId: topicId,
          topicTitle: topicTitle,
          topicTitleVi: topicTitleVi,
          type: 'reflection',
          title: 'Reflection',
          titleVi: 'Tự đánh giá',
          detail: refParts.length > 0 ? refParts.join(' · ') : (topicTitle + ' reflection submitted'),
          statusText: refData.confidence || 'Submitted ✓',
          route: (pkg.routes && pkg.routes.checkReflect ? pkg.routes.checkReflect + '?review=1' : routePrefix + '/check-reflect?review=1'),
          lastActiveAt: lastActiveAt
        });
      }
    }

    return {
      topicId: topicId,
      title: topicTitle,
      titleVi: topicTitleVi,
      isStarted: isStarted,
      isCompleted: isCompleted,
      completionState: completionState,
      readinessState: readinessState,
      progress: progress,
      completedStages: effectiveCompletedStages.slice(),
      completedStagesCount: isCompleted ? totalStagesCount : completedStagesCount,
      totalStagesCount: totalStagesCount,
      timeCompleted: timeCompleted,
      timeRemaining: timeRemaining,
      estimatedMinutes: estimatedMinutes,
      exploredTermsCount: exploredTermsCount,
      coreTermCount: coreTermCount,
      resumeStage: resumeStage,
      currentStage: isCompleted ? null : resumeStage,
      currentStageTitle: currentStageTitle,
      currentStageTitleVi: currentStageTitleVi,
      currentStageOrder: currentStageOrder,
      resumeRoute: resumeRoute,
      progressRoute: progressRoute,
      journeyReviewRoute: journeyReviewRoute,
      lastActiveAt: lastActiveAt,
      lastRoute: (activityEntry && activityEntry.lastRoute) || null,
      learningMode: (saved && saved.learningMode) || null,
      finalCheckSubmitted: finalCheckSubmitted,
      finalCheckScore: finalCheckScore,
      finalCheckTotal: finalCheckTotal,
      finalCheckDisplay: finalCheckDisplay,
      systemReviewTargets: systemReviewTargets,
      reviewTargets: allReviewTargets,
      evidenceItems: evidenceItems
    };
  }
};
