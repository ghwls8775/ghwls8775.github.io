export const focusAreas = [
  {
    mark: '01',
    title: 'Cycle Restrictions & Extremal Problems',
    text: 'Studying how restrictions on cycle lengths constrain graph structure, with particular attention to Turán-type problems and Dean’s conjecture.',
    tags: ['Cycles', 'Turán-type problems', 'Dean’s conjecture'],
  },
  {
    mark: '02',
    title: 'Connectivity-Preserving Deletion',
    text: 'Determining when an edge, matching, path, or tree can be deleted while preserving connectivity in a graph or digraph.',
    tags: ['Subgraph deletion', 'Connectivity', 'Removable structures'],
  },
  {
    mark: '03',
    title: 'Combinatorial Matrix Theory',
    text: 'Using graph-theoretic decompositions to study symmetric Toeplitz and Hankel matrices and develop discrete algorithms.',
    tags: ['Toeplitz & Hankel', 'Decomposition', 'Algorithms'],
  },
];

export const preprints = [
  ['Removable matchings in cubic graphs', 'with Shinya Fujita', 'https://arxiv.org/abs/2612.16664', '2612.16664'],
  ['Minimum degree thresholds for even cycle residues', 'with Masaki Kashima, Shun-ichi Maezawa, Boram Park', 'https://arxiv.org/abs/2611.22346', '2611.22346'],
  ['On strong odd colorings of sparse graphs', 'with Ilkyoo Choi', 'https://arxiv.org/abs/2610.34874', '2610.34874'],
  ['Connectivity keeping paths in digraphs', 'with Boram Park, Homoon Ryu', 'https://arxiv.org/abs/2608.25240', '2608.25240'],
  ["A sharp extension of Halin's removable-edge theorem to matchings", '', 'https://arxiv.org/abs/2608.09394', '2608.09394'],
  ['Minimum degree conditions for removable matchings in k-connected graphs', 'with Ringi Kim, Boram Park', 'https://arxiv.org/abs/2607.17533', '2607.17533'],
  ['On 2-connected graphs without cycles of length 1 modulo 3', 'with Yandong Bai, Binlong Li, Boram Park, Homoon Ryu', 'https://arxiv.org/abs/2606.02356', '2606.02356'],
  ['Existence of cycles of length divisible by 3 or 4', 'with Ilkyoo Choi, Ringi Kim, Boram Park', 'https://arxiv.org/abs/2605.02731', '2605.02731'],
  ['Connectivity keeping trees in triangle-free graphs', 'with Shinya Fujita, Boram Park, Homoon Ryu', 'https://arxiv.org/abs/2511.06622', '2511.06622'],
  ['On 2-connected graphs avoiding cycles of length 0 modulo 4', 'with Boram Park, Homoon Ryu', 'https://arxiv.org/abs/2507.12798', '2507.12798'],
  ['Linear-time computation of the Frobenius normal form for symmetric Toeplitz matrices via graph-theoretic decomposition', 'with Homoon Ryu', 'https://arxiv.org/abs/2505.20811', '2505.20811'],
  ['Competition-common enemy graphs of degree-bounded digraphs', 'with Myungho Choi, Suh-Ryung Kim', 'https://arxiv.org/abs/2405.13363', '2405.13363'],
  ['Digraphs in which every t vertices share exactly λ out-neighbors and exactly λ in-neighbors', 'with Suh-Ryung Kim', 'https://arxiv.org/abs/2405.13293', '2405.13293'],
  ['Planarity of generalized ladder graphs', 'with Suh-Ryung Kim, Homoon Ryu', 'https://arxiv.org/abs/2208.13637', '2208.13637'],
] as const;

export const published = [
  ['Digraphs in which every t vertices have exactly λ common out-neighbors', 'with Myungho Choi, Suh-Ryung Kim', 'Discrete Mathematics, 348(10):114580 (2025)', 'https://www.sciencedirect.com/science/article/pii/S0012365X25001888?dgcid=author#bl0010', 'https://arxiv.org/abs/2405.02662'],
  ['Structural properties of symmetric Toeplitz and Hankel matrices', 'with Homoon Ryu', 'Linear Algebra and its Applications, 708:204–216 (2025)', 'https://www.sciencedirect.com/science/article/pii/S0024379524004518?via%3Dihub', 'https://arxiv.org/abs/2410.13129'],
  ['A digraph version of the Friendship Theorem', 'with Myungho Choi, Suh-Ryung Kim', 'Discrete Mathematics, 348(1):114238 (2025)', 'https://www.sciencedirect.com/science/article/pii/S0012365X24003698?via%3Dihub', 'https://arxiv.org/abs/2305.04058'],
  ['Competition graphs of degree bounded digraphs', 'with Suh-Ryung Kim', 'Discrete Applied Mathematics, 343:106–114 (2024)', 'https://www.sciencedirect.com/science/article/pii/S0166218X23003840?via%3Dihub', 'https://arxiv.org/abs/2307.11625'],
] as const;

