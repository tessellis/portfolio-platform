export interface Publication {
  title: string;
  venue: string;
  date: string;
  url: string;
  abstract: string;
}

export const publications: Publication[] = [
  {
    title: 'Ear2Earth: Leveraging the Digital Audio Workstation Paradigm for Accessible Scientific Data Sonification',
    venue: 'Undergraduate Honors Thesis, Oregon State University',
    date: '2026',
    url: 'https://ir.library.oregonstate.edu/concern/honors_college_theses/bz60d601g',
    abstract: 'My honors thesis on designing Ear2Earth, a web app that lets people without a technical background hear environmental data.',
  },
  {
    title: 'Celebrating Identity Series',
    venue: 'PRISM, OSU Art & Literary Journal',
    date: '2024',
    url: 'https://prism.orangemedianetwork.com/?s=tess+ellis',
    abstract: 'Two personal essays, one about the Maya cenotes and one about Día de Muertos, published with an artist interview.',
  },
];