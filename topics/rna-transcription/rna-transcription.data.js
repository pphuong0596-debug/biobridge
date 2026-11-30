// ==========================================================================
// BIOBRIDGE — STEP 27E33
// TOPIC 2: RNA & TRANSCRIPTION (RNA và quá trình phiên mã)
// Topic ID: rna-transcription | Grade 12 | Molecular Genetics
// Canonical 8-Stage Architecture | Isolated State | Science Lock Compliant
// ==========================================================================

(function() {
  'use strict';

  var BIOLEXICON_TERMS = [
    {
      id: 'rna',
      term: 'RNA',
      termVi: 'RNA (Ribonucleic acid)',
      phonetics: '/ˌɑːr.enˈeɪ/',
      slowParts: ['R', 'N', 'A'],
      definition: 'A single-stranded nucleic acid composed of ribonucleotides containing ribose sugar and the bases A, U, G, and C, playing vital roles in gene expression and cellular regulation.',
      definitionVi: 'Axit nucleic mạch đơn cấu tạo từ các ribonucleotide chứa đường ribose và các base A, U, G, C; giữ vai trò trung tâm trong biểu hiện gene và chức năng tế bào.',
      exampleEn: 'Unlike double-stranded DNA, RNA molecules can fold into complex 3D structures and serve diverse catalytic and informational roles.',
      exampleVi: 'Khác với DNA xoắn kép, phân tử RNA có thể gấp cuộn tạo các cấu trúc 3D phức tạp và thực hiện nhiều vai trò thông tin cũng như xúc tác.',
      misconceptionNote: 'RNA is NOT just a passive temporary copy; various RNA types have active catalytic, structural, and regulatory functions.',
      misconceptionNoteVi: 'RNA không chỉ là bản sao chép thụ động tạm thời; nhiều loại RNA có chức năng xúc tác, cấu trúc và điều hòa tích cực.',
      relatedTerms: ['Ribonucleotide', 'DNA', 'Transcription'],
      visualKey: 'rna'
    },
    {
      id: 'ribonucleotide',
      term: 'Ribonucleotide',
      termVi: 'Ribonucleotide',
      phonetics: '/ˌraɪ.boʊˈnuː.kli.ə.taɪd/',
      slowParts: ['ri', 'bo', 'nu', 'cle', 'o', 'tide'],
      definition: 'The fundamental monomer of RNA, consisting of a ribose pentose sugar, a nitrogenous base (A, U, G, or C), and a phosphate group.',
      definitionVi: 'Đơn phân cấu tạo nên RNA, gồm một phân tử đường 5C ribose, một gốc phosphate và một base có nitơ (A, U, G hoặc C).',
      exampleEn: 'RNA polymerase links free ribonucleotide triphosphates together to build an RNA strand.',
      exampleVi: 'RNA polymerase gắn các ribonucleotide tự do lại với nhau bằng liên kết cộng hóa trị để kéo dài chuỗi RNA.',
      misconceptionNote: 'Ribonucleotides contain ribose (with an -OH group at the 2′ carbon), unlike deoxyribonucleotides which lack oxygen at 2′.',
      misconceptionNoteVi: 'Ribonucleotide chứa đường ribose (có nhóm -OH ở vị trí carbon 2′), khác với deoxyribonucleotide bị mất nguyên tử oxy ở vị trí 2′.',
      relatedTerms: ['Ribose', 'RNA', 'Uracil'],
      visualKey: 'ribonucleotide'
    },
    {
      id: 'ribose',
      term: 'Ribose',
      termVi: 'Đường Ribose',
      phonetics: '/ˈraɪ.boʊs/',
      slowParts: ['ri', 'bose'],
      definition: 'A 5-carbon pentose sugar (C5H10O5) present in the backbone of RNA nucleotides, bearing a hydroxyl (-OH) group on its 2′ carbon atom.',
      definitionVi: 'Đường 5C pentose (C5H10O5) trong khung phân tử nucleotide của RNA, có một nhóm hydroxyl (-OH) ở vị trí carbon số 2′.',
      exampleEn: 'The presence of the 2′-OH group makes ribose and RNA chemically more reactive than deoxyribose and DNA.',
      exampleVi: 'Sự hiện diện của nhóm 2′-OH khiến đường ribose và phân tử RNA có hoạt tính hóa học cao hơn deoxyribose và DNA.',
      misconceptionNote: 'Do not confuse ribose (C5H10O5) with deoxyribose (C5H10O4); the extra oxygen at carbon 2′ is the defining chemical distinction.',
      misconceptionNoteVi: 'Không nhầm ribose (C5H10O5) với deoxyribose (C5H10O4); phân tử ribose có thêm một nguyên tử oxy ở vị trí carbon 2′.',
      relatedTerms: ['Ribonucleotide', 'DNA', 'RNA'],
      visualKey: 'ribose'
    },
    {
      id: 'uracil',
      term: 'Uracil',
      termVi: 'Uracil (U)',
      phonetics: '/ˈjʊə.rə.sɪl/',
      slowParts: ['u', 'ra', 'cil'],
      definition: 'A pyrimidine nitrogenous base unique to RNA, which replaces thymine and pairs with adenine (A) via two hydrogen bonds during transcription.',
      definitionVi: 'Base pyrimidine đặc trưng của RNA, thay thế cho thymine và liên kết bổ sung với adenine (A) qua 2 liên kết hydrogen trong phiên mã.',
      exampleEn: 'During RNA synthesis, RNA polymerase incorporates uracil whenever an adenine base occurs on the DNA template strand.',
      exampleVi: 'Trong quá trình tổng hợp RNA, RNA polymerase sẽ gắn uracil đối diện với adenine trên mạch khuôn DNA.',
      misconceptionNote: 'Uracil is characteristic of RNA, while thymine is characteristic of DNA. Uracil lacks the methyl group present on thymine.',
      misconceptionNoteVi: 'Uracil đặc trưng cho RNA, còn thymine đặc trưng cho DNA. Uracil không có nhóm methyl (-CH3) như ở phân tử thymine.',
      relatedTerms: ['Ribonucleotide', 'Complementary Base Pairing', 'RNA'],
      visualKey: 'uracil'
    },
    {
      id: 'mrna',
      term: 'Messenger RNA (mRNA)',
      termVi: 'mRNA (RNA thông tin)',
      phonetics: '/ˈmes.ɪn.dʒɚ ˌɑːr.enˈeɪ/',
      slowParts: ['mes', 'sen', 'ger', 'R', 'N', 'A'],
      definition: 'A single-stranded RNA molecule transcribed from a protein-coding gene that carries genetic instructions from nuclear DNA to ribosomes.',
      definitionVi: 'Phân tử RNA mạch đơn được phiên mã từ gene mã hóa protein, có chức năng truyền đạt thông tin di truyền từ DNA trong nhân tới ribosome.',
      exampleEn: 'The linear nucleotide sequence of mRNA serves directly as the template for polypeptide chain synthesis.',
      exampleVi: 'Trình tự nucleotide mạch thẳng trên mRNA làm khuôn trực tiếp để tổng hợp chuỗi polypeptide.',
      misconceptionNote: 'mRNA does not stay permanently in the cell; it is translated and subsequently degraded in a regulated turnover.',
      misconceptionNoteVi: 'mRNA không tồn tại vĩnh viễn trong tế bào; sau khi hoàn thành dịch mã, nó sẽ bị phân hủy bởi các enzyme nội bào.',
      relatedTerms: ['Transcription', 'tRNA', 'rRNA'],
      visualKey: 'mrna'
    },
    {
      id: 'trna',
      term: 'Transfer RNA (tRNA)',
      termVi: 'tRNA (RNA vận chuyển)',
      phonetics: '/ˈtræns.fɚ ˌɑːr.enˈeɪ/',
      slowParts: ['trans', 'fer', 'R', 'N', 'A'],
      definition: 'A small, folded RNA molecule that transports specific amino acids to ribosomes and recognizes mRNA codons via its complementary anticodon triplet.',
      definitionVi: 'Phân tử RNA nhỏ gấp cuộn có chức năng vận chuyển amino acid đặc hiệu tới ribosome và khớp mã với codon trên mRNA nhờ bộ ba đối mã (anticodon).',
      exampleEn: 'tRNA folds into a characteristic cloverleaf 2D shape and a compact L-shaped 3D structure stabilized by internal hydrogen bonds.',
      exampleVi: 'tRNA gấp cuộn thành dạng chẻ ba lá (2D) và khối chữ L (3D) được duy trì nhờ các liên kết hydrogen nội phân tử.',
      misconceptionNote: 'tRNA has internal double-stranded regions formed by base pairing within its own single strand, but it remains a single polynucleotide chain.',
      misconceptionNoteVi: 'tRNA có các đoạn liên kết hydro nội bộ tạo các thùy tròn, nhưng bản chất vẫn là một chuỗi polynucleotide đơn.',
      relatedTerms: ['mRNA', 'rRNA', 'Ribonucleotide'],
      visualKey: 'trna'
    },
    {
      id: 'rrna',
      term: 'Ribosomal RNA (rRNA)',
      termVi: 'rRNA (RNA ribosome)',
      phonetics: '/ˌraɪ.bəˈsoʊ.məl ˌɑːr.enˈeɪ/',
      slowParts: ['ri', 'bo', 'so', 'mal', 'R', 'N', 'A'],
      definition: 'The most abundant RNA type in cells, which combines with proteins to construct ribosomal subunits and catalyzes peptide bond formation as a ribozyme.',
      definitionVi: 'Loại RNA chiếm tỷ lệ lớn nhất trong tế bào, liên kết với protein để tạo nên cấu trúc ribosome và trực tiếp xúc tác hình thành liên kết peptide (ribozyme).',
      exampleEn: 'rRNA provides not only structural scaffolding for the ribosome but also catalytic peptidyl transferase activity.',
      exampleVi: 'rRNA không chỉ là bộ khung cấu trúc của ribosome mà còn đóng vai trò xúc tác sinh học (ribozyme) hình thành liên kết peptide.',
      misconceptionNote: 'rRNA is NOT merely structural; it is the catalytic core of the ribosome responsible for peptide bond formation.',
      misconceptionNoteVi: 'rRNA không đơn thuần chỉ đóng vai trò khung cấu trúc thụ động; chính rRNA là trung tâm xúc tác phản ứng tạo liên kết peptide.',
      relatedTerms: ['mRNA', 'tRNA', 'RNA'],
      visualKey: 'rrna'
    },
    {
      id: 'transcription',
      term: 'Transcription',
      termVi: 'Quá trình Phiên mã',
      phonetics: '/trænˈskrɪp.ʃən/',
      slowParts: ['tran', 'scrip', 'tion'],
      definition: 'The enzymatic synthesis of an RNA molecule from a DNA template strand, catalyzed by RNA polymerase following complementary base-pairing rules.',
      definitionVi: 'Quá trình tổng hợp phân tử RNA từ mạch khuôn DNA, được xúc tác bởi enzyme RNA polymerase theo nguyên tắc bổ sung.',
      exampleEn: 'Transcription is the first fundamental step in gene expression, converting genetic instructions from DNA into RNA transcripts.',
      exampleVi: 'Phiên mã là bước đầu tiên trong biểu hiện gene, chuyển đổi thông tin di truyền từ DNA thành các bản phiên mã RNA.',
      misconceptionNote: 'Transcription is NOT DNA replication; it copies only specific genes, uses ribonucleotides, produces RNA, and requires no primer.',
      misconceptionNoteVi: 'Phiên mã không phải là tái bản DNA; phiên mã chỉ sao chép từng gene riêng lẻ, tạo RNA, dùng ribonucleotide và không cần đoạn mồi.',
      relatedTerms: ['RNA Polymerase', 'Template Strand', 'Transcript'],
      visualKey: 'transcription'
    },
    {
      id: 'rnaPolymerase',
      term: 'RNA Polymerase',
      termVi: 'Enzyme RNA Polymerase',
      phonetics: '/ˌɑːr.enˈeɪ pəˈlɪm.ə.reɪs/',
      slowParts: ['R', 'N', 'A', 'po', 'lym', 'er', 'ase'],
      definition: 'The primary enzyme of transcription that unwinds local DNA, reads the template strand 3′ to 5′, and synthesizes an RNA strand 5′ to 3′ without needing a primer.',
      definitionVi: 'Enzyme chính của quá trình phiên mã, làm tháo xoắn cục bộ DNA, đọc mạch khuôn theo chiều 3′ → 5′ và tổng hợp mạch RNA theo chiều 5′ → 3′ mà không cần mồi.',
      exampleEn: 'Unlike DNA polymerase, RNA polymerase can initiate synthesis de novo without requiring an existing 3′-OH primer.',
      exampleVi: 'Khác với DNA polymerase, RNA polymerase có thể tự khởi đầu tổng hợp chuỗi polynucleotide mới mà không cần đoạn mồi có sẵn đầu 3′-OH.',
      misconceptionNote: 'RNA polymerase synthesizes RNA only in the 5′ → 3′ direction while reading the DNA template in the 3′ → 5′ direction.',
      misconceptionNoteVi: 'RNA polymerase chỉ tổng hợp RNA theo chiều 5′ → 3′ bằng cách di chuyển đọc mạch khuôn theo chiều 3′ → 5′.',
      relatedTerms: ['Transcription', 'Promoter', 'Template Strand'],
      visualKey: 'rnaPolymerase'
    },
    {
      id: 'templateStrand',
      term: 'Template Strand',
      termVi: 'Mạch khuôn (Mạch gốc 3′ → 5′)',
      phonetics: '/ˈtem.plət strænd/',
      slowParts: ['tem', 'plate', 'strand'],
      definition: 'The specific DNA strand (oriented 3′ → 5′ relative to transcription) that RNA polymerase reads to synthesize a complementary RNA molecule.',
      definitionVi: 'Mạch đơn của phân tử DNA (có chiều 3′ → 5′ so với hướng phiên mã) được RNA polymerase đọc để tổng hợp nên phân tử RNA bổ sung.',
      exampleEn: 'The nucleotide sequence of the RNA transcript is complementary and antiparallel to the template strand.',
      exampleVi: 'Trình tự nucleotide của bản phiên mã RNA có tính chất bổ sung và đối song song với mạch khuôn DNA.',
      misconceptionNote: 'Only one DNA strand serves as the template for any given gene during transcription, not both strands simultaneously.',
      misconceptionNoteVi: 'Đối với mỗi gene nhất định, chỉ có MỘT trong hai mạch của DNA làm mạch khuôn trong phiên mã, không phải cả hai mạch.',
      relatedTerms: ['Coding Strand', 'RNA Polymerase', 'Transcription'],
      visualKey: 'templateStrand'
    },
    {
      id: 'codingStrand',
      term: 'Coding Strand',
      termVi: 'Mạch mã hóa (Mạch bổ sung 5′ → 3′)',
      phonetics: '/ˈkoʊ.dɪŋ strænd/',
      slowParts: ['cod', 'ing', 'strand'],
      definition: 'The non-template DNA strand (oriented 5′ → 3′) whose sequence matches the RNA transcript exactly, except that thymine (T) in DNA corresponds to uracil (U) in RNA.',
      definitionVi: 'Mạch DNA không làm khuôn (chiều 5′ → 3′) có trình tự nucleotide giống hệt bản phiên mã RNA, ngoại trừ thymine (T) trên DNA được thay bằng uracil (U) trên RNA.',
      exampleEn: 'Scientists often write out a gene sequence using the coding strand because it directly reflects the sequence of the resulting mRNA.',
      exampleVi: 'Các nhà khoa học thường viết trình tự gene theo mạch mã hóa vì nó phản ánh trực tiếp trình tự của phân tử mRNA được tạo ra.',
      misconceptionNote: 'The coding strand is NOT read by RNA polymerase; it is called "coding" simply because its sequence matches the mRNA code.',
      misconceptionNoteVi: 'Mạch mã hóa KHÔNG phải là mạch được enzyme đọc; nó được gọi là "mã hóa" chỉ vì trình tự của nó trùng khớp với trình tự mRNA.',
      relatedTerms: ['Template Strand', 'Transcription', 'Transcript'],
      visualKey: 'codingStrand'
    },
    {
      id: 'promoter',
      term: 'Promoter',
      termVi: 'Vùng khởi động (Promoter)',
      phonetics: '/prəˈmoʊ.t̬ɚ/',
      slowParts: ['pro', 'mot', 'er'],
      definition: 'A specific DNA sequence in the regulatory region located upstream of a gene where RNA polymerase binds to initiate transcription accurately.',
      definitionVi: 'Trình tự nucleotide đặc hiệu nằm ở vùng điều hòa đầu gene, là vị trí để RNA polymerase nhận biết và liên kết khởi động phiên mã.',
      exampleEn: 'Mutations inside the promoter sequence can decrease or prevent RNA polymerase binding, shutting down transcription of that gene.',
      exampleVi: 'Đột biến trong trình tự promoter có thể làm giảm hoặc mất khả năng bám của RNA polymerase, ngăn cản phiên mã gene.',
      misconceptionNote: 'The promoter directs where transcription begins, but the promoter sequence itself is generally not transcribed into RNA.',
      misconceptionNoteVi: 'Promoter là tín hiệu định hướng điểm bắt đầu, bản thân trình tự promoter phần lớn không được phiên mã vào RNA.',
      relatedTerms: ['RNA Polymerase', 'Transcription', 'Regulatory Region'],
      visualKey: 'promoter'
    },
    {
      id: 'transcript',
      term: 'Transcript',
      termVi: 'Bản phiên mã (RNA Transcript)',
      phonetics: '/ˈtræn.skrɪpt/',
      slowParts: ['tran', 'script'],
      definition: 'The newly synthesized single-stranded RNA molecule produced by RNA polymerase from a DNA template strand during transcription.',
      definitionVi: 'Phân tử RNA mạch đơn mới được tổng hợp bởi RNA polymerase từ mạch khuôn DNA trong quá trình phiên mã.',
      exampleEn: 'In prokaryotes, the primary transcript is immediately functional, whereas in eukaryotes it undergoes splicing and end-modifications.',
      exampleVi: 'Ở sinh vật nhân sơ, bản phiên mã có thể được sử dụng ngay, trong khi ở nhân thực nó trải qua quá trình hoàn thiện và cắt nối.',
      misconceptionNote: 'A transcript is composed of RNA (containing ribose and uracil), not DNA.',
      misconceptionNoteVi: 'Bản phiên mã cấu tạo từ phân tử RNA (chứa đường ribose và uracil), không phải là phân tử DNA.',
      relatedTerms: ['Transcription', 'mRNA', 'RNA Polymerase'],
      visualKey: 'transcript'
    },
    {
      id: 'complementaryBasePairing',
      term: 'Complementary Base Pairing',
      termVi: 'Nguyên tắc bổ sung trong phiên mã',
      phonetics: '/ˌkɑːm.pləˈmen.t̬ɚ.i beɪs ˈper.ɪŋ/',
      slowParts: ['com', 'ple', 'men', 'ta', 'ry', 'base', 'pair', 'ing'],
      definition: 'The chemical rule dictating nucleotide alignment during transcription: DNA adenine pairs with RNA uracil (A-U), and DNA guanine pairs with RNA cytosine (G-C).',
      definitionVi: 'Quy tắc ghép cặp đặc hiệu giữa các nucleotide trong phiên mã: A trên mạch khuôn gắn với U tự do (A-U), T gắn với A, G gắn với C, C gắn với G.',
      exampleEn: 'Complementary pairing ensures that genetic information encoded in the DNA template is faithfully copied into the RNA sequence.',
      exampleVi: 'Nguyên tắc bổ sung đảm bảo thông tin di truyền mã hóa trên mạch khuôn DNA được truyền đạt chính xác vào phân tử RNA.',
      misconceptionNote: 'In transcription, DNA Adenine (A) pairs with Uracil (U) in RNA, NOT with Thymine (T).',
      misconceptionNoteVi: 'Trong phiên mã, Adenine trên mạch khuôn DNA liên kết với Uracil (U) của môi trường, KHÔNG PHẢI liên kết với Thymine.',
      relatedTerms: ['Transcription', 'Uracil', 'Template Strand'],
      visualKey: 'complementaryBasePairing'
    },
    {
      id: 'reverseTranscription',
      term: 'Reverse Transcription',
      termVi: 'Phiên mã ngược',
      phonetics: '/rɪˈvɝːs trænˈskrɪp.ʃən/',
      slowParts: ['re', 'verse', 'tran', 'scrip', 'tion'],
      definition: 'The enzymatic process by which genetic information is copied from an RNA template into complementary DNA (cDNA), reversing the classical direction of information flow.',
      definitionVi: 'Quá trình tổng hợp phân tử DNA bổ sung (cDNA) từ mạch khuôn RNA nhờ enzyme phiên mã ngược, đi ngược chiều dòng thông tin kinh điển.',
      exampleEn: 'Retroviruses such as HIV rely on reverse transcription to integrate their RNA genomes into host chromosomal DNA.',
      exampleVi: 'Các virus retrovirus như HIV sử dụng phiên mã ngược để chuyển đổi hệ gene RNA thành DNA cài xen vào hệ gene tế bào chủ.',
      misconceptionNote: 'Reverse transcription is NOT a backward physical movement of transcription; it is an entirely distinct process synthesizing DNA from RNA.',
      misconceptionNoteVi: 'Phiên mã ngược không phải là quá trình phiên mã "chạy lùi" đơn giản; đây là phản ứng enzyme riêng biệt tổng hợp DNA từ khuôn RNA.',
      relatedTerms: ['Reverse Transcriptase', 'Transcription', 'RNA'],
      visualKey: 'reverseTranscription'
    },
    {
      id: 'reverseTranscriptase',
      term: 'Reverse Transcriptase',
      termVi: 'Enzyme Phiên mã ngược',
      phonetics: '/rɪˈvɝːs trænˈskrɪp.teɪs/',
      slowParts: ['re', 'verse', 'tran', 'scrip', 'tase'],
      definition: 'An RNA-dependent DNA polymerase enzyme that synthesizes a complementary DNA strand using an RNA molecule as a template.',
      definitionVi: 'Enzyme DNA polymerase phụ thuộc RNA có khả năng tổng hợp mạch đơn DNA bổ sung dựa trên khuôn mẫu phân tử RNA.',
      exampleEn: 'Molecular biologists utilize purified reverse transcriptase in RT-PCR to detect and quantify specific RNA viruses and mRNA transcripts.',
      exampleVi: 'Kỹ thuật RT-PCR trong sinh học phân tử sử dụng reverse transcriptase để phát hiện và đo lường virus RNA hoặc biểu hiện gene.',
      misconceptionNote: 'Reverse transcriptase synthesizes DNA from an RNA template; it does not synthesize RNA.',
      misconceptionNoteVi: 'Enzyme phiên mã ngược tổng hợp DNA từ khuôn mẫu RNA; nó không phải là enzyme tổng hợp RNA.',
      relatedTerms: ['Reverse Transcription', 'RNA Polymerase', 'Transcription'],
      visualKey: 'reverseTranscriptase'
    }
  ];

  // Language Frames for RNA & Transcription BioLexicon
  var BIOLEXICON_LANGUAGE_FRAMES = {
    rna: { frame: '______ is typically single-stranded and contains ______ instead of thymine.', example: 'RNA is typically single-stranded and contains uracil instead of thymine.', morphology: 'Ribonucleic acid — macromolecule with diverse informational and catalytic roles.', related: ['ribonucleotide', 'transcription', 'uracil'] },
    ribonucleotide: { frame: 'A ______ consists of a ribose sugar, a phosphate group, and a ______.', example: 'A ribonucleotide consists of a ribose sugar, a phosphate group, and a nitrogenous base.', morphology: 'Monomer of RNA carrying 2′-OH on its ribose ring.', related: ['ribose', 'rna', 'uracil'] },
    ribose: { frame: '______ is the 5-carbon sugar in RNA that has an ______ at carbon 2′.', example: 'Ribose is the 5-carbon sugar in RNA that has an -OH group at carbon 2′.', morphology: 'Pentose sugar distinguishing RNA from deoxyribose in DNA.', related: ['ribonucleotide', 'rna', 'mrna'] },
    uracil: { frame: '______ pairs with adenine (A) via ______ hydrogen bonds during transcription.', example: 'Uracil pairs with adenine (A) via two hydrogen bonds during transcription.', morphology: 'Pyrimidine base unique to RNA replacing thymine.', related: ['ribonucleotide', 'complementaryBasePairing', 'rna'] },
    mrna: { frame: 'The role of ______ is to carry genetic information from DNA to the ______.', example: 'The role of mRNA is to carry genetic information from DNA to the ribosome.', morphology: 'Messenger RNA — encodes amino-acid sequence for translation.', related: ['transcription', 'trna', 'rrna'] },
    trna: { frame: '______ transports specific ______ to the ribosome and pairs via its anticodon.', example: 'tRNA transports specific amino acids to the ribosome and pairs via its anticodon.', morphology: 'Transfer RNA — cloverleaf 2D structure, carries CCA-3′ amino acid.', related: ['mrna', 'rrna', 'ribonucleotide'] },
    rrna: { frame: '______ forms the structural and ______ core of the ribosome.', example: 'rRNA forms the structural and catalytic core of the ribosome.', morphology: 'Ribosomal RNA — acts as a ribozyme to form peptide bonds.', related: ['mrna', 'trna', 'rna'] },
    transcription: { frame: '______ is the synthesis of ______ using a DNA template.', example: 'Transcription is the synthesis of RNA using a DNA template.', morphology: 'DNA -> RNA genetic information transfer.', related: ['rnaPolymerase', 'templateStrand', 'transcript'] },
    rnaPolymerase: { frame: 'The enzyme ______ reads the template strand ______ and synthesizes RNA ______.', example: 'The enzyme RNA polymerase reads the template strand 3′ to 5′ and synthesizes RNA 5′ to 3′.', morphology: 'Primary transcription enzyme that needs no primer.', related: ['transcription', 'promoter', 'templateStrand'] },
    templateStrand: { frame: 'The ______ is oriented ______ and guides complementary RNA synthesis.', example: 'The template strand is oriented 3′ to 5′ and guides complementary RNA synthesis.', morphology: 'Antisense DNA strand read by RNA polymerase.', related: ['codingStrand', 'rnaPolymerase', 'transcript'] },
    codingStrand: { frame: 'The ______ is oriented ______ and has the same sequence as the RNA (with T instead of U).', example: 'The coding strand is oriented 5′ to 3′ and has the same sequence as the RNA (with T instead of U).', morphology: 'Sense DNA strand not transcribed by RNA polymerase.', related: ['templateStrand', 'transcript', 'transcription'] },
    promoter: { frame: 'The ______ is a specific DNA sequence where ______ binds to initiate transcription.', example: 'The promoter is a specific DNA sequence where RNA polymerase binds to initiate transcription.', morphology: 'Transcription start signal located upstream.', related: ['rnaPolymerase', 'transcription', 'templateStrand'] },
    transcript: { frame: 'The newly synthesized ______ is elongated in the ______ direction.', example: 'The newly synthesized transcript is elongated in the 5′ to 3′ direction.', morphology: 'Single-stranded RNA product of transcription.', related: ['rnaPolymerase', 'mrna', 'transcription'] },
    complementaryBasePairing: { frame: 'In transcription, ______ pairs with U (2 H-bonds) and ______ pairs with C (3 H-bonds).', example: 'In transcription, A pairs with U (2 H-bonds) and G pairs with C (3 H-bonds).', morphology: 'Rule governing accurate genetic information transfer.', related: ['uracil', 'transcription', 'rnaPolymerase'] },
    reverseTranscription: { frame: '______ is the process of synthesizing ______ from an RNA template.', example: 'Reverse transcription is the process of synthesizing cDNA from an RNA template.', morphology: 'RNA -> DNA backward information transfer.', related: ['reverseTranscriptase', 'transcription', 'rna'] },
    reverseTranscriptase: { frame: 'The enzyme ______ catalyzes DNA synthesis using ______ as a template.', example: 'The enzyme reverse transcriptase catalyzes DNA synthesis using RNA as a template.', morphology: 'RNA-dependent DNA polymerase.', related: ['reverseTranscription', 'rnaPolymerase', 'rna'] }
  };

  var BIOLEXICON_VI_SUPPORT = {};
  BIOLEXICON_TERMS.forEach(function(t) {
    t.vi = t.termVi;
    t.ipa = t.phonetics;
    t.simpleExplanation = t.exampleEn;
    BIOLEXICON_VI_SUPPORT[t.id] = t.definitionVi || t.exampleVi || t.misconceptionNoteVi || '';
  });

  var TOPIC_PACKAGE = {
    id: 'rna-transcription',
    title: 'RNA & Transcription',
    titleVi: 'RNA và quá trình phiên mã',
    storageKey: 'biobridge-rna-transcription-state',
    estimatedDurationMinutes: 35,
    metadata: {
      id: 'rna-transcription',
      title: 'RNA & Transcription',
      titleVi: 'RNA và quá trình phiên mã',
      grade: 12,
      subject: 'biology',
      domain: 'Molecular Genetics',
      domainVi: 'Di truyền phân tử',
      order: 3,
      status: 'active',
      estimatedMinutes: 35,
      coreTermCount: 16,
      totalStages: 8,
      storageKey: 'biobridge-rna-transcription-state'
    },

    overview: {
      tagline: 'Discover the chemical diversity of RNA, the molecular mechanism of transcription, and reverse transcription.',
      taglineVi: 'Khám phá sự đa dạng hóa học của RNA, cơ chế phân tử của quá trình phiên mã và hiện tượng phiên mã ngược.',
      description: 'Explore the fundamental chemical differences between DNA and RNA, master the specialized roles of mRNA, tRNA, and rRNA, step through the 3 phases of transcription by RNA polymerase, and uncover the mechanism of reverse transcription.',
      descriptionVi: 'Tìm hiểu sự khác biệt hóa học cốt lõi giữa DNA và RNA, nắm vững vai trò chuyên biệt của mRNA, tRNA, rRNA, theo dõi 3 giai đoạn phiên mã nhờ RNA polymerase và hiểu rõ bản chất phiên mã ngược.',
      keyQuestion: 'Why does a cell need RNA if genetic information is stored in DNA, and how does RNA polymerase transcribe DNA into an RNA transcript?',
      keyQuestionVi: 'Vì sao tế bào cần phân tử RNA khi thông tin di truyền đã được lưu trữ trong DNA, và enzyme RNA polymerase làm thế nào để phiên mã DNA thành RNA?'
    },

    goals: {
      biologyGoal: 'Distinguish DNA from RNA, compare the structures and roles of mRNA, tRNA, and rRNA, describe the initiation, elongation, and termination phases of transcription, apply complementary base pairing (A-U, T-A, G-C, C-G), and explain reverse transcription (RNA → DNA).',
      biologyGoalVi: 'Phân biệt DNA và RNA về thành phần và cấu trúc; phân biệt cấu tạo và vai trò của mRNA, tRNA, rRNA; mô tả 3 giai đoạn của phiên mã; vận dụng nguyên tắc bổ sung phiên mã (A-U, T-A, G-C, C-G) và giải thích bản chất phiên mã ngược (RNA → DNA).',
      languageGoal: 'Accurately use core scientific terminology in English and Vietnamese: ribonucleotide, uracil, ribose, messenger RNA, transfer RNA, ribosomal RNA, RNA polymerase, template strand, coding strand, transcription, and reverse transcriptase.',
      languageGoalVi: 'Sử dụng chính xác các thuật ngữ khoa học song ngữ Anh – Việt: ribonucleotide, uracil, ribose, mRNA, tRNA, rRNA, RNA polymerase, template strand (mạch khuôn), coding strand (mạch mã hóa), transcription (phiên mã) và reverse transcriptase (enzyme phiên mã ngược).'
    },

    stages: [
      {
        id: 'discover',
        order: 1,
        title: 'Discover',
        shortTitle: 'Discover',
        titleVi: 'Khám phá',
        subtitle: 'Pre-check & driving biological question',
        subtitleVi: 'Đánh giá ban đầu & Câu hỏi phát động',
        duration: 3,
        minutes: 3,
        durationMinutes: 3,
        timeEstimate: '3 min',
        cumulativeMinutes: 3,
        progressOnComplete: 9,
        route: '#/rna-transcription/discover'
      },
      {
        id: 'biolexicon',
        order: 2,
        title: 'BioLexicon',
        shortTitle: 'BioLexicon',
        titleVi: 'BioLexicon (Từ vựng cốt lõi)',
        subtitle: '16 core bilingual academic terms with audio',
        subtitleVi: '16 thuật ngữ học thuật song ngữ chuẩn phát âm',
        duration: 5,
        minutes: 5,
        durationMinutes: 5,
        timeEstimate: '5 min',
        cumulativeMinutes: 8,
        progressOnComplete: 24,
        route: '#/rna-transcription/biolexicon'
      },
      {
        id: 'dnaVsRna',
        order: 3,
        title: 'DNA vs RNA & Three Types of RNA',
        shortTitle: 'DNA vs RNA',
        titleVi: 'Phân biệt DNA, RNA và ba loại RNA chính',
        subtitle: 'Sugar, bases, single vs double strand, mRNA, tRNA, rRNA',
        subtitleVi: 'Đường, base, cấu trúc chuỗi và vai trò chuyên biệt của mRNA, tRNA, rRNA',
        duration: 5,
        minutes: 5,
        durationMinutes: 5,
        timeEstimate: '5 min',
        cumulativeMinutes: 13,
        progressOnComplete: 38,
        route: '#/rna-transcription/dna-vs-rna'
      },
      {
        id: 'transcriptionMechanisms',
        order: 4,
        title: 'Transcription & Reverse Transcription',
        shortTitle: 'Transcription',
        titleVi: 'Phiên mã và phiên mã ngược',
        subtitle: 'Initiation, elongation 5′→3′, template vs coding strand, reverse transcription',
        subtitleVi: 'Khởi đầu, kéo dài 5′→3′, mạch khuôn so với mạch mã hóa, phiên mã ngược',
        duration: 6,
        minutes: 6,
        durationMinutes: 6,
        timeEstimate: '6 min',
        cumulativeMinutes: 19,
        progressOnComplete: 53,
        route: '#/rna-transcription/transcription-reverse-transcription'
      },
      {
        id: 'visualLab',
        order: 5,
        title: 'Visual Lab',
        shortTitle: 'Visual Lab',
        titleVi: 'Phòng thí nghiệm ảo (Visual Lab)',
        subtitle: '6-mission interactive transcription & reverse transcription simulation',
        subtitleVi: 'Mô phỏng tương tác 6 nhiệm vụ: Tháo xoắn, gắn nucleotide bổ sung, kết thúc & phiên mã ngược',
        duration: 6,
        minutes: 6,
        durationMinutes: 6,
        timeEstimate: '6 min',
        cumulativeMinutes: 25,
        progressOnComplete: 71,
        route: '#/rna-transcription/visual-lab'
      },
      {
        id: 'practiceGames',
        order: 6,
        title: 'Practice & Games',
        shortTitle: 'Practice',
        titleVi: 'Luyện tập & Trò chơi',
        subtitle: '3 Core activities + 2 Challenges + 1 Adaptive review',
        subtitleVi: '3 bài luyện tập cốt lõi + 2 thử thách nâng cao + 1 ôn tập thích ứng',
        duration: 5,
        minutes: 5,
        durationMinutes: 5,
        timeEstimate: '5 min',
        cumulativeMinutes: 30,
        progressOnComplete: 83,
        route: '#/rna-transcription/practice'
      },
      {
        id: 'explain',
        order: 7,
        title: 'Explain',
        shortTitle: 'Explain',
        titleVi: 'Giải thích khoa học (Explain)',
        subtitle: 'Scientific writing & verbal synthesis',
        subtitleVi: 'Luyện viết và trình bày giải thích cơ chế khoa học',
        duration: 3,
        minutes: 3,
        durationMinutes: 3,
        timeEstimate: '3 min',
        cumulativeMinutes: 33,
        progressOnComplete: 94,
        route: '#/rna-transcription/explain'
      },
      {
        id: 'checkReflect',
        order: 8,
        title: 'Check & Reflect',
        shortTitle: 'Check & Reflect',
        titleVi: 'Kiểm tra & Suy ngẫm (Check & Reflect)',
        subtitle: '5 diagnostic questions & metacognitive reflection',
        subtitleVi: '5 câu hỏi trắc nghiệm đánh giá & tự lượng giá năng lực',
        duration: 2,
        minutes: 2,
        durationMinutes: 2,
        timeEstimate: '2 min',
        cumulativeMinutes: 35,
        progressOnComplete: 100,
        route: '#/rna-transcription/check-reflect'
      }
    ],

    discover: {
      title: 'RNA & Transcription: From DNA Blueprint to Working Transcripts',
      titleVi: 'RNA & Phiên mã: Từ bản thiết kế DNA đến bản sao làm việc',
      drivingQuestionEn: 'Why does a cell need RNA if genetic information is stored in DNA?',
      drivingQuestionVi: 'Vì sao tế bào vẫn cần RNA khi thông tin di truyền được lưu giữ trong DNA?',
      keyIdea: 'Transcription copies genetic instructions from a 3′→5′ DNA template into a complementary 5′→3′ RNA transcript.',
      keyIdeaVi: 'Phiên mã truyền đạt thông tin di truyền từ mạch khuôn DNA 3′→5′ thành bản sao RNA bổ sung 5′→3′.',
      scienceSentence: {
        prompt: 'RNA polymerase synthesizes RNA only in the 5′ → 3′ direction because [blank].',
        promptVi: 'RNA polymerase chỉ tổng hợp RNA theo chiều 5′ → 3′ bởi vì [khoảng trống].',
        example: 'free ribonucleotides can only be added to the free 3′-OH group.',
        exampleVi: 'các ribonucleotide tự do chỉ có thể được gắn vào đầu 3′-OH tự do'
      },
      startingPoint: {
        en: 'You already know the double-helix DNA structure. Next, build the vocabulary to explain how RNA polymerase synthesizes RNA from DNA templates.',
        vi: 'Bạn đã nắm được cấu trúc xoắn kép của DNA. Tiếp theo, hãy xây dựng vốn từ vựng để giải thích cách RNA polymerase tổng hợp RNA từ mạch khuôn DNA.'
      },
      learningProfileList: [
        { labelEn: 'RNA Structure', labelVi: 'Cấu trúc RNA', type: 'knowledge', status: 'Knowledge' },
        { labelEn: 'Transcription Stages', labelVi: 'Giai đoạn phiên mã', type: 'ready', status: 'Ready' },
        { labelEn: 'Reverse Transcription', labelVi: 'Phiên mã ngược', type: 'explore', status: 'Needs exploration' }
      ],
      contextEn: 'DNA is a stable permanent vault inside the nucleus (in eukaryotes). To express genes, the cell produces versatile RNA intermediates that can travel, fold into catalytic complexes, and deliver blueprints to protein synthesis factories.',
      contextVi: 'DNA là kho lưu trữ thông tin di truyền bền vững trong nhân tế bào. Để biểu hiện gene, tế bào tạo ra các phân tử RNA trung gian linh hoạt có thể di chuyển, gấp cuộn tạo bộ máy xúc tác và mang bản vẽ thiết kế đến nhà máy tổng hợp protein.',
      diagnosticQuestions: [
        {
          id: 'disc1',
          prompt: 'Which nucleic acid contains ribose and uses uracil (U) instead of thymine (T)?',
          promptEn: 'Which nucleic acid contains ribose and uses uracil (U) instead of thymine (T)?',
          promptVi: 'Loại acid nucleic nào chứa đường ribose và sử dụng uracil (U) thay cho thymine (T)?',
          options: [
            { id: 'opt_rna', text: 'RNA', textEn: 'RNA', textVi: 'RNA' },
            { id: 'opt_dna', text: 'DNA', textEn: 'DNA', textVi: 'DNA' },
            { id: 'opt_lipid', text: 'Phospholipid bilayer', textEn: 'Phospholipid bilayer', textVi: 'Lớp màng kép phospholipid' },
            { id: 'opt_prot', text: 'Protein', textEn: 'Protein', textVi: 'Protein' }
          ],
          correctOptionId: 'opt_rna',
          correctIndex: 0,
          explanation: 'RNA is distinguished by the pentose sugar ribose (with a 2′-OH group) and the pyrimidine base uracil (U) instead of thymine.',
          explanationVi: 'RNA được đặc trưng bởi đường ribose (có nhóm 2′-OH) và base pyrimidine uracil (U) thay cho thymine.'
        },
        {
          id: 'disc2',
          prompt: 'Which type of RNA carries the genetic message from DNA to the ribosome?',
          promptEn: 'Which type of RNA carries the genetic message from DNA to the ribosome?',
          promptVi: 'Loại RNA nào mang thông tin di truyền từ DNA đến ribosome?',
          options: [
            { id: 'opt_mrna', text: 'mRNA', textEn: 'mRNA', textVi: 'mRNA (RNA thông tin)' },
            { id: 'opt_trna', text: 'tRNA', textEn: 'tRNA', textVi: 'tRNA (RNA vận chuyển)' },
            { id: 'opt_rrna', text: 'rRNA', textEn: 'rRNA', textVi: 'rRNA (RNA ribosome)' },
            { id: 'opt_dnapol', text: 'DNA polymerase', textEn: 'DNA polymerase', textVi: 'DNA polymerase' }
          ],
          correctOptionId: 'opt_mrna',
          correctIndex: 0,
          explanation: 'Messenger RNA (mRNA) carries the transcribed codon sequence from the DNA template in the nucleus to ribosomes for translation.',
          explanationVi: 'RNA thông tin (mRNA) là phân tử trực tiếp mang thông tin di truyền (các codon) từ DNA đến ribosome để làm khuôn dịch mã.'
        },
        {
          id: 'disc3',
          prompt: 'Why does a cell need RNA if genetic information is stored in DNA?',
          promptEn: 'Why does a cell need RNA if genetic information is stored in DNA?',
          promptVi: 'Vì sao tế bào vẫn cần RNA dù thông tin di truyền được lưu trong DNA?',
          options: [
            { id: 'opt_stable', text: 'Because RNA stores long-term hereditary information more stably than DNA', textEn: 'Because RNA stores long-term hereditary information more stably than DNA', textVi: 'Vì RNA lưu trữ thông tin di truyền lâu dài bền vững hơn DNA' },
            { id: 'opt_work', text: 'Because RNA can act as a working intermediate and functional molecule in gene expression', textEn: 'Because RNA can act as a working intermediate and functional molecule in gene expression', textVi: 'Vì RNA đóng vai trò phân tử trung gian linh hoạt và phân tử chức năng trong biểu hiện gene' },
            { id: 'opt_rep', text: 'Because RNA replaces all proteins in the cell', textEn: 'Because RNA replaces all proteins in the cell', textVi: 'Vì RNA thay thế toàn bộ protein trong tế bào' },
            { id: 'opt_nodna', text: 'Because DNA cannot contain nucleotides', textEn: 'Because DNA cannot contain nucleotides', textVi: 'Vì DNA không thể chứa các nucleotide' }
          ],
          correctOptionId: 'opt_work',
          correctIndex: 1,
          explanation: 'DNA serves as the permanent master archive, while versatile RNA molecules serve as working messengers, adaptors, and catalysts to synthesize proteins safely in the cytoplasm.',
          explanationVi: 'DNA là bản thiết kế gốc được bảo vệ nghiêm ngặt trong nhân; các phân tử RNA đóng vai trò bản sao làm việc, chất vận chuyển và xúc tác giúp tổng hợp protein ngoài tế bào chất.'
        }
      ],
      questions: [
        {
          id: 'disc1',
          prompt: 'Which nucleic acid contains ribose and uses uracil (U) instead of thymine (T)?',
          promptEn: 'Which nucleic acid contains ribose and uses uracil (U) instead of thymine (T)?',
          promptVi: 'Loại acid nucleic nào chứa đường ribose và sử dụng uracil (U) thay cho thymine (T)?',
          options: [
            { id: 'opt_rna', text: 'RNA', textEn: 'RNA', textVi: 'RNA' },
            { id: 'opt_dna', text: 'DNA', textEn: 'DNA', textVi: 'DNA' },
            { id: 'opt_lipid', text: 'Phospholipid bilayer', textEn: 'Phospholipid bilayer', textVi: 'Lớp màng kép phospholipid' },
            { id: 'opt_prot', text: 'Protein', textEn: 'Protein', textVi: 'Protein' }
          ],
          correctOptionId: 'opt_rna',
          correctIndex: 0,
          explanation: 'RNA is distinguished by the pentose sugar ribose (with a 2′-OH group) and the pyrimidine base uracil (U) instead of thymine.',
          explanationVi: 'RNA được đặc trưng bởi đường ribose (có nhóm 2′-OH) và base pyrimidine uracil (U) thay cho thymine.'
        },
        {
          id: 'disc2',
          prompt: 'Which type of RNA carries the genetic message from DNA to the ribosome?',
          promptEn: 'Which type of RNA carries the genetic message from DNA to the ribosome?',
          promptVi: 'Loại RNA nào mang thông tin di truyền từ DNA đến ribosome?',
          options: [
            { id: 'opt_mrna', text: 'mRNA', textEn: 'mRNA', textVi: 'mRNA (RNA thông tin)' },
            { id: 'opt_trna', text: 'tRNA', textEn: 'tRNA', textVi: 'tRNA (RNA vận chuyển)' },
            { id: 'opt_rrna', text: 'rRNA', textEn: 'rRNA', textVi: 'rRNA (RNA ribosome)' },
            { id: 'opt_dnapol', text: 'DNA polymerase', textEn: 'DNA polymerase', textVi: 'DNA polymerase' }
          ],
          correctOptionId: 'opt_mrna',
          correctIndex: 0,
          explanation: 'Messenger RNA (mRNA) carries the transcribed codon sequence from the DNA template in the nucleus to ribosomes for translation.',
          explanationVi: 'RNA thông tin (mRNA) là phân tử trực tiếp mang thông tin di truyền (các codon) từ DNA đến ribosome để làm khuôn dịch mã.'
        },
        {
          id: 'disc3',
          prompt: 'Why does a cell need RNA if genetic information is stored in DNA?',
          promptEn: 'Why does a cell need RNA if genetic information is stored in DNA?',
          promptVi: 'Vì sao tế bào vẫn cần RNA dù thông tin di truyền được lưu trong DNA?',
          options: [
            { id: 'opt_stable', text: 'Because RNA stores long-term hereditary information more stably than DNA', textEn: 'Because RNA stores long-term hereditary information more stably than DNA', textVi: 'Vì RNA lưu trữ thông tin di truyền lâu dài bền vững hơn DNA' },
            { id: 'opt_work', text: 'Because RNA can act as a working intermediate and functional molecule in gene expression', textEn: 'Because RNA can act as a working intermediate and functional molecule in gene expression', textVi: 'Vì RNA đóng vai trò phân tử trung gian linh hoạt và phân tử chức năng trong biểu hiện gene' },
            { id: 'opt_rep', text: 'Because RNA replaces all proteins in the cell', textEn: 'Because RNA replaces all proteins in the cell', textVi: 'Vì RNA thay thế toàn bộ protein trong tế bào' },
            { id: 'opt_nodna', text: 'Because DNA cannot contain nucleotides', textEn: 'Because DNA cannot contain nucleotides', textVi: 'Vì DNA không thể chứa các nucleotide' }
          ],
          correctOptionId: 'opt_work',
          correctIndex: 1,
          explanation: 'DNA serves as the permanent master archive, while versatile RNA molecules serve as working messengers, adaptors, and catalysts to synthesize proteins safely in the cytoplasm.',
          explanationVi: 'DNA là bản thiết kế gốc được bảo vệ nghiêm ngặt trong nhân; các phân tử RNA đóng vai trò bản sao làm việc, chất vận chuyển và xúc tác giúp tổng hợp protein ngoài tế bào chất.'
        }
      ],
      learningProfile: {
        dimensions: [
          { id: 'dim-chem', labelEn: 'DNA vs RNA Chemistry', labelVi: 'Hóa học DNA & RNA', score: 0 },
          { id: 'dim-types', labelEn: 'RNA Functional Diversity', labelVi: 'Đa dạng chức năng RNA', score: 0 },
          { id: 'dim-mech', labelEn: 'Transcription Mechanism', labelVi: 'Cơ chế phiên mã', score: 0 }
        ]
      }
    },

    biolexicon: {
      title: 'Build Your RNA & Transcription Vocabulary',
      titleVi: 'Xây dựng vốn từ về RNA và phiên mã',
      terms: BIOLEXICON_TERMS,
      languageFrames: BIOLEXICON_LANGUAGE_FRAMES,
      viSupport: BIOLEXICON_VI_SUPPORT
    },

    dnaVsRna: {
      partA: {
        titleEn: 'Part A — Comparison of DNA and RNA',
        titleVi: 'Phần A — So sánh cấu tạo hóa học của DNA và RNA',
        summaryEn: 'DNA and RNA are both polymers of nucleotides, but they differ fundamentally in their pentose sugars, nitrogenous bases, typical strand architecture, and primary roles.',
        summaryVi: 'Cả DNA và RNA đều là đại phân tử cấu tạo từ các đơn vị nucleotide, nhưng khác biệt căn bản về loại đường 5C, các base có nitơ, cấu trúc mạch và vai trò sinh học.',
        pedagogicalConnectionEn: "RNA is chemically and structurally suited to act as a flexible working layer between long-term DNA storage and cellular gene-expression machinery.",
        pedagogicalConnectionVi: "RNA phù hợp về mặt hóa học và cấu trúc để đóng vai trò lớp phân tử làm việc linh hoạt giữa kho thông tin DNA dài hạn và bộ máy biểu hiện gene của tế bào.",
        comparisonRows: [
          {
            axisId: 'sugar',
            featureEn: 'Pentose Sugar',
            featureVi: 'Đường 5 carbon',
            dnaEn: 'Deoxyribose (C5H10O4) — lacking an oxygen atom at the 2′ carbon',
            dnaVi: 'Deoxyribose (C5H10O4) — thiếu một nguyên tử oxy ở vị trí C2′',
            rnaEn: 'Ribose (C5H10O5) — bearing an active hydroxyl (-OH) group at the 2′ carbon',
            rnaVi: 'Ribose (C5H10O5) — có nhóm hydroxyl (-OH) hoạt tính ở vị trí C2′'
          },
          {
            axisId: 'base',
            featureEn: 'Nitrogenous Bases',
            featureVi: 'Các base có nitơ',
            dnaEn: 'Adenine (A), Thymine (T), Guanine (G), Cytosine (C)',
            dnaVi: 'Adenine (A), Thymine (T), Guanine (G), Cytosine (C)',
            rnaEn: 'Adenine (A), Uracil (U), Guanine (G), Cytosine (C) — Uracil replaces Thymine',
            rnaVi: 'Adenine (A), Uracil (U), Guanine (G), Cytosine (C) — Uracil thay thế Thymine'
          },
          {
            axisId: 'structure',
            featureEn: 'Typical Structure',
            featureVi: 'Cấu trúc chuỗi điển hình',
            dnaEn: 'Double-stranded helix stabilized by complementary base pairing (A-T, G-C)',
            dnaVi: 'Chuỗi xoắn kép gồm 2 mạch đối song song liên kết bổ sung (A-T, G-C)',
            rnaEn: 'Single-stranded; flexible and can fold into complex 2D and 3D shapes via internal base pairing',
            rnaVi: 'Mạch đơn; linh hoạt và có thể gấp cuộn tạo cấu trúc 2D và 3D nhờ liên kết hydro nội bộ'
          },
          {
            axisId: 'role',
            featureEn: 'Functional Role',
            featureVi: 'Vai trò sinh học chính',
            dnaEn: 'Long-term permanent storage of complete genetic information across generations',
            dnaVi: 'Lưu trữ thông tin di truyền bền vững, ổn định và truyền đạt qua các thế hệ',
            rnaEn: 'Working molecule in gene expression: conveying blueprints, translating codons, and catalyzing reactions',
            rnaVi: 'Phân tử làm việc trong biểu hiện gene: truyền đạt bản sao mã, vận chuyển khớp mã và xúc tác phản ứng'
          }
        ],
        enrichmentNotes: [
          {
            id: 'stability',
            titleEn: 'Stability / Longevity',
            titleVi: 'Độ bền vững & Tuổi thọ phân tử',
            dnaEn: 'High chemical stability; permanent master archive persisting across generations.',
            dnaVi: 'Độ bền hóa học rất cao; kho lưu trữ bản thiết kế gốc vĩnh viễn qua các thế hệ tế bào.',
            rnaEn: 'Relatively unstable / short-lived; transient working molecules degraded after function.',
            rnaVi: 'Tương đối kém bền, thời gian tồn tại ngắn; là phân tử làm việc tạm thời và bị phân giải sau khi hoàn thành nhiệm vụ.'
          },
          {
            id: 'location',
            titleEn: 'Cellular Location / Typical Role',
            titleVi: 'Vị trí phân bố & Vai trò điển hình',
            dnaEn: 'Restricted mostly to the nucleus (in eukaryotes); permanent archive role.',
            dnaVi: 'Chủ yếu định vị trong nhân tế bào (ở sinh vật nhân thực); vai trò lưu trữ kho dữ liệu.',
            rnaEn: 'In eukaryotic cells, many RNAs are transcribed in the nucleus and function in the nucleus and/or cytoplasm. In prokaryotes, transcription occurs in the nucleoid/cytoplasmic region because there is no nucleus.',
            rnaVi: 'Ở tế bào nhân thực, nhiều RNA được phiên mã trong nhân và hoạt động trong nhân và/hoặc tế bào chất. Ở sinh vật nhân sơ không có nhân, phiên mã diễn ra trong vùng chứa DNA của tế bào chất.'
          }
        ]
      },

      partB: {
        titleEn: 'Part B — Three Primary Types of Cellular RNA',
        titleVi: 'Phần B — Ba loại RNA chính trong tế bào',
        summaryEn: 'Cells express three major functional classes of RNA: messenger RNA (mRNA), transfer RNA (tRNA), and ribosomal RNA (rRNA). Each exhibits specialized architecture tailored to its role. (Percentages represent typical approximate proportions in actively growing cells; values vary by cell type and organism.)',
        summaryVi: 'Tế bào biểu hiện 3 nhóm chức năng RNA chủ yếu: RNA thông tin (mRNA), RNA vận chuyển (tRNA) và RNA ribosome (rRNA). Mỗi loại có cấu trúc chuyên hóa cho vai trò riêng. (Tỉ lệ phần trăm là ước lượng điển hình ở tế bào sinh trưởng mạnh; thay đổi tùy loại tế bào và sinh vật.)',
        types: [
          {
            id: 'mrna',
            nameEn: 'Messenger RNA (mRNA)',
            nameVi: 'RNA thông tin (mRNA)',
            shortName: 'mRNA',
            taglineEn: 'Linear Message Carrier',
            taglineVi: 'Phân tử truyền đạt thông tin mã sao',
            structuralIdentityEn: 'Linear transcript carrying codons (triplet codes) read processively 5′ → 3′.',
            structuralIdentityVi: 'Chuỗi đơn dạng mạch thẳng mang các bộ ba mã sao (codon) đọc liên tục theo chiều 5′ → 3′.',
            primaryFunctionEn: 'Carries genetic message from DNA to ribosome for translation.',
            primaryFunctionVi: 'Trực tiếp mang thông tin di truyền từ gene trên DNA đến ribosome để làm khuôn dịch mã.',
            whyShapeFitsFunctionEn: 'Linear strand allows processive and unambiguous reading of successive codons by the ribosome without conformational hindrance.',
            whyShapeFitsFunctionVi: 'Cấu trúc mạch thẳng không gấp cuộn phức tạp giúp ribosome dễ dàng trượt qua và đọc chính xác tuần tự từng bộ ba codon.',
            percentage: '≈ 5% (Typical in active cells; varies by type)'
          },
          {
            id: 'trna',
            nameEn: 'Transfer RNA (tRNA)',
            nameVi: 'RNA vận chuyển (tRNA)',
            shortName: 'tRNA',
            taglineEn: 'Amino Acid Adaptor',
            taglineVi: 'Phân tử thích ứng vận chuyển amino acid',
            structuralIdentityEn: 'Folded adaptor with anticodon loop at one end and CCA-3′ amino-acid attachment site at the opposite end.',
            structuralIdentityVi: 'Phân tử thích ứng gấp cuộn dạng 3 thùy (lá chẻ ba) / chữ L; có đầu gắn amino acid đặc hiệu (đầu 3′) và thùy đối mã (anticodon).',
            primaryFunctionEn: 'Matches codons with specific amino acids during polypeptide synthesis.',
            primaryFunctionVi: 'Vận chuyển amino acid tương ứng và khớp mã chính xác với codon trên mRNA nhờ bộ ba đối mã (anticodon).',
            whyShapeFitsFunctionEn: 'Compact L-shaped 3D fold separates the amino-acid carrier arm from the decoding anticodon loop by a precise distance, fitting snugly into ribosomal A and P sites.',
            whyShapeFitsFunctionVi: 'Cấu trúc không gian hình chữ L đặt đầu gắn amino acid và bộ ba đối mã ở hai cực cách nhau khoảng cách chuẩn xác, vừa khít vào các vị trí A và P của ribosome.',
            percentage: '≈ 15% (Typical in active cells; varies by type)'
          },
          {
            id: 'rrna',
            nameEn: 'Ribosomal RNA (rRNA)',
            nameVi: 'RNA ribosome (rRNA)',
            shortName: 'rRNA',
            taglineEn: 'Ribosome Structural & Catalytic Core',
            taglineVi: 'Lõi cấu trúc & trung tâm xúc tác của ribosome',
            structuralIdentityEn: 'Structural and catalytic RNA associating with ribosomal proteins into small and large subunits.',
            structuralIdentityVi: 'Chuỗi polynucleotide gấp cuộn không gian phức tạp kết hợp cùng các phân tử protein tạo nên tiểu đơn vị bé và tiểu đơn vị lớn của ribosome.',
            primaryFunctionEn: 'Forms ribosome core and catalyzes peptide bond formation (peptidyl transferase ribozyme).',
            primaryFunctionVi: 'Tạo nên bộ khung cấu trúc của ribosome và trực tiếp đóng vai trò enzyme xúc tác (ribozyme) hình thành liên kết peptide.',
            whyShapeFitsFunctionEn: 'Intricate 3D folding creates the decoding cleft in the small subunit and positions catalytic RNA nucleotides in the large subunit active site to synthesize peptide bonds.',
            whyShapeFitsFunctionVi: 'Khối gấp cuộn 3D tạo nên rãnh giải mã ở tiểu đơn vị bé và đưa các gốc nucleotide xúc tác vào vị trí tối ưu ở tiểu đơn vị lớn để nối các amino acid.',
            percentage: '≈ 80% (Typical in active cells; varies by type)'
          }
        ]
      },

      explanatoryBlocks: {
        chemicalDistinction: {
          titleEn: 'Chemical Distinction',
          titleVi: 'Khác biệt Hóa học Cốt lõi',
          en: "RNA contains ribose with a 2'-OH group and uses uracil instead of thymine. These features make RNA chemically distinct from DNA and more suited to short-term, active cellular roles.",
          textEn: "RNA contains ribose with a 2'-OH group and uses uracil instead of thymine. These features make RNA chemically distinct from DNA and more suited to short-term, active cellular roles.",
          vi: "RNA chứa đường ribose có nhóm 2'-OH và sử dụng uracil thay cho thymine. Những đặc điểm này làm RNA khác DNA về mặt hóa học và phù hợp hơn với các vai trò ngắn hạn, linh hoạt trong tế bào.",
          textVi: "RNA chứa đường ribose có nhóm 2'-OH và sử dụng uracil thay cho thymine. Những đặc điểm này làm RNA khác DNA về mặt hóa học và phù hợp hơn với các vai trò ngắn hạn, linh hoạt trong tế bào."
        },
        structuralFunctionalDiversity: {
          titleEn: 'Structural & Functional Diversity',
          titleVi: 'Đa dạng Cấu trúc & Chức năng',
          en: "RNA is usually single-stranded and can fold into specialized shapes. This flexibility allows different RNA molecules to perform different jobs: mRNA carries information, tRNA acts as an adaptor, and rRNA forms the functional core of ribosomes.",
          textEn: "RNA is usually single-stranded and can fold into specialized shapes. This flexibility allows different RNA molecules to perform different jobs: mRNA carries information, tRNA acts as an adaptor, and rRNA forms the functional core of ribosomes.",
          vi: "RNA thường ở dạng một mạch và có thể gấp cuộn thành các hình dạng chuyên biệt. Tính linh hoạt này cho phép các phân tử RNA khác nhau đảm nhiệm các chức năng khác nhau: mRNA mang thông tin, tRNA đóng vai trò phân tử thích ứng, còn rRNA tạo nên lõi chức năng của ribosome.",
          textVi: "RNA thường ở dạng một mạch và có thể gấp cuộn thành các hình dạng chuyên biệt. Tính linh hoạt này cho phép các phân tử RNA khác nhau đảm nhiệm các chức năng khác nhau: mRNA mang thông tin, tRNA đóng vai trò phân tử thích ứng, còn rRNA tạo nên lõi chức năng của ribosome."
        }
      },

      completionCta: {
        labelEn: 'Complete Stage 3 & Continue to Transcription →',
        labelVi: 'Hoàn thành Bước 3 & tiếp tục sang Phiên mã'
      },

      keyIdeaEn: 'RNA is chemically and functionally distinct from DNA and exists in multiple functional classes (mRNA, tRNA, rRNA), each specialized for genetic expression.',
      keyIdeaVi: 'RNA khác biệt căn bản về hóa học và chức năng so với DNA; tồn tại dưới 3 dạng chính (mRNA, tRNA, rRNA) với cấu trúc chuyên hóa phục vụ dòng biểu hiện di truyền.',
      misconceptionEn: 'Misconception: “All RNA molecules are linear and have the same function.” Reality: tRNA and rRNA fold into highly specific 3D shapes and perform structural, decoding, and enzymatic roles.',
      misconceptionVi: 'Quan niệm sai: "Mọi phân tử RNA đều là sợi thẳng và có chức năng giống nhau." Thực tế: tRNA và rRNA gấp cuộn thành hình khối 3D đặc hiệu để giải mã và xúc tác phản ứng sinh học.'
    },

    transcriptionMechanisms: {
      partA: {
        titleEn: 'Part A — The Molecular Mechanism of Transcription',
        titleVi: 'Phần A — Cơ chế phân tử của quá trình phiên mã',
        summaryEn: 'Transcription proceeds in three distinct phases — Initiation, Elongation, and Termination — catalyzed by RNA polymerase along the DNA template strand.',
        summaryVi: 'Phiên mã diễn ra qua 3 giai đoạn liên hoàn: Khởi đầu, Kéo dài và Kết thúc, được xúc tác bởi enzyme RNA polymerase trên mạch khuôn DNA.',
        phases: [
          {
            num: '01',
            nameEn: 'Initiation',
            nameVi: 'Giai đoạn Khởi đầu',
            descEn: 'RNA polymerase binds specifically to the promoter region located upstream of the gene. It breaks local hydrogen bonds to unwind a short section of the DNA duplex, exposing the template strand in a transcription bubble.',
            descVi: 'Enzyme RNA polymerase nhận biết và bám vào vùng khởi động (promoter) ở đầu gene. Enzyme tách hai mạch DNA trên một đoạn ngắn, làm lộ mạch khuôn 3′ → 5′ tạo bóng phiên mã.'
          },
          {
            num: '02',
            nameEn: 'Elongation',
            nameVi: 'Giai đoạn Kéo dài',
            descEn: 'RNA polymerase slides along the DNA template strand strictly in the 3′ → 5′ direction, assembling free ribonucleotides into an RNA transcript in the 5′ → 3′ direction according to complementary base-pairing: A-U, T-A, G-C, C-G.',
            descVi: 'RNA polymerase trượt dọc trên mạch khuôn DNA theo chiều 3′ → 5′, liên kết các ribonucleotide tự do thành chuỗi RNA kéo dài theo chiều 5′ → 3′ theo nguyên tắc bổ sung: A-U, T-A, G-C, C-G.'
          },
          {
            num: '03',
            nameEn: 'Termination',
            nameVi: 'Giai đoạn Kết thúc',
            descEn: 'When RNA polymerase reaches the termination region at the downstream end of the gene, transcription stops. The newly synthesized RNA transcript is released, the enzyme detaches, and the DNA duplex rewinds.',
            descVi: 'Khi enzyme di chuyển đến vùng kết thúc ở cuối gene, quá trình phiên mã dừng lại. Bản phiên mã RNA được giải phóng, enzyme tách khỏi DNA và hai mạch DNA đóng xoắn trở lại.'
          }
        ],
        strandDistinction: {
          templateStrandEn: 'Template strand (3′ → 5′): The single DNA strand actually read and copied by RNA polymerase.',
          templateStrandVi: 'Mạch khuôn (3′ → 5′): Mạch đơn DNA thực sự được RNA polymerase đọc và làm mẫu tổng hợp.',
          codingStrandEn: 'Coding strand (5′ → 3′): The opposite DNA strand; not read by the enzyme, but shares the same sequence as the RNA transcript (with U replacing T).',
          codingStrandVi: 'Mạch mã hóa (5′ → 3′): Mạch bổ sung không được enzyme đọc; có trình tự giống hệt phân tử RNA (chỉ khác T trên DNA được thay bằng U trên RNA).'
        }
      },

      partB: {
        titleEn: 'Part B — Reverse Transcription (RNA → DNA)',
        titleVi: 'Phần B — Phiên mã ngược (RNA → DNA)',
        summaryEn: 'Reverse transcription is an enzymatic pathway that synthesizes complementary DNA (cDNA) from an RNA template, carried out by the enzyme reverse transcriptase.',
        summaryVi: 'Phiên mã ngược là con đường enzyme tổng hợp phân tử DNA bổ sung (cDNA) từ khuôn mẫu RNA, được thực hiện bởi enzyme reverse transcriptase.',
        points: [
          {
            headingEn: 'Direction of Flow',
            headingVi: 'Chiều dòng thông tin',
            descEn: 'RNA template → Single-stranded cDNA → Double-stranded DNA. Reverses the usual DNA → RNA trajectory of the Central Dogma.',
            descVi: 'Mạch khuôn RNA → cDNA mạch đơn → DNA mạch kép. Đi ngược lại hướng truyền đạt kinh điển DNA → RNA của Thuyết trung tâm.'
          },
          {
            headingEn: 'Enzymatic Catalyst',
            headingVi: 'Enzyme xúc tác',
            descEn: 'Reverse transcriptase (an RNA-dependent DNA polymerase) reads RNA ribonucleotides and incorporates complementary deoxyribonucleotides.',
            descVi: 'Enzyme reverse transcriptase (DNA polymerase phụ thuộc RNA) đọc các ribonucleotide trên RNA để tổng hợp mạch DNA tương ứng.'
          },
          {
            headingEn: 'Biological & Medical Significance',
            headingVi: 'Ý nghĩa sinh học & Y học',
            descEn: 'Utilized by retroviruses (e.g., HIV) to integrate viral genes into host chromosomes, and employed globally in biotechnology (RT-PCR testing for viral infections).',
            descVi: 'Được sử dụng bởi các retrovirus (như HIV) để cài xen vật chất di truyền vào tế bào chủ, và ứng dụng rộng rãi trong kỹ thuật RT-PCR để phát hiện virus.'
          }
        ]
      },

      keyIdeaEn: 'Transcription copies genetic instructions from a 3′→5′ DNA template into a 5′→3′ RNA transcript; reverse transcription converts an RNA template back into complementary DNA using reverse transcriptase.',
      keyIdeaVi: 'Phiên mã truyền đạt thông tin từ mạch khuôn DNA 3′→5′ thành bản sao RNA 5′→3′; phiên mã ngược chuyển thông tin từ RNA thành DNA nhờ enzyme reverse transcriptase.',
      misconceptionEn: 'Misconception: “Reverse transcription is just transcription moving backwards.” Reality: It is a distinct enzymatic reaction carried out by a specialized DNA polymerase (reverse transcriptase) that builds DNA from RNA.',
      misconceptionVi: 'Quan niệm sai: "Phiên mã ngược chỉ là phiên mã chạy lùi lại." Thực tế: Đây là phản ứng enzyme hoàn toàn riêng biệt do reverse transcriptase xúc tác để tổng hợp DNA từ khuôn RNA.'
    },

    visualLab: {
      missions: [
        {
          id: 1,
          num: '01',
          nameEn: 'Compare DNA and RNA',
          nameVi: 'Phân biệt DNA và RNA',
          taskEn: 'Identify and select the distinguishing chemical features of RNA (ribose sugar, uracil, single-stranded).',
          taskVi: 'Xác định các đặc điểm hóa học phân biệt RNA với DNA (đường ribose, uracil, mạch đơn).'
        },
        {
          id: 2,
          num: '02',
          nameEn: 'Identify the Template Strand',
          nameVi: 'Xác định mạch khuôn DNA',
          taskEn: 'Inspect the DNA duplex and select the 3′ → 5′ template strand rather than the coding strand.',
          taskVi: 'Quan sát phân tử DNA và chọn đúng mạch khuôn có chiều 3′ → 5′ theo hướng phiên mã.'
        },
        {
          id: 3,
          num: '03',
          nameEn: 'Place RNA Polymerase at Promoter',
          nameVi: 'Gắn RNA Polymerase vào Promoter',
          taskEn: 'Position RNA polymerase onto the promoter sequence to open the local transcription bubble.',
          taskVi: 'Gắn enzyme RNA polymerase vào vùng promoter để tháo xoắn tạo bóng phiên mã.'
        },
        {
          id: 4,
          num: '04',
          nameEn: 'Build the RNA Transcript (Elongation)',
          nameVi: 'Tổng hợp chuỗi RNA (Giai đoạn kéo dài)',
          taskEn: 'Add complementary ribonucleotides sequentially to the growing 3′-OH end following A-U, T-A, G-C rules.',
          taskVi: 'Lắp ráp các ribonucleotide tự do bổ sung vào đầu 3′-OH đang kéo dài theo quy tắc A-U, T-A, G-C.'
        },
        {
          id: 5,
          num: '05',
          nameEn: 'Complete Transcription (Termination)',
          nameVi: 'Kết thúc phiên mã',
          taskEn: 'Reach the termination signal, release the mature RNA transcript, and allow the DNA duplex to rewind.',
          taskVi: 'Chạm tín hiệu kết thúc, giải phóng bản phiên mã RNA và đóng xoắn phân tử DNA.'
        },
        {
          id: 6,
          num: '06',
          nameEn: 'Simulate Reverse Transcription',
          nameVi: 'Mô phỏng phiên mã ngược',
          taskEn: 'Use an RNA template and reverse transcriptase to synthesize a complementary DNA (cDNA) strand.',
          taskVi: 'Sử dụng mạch khuôn RNA và enzyme reverse transcriptase để tổng hợp chuỗi cDNA bổ sung.'
        }
      ]
    },

    practice: {
      dnaOrRna: {
        id: 'dnaOrRna',
        titleEn: 'DNA or RNA?',
        titleVi: 'DNA hay RNA?',
        items: [
          { id: 'c1', feature: 'Contains deoxyribose pentose sugar', featureVi: 'Chứa đường 5C deoxyribose', category: 'dna', feedback: 'Deoxyribose lacks an oxygen atom at 2′ carbon, characteristic of DNA.' },
          { id: 'c2', feature: 'Contains ribose sugar with a 2′-OH group', featureVi: 'Chứa đường ribose có nhóm 2′-OH', category: 'rna', feedback: 'Ribose has a 2′-OH group, making RNA more chemically reactive.' },
          { id: 'c3', feature: 'Incorporates Uracil (U) instead of Thymine', featureVi: 'Chứa base Uracil (U) thay cho Thymine', category: 'rna', feedback: 'Uracil pairs with Adenine during transcription and is unique to RNA.' },
          { id: 'c4', feature: 'Naturally forms a stable double-stranded helix', featureVi: 'Thường tồn tại ở dạng chuỗi xoắn kép bền vững', category: 'dna', feedback: 'DNA forms a double helix with antiparallel strands.' },
          { id: 'c5', feature: 'Synthesized by RNA Polymerase during transcription', featureVi: 'Được tổng hợp bởi RNA Polymerase trong phiên mã', category: 'rna', feedback: 'RNA polymerase synthesizes RNA transcripts from a DNA template.' },
          { id: 'c6', feature: 'Polymer composed of nucleotide building blocks', featureVi: 'Đại phân tử cấu tạo từ các đơn phân nucleotide', category: 'both', feedback: 'Both DNA and RNA are nucleic acid polymers made of nucleotides.' }
        ]
      },
      whichRna: {
        id: 'whichRna',
        titleEn: 'Which RNA?',
        titleVi: 'Phân loại ba loại RNA',
        items: [
          { id: 'w1', prompt: 'Carries codon blueprint from nuclear DNA to ribosomes', promptVi: 'Mang bản vẽ bộ ba (codon) từ DNA đến ribosome', correctRna: 'mrna', explanation: 'mRNA acts as the information messenger from the gene to the ribosome.' },
          { id: 'w2', prompt: 'Features cloverleaf 2D fold, anticodon triplet, and carries specific amino acids', promptVi: 'Cấu trúc cuộn lá chẻ ba, mang bộ ba đối mã (anticodon) và vận chuyển amino acid', correctRna: 'trna', explanation: 'tRNA translates mRNA codons by bringing matching amino acids.' },
          { id: 'w3', prompt: 'Constitutes ~80% of cellular RNA and acts as catalytic ribozyme in ribosomes', promptVi: 'Chiếm ≈ 80% RNA tế bào và xúc tác liên kết peptide trong ribosome', correctRna: 'rrna', explanation: 'rRNA provides the structural framework and catalyzes peptide bonds.' }
        ]
      },
      transcribeSequence: {
        id: 'transcribeSequence',
        titleEn: 'Transcribe the Sequence',
        titleVi: 'Phiên mã chuỗi nucleotide',
        rounds: [
          { id: 'r1', dnaTemplate: 'TACG', expectedRna: 'AUGC' },
          { id: 'r2', dnaTemplate: 'GGAT', expectedRna: 'CCUA' }
        ]
      },
      directionDetective: {
        id: 'directionDetective',
        questions: [
          {
            id: 'dd1',
            prompt: 'In what direction does RNA polymerase read the template strand, and in what direction does it synthesize the new RNA transcript?',
            promptVi: 'RNA polymerase đọc mạch khuôn theo chiều nào, và tổng hợp chuỗi RNA theo chiều nào?',
            options: [
              { id: 'opt1', text: 'Reads template 3′ ➔ 5′; synthesizes RNA 5′ ➔ 3′', textVi: 'Đọc mạch khuôn 3′ ➔ 5′; tổng hợp RNA 5′ ➔ 3′' },
              { id: 'opt2', text: 'Reads template 5′ ➔ 3′; synthesizes RNA 3′ ➔ 5′', textVi: 'Đọc mạch khuôn 5′ ➔ 3′; tổng hợp RNA 3′ ➔ 5′' },
              { id: 'opt3', text: 'Reads coding strand 5′ ➔ 3′; synthesizes RNA 3′ ➔ 5′', textVi: 'Đọc mạch mã hóa 5′ ➔ 3′; tổng hợp RNA 3′ ➔ 5′' }
            ],
            correctId: 'opt1',
            explanation: 'RNA polymerase can only add free ribonucleotides to a free 3′-OH group, so synthesis is strictly 5′ ➔ 3′ while reading the template 3′ ➔ 5′.'
          }
        ]
      },
      spotError: {
        id: 'spotError',
        questions: [
          {
            id: 'se1',
            prompt: 'Identify the scientifically INCORRECT statement among the following claims:',
            promptVi: 'Xác định phát biểu SAI về mặt khoa học trong số các nhận định sau:',
            options: [
              { id: 'opt1', text: 'RNA polymerase requires an RNA primer to initiate transcription at the promoter region.', textVi: 'RNA polymerase cần có đoạn mồi RNA để khởi đầu quá trình phiên mã tại vùng promoter.' },
              { id: 'opt2', text: 'In RNA synthesis, Adenine on the DNA template pairs with Uracil (U) via two hydrogen bonds.', textVi: 'Trong tổng hợp RNA, Adenine trên mạch khuôn DNA liên kết với Uracil (U) qua 2 liên kết hydrogen.' },
              { id: 'opt3', text: 'The coding strand of DNA has the same sequence as the RNA transcript, except Thymine is replaced by Uracil.', textVi: 'Mạch mã hóa của DNA có cùng trình tự với RNA, chỉ khác là Thymine được thay bằng Uracil.' },
              { id: 'opt4', text: 'Reverse transcriptase is an RNA-dependent DNA polymerase that copies RNA into complementary DNA.', textVi: 'Reverse transcriptase là enzyme DNA polymerase phụ thuộc RNA, tổng hợp DNA từ khuôn mẫu RNA.' }
            ],
            errorOptionId: 'opt1',
            explanation: 'RNA polymerase does NOT require a primer! Unlike DNA polymerase, RNA polymerase initiates synthesis de novo upon binding the promoter.'
          }
        ]
      },
      mistakeReview: {
        id: 'mistakeReview',
        titleEn: 'Mistake Review',
        titleVi: 'Ôn tập lỗi sai'
      },
      activities: [
        {
          id: 'dnaOrRna',
          type: 'classification',
          core: true,
          titleEn: 'DNA or RNA?',
          titleVi: 'DNA hay RNA?',
          descEn: 'Classify structural and chemical features as belonging to DNA, RNA, or Both.',
          descVi: 'Phân loại các đặc điểm cấu trúc và hóa học vào nhóm DNA, RNA hoặc Cả hai.',
          cards: [
            { id: 'c1', textEn: 'Contains deoxyribose pentose sugar', textVi: 'Chứa đường 5C deoxyribose', answer: 'dna' },
            { id: 'c2', textEn: 'Contains ribose sugar with a 2′-OH group', textVi: 'Chứa đường ribose có nhóm 2′-OH', answer: 'rna' },
            { id: 'c3', textEn: 'Incorporates Uracil (U) instead of Thymine', textVi: 'Chứa base Uracil (U) thay cho Thymine', answer: 'rna' },
            { id: 'c4', textEn: 'Naturally forms a stable double-stranded helix', textVi: 'Thường tồn tại ở dạng chuỗi xoắn kép bền vững', answer: 'dna' },
            { id: 'c5', textEn: 'Synthesized by RNA Polymerase during transcription', textVi: 'Được tổng hợp bởi RNA Polymerase trong phiên mã', answer: 'rna' },
            { id: 'c6', textEn: 'Polymer composed of nucleotide building blocks', textVi: 'Đại phân tử cấu tạo từ các đơn phân nucleotide', answer: 'both' }
          ]
        },
        {
          id: 'whichRna',
          type: 'matching',
          core: true,
          titleEn: 'Which RNA?',
          titleVi: 'Phân loại ba loại RNA',
          descEn: 'Match biological roles and specialized structures to mRNA, tRNA, or rRNA.',
          descVi: 'Ghép đúng đặc điểm cấu trúc và vai trò sinh học cho mRNA, tRNA hoặc rRNA.',
          pairs: [
            { id: 'p1', leftEn: 'Carries codon blueprint from DNA to ribosome', leftVi: 'Mang bản vẽ bộ ba (codon) từ DNA đến ribosome', rightTarget: 'mrna', label: 'mRNA' },
            { id: 'p2', leftEn: 'Features cloverleaf 2D fold and anticodon triplet', leftVi: 'Cấu trúc cuộn lá chẻ ba và mang bộ ba đối mã (anticodon)', rightTarget: 'trna', label: 'tRNA' },
            { id: 'p3', leftEn: 'Constitutes ~80% of cellular RNA and acts as ribozyme', leftVi: 'Chiếm ≈ 80% RNA tế bào và xúc tác liên kết peptide (ribozyme)', rightTarget: 'rrna', label: 'rRNA' },
            { id: 'p4', leftEn: 'Transports specific amino acids from cytoplasm', leftVi: 'Vận chuyển amino acid đặc hiệu từ tế bào chất', rightTarget: 'trna', label: 'tRNA' },
            { id: 'p5', leftEn: 'Direct linear template read sequentially by ribosomes', leftVi: 'Mạch khuôn thẳng được ribosome đọc liên tục để dịch mã', rightTarget: 'mrna', label: 'mRNA' }
          ]
        },
        {
          id: 'transcribeSequence',
          type: 'sequence',
          core: true,
          titleEn: 'Build the Transcript',
          titleVi: 'Phiên mã chuỗi nucleotide',
          descEn: 'Determine the correct complementary RNA nucleotides for a given DNA template strand.',
          descVi: 'Xác định các ribonucleotide bổ sung chính xác từ mạch khuôn DNA đã cho.',
          dnaTemplate: '3′- T A C G G A T C T -5′',
          correctRna: '5′- A U G C C U A G A -3′',
          questions: [
            {
              id: 'ts1',
              dnaTriad: '3′- T A C -5′',
              promptEn: 'What is the complementary RNA sequence for DNA template triad 3′- T A C -5′?',
              promptVi: 'Bộ ba ribonucleotide bổ sung tương ứng với bộ ba khuôn 3′- T A C -5′ là gì?',
              options: [
                { textEn: '5′- A U G -3′', textVi: '5′- A U G -3′' },
                { textEn: '5′- A T G -3′', textVi: '5′- A T G -3′' },
                { textEn: '3′- U A C -5′', textVi: '3′- U A C -5′' }
              ],
              correctIndex: 0
            },
            {
              id: 'ts2',
              dnaTriad: '3′- G G A -5′',
              promptEn: 'What is the complementary RNA sequence for DNA template triad 3′- G G A -5′?',
              promptVi: 'Bộ ba ribonucleotide bổ sung tương ứng với bộ ba khuôn 3′- G G A -5′ là gì?',
              options: [
                { textEn: '5′- C C U -3′', textVi: '5′- C C U -3′' },
                { textEn: '5′- C C T -3′', textVi: '5′- C C T -3′' },
                { textEn: '5′- G G U -3′', textVi: '5′- G G U -3′' }
              ],
              correctIndex: 0
            }
          ]
        },
        {
          id: 'directionDetective',
          type: 'scenario',
          core: false,
          titleEn: 'Direction Detective',
          titleVi: 'Thám tử chiều phân tử',
          descEn: 'Determine the 3′ and 5′ polarities of template, coding, and RNA transcript strands.',
          descVi: 'Xác định chính xác chiều 3′ và 5′ của mạch khuôn, mạch mã hóa và mạch RNA.',
          questions: [
            {
              id: 'dd1',
              promptEn: 'RNA polymerase reads the DNA template strand in which direction, and synthesizes the RNA transcript in which direction?',
              promptVi: 'RNA polymerase đọc mạch khuôn DNA theo chiều nào, và tổng hợp chuỗi RNA theo chiều nào?',
              options: [
                { textEn: 'Reads template 3′ → 5′; synthesizes RNA 5′ → 3′', textVi: 'Đọc mạch khuôn theo chiều 3′ → 5′; tổng hợp RNA theo chiều 5′ → 3′' },
                { textEn: 'Reads template 5′ → 3′; synthesizes RNA 3′ → 5′', textVi: 'Đọc mạch khuôn theo chiều 5′ → 3′; tổng hợp RNA theo chiều 3′ → 5′' },
                { textEn: 'Synthesizes both strands simultaneously in both directions', textVi: 'Tổng hợp cả hai chiều cùng một lúc trên cả hai mạch' }
              ],
              correctIndex: 0,
              conceptId: 'transcriptionDirection'
            },
            {
              id: 'dd2',
              promptEn: 'A gene has a coding strand 5′- A T G C C A -3′. What is the sequence of the resulting mRNA transcript?',
              promptVi: 'Một gene có mạch mã hóa là 5′- A T G C C A -3′. Trình tự phân tử mRNA được phiên mã sẽ là gì?',
              options: [
                { textEn: '5′- A U G C C A -3′ (identical to coding strand, replacing T with U)', textVi: '5′- A U G C C A -3′ (giống hệt mạch mã hóa, chỉ thay T bằng U)' },
                { textEn: '3′- U A C G G U -5′', textVi: '3′- U A C G G U -5′' },
                { textEn: '5′- T A C G G T -3′', textVi: '5′- T A C G G T -3′' }
              ],
              correctIndex: 0,
              conceptId: 'codingStrand'
            }
          ]
        },
        {
          id: 'spotError',
          type: 'error-detection',
          core: false,
          titleEn: 'Spot the Error',
          titleVi: 'Phát hiện lỗi sai khoa học',
          descEn: 'Identify scientifically inaccurate claims about transcription and reverse transcription.',
          descVi: 'Nhận diện các phát biểu sai lệch khoa học về phiên mã và phiên mã ngược.',
          questions: [
            {
              id: 'se1',
              statementEn: 'A biology student claims: “RNA polymerase uses deoxyribonucleotides and synthesizes the RNA strand from 3′ to 5′.”',
              statementVi: 'Một học sinh phát biểu: “RNA polymerase sử dụng deoxyribonucleotide và tổng hợp chuỗi RNA theo chiều 3′ đến 5′.”',
              options: [
                {
                  textEn: 'RNA polymerase uses ribonucleotides and synthesizes RNA strictly in the 5′ to 3′ direction.',
                  textVi: 'RNA polymerase sử dụng ribonucleotide và chỉ tổng hợp chuỗi RNA theo chiều 5′ đến 3′.'
                },
                {
                  textEn: 'RNA polymerase does not synthesize nucleic acids at all.',
                  textVi: 'RNA polymerase hoàn toàn không có khả năng tổng hợp axit nucleic.'
                },
                {
                  textEn: 'The student statement is completely scientifically accurate.',
                  textVi: 'Phát biểu của học sinh trên là hoàn toàn chính xác khoa học.'
                }
              ],
              correctIndex: 0,
              conceptId: 'transcriptionMechanism'
            },
            {
              id: 'se2',
              statementEn: 'A revision note states: “Reverse transcription is simply normal transcription running backwards, catalyzed by the same RNA polymerase enzyme.”',
              statementVi: 'Một tài liệu ôn tập ghi: “Phiên mã ngược chỉ là phiên mã thông thường chạy giật lùi, được xúc tác bởi chính enzyme RNA polymerase.”',
              options: [
                {
                  textEn: 'Reverse transcription is a distinct pathway that synthesizes DNA from RNA using reverse transcriptase.',
                  textVi: 'Phiên mã ngược là con đường riêng biệt tổng hợp DNA từ khuôn RNA nhờ enzyme reverse transcriptase.'
                },
                {
                  textEn: 'Reverse transcription converts amino acids directly into mRNA.',
                  textVi: 'Phiên mã ngược chuyển đổi trực tiếp amino acid thành phân tử mRNA.'
                },
                {
                  textEn: 'Reverse transcription does not exist in biological systems.',
                  textVi: 'Phiên mã ngược hoàn toàn không tồn tại trong các hệ thống sinh học.'
                }
              ],
              correctIndex: 0,
              conceptId: 'reverseTranscription'
            }
          ]
        },
        {
          id: 'mistakeReview',
          type: 'adaptive',
          core: false,
          titleEn: 'Mistake Review',
          titleVi: 'Ôn tập lỗi sai',
          descEn: 'Review and consolidate concepts you missed during practice challenges.',
          descVi: 'Ôn lại và củng cố các khái niệm bạn chưa trả lời đúng trong quá trình luyện tập.'
        }
      ]
    },

    explain: {
      promptEn: 'Explain how RNA differs chemically and structurally from DNA, and describe how RNA is synthesized from a DNA template during transcription. In your response, address: (1) sugar and base differences, (2) the three main types of RNA, (3) the role and directionality of RNA polymerase along the template strand, and (4) what reverse transcription is.',
      promptVi: 'Giải thích sự khác biệt về hóa học và cấu trúc giữa RNA và DNA, đồng thời mô tả quá trình tổng hợp RNA từ mạch khuôn DNA trong phiên mã. Bài viết cần nêu: (1) khác biệt về đường và base, (2) ba loại RNA chính, (3) vai trò và chiều hoạt động của RNA polymerase trên mạch khuôn, và (4) khái niệm phiên mã ngược.',
      rubricCriteria: [
        { id: 'sugarBase', label: 'Sugar & Base Differences', labelVi: 'Khác biệt đường & base', patterns: ['ribose', 'uracil'], keywords: ['ribose', 'uracil', '2′-oh', '2-oh'], weight: 20 },
        { id: 'rnaTypes', label: 'Three RNA Types', labelVi: '3 loại RNA', patterns: ['mrna', 'trna', 'rrna', 'single'], keywords: ['mrna', 'trna', 'rrna', 'single'], weight: 20 },
        { id: 'templateVsCoding', label: 'Template Strand', labelVi: 'Mạch khuôn', patterns: ['template'], keywords: ['template', 'mạch khuôn'], weight: 15 },
        { id: 'rnaPolyDirection', label: 'RNA Pol Directionality', labelVi: 'Chiều hoạt động RNA Pol', patterns: ['rna polymerase', '5'], keywords: ['rna polymerase', '5'], weight: 20 },
        { id: 'pairingRules', label: 'Complementary Pairing', labelVi: 'Nguyên tắc bổ sung', patterns: ['complementary', 'pair', 'u'], keywords: ['complementary', 'pair', 'u'], weight: 15 },
        { id: 'reverseTrans', label: 'Reverse Transcription', labelVi: 'Phiên mã ngược', patterns: ['reverse transcript'], keywords: ['reverse transcriptase', 'reverse transcription', 'cdna'], weight: 10 }
      ],
      criteria: [
        { id: 'sugarBase', textEn: 'Explains ribose vs deoxyribose and uracil vs thymine', points: 2, patterns: ['ribose', 'uracil'], keywords: ['ribose', 'uracil', '2′-oh', '2-oh'], weight: 20 },
        { id: 'rnaTypes', textEn: 'Distinguishes mRNA, tRNA, and rRNA roles', points: 2, patterns: ['mrna', 'trna', 'rrna', 'single'], keywords: ['mrna', 'trna', 'rrna', 'single'], weight: 20 },
        { id: 'templateVsCoding', textEn: 'Identifies template strand (3′→5′) vs coding strand', points: 2, patterns: ['template'], keywords: ['template', 'mạch khuôn'], weight: 15 },
        { id: 'rnaPolyDirection', textEn: 'States RNA polymerase reads template 3′→5′ and synthesizes RNA 5′→3′', points: 2, patterns: ['rna polymerase', '5'], keywords: ['rna polymerase', '5'], weight: 20 },
        { id: 'pairingRules', textEn: 'Applies complementary pairing: A-U, T-A, G-C, C-G', points: 1, patterns: ['complementary', 'pair', 'u'], keywords: ['complementary', 'pair', 'u'], weight: 15 },
        { id: 'reverseTrans', textEn: 'Defines reverse transcription as RNA → DNA catalyzed by reverse transcriptase', points: 1, patterns: ['reverse transcript'], keywords: ['reverse transcriptase', 'reverse transcription', 'cdna'], weight: 10 }
      ],
      keywords: ['ribose', 'deoxyribose', 'uracil', 'thymine', 'mrna', 'trna', 'rrna', 'transcription', 'rna polymerase', 'template', 'coding', '5′', '3′', 'reverse transcription', 'reverse transcriptase'],
      modelAnswerEn: 'RNA differs chemically from DNA because it contains the pentose sugar ribose (with a 2′-OH group) rather than deoxyribose, and incorporates uracil (U) instead of thymine (T). While DNA is double-stranded, RNA is generally single-stranded, existing as mRNA (carrying codon blueprints), tRNA (carrying amino acids via anticodons), or rRNA (catalytic ribozyme of ribosomes). During transcription, RNA polymerase binds to a promoter, unwinds DNA, reads the 3′ → 5′ template strand, and synthesizes a complementary RNA transcript in the 5′ → 3′ direction via A-U, T-A, G-C base pairing. Finally, reverse transcription is the enzymatic synthesis of complementary DNA from an RNA template, carried out by reverse transcriptase in retroviruses and biotechnology.',
      modelAnswerVi: 'RNA khác DNA về hóa học vì chứa đường ribose (có nhóm 2′-OH) thay cho deoxyribose, và base uracil (U) thay cho thymine (T). DNA ở dạng xoắn kép, còn RNA phần lớn ở dạng mạch đơn với 3 loại chính: mRNA (mang mã di truyền), tRNA (vận chuyển amino acid qua anticodon) và rRNA (xúc tác tạo liên kết peptide ở ribosome). Trong phiên mã, RNA polymerase bám vào promoter, tháo xoắn DNA, đọc mạch khuôn theo chiều 3′ → 5′ và tổng hợp chuỗi RNA theo chiều 5′ → 3′ theo nguyên tắc bổ sung A-U, T-A, G-C. Cuối cùng, phiên mã ngược là quá trình tổng hợp DNA bổ sung từ khuôn RNA nhờ enzyme reverse transcriptase ở retrovirus và trong công nghệ sinh học.'
    },

    checkReflect: {
      finalCheck: {
        questions: [
          {
            id: 'fc1',
            prompt: 'Which chemical difference correctly distinguishes an RNA nucleotide from a DNA nucleotide?',
            promptEn: 'Which chemical difference correctly distinguishes an RNA nucleotide from a DNA nucleotide?',
            promptVi: 'Sự khác biệt hóa học nào phân biệt chính xác nucleotide của RNA và DNA?',
            options: [
              { id: 'opt_fc1_a', text: 'RNA nucleotide contains ribose sugar (2′-OH) and may contain uracil; DNA contains deoxyribose (2′-H) and thymine.', textEn: 'RNA nucleotide contains ribose sugar and may contain uracil; DNA contains deoxyribose and thymine.', textVi: 'Nucleotide của RNA chứa đường ribose và có thể chứa uracil; DNA chứa deoxyribose và thymine.' },
              { id: 'opt_fc1_b', text: 'RNA contains deoxyribose; DNA contains ribose.', textEn: 'RNA contains deoxyribose; DNA contains ribose.', textVi: 'RNA chứa deoxyribose; DNA chứa ribose.' },
              { id: 'opt_fc1_c', text: 'RNA has no phosphate group in its backbone.', textEn: 'RNA has no phosphate group in its backbone.', textVi: 'RNA không có nhóm phosphate trong khung cấu trúc.' }
            ],
            correctId: 'opt_fc1_a',
            correctIndex: 0,
            conceptId: 'dnaVsRna',
            explanation: 'Ribose has a 2′-OH group and RNA uses uracil instead of thymine.',
            explanationVi: 'Ribose có nhóm 2′-OH và nucleotide của RNA dùng uracil (U) thay cho thymine (T).'
          },
          {
            id: 'fc2',
            prompt: 'Which type of RNA forms the catalytic core that synthesizes peptide bonds inside ribosomes?',
            promptEn: 'Which type of RNA forms the catalytic core that synthesizes peptide bonds inside ribosomes?',
            promptVi: 'Loại RNA nào tạo nên trung tâm xúc tác hình thành liên kết peptide trong ribosome?',
            options: [
              { id: 'opt_fc2_a', text: 'mRNA (Messenger RNA)', textEn: 'mRNA (Messenger RNA)', textVi: 'mRNA (RNA thông tin)' },
              { id: 'opt_fc2_b', text: 'tRNA (Transfer RNA)', textEn: 'tRNA (Transfer RNA)', textVi: 'tRNA (RNA vận chuyển)' },
              { id: 'opt_fc2_c', text: 'rRNA (Ribosomal RNA)', textEn: 'rRNA (Ribosomal RNA)', textVi: 'rRNA (RNA ribosome)' }
            ],
            correctId: 'opt_fc2_c',
            correctIndex: 2,
            conceptId: 'rnaTypes',
            explanation: 'rRNA forms the structural and catalytic peptidyl transferase core of the ribosome.',
            explanationVi: 'rRNA tạo nên cấu trúc và trung tâm xúc tác peptidyl transferase của ribosome.'
          },
          {
            id: 'fc3',
            prompt: 'During transcription, which strand of DNA is read directly by RNA polymerase?',
            promptEn: 'During transcription, which strand of DNA is read directly by RNA polymerase?',
            promptVi: 'Trong phiên mã, mạch đơn nào của phân tử DNA được RNA polymerase đọc trực tiếp?',
            options: [
              { id: 'opt_fc3_a', text: 'The 5′ → 3′ coding strand', textEn: 'The 5′ → 3′ coding strand', textVi: 'Mạch mã hóa có chiều 5′ → 3′' },
              { id: 'opt_fc3_b', text: 'The 3′ → 5′ template strand', textEn: 'The 3′ → 5′ template strand', textVi: 'Mạch khuôn có chiều 3′ → 5′' },
              { id: 'opt_fc3_c', text: 'Both DNA strands simultaneously', textEn: 'Both DNA strands simultaneously', textVi: 'Cả hai mạch DNA cùng một lúc' }
            ],
            correctId: 'opt_fc3_b',
            correctIndex: 1,
            conceptId: 'templateStrand',
            explanation: 'RNA polymerase reads the 3′ → 5′ template strand so that the RNA transcript can grow 5′ → 3′.',
            explanationVi: 'RNA polymerase đọc mạch khuôn theo chiều 3′ → 5′ để phân tử RNA được tổng hợp kéo dài theo chiều 5′ → 3′.'
          },
          {
            id: 'fc4',
            prompt: 'In what direction does RNA polymerase synthesize a newly elongated RNA transcript?',
            promptEn: 'In what direction does RNA polymerase synthesize a newly elongated RNA transcript?',
            promptVi: 'RNA polymerase tổng hợp chuỗi RNA mới kéo dài theo chiều nào?',
            options: [
              { id: 'opt_fc4_a', text: 'Exclusively in the 5′ → 3′ direction', textEn: 'Exclusively in the 5′ → 3′ direction', textVi: 'Duy nhất theo chiều 5′ → 3′' },
              { id: 'opt_fc4_b', text: 'Exclusively in the 3′ → 5′ direction', textEn: 'Exclusively in the 3′ → 5′ direction', textVi: 'Duy nhất theo chiều 3′ → 5′' },
              { id: 'opt_fc4_c', text: 'From both ends towards the center', textEn: 'From both ends towards the center', textVi: 'Từ cả hai đầu hướng về trung tâm' }
            ],
            correctId: 'opt_fc4_a',
            correctIndex: 0,
            conceptId: 'transcriptionDirection',
            explanation: 'RNA synthesis is strictly 5′ → 3′ because nucleotides are added to the 3′-OH terminus.',
            explanationVi: 'Quá trình tổng hợp RNA luôn diễn ra theo chiều 5′ → 3′ do nucleotide mới chỉ được gắn vào đầu 3′-OH tự do.'
          },
          {
            id: 'fc5',
            prompt: 'What is the biological definition of reverse transcription?',
            promptEn: 'What is the biological definition of reverse transcription?',
            promptVi: 'Định nghĩa sinh học chuẩn xác của phiên mã ngược là gì?',
            options: [
              { id: 'opt_fc5_a', text: 'The breakdown of RNA into free amino acids.', textEn: 'The breakdown of RNA into free amino acids.', textVi: 'Sự phân giải RNA thành các amino acid tự do.' },
              { id: 'opt_fc5_b', text: 'The enzymatic synthesis of DNA using an RNA molecule as a template, catalyzed by reverse transcriptase.', textEn: 'The enzymatic synthesis of DNA using an RNA molecule as a template, catalyzed by reverse transcriptase.', textVi: 'Quá trình tổng hợp DNA từ khuôn mẫu phân tử RNA, được xúc tác bởi enzyme reverse transcriptase.' },
              { id: 'opt_fc5_c', text: 'The duplication of double-stranded DNA inside mitochondria.', textEn: 'The duplication of double-stranded DNA inside mitochondria.', textVi: 'Sự nhân đôi DNA xoắn kép trong ty thể.' }
            ],
            correctId: 'opt_fc5_b',
            correctIndex: 1,
            conceptId: 'reverseTranscription',
            explanation: 'Reverse transcription copies information from RNA into cDNA, reversing the normal information direction.',
            explanationVi: 'Phiên mã ngược sao chép thông tin từ RNA thành cDNA, đi ngược lại dòng thông tin di truyền thông thường.'
          }
        ]
      },
      finalCheckQuestions: [
        {
          id: 'fc1',
          promptEn: 'Which chemical difference correctly distinguishes an RNA nucleotide from a DNA nucleotide?',
          promptVi: 'Sự khác biệt hóa học nào phân biệt chính xác nucleotide của RNA và DNA?',
          options: [
            { textEn: 'RNA nucleotide contains ribose sugar and may contain uracil; DNA contains deoxyribose and thymine.', textVi: 'Nucleotide của RNA chứa đường ribose và có thể chứa uracil; DNA chứa deoxyribose và thymine.' },
            { textEn: 'RNA contains deoxyribose; DNA contains ribose.', textVi: 'RNA chứa deoxyribose; DNA chứa ribose.' },
            { textEn: 'RNA has no phosphate group in its backbone.', textVi: 'RNA không có nhóm phosphate trong khung cấu trúc.' }
          ],
          correctIndex: 0,
          conceptId: 'dnaVsRna'
        },
        {
          id: 'fc2',
          promptEn: 'Which type of RNA forms the catalytic core that synthesizes peptide bonds inside ribosomes?',
          promptVi: 'Loại RNA nào tạo nên trung tâm xúc tác hình thành liên kết peptide trong ribosome?',
          options: [
            { textEn: 'mRNA (Messenger RNA)', textVi: 'mRNA (RNA thông tin)' },
            { textEn: 'tRNA (Transfer RNA)', textVi: 'tRNA (RNA vận chuyển)' },
            { textEn: 'rRNA (Ribosomal RNA)', textVi: 'rRNA (RNA ribosome)' }
          ],
          correctIndex: 2,
          conceptId: 'rnaTypes'
        },
        {
          id: 'fc3',
          promptEn: 'During transcription, which strand of DNA is read directly by RNA polymerase?',
          promptVi: 'Trong phiên mã, mạch đơn nào của phân tử DNA được RNA polymerase đọc trực tiếp?',
          options: [
            { textEn: 'The 5′ → 3′ coding strand', textVi: 'Mạch mã hóa có chiều 5′ → 3′' },
            { textEn: 'The 3′ → 5′ template strand', textVi: 'Mạch khuôn có chiều 3′ → 5′' },
            { textEn: 'Both DNA strands simultaneously', textVi: 'Cả hai mạch DNA cùng một lúc' }
          ],
          correctIndex: 1,
          conceptId: 'templateStrand'
        },
        {
          id: 'fc4',
          promptEn: 'In what direction does RNA polymerase synthesize a newly elongated RNA transcript?',
          promptVi: 'RNA polymerase tổng hợp chuỗi RNA mới kéo dài theo chiều nào?',
          options: [
            { textEn: 'Exclusively in the 5′ → 3′ direction', textVi: 'Duy nhất theo chiều 5′ → 3′' },
            { textEn: 'Exclusively in the 3′ → 5′ direction', textVi: 'Duy nhất theo chiều 3′ → 5′' },
            { textEn: 'From both ends towards the center', textVi: 'Từ cả hai đầu hướng về trung tâm' }
          ],
          correctIndex: 0,
          conceptId: 'transcriptionDirection'
        },
        {
          id: 'fc5',
          promptEn: 'What is the biological definition of reverse transcription?',
          promptVi: 'Định nghĩa sinh học chuẩn xác của phiên mã ngược là gì?',
          options: [
            { textEn: 'The breakdown of RNA into free amino acids.', textVi: 'Sự phân giải RNA thành các amino acid tự do.' },
            { textEn: 'The enzymatic synthesis of DNA using an RNA molecule as a template, catalyzed by reverse transcriptase.', textVi: 'Quá trình tổng hợp DNA từ khuôn mẫu phân tử RNA, được xúc tác bởi enzyme reverse transcriptase.' },
            { textEn: 'The duplication of double-stranded DNA inside mitochondria.', textVi: 'Sự nhân đôi DNA xoắn kép trong ty thể.' }
          ],
          correctIndex: 1,
          conceptId: 'reverseTranscription'
        }
      ],
      reflection: {
        clearOptions: [
          'Chemical differences between DNA and RNA (ribose vs deoxyribose, uracil vs thymine)',
          'Distinct functions of mRNA, tRNA, and rRNA',
          'Role and directionality of RNA polymerase (reads 3′→5′, synthesizes 5′→3′)',
          'Template strand vs coding strand distinction',
          'Concept of reverse transcription (RNA → DNA via reverse transcriptase)'
        ],
        clearestOptions: [
          'Chemical differences between DNA and RNA (ribose vs deoxyribose, uracil vs thymine)',
          'Distinct functions of mRNA, tRNA, and rRNA',
          'Role and directionality of RNA polymerase (reads 3′→5′, synthesizes 5′→3′)',
          'Template strand vs coding strand distinction',
          'Concept of reverse transcription (RNA → DNA via reverse transcriptase)'
        ],
        clearestOptionsVi: [
          'Sự khác biệt hóa học giữa DNA và RNA (đường ribose vs deoxyribose, uracil vs thymine)',
          'Chức năng phân biệt của mRNA, tRNA và rRNA',
          'Vai trò và chiều hoạt động của RNA polymerase (đọc 3′→5′, tổng hợp 5′→3′)',
          'Phân biệt mạch khuôn và mạch mã hóa',
          'Khái niệm phiên mã ngược (RNA → DNA nhờ reverse transcriptase)'
        ],
        unsureOptions: [
          'Difference between template strand and coding strand orientation',
          'Why RNA polymerase does not require a primer unlike DNA polymerase',
          'How tRNA folds into an L-shaped 3D structure despite being single-stranded',
          'The role of reverse transcriptase in retroviruses and PCR testing',
          'None — I feel confident with all core RNA and transcription concepts'
        ],
        reviewTargets: [
          { id: 'dnaVsRna', label: 'DNA vs RNA Differences', labelVi: 'Khác biệt DNA & RNA', route: '#/rna-transcription/dna-vs-rna?review=1' },
          { id: 'rnaTypes', label: 'Three Types of RNA (mRNA, tRNA, rRNA)', labelVi: 'Ba loại RNA (mRNA, tRNA, rRNA)', route: '#/rna-transcription/dna-vs-rna?review=1' },
          { id: 'transcription', label: 'Transcription Mechanism (3 Phases)', labelVi: 'Cơ chế phiên mã (3 giai đoạn)', route: '#/rna-transcription/transcription-reverse-transcription?review=1' },
          { id: 'reverseTranscription', label: 'Reverse Transcription Pathway', labelVi: 'Con đường phiên mã ngược', route: '#/rna-transcription/transcription-reverse-transcription?review=1' },
          { id: 'biolexicon', label: 'BioLexicon Terminology', labelVi: 'Thuật ngữ BioLexicon', route: '#/rna-transcription/biolexicon?review=1' }
        ],
        confidenceOptions: ['Not confident', 'A bit unsure', 'Ready to explain'],
        confidenceOptionsVi: ['Chưa tự tin', 'Còn phân vân', 'Sẵn sàng giải thích']
      }
    },

    reviewTargetsSupport: {
      dnaVsRna: { title: 'DNA vs RNA Chemistry', titleVi: 'Hóa học DNA & RNA', route: '#/rna-transcription/dna-vs-rna?review=1' },
      rnaTypes: { title: 'Three Types of RNA', titleVi: 'Ba loại RNA chính', route: '#/rna-transcription/dna-vs-rna?review=1' },
      transcription: { title: 'Transcription Mechanism', titleVi: 'Cơ chế phiên mã', route: '#/rna-transcription/transcription-reverse-transcription?review=1' },
      reverseTranscription: { title: 'Reverse Transcription', titleVi: 'Phiên mã ngược', route: '#/rna-transcription/transcription-reverse-transcription?review=1' },
      biolexicon: { title: 'BioLexicon Terms', titleVi: 'Thuật ngữ BioLexicon', route: '#/rna-transcription/biolexicon?review=1' }
    },

    routes: {
      landing: '#/rna-transcription',
      dashboard: '#/rna-transcription/dashboard',
      journey: '#/rna-transcription/journey',
      discover: '#/rna-transcription/discover',
      biolexicon: '#/rna-transcription/biolexicon',
      dnaVsRna: '#/rna-transcription/dna-vs-rna',
      transcriptionMechanisms: '#/rna-transcription/transcription-reverse-transcription',
      visualLab: '#/rna-transcription/visual-lab',
      practice: '#/rna-transcription/practice',
      practiceResult: '#/rna-transcription/practice-result',
      explain: '#/rna-transcription/explain',
      checkReflect: '#/rna-transcription/check-reflect',
      progress: '#/my-progress/rna-transcription'
    },

    compatibility: {
      storageKey: 'biobridge-rna-transcription-state',
      legacyStorageKey: 'biobridge-rna-transcription-state',
      routePrefix: '#/rna-transcription'
    }
  };

  // Export globally
  if (typeof window !== 'undefined') {
    window.BIOBRIDGE_TOPIC_RNA_TRANSCRIPTION = TOPIC_PACKAGE;

    try {
      if (window.BioBridgeTopicRegistry && typeof window.BioBridgeTopicRegistry.register === 'function') {
        window.BioBridgeTopicRegistry.register(TOPIC_PACKAGE);
      }
    } catch (err) {
      console.error('[RnaTranscription] Failed to register topic package:', err);
    }
  }
})();