export const upcomingTalks = [] as const;

export const internationalTalks = [
  { type: 'Contributed', event: 'SIAM Conference on Discrete Mathematics (DM26)', eventUrl: 'https://www.siam.org/conferences-events/siam-conferences/dm26/', date: 'June 22–25, 2026', place: 'University of California San Diego, San Diego, United States', placeBreakBeforeCity: true, title: 'Connectivity keeping trees in triangle-free graphs', deck: 'https://drive.google.com/file/d/13PMlAw3kh6Eb_vCJ7uAhFVih5w_2Uu0q/view?usp=sharing' },
  { type: 'Contributed', event: 'International Workshop on Discrete Mathematics and Algorithms 2026', eventUrl: 'https://onolab.github.io/dma2026/', date: 'Mar 16–18, 2026', place: 'Kunibiki Messe, Matsue, Japan', title: 'On 2-connected graphs avoiding cycles of length 0 modulo 4', deck: 'https://drive.google.com/file/d/1Gzee8hJr78tdNkw47CFwXfG79QDnQtyl/view?usp=sharing' },
  { type: 'Minisymposium', event: 'The 26th Conference of the International Linear Algebra Society', eventUrl: 'https://ilas2025.tw', date: 'June 23–27, 2025', place: 'National Sun Yat-sen University, Kaohsiung, Taiwan', title: 'Structural properties of symmetric Toeplitz and Hankel matrices', deck: 'https://drive.google.com/file/d/1hXYyYIAJ-0qjjctAogekznAt9_TYKbZO/view?usp=drive_link' },
  { type: 'Contributed', event: 'CanaDAM 2025', eventUrl: 'https://canadam.ca/2025', date: 'May 20–23, 2025', place: 'University of Ottawa, Ottawa, Canada', title: 'Directed analogues of Friendship graphs', deck: 'https://drive.google.com/file/d/1j-_QClz_5RBgyF3euA7lTQGN5yT8AWrm/view?usp=drive_link' },
] as const;

