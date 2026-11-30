/**
 * BioBridge Visual Lab V2 - DNA Replication Configuration
 * Mechanism-First Redesign (Step 27E21)
 * Action → Visible Biological Change → Explanation → Next Mission
 */
(function() {
  'use strict';

  var DNA_CONFIG = {
    topicId: 'dna-replication',
    topicName: 'DNA Replication',
    topicNameVi: 'Tái bản DNA',
    practiceRoute: '#/dna-replication/practice',
    progressRoute: '#/my-progress',
    journeyRoute: '#/dna-replication/journey?review=1',

    tools: [
      {
        id: 'helicase',
        name: 'DNA Helicase',
        nameVi: 'Enzyme Helicase',
        icon: '🧬⚡',
        badge: 'ENZYME',
        color: '#15803d',
        role: 'Unwinds double helix by breaking H-bonds'
      },
      {
        id: 'tag3p1',
        name: '3′ End Tag',
        nameVi: 'Đầu 3′ (Mạch trên)',
        icon: '3′',
        badge: 'POLARITY',
        color: '#1d4ed8',
        role: 'Upper template left 3′-end'
      },
      {
        id: 'tag5p1',
        name: '5′ End Tag',
        nameVi: 'Đầu 5′ (Mạch trên)',
        icon: '5′',
        badge: 'POLARITY',
        color: '#1d4ed8',
        role: 'Upper template fork 5′-end'
      },
      {
        id: 'tag5p2',
        name: '5′ End Tag',
        nameVi: 'Đầu 5′ (Mạch dưới)',
        icon: '5′',
        badge: 'POLARITY',
        color: '#7c3aed',
        role: 'Lower template left 5′-end'
      },
      {
        id: 'tag3p2',
        name: '3′ End Tag',
        nameVi: 'Đầu 3′ (Mạch dưới)',
        icon: '3′',
        badge: 'POLARITY',
        color: '#7c3aed',
        role: 'Lower template fork 3′-end'
      },
      {
        id: 'rnaPrimer',
        name: 'RNA Primer',
        nameVi: 'Đoạn mồi RNA',
        icon: '🏷️',
        badge: 'PRIMER',
        color: '#ea580c',
        role: 'Provides essential free 3′-OH group'
      },
      {
        id: 'dnaPolymerase',
        name: 'DNA Polymerase III',
        nameVi: 'DNA Pol III',
        icon: '🧬⏩',
        badge: 'ENZYME',
        color: '#0284c7',
        role: 'Synthesizes new strand strictly 5′➔3′'
      },
      {
        id: 'okazakiPrimer',
        name: 'Multiple RNA Primers',
        nameVi: 'Nhiều đoạn mồi RNA',
        icon: '🏷️🏷️',
        badge: 'PRIMER',
        color: '#ea580c',
        role: 'Provides 3′-OH for each Okazaki fragment'
      },
      {
        id: 'okazakiFragment',
        name: 'Okazaki Fragments',
        nameVi: 'Các đoạn Okazaki',
        icon: '━ ━',
        badge: 'STRAND',
        color: '#d97706',
        role: 'Discontinuous fragments away from fork'
      },
      {
        id: 'dnaLigase',
        name: 'DNA Ligase',
        nameVi: 'Enzyme DNA Ligase',
        icon: '🔗✨',
        badge: 'ENZYME',
        color: '#9333ea',
        role: 'Seals sugar-phosphate backbone nicks'
      }
    ],

    missions: [
      {
        id: 1,
        name: 'Open the DNA Helix',
        nameVi: 'Mở xoắn phân tử DNA',
        goal: 'Helicase unwinds the double helix at the replication fork.',
        goalVi: 'Helicase tháo xoắn và tách mạch kép tại chạc tái bản.',
        action: 'Drag Helicase to the replication fork region.',
        actionVi: 'Kéo Helicase đặt vào vùng chạc tái bản.',
        requiredTools: ['helicase'],
        targetMapping: {
          helicase: 'zone-fork-helicase'
        },
        scienceRule: 'DNA Helicase breaks hydrogen bonds between complementary base pairs to separate parental strands.',
        scienceRuleVi: 'DNA Helicase cắt đứt liên kết hydrogen giữa các cặp base bổ sung để tách mạch kép.',
        hintText: 'Position Helicase directly at the replication fork region where the duplex unwinds.',
        hintTextVi: 'Đặt Helicase ngay tại điểm giao nhau của chạc tái bản nơi phân tử DNA mở xoắn.',
        hintHighlight: 'Look at the pulsing green guide ring at the replication fork center.',
        hintGhost: 'Snap Helicase to the fork center to open the parental DNA.',
        successMessage: '✓ Helicase opened the parental DNA double helix, forming the replication fork.'
      },
      {
        id: 2,
        name: 'Identify Template Strand Polarities',
        nameVi: 'Xác định chiều mạch khuôn đối song',
        goal: 'Place the 3′ and 5′ labels on both template strands to establish orientation.',
        goalVi: 'Gắn nhãn đầu 3′ và 5′ vào cả hai mạch khuôn đối song song.',
        action: 'Place the 3′ and 5′ labels at the four strand ends.',
        actionVi: 'Đặt các nhãn 3′ và 5′ vào 4 đầu mút của hai mạch khuôn.',
        requiredTools: ['tag3p1', 'tag5p1', 'tag5p2', 'tag3p2'],
        targetMapping: {
          tag3p1: 'zone-end-upper-left',
          tag5p1: 'zone-end-upper-fork',
          tag5p2: 'zone-end-lower-left',
          tag3p2: 'zone-end-lower-fork'
        },
        scienceRule: 'Antiparallel template polarity dictates opposite synthesis directions.',
        scienceRuleVi: 'Hai mạch khuôn đối song quy định chiều tổng hợp ngược nhau.',
        hintText: 'Upper template runs 3′→5′ into fork; lower template runs 5′→3′ into fork.',
        hintTextVi: 'Mạch trên chạy 3′→5′ vào chạc; mạch dưới chạy 5′→3′ vào chạc.',
        hintHighlight: 'Four glowing polarity drop targets are highlighted at the strand ends.',
        hintGhost: 'Match 3′ to upper-left & lower-fork; match 5′ to upper-fork & lower-left.',
        successMessage: '✓ Antiparallel polarity identified. DNA polymerase reads each template in the 3′ → 5′ direction.'
      },
      {
        id: 3,
        name: 'Build the Leading Strand',
        nameVi: 'Tổng hợp mạch dẫn đầu (Leading Strand)',
        goal: 'Synthesize the leading strand continuously 5′ → 3′ toward the fork.',
        goalVi: 'Tổng hợp liên tục mạch dẫn đầu theo chiều 5′ → 3′ hướng vào chạc.',
        action: 'Place one RNA primer, then position DNA polymerase at its 3′-OH end.',
        actionVi: 'Đặt đoạn mồi RNA, sau đó gắn DNA Polymerase vào đầu 3′-OH để tổng hợp.',
        requiredTools: ['rnaPrimer', 'dnaPolymerase'],
        targetMapping: {
          rnaPrimer: 'zone-leading-primer',
          dnaPolymerase: 'zone-leading-pol'
        },
        scienceRule: 'DNA Polymerase III synthesizes continuously 5′→3′ toward the advancing replication fork.',
        scienceRuleVi: 'DNA Polymerase III tổng hợp mạch mới liên tục theo chiều 5′→3′ hướng vào chạc.',
        hintText: 'Place RNA Primer on the upper template, then position DNA Polymerase at the 3′-OH end.',
        hintTextVi: 'Gắn mồi RNA trên mạch khuôn trên, sau đó gắn DNA Pol vào đầu 3′-OH.',
        hintHighlight: 'The upper strand synthesis zone is highlighted.',
        hintGhost: 'Assemble RNA primer and DNA polymerase to activate continuous 5′→3′ synthesis.',
        successMessage: '✓ The leading strand is synthesized continuously in the 5′ → 3′ direction toward the fork.'
      },
      {
        id: 4,
        name: 'Lagging Strand — Okazaki Fragments',
        nameVi: 'Mạch gián đoạn — Các đoạn Okazaki',
        goal: 'Synthesize discrete Okazaki fragments (at least 3) discontinuously away from the fork.',
        goalVi: 'Tổng hợp ít nhất 3 đoạn Okazaki gián đoạn rời xa chạc tái bản.',
        action: 'Place RNA primers and DNA polymerase to build 3 discrete Okazaki fragments.',
        actionVi: 'Đặt các đoạn mồi RNA và DNA Polymerase để tạo 3 đoạn Okazaki gián đoạn.',
        requiredTools: ['okazakiPrimer', 'okazakiFragment'],
        targetMapping: {
          okazakiPrimer: 'zone-lagging-primers',
          okazakiFragment: 'zone-okazaki-fragments'
        },
        scienceRule: 'Each Okazaki fragment begins with an RNA primer and is synthesized strictly 5′→3′ away from the fork.',
        scienceRuleVi: 'Mỗi đoạn Okazaki bắt đầu bằng một đoạn mồi RNA và tổng hợp nghiêm ngặt theo chiều 5′→3′ rời xa chạc.',
        hintText: 'Three distinct Okazaki fragments grow 5′→3′ away from the fork on the lower template.',
        hintTextVi: 'Ba đoạn Okazaki riêng biệt kéo dài theo chiều 5′→3′ rời xa chạc trên mạch khuôn dưới.',
        hintHighlight: 'The lower template fragment zones are highlighted.',
        hintGhost: 'Place primers and fragments into the discontinuous synthesis zone.',
        successMessage: '✓ Three distinct Okazaki fragments synthesized 5′ → 3′. RNA primers will be replaced by DNA before ligation.'
      },
      {
        id: 5,
        name: 'Lagging Strand — Completed (Ligase Seal)',
        nameVi: 'Hàn gắn khe hở bằng DNA Ligase',
        goal: 'Seal phosphodiester nicks between adjacent DNA fragments into an unbroken completed strand.',
        goalVi: 'Hàn gắn các khe hở phosphodiester giữa các đoạn Okazaki để hoàn tất mạch gián đoạn.',
        action: 'Deploy DNA Ligase to seal each nick between adjacent Okazaki fragments.',
        actionVi: 'Dùng DNA Ligase để hàn gắn từng khe hở giữa các đoạn Okazaki.',
        requiredTools: ['dnaLigase'],
        targetMapping: {
          dnaLigase: 'zone-ligase-seal'
        },
        scienceRule: 'DNA Ligase seals backbone nicks with phosphodiester bonds without adding nucleotides or replacing primers.',
        scienceRuleVi: 'DNA Ligase hàn gắn khe hở bằng liên kết phosphodiester, không thêm nucleotide và không thay mồi.',
        hintText: 'Target DNA Ligase at the nicks between adjacent Okazaki fragments.',
        hintTextVi: 'Đặt DNA Ligase tại các khe hở giữa các đoạn Okazaki liền kề.',
        hintHighlight: 'The nick junctions between fragments are pulsing with purple highlights.',
        hintGhost: 'Drop DNA Ligase directly into the nicks to complete the lagging strand.',
        successMessage: '✓ DNA ligase sealed all nicks between adjacent fragments, completing the continuous lagging strand.'
      }
    ],

    evidence: [
      { text: 'DNA Helicase unwinds the parental double helix at the replication fork.', textVi: 'DNA Helicase tháo xoắn phân tử mẹ tại chạc chữ Y.' },
      { text: 'Antiparallel template polarity verified (Upper 3′➔5′, Lower 5′➔3′).', textVi: 'Kiểm chứng chiều đối song song mạch khuôn (Mạch trên 3′➔5′, mạch dưới 5′➔3′).' },
      { text: 'Leading strand synthesized continuously strictly 5′➔3′ toward fork.', textVi: 'Mạch dẫn đầu tổng hợp liên tục nghiêm ngặt theo chiều 5′➔3′ hướng vào chạc.' },
      { text: 'Lagging strand synthesized discontinuously away from fork as Okazaki fragments.', textVi: 'Mạch gián đoạn tổng hợp rời rạc thành các đoạn Okazaki rời xa chạc tái bản.' },
      { text: 'DNA Ligase seals sugar-phosphate backbone nicks with covalent phosphodiester bonds.', textVi: 'DNA Ligase hàn gắn khung đường-phosphate bằng liên kết phosphodiester bền vững.' }
    ],

    scienceRules: [
      { text: 'Synthesis Polarity: DNA Polymerases can ONLY add nucleotides to free 3′-OH (strict 5′➔3′ direction).', textVi: 'Chiều tổng hợp: DNA Polymerase CHỈ có thể gắn nucleotide vào đầu 3′-OH tự do (chiều 5′➔3′).' },
      { text: 'Complementary Base Pairing: A pairs with T (2 H-bonds), G pairs with C (3 H-bonds).', textVi: 'Nguyên tắc bổ sung: A liên kết với T (2 liên kết H), G liên kết với C (3 liên kết H).' },
      { text: 'Antiparallel Templates: Asymmetric replication fork requires leading and lagging strands.', textVi: 'Khuôn đối song: Bất đối xứng chạc tái bản dẫn đến một mạch liên tục và một mạch gián đoạn.' },
      { text: 'Primer Dependency: DNA polymerases require an RNA primer providing initial 3′-OH.', textVi: 'Cần đoạn mồi: DNA polymerase không thể tự khởi đầu chuỗi mới mà cần đoạn mồi RNA.' },
      { text: 'Semi-Conservative: Each daughter duplex contains one original parental and one new daughter strand.', textVi: 'Bán bảo tồn: Mỗi phân tử DNA con tạo thành chứa một mạch gốc và một mạch mới.' }
    ],

    rules: [
      { text: 'Synthesis Polarity: DNA Polymerases can ONLY add nucleotides to free 3′-OH (strict 5′➔3′ direction).', textVi: 'Chiều tổng hợp: DNA Polymerase CHỈ có thể gắn nucleotide vào đầu 3′-OH tự do (chiều 5′➔3′).' },
      { text: 'Complementary Base Pairing: A pairs with T (2 H-bonds), G pairs with C (3 H-bonds).', textVi: 'Nguyên tắc bổ sung: A liên kết với T (2 liên kết H), G liên kết với C (3 liên kết H).' },
      { text: 'Antiparallel Templates: Asymmetric replication fork requires leading and lagging strands.', textVi: 'Khuôn đối song: Bất đối xứng chạc tái bản dẫn đến một mạch liên tục và một mạch gián đoạn.' },
      { text: 'Primer Dependency: DNA polymerases require an RNA primer providing initial 3′-OH.', textVi: 'Cần đoạn mồi: DNA polymerase không thể tự khởi đầu chuỗi mới mà cần đoạn mồi RNA.' },
      { text: 'Semi-Conservative: Each daughter duplex contains one original parental and one new daughter strand.', textVi: 'Bán bảo tồn: Mỗi phân tử DNA con tạo thành chứa một mạch gốc và một mạch mới.' }
    ]
  };

  window.BioBridgeDNAVisualLabConfig = DNA_CONFIG;
})();
