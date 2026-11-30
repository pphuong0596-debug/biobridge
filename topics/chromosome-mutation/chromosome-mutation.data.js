// ==========================================================================
// BIOBRIDGE — STEP 27E67B SGK CONTENT SOURCE PACK
// TOPIC 9: CHROMOSOME MUTATION (Đột biến nhiễm sắc thể)
// Source: SGK Sinh học 12 — Bài 12: Đột biến nhiễm sắc thể (pp. 60–66)
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'chromosomeMutation',
      term: 'Chromosome mutation',
      termVi: 'Đột biến nhiễm sắc thể',
      phonetics: '/ˈkroʊ.mə.soʊm mjuːˈteɪ.ʃən/',
      slowParts: ['chro', 'mo', 'some', 'mu', 'ta', 'tion'],
      definition: 'A large-scale genetic alteration involving changes in either the microscopic physical structure of chromosomes or the total chromosome number.',
      definitionVi: 'Những biến đổi quy mô lớn trong bộ máy di truyền, liên quan đến sự thay đổi về cấu trúc hiển vi của nhiễm sắc thể hoặc thay đổi về số lượng nhiễm sắc thể.',
      exampleEn: 'Chromosome mutations encompass structural rearrangements and numerical changes such as aneuploidy and polyploidy.',
      exampleVi: 'Đột biến nhiễm sắc thể gồm các biến đổi cấu trúc và các biến đổi số lượng như lệch bội và đa bội.',
      misconceptionNote: 'CRITICAL SCIENCE LOCK: Chromosome mutations alter whole chromosome segments or counts; they are distinct from point mutations within a gene.',
      misconceptionNoteVi: 'QUY TẮC BẤT BIẾN: Đột biến nhiễm sắc thể làm biến đổi cấu trúc hoặc số lượng cả đoạn/chiếc NST; phân biệt rạch ròi với đột biến điểm trong một gene.',
      relatedTerms: ['Structural chromosome mutation', 'Numerical chromosome mutation'],
      visualKey: 'chromosomeMutation'
    },
    {
      id: 'structuralMutation',
      term: 'Structural chromosome mutation',
      termVi: 'Đột biến cấu trúc nhiễm sắc thể',
      phonetics: '/ˈstrʌk.tʃɚ.əl ˈkroʊ.mə.soʊm mjuːˈteɪ.ʃən/',
      slowParts: ['struc', 'tur', 'al', 'chro', 'mo', 'some', 'mu', 'ta', 'tion'],
      definition: 'A rearrangement of chromosome segments caused by chromosome breakage and abnormal rejoining, or by unequal crossing over.',
      definitionVi: 'Sự sắp xếp lại các đoạn nhiễm sắc thể do đứt gãy và nối lại bất thường của nhiễm sắc thể, hoặc do trao đổi chéo không cân.',
      exampleEn: 'The four fundamental types of structural mutations are deletion, duplication, inversion, and translocation.',
      exampleVi: 'Bốn dạng đột biến cấu trúc cơ bản gồm mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn.',
      misconceptionNote: 'Structural mutations change gene order or dosage; they do not alter chromosome count.',
      misconceptionNoteVi: 'Đột biến cấu trúc làm thay đổi trật tự hoặc liều lượng gene; chúng không làm thay đổi số lượng chiếc nhiễm sắc thể.',
      relatedTerms: ['Deletion', 'Duplication', 'Inversion', 'Translocation'],
      visualKey: 'structuralMutation'
    },
    {
      id: 'deletion',
      term: 'Chromosome deletion',
      termVi: 'Mất đoạn nhiễm sắc thể',
      phonetics: '/ˈkroʊ.mə.soʊm dɪˈliː.ʃən/',
      slowParts: ['chromosome', 'deletion'],
      definition: 'The loss of a terminal or interstitial segment of a chromosome containing one or more genes.',
      definitionVi: 'Dạng đột biến cấu trúc làm mất đi một đoạn nhiễm sắc thể ở đầu mút hoặc ở giữa mang một hay nhiều gene.',
      exampleEn: 'Deleting a chromosome segment often causes severe harm or lethality due to the loss of essential genes.',
      exampleVi: 'Mất đoạn nhiễm sắc thể thường gây hại hoặc làm chết do làm mất đi các gene thiết yếu.',
      misconceptionNote: 'Chromosome deletion removes hundreds to millions of base pairs, unlike single base deletion in a gene.',
      misconceptionNoteVi: 'Mất đoạn NST làm mất hàng trăm đến hàng triệu cặp base mang nhiều gene, khác với mất 1 cặp base trong gene.',
      relatedTerms: ['Duplication', 'Chromosome break', 'Structural mutation'],
      visualKey: 'deletion'
    },
    {
      id: 'duplication',
      term: 'Chromosome duplication',
      termVi: 'Lặp đoạn nhiễm sắc thể',
      phonetics: '/ˌkroʊ.mə.soʊm ˌduː.pləˈkeɪ.ʃən/',
      slowParts: ['chromosome', 'duplication'],
      definition: 'The presence of an extra copy of a chromosome segment, resulting in duplicated gene loci.',
      definitionVi: 'Dạng đột biến cấu trúc trong đó một đoạn nhiễm sắc thể được lặp lại một hay nhiều lần, làm tăng số lượng bản sao của các gene.',
      exampleEn: 'Duplication can increase gene dosage and provide redundant genetic material for evolutionary divergence.',
      exampleVi: 'Lặp đoạn làm tăng liều lượng gene và cung cấp vật liệu di truyền dư thừa cho sự phân hóa tiến hóa.',
      misconceptionNote: 'Duplication may be tolerated better than deletion, but gene dosage imbalance can still disrupt development.',
      misconceptionNoteVi: 'Lặp đoạn thường ít gây chết hơn mất đoạn, nhưng sự mất cân bằng liều lượng gene vẫn có thể gây rối loạn phát triển.',
      relatedTerms: ['Deletion', 'Gene dosage', 'Evolutionary raw material'],
      visualKey: 'duplication'
    },
    {
      id: 'inversion',
      term: 'Chromosome inversion',
      termVi: 'Đảo đoạn nhiễm sắc thể',
      phonetics: '/ˌkroʊ.mə.soʊm ɪnˈvɝː.ʒən/',
      slowParts: ['chromosome', 'inversion'],
      definition: 'A structural mutation where a chromosome segment breaks in two places, rotates 180 degrees, and reinserts into the same chromosome.',
      definitionVi: 'Dạng đột biến cấu trúc trong đó một đoạn nhiễm sắc thể bị đứt ra, quay ngược 180 độ rồi gắn lại vào chính nhiễm sắc thể đó.',
      exampleEn: 'Inversions reverse gene order along the segment without gaining or losing genetic material.',
      exampleVi: 'Đảo đoạn làm đảo ngược trật tự sắp xếp các gene mà không làm tăng hay giảm số lượng vật chất di truyền.',
      misconceptionNote: 'An inversion preserves total gene number, but position effects or breakpoint disruptions can alter expression.',
      misconceptionNoteVi: 'Đảo đoạn giữ nguyên số lượng gene, nhưng hiệu ứng vị trí hoặc đứt gãy tại vị trí gene có thể làm thay đổi mức độ biểu hiện.',
      relatedTerms: ['Translocation', 'Abnormal rejoining', 'Gene order'],
      visualKey: 'inversion'
    },
    {
      id: 'translocation',
      term: 'Chromosome translocation',
      termVi: 'Chuyển đoạn nhiễm sắc thể',
      phonetics: '/ˌkroʊ.mə.soʊm ˌtrænz.loʊˈkeɪ.ʃən/',
      slowParts: ['chromosome', 'translocation'],
      definition: 'The transfer of a chromosome segment to another non-homologous chromosome (reciprocal or non-reciprocal) or to a different position on the same chromosome.',
      definitionVi: 'Dạng đột biến cấu trúc trong đó một đoạn nhiễm sắc thể được chuyển đến một nhiễm sắc thể không tương đồng khác hoặc đến vị trí khác trên cùng NST.',
      exampleEn: 'Reciprocal translocation involves mutual exchange of segments between two non-homologous chromosomes.',
      exampleVi: 'Chuyển đoạn tương hỗ liên quan đến sự trao đổi qua lại giữa hai đoạn của hai nhiễm sắc thể không tương đồng.',
      misconceptionNote: 'Translocation involves non-homologous chromosomes; crossing over occurs between homologous chromosomes.',
      misconceptionNoteVi: 'Chuyển đoạn xảy ra giữa các NST không tương đồng; trao đổi chéo diễn ra giữa các NST tương đồng.',
      relatedTerms: ['Inversion', 'Non-homologous chromosomes', 'Breakpoint'],
      visualKey: 'translocation'
    },
    {
      id: 'chromosomeBreak',
      term: 'Chromosome break',
      termVi: 'Đứt gãy nhiễm sắc thể',
      phonetics: '/ˈkroʊ.mə.soʊm breɪk/',
      slowParts: ['chro', 'mo', 'some', 'break'],
      definition: 'A physical rupture of the phosphodiester backbones of both DNA strands and associated protein scaffold.',
      definitionVi: 'Sự đứt gãy vật lý khung phosphodiester của cả hai mạch DNA và khung protein liên kết của nhiễm sắc thể.',
      exampleEn: 'Ionizing radiation readily induces double-strand chromosome breaks.',
      exampleVi: 'Bức xạ ion hóa dễ dàng gây đứt gãy kép nhiễm sắc thể.',
      misconceptionNote: 'Broken chromosome ends without telomeres are chemically reactive and prone to fusing with other broken ends.',
      misconceptionNoteVi: 'Đầu mút NST bị đứt không có telomere rất dễ kết dính và nối nhầm với các đầu đứt gãy khác.',
      relatedTerms: ['Abnormal rejoining', 'Structural mutation'],
      visualKey: 'chromosomeBreak'
    },
    {
      id: 'abnormalRejoining',
      term: 'Abnormal rejoining',
      termVi: 'Nối lại bất thường',
      phonetics: '/æbˈnɔːr.məl ˌriːˈdʒɔɪ.nɪŋ/',
      slowParts: ['ab', 'nor', 'mal', 're', 'join', 'ing'],
      definition: 'The incorrect enzymatic repair and ligation of broken chromosome fragments leading to structural chromosomal rearrangements.',
      definitionVi: 'Quá trình sửa chữa và hàn gắn sai sót của tế bào đối với các mảnh nhiễm sắc thể bị đứt, dẫn đến các đột biến cấu trúc.',
      exampleEn: 'Abnormal rejoining of two broken non-homologous chromosomes creates a translocation.',
      exampleVi: 'Nối lại bất thường giữa hai mảnh NST không tương đồng bị đứt tạo nên đột biến chuyển đoạn.',
      misconceptionNote: 'Cellular repair attempts to fix breaks, but erroneous rejoining creates structural mutations.',
      misconceptionNoteVi: 'Tế bào luôn nỗ lực hàn gắn vết đứt, nhưng quá trình nối sai chính là nguồn gốc phát sinh đột biến cấu trúc.',
      relatedTerms: ['Chromosome break', 'Translocation', 'Inversion'],
      visualKey: 'abnormalRejoining'
    },
    {
      id: 'numericalMutation',
      term: 'Numerical chromosome mutation',
      termVi: 'Đột biến số lượng nhiễm sắc thể',
      phonetics: '/nuːˈmer.ɪ.kəl ˈkroʊ.mə.soʊm mjuːˈteɪ.ʃən/',
      slowParts: ['nu', 'mer', 'i', 'cal', 'mu', 'ta', 'tion'],
      definition: 'An alteration in the total count of chromosomes in an organism, categorized into aneuploidy and polyploidy.',
      definitionVi: 'Sự thay đổi về số lượng nhiễm sắc thể trong tế bào, được phân thành hai nhóm lớn là lệch bội và đa bội.',
      exampleEn: 'Numerical mutations change the chromosome set from the standard diploid (2n) state.',
      exampleVi: 'Đột biến số lượng làm thay đổi bộ nhiễm sắc thể so với trạng thái lưỡng bội (2n) chuẩn.',
      misconceptionNote: 'Numerical mutations change chromosome numbers; individual chromosome structures remain intact.',
      misconceptionNoteVi: 'Đột biến số lượng làm thay đổi số chiếc NST; cấu trúc của từng chiếc NST thường vẫn nguyên vẹn.',
      relatedTerms: ['Aneuploidy', 'Polyploidy', 'Nondisjunction'],
      visualKey: 'numericalMutation'
    },
    {
      id: 'aneuploidy',
      term: 'Aneuploidy',
      termVi: 'Đột biến lệch bội (Dị bội)',
      phonetics: '/ˌæn.juːˈplɔɪ.di/',
      slowParts: ['an', 'eu', 'ploi', 'dy'],
      definition: 'A condition in which a cell has an abnormal number of chromosomes involving one or a few specific pairs (e.g., 2n + 1, 2n − 1, 2n − 2).',
      definitionVi: 'Dạng đột biến số lượng làm thay đổi số lượng nhiễm sắc thể ở một hoặc một số cặp tương đồng (như 2n + 1, 2n − 1, 2n − 2).',
      exampleEn: 'Down syndrome is caused by aneuploidy involving chromosome 21 (trisomy 21).',
      exampleVi: 'Hội chứng Down là do đột biến lệch bội ở cặp nhiễm sắc thể số 21 (thể ba 2n + 1 = 47).',
      misconceptionNote: 'Aneuploidy involves specific individual pairs; polyploidy involves entire sets (n, 3n, 4n).',
      misconceptionNoteVi: 'Lệch bội chỉ liên quan đến một hoặc vài cặp riêng lẻ; đa bội liên quan đến toàn bộ các cặp (bội số của n).',
      relatedTerms: ['Trisomy', 'Monosomy', 'Nondisjunction'],
      visualKey: 'aneuploidy'
    },
    {
      id: 'trisomy',
      term: 'Trisomy (2n + 1)',
      termVi: 'Thể ba (2n + 1)',
      phonetics: '/ˈtraɪ.soʊ.mi/',
      slowParts: ['tri', 'so', 'my'],
      definition: 'An aneuploid state where a diploid cell contains three copies of a specific chromosome instead of the normal two (2n + 1).',
      definitionVi: 'Trạng thái lệch bội trong đó tế bào có ba chiếc nhiễm sắc thể ở một cặp tương đồng xác định (2n + 1).',
      exampleEn: 'Klinefelter syndrome (XXY) is a sex-chromosome trisomy with 47 chromosomes.',
      exampleVi: 'Hội chứng Klinefelter (XXY) là thể ba nhiễm sắc thể giới tính với 47 chiếc nhiễm sắc thể.',
      misconceptionNote: 'Trisomy adds one single chromosome, not a whole extra genome set.',
      misconceptionNoteVi: 'Thể ba chỉ thêm một chiếc NST đơn lẻ, không phải thêm một bộ đơn bội n.',
      relatedTerms: ['Monosomy', 'Aneuploidy', 'Nondisjunction'],
      visualKey: 'trisomy'
    },
    {
      id: 'monosomy',
      term: 'Monosomy (2n − 1)',
      termVi: 'Thể một (2n − 1)',
      phonetics: '/ˈmɑː.nə.soʊ.mi/',
      slowParts: ['mon', 'o', 'so', 'my'],
      definition: 'An aneuploid state where a diploid cell possesses only one copy of a specific chromosome instead of the normal pair (2n − 1).',
      definitionVi: 'Trạng thái lệch bội trong đó tế bào chỉ có một chiếc nhiễm sắc thể ở một cặp tương đồng xác định (2n − 1).',
      exampleEn: 'Turner syndrome (XO) is the only viable human monosomy, featuring 45 chromosomes.',
      exampleVi: 'Hội chứng Turner (XO) là dạng thể một duy nhất ở người có thể sống sót, với 45 chiếc nhiễm sắc thể.',
      misconceptionNote: 'Autosomal monosomies are virtually all embryonic lethal in humans due to severe dosage imbalance.',
      misconceptionNoteVi: 'Các dạng thể một ở nhiễm sắc thể thường ở người hầu như đều gây chết phôi sớm do mất cân bằng gene.',
      relatedTerms: ['Trisomy', 'Nullisomy', 'Turner syndrome'],
      visualKey: 'monosomy'
    },
    {
      id: 'nullisomy',
      term: 'Nullisomy (2n − 2)',
      termVi: 'Thể không (2n − 2)',
      phonetics: '/ˈnʌl.ɪ.soʊ.mi/',
      slowParts: ['nul', 'li', 'so', 'my'],
      definition: 'An aneuploid condition where an entire pair of homologous chromosomes is missing (2n − 2).',
      definitionVi: 'Trạng thái lệch bội trong đó tế bào bị mất hoàn toàn cả hai chiếc của một cặp nhiễm sắc thể tương đồng (2n − 2).',
      exampleEn: 'Nullisomics are studied in polyploid plants such as wheat where extra genomes compensate for missing pairs.',
      exampleVi: 'Thể không thường chỉ được nghiên cứu ở thực vật đa bội như lúa mì do các bộ gene còn lại bù đắp chức năng.',
      misconceptionNote: 'Nullisomy is lethal in diploid animals but viable in some allopolyploid crops.',
      misconceptionNoteVi: 'Thể không làm chết ở động vật lưỡng bội nhưng có thể tồn tại ở một số cây trồng dị đa bội.',
      relatedTerms: ['Monosomy', 'Aneuploidy'],
      visualKey: 'nullisomy'
    },
    {
      id: 'nondisjunction',
      term: 'Nondisjunction',
      termVi: 'Không phân li nhiễm sắc thể',
      phonetics: '/ˌnɑːn.dɪsˈdʒʌŋk.ʃən/',
      slowParts: ['non', 'dis', 'junc', 'tion'],
      definition: 'The failure of homologous chromosomes to separate during meiosis I, or sister chromatids to separate during meiosis II or mitosis.',
      definitionVi: 'Hiện tượng một hay một số cặp nhiễm sắc thể tương đồng không phân li trong giảm phân I, hoặc các chromatid chị em không phân li trong giảm phân II hay nguyên phân.',
      exampleEn: 'Nondisjunction during meiosis produces abnormal gametes with n + 1 and n − 1 chromosomes.',
      exampleVi: 'Hiện tượng không phân li trong giảm phân tạo ra các giao tử bất thường mang n + 1 hoặc n − 1 chiếc nhiễm sắc thể.',
      misconceptionNote: 'Nondisjunction in Meiosis I affects ALL 4 resulting gametes; in Meiosis II it affects only 2 of the 4 gametes.',
      misconceptionNoteVi: 'Không phân li ở giảm phân I tạo 100% giao tử đột biến; không phân li ở giảm phân II chỉ tạo 50% giao tử đột biến.',
      relatedTerms: ['Aneuploidy', 'Trisomy', 'Gamete'],
      visualKey: 'nondisjunction'
    },
    {
      id: 'polyploidy',
      term: 'Polyploidy',
      termVi: 'Đột biến đa bội',
      phonetics: '/ˈpɑː.liˌplɔɪ.di/',
      slowParts: ['po', 'ly', 'ploi', 'dy'],
      definition: 'A numerical mutation where a cell contains three or more complete sets of chromosomes (3n, 4n, 6n, etc.).',
      definitionVi: 'Dạng đột biến số lượng trong đó tế bào chứa từ ba bộ nhiễm sắc thể đơn bội trở lên (3n, 4n, 6n,...).',
      exampleEn: 'Polyploidy is widespread in flowering plants, often conferring larger cell size, increased organ size, and vigorous growth.',
      exampleVi: 'Đa bội rất phổ biến ở thực vật hạt kín, thường giúp cơ quan sinh dưỡng to, phát triển khỏe và năng suất cao.',
      misconceptionNote: 'Odd polyploids (3n, 5n) are typically sterile and seedless because homologous chromosomes cannot pair evenly in meiosis.',
      misconceptionNoteVi: 'Các thể đa bội lẻ (3n, 5n) thường bất thụ và không hạt do các NST không bắt cặp tương đồng đều trong giảm phân.',
      relatedTerms: ['Autopolyploidy', 'Allopolyploidy', 'Colchicine'],
      visualKey: 'polyploidy'
    },
    {
      id: 'autopolyploidy',
      term: 'Autopolyploidy',
      termVi: 'Tự đa bội',
      phonetics: '/ˌɔː.toʊˈpɑː.liˌplɔɪ.di/',
      slowParts: ['au', 'to', 'po', 'ly', 'ploi', 'dy'],
      definition: 'Polyploidy resulting from the multiplication of chromosome sets derived from a single species (e.g., 3n, 4n originating within one taxon).',
      definitionVi: 'Dạng đột biến đa bội phát sinh do sự nhân bội toàn bộ số bộ nhiễm sắc thể của cùng một loài (như 3n, 4n từ một loài ban đầu).',
      exampleEn: 'Autotriploid watermelons (3n) are cultivated widely because they are seedless.',
      exampleVi: 'Dưa hấu tam bội (3n) được gieo trồng phổ biến nhờ đặc tính không có hạt.',
      misconceptionNote: 'Autopolyploids contain duplicated sets of the exact same species genome.',
      misconceptionNoteVi: 'Tự đa bội mang các bộ nhiễm sắc thể được nhân đôi của cùng một loài sinh vật.',
      relatedTerms: ['Allopolyploidy', 'Polyploidy', 'Seedless fruit'],
      visualKey: 'autopolyploidy'
    },
    {
      id: 'allopolyploidy',
      term: 'Allopolyploidy',
      termVi: 'Dị đa bội (Thể song nhị bội)',
      phonetics: '/ˌæl.oʊˈpɑː.liˌplɔɪ.di/',
      slowParts: ['al', 'lo', 'po', 'ly', 'ploi', 'dy'],
      definition: 'Polyploidy resulting from hybridization between two different species followed by chromosome doubling (amphidiploid: 2nA + 2nB).',
      definitionVi: 'Dạng đột biến đa bội hình thành do lai xa giữa hai loài khác nhau kèm theo hiện tượng đa bội hóa (thể song nhị bội: 2nA + 2nB).',
      exampleEn: 'Modern bread wheat (Triticum aestivum) is an allohexaploid possessing chromosome sets from three ancestral grass species.',
      exampleVi: 'Cây lúa mì hiện đại là thể dị lục bội (6n) mang các bộ nhiễm sắc thể từ ba loài cỏ hoang dại tổ tiên.',
      misconceptionNote: 'Interspecific hybrids are initially sterile until chromosome doubling provides homologous pairing partners.',
      misconceptionNoteVi: 'Cơ thể lai xa ban đầu bất thụ; chỉ sau khi đa bội hóa tạo các cặp tương đồng thì mới có khả năng sinh sản hữu tính.',
      relatedTerms: ['Autopolyploidy', 'Hybridization', 'Amphidiploid'],
      visualKey: 'allopolyploidy'
    },
    {
      id: 'colchicine',
      term: 'Colchicine',
      termVi: 'Hóa chất Colchicine',
      phonetics: '/ˈkɑːl.tʃə.siːn/',
      slowParts: ['col', 'chi', 'cine'],
      definition: 'An alkaloid chemical mutagen that binds tubulin and prevents mitotic spindle formation, inducing chromosome doubling into polyploids.',
      definitionVi: 'Hóa chất alkaloid có tác dụng ức chế sự hình thành thoi phân bào, khiến nhiễm sắc thể nhân đôi nhưng không phân li, tạo ra thể đa bội.',
      exampleEn: 'Agricultural breeders treat shoot apical meristems with colchicine to generate tetraploid crops.',
      exampleVi: 'Các nhà chọn giống xử lý đỉnh sinh trưởng bằng colchicine để tạo các giống cây trồng tứ bội.',
      misconceptionNote: 'Colchicine blocks spindle assembly; it does not stop DNA replication from occurring.',
      misconceptionNoteVi: 'Colchicine ức chế sự tạo thành thoi vô sắc; nó không ngăn cản quá trình nhân đôi DNA.',
      relatedTerms: ['Polyploidy', 'Spindle fiber', 'Plant breeding'],
      visualKey: 'colchicine'
    }
  ];

  var TOPIC_PACKAGE = {
    id: 'chromosome-mutation',
    title: 'Chromosome Mutation',
    titleVi: 'Đột biến nhiễm sắc thể',
    storageKey: 'biobridge-chromosome-mutation-state',
    estimatedDurationMinutes: 36,
    accentColor: '#EC4899',
    catalogStatus: 'available',
    status: 'available',
    sourceVersion: '27E67B',
    source: {
      curriculum: 'Sinh học 12 - Kết nối tri thức với cuộc sống',
      lesson: 'Bài 12: Đột biến nhiễm sắc thể',
      pdfPages: '62–68',
      printedPages: '60–66',
      coreOnly: true
    },
    metadata: {
      id: 'chromosome-mutation',
      title: 'Chromosome Mutation',
      titleVi: 'Đột biến nhiễm sắc thể',
      grade: 12,
      subject: 'biology',
      domain: 'Chromosomal Inheritance',
      domainVi: 'Di truyền nhiễm sắc thể',
      order: 9,
      status: 'available',
      catalogStatus: 'available',
      estimatedMinutes: 36,
      coreTermCount: 18,
      totalStages: 8,
      storageKey: 'biobridge-chromosome-mutation-state'
    },

    overview: {
      tagline: 'Examine structural chromosome rearrangements and numerical changes that alter the genetic architecture of cells.',
      taglineVi: 'Khám phá các biến đổi cấu trúc và số lượng nhiễm sắc thể làm thay đổi kiến trúc di truyền của tế bào.',
      description: 'Master the four structural mutations (deletion, duplication, inversion, translocation) and explore the causes of numerical mutations: nondisjunction leading to aneuploidy and spindle inhibition generating polyploidy.',
      descriptionVi: 'Làm chủ 4 dạng đột biến cấu trúc (mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn) và khám phá cơ chế đột biến số lượng: không phân li gây lệch bội và ức chế thoi phân bào tạo đa bội.',
      keyQuestion: 'How can chromosome changes alter many genes at once, even when the DNA sequence inside each individual gene is unchanged?',
      keyQuestionVi: 'Làm thế nào biến đổi nhiễm sắc thể có thể thay đổi nhiều gene cùng lúc ngay cả khi trình tự DNA bên trong từng gene không đổi?'
    },

    stages: [
      { id: 'discover', order: 1, title: 'Discover', shortTitle: 'Discover', titleVi: 'Khám phá', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 3, progressOnComplete: 9, route: '#/chromosome-mutation/discover' },
      { id: 'biolexicon', order: 2, title: 'BioLexicon', shortTitle: 'BioLexicon', titleVi: 'Từ vựng cốt lõi', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 8, progressOnComplete: 23, route: '#/chromosome-mutation/biolexicon' },
      { id: 'structuralMutations', order: 3, title: 'Structural Mutations', shortTitle: 'Structural', titleVi: 'Đột biến cấu trúc', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 14, progressOnComplete: 40, route: '#/chromosome-mutation/structural' },
      { id: 'numberMutations', order: 4, title: 'Number Mutations', shortTitle: 'Numerical', titleVi: 'Đột biến số lượng', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 20, progressOnComplete: 55, route: '#/chromosome-mutation/numerical' },
      { id: 'visualLab', order: 5, title: 'Visual Lab', shortTitle: 'Lab', titleVi: 'Phòng thí nghiệm ảo', duration: 6, minutes: 6, timeEstimate: '6 min', cumulativeMinutes: 26, progressOnComplete: 71, route: '#/chromosome-mutation/visual-lab' },
      { id: 'practiceGames', order: 6, title: 'Practice & Games', shortTitle: 'Practice', titleVi: 'Luyện tập & Thử thách', duration: 5, minutes: 5, timeEstimate: '5 min', cumulativeMinutes: 31, progressOnComplete: 85, route: '#/chromosome-mutation/practice' },
      { id: 'explain', order: 7, title: 'Explain', shortTitle: 'Explain', titleVi: 'Giải thích khoa học', duration: 3, minutes: 3, timeEstimate: '3 min', cumulativeMinutes: 34, progressOnComplete: 94, route: '#/chromosome-mutation/explain' },
      { id: 'checkReflect', order: 8, title: 'Check & Reflect', shortTitle: 'Check & Reflect', titleVi: 'Kiểm tra & Phản chiếu', duration: 2, minutes: 2, timeEstimate: '2 min', cumulativeMinutes: 36, progressOnComplete: 100, route: '#/chromosome-mutation/check-reflect' }
    ],

    discover: {
      title: 'Large-Scale Genome Variations',
      titleVi: 'Biến dị hệ gene quy mô lớn',
      drivingQuestion: 'How can chromosome changes alter many genes at once, even when the DNA sequence inside each gene is unchanged?',
      drivingQuestionVi: 'Bằng cách nào các biến đổi nhiễm sắc thể có thể thay đổi nhiều gene cùng một lúc ngay cả khi mã DNA trong từng gene không bị lỗi?',
      keyIdea: 'Chromosome mutations are large-scale alterations that change chromosome structure (deletion, duplication, inversion, translocation) or chromosome number (aneuploidy, polyploidy).',
      keyIdeaVi: 'Đột biến nhiễm sắc thể là những biến đổi quy mô lớn làm thay đổi cấu trúc (mất, lặp, đảo, chuyển đoạn) hoặc số lượng nhiễm sắc thể (lệch bội, đa bội).',
      scienceSentence: {
        prompt: 'Non-disjunction during meiosis results in aneuploid gametes because [blank].',
        promptVi: 'Sự không phân li nhiễm sắc thể trong giảm phân tạo ra các giao tử lệch bội bởi vì [khoảng trống].',
        example: 'homologous chromosomes or sister chromatids fail to separate to opposite spindle poles.',
        exampleVi: 'các cặp nhiễm sắc thể tương đồng hoặc chromatid chị em không phân li về hai cực tế bào'
      },
      learningProfile: [
        { labelEn: 'Structural Variations', labelVi: 'Đột biến cấu trúc: Mất, lặp, đảo, chuyển', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'Aneuploidy & Polyploidy', labelVi: 'Đột biến số lượng: Lệch bội & Đa bội', type: 'ready', status: 'Ready' },
        { labelEn: 'Meiotic Non-disjunction', labelVi: 'Cơ chế không phân li trong phân bào', type: 'explore', status: 'Needs exploration' }
      ],
      startingPoint: {
        en: 'You already know how normal chromosomes are structured. Next, build the vocabulary to analyze large-scale structural and numerical chromosome mutations.',
        vi: 'Bạn đã hiểu cấu trúc bình thường của nhiễm sắc thể. Tiếp theo, hãy xây dựng vốn từ vựng để phân tích các dạng đột biến cấu trúc và số lượng nhiễm sắc thể quy mô lớn.'
      },
      questions: [
        {
          id: 'q1',
          question: 'What are the two major categories of chromosome mutations defined in biology?',
          questionVi: 'Hai nhóm đột biến nhiễm sắc thể lớn trong sinh học là gì?',
          options: [
            { id: 'a', text: 'Structural mutations and numerical mutations', textVi: 'Đột biến cấu trúc và đột biến số lượng' },
            { id: 'b', text: 'Single base mutations and double base mutations', textVi: 'Đột biến một base và đột biến hai base' },
            { id: 'c', text: 'Transcription errors and translation errors', textVi: 'Sai sót phiên mã và sai sót dịch mã' },
            { id: 'd', text: 'Ribosomal mutations and tRNA mutations', textVi: 'Đột biến ribosome và đột biến tRNA' }
          ],
          correctOptionId: 'a',
          explanation: 'Chromosome mutations are divided into structural rearrangements (deletion, duplication, inversion, translocation) and numerical alterations (aneuploidy and polyploidy).',
          explanationVi: 'Đột biến nhiễm sắc thể chia thành đột biến cấu trúc (mất, lặp, đảo, chuyển đoạn) và đột biến số lượng (lệch bội và đa bội).'
        },
        {
          id: 'q2',
          question: 'Which structural chromosome mutation reverses a segment 180 degrees without changing total gene count?',
          questionVi: 'Dạng đột biến cấu trúc nào làm quay ngược một đoạn nhiễm sắc thể 180 độ mà không làm thay đổi tổng số lượng gene?',
          options: [
            { id: 'a', text: 'Deletion', textVi: 'Mất đoạn' },
            { id: 'b', text: 'Duplication', textVi: 'Lặp đoạn' },
            { id: 'c', text: 'Inversion', textVi: 'Đảo đoạn' },
            { id: 'd', text: 'Nullisomy', textVi: 'Thể không' }
          ],
          correctOptionId: 'c',
          explanation: 'An inversion involves two breaks in a chromosome; the internal segment flips 180 degrees and rejoins in reverse orientation.',
          explanationVi: 'Đảo đoạn xảy ra khi một đoạn nhiễm sắc thể đứt ra tại 2 điểm, quay ngược 180 độ rồi hàn gắn lại theo hướng ngược lại.'
        },
        {
          id: 'q3',
          question: 'What cellular process failure directly leads to aneuploidy such as trisomy (2n + 1)?',
          questionVi: 'Sự cố trong quá trình tế bào nào trực tiếp dẫn đến đột biến lệch bội như thể ba (2n + 1)?',
          options: [
            { id: 'a', text: 'Premature stop codon termination', textVi: 'Tín hiệu kết thúc codon sớm' },
            { id: 'b', text: 'Nondisjunction of chromosomes or chromatids during cell division', textVi: 'Hiện tượng không phân li của các nhiễm sắc thể hoặc chromatid trong phân bào' },
            { id: 'c', text: 'Histone protein synthesis inhibition', textVi: 'Ức chế tổng hợp protein histone' },
            { id: 'd', text: 'Peptide bond hydrolysis', textVi: 'Thủy phân liên kết peptide' }
          ],
          correctOptionId: 'b',
          explanation: 'Nondisjunction causes homologous chromosomes or sister chromatids to travel to the same spindle pole, generating n + 1 and n − 1 gametes.',
          explanationVi: 'Không phân li khiến cặp NST tương đồng hoặc 2 chromatid cùng đi về một cực, tạo ra các giao tử thừa (n+1) hoặc thiếu (n-1).'
        }
      ]
    },

    biolexicon: {
      terms: BIOLEXICON_TERMS
    },

    visualLab: {
      title: 'Chromosome Mutation Lab',
      titleVi: 'Phòng thí nghiệm đột biến nhiễm sắc thể',
      missions: [
        { id: 'm1', title: 'Normal Karyotype Inspection', titleVi: 'Khảo sát bộ NST chuẩn', instruction: 'Examine a normal diploid chromosome set (2n) with labeled gene bands.' },
        { id: 'm2', title: 'Induce Deletion & Duplication', titleVi: 'Tạo mất đoạn & lặp đoạn', instruction: 'Break a segment from chromosome 5; generate deletion and unequal rejoining duplication.' },
        { id: 'm3', title: 'Induce Inversion & Translocation', titleVi: 'Tạo đảo đoạn & chuyển đoạn', instruction: 'Flip a central segment 180 degrees (inversion) and exchange segments between non-homologs (translocation).' },
        { id: 'm4', title: 'Simulate Meiosis I Nondisjunction', titleVi: 'Mô phỏng không phân li giảm phân I', instruction: 'Prevent one chromosome pair from separating in meiosis I; trace resulting gametes (all abnormal: two n+1, two n-1).' },
        { id: 'm5', title: 'Simulate Meiosis II Nondisjunction', titleVi: 'Mô phỏng không phân li giảm phân II', instruction: 'Separate meiosis I normally; fail one chromatid pair in meiosis II; trace gametes (50% normal, 50% abnormal).' },
        { id: 'm6', title: 'Colchicine Polyploid Induction', titleVi: 'Đa bội hóa bằng Colchicine', instruction: 'Inhibit spindle assembly with colchicine; produce autotetraploid (4n) and allopolyploid crosses.' }
      ]
    },

    practice: {
      activities: [
        { id: 'structuralClassifier', type: 'classification', category: 'core', core: true, title: 'Structural Mutation Classifier', titleVi: 'Phân loại đột biến cấu trúc', description: 'Classify diagrams into deletion, duplication, inversion, and translocation.', descriptionVi: 'Phân loại các sơ đồ thành mất đoạn, lặp đoạn, đảo đoạn và chuyển đoạn.' },
        { id: 'aneuploidyNumbers', type: 'calculation', category: 'core', core: true, title: 'Aneuploidy Formula Calculator', titleVi: 'Tính toán công thức lệch bội', description: 'Calculate chromosome numbers for 2n+1 (trisomy), 2n-1 (monosomy), and 2n-2 (nullisomy).', descriptionVi: 'Tính số lượng nhiễm sắc thể cho các dạng thể ba (2n+1), thể một (2n-1) và thể không (2n-2).' },
        { id: 'nondisjunctionOutcomes', type: 'reasoning', category: 'core', core: true, title: 'Nondisjunction Outcomes', titleVi: 'Hậu quả không phân li', description: 'Deduce gamete ratios produced by nondisjunction in Meiosis I vs Meiosis II.', descriptionVi: 'Suy luận tỉ lệ các giao tử tạo ra do không phân li ở giảm phân I so với giảm phân II.' },
        { id: 'polyploidBuilder', type: 'scenario', category: 'challenge', title: 'Polyploid Builder', titleVi: 'Mô phỏng đa bội hóa', description: 'Distinguish autopolyploidy (same species) from allopolyploidy (interspecific hybridization + doubling).', descriptionVi: 'Phân biệt tự đa bội (cùng loài) và dị đa bội (lai xa kèm đa bội hóa).' },
        { id: 'spotChromosomeError', type: 'error-detection', category: 'challenge', title: 'Spot the Chromosome Error', titleVi: 'Phát hiện nhận định sai', description: 'Detect misconceptions such as mistaking crossing over for translocation.', descriptionVi: 'Phát hiện các nhận định sai như nhầm lẫn giữa trao đổi chéo và chuyển đoạn.' },
        { id: 'mistakeReview', type: 'adaptive-review', category: 'adaptive', title: 'Adaptive Mistake Review', titleVi: 'Ôn tập lỗi sai thích ứng', description: 'Solidify understanding of chromosome break-rejoin mechanics and aneuploidy formulas.', descriptionVi: 'Củng cố kiến thức về cơ chế đứt gãy-nối lại và công thức số lượng nhiễm sắc thể.' }
      ]
    },

    explain: {
      prompt: 'Explain the difference between structural and numerical chromosome mutations, describe the four types of structural mutations, and explain how nondisjunction causes aneuploidy.',
      promptVi: 'Hãy giải thích sự khác biệt giữa đột biến cấu trúc và đột biến số lượng nhiễm sắc thể, trình bày 4 dạng đột biến cấu trúc và giải thích cơ chế không phân li gây lệch bội.',
      rubric: [
        { id: 'r1', text: 'Distinguishes structural mutations (segment rearrangements) from numerical mutations (count changes)', textVi: 'Phân biệt rõ đột biến cấu trúc (sắp xếp lại đoạn) và đột biến số lượng (thay đổi số chiếc)' },
        { id: 'r2', text: 'Accurately defines the four structural types: deletion, duplication, inversion, translocation', textVi: 'Nêu đúng định nghĩa 4 dạng: mất đoạn, lặp đoạn, đảo đoạn, chuyển đoạn' },
        { id: 'r3', text: 'Explains chromosome break and abnormal rejoining mechanism', textVi: 'Giải thích đúng cơ chế đứt gãy và nối lại bất thường của nhiễm sắc thể' },
        { id: 'r4', text: 'Explains nondisjunction in meiosis I and II generating n+1 and n-1 gametes leading to trisomy and monosomy', textVi: 'Giải thích cơ chế không phân li trong giảm phân I và II tạo giao tử n+1, n-1 dẫn đến thể ba và thể một' },
        { id: 'r5', text: 'Distinguishes autopolyploidy (within same species) from allopolyploidy (interspecific hybrid doubling)', textVi: 'Phân biệt tự đa bội (cùng loài) và dị đa bội (lai xa kèm đa bội hóa)' }
      ]
    },

    checkReflect: {
      questions: [
        {
          id: 'q1',
          question: 'What fundamental mechanism gives rise to structural chromosome mutations?',
          questionVi: 'Cơ chế nền tảng nào phát sinh các dạng đột biến cấu trúc nhiễm sắc thể?',
          options: [
            { id: 'a', text: 'Chromosome breakage followed by abnormal enzymatic rejoining', textVi: 'Sự đứt gãy nhiễm sắc thể kèm theo nối lại bất thường' },
            { id: 'b', text: 'Ribosome pausing at stop codons', textVi: 'Ribosome dừng lại tại codon kết thúc' },
            { id: 'c', text: 'Mitochondrial DNA duplication', textVi: 'Nhân đôi DNA ti thể' },
            { id: 'd', text: 'Degradation of amino acids in lysosomes', textVi: 'Phân hủy amino acid trong lysosome' }
          ],
          correctOptionId: 'a',
          explanation: 'Structural rearrangements occur when physical chromosomes break and the cellular repair machinery ligates pieces in altered orders or orientations.'
        },
        {
          id: 'q2',
          question: 'A chromosome segment moves to a completely different non-homologous chromosome. What mutation is this?',
          questionVi: 'Một đoạn nhiễm sắc thể chuyển sang một nhiễm sắc thể không tương đồng khác. Đây là dạng đột biến nào?',
          options: [
            { id: 'a', text: 'Inversion', textVi: 'Đảo đoạn' },
            { id: 'b', text: 'Normal crossing over', textVi: 'Trao đổi chéo bình thường' },
            { id: 'c', text: 'Translocation', textVi: 'Chuyển đoạn' },
            { id: 'd', text: 'Point substitution', textVi: 'Thay thế điểm' }
          ],
          correctOptionId: 'c',
          explanation: 'Transfer of chromosomal segments between non-homologous chromosomes is defined as a translocation.'
        },
        {
          id: 'q3',
          question: 'What gamete proportions are produced when a chromosome pair undergoes nondisjunction in Meiosis I?',
          questionVi: 'Tỉ lệ giao tử nào được tạo ra khi một cặp nhiễm sắc thể không phân li trong giảm phân I?',
          options: [
            { id: 'a', text: '50% normal gametes (n), 25% (n + 1), 25% (n − 1)', textVi: '50% giao tử bình thường (n), 25% (n + 1), 25% (n − 1)' },
            { id: 'b', text: '100% abnormal gametes (50% with n + 1 and 50% with n − 1)', textVi: '100% giao tử bất thường (50% n + 1 và 50% n − 1)' },
            { id: 'c', text: '100% normal diploid gametes (2n)', textVi: '100% giao tử lưỡng bội bình thường (2n)' },
            { id: 'd', text: 'Only non-viable gametes without nuclei', textVi: 'Chỉ tạo các giao tử không nhân bị tiêu biến' }
          ],
          correctOptionId: 'b',
          explanation: 'Failure of homologous pair separation in Meiosis I ensures both homologs enter one secondary spermatocyte/oocyte, producing two n + 1 and two n − 1 gametes (100% abnormal).'
        },
        {
          id: 'q4',
          question: 'What is the chromosomal constitution of an individual with Turner syndrome?',
          questionVi: 'Bộ nhiễm sắc thể của người mắc hội chứng Turner có đặc điểm gì?',
          options: [
            { id: 'a', text: 'Trisomy of chromosome 21: 47,XX,+21', textVi: 'Thể ba nhiễm sắc thể 21: 47,XX,+21' },
            { id: 'b', text: 'Triploid genome: 69,XXX (3n)', textVi: 'Bộ gene tam bội: 69,XXX (3n)' },
            { id: 'c', text: 'Klinefelter syndrome: 47,XXY', textVi: 'Hội chứng Klinefelter: 47,XXY' },
            { id: 'd', text: 'Monosomy of the X chromosome: 45,XO (2n − 1)', textVi: 'Thể một nhiễm sắc thể X: 45,XO (2n − 1)' }
          ],
          correctOptionId: 'd',
          explanation: 'Turner syndrome is a sex-chromosome monosomy where the female individual possesses only one X chromosome (45,XO).'
        },
        {
          id: 'q5',
          question: 'How does colchicine induce polyploidy in agricultural plant breeding?',
          questionVi: 'Colchicine gây đột biến đa bội trong chọn giống cây trồng theo cơ chế nào?',
          options: [
            { id: 'a', text: 'It mutates the promoter of every gene simultaneously', textVi: 'Gây đột biến promoter của mọi gene cùng lúc' },
            { id: 'b', text: 'It prevents mitotic spindle formation, allowing chromosomes to replicate without segregating', textVi: 'Ức chế hình thành thoi vô sắc, làm nhiễm sắc thể nhân đôi nhưng không phân li' },
            { id: 'c', text: 'It cuts all chromosomes into fragments', textVi: 'Cắt đứt tất cả nhiễm sắc thể thành mảnh nhỏ' },
            { id: 'd', text: 'It forces gametes to fertilize backwards', textVi: 'Buộc các giao tử thụ tinh ngược' }
          ],
          correctOptionId: 'b',
          explanation: 'Colchicine binds tubulin to block spindle assembly, so duplicated sister chromatids stay in the same cell, doubling the chromosome number.'
        }
      ]
    },

    routes: {
      discover: '#/chromosome-mutation/discover',
      biolexicon: '#/chromosome-mutation/biolexicon',
      structural: '#/chromosome-mutation/structural',
      numerical: '#/chromosome-mutation/numerical',
      visualLab: '#/chromosome-mutation/visual-lab',
      practice: '#/chromosome-mutation/practice',
      practiceResult: '#/chromosome-mutation/practice-result',
      explain: '#/chromosome-mutation/explain',
      checkReflect: '#/chromosome-mutation/check-reflect',
      progress: '#/my-progress/chromosome-mutation'
    },

    compatibility: {
      storageKey: 'biobridge-chromosome-mutation-state',
      legacyStorageKey: 'biobridge-chromosome-mutation-state',
      routePrefix: '#/chromosome-mutation'
    }
  };

  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_CHROMOSOME_MUTATION = TOPIC_PACKAGE;
    if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
      window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
    }
  }
})();
