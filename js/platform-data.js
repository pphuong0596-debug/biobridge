// ==========================================================================
// BIOBRIDGE – PLATFORM CURRICULUM CATALOG DATA (STEP 27C)
// Source of truth: docs/27A_PLATFORM_HOME_ARCHITECTURE.md, docs/27C_CURRICULUM_CATALOG_GRADE_SELECTOR.md
// Pure curriculum catalog structure & lookup helpers – Zero Topic content duplication
// ==========================================================================

(function() {
  'use strict';

  const CURRICULUM_GRADES = [
    {
      grade: 10,
      title: 'Biology 10',
      titleVi: 'Sinh học 10',
      subtitle: 'Cell Biology & Microorganisms',
      subtitleVi: 'Sinh học tế bào & Vi sinh vật',
      description: 'Explore cellular organization, biological macromolecules, cell energy transformation (photosynthesis and cellular respiration), cell division, and microorganism biology.',
      descriptionVi: 'Khám phá cấu trúc tế bào, các đại phân tử sinh học, chuyển hóa năng lượng trong tế bào (quang hợp và hô hấp tế bào), chu kỳ tế bào và sinh học vi sinh vật.',
      roadmapDomains: [
        { title: 'Biological Molecules & Cell Structure', titleVi: 'Thành phần hóa học và cấu trúc tế bào' },
        { title: 'Cellular Energy & Enzymes', titleVi: 'Chuyển hóa vật chất và năng lượng trong tế bào' },
        { title: 'Cell Cycle & Division', titleVi: 'Chu kỳ tế bào và phân bào' },
        { title: 'Microorganisms & Viruses', titleVi: 'Sinh học vi sinh vật và virus' }
      ],
      status: 'coming-soon',
      route: '#/learn/10',
      topics: []
    },
    {
      grade: 11,
      title: 'Biology 11',
      titleVi: 'Sinh học 11',
      subtitle: 'Organismal Biology & Physiology',
      subtitleVi: 'Sinh học cơ thể & Sinh lý học',
      description: 'Investigate nutrient transport, gas exchange, circulation, homeostasis, sensory and nervous systems, growth, development, and reproduction in plants and animals.',
      descriptionVi: 'Tìm hiểu trao đổi chất và chuyển hóa năng lượng ở cơ thể, cảm ứng, sinh trưởng, phát triển và sinh sản ở thực vật và động vật.',
      roadmapDomains: [
        { title: 'Metabolism & Energy in Organisms', titleVi: 'Trao đổi chất và chuyển hóa năng lượng ở sinh vật' },
        { title: 'Transport, Circulation & Homeostasis', titleVi: 'Tuần hoàn, bài tiết và cân bằng nội môi' },
        { title: 'Response & Irritability in Plants and Animals', titleVi: 'Cảm ứng ở thực vật và động vật' },
        { title: 'Growth, Development & Reproduction', titleVi: 'Sinh trưởng, phát triển và sinh sản ở sinh vật' }
      ],
      status: 'coming-soon',
      route: '#/learn/11',
      topics: []
    },
    {
      grade: 12,
      title: 'Biology 12',
      titleVi: 'Sinh học 12',
      subtitle: 'Molecular Genetics, Inheritance & Evolution',
      subtitleVi: 'Di truyền phân tử, Quy luật di truyền & Tiến hóa',
      description: 'Master molecular mechanisms of heredity, DNA replication, gene expression, gene regulation, mutations, chromosomal inheritance, and Mendelian genetics.',
      descriptionVi: 'Làm chủ cơ chế di truyền cấp độ phân tử, tái bản DNA, biểu hiện gene, điều hòa hoạt động gene, đột biến, di truyền nhiễm sắc thể và quy luật di truyền.',
      status: 'available',
      route: '#/learn/12',
      topics: [
        // 1. Registered Reference Topic – metadata (title, titleVi, estimatedMinutes, coreTermCount)
        // is resolved dynamically from BioBridgeTopicRegistry.getMetadata('dna-replication')
        {
          topicId: 'dna-replication',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 1,
          catalogStatus: 'available',
          placeholderDescription: 'Understand how DNA is copied accurately before cell division.',
          placeholderDescriptionVi: 'Tìm hiểu cách DNA được sao chép chính xác trước khi tế bào phân chia.'
        },
        // Step 27E27: Active Topic 1 — Gene Structure & Genome (order: 2)
        {
          topicId: 'gene-structure-genome',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 2,
          catalogStatus: 'available',
          placeholderTitle: 'Gene Structure & Genome',
          placeholderTitleVi: 'Gene, cấu trúc gene và hệ gene',
          placeholderDescription: 'Explore what a gene is, its three functional regions, prokaryotic vs eukaryotic gene structure, and the genome.',
          placeholderDescriptionVi: 'Khám phá khái niệm gene, cấu trúc chung 3 vùng của gene, phân biệt gene nhân sơ – nhân thực và hệ gene.'
        },
        // Step 27E33: Active Topic 2 — RNA & Transcription (order: 3)
        {
          topicId: 'rna-transcription',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 3,
          catalogStatus: 'available',
          placeholderTitle: 'RNA & Transcription',
          placeholderTitleVi: 'RNA và quá trình phiên mã',
          placeholderDescription: 'Explore the chemical structure of RNA, the distinct functions of mRNA, tRNA, and rRNA, transcription mechanics, and reverse transcription.',
          placeholderDescriptionVi: 'Tìm hiểu cấu trúc của RNA, chức năng của mRNA, tRNA, rRNA, cơ chế phiên mã bởi RNA polymerase và phiên mã ngược.'
        },
        {
          topicId: 'genetic-code',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 4,
          catalogStatus: 'available',
          placeholderTitle: 'Genetic Code',
          placeholderTitleVi: 'Mã di truyền',
          placeholderDescription: 'Explore triplet codons, start/stop signals, and universal properties of the genetic code.',
          placeholderDescriptionVi: 'Khám phá mã bộ ba, codon mở đầu/kết thúc và các đặc điểm phổ quát của mã di truyền.'
        },
        {
          topicId: 'translation',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 5,
          catalogStatus: 'available',
          placeholderTitle: 'Translation',
          placeholderTitleVi: 'Dịch mã',
          placeholderDescription: 'Decode mRNA codons at ribosomes with tRNA to synthesize polypeptide chains.',
          placeholderDescriptionVi: 'Giải mã các codon trên mRNA tại ribosome cùng tRNA để tổng hợp chuỗi polypeptide.'
        },
        // Legacy / Pre-27E27 Hidden Cluster Entries (preserved for state safety, hidden from active catalog)
        {
          topicId: 'transcription',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 96,
          status: 'legacy',
          catalogStatus: 'legacy',
          hidden: true,
          supersededBy: ['rna-transcription']
        },
        {
          topicId: 'genetic-information-flow',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 97,
          status: 'legacy',
          catalogStatus: 'legacy',
          hidden: true
        },
        {
          topicId: 'gene-to-trait',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 98,
          status: 'legacy',
          catalogStatus: 'legacy',
          hidden: true
        },
        // Step 27E25: Legacy Gene Expression topic (kept for backward compatibility & migration metadata)
        {
          topicId: 'gene-expression',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 99,
          status: 'legacy',
          catalogStatus: 'legacy',
          hidden: true,
          supersededBy: ['gene-structure-genome', 'rna-transcription', 'genetic-code', 'translation'],
          placeholderDescription: 'Follow genetic information from DNA to RNA to protein.',
          placeholderDescriptionVi: 'Khám phá dòng thông tin di truyền từ DNA → RNA → protein.'
        },
        // Step 27E67 Revised 7-Topic Batch — SGK Sinh học 12 Kết nối tri thức
        {
          topicId: 'gene-regulation',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 6,
          catalogStatus: 'available',
          placeholderTitle: 'Gene Regulation',
          placeholderTitleVi: 'Điều hòa biểu hiện gene',
          placeholderDescription: 'Explore the molecular mechanism of the lac operon in E. coli (promoter, operator, structural genes, and repressor).',
          placeholderDescriptionVi: 'Tìm hiểu cơ chế điều hòa operon lac ở E. coli (vùng khởi động, vận hành, các gene cấu trúc và protein ức chế).'
        },
        {
          topicId: 'gene-mutation',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 7,
          catalogStatus: 'available',
          placeholderTitle: 'Gene Mutation',
          placeholderTitleVi: 'Đột biến gene',
          placeholderDescription: 'Examine point mutations (substitution, insertion, deletion), causes, reading frame effects, and biological roles.',
          placeholderDescriptionVi: 'Khám phá đột biến điểm (thay thế, thêm, mất cặp nucleotide), nguyên nhân, biến đổi khung đọc và vai trò sinh học.'
        },
        {
          topicId: 'chromosome',
          subject: 'biology',
          grade: 12,
          domain: 'Chromosomal Inheritance',
          domainVi: 'Di truyền nhiễm sắc thể',
          order: 8,
          catalogStatus: 'available',
          placeholderTitle: 'Chromosome Structure & Function',
          placeholderTitleVi: 'Cấu trúc và chức năng của nhiễm sắc thể',
          placeholderDescription: 'Study eukaryotic chromosome ultrastructure: DNA packaging into nucleosomes, chromatin fibers, loci, and transmission.',
          placeholderDescriptionVi: 'Tìm hiểu cấu trúc siêu hiển vi của nhiễm sắc thể: nucleosome, sợi nhiễm sắc, locus gene và sự truyền đạt thông tin di truyền.'
        },
        {
          topicId: 'chromosome-mutation',
          subject: 'biology',
          grade: 12,
          domain: 'Chromosomal Inheritance',
          domainVi: 'Di truyền nhiễm sắc thể',
          order: 9,
          catalogStatus: 'available',
          placeholderTitle: 'Chromosome Mutation',
          placeholderTitleVi: 'Đột biến nhiễm sắc thể',
          placeholderDescription: 'Explore structural chromosome mutations (break/rejoin) and numerical mutations (aneuploidy nondisjunction and polyploidy).',
          placeholderDescriptionVi: 'Tìm hiểu đột biến cấu trúc (đứt gãy/nối lại) và đột biến số lượng nhiễm sắc thể (lệch bội không phân li và đa bội).'
        },
        {
          topicId: 'mendelian-genetics',
          subject: 'biology',
          grade: 12,
          domain: 'Classical Genetics',
          domainVi: 'Quy luật di truyền',
          order: 10,
          catalogStatus: 'available',
          placeholderTitle: 'Mendelian Genetics',
          placeholderTitleVi: 'Học thuyết di truyền của Mendel',
          placeholderDescription: 'Analyze Mendel’s laws of segregation and independent assortment and their cellular basis during meiosis.',
          placeholderDescriptionVi: 'Phân tích quy luật phân li, phân li độc lập của Mendel và cơ sở tế bào học trong giảm phân.'
        },
        // Legacy entries for backwards compatibility and alias resolution
        {
          topicId: 'mutation',
          subject: 'biology',
          grade: 12,
          domain: 'Molecular Genetics',
          domainVi: 'Di truyền phân tử',
          order: 94,
          status: 'legacy',
          catalogStatus: 'legacy',
          hidden: true,
          supersededBy: ['gene-mutation', 'chromosome-mutation']
        },
        {
          topicId: 'chromosomes',
          subject: 'biology',
          grade: 12,
          domain: 'Chromosomal Inheritance',
          domainVi: 'Di truyền nhiễm sắc thể',
          order: 95,
          status: 'legacy',
          catalogStatus: 'legacy',
          hidden: true,
          supersededBy: ['chromosome']
        }
      ]
    }
  ];

  const BioBridgeCurriculumCatalog = {
    version: 1,
    subject: 'biology',
    grades: CURRICULUM_GRADES,

    listGrades: function() {
      return CURRICULUM_GRADES.slice();
    },

    getGrade: function(grade) {
      if (grade === null || grade === undefined || grade === '' || typeof grade === 'boolean' || Array.isArray(grade)) {
        return null;
      }
      const gNum = Number(grade);
      if (gNum !== 10 && gNum !== 11 && gNum !== 12) return null;
      return CURRICULUM_GRADES.find(function(item) {
        return item.grade === gNum;
      }) || null;
    },

    getTopicsByGrade: function(grade, options) {
      const gradeObj = this.getGrade(grade);
      if (!gradeObj || !Array.isArray(gradeObj.topics)) return [];
      const isClusterActive = typeof window !== 'undefined' && !!window.BioBridgeGeneClusterData;
      let list = gradeObj.topics.slice();
      if (isClusterActive) {
        if (!options || !options.includeLegacy) {
          list = list.filter(function(t) {
            if (!t) return false;
            if (t.topicId === 'gene-expression' || t.status === 'legacy' || t.catalogStatus === 'legacy' || t.hidden === true) {
              return false;
            }
            return true;
          });
        }
      } else {
        list = list.filter(function(t) {
          if (!t) return false;
          if (t.topicId === 'gene-expression' || t.status === 'legacy' || t.catalogStatus === 'legacy' || t.hidden === true) {
            return false;
          }
          if (['genetic-information-flow', 'transcription', 'gene-to-trait'].indexOf(t.topicId) !== -1) {
            return false;
          }
          return true;
        });
      }
      return list.sort(function(a, b) {
        return (a.order || 0) - (b.order || 0);
      });
    },

    getTopicEntry: function(topicId) {
      if (!topicId || typeof topicId !== 'string') return null;
      for (let i = 0; i < CURRICULUM_GRADES.length; i++) {
        const g = CURRICULUM_GRADES[i];
        if (!Array.isArray(g.topics)) continue;
        for (let j = 0; j < g.topics.length; j++) {
          if (g.topics[j] && g.topics[j].topicId === topicId) {
            return g.topics[j];
          }
        }
      }
      return null;
    },

    getGradeCounts: function(grade) {
      const topics = this.getTopicsByGrade(grade);
      const reg = (typeof window !== 'undefined' && window.BioBridgeTopicRegistry) ? window.BioBridgeTopicRegistry : null;
      let availableCount = 0;
      let comingSoonCount = 0;

      topics.forEach(function(entry) {
        if (!entry || !entry.topicId) return;
        const isReg = !!(reg && typeof reg.has === 'function' && reg.has(entry.topicId));
        const isComingSoon = !isReg || entry.catalogStatus === 'coming-soon' || entry.catalogStatus === 'locked';
        if (isComingSoon) {
          comingSoonCount++;
        } else {
          availableCount++;
        }
      });

      return {
        totalCount: topics.length,
        availableCount: availableCount,
        comingSoonCount: comingSoonCount
      };
    }
  };

  if (typeof window !== 'undefined') {
    window.BioBridgeCurriculumCatalog = BioBridgeCurriculumCatalog;
  }

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = BioBridgeCurriculumCatalog;
  }
})();