export const domesticTalks = [
  { type: 'Contributed', event: '2026 KMS Annual Meeting', eventUrl: 'https://www.kms.or.kr/conference/2026_fall/', date: 'Oct 29–31, 2026', place: 'GIST, Gwangju, Korea', title: 'On reconfiguration graphs induced by rainbow spanning trees', deck: '' },
  { type: 'Contributed', event: '2026 Combinatorics Workshop', eventUrl: 'https://cw2026.combinatorics.kr/', date: 'Oct 21, 2026', place: 'Konjiam Resort, Gwangju-si, Korea', title: 'Minimum degree conditions for removable matchings in k-connected graphs', deck: 'https://drive.google.com/file/d/1qiTYhaUKZAwnybgBVrmcKAZSnQugPpl1/view' },
  { type: 'Invited', event: 'Combinatorics Seminar at HY', eventUrl: 'https://sites.google.com/view/hy-combinatorics-seminar', date: 'Oct 6, 2026', place: 'Hanyang University, Seoul, Korea', title: 'A sharp extension of Halin’s removable-edge theorem to matchings', deck: 'https://drive.google.com/file/d/1OIUqI1T81gXDRJycYkziqGsTpxbUd1IO/view' },
  { type: 'Invited', event: 'One-Day Workshop on Graph Theory', eventUrl: '', date: 'Aug 21, 2026', place: 'Seoul National University, Seoul, Korea', title: 'Cycles modulo 3 and 4: Extremal and Structural results', deck: 'https://drive.google.com/file/d/1AoXRmWYkuGq2Po5zOUFlAnzs3IrS_qRY/view?usp=sharing' },
  { type: 'Invited', event: '35th KIAS Combinatorics Workshop', eventUrl: 'https://events.kias.re.kr/h/combinatorics/?pageNo=6104', date: 'Dec 22–24, 2025', place: 'Shilla Stay Haeundae, Busan, Korea', title: 'Connectivity keeping subgraph deletion problem', deck: 'https://drive.google.com/file/d/1cNTBKQgZ7_JPj34H5ZQPSoQYpHX8mF9e/view?usp=drive_link' },
  { type: 'Invited', event: 'KPPY 100 (Young Seminar)', eventUrl: 'https://kppy.siggers.work/kppy-100/', date: 'Sep 19–21, 2025', place: 'Kolon Hotel, Gyeongju, Korea', title: 'On 2-connected graphs avoiding cycles of length 0 modulo 4', deck: 'https://drive.google.com/file/d/1cSAUaZkc0uDMoJsBLSUG8HkseWFWjeU9/view?usp=drive_link' },
  { type: 'Invited', event: '2025 Korean Student Combinatorics Workshop', eventUrl: 'https://indico.ibs.re.kr/event/932/', date: 'Aug 20–24, 2025', place: 'The-K Hotel Gyeongju, Gyeongju, Korea', title: 'Things I worry about as a Postdoc', deck: '' },
  { type: 'Invited', event: 'SUNY Korea Combinatorics Seminar', eventUrl: 'https://sites.google.com/view/cwheo/home/seminars', date: 'July 15, 2025', place: 'SUNY Korea, Incheon, Korea', title: 'Directed analogues of Friendship graphs', deck: '' },
  { type: 'Contributed', event: '2024 KMS Annual Meeting', eventUrl: 'https://www.kms.or.kr/conference/2024_fall/', date: 'Oct 24–26, 2024', place: 'Sungkyunkwan University, Suwon, Korea', title: 'Digraphs in which every t vertices share exactly λ out-neighbors and exactly λ in-neighbors', deck: 'https://drive.google.com/file/d/1TdywDgkUzad1J15WlWMiLJEaPBgqvEL_/view?usp=sharing' },
  { type: 'Contributed', event: '2023 KMS Annual Meeting', eventUrl: 'https://www.kms.or.kr/conference/2023_fall/', date: 'Oct 26–28, 2023', place: 'Seoul National University, Seoul, Korea', title: 'Competition graphs of degree bounded digraphs', deck: 'https://drive.google.com/file/d/1Armxld5HP8B9EAf-C7BDOWhQOJKU4F1r/view?usp=sharing' },
  { type: 'Invited', event: 'AORC Monthly Seminar', eventUrl: 'https://swb.skku.edu/aorc/index.do', date: 'May 26, 2023', place: 'Sungkyunkwan University, Suwon, Korea', title: 'A digraph version of the Friendship Theorem', deck: '' },
] as const;

export const publicTalks = [
  ['Outreach', 'Outreach Program · Baewha Girls’ High School', 'Sep 3, 2026', 'KIAS, Seoul, Korea', 'Choosing a Path in Mathematics: Research, Careers, and Opportunities', [['Instagram', 'https://www.instagram.com/p/Dc-oGCCmGAf/?img_index=5&stkn=MWh6eTZ5ajhuOWxmZw==']]],
  ['Public Lecture', 'AI·Math Academy · KIAS & Dongdaemun-gu Office', 'Feb 5, 2026', 'KIAS, Seoul, Korea', 'Discovering hidden connections in the World through Graphs', [['Program', 'https://www.ddm.go.kr/www/selectUserOnlineReceptionView.do?key=96&programKey=767'], ['Video', 'https://youtu.be/Pb1UxkjHAkw?si=p1sGhG1GiPq9TctG']]],
  ['Outreach', 'Outreach Program · UNIST Mathematics & Physics Club', 'Sep 26, 2025', 'KIAS, Seoul, Korea', 'Careers in Mathematics: What it means to do Mathematical Research', [['Instagram', 'https://www.instagram.com/p/DPSc3TZElij/?igsh=eWNkbjFhM3ZxaTht'], ['Video', 'https://youtu.be/kXvi9lwfkNE?si=M-xP99FkNwBhFmFb']]],
  ['Outreach', 'Outreach Program · Mokpo Deogin High School', 'Sep 5, 2025', 'KIAS, Seoul, Korea', "A Mathematician's Career Path and Research", [['Instagram', 'https://instagram.com/p/DOnUJx3EsKx/?utm_source=qr'], ['Video', 'https://youtu.be/kqqqeAQzmps?feature=shared']]],
] as const;

export const collaborators = [
  ['Yandong Bai', 'https://teacher.nwpu.edu.cn/baiyandong.html'],
  ['Ilkyoo Choi', 'https://sites.google.com/view/ilkyoochoi'],
  ['Myungho Choi', 'https://www.researchgate.net/profile/Choi-Myungho'],
  ['Shinya Fujita', 'https://www2u.biglobe.ne.jp/~sfujita/newmath.htm'],
  ['Masaki Kashima', 'https://sites.google.com/view/masaki-kashima-webpage/home'],
  ['Ringi Kim', 'https://sites.google.com/view/ringikim/home'],
  ['Suh-Ryung Kim', 'https://mathed.snu.ac.kr/snu__professor/%EA%B9%80%EC%84%9C%EB%A0%B9/'],
  ['Binlong Li', 'https://teacher.nwpu.edu.cn/libinlong.html'],
  ['Shun-ichi Maezawa', 'https://smaezawa.org/'],
  ['Boram Park', 'https://borampark.com/'],
  ['Homoon Ryu', 'https://hmryu.com/'],
] as const;

