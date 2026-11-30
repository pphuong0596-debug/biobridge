// ==========================================================================
// BIOBRIDGE — STEP 27E67B SGK CONTENT SOURCE PACK
// TOPIC 10: MENDELIAN GENETICS (Học thuyết di truyền của Mendel)
// Source: SGK Sinh học 12 — Bài 8: Học thuyết di truyền của Mendel (pp. 40–45)
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'Mendel',
      term: 'Gregor Mendel',
      termVi: 'Gregor Mendel',
      phonetics: '/ˌɡreɡ.ɚ ˈmen.dəl/',
      slowParts: ['Gre', 'gor', 'Men', 'del'],
      definition: 'The Austrian monk and father of modern genetics who discovered the fundamental laws of inheritance through experimental pea-plant hybridization.',
      definitionVi: 'Nhà khoa học người Áo, ông tổ của di truyền học hiện đại, người đã phát hiện ra các quy luật di truyền cơ bản thông qua phương pháp lai đậu Hà Lan.',
      exampleEn: 'Mendel used pure-breeding pea lines and quantitative mathematical analysis to formulate the laws of inheritance.',
      exampleVi: 'Mendel đã sử dụng các dòng đậu Hà Lan thuần chủng và phân tích toán học định lượng để xây dựng các quy luật di truyền.',
      misconceptionNote: 'CRITICAL SCIENCE LOCK: Mendel’s work established segregation and independent assortment; do not conflate with later extensions.',
      misconceptionNoteVi: 'QUY TẮC BẤT BIẾN: Nghiên cứu của Mendel đặt nền móng cho quy luật phân li và phân li độc lập; không gộp các bài mở rộng sau này.',
      relatedTerms: ['Law of segregation', 'Law of independent assortment', 'Pure line'],
      visualKey: 'Mendel'
    },
    {
      id: 'pureLine',
      term: 'Pure line (True-breeding line)',
      termVi: 'Dòng thuần chủng',
      phonetics: '/pjʊr laɪn/',
      slowParts: ['pure', 'line'],
      definition: 'A lineage of organisms that produces offspring of identical phenotype over successive generations of self-pollination or inbreeding.',
      definitionVi: 'Dòng sinh vật luôn sinh ra đời con đồng nhất về kiểu hình qua nhiều thế hệ tự thụ phấn hoặc giao phối cận huyết.',
      exampleEn: 'Mendel initiated his hybridization experiments using pure lines of pea plants displaying contrasting traits.',
      exampleVi: 'Mendel bắt đầu các thí nghiệm lai giống bằng cách sử dụng các dòng đậu Hà Lan thuần chủng mang các cặp tính trạng tương phản.',
      misconceptionNote: 'True-breeding organisms are homozygous for the alleles controlling the examined traits.',
      misconceptionNoteVi: 'Các cá thể thuần chủng luôn có kiểu gene đồng hợp tử đối với các allele quy định tính trạng đang xét.',
      relatedTerms: ['Homozygous', 'Trait', 'Contrasting traits'],
      visualKey: 'pureLine'
    },
    {
      id: 'trait',
      term: 'Trait (Character)',
      termVi: 'Tính trạng',
      phonetics: '/treɪt/',
      slowParts: ['trait'],
      definition: 'A specific morphological, physiological, or biochemical characteristic of an individual organism determined by genes.',
      definitionVi: 'Đặc điểm hình thái, sinh lý hoặc hóa sinh xác định của một cá thể sinh vật do gene quy định.',
      exampleEn: 'Flower color, seed shape, and plant height are distinct pea-plant traits investigated by Mendel.',
      exampleVi: 'Màu sắc hoa, hình dạng hạt và chiều cao thân là các tính trạng của cây đậu Hà Lan được Mendel khảo sát.',
      misconceptionNote: 'A trait is the feature itself; different variations of a trait are contrasting character states.',
      misconceptionNoteVi: 'Tính trạng là đặc điểm; các biểu hiện khác nhau của một tính trạng là các trạng thái tương phản.',
      relatedTerms: ['Contrasting traits', 'Phenotype', 'Allele'],
      visualKey: 'trait'
    },
    {
      id: 'contrastingTraits',
      term: 'Contrasting traits',
      termVi: 'Cặp tính trạng tương phản',
      phonetics: '/kənˈtræs.tɪŋ treɪts/',
      slowParts: ['con', 'trast', 'ing', 'traits'],
      definition: 'Two distinctly observable, mutually exclusive expressions of the same biological character (e.g., purple flowers vs white flowers).',
      definitionVi: 'Hai trạng thái biểu hiện khác biệt rõ rệt, trái ngược nhau của cùng một loại tính trạng (ví dụ hoa tím và hoa trắng).',
      exampleEn: 'Mendel tracked seven pairs of contrasting traits across pea-plant generations.',
      exampleVi: 'Mendel đã theo dõi bảy cặp tính trạng tương phản qua nhiều thế hệ cây đậu Hà Lan.',
      misconceptionNote: 'Contrasting traits belong to the SAME character (e.g. yellow vs green seeds), not different characters.',
      misconceptionNoteVi: 'Tính trạng tương phản thuộc về CÙNG một loại tính trạng (như hạt vàng vs hạt xanh), không phải hai tính trạng khác nhau.',
      relatedTerms: ['Trait', 'Dominant', 'Recessive'],
      visualKey: 'contrastingTraits'
    },
    {
      id: 'hereditaryFactor',
      term: 'Hereditary factor (Element)',
      termVi: 'Nhân tố di truyền',
      phonetics: '/həˈred.ə.ter.i ˈfæk.tɚ/',
      slowParts: ['he', 'red', 'i', 'ta', 'ry', 'fac', 'tor'],
      definition: 'The discrete physical unit of inheritance postulated by Mendel (today called a gene) that controls a trait and is passed intact from parents to offspring.',
      definitionVi: 'Đơn vị di truyền gián đoạn do Mendel giả định (ngày nay gọi là gene) quy định tính trạng và được truyền nguyên vẹn từ bố mẹ sang con.',
      exampleEn: 'Mendel deduced that hereditary factors occur in pairs within diploid individuals.',
      exampleVi: 'Mendel suy luận rằng các nhân tố di truyền tồn tại thành từng cặp trong cơ thể sinh vật lưỡng bội.',
      misconceptionNote: 'Mendel called them "factors" (elemente); the term "gene" was coined later by Johannsen in 1909.',
      misconceptionNoteVi: 'Mendel gọi là "nhân tố di truyền"; thuật ngữ "gene" chỉ được Johannsen đặt ra vào năm 1909.',
      relatedTerms: ['Allele', 'Gene', 'Law of segregation'],
      visualKey: 'hereditaryFactor'
    },
    {
      id: 'allele',
      term: 'Allele',
      termVi: 'Allele',
      phonetics: '/əˈliːl/',
      slowParts: ['al', 'lele'],
      definition: 'An alternative form of a gene located at the same locus on homologous chromosomes, governing the expression of a specific trait.',
      definitionVi: 'Trạng thái biểu hiện khác nhau của cùng một gene, nằm ở cùng một vị trí (locus) trên cặp nhiễm sắc thể tương đồng.',
      exampleEn: 'A pea plant can carry the dominant allele A for purple flowers or the recessive allele a for white flowers.',
      exampleVi: 'Cây đậu Hà Lan có thể mang allele trội A quy định hoa tím hoặc allele lặn a quy định hoa trắng.',
      misconceptionNote: 'Alleles are variants of ONE gene, not two completely separate genes.',
      misconceptionNoteVi: 'Các allele là các dạng khác nhau của MỘT gene, không phải là hai gene hoàn toàn tách rời.',
      relatedTerms: ['Dominant', 'Recessive', 'Locus'],
      visualKey: 'allele'
    },
    {
      id: 'dominant',
      term: 'Dominant allele',
      termVi: 'Allele trội (Tính trạng trội)',
      phonetics: '/ˈdɑː.mə.nənt əˈliːl/',
      slowParts: ['dominant', 'allele'],
      definition: 'An allele or phenotypic trait that is fully expressed in heterozygotes, masking the phenotypic contribution of the recessive partner.',
      definitionVi: 'Allele hoặc tính trạng biểu hiện ra kiểu hình ở trạng thái dị hợp tử, lấn át sự biểu hiện của allele lặn cùng cặp.',
      exampleEn: 'In a cross between pure purple and white peas, purple flower color is completely dominant in F1.',
      exampleVi: 'Trong phép lai giữa đậu hoa tím và hoa trắng thuần chủng, tính trạng hoa tím trội hoàn toàn ở đời F1.',
      misconceptionNote: 'Dominant does NOT mean more common or "better" in evolution; it merely describes phenotypic masking.',
      misconceptionNoteVi: 'Trội KHÔNG có nghĩa là phổ biến hơn hay "tốt hơn"; nó chỉ mô tả khả năng biểu hiện kiểu hình lấn át.',
      relatedTerms: ['Recessive', 'Heterozygous', 'Phenotype'],
      visualKey: 'dominant'
    },
    {
      id: 'recessive',
      term: 'Recessive allele',
      termVi: 'Allele lặn (Tính trạng lặn)',
      phonetics: '/rɪˈses.ɪv əˈliːl/',
      slowParts: ['recessive', 'allele'],
      definition: 'An allele or trait whose phenotypic expression is concealed in heterozygotes and only visibly manifested in homozygotes.',
      definitionVi: 'Allele hoặc tính trạng bị che khuất ở trạng thái dị hợp tử và chỉ biểu hiện ra kiểu hình khi ở trạng thái đồng hợp tử lặn.',
      exampleEn: 'White flower color in peas is a recessive trait that reappears in F2 with a frequency of approximately 1/4.',
      exampleVi: 'Tính trạng hoa trắng ở đậu là tính trạng lặn tái xuất hiện ở F2 với tỉ lệ xấp xỉ 1/4.',
      misconceptionNote: 'Recessive alleles are not destroyed or diluted in F1; they segregate intact into F2.',
      misconceptionNoteVi: 'Allele lặn không hề bị hòa lẫn hay tiêu biến ở F1; nó được giữ nguyên vẹn và phân li độc lập ở F2.',
      relatedTerms: ['Dominant', 'Homozygous', 'Monohybrid cross'],
      visualKey: 'recessive'
    },
    {
      id: 'homozygous',
      term: 'Homozygous (Homozygote)',
      termVi: 'Đồng hợp tử',
      phonetics: '/ˌhoʊ.məˈzaɪ.ɡəs/',
      slowParts: ['ho', 'mo', 'zy', 'gous'],
      definition: 'Having two identical alleles for a particular gene (e.g., AA or aa).',
      definitionVi: 'Trạng thái tế bào hoặc cá thể mang hai allele giống hệt nhau của cùng một gene (ví dụ AA hoặc aa).',
      exampleEn: 'Homozygous plants are true-breeding and produce gametes of only one allele type.',
      exampleVi: 'Cây có kiểu gene đồng hợp tử là dòng thuần chủng và chỉ tạo ra một loại giao tử duy nhất.',
      misconceptionNote: 'Homozygous can be dominant (AA) or recessive (aa).',
      misconceptionNoteVi: 'Đồng hợp tử có thể là đồng hợp trội (AA) hoặc đồng hợp lặn (aa).',
      relatedTerms: ['Heterozygous', 'Pure line', 'Genotype'],
      visualKey: 'homozygous'
    },
    {
      id: 'heterozygous',
      term: 'Heterozygous (Heterozygote)',
      termVi: 'Dị hợp tử',
      phonetics: '/ˌhet̬.ɚ.oʊˈzaɪ.ɡəs/',
      slowParts: ['het', 'er', 'o', 'zy', 'gous'],
      definition: 'Having two different alleles for a particular gene (e.g., Aa).',
      definitionVi: 'Trạng thái tế bào hoặc cá thể mang hai allele khác nhau của cùng một gene (ví dụ Aa).',
      exampleEn: 'An F1 plant with genotype Aa is heterozygous and displays the dominant purple phenotype.',
      exampleVi: 'Cây F1 có kiểu gene Aa là thể dị hợp tử và biểu hiện kiểu hình hoa tím trội.',
      misconceptionNote: 'Heterozygotes produce equal proportions (1:1) of two different gamete types.',
      misconceptionNoteVi: 'Cá thể dị hợp tử tạo ra hai loại giao tử khác nhau với tỉ lệ ngang nhau (1:1).',
      relatedTerms: ['Homozygous', 'Dominant', 'Law of segregation'],
      visualKey: 'heterozygous'
    },
    {
      id: 'genotype',
      term: 'Genotype',
      termVi: 'Kiểu gene',
      phonetics: '/ˈdʒen.ə.taɪp/',
      slowParts: ['gen', 'o', 'type'],
      definition: 'The genetic constitution of an organism, represented by allele symbols (e.g., AA, Aa, aa).',
      definitionVi: 'Tổ hợp toàn bộ các gene hoặc cặp allele của một cá thể sinh vật, được biểu diễn bằng các ký hiệu (như AA, Aa, aa).',
      exampleEn: 'Two organisms can share the same phenotype despite having different genotypes (e.g., AA vs Aa).',
      exampleVi: 'Hai cá thể có thể có cùng kiểu hình dù mang kiểu gene khác nhau (như AA và Aa cùng biểu hiện hoa tím).',
      misconceptionNote: 'Phenotype depends on genotype, but identical phenotypes do not prove identical genotypes.',
      misconceptionNoteVi: 'Kiểu hình phụ thuộc vào kiểu gene, nhưng kiểu hình giống nhau không chứng minh kiểu gene giống nhau.',
      relatedTerms: ['Phenotype', 'Allele', 'Homozygous'],
      visualKey: 'genotype'
    },
    {
      id: 'phenotype',
      term: 'Phenotype',
      termVi: 'Kiểu hình',
      phonetics: '/ˈfiː.nə.taɪp/',
      slowParts: ['phen', 'o', 'type'],
      definition: 'The observable physical, biochemical, and physiological traits of an individual resulting from genotype interaction with environment.',
      definitionVi: 'Tập hợp các đặc điểm hình thái, sinh hóa và sinh lý có thể quan sát được của cá thể do kiểu gene tương tác với môi trường.',
      exampleEn: 'Purple flower color is a phenotype observable directly on the plant.',
      exampleVi: 'Màu hoa tím là một kiểu hình có thể quan sát trực tiếp trên cây.',
      misconceptionNote: 'Phenotype refers to observable traits; genotype refers to the underlying genetic code.',
      misconceptionNoteVi: 'Kiểu hình là tính trạng quan sát được; kiểu gene là bản chất mã di truyền bên trong.',
      relatedTerms: ['Genotype', 'Trait', 'Dominant'],
      visualKey: 'phenotype'
    },
    {
      id: 'monohybridCross',
      term: 'Monohybrid cross',
      termVi: 'Phép lai một tính trạng (Lai một cặp tính trạng)',
      phonetics: '/ˌmɑː.noʊˈhaɪ.brɪd krɑːs/',
      slowParts: ['mon', 'o', 'hy', 'brid', 'cross'],
      definition: 'A cross between two parents that differ in only one single pair of contrasting traits.',
      definitionVi: 'Phép lai giữa hai cá thể bố mẹ chỉ khác nhau về một cặp tính trạng tương phản duy nhất.',
      exampleEn: 'Crossing pure purple-flowered peas with white-flowered peas is a classic monohybrid cross.',
      exampleVi: 'Lai đậu hoa tím thuần chủng với hoa trắng thuần chủng là một phép lai một cặp tính trạng kinh điển.',
      misconceptionNote: 'Monohybrid F2 yields 1:2:1 genotype ratio and 3:1 phenotype ratio under complete dominance.',
      misconceptionNoteVi: 'F2 của phép lai 1 tính trạng cho tỉ lệ kiểu gene 1:2:1 và tỉ lệ kiểu hình 3:1 trong điều kiện trội hoàn toàn.',
      relatedTerms: ['Dihybrid cross', 'Law of segregation', 'Punnett square'],
      visualKey: 'monohybridCross'
    },
    {
      id: 'dihybridCross',
      term: 'Dihybrid cross',
      termVi: 'Phép lai hai tính trạng (Lai hai cặp tính trạng)',
      phonetics: '/daɪˈhaɪ.brɪd krɑːs/',
      slowParts: ['di', 'hy', 'brid', 'cross'],
      definition: 'A cross between parents that differ in two distinct pairs of contrasting traits controlled by genes on different chromosome pairs.',
      definitionVi: 'Phép lai giữa hai cá thể bố mẹ khác nhau về hai cặp tính trạng tương phản do các cặp gene nằm trên các cặp NST khác nhau quy định.',
      exampleEn: 'Mendel crossed round yellow peas with wrinkled green peas in a famous dihybrid experiment.',
      exampleVi: 'Mendel lai hạt vàng trơn với hạt xanh nhăn trong thí nghiệm lai hai cặp tính trạng nổi tiếng.',
      misconceptionNote: 'Classic 9:3:3:1 F2 ratio occurs ONLY when the two gene pairs assort independently on separate chromosomes.',
      misconceptionNoteVi: 'Tỉ lệ 9:3:3:1 ở F2 CHỈ xuất hiện khi hai cặp gene phân li độc lập trên các cặp nhiễm sắc thể khác nhau.',
      relatedTerms: ['Independent assortment', 'Monohybrid cross'],
      visualKey: 'dihybridCross'
    },
    {
      id: 'lawOfSegregation',
      term: 'Law of segregation',
      termVi: 'Quy luật phân li',
      phonetics: '/lɔː əv ˌseɡ.rəˈɡeɪ.ʃən/',
      slowParts: ['law', 'of', 'seg', 're', 'ga', 'tion'],
      definition: 'Mendel’s first law: each trait is determined by a pair of alleles that separate equally during gamete formation, so each gamete carries only one allele of the pair.',
      definitionVi: 'Quy luật di truyền thứ nhất của Mendel: mỗi tính trạng do một cặp allele quy định; trong phát sinh giao tử, các allele phân li đồng đều về các giao tử nên mỗi giao tử chỉ mang một allele.',
      exampleEn: 'The cellular basis of the law of segregation is the separation of homologous chromosomes during anaphase I of meiosis.',
      exampleVi: 'Cơ sở tế bào học của quy luật phân li là sự phân li của cặp nhiễm sắc thể tương đồng trong kì sau I của giảm phân.',
      misconceptionNote: 'Alleles segregate; they do not merge or alter each other during their stay in a heterozygote.',
      misconceptionNoteVi: 'Các allele phân li độc lập và nguyên vẹn; chúng không hề hòa lẫn hay làm biến đổi lẫn nhau khi cùng ở trong cơ thể dị hợp.',
      relatedTerms: ['Meiosis', 'Homologous chromosomes', 'Gamete'],
      visualKey: 'lawOfSegregation'
    },
    {
      id: 'independentAssortment',
      term: 'Law of independent assortment',
      termVi: 'Quy luật phân li độc lập',
      phonetics: '/lɔː əv ˌɪn.dɪˈpen.dənt əˈsɔːrt.mənt/',
      slowParts: ['law of', 'independent', 'assortment'],
      definition: 'Mendel’s second law: allele pairs for different traits segregate independently of one another during gamete formation when located on separate homologous chromosome pairs.',
      definitionVi: 'Quy luật di truyền thứ hai của Mendel: các cặp allele quy định các tính trạng khác nhau phân li độc lập với nhau trong quá trình hình thành giao tử khi nằm trên các cặp NST tương đồng khác nhau.',
      exampleEn: 'Independent assortment explains why all combinations of two traits appear in predictable mathematical ratios.',
      exampleVi: 'Phân li độc lập giải thích vì sao các tổ hợp tính trạng xuất hiện theo các tỉ lệ toán học dự đoán được.',
      misconceptionNote: 'CRITICAL SCIENCE LOCK: Independent assortment applies to genes on DIFFERENT chromosome pairs, not linked genes.',
      misconceptionNoteVi: 'QUY TẮC BẤT BIẾN: Phân li độc lập áp dụng cho các gene nằm trên các cặp NST KHÁC NHAU, không áp dụng cho gene liên kết.',
      relatedTerms: ['Dihybrid cross', 'Meiosis', 'Law of segregation'],
      visualKey: 'independentAssortment'
    },
    {
      id: 'testCross',
      term: 'Test cross (Analytical cross)',
      termVi: 'Phép lai phân tích',
      phonetics: '/test krɑːs/',
      slowParts: ['test', 'cross'],
      definition: 'A cross between an individual of dominant phenotype (unknown genotype AA or Aa) with a homozygous recessive individual (aa) to determine the unknown genotype.',
      definitionVi: 'Phép lai giữa một cá thể có kiểu hình trội (chưa biết kiểu gene AA hay Aa) với một cá thể đồng hợp lặn (aa) nhằm xác định kiểu gene của cá thể trội.',
      exampleEn: 'If a test cross produces 100% dominant offspring, the parent is homozygous (AA); if it produces 1:1, the parent is heterozygous (Aa).',
      exampleVi: 'Nếu phép lai phân tích cho 100% con trội thì cá thể mang kiểu gene AA; nếu cho tỉ lệ 1 trội : 1 lặn thì cá thể mang kiểu gene Aa.',
      misconceptionNote: 'A test cross ALWAYS crosses with a homozygous recessive individual (aa), never with a dominant individual.',
      misconceptionNoteVi: 'Phép lai phân tích LUÔN lai với cá thể đồng hợp lặn (aa), tuyệt đối không lai với cá thể có kiểu hình trội.',
      relatedTerms: ['Homozygous', 'Heterozygous', 'Genotype determination'],
      visualKey: 'testCross'
    },
    {
      id: 'gamete',
      term: 'Gamete (Sex cell)',
      termVi: 'Giao tử',
      phonetics: '/ˈɡæm.iːt/',
      slowParts: ['gam', 'ete'],
      definition: 'A haploid reproductive cell (sperm or egg) carrying a single set of chromosomes and only one allele of each gene pair.',
      definitionVi: 'Tế bào sinh dục đơn bội (tinh trùng hoặc trứng) mang một bộ nhiễm sắc thể đơn bội và chỉ chứa một allele của mỗi cặp gene.',
      exampleEn: 'A heterozygous plant Aa produces two types of gametes, A and a, in equal 50% frequencies.',
      exampleVi: 'Cây dị hợp tử Aa tạo ra hai loại giao tử A và a với tỉ lệ ngang nhau là 50%.',
      misconceptionNote: 'Gametes are haploid (n); fusion of two gametes during fertilization restores the diploid (2n) state.',
      misconceptionNoteVi: 'Giao tử là đơn bội (n); sự thụ tinh giữa hai giao tử sẽ khôi phục lại trạng thái lưỡng bội (2n).',
      relatedTerms: ['Meiosis', 'Fertilization', 'Law of segregation'],
      visualKey: 'gamete'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'mendelian-genetics',
    title: 'Mendelian Genetics',
    titleVi: 'Học thuyết di truyền của Mendel',
    storageKey: 'biobridge-mendelian-genetics-state',
    estimatedDurationMinutes: 36,
    accentColor: '#10B981',
    catalogStatus: 'available',
    status: 'available',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 8: Học thuyết di truyền của Mendel',
      pdfPages: '42–47',
      printedPages: '40–45',
      coreOnly: true
    },
    metadata: {
      id: 'mendelian-genetics',
      title: 'Mendelian Genetics',
      titleVi: 'Học thuyết di truyền của Mendel',
      grade: 12,
      subject: 'biology',
      domain: 'Classical Genetics',
      domainVi: 'Quy luật di truyền',
      order: 10,
      status: 'available',
      catalogStatus: 'available',
      estimatedMinutes: 36,
      coreTermCount: 18,
      totalStages: 8,
      storageKey: 'biobridge-mendelian-genetics-state'
    },

    scienceGuardrails: {
      scope: 'bai_8_kntt_only',
      principles: ['segregation', 'independent_assortment'],
      excludes: ['incomplete_dominance', 'epistasis', 'linkage', 'sex_linkage']
    },

    overview: {
      tagline: 'Master Mendel’s foundational laws of segregation and independent assortment through experimental breeding logic.',
      taglineVi: 'Làm chủ các quy luật nền tảng về phân li và phân li độc lập của Mendel qua tư duy lai giống thực nghiệm.',
      description: 'Explore Gregor Mendel’s pea-plant experiments, learn how alleles segregate into gametes during meiosis (monohybrid cross, 3:1 ratio), and discover how genes on separate chromosomes assort independently (dihybrid cross, 9:3:3:1 ratio).',
      descriptionVi: 'Khám phá các thí nghiệm lai đậu Hà Lan của Mendel, hiểu rõ cơ chế các allele phân li về giao tử trong giảm phân (lai 1 tính trạng, tỉ lệ 3:1) và quy luật phân li độc lập của các cặp gene trên các NST khác nhau (lai 2 tính trạng, tỉ lệ 9:3:3:1).',
      keyQuestion: 'How did Mendel uncover predictable mathematical inheritance patterns from crosses between pea plants?',
      keyQuestionVi: 'Bằng phương pháp thực nghiệm nào Mendel đã khám phá ra các quy luật di truyền toán học có thể dự đoán được từ các phép lai đậu Hà Lan?'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', shortTitle: 'Discover', titleVi: 'Khám phá', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 3, progressOnComplete: 9, route: '#/mendelian-genetics/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', shortTitle: 'BioLexicon', titleVi: 'Từ vựng cốt lõi', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 8, progressOnComplete: 23, route: '#/mendelian-genetics/biolexicon' },
      { id: 'lawOfSegregation', order: 3, title: 'Law of Segregation', shortTitle: 'Segregation', titleVi: 'Quy luật phân li', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 14, progressOnComplete: 40, route: '#/mendelian-genetics/segregation' },
      { id: 'independentAssortment', order: 4, title: 'Independent Assortment', shortTitle: 'Assortment', titleVi: 'Phân li độc lập', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 20, progressOnComplete: 55, route: '#/mendelian-genetics/assortment' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', shortTitle: 'Lab', titleVi: 'Phòng thí nghiệm ảo', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 26, progressOnComplete: 71, route: '#/mendelian-genetics/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', shortTitle: 'Practice', titleVi: 'Luyện tập & Thử thách', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 31, progressOnComplete: 85, route: '#/mendelian-genetics/practice' },
      { id: 'explain', order: 7, title: 'Explain', shortTitle: 'Explain', titleVi: 'Giải thích khoa học', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 34, progressOnComplete: 94, route: '#/mendelian-genetics/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', shortTitle: 'Check & Reflect', titleVi: 'Kiểm tra & Phản chiếu', duration: 2, minutes: 2, timeEstimate: '2 min', cumulativeMinutes: 36, progressOnComplete: 100, route: '#/mendelian-genetics/check-reflect' }
    ],

    discover: {
      title: 'Deciphering the Rules of Heredity',
      titleVi: 'Giải mã các quy luật di truyền',
      drivingQuestion: 'How did Mendel uncover predictable inheritance patterns from crosses between pea plants?',
      drivingQuestionVi: 'Bằng cách nào Mendel phát hiện ra các quy luật di truyền có thể dự đoán được từ các phép lai trên cây đậu Hà Lan?',
      keyIdea: 'Mendelian genetics reveals that inherited traits are determined by discrete pairs of alleles that segregate equally during gamete formation and assort independently.',
      keyIdeaVi: 'Quy luật di truyền Mendel chỉ ra rằng các tính trạng di truyền do các cặp alen riêng biệt quy định, phân li đồng đều khi tạo giao tử và tổ hợp tự do.',
      scienceSentence: {
        prompt: 'Alleles of a gene segregate during meiosis because [blank].',
        promptVi: 'Các alen của một gene phân li trong giảm phân bởi vì [khoảng trống].',
        example: 'homologous chromosomes separate into different gametes during anaphase I.',
        exampleVi: 'các nhiễm sắc thể tương đồng phân li về các giao tử khác nhau trong kì sau I'
      },
      learningProfile: [
        { labelEn: 'Monohybrid Cross', labelVi: 'Lai một cặp tính trạng & Tỉ lệ 3:1', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'Law of Segregation', labelVi: 'Quy luật phân li của Mendel', type: 'ready', status: 'Ready' },
        { labelEn: 'Independent Assortment', labelVi: 'Quy luật phân li độc lập 9:3:3:1', type: 'explore', status: 'Needs exploration' }
      ],
      startingPoint: {
        en: 'You already know how genes and chromosomes are inherited. Next, build the vocabulary to analyze alleles, phenotypes, and Mendel\'s foundational laws of inheritance.',
        vi: 'Bạn đã hiểu cách gene và nhiễm sắc thể được truyền đạt. Tiếp theo, hãy xây dựng vốn từ vựng để phân tích alen, kiểu hình và các quy luật di truyền cơ bản của Mendel.'
      },
      questions: [
        {
          id: 'q1',
          question: 'Why did Gregor Mendel choose pure-breeding pea lines as his experimental system?',
          questionVi: 'Tại sao Gregor Mendel lại lựa chọn các dòng đậu Hà Lan thuần chủng làm đối tượng thí nghiệm?',
          options: [
            { id: 'a', text: 'To ensure stable, predictable parental genotypes and clear contrasting traits', textVi: 'Để đảm bảo kiểu gene bố mẹ ổn định, dự đoán được và các tính trạng tương phản rõ ràng' },
            { id: 'b', text: 'Because peas never reproduce sexually', textVi: 'Vì đậu Hà Lan không bao giờ sinh sản hữu tính' },
            { id: 'c', text: 'Because pea plants have thousands of chromosomes', textVi: 'Vì cây đậu Hà Lan có hàng nghìn nhiễm sắc thể' },
            { id: 'd', text: 'Because pea flowers cannot self-pollinate', textVi: 'Vì hoa đậu Hà Lan không thể tự thụ phấn' }
          ],
          correctOptionId: 'a',
          explanation: 'Pure lines consistently produce identical phenotypes across generations, establishing reliable experimental controls for hybrid crosses.',
          explanationVi: 'Các dòng thuần chủng sinh ra đời con đồng nhất qua các thế hệ, tạo đối chứng thực nghiệm tin cậy cho các phép lai.'
        },
        {
          id: 'q2',
          question: 'What classic phenotypic ratio did Mendel observe in the F2 generation of a monohybrid cross?',
          questionVi: 'Mendel quan sát thấy tỉ lệ kiểu hình kinh điển nào ở thế hệ F2 của phép lai một cặp tính trạng?',
          options: [
            { id: 'a', text: '1 dominant : 1 recessive', textVi: '1 trội : 1 lặn' },
            { id: 'b', text: '9 dominant : 7 recessive', textVi: '9 trội : 7 lặn' },
            { id: 'c', text: 'Approximately 3 dominant : 1 recessive', textVi: 'Xấp xỉ 3 trội : 1 lặn' },
            { id: 'd', text: '100% intermediate phenotype', textVi: '100% kiểu hình trung gian' }
          ],
          correctOptionId: 'c',
          explanation: 'In a monohybrid cross under complete dominance, F1 heterozygotes (Aa) self-pollinate to yield 3/4 dominant and 1/4 recessive phenotypes in F2.',
          explanationVi: 'Trong phép lai một cặp tính trạng trội hoàn toàn, F1 (Aa) tự thụ phấn cho F2 gồm 3/4 kiểu hình trội và 1/4 kiểu hình lặn (3:1).'
        },
        {
          id: 'q3',
          question: 'What is the classic F2 phenotypic ratio for two independently assorting traits in a dihybrid cross?',
          questionVi: 'Tỉ lệ kiểu hình F2 kinh điển của hai cặp tính trạng phân li độc lập trong phép lai hai tính trạng là gì?',
          options: [
            { id: 'a', text: '1 : 2 : 1', textVi: '1 : 2 : 1' },
            { id: 'b', text: '9 : 3 : 3 : 1', textVi: '9 : 3 : 3 : 1' },
            { id: 'c', text: '3 : 1', textVi: '3 : 1' },
            { id: 'd', text: '15 : 1', textVi: '15 : 1' }
          ],
          correctOptionId: 'b',
          explanation: 'When two pairs of traits assort independently on different chromosomes, the combined F2 ratio is (3:1) × (3:1) = 9:3:3:1.',
          explanationVi: 'Khi hai cặp tính trạng phân li độc lập trên các cặp NST khác nhau, tỉ lệ F2 là tích của hai phép lai 1 tính trạng: (3:1)(3:1) = 9:3:3:1.'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS
    },

    visualLab: {
      title: 'Build Mendelian Crosses',
      titleVi: 'Phòng thí nghiệm lai giống Mendel',
      missions: [
        { id: 'm1', title: 'True-Breeding Selection & Emasculation', titleVi: 'Chọn dòng thuần chủng & Khử đực hoa mẹ', instruction: 'Surgically emasculate immature purple pea flower (AA) and bag it to eliminate self-pollination.' },
        { id: 'm2', title: 'Artificial Cross-Pollination (P → F1)', titleVi: 'Thụ phấn chéo nhân tạo & Thu F1', instruction: 'Transfer pollen from white father (aa) to purple mother (AA) to produce 100% purple hybrid F1 (Aa).' },
        { id: 'm3', title: 'Cellular Basis of Segregation (Meiosis I & II)', titleVi: 'Cơ sở tế bào học của phân li giao tử', instruction: 'Explore homologous chromosome separation in Anaphase I generating equal 50% A : 50% a gametes.' },
        { id: 'm4', title: 'Interactive 2×2 Punnett Matrix (F1 × F1 → F2)', titleVi: 'Ma trận Punnett 2×2 tương tác (F1 tự thụ phấn)', instruction: 'Combine male and female gametes in the 2×2 Punnett matrix to reveal the 3:1 phenotypic segregation ratio.' },
        { id: 'm5', title: 'The Test Cross Detective (Genotype Deduction)', titleVi: 'Thám tử Phép lai phân tích chẩn đoán kiểu gene', instruction: 'Cross mystery purple peas with homozygous recessive (aa) to deduce whether the parent is AA or Aa.' },
        { id: 'm6', title: 'Dihybrid Meiosis & 16-Cell Punnett Matrix (9:3:3:1)', titleVi: 'Lai 2 cặp tính trạng & Ma trận 16 ô (9:3:3:1)', instruction: 'Simulate 2 random Metaphase I alignments (1:1:1:1 gametes) and build the 16-cell matrix demonstrating the 9:3:3:1 ratio.' }
      ]
    },

    practice: {
      activities: [
        { id: 'genotypeVsPhenotype', type: 'classification', category: 'core', core: true, title: 'Genotype vs Phenotype', titleVi: 'Phân biệt kiểu gene và kiểu hình', description: 'Distinguish genetic makeup (AA, Aa, aa) from physical appearance (purple, white).', descriptionVi: 'Phân biệt tổ hợp allele bên trong với tính trạng quan sát được bên ngoài.' },
        { id: 'monohybridCross', type: 'punnett-square', category: 'core', core: true, title: 'Monohybrid Cross Simulator', titleVi: 'Mô phỏng lai một tính trạng', description: 'Calculate 3:1 phenotypic and 1:2:1 genotypic ratios for monohybrid crosses.', descriptionVi: 'Tính toán tỉ lệ kiểu hình 3:1 và kiểu gene 1:2:1 trong các phép lai một cặp tính trạng.' },
        { id: 'gameteBuilder', type: 'gamete-formation', category: 'core', core: true, title: 'Gamete Builder', titleVi: 'Tạo giao tử giảm phân', description: 'Determine all possible gametes produced by monohybrid and dihybrid genotypes.', descriptionVi: 'Xác định các loại giao tử tạo thành từ các kiểu gene một và hai cặp allele.' },
        { id: 'testCrossDetective', type: 'deduction', category: 'challenge', title: 'Test Cross Detective', titleVi: 'Thử thách phép lai phân tích', description: 'Deduce unknown parent genotypes based on offspring ratios from test crosses.', descriptionVi: 'Suy luận kiểu gene của bố mẹ dựa trên tỉ lệ đời con của phép lai phân tích.' },
        { id: 'dihybridProbability', type: 'probability', category: 'challenge', title: 'Dihybrid Probability', titleVi: 'Xác suất lai hai tính trạng', description: 'Use the product rule of probability to calculate 9:3:3:1 dihybrid offspring proportions.', descriptionVi: 'Sử dụng quy tắc nhân xác suất để tính toán tỉ lệ đời con 9:3:3:1 trong phép lai 2 tính trạng.' },
        { id: 'mistakeReview', type: 'adaptive-review', category: 'adaptive', title: 'Adaptive Mistake Review', titleVi: 'Ôn tập lỗi sai thích ứng', description: 'Review challenging problems in segregation, independent assortment, and gamete formation.', descriptionVi: 'Ôn tập lại các dạng bài tập phân li, phân li độc lập và viết giao tử.' }
      ]
    },

    explain: {
      prompt: 'Explain Mendel’s laws of segregation and independent assortment, describe the cellular basis of each law in meiosis, and demonstrate how a test cross is used to determine genotype.',
      promptVi: 'Hãy giải thích quy luật phân li và quy luật phân li độc lập của Mendel, trình bày cơ sở tế bào học của từng quy luật trong giảm phân, và chứng minh cách dùng phép lai phân tích để xác định kiểu gene.',
      rubric: [
        { id: 'r1', text: 'States law of segregation: allele pairs separate equally into gametes during gamete formation', textVi: 'Phát biểu đúng quy luật phân li: các allele phân li đồng đều về các giao tử' },
        { id: 'r2', text: 'Connects segregation to separation of homologous chromosomes during anaphase I of meiosis', textVi: 'Gắn quy luật phân li với sự phân li của cặp NST tương đồng trong kì sau I của giảm phân' },
        { id: 'r3', text: 'States law of independent assortment: allele pairs on different chromosome pairs assort independently', textVi: 'Phát biểu đúng quy luật phân li độc lập của các cặp allele trên các cặp NST khác nhau' },
        { id: 'r4', text: 'Connects independent assortment to random alignment and segregation of different chromosome pairs in meiosis', textVi: 'Gắn phân li độc lập với sự sắp xếp ngẫu nhiên và phân li của các cặp NST khác nhau trong giảm phân' },
        { id: 'r5', text: 'Explains test cross: crossing dominant phenotype with homozygous recessive (aa) to test genotype', textVi: 'Giải thích đúng phép lai phân tích: lai cá thể trội với đồng hợp lặn để kiểm tra kiểu gene' }
      ]
    },

    checkReflect: {
      questions: [
        {
          id: 'q1',
          question: 'What is the cellular basis for Mendel’s law of segregation?',
          questionVi: 'Cơ sở tế bào học của quy luật phân li Mendel là gì?',
          options: [
            { id: 'a', text: 'The separation of homologous chromosomes during anaphase I of meiosis', textVi: 'Sự phân li của các nhiễm sắc thể tương đồng trong kì sau I của giảm phân' },
            { id: 'b', text: 'The replication of DNA during S phase', textVi: 'Sự nhân đôi của DNA trong pha S' },
            { id: 'c', text: 'The pairing of codons with anticodons at ribosomes', textVi: 'Sự bắt cặp của codon và anticodon tại ribosome' },
            { id: 'd', text: 'The condensation of chromatin into chromosomes', textVi: 'Sự co xoắn của chất nhiễm sắc thành nhiễm sắc thể' }
          ],
          correctOptionId: 'a',
          explanation: 'Alleles of a gene reside on homologous chromosomes; when homologous chromosomes segregate in Meiosis I, the alleles separate into different daughter cells.'
        },
        {
          id: 'q2',
          question: 'Under what chromosomal condition does Mendel’s law of independent assortment hold true?',
          questionVi: 'Quy luật phân li độc lập của Mendel nghiệm đúng trong điều kiện nhiễm sắc thể nào?',
          options: [
            { id: 'a', text: 'The genes are located tightly adjacent on the exact same chromosome', textVi: 'Các gene nằm sát nhau trên cùng một nhiễm sắc thể' },
            { id: 'b', text: 'The organism is haploid and reproduces without meiosis', textVi: 'Cơ thể là đơn bội và sinh sản không qua giảm phân' },
            { id: 'c', text: 'The gene pairs are located on different pairs of homologous chromosomes', textVi: 'Các cặp gene nằm trên các cặp nhiễm sắc thể tương đồng khác nhau' },
            { id: 'd', text: 'All alleles are completely recessive', textVi: 'Tất cả các allele đều là allele lặn' }
          ],
          correctOptionId: 'c',
          explanation: 'Constitutional rule: Independent assortment requires non-homologous chromosome behavior; genes on the same chromosome exhibit linkage instead.'
        },
        {
          id: 'q3',
          question: 'A purple-flowered pea plant of unknown genotype is crossed with a white-flowered plant (aa). Half the progeny are purple and half are white. What is the parent’s genotype?',
          questionVi: 'Một cây đậu hoa tím chưa biết kiểu gene được lai phân tích với cây hoa trắng (aa). Đời con thu được 1 tím : 1 trắng. Kiểu gene của cây hoa tím ban đầu là gì?',
          options: [
            { id: 'a', text: 'Homozygous dominant (AA)', textVi: 'Đồng hợp trội (AA)' },
            { id: 'b', text: 'Heterozygous (Aa)', textVi: 'Dị hợp tử (Aa)' },
            { id: 'c', text: 'Homozygous recessive (aa)', textVi: 'Đồng hợp lặn (aa)' },
            { id: 'd', text: 'Polyploid (AAaa)', textVi: 'Đa bội (AAaa)' }
          ],
          correctOptionId: 'b',
          explanation: 'A 1:1 phenotype ratio in a test cross proves the tested dominant parent produced two gamete types in equal frequency, meaning it is heterozygous (Aa).'
        },
        {
          id: 'q4',
          question: 'How many distinct types of gametes can an individual with genotype AaBb create if the two gene pairs assort independently?',
          questionVi: 'Một cá thể có kiểu gene AaBb có thể tạo ra bao nhiêu loại giao tử khác nhau nếu hai cặp gene phân li độc lập?',
          options: [
            { id: 'a', text: '2 types (AB and ab only)', textVi: '2 loại (chỉ có AB và ab)' },
            { id: 'b', text: '16 types', textVi: '16 loại' },
            { id: 'c', text: '1 type only', textVi: 'Chỉ 1 loại' },
            { id: 'd', text: '4 types (AB, Ab, aB, ab in equal 25% ratios)', textVi: '4 loại (AB, Ab, aB, ab với tỉ lệ ngang nhau 25%)' }
          ],
          correctOptionId: 'd',
          explanation: 'Each heterozygous gene pair creates 2 gamete variants; 2¹ × 2¹ = 4 gamete combinations (AB, Ab, aB, ab) in equal 1/4 proportions.'
        },
        {
          id: 'q5',
          question: 'What is the phenotypic outcome of crossing an F1 dihybrid (AaBb) with a double homozygous recessive (aabb) in a test cross?',
          questionVi: 'Kết quả kiểu hình của phép lai phân tích cá thể dị hợp hai cặp gene (AaBb × aabb) khi phân li độc lập là gì?',
          options: [
            { id: 'a', text: '9 : 3 : 3 : 1 ratio', textVi: 'Tỉ lệ 9 : 3 : 3 : 1' },
            { id: 'b', text: '1 : 1 : 1 : 1 ratio of four phenotypes', textVi: 'Tỉ lệ 1 : 1 : 1 : 1 gồm bốn loại kiểu hình' },
            { id: 'c', text: '3 : 1 ratio', textVi: 'Tỉ lệ 3 : 1' },
            { id: 'd', text: '100% dominant phenotype', textVi: '100% kiểu hình trội' }
          ],
          correctOptionId: 'b',
          explanation: 'The test cross parent (aabb) contributes only ab gametes; therefore, the offspring phenotypes directly reflect the 1:1:1:1 gamete ratio of AaBb.'
        }
      ]
    },

    routes: {
      discover: '#/mendelian-genetics/discover',
      biolexicon: '#/mendelian-genetics/biolexicon',
      segregation: '#/mendelian-genetics/segregation',
      assortment: '#/mendelian-genetics/assortment',
      visualLab: '#/mendelian-genetics/visual-lab',
      practice: '#/mendelian-genetics/practice',
      practiceResult: '#/mendelian-genetics/practice-result',
      explain: '#/mendelian-genetics/explain',
      checkReflect: '#/mendelian-genetics/check-reflect',
      progress: '#/my-progress/mendelian-genetics'
    },

    compatibility: {
      storageKey: 'biobridge-mendelian-genetics-state',
      legacyStorageKey: 'biobridge-mendelian-genetics-state',
      routePrefix: '#/mendelian-genetics'
    }
  };

  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_MENDELIAN_GENETICS = TOPIC_PACKAGE;
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
      window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
    }
  }
})();
