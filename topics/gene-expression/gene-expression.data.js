// ==========================================================================
// BIOBRIDGE – GENE EXPRESSION DATA PACKAGE
// Step 26B – Minimal Topic Data Package
// Source of truth: docs/26B_MINIMAL_GENE_EXPRESSION_DATA_PACKAGE.md
// Pure data & declarative configuration only – Zero DOM, zero mutations
// ==========================================================================

(function() {
  const geneExpressionTopicPackage = {
    // ------------------------------------------------------------------------
    // 1. TOPIC METADATA
    // ------------------------------------------------------------------------
    status: "validation",
    metadata: {
      id: "gene-expression",
      grade: 12,
      subject: "biology",
      domain: "Molecular Genetics",
      title: "Gene Expression",
      titleVi: "Biểu hiện gene",
      estimatedMinutes: 36,
      coreTermCount: 12,
      status: "legacy",
      catalogStatus: "legacy",
      hidden: true,
      supersededBy: [
        "genetic-information-flow",
        "transcription",
        "translation",
        "gene-to-trait"
      ],
      version: 0.1
    },

    // ------------------------------------------------------------------------
    // 2. LEARNING GOALS
    // ------------------------------------------------------------------------
    goals: {
      biologyGoalEn: "Learner explains how genetic information in DNA is expressed through transcription and translation to produce a polypeptide.",
      biologyGoalVi: "Học sinh giải thích được quá trình biểu hiện thông tin di truyền từ DNA qua phiên mã và dịch mã để tạo chuỗi polypeptide.",
      languageGoalEn: "Learner uses core scientific English vocabulary to describe transcription and translation.",
      languageGoalVi: "Học sinh sử dụng thuật ngữ Sinh học bằng tiếng Anh để mô tả phiên mã và dịch mã."
    },

    // ------------------------------------------------------------------------
    // 3. 8-STAGE JOURNEY CONFIGURATION (36 min total)
    // ------------------------------------------------------------------------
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
        route: "#/gene-expression/discover",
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
        route: "#/gene-expression/biolexicon",
        required: true,
        reviewable: true,
        startLabel: "EXPLORE BIOLEXICON",
        resumeLabel: "CONTINUE VOCABULARY",
        ctaLabel: "EXPLORE BIOLEXICON",
        completionType: "all-terms-explored"
      },
      {
        id: "dnaToRna",
        legacyStateKey: "dnaToRna",
        type: "concept",
        order: 3,
        title: "From DNA to RNA",
        shortTitle: "From DNA to RNA",
        name: "From DNA to RNA",
        titleVi: "Từ DNA đến RNA",
        nameVi: "Từ DNA đến RNA",
        minutes: 5,
        duration: 5,
        cumulativeMinutes: 13,
        cumulativeTime: 13,
        progressOnComplete: 37,
        route: "#/gene-expression/from-dna-to-rna",
        required: true,
        reviewable: true,
        startLabel: "START FROM DNA TO RNA",
        resumeLabel: "CONTINUE TRANSCRIPTION",
        ctaLabel: "START FROM DNA TO RNA",
        completionType: "interactive-concept"
      },
      {
        id: "mrnaToProtein",
        legacyStateKey: "mrnaToProtein",
        type: "mechanism",
        order: 4,
        title: "From mRNA to Protein",
        shortTitle: "From mRNA to Protein",
        name: "From mRNA to Protein",
        titleVi: "Từ mRNA đến Protein",
        nameVi: "Từ mRNA đến Protein",
        minutes: 6,
        duration: 6,
        cumulativeMinutes: 19,
        cumulativeTime: 19,
        progressOnComplete: 54,
        route: "#/gene-expression/from-mrna-to-protein",
        required: true,
        reviewable: true,
        startLabel: "START FROM mRNA TO PROTEIN",
        resumeLabel: "CONTINUE TRANSLATION",
        ctaLabel: "START FROM mRNA TO PROTEIN",
        completionType: "interactive-mechanism"
      },
      {
        id: "visualLab",
        legacyStateKey: "visualLab",
        type: "visual-lab",
        order: 5,
        title: "Visual Lab",
        shortTitle: "Visual Lab",
        name: "Visual Lab",
        titleVi: "Phòng thí nghiệm trực quan",
        nameVi: "Phòng thí nghiệm trực quan",
        minutes: 6,
        duration: 6,
        cumulativeMinutes: 25,
        cumulativeTime: 25,
        progressOnComplete: 71,
        route: "#/gene-expression/visual-lab",
        required: true,
        reviewable: true,
        startLabel: "ENTER VISUAL LAB",
        resumeLabel: "CONTINUE VISUAL LAB",
        ctaLabel: "ENTER VISUAL LAB",
        completionType: "lab-checklist-complete"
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
        cumulativeMinutes: 30,
        cumulativeTime: 30,
        progressOnComplete: 86,
        route: "#/gene-expression/practice",
        required: true,
        reviewable: true,
        startLabel: "START PRACTICE & GAMES",
        resumeLabel: "CONTINUE PRACTICE",
        ctaLabel: "START PRACTICE & GAMES",
        completionType: "core-activities-complete"
      },
      {
        id: "explain",
        legacyStateKey: "explain",
        type: "explanation",
        order: 7,
        title: "Explain",
        shortTitle: "Explain",
        name: "Explain",
        titleVi: "Giải thích khoa học",
        nameVi: "Giải thích khoa học",
        minutes: 4,
        duration: 4,
        cumulativeMinutes: 34,
        cumulativeTime: 34,
        progressOnComplete: 95,
        route: "#/gene-expression/explain",
        required: true,
        reviewable: true,
        startLabel: "EXPLAIN YOUR UNDERSTANDING",
        resumeLabel: "CONTINUE EXPLANATION",
        ctaLabel: "EXPLAIN YOUR UNDERSTANDING",
        completionType: "explanation-submitted"
      },
      {
        id: "checkReflect",
        legacyStateKey: "checkReflect",
        type: "reflection",
        order: 8,
        title: "Check & Reflect",
        shortTitle: "Check & Reflect",
        name: "Check & Reflect",
        titleVi: "Kiểm tra & Tự đánh giá",
        nameVi: "Kiểm tra & Tự đánh giá",
        minutes: 2,
        duration: 2,
        cumulativeMinutes: 36,
        cumulativeTime: 36,
        progressOnComplete: 100,
        route: "#/gene-expression/check-reflect",
        required: true,
        reviewable: true,
        startLabel: "CHECK & REFLECT",
        resumeLabel: "CONTINUE CHECK & REFLECT",
        ctaLabel: "CHECK & REFLECT",
        completionType: "check-and-reflection-complete"
      }
    ],

    // ------------------------------------------------------------------------
    // 4. DISCOVER DATA
    // ------------------------------------------------------------------------
    discover: {
      title: "How Does Genetic Information Become a Polypeptide?",
      titleVi: "Thông tin di truyền được biểu hiện thành chuỗi polypeptide như thế nào?",
      intro: "Genes contained within DNA carry the instructions for building proteins, which perform essential cellular functions.",
      introVi: "Các gene trong phân tử DNA mang thông tin hướng dẫn để tổng hợp protein, thực hiện các chức năng thiết yếu của tế bào.",
      keyIdea: "Genetic information flows from DNA to RNA to functional polypeptides.",
      keyIdeaVi: "Thông tin di truyền được truyền từ DNA qua RNA đến chuỗi polypeptide hoàn chỉnh.",
      questions: [
        {
          id: "d1",
          question: "How does information in DNA become a polypeptide?",
          questionVi: "Làm thế nào thông tin trong DNA trở thành chuỗi polypeptide?",
          options: [
            "DNA is transcribed into mRNA, which is translated into a polypeptide at the ribosome",
            "DNA directly forms peptide bonds without RNA intermediates",
            "Ribosomes read the DNA double helix directly in the nucleus",
            "DNA is broken down directly into amino acids"
          ],
          optionsVi: [
            "DNA được phiên mã thành mRNA, sau đó dịch mã thành chuỗi polypeptide tại ribosome",
            "DNA trực tiếp tạo liên kết peptide mà không cần RNA trung gian",
            "Ribosome đọc trực tiếp chuỗi xoắn kép DNA trong nhân tế bào",
            "DNA được phân giải trực tiếp thành các amino acid"
          ],
          correctIndex: 0,
          feedbackCorrect: "Correct. RNA polymerase transcribes information from a DNA template strand into mRNA. The ribosome then translates the mRNA sequence to build a polypeptide.",
          feedbackCorrectVi: "Chính xác. RNA polymerase phiên mã thông tin từ mạch khuôn DNA thành mRNA. Sau đó, ribosome dịch mã trình tự mRNA để tạo chuỗi polypeptide.",
          feedbackIncorrect: "Not quite. Genetic information requires an RNA intermediate: DNA is transcribed into mRNA, then translated into a polypeptide.",
          feedbackIncorrectVi: "Chưa chính xác. Thông tin di truyền cần trung gian RNA: DNA được phiên mã thành mRNA, sau đó mới dịch mã thành chuỗi polypeptide."
        },
        {
          id: "d2",
          question: "Which process produces RNA from a DNA template?",
          questionVi: "Quá trình nào tạo ra RNA từ mạch khuôn DNA?",
          options: [
            "Transcription",
            "Translation",
            "Replication",
            "Cellular respiration"
          ],
          optionsVi: [
            "Phiên mã",
            "Dịch mã",
            "Tái bản DNA",
            "Hô hấp tế bào"
          ],
          correctIndex: 0,
          feedbackCorrect: "Correct. RNA polymerase transcribes information from a DNA template strand into mRNA. The ribosome then translates the mRNA sequence to build a polypeptide.",
          feedbackCorrectVi: "Chính xác. RNA polymerase phiên mã thông tin từ mạch khuôn DNA thành mRNA. Sau đó, ribosome dịch mã trình tự mRNA để tạo chuỗi polypeptide.",
          feedbackIncorrect: "Remember: Transcription creates RNA from DNA; Translation builds polypeptide from mRNA.",
          feedbackIncorrectVi: "Ghi nhớ: Phiên mã tạo ra RNA từ DNA; Dịch mã tổng hợp chuỗi polypeptide từ mRNA."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // 5. BIOLEXICON (12 Core Terms)
    // ------------------------------------------------------------------------
    biolexicon: {
      title: "Build Your Gene Expression Vocabulary",
      titleVi: "Xây dựng vốn từ về biểu hiện gene",
      instruction: "Explore all 12 core terms before continuing.",
      terms: [
        {
          id: "geneExpression",
          term: "gene expression",
          vi: "biểu hiện gene",
          ipa: "/ˈdʒiːn ɪkˈspreʃ.ən/",
          slowParts: ["gene", "ex", "pres", "sion"],
          definition: "The process by which information encoded in a gene is used to synthesize a functional gene product, typically a protein.",
          definitionVi: "Quá trình thông tin mã hóa trong gene được sử dụng để tổng hợp sản phẩm có chức năng, thường là protein.",
          simpleExplanation: "Using genetic information to make functional proteins."
        },
        {
          id: "transcription",
          term: "transcription",
          vi: "phiên mã",
          ipa: "/trænˈskrɪp.ʃən/",
          slowParts: ["tran", "scrip", "tion"],
          definition: "The synthesis of an RNA molecule from a complementary DNA template strand catalyzed by RNA polymerase.",
          definitionVi: "Quá trình tổng hợp phân tử RNA từ mạch khuôn DNA bổ sung do enzyme RNA polymerase xúc tác.",
          simpleExplanation: "Copying a gene's DNA sequence into an RNA molecule."
        },
        {
          id: "rnaPolymerase",
          term: "RNA polymerase",
          vi: "RNA polymerase",
          ipa: "/ˌɑːr.enˈeɪ pəˈlɪm.ə.reɪs/",
          slowParts: ["R N A", "po", "lym", "er", "ase"],
          definition: "An enzyme that synthesizes RNA using a DNA strand as template in the 5′ → 3′ direction.",
          definitionVi: "Enzyme tổng hợp RNA từ mạch khuôn DNA theo chiều 5′ → 3′.",
          simpleExplanation: "The enzyme that reads the DNA template and builds RNA."
        },
        {
          id: "templateStrand",
          term: "template strand",
          vi: "mạch khuôn",
          ipa: "/ˈtem.plət strænd/",
          slowParts: ["tem", "plate", "strand"],
          definition: "The 3′ → 5′ DNA strand read by RNA polymerase to synthesize a complementary RNA molecule.",
          definitionVi: "Mạch DNA có chiều 3′ → 5′ được RNA polymerase đọc để tổng hợp phân tử RNA bổ sung.",
          simpleExplanation: "The DNA strand read by RNA polymerase to make RNA."
        },
        {
          id: "codingStrand",
          term: "coding strand",
          vi: "mạch mã hóa",
          ipa: "/ˈkoʊ.dɪŋ strænd/",
          slowParts: ["cod", "ing", "strand"],
          definition: "The 5′ → 3′ DNA strand whose sequence corresponds directly to the mRNA sequence, with thymine instead of uracil.",
          definitionVi: "Mạch DNA có chiều 5′ → 3′ có trình tự tương ứng với mRNA, ngoại trừ thymine thay vì uracil.",
          simpleExplanation: "The non-template DNA strand with the same sequence as mRNA (except T instead of U)."
        },
        {
          id: "messengerRna",
          term: "messenger RNA",
          vi: "RNA thông tin (mRNA)",
          ipa: "/ˈmes.ɪn.dʒər ˌɑːr.enˈeɪ/",
          slowParts: ["mes", "sen", "ger", "R N A"],
          definition: "A single-stranded RNA molecule that carries genetic coding information from DNA to the ribosome.",
          definitionVi: "Phân tử RNA mạch đơn mang thông tin di truyền từ DNA đến ribosome.",
          simpleExplanation: "RNA carrying genetic instructions to the ribosome for translation."
        },
        {
          id: "codon",
          term: "codon",
          vi: "bộ ba mã sao",
          ipa: "/ˈkoʊ.dɑːn/",
          slowParts: ["co", "don"],
          definition: "A three-nucleotide sequence in mRNA that specifies a particular amino acid or stop signal.",
          definitionVi: "Trình tự gồm ba nucleotide liên tiếp trên mRNA mã hóa cho một amino acid hoặc tín hiệu kết thúc.",
          simpleExplanation: "A three-letter nucleotide code word in mRNA specifying an amino acid."
        },
        {
          id: "translation",
          term: "translation",
          vi: "dịch mã",
          ipa: "/trænzˈleɪ.ʃən/",
          slowParts: ["trans", "la", "tion"],
          definition: "The process in which the genetic code in mRNA is translated into an amino acid sequence to build a polypeptide.",
          definitionVi: "Quá trình mã di truyền trong mRNA được dịch thành trình tự amino acid để tổng hợp chuỗi polypeptide.",
          simpleExplanation: "Synthesizing a polypeptide according to the codons of mRNA."
        },
        {
          id: "ribosome",
          term: "ribosome",
          vi: "ribosome",
          ipa: "/ˈraɪ.bə.soʊm/",
          slowParts: ["ri", "bo", "some"],
          definition: "A cellular ribonucleoprotein complex where translation occurs, coordinating mRNA and tRNAs.",
          definitionVi: "Phức hợp ribonucleoprotein tế bào nơi diễn ra dịch mã, điều phối tương tác mRNA và tRNA.",
          simpleExplanation: "The molecular complex where translation occurs."
        },
        {
          id: "transferRna",
          term: "transfer RNA",
          vi: "RNA vận chuyển (tRNA)",
          ipa: "/ˈtræns.fɜːr ˌɑːr.enˈeɪ/",
          slowParts: ["trans", "fer", "R N A"],
          definition: "An adaptor RNA molecule carrying a specific amino acid and an anticodon complementary to an mRNA codon.",
          definitionVi: "Phân tử RNA thích ứng mang một amino acid đặc hiệu và bộ ba đối mã bổ sung với bộ ba mã sao trên mRNA.",
          simpleExplanation: "RNA that delivers the correct amino acid corresponding to each codon."
        },
        {
          id: "anticodon",
          term: "anticodon",
          vi: "bộ ba đối mã",
          ipa: "/ˌæn.tiˈkoʊ.dɑːn/",
          slowParts: ["an", "ti", "co", "don"],
          definition: "A three-nucleotide sequence on a tRNA molecule complementary to a specific codon on an mRNA molecule.",
          definitionVi: "Bộ ba nucleotide trên phân tử tRNA bổ sung với một bộ ba mã sao đặc hiệu trên phân tử mRNA.",
          simpleExplanation: "Three nucleotides on tRNA that base-pair complementarily with an mRNA codon."
        },
        {
          id: "polypeptide",
          term: "polypeptide",
          vi: "chuỗi polypeptide",
          ipa: "/ˌpɑː.liˈpep.taɪd/",
          slowParts: ["pol", "y", "pep", "tide"],
          definition: "A polymer of amino acids joined by peptide bonds that folds into a functional protein.",
          definitionVi: "Chuỗi đại phân tử gồm các amino acid liên kết bằng liên kết peptide, cuộn gập thành protein chức năng.",
          simpleExplanation: "A chain of amino acids linked together to form a protein."
        }
      ],
      aliases: {
        "gene expression": "geneExpression",
        "expression": "geneExpression",
        "transcription": "transcription",
        "transcribing": "transcription",
        "rna polymerase": "rnaPolymerase",
        "rnap": "rnaPolymerase",
        "polymerase": "rnaPolymerase",
        "template strand": "templateStrand",
        "template": "templateStrand",
        "non-coding strand": "templateStrand",
        "coding strand": "codingStrand",
        "non-template strand": "codingStrand",
        "sense strand": "codingStrand",
        "messenger rna": "messengerRna",
        "mrna": "messengerRna",
        "codon": "codon",
        "codons": "codon",
        "triplet code": "codon",
        "translation": "translation",
        "translating": "translation",
        "ribosome": "ribosome",
        "ribosomes": "ribosome",
        "transfer rna": "transferRna",
        "trna": "transferRna",
        "anticodon": "anticodon",
        "anticodons": "anticodon",
        "polypeptide": "polypeptide",
        "polypeptides": "polypeptide",
        "protein": "polypeptide"
      },
      viSupport: {
        geneExpression: "Biểu hiện gene là quá trình thông tin di truyền từ gene được chuyển hóa thành sản phẩm hoạt động trong tế bào.",
        transcription: "Phiên mã là quá trình tổng hợp RNA từ mạch khuôn DNA dưới sự xúc tác của RNA polymerase.",
        rnaPolymerase: "RNA polymerase là enzyme xúc tác mở xoắn DNA và kéo dài mạch RNA theo chiều 5′ → 3′.",
        templateStrand: "Mạch khuôn có chiều 3′ → 5′ được dùng làm khuôn mẫu để tổng hợp phân tử RNA.",
        codingStrand: "Mạch mã hóa có chiều 5′ → 3′ có trình tự giống hệt mRNA ngoại trừ việc mang T thay vì U.",
        messengerRna: "mRNA là phân tử mang thông tin trực tiếp từ gene tới ribosome để tiến hành dịch mã.",
        codon: "Codon là bộ ba nucleotide trên mRNA mã hóa cho một amino acid xác định hoặc tín hiệu kết thúc.",
        translation: "Dịch mã là quá trình ribosome đọc các codon trên mRNA để tổng hợp chuỗi polypeptide.",
        ribosome: "Ribosome là phức hệ gồm rRNA và protein, đóng vai trò là nhà máy tổng hợp protein của tế bào.",
        transferRna: "tRNA vận chuyển các amino acid tương ứng đến ribosome dựa trên sự bắt cặp codon - anticodon.",
        anticodon: "Anticodon là bộ ba đối mã trên tRNA khớp bổ sung chính xác với codon trên mRNA.",
        polypeptide: "Polypeptide là chuỗi gồm nhiều amino acid nối với nhau bằng các liên kết peptide."
      },
      languageFrames: {
        geneExpression: {
          frame: "The process of ______ expresses information stored in ______ to produce ______.",
          example: "The process of gene expression expresses information stored in DNA to produce functional polypeptides.",
          morphology: "gene + expression (ex- [out] + premere [press] → making manifest)",
          related: ["transcription", "translation", "polypeptide"]
        },
        transcription: {
          frame: "During ______ , the enzyme ______ synthesizes RNA from a ______ .",
          example: "During transcription, the enzyme RNA polymerase synthesizes RNA from a DNA template strand.",
          morphology: "transcription (trans- [across] + scribere [write] → rewriting information)",
          related: ["rnaPolymerase", "templateStrand", "messengerRna"]
        },
        rnaPolymerase: {
          frame: "The role of ______ is to synthesize RNA in the ______ direction.",
          example: "The role of RNA polymerase is to synthesize RNA in the 5′ → 3′ direction.",
          morphology: "RNA + polymerase (poly- [many] + -mer [part] + -ase [enzyme])",
          related: ["transcription", "templateStrand", "messengerRna"]
        },
        templateStrand: {
          frame: "The ______ is read in the ______ direction by RNA polymerase.",
          example: "The template strand is read in the 3′ → 5′ direction by RNA polymerase.",
          morphology: "template (master pattern or guide)",
          related: ["codingStrand", "rnaPolymerase", "transcription"]
        },
        codingStrand: {
          frame: "The ______ has the same sequence as mRNA except it contains ______ instead of ______.",
          example: "The coding strand has the same sequence as mRNA except it contains thymine instead of uracil.",
          morphology: "coding (strand that specifies the genetic message)",
          related: ["templateStrand", "messengerRna", "codon"]
        },
        messengerRna: {
          frame: "______ carries the genetic message from the ______ to the ______ .",
          example: "Messenger RNA carries the genetic message from the DNA to the ribosome.",
          morphology: "messenger (carrier of instructions) + RNA",
          related: ["codon", "translation", "ribosome"]
        },
        codon: {
          frame: "A ______ consists of ______ consecutive nucleotides on mRNA that code for one ______.",
          example: "A codon consists of three consecutive nucleotides on mRNA that code for one amino acid.",
          morphology: "codon (code + -on [unit of genetic code])",
          related: ["anticodon", "messengerRna", "translation"]
        },
        translation: {
          frame: "During ______ , codons on mRNA are translated into an amino acid sequence at the ______.",
          example: "During translation, codons on mRNA are translated into an amino acid sequence at the ribosome.",
          morphology: "translation (trans- [across] + latio [carrying] → converting code)",
          related: ["ribosome", "transferRna", "polypeptide"]
        },
        ribosome: {
          frame: "The ______ coordinates the binding of ______ to mRNA codons.",
          example: "The ribosome coordinates the binding of tRNAs to mRNA codons.",
          morphology: "ribosome (ribonucleic acid + soma [body])",
          related: ["translation", "messengerRna", "transferRna"]
        },
        transferRna: {
          frame: "Each ______ carries a specific ______ and recognizes a complementary ______.",
          example: "Each transfer RNA carries a specific amino acid and recognizes a complementary mRNA codon.",
          morphology: "transfer (delivers building blocks) + RNA",
          related: ["anticodon", "ribosome", "polypeptide"]
        },
        anticodon: {
          frame: "The ______ on tRNA binds complementarily with the ______ on mRNA.",
          example: "The anticodon on tRNA binds complementarily with the codon on mRNA.",
          morphology: "anti- [opposite/complementary] + codon",
          related: ["codon", "transferRna", "messengerRna"]
        },
        polypeptide: {
          frame: "Amino acids are joined by ______ bonds to form a ______.",
          example: "Amino acids are joined by peptide bonds to form a polypeptide.",
          morphology: "poly- [many] + peptide (peptos [digested/protein chain])",
          related: ["translation", "geneExpression", "ribosome"]
        }
      }
    },

    // ------------------------------------------------------------------------
    // 6. CONCEPT STAGES
    // ------------------------------------------------------------------------
    conceptStages: {
      transcription: {
        id: "transcription",
        title: "From DNA to RNA",
        titleVi: "Từ DNA đến RNA",
        subtitle: "Transcription: Synthesizing mRNA from a DNA Template",
        subtitleVi: "Phiên mã: Tổng hợp mRNA từ mạch khuôn DNA",
        steps: [
          {
            num: 1,
            title: "Initiation: Binding to Transcription Region",
            titleVi: "Khởi đầu: Liên kết vào vùng phiên mã",
            desc: "The transcription machinery assembles at the promoter, and the DNA is locally unwound so that the template strand can be read.",
            descVi: "RNA polymerase liên kết với vùng khởi động trên chuỗi xoắn kép DNA và mở xoắn một đoạn nhỏ phân tử DNA.",
            keyTerm: "rnaPolymerase"
          },
          {
            num: 2,
            title: "Template Recognition: Reading 3′ → 5′",
            titleVi: "Nhận biết mạch khuôn: Đọc theo chiều 3′ → 5′",
            desc: "RNA polymerase specifically recognizes and reads the 3′ → 5′ DNA template strand, while the coding strand remains unread.",
            descVi: "RNA polymerase nhận biết và đọc đặc hiệu mạch khuôn DNA theo chiều 3′ → 5′, trong khi mạch mã hóa không được đọc.",
            keyTerm: "templateStrand"
          },
          {
            num: 3,
            title: "Elongation: Complementary RNA Base Pairing",
            titleVi: "Kéo dài: Khớp nucleotide bổ sung",
            desc: "RNA polymerase adds complementary ribonucleotides: DNA Adenine pairs with Uracil (A → U), Thymine with Adenine (T → A), Guanine with Cytosine (G → C), and Cytosine with Guanine (C → G).",
            descVi: "RNA polymerase thêm các ribonucleotide tự do theo nguyên tắc bổ sung: A liên kết với U, T với A, G với C, và C với G.",
            keyTerm: "transcription"
          },
          {
            num: 4,
            title: "Directionality: RNA Synthesized 5′ → 3′",
            titleVi: "Định hướng: RNA được tổng hợp theo chiều 5′ → 3′",
            desc: "The nascent RNA transcript is elongated exclusively in the 5′ → 3′ direction by forming phosphodiester bonds between incoming ribonucleotides.",
            descVi: "Phân tử RNA mới sinh được kéo dài duy nhất theo chiều 5′ → 3′ bằng cách hình thành các liên kết phosphodiester giữa các ribonucleotide.",
            keyTerm: "messengerRna"
          },
          {
            num: 5,
            title: "Termination & Product Release",
            titleVi: "Kết thúc & Giải phóng sản phẩm",
            desc: "RNA polymerase reaches a termination sequence, disengages from the DNA, and releases the single-stranded messenger RNA (mRNA) transcript.",
            descVi: "RNA polymerase tới tín hiệu kết thúc, rời khỏi DNA và giải phóng phân tử mRNA mạch đơn hoàn chỉnh.",
            keyTerm: "messengerRna"
          }
        ],
        basePairing: {
          "DNA A": "RNA U",
          "DNA T": "RNA A",
          "DNA G": "RNA C",
          "DNA C": "RNA G"
        }
      },

      translation: {
        id: "translation",
        title: "From mRNA to Protein",
        titleVi: "Từ mRNA đến Protein",
        subtitle: "Translation: Decoding mRNA Codons into a Polypeptide",
        subtitleVi: "Dịch mã: Giải mã các codon trên mRNA thành chuỗi polypeptide",
        steps: [
          {
            num: 1,
            title: "Initiation: Ribosome Assembly",
            titleVi: "Khởi đầu: Lắp ráp phức hợp ribosome",
            desc: "The ribosome assembles on the mRNA and initiates translation at a start codon, typically AUG.",
            descVi: "Tiểu phần nhỏ của ribosome liên kết với đầu 5′ của mRNA, định vị codon mở đầu (AUG), và tRNA mở đầu mang methionine tiến vào gắn kết.",
            keyTerm: "ribosome"
          },
          {
            num: 2,
            title: "Codon Reading in 5′ → 3′ Direction",
            titleVi: "Đọc codon theo chiều 5′ → 3′",
            desc: "The complete ribosome moves along the mRNA molecule reading nucleotide triplets (codons) sequentially in the 5′ → 3′ direction.",
            descVi: "Ribosome hoàn chỉnh di chuyển dọc theo phân tử mRNA đọc tuần tự từng bộ ba nucleotide (codon) theo chiều 5′ → 3′.",
            keyTerm: "codon"
          },
          {
            num: 3,
            title: "tRNA Anticodon Recognition",
            titleVi: "Khớp bộ ba đối mã (anticodon) trên tRNA",
            desc: "Each incoming tRNA possesses an anticodon that pairs complementarily with the exposed mRNA codon at the ribosomal A site.",
            descVi: "Mỗi tRNA tiến vào mang một bộ ba đối mã (anticodon) bắt cặp bổ sung chính xác với codon tương ứng trên mRNA tại vị trí A của ribosome.",
            keyTerm: "anticodon"
          },
          {
            num: 4,
            title: "Amino Acid Delivery",
            titleVi: "Vận chuyển amino acid",
            desc: "Each specific tRNA carries the exact amino acid specified by the mRNA codon according to the universal genetic code.",
            descVi: "Mỗi phân tử tRNA vận chuyển một amino acid xác định được quy định bởi codon trên mRNA theo bảng mã di truyền.",
            keyTerm: "transferRna"
          },
          {
            num: 5,
            title: "Peptide Bond Formation",
            titleVi: "Hình thành liên kết peptide",
            desc: "The ribosome catalyzes a peptide bond between the growing amino acid chain and the newly delivered amino acid.",
            descVi: "Ribosome xúc tác hình thành liên kết peptide giữa chuỗi amino acid đang kéo dài và amino acid mới được mang tới.",
            keyTerm: "polypeptide"
          },
          {
            num: 6,
            title: "Termination & Polypeptide Release",
            titleVi: "Kết thúc & Giải phóng chuỗi polypeptide",
            desc: "Upon encountering a stop codon, release factors bind, the ribosomal complex dissociates, and the completed polypeptide is released to fold into a protein.",
            descVi: "Khi gặp codon kết thúc, yếu tố giải phóng liên kết, phức hợp ribosome phân rã và chuỗi polypeptide hoàn chỉnh được giải phóng để cuộn gập thành protein.",
            keyTerm: "polypeptide"
          }
        ]
      }
    },

    // ------------------------------------------------------------------------
    // 7. VISUAL LAB CONFIGURATION (Pure Data Skeleton)
    // ------------------------------------------------------------------------
    visualLab: {
      title: "Interactive Gene Expression Flow Lab",
      titleVi: "Phòng thí nghiệm tương tác dòng chảy biểu hiện gene",
      components: [
        { id: "dnaTemplate", name: "DNA Template Strand", nameVi: "Mạch khuôn DNA (3′ → 5′)", role: "template" },
        { id: "rnaPolymerase", name: "RNA Polymerase", nameVi: "Enzyme RNA Polymerase", role: "enzyme" },
        { id: "mrna", name: "Messenger RNA (mRNA)", nameVi: "RNA thông tin (mRNA)", role: "transcript" },
        { id: "ribosome", name: "Ribosome", nameVi: "Ribosome", role: "translation-complex" },
        { id: "trna", name: "Transfer RNA (tRNA)", nameVi: "RNA vận chuyển (tRNA)", role: "adaptor" },
        { id: "codon", name: "mRNA Codon", nameVi: "Bộ ba mã sao (Codon)", role: "signal" },
        { id: "anticodon", name: "tRNA Anticodon", nameVi: "Bộ ba đối mã (Anticodon)", role: "recognition" },
        { id: "aminoAcid", name: "Amino Acid", nameVi: "Amino acid", role: "monomer" },
        { id: "polypeptide", name: "Polypeptide Chain", nameVi: "Chuỗi polypeptide", role: "product" }
      ],
      missions: [
        { id: 1, title: "Initiate transcription", titleVi: "Khởi đầu phiên mã", desc: "Position RNA polymerase at the DNA promoter on the template strand.", condition: "rnaPolymeraseBound" },
        { id: 2, title: "Synthesize mRNA", titleVi: "Tổng hợp phân tử mRNA", desc: "Elongate mRNA transcript 5′ → 3′ using complementary RNA base pairing.", condition: "mrnaSynthesized" },
        { id: 3, title: "Form ribosome complex", titleVi: "Tạo phức hợp ribosome", desc: "Associate messenger RNA with the ribosomal translation machinery.", condition: "ribosomeAssembled" },
        { id: 4, title: "Deliver tRNAs with amino acids", titleVi: "Khớp tRNA mang amino acid", desc: "Match complementary tRNA anticodons to mRNA codons.", condition: "trnasMatched" },
        { id: 5, title: "Elongate polypeptide", titleVi: "Kéo dài chuỗi polypeptide", desc: "Catalyze peptide bonds to produce the completed polypeptide.", condition: "polypeptideFormed" }
      ],
      scienceChecklist: [
        { id: 1, text: "RNA polymerase reads DNA template 3′ → 5′.", textVi: "RNA polymerase đọc mạch khuôn DNA theo chiều 3′ → 5′.", condition: "templateRead3to5" },
        { id: 2, text: "RNA is synthesized 5′ → 3′.", textVi: "RNA được tổng hợp theo chiều 5′ → 3′.", condition: "rnaSynthesized5to3" },
        { id: 3, text: "RNA uses U instead of T.", textVi: "RNA sử dụng Uracil (U) thay cho Thymine (T).", condition: "uracilUsed" },
        { id: 4, text: "mRNA carries codons.", textVi: "mRNA mang các bộ ba mã sao (codons).", condition: "mrnaCodonsPresent" },
        { id: 5, text: "tRNA anticodons pair with mRNA codons.", textVi: "Bộ ba đối mã trên tRNA bắt cặp bổ sung với codon trên mRNA.", condition: "anticodonCodonPaired" },
        { id: 6, text: "Peptide bonds form a polypeptide.", textVi: "Các liên kết peptide hình thành tạo nên chuỗi polypeptide.", condition: "peptideBondsFormed" }
      ]
    },

    // ------------------------------------------------------------------------
    // 8. PRACTICE & GAMES CONFIGURATION (6 Activities)
    // ------------------------------------------------------------------------
    practice: {
      title: "Gene Expression Practice & Games Hub",
      titleVi: "Trung tâm Luyện tập & Trò chơi Biểu hiện Gene",
      requiredActivityIds: ["moleculeMatch", "transcriptionOrTranslation", "sequenceBuilder"],
      activities: [
        {
          id: "moleculeMatch",
          title: "Molecule Match",
          titleVi: "Ghép phân tử & Chức năng",
          type: "matching",
          category: "core",
          pairs: [
            { term: "RNA polymerase", definition: "Synthesizes mRNA using the DNA template strand" },
            { term: "Messenger RNA (mRNA)", definition: "Carries genetic code from nucleus to ribosome" },
            { term: "Ribosome", definition: "Coordinates translation and links amino acids" },
            { term: "Transfer RNA (tRNA)", definition: "Delivers specific amino acids by matching codons" },
            { term: "Codon", definition: "Three-nucleotide sequence on mRNA specifying an amino acid" },
            { term: "Anticodon", definition: "Triplet on tRNA complementary to an mRNA codon" }
          ]
        },
        {
          id: "transcriptionOrTranslation",
          title: "Transcription or Translation?",
          titleVi: "Phiên mã hay Dịch mã?",
          type: "classification",
          category: "core",
          categories: ["TRANSCRIPTION", "TRANSLATION", "BOTH"],
          statements: [
            { text: "Uses RNA polymerase to synthesize RNA", category: "TRANSCRIPTION" },
            { text: "Occurs at ribosomes in the cytoplasm", category: "TRANSLATION" },
            { text: "Involves complementary base pairing between nucleotides", category: "BOTH" },
            { text: "Produces a single-stranded messenger RNA transcript", category: "TRANSCRIPTION" },
            { text: "Involves tRNA delivering amino acids", category: "TRANSLATION" },
            { text: "Forms covalent peptide bonds between amino acids", category: "TRANSLATION" },
            { text: "Reads the DNA template strand in the 3′ → 5′ direction", category: "TRANSCRIPTION" },
            { text: "Required for expressing genetic information into functional cellular products", category: "BOTH" }
          ]
        },
        {
          id: "sequenceBuilder",
          title: "Sequence Builder",
          titleVi: "Xây dựng Trình tự Sự kiện",
          type: "sequence",
          category: "core",
          steps: [
            { id: "step1", order: 1, text: "RNA polymerase binds DNA promoter and reads template 3′ → 5′" },
            { id: "step2", order: 2, text: "mRNA transcript is synthesized 5′ → 3′ and released" },
            { id: "step3", order: 3, text: "mRNA binds to the ribosome and start codon is recognized" },
            { id: "step4", order: 4, text: "tRNAs match anticodons to codons and deliver amino acids" },
            { id: "step5", order: 5, text: "Peptide bonds link amino acids to form the completed polypeptide" }
          ]
        },
        {
          id: "spotTheError",
          title: "Spot the Error",
          titleVi: "Phát hiện Lỗi sai Khoa học",
          type: "error-detection",
          category: "challenge",
          challenges: [
            {
              id: "err1",
              statement: "RNA polymerase reads the template strand 5′ → 3′ and synthesizes RNA 3′ → 5′.",
              errorPart: "synthesizes RNA 3′ → 5′",
              correction: "RNA polymerase always synthesizes RNA in the 5′ → 3′ direction while reading the template 3′ → 5′."
            },
            {
              id: "err2",
              statement: "During translation, tRNAs carry codons that bind to anticodons located on the mRNA.",
              errorPart: "tRNAs carry codons",
              correction: "tRNAs carry anticodons; codons are located on the messenger RNA (mRNA)."
            },
            {
              id: "err3",
              statement: "In mRNA synthesis, Adenine on the DNA template strand pairs with Thymine.",
              errorPart: "pairs with Thymine",
              correction: "In RNA, Adenine pairs with Uracil (U); Thymine is absent from RNA molecules."
            }
          ]
        },
        {
          id: "expressionChallenge",
          title: "Gene Expression Challenge",
          titleVi: "Thử thách Tình huống Biểu hiện Gene",
          type: "scenario",
          category: "challenge",
          scenarios: [
            {
              id: "scen1",
              title: "Premature Stop Codon Mutation",
              prompt: "A point mutation alters an mRNA codon from UGG (Trp) to UGA (Stop). What will be the direct consequence during translation?",
              options: [
                "Translation terminates prematurely, yielding a truncated, nonfunctional polypeptide",
                "RNA polymerase halts transcription and degrades the DNA template",
                "The ribosome skips the codon and continues normal translation",
                "tRNA inserts two amino acids at the mutation site"
              ],
              correctIndex: 0,
              explanation: "UGA is a stop codon; encountering it causes release factor binding and premature release of a truncated polypeptide."
            }
          ]
        },
        {
          id: "mistakeReview",
          title: "Mistake Review",
          titleVi: "Ôn tập Lỗi sai Thích ứng",
          type: "adaptive-review",
          category: "adaptive"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // 9. EXPLAIN CONFIGURATION (7 Criteria, Declarative Evaluator Compatible)
    // ------------------------------------------------------------------------
    explain: {
      title: "Explain Your Understanding of Gene Expression",
      titleVi: "Giải thích hiểu biết của bạn về Biểu hiện gene",
      prompt: "Explain how genetic information in DNA is expressed to produce a polypeptide.",
      promptVi: "Hãy giải thích cách thông tin di truyền trong DNA được biểu hiện để tạo ra chuỗi polypeptide.",
      wordBank: [
        "gene expression", "transcription", "RNA polymerase", "template strand",
        "mRNA", "5′ → 3′", "codon", "translation", "ribosome", "tRNA",
        "anticodon", "amino acid", "peptide bond", "polypeptide"
      ],
      criteria: [
        {
          id: "informationFlow",
          label: "Flow of Genetic Information",
          labelVi: "Dòng thông tin di truyền",
          description: "DNA → RNA → polypeptide / protein",
          requiredPatterns: [
            /(dna|gene)[^.!?\n]*(rna|mrna)[^.!?\n]*(protein|polypeptide|peptide)/i
          ],
          anyPatternGroups: [
            [/(dna|gene)/i, /(rna|mrna|transcript)/i, /(polypeptide|protein)/i]
          ]
        },
        {
          id: "templateStrand",
          label: "DNA Template Strand Usage",
          labelVi: "Sử dụng mạch khuôn DNA",
          description: "RNA polymerase reads the 3′ → 5′ DNA template strand",
          requiredPatterns: [
            /(template|3'?\s*(to|->|→)\s*5'?|3to5)/i
          ],
          anyPatternGroups: [
            [/(template|non-coding|pattern)\s+strand/i],
            [/template/i, /(strand|dna)/i]
          ]
        },
        {
          id: "transcription",
          label: "Transcription Mechanism",
          labelVi: "Cơ chế phiên mã",
          description: "RNA polymerase synthesizes RNA 5′ → 3′ using complementary base pairing (A-U, G-C)",
          requiredPatterns: [
            /(transcription|transcrib|rna\s+polymerase)/i
          ],
          anyPatternGroups: [
            [/rna\s+polymerase/i],
            [/(synthesiz|build|form|make)[^.!?\n]*(rna|mrna)/i],
            [/5'?\s*(to|->|→)\s*3'?/i]
          ],
          forbiddenPatterns: [
            /rna\s+polymerase[^.!?\n]*(builds|synthesizes|makes)\s+(dna|protein)/i
          ]
        },
        {
          id: "mrnaRole",
          label: "Role of Messenger RNA (mRNA)",
          labelVi: "Vai trò của mRNA",
          description: "mRNA carries genetic codons from DNA to the ribosome",
          requiredPatterns: [
            /(mrna|messenger\s+rna)/i
          ],
          anyPatternGroups: [
            [/(mrna|messenger\s+rna)/i, /(carries|codons?|ribosome|instructions?|code)/i]
          ]
        },
        {
          id: "ribosome",
          label: "Ribosome Translation Site",
          labelVi: "Vị trí dịch mã tại ribosome",
          description: "Translation takes place at the ribosome",
          requiredPatterns: [
            /ribosome/i
          ],
          anyPatternGroups: [
            [/ribosome/i, /(translation|translate|synthesiz|site)/i]
          ]
        },
        {
          id: "codonAnticodon",
          label: "Codon–Anticodon Complementarity",
          labelVi: "Bổ sung giữa Codon và Anticodon",
          description: "tRNA anticodon pairs complementarily with mRNA codon to deliver amino acids",
          requiredPatterns: [
            /(codon|anticodon|trna)/i
          ],
          anyPatternGroups: [
            [/codon/i, /anticodon/i],
            [/trna/i, /(codon|anticodon|amino\s+acid)/i]
          ],
          forbiddenPatterns: [
            /trna[^.!?\n]*(carries|has)\s+(a\s+)?codon\b/i
          ]
        },
        {
          id: "polypeptideFormation",
          label: "Polypeptide Synthesis",
          labelVi: "Tổng hợp chuỗi Polypeptide",
          description: "Amino acids are sequentially joined by peptide bonds into a polypeptide chain",
          requiredPatterns: [
            /(polypeptide|amino\s+acid|peptide\s+bond)/i
          ],
          anyPatternGroups: [
            [/(amino\s+acid|aminoacids)/i, /(peptide\s+bond|link|join|chain|polypeptide)/i],
            [/peptide\s+bond/i],
            [/polypeptide/i]
          ]
        }
      ],
      misconceptions: [
        {
          id: "transcriptionProducesDna",
          pattern: /transcription[^.!?\n]*(produce|make|synthesiz|yield)[^.!?\n]*dna\b/i,
          negativePattern: /(not|never|neither|no\s+dna)/i,
          feedback: "Transcription synthesizes RNA (specifically mRNA), not DNA. DNA replication produces DNA."
        },
        {
          id: "translationFromDna",
          pattern: /(translation|ribosome)[^.!?\n]*(reads|binds\s+directly\s+to)[^.!?\n]*dna\b/i,
          negativePattern: /(not|never|neither|instead\s+of)/i,
          feedback: "Translation occurs on messenger RNA (mRNA), not directly on the DNA molecule."
        },
        {
          id: "thymineInRna",
          pattern: /(rna|mrna)[^.!?\n]*(contain|use|has|pair)[^.!?\n]*thymine/i,
          negativePattern: /(not|no\s+thymine|instead\s+of\s+thymine|uracil\s+replaces)/i,
          feedback: "RNA uses Uracil (U) instead of Thymine (T) to complement Adenine."
        },
        {
          id: "trnaHasCodons",
          pattern: /trna[^.!?\n]*(has|carries|contains)[^.!?\n]*codons?\b/i,
          negativePattern: /(anticodon|not\s+codon)/i,
          feedback: "tRNA molecules carry anticodons; codons are located along the mRNA molecule."
        },
        {
          id: "rnaPolymeraseBuildsProtein",
          pattern: /rna\s+polymerase[^.!?\n]*(synthesiz|build|make)[^.!?\n]*(protein|polypeptide|peptide\s+bond)/i,
          negativePattern: /(not|never|ribosome)/i,
          feedback: "RNA polymerase synthesizes RNA; the ribosome synthesizes polypeptides."
        },
        {
          id: "transcription3to5Synthesis",
          pattern: /(rna|mrna)[^.!?\n]*(synthesiz|made|built|elongat)[^.!?\n]*3\s*['′]?\s*(to|->|→)\s*5\s*['′]?/i,
          negativePattern: /(not|never|read.*3.*5)/i,
          feedback: "RNA is synthesized exclusively in the 5′ → 3′ direction while the DNA template is read 3′ → 5′."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // 10. FINAL CHECK QUESTIONS (5 Diagnostic Questions)
    // ------------------------------------------------------------------------
    finalCheck: {
      title: "Gene Expression Final Mastery Check",
      titleVi: "Kiểm tra Đánh giá Năng lực Biểu hiện Gene",
      questions: [
        {
          id: "q1",
          conceptId: "transcriptionTemplate",
          concept: "Transcription Template & Direction",
          conceptVi: "Mạch khuôn & Chiều phiên mã",
          prompt: "During transcription, which DNA strand does RNA polymerase read, and in what direction is the new RNA synthesized?",
          options: [
            "Reads template strand 3′ → 5′; synthesizes RNA 5′ → 3′",
            "Reads template strand 5′ → 3′; synthesizes RNA 3′ → 5′",
            "Reads coding strand 3′ → 5′; synthesizes RNA 3′ → 5′",
            "Reads coding strand 5′ → 3′; synthesizes RNA 5′ → 3′"
          ],
          correctIndex: 0,
          correctAnswer: "Reads template strand 3′ → 5′; synthesizes RNA 5′ → 3′",
          explanation: "RNA polymerase reads the 3′ → 5′ DNA template strand and elongates the RNA transcript in the 5′ → 3′ direction.",
          explanationVi: "RNA polymerase đọc mạch khuôn DNA theo chiều 3′ → 5′ và tổng hợp chuỗi RNA theo chiều 5′ → 3′."
        },
        {
          id: "q2",
          conceptId: "basePairingRna",
          concept: "RNA Complementary Base Pairing",
          conceptVi: "Nguyên tắc bổ sung trong RNA",
          prompt: "If a segment of the DNA template strand has the sequence 3′–TAC GGC–5′, what is the corresponding mRNA sequence?",
          options: [
            "5′–ATG CCG–3′",
            "5′–UTC CCG–3'",
            "5′–AUG CCG–3′",
            "3′–AUG CCG–5′"
          ],
          correctIndex: 2,
          correctAnswer: "5′–AUG CCG–3′",
          explanation: "Complementary RNA pairing rules: T→A, A→U, C→G, G→C. Thus, 3′–TAC GGC–5′ transcribes to antiparallel 5′–AUG CCG–3′.",
          explanationVi: "Nguyên tắc bổ sung: T liên kết với A, A với U, C với G, G với C. Đoạn 3′–TAC GGC–5′ phiên mã thành 5′–AUG CCG–3′ đối song song."
        },
        {
          id: "q3",
          conceptId: "mrnaCodon",
          concept: "mRNA Codons & Reading Direction",
          conceptVi: "Bộ ba mã sao (Codon) trên mRNA",
          prompt: "What is an mRNA codon, and in which direction does the ribosome read codons during translation?",
          options: [
            "A triplet of nucleotides read 3′ → 5′ along the mRNA",
            "A triplet of nucleotides read 5′ → 3′ along the mRNA",
            "An enzyme reading DNA directly in the nucleus",
            "A single nucleotide read at each ribosomal site"
          ],
          correctIndex: 1,
          correctAnswer: "A triplet of nucleotides read 5′ → 3′ along the mRNA",
          explanation: "A codon is a three-nucleotide sequence on mRNA that specifies an amino acid, read by the ribosome in the 5′ → 3′ direction.",
          explanationVi: "Codon là bộ ba nucleotide trên mRNA mã hóa cho amino acid, được ribosome đọc tuần tự theo chiều 5′ → 3′."
        },
        {
          id: "q4",
          conceptId: "trnaAnticodon",
          concept: "tRNA Anticodon Recognition",
          conceptVi: "Khớp đối mã tRNA và vận chuyển amino acid",
          prompt: "What is the function of transfer RNA (tRNA) during translation?",
          options: [
            "Transcribes DNA sequences into complementary RNA in the nucleus",
            "Seals breaks between adjacent peptide fragments in the ribosome",
            "Synthesizes ribonucleotides using ATP energy",
            "Binds specific amino acids and pairs its anticodon with the complementary mRNA codon"
          ],
          correctIndex: 3,
          correctAnswer: "Binds specific amino acids and pairs its anticodon with the complementary mRNA codon",
          explanation: "tRNA acts as a molecular adaptor: its anticodon base-pairs with the mRNA codon while delivering the specified amino acid.",
          explanationVi: "tRNA đóng vai trò là phân tử thích ứng: bộ ba đối mã của nó bắt cặp bổ sung với codon trên mRNA đồng thời vận chuyển đúng amino acid."
        },
        {
          id: "q5",
          conceptId: "polypeptideFormation",
          concept: "Peptide Bond & Polypeptide Formation",
          conceptVi: "Hình thành liên kết peptide & Chuỗi polypeptide",
          prompt: "How are amino acids assembled into a functional protein chain at the ribosome?",
          options: [
            "Hydrogen bonds connect deoxyribose sugars to amino acid side chains",
            "Peptide bonds link consecutive amino acids to form an elongating polypeptide chain",
            "Phosphodiester bonds link codons directly to amino acid backbones",
            "DNA ligase joins amino acid fragments together"
          ],
          correctIndex: 1,
          correctAnswer: "Peptide bonds link consecutive amino acids to form an elongating polypeptide chain",
          explanation: "The ribosome catalyzes peptide bond formation between adjacent amino acids, creating a growing polypeptide chain that folds into a protein.",
          explanationVi: "Ribosome xúc tác hình thành liên kết peptide giữa các amino acid kế tiếp, tạo nên chuỗi polypeptide hoàn chỉnh cuộn gập thành protein."
        }
      ]
    },

    // ------------------------------------------------------------------------
    // 11. REFLECTION CONFIGURATION
    // ------------------------------------------------------------------------
    reflection: {
      title: "Reflection & Mastery Evaluation",
      titleVi: "Tự đánh giá & Đề xuất mục tiêu ôn tập",
      clearestIdeaOptions: [
        "Transcription: DNA template to complementary mRNA",
        "RNA polymerase synthesizes mRNA in 5′ → 3′ direction",
        "mRNA carrying codons to the ribosome",
        "Translation: mRNA codons translated into polypeptide",
        "Codon–anticodon pairing between mRNA and tRNA",
        "Polypeptide synthesis via peptide bonds"
      ],
      clearestIdeaOptionsVi: [
        "Phiên mã: Mạch khuôn DNA tạo ra phân tử mRNA bổ sung",
        "RNA polymerase tổng hợp mRNA theo chiều 5′ → 3′",
        "mRNA mang các bộ ba mã sao (codons) đến ribosome",
        "Dịch mã: Các codon trên mRNA được dịch thành chuỗi polypeptide",
        "Khớp bổ sung giữa codon trên mRNA và anticodon trên tRNA",
        "Tổng hợp chuỗi polypeptide qua liên kết peptide"
      ],
      reviewTargetOptions: [
        "Template strand vs Coding strand direction (3′ → 5′ vs 5′ → 3′)",
        "RNA base pairing rules (A pairs with U)",
        "mRNA codon reading by the ribosome",
        "Codon vs Anticodon recognition",
        "Peptide bond formation during translation"
      ],
      reviewTargetOptionsVi: [
        "Chiều mạch khuôn và mạch mã hóa (3′ → 5′ so với 5′ → 3′)",
        "Nguyên tắc bổ sung trong RNA (A liên kết với U)",
        "Chiều đọc codon của ribosome trên mRNA",
        "Phân biệt bộ ba mã sao (Codon) và đối mã (Anticodon)",
        "Hình thành liên kết peptide trong quá trình dịch mã"
      ],
      confidenceOptions: [
        "High confidence – I can clearly explain transcription and translation.",
        "Moderate confidence – I understand the main flow but need review on specific details.",
        "Need review – I need to revisit key steps and mechanisms."
      ]
    },

    // ------------------------------------------------------------------------
    // 12. REVIEW TARGETS SUPPORT MAPPING
    // ------------------------------------------------------------------------
    reviewTargetsSupport: {
      transcriptionTemplate: {
        title: "Template Strand & Transcription Direction",
        titleVi: "Mạch khuôn & Chiều phiên mã",
        tips: [
          "Remember that RNA polymerase always reads the DNA template 3′ → 5′.",
          "The synthesized RNA molecule grows in the 5′ → 3′ direction."
        ],
        tipsVi: [
          "Ghi nhớ: RNA polymerase luôn đọc mạch khuôn DNA theo chiều 3′ → 5′.",
          "Phân tử RNA được tổng hợp kéo dài theo chiều 5′ → 3′."
        ],
        route: "#/gene-expression/from-dna-to-rna?review=1"
      },
      basePairingRna: {
        title: "RNA Base Pairing Rules",
        titleVi: "Nguyên tắc bổ sung trong RNA",
        tips: [
          "In RNA synthesis, Adenine (A) pairs with Uracil (U), not Thymine.",
          "Guanine (G) pairs with Cytosine (C)."
        ],
        tipsVi: [
          "Trong tổng hợp RNA, Adenine (A) liên kết với Uracil (U), không có Thymine.",
          "Guanine (G) liên kết với Cytosine (C)."
        ],
        route: "#/gene-expression/from-dna-to-rna?review=1"
      },
      mrnaCodon: {
        title: "mRNA Codons & Translation Reading",
        titleVi: "Bộ ba mã sao (Codon) trên mRNA",
        tips: [
          "Each codon consists of three nucleotides on mRNA.",
          "Ribosomes translate codons sequentially in the 5′ → 3′ direction."
        ],
        tipsVi: [
          "Mỗi codon gồm 3 nucleotide liên tiếp trên mRNA.",
          "Ribosome dịch mã tuần tự các codon theo chiều 5′ → 3′."
        ],
        route: "#/gene-expression/from-mrna-to-protein?review=1"
      },
      trnaAnticodon: {
        title: "tRNA Anticodons & Amino Acid Delivery",
        titleVi: "Đối mã trên tRNA & Vận chuyển amino acid",
        tips: [
          "tRNAs carry anticodons, which pair complementarily with mRNA codons.",
          "Each tRNA brings the specific amino acid corresponding to the codon."
        ],
        tipsVi: [
          "tRNA mang bộ ba đối mã (anticodon) khớp bổ sung với codon trên mRNA.",
          "Mỗi tRNA mang đúng amino acid tương ứng với codon đó."
        ],
        route: "#/gene-expression/from-mrna-to-protein?review=1"
      },
      polypeptideFormation: {
        title: "Peptide Bond & Polypeptide Formation",
        titleVi: "Liên kết peptide & Chuỗi polypeptide",
        tips: [
          "Peptide bonds link consecutive amino acids together.",
          "A polypeptide chain folds into a functional protein."
        ],
        tipsVi: [
          "Liên kết peptide nối các amino acid kế tiếp nhau.",
          "Chuỗi polypeptide cuộn gập thành phân tử protein có hoạt tính."
        ],
        route: "#/gene-expression/from-mrna-to-protein?review=1"
      }
    },

    // ------------------------------------------------------------------------
    // 13. SCAFFOLD DICTIONARY (Topic-specific bilingual lookup)
    // ------------------------------------------------------------------------
    scaffoldDictionary: {
      "gene expression": {
        term: "gene expression",
        vi: "biểu hiện gene",
        definition: "The overall process of converting genetic information in DNA into functional proteins.",
        viSupport: "Quá trình biến đổi thông tin từ gene trong DNA thành các protein hoạt động."
      },
      "transcription": {
        term: "transcription",
        vi: "phiên mã",
        definition: "The enzymatic synthesis of an RNA molecule using a DNA template strand.",
        viSupport: "Quá trình tổng hợp phân tử RNA dựa trên mạch khuôn DNA."
      },
      "rna polymerase": {
        term: "RNA polymerase",
        vi: "RNA polymerase",
        definition: "The enzyme responsible for copying a DNA sequence into an RNA strand during transcription.",
        viSupport: "Enzyme chịu trách nhiệm sao chép trình tự DNA thành mạch RNA trong phiên mã."
      },
      "template strand": {
        term: "template strand",
        vi: "mạch khuôn",
        definition: "The DNA strand oriented 3′ → 5′ that serves as a guide for synthesizing complementary RNA.",
        viSupport: "Mạch DNA chiều 3′ → 5′ dùng làm khuôn mẫu để tổng hợp RNA bổ sung."
      },
      "coding strand": {
        term: "coding strand",
        vi: "mạch mã hóa",
        definition: "The DNA strand oriented 5′ → 3′ whose sequence matches the mRNA (with T instead of U).",
        viSupport: "Mạch DNA chiều 5′ → 3′ có trình tự tương tự mRNA (khác biệt là chứa T thay vì U)."
      },
      "mrna": {
        term: "mRNA",
        vi: "RNA thông tin",
        definition: "Messenger RNA that conveys genetic code from DNA to the ribosome.",
        viSupport: "RNA mang mã di truyền từ DNA đến ribosome."
      },
      "messenger rna": {
        term: "messenger RNA",
        vi: "RNA thông tin",
        definition: "Messenger RNA that conveys genetic code from DNA to the ribosome.",
        viSupport: "RNA mang mã di truyền từ DNA đến ribosome."
      },
      "codon": {
        term: "codon",
        vi: "bộ ba mã sao",
        definition: "A set of three consecutive nucleotides in mRNA that encodes a single amino acid.",
        viSupport: "Nhóm 3 nucleotide liên tiếp trên mRNA mã hóa cho một amino acid."
      },
      "translation": {
        term: "translation",
        vi: "dịch mã",
        definition: "The decoding of mRNA instructions at a ribosome to synthesize a polypeptide chain.",
        viSupport: "Quá trình giải mã thông tin trên mRNA tại ribosome để tổng hợp chuỗi polypeptide."
      },
      "ribosome": {
        term: "ribosome",
        vi: "ribosome",
        definition: "The cellular machine made of rRNA and proteins that conducts translation.",
        viSupport: "Cấu trúc tế bào gồm rRNA và protein thực hiện quá trình dịch mã."
      },
      "trna": {
        term: "tRNA",
        vi: "RNA vận chuyển",
        definition: "Transfer RNA that carries an amino acid and pairs with the mRNA codon via its anticodon.",
        viSupport: "RNA vận chuyển mang amino acid và khớp với codon trên mRNA nhờ bộ ba đối mã."
      },
      "transfer rna": {
        term: "transfer RNA",
        vi: "RNA vận chuyển",
        definition: "Transfer RNA that carries an amino acid and pairs with the mRNA codon via its anticodon.",
        viSupport: "RNA vận chuyển mang amino acid và khớp với codon trên mRNA nhờ bộ ba đối mã."
      },
      "anticodon": {
        term: "anticodon",
        vi: "bộ ba đối mã",
        definition: "A three-nucleotide sequence on tRNA complementary to a specific codon on mRNA.",
        viSupport: "Trình tự gồm 3 nucleotide trên tRNA khớp bổ sung với codon tương ứng trên mRNA."
      },
      "polypeptide": {
        term: "polypeptide",
        vi: "chuỗi polypeptide",
        definition: "A chain of amino acids connected by peptide bonds, which forms a protein.",
        viSupport: "Chuỗi các amino acid liên kết với nhau bằng liên kết peptide tạo thành protein."
      },
      "promoter": {
        term: "promoter",
        vi: "vùng khởi động",
        definition: "A specific DNA region where RNA polymerase binds to initiate transcription.",
        viSupport: "Vùng trình tự DNA đặc hiệu nơi RNA polymerase liên kết để bắt đầu phiên mã."
      },
      "peptide bond": {
        term: "peptide bond",
        vi: "liên kết peptide",
        definition: "The covalent chemical bond linking two consecutive amino acids in a polypeptide chain.",
        viSupport: "Liên kết hóa học cộng hóa trị nối hai amino acid kế tiếp nhau trong chuỗi polypeptide."
      },
      "amino acid": {
        term: "amino acid",
        vi: "amino acid",
        definition: "The organic building blocks of polypeptides and proteins.",
        viSupport: "Đơn phân hữu cơ cấu tạo nên chuỗi polypeptide và protein."
      }
    },

    // ------------------------------------------------------------------------
    // 14. ASSETS DECLARATION
    // ------------------------------------------------------------------------
    assets: {
      visualNamespace: "gene-expression",
      rendererKeys: [
        "transcriptionBubble", "rnaPolymerase", "mrnaElongation",
        "ribosomeComplex", "trnaAnticodonMatch", "peptideBondFormation"
      ]
    },

    // ------------------------------------------------------------------------
    // 15. INTENDED ROUTES METADATA (Not registered in router in 26B)
    // ------------------------------------------------------------------------
    routes: {
      discover: "#/gene-expression/discover",
      biolexicon: "#/gene-expression/biolexicon",
      dnaToRna: "#/gene-expression/from-dna-to-rna",
      mrnaToProtein: "#/gene-expression/from-mrna-to-protein",
      visualLab: "#/gene-expression/visual-lab",
      practiceGames: "#/gene-expression/practice",
      explain: "#/gene-expression/explain",
      checkReflect: "#/gene-expression/check-reflect",
      progress: "#/my-progress/gene-expression"
    },

    // ------------------------------------------------------------------------
    // 16. COMPATIBILITY METADATA (No localStorage write in 26B)
    // ------------------------------------------------------------------------
    compatibility: {
      legacyStorageKey: "biobridge-gene-expression-state",
      legacyRoutePrefix: "#/gene-expression"
    }
  };

  // Expose package on window for testing and future registry integration
  // NOTE: Does NOT call window.BioBridgeTopicRegistry.register() in Step 26B
  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_GENE_EXPRESSION = geneExpressionTopicPackage;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = geneExpressionTopicPackage;
  }
})();