type NewsItem = {
  date: string;
  dateTime?: string;
  label: string;
  title: string;
  href: string;
  text: string;
  image?: {
    kind?: 'paper' | 'photo';
    src: string;
    alt: string;
    width: number;
    height: number;
    href?: string;
    caption?: string;
    credit?: string;
    sourceUrl?: string;
  };
};

export const newsItems: readonly NewsItem[] = [
  { date: 'December 11, 2026', dateTime: '2026-12-11', label: 'Submitted', title: 'Removable matchings in cubic graphs', href: 'https://arxiv.org/abs/2612.16664', text: 'In joint work with Shinya Fujita, we prove sharp bounds for the size of a matching that can be deleted from a cubic graph while preserving connectivity or 2-connectivity and avoiding a prescribed edge.', image: {"kind":"paper","src":"/news/arxiv-2612.16664v1-header.png","alt":"Title and authors from Removable matchings in cubic graphs, arXiv:2612.16664v1","width":1200,"height":400,"href":"https://arxiv.org/pdf/2612.16664v1","caption":"arXiv:2612.16664v1 · Title and authors"} },
  { date: 'November 2026', dateTime: '2026-11', label: 'Submitted', title: 'Minimum degree thresholds for even cycle residues', href: 'https://arxiv.org/abs/2611.22346', text: 'In joint work with Masaki Kashima, Shun-ichi Maezawa, and Boram Park, we determine the sharp minimum degree threshold for cycles whose length is divisible by an even integer at least four.', image: {"kind":"paper","src":"/news/arxiv-2611.22346v1-header.png","alt":"Title and authors from Minimum degree thresholds for even cycle residues, arXiv:2611.22346v1","width":1200,"height":400,"href":"https://arxiv.org/pdf/2611.22346v1","caption":"arXiv:2611.22346v1 · Title and authors"} },
  { date: 'October 21, 2026', label: 'Talk', title: 'Minimum degree conditions for removable matchings in k-connected graphs', href: 'https://drive.google.com/file/d/1qiTYhaUKZAwnybgBVrmcKAZSnQugPpl1/view', text: 'I gave a contributed talk at the 2026 Combinatorics Workshop at Konjiam Resort in Gwangju-si, Korea.', image: {"kind": "photo", "src": "/news/combinatorics-workshop-2026-group.jpg", "alt": "Participants at the 2026 Combinatorics Workshop in Gonjiam, Korea", "width": 2000, "height": 930, "href": "https://cw2026.combinatorics.kr/assets/cw2026.jpeg", "caption": "Participants of the 2026 Combinatorics Workshop.", "credit": "2026 Combinatorics Workshop / IBS DIMAG", "sourceUrl": "https://cw2026.combinatorics.kr/en/"} },
  { date: 'October 6, 2026', label: 'Talk', title: 'A sharp extension of Halin’s removable-edge theorem to matchings', href: 'https://drive.google.com/file/d/1OIUqI1T81gXDRJycYkziqGsTpxbUd1IO/view', text: 'I gave an invited talk at the Combinatorics Seminar at Hanyang University in Seoul.' },
  {
    date: 'September 28, 2026',
    dateTime: '2026-09-28',
    label: 'Symposium',
    title: 'Moderator at the KIAS 30th Anniversary Symposium',
    href: 'https://sites.google.com/view/kias30th/symposium',
    text: 'I served as moderator for “AI and Collective Intelligence: Between Mediation, Emergence, and Agency,” the KIAS 30th Anniversary Symposium held at KIAS in Seoul.',
    image: {
      src: '/news/kias-30th-anniversary-symposium-2026.jpg',
      alt: 'KIAS 30th Anniversary Symposium poster, September 28, 2026, listing Hojin Chu as moderator',
      width: 1280,
      height: 1793,
      href: '/news/kias-30th-anniversary-symposium-2026.jpg',
      caption: 'Official KIAS symposium poster. Select to view full size.',
    },
  },
  { date: 'August 2026', label: 'Submitted', title: 'Connectivity keeping paths in digraphs', href: 'https://arxiv.org/abs/2608.25240', text: 'A new manuscript on connectivity-keeping paths in digraphs is now available on arXiv, in joint work with Boram Park and Homoon Ryu.', image: {"kind": "paper", "src": "/news/arxiv-2608.25240v1-header.png", "alt": "Title and authors from Connectivity keeping paths in digraphs, arXiv:2608.25240v1", "width": 1200, "height": 400, "href": "https://arxiv.org/pdf/2608.25240v1", "caption": "arXiv:2608.25240v1 · Title and authors"} },
  { date: 'August 2026', label: 'Talk', title: 'Cycles modulo 3 and 4: Extremal and Structural results', href: 'https://drive.google.com/file/d/1AoXRmWYkuGq2Po5zOUFlAnzs3IrS_qRY/view?usp=sharing', text: 'I gave an invited talk on cycles modulo 3 and 4 at the One-Day Workshop on Graph Theory at Seoul National University.', image: {"kind": "photo", "src": "/news/one-day-graph-theory-2026-group.jpg", "alt": "Participants of the One-Day Workshop on Graph Theory at Seoul National University, August 21, 2026", "width": 1280, "height": 924, "href": "/news/one-day-graph-theory-2026-group.jpg", "caption": "One-Day Workshop on Graph Theory · August 21, 2026.", "credit": "One-Day Workshop on Graph Theory, Seoul National University", "sourceUrl": "https://sites.google.com/view/onedaygt"} },
  { date: 'August 2026', label: 'Submitted', title: "A sharp extension of Halin's removable-edge theorem to matchings", href: 'https://arxiv.org/abs/2608.09394', text: 'A new manuscript presenting a sharp extension of Halin’s removable-edge theorem to matchings is now available on arXiv.', image: {"kind": "paper", "src": "/news/arxiv-2608.09394v1-header.png", "alt": "Title and authors from A sharp extension of Halin's removable-edge theorem to matchings, arXiv:2608.09394v1", "width": 1200, "height": 400, "href": "https://arxiv.org/pdf/2608.09394v1", "caption": "arXiv:2608.09394v1 · Title and authors"} },
  { date: 'July 2026', label: 'Submitted', title: 'Minimum degree conditions for removable matchings in k-connected graphs', href: 'https://arxiv.org/abs/2607.17533', text: 'A new manuscript on minimum-degree conditions for removable matchings in k-connected graphs is available, jointly with Ringi Kim and Boram Park.', image: {"kind": "paper", "src": "/news/arxiv-2607.17533v1-header.png", "alt": "Title and authors from Minimum degree conditions for removable matchings in k-connected graphs, arXiv:2607.17533v1", "width": 1200, "height": 400, "href": "https://arxiv.org/pdf/2607.17533v1", "caption": "arXiv:2607.17533v1 · Title and authors"} },
  { date: 'June 2026', label: 'Talk', title: 'Connectivity keeping trees in triangle-free graphs', href: 'https://www.siam.org/conferences-events/siam-conferences/dm26/', text: 'I presented work on connectivity-keeping trees in triangle-free graphs at the SIAM Conference on Discrete Mathematics (DM26) in San Diego.' },
  { date: 'June 2026', label: 'Submitted', title: 'On 2-connected graphs without cycles of length 1 modulo 3', href: 'https://arxiv.org/abs/2606.02356', text: 'A new manuscript on 2-connected graphs without cycles of length 1 modulo 3 is available, jointly with Yandong Bai, Binlong Li, Boram Park, and Homoon Ryu.', image: {"kind": "paper", "src": "/news/arxiv-2606.02356v2-header.png", "alt": "Title and authors from On 2-connected graphs without cycles of length 1 modulo 3, arXiv:2606.02356v2", "width": 1200, "height": 400, "href": "https://arxiv.org/pdf/2606.02356v2", "caption": "arXiv:2606.02356v2 · Title and authors"} },
  { date: 'May 2026', label: 'Submitted', title: 'Existence of cycles of length divisible by 3 or 4', href: 'https://arxiv.org/abs/2605.02731', text: 'A new manuscript on the existence of cycles of length divisible by 3 or 4 is available, jointly with Ilkyoo Choi, Ringi Kim, and Boram Park.', image: {"kind": "paper", "src": "/news/arxiv-2605.02731v1-header.png", "alt": "Title and authors from Existence of cycles of length divisible by 3 or 4, arXiv:2605.02731v1", "width": 1200, "height": 400, "href": "https://arxiv.org/pdf/2605.02731v1", "caption": "arXiv:2605.02731v1 · Title and authors"} },
] as const;
