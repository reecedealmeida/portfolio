import { education, linkedin, profile, projects, site, skills, summary } from './portfolio';

const school = (name: string) => ({ '@type': 'EducationalOrganization', name });

/** Tells search engines who the site is about, in the schema.org vocabulary. */
export const person = JSON.stringify({
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  url: site + '/',
  mainEntity: {
    '@type': 'Person',
    '@id': site + '/#person',
    name: 'Reece DeAlmeida',
    url: site + '/',
    description: summary,
    jobTitle: 'Computer Engineering student',
    homeLocation: { '@type': 'Place', name: 'Greater Houston, Texas' },
    affiliation: { '@type': 'CollegeOrUniversity', name: education[0].school, url: 'https://www.uh.edu/' },
    alumniOf: education.slice(1).map((item) => school(item.school)),
    memberOf: [
      { '@type': 'Organization', name: 'American Institute of Aeronautics and Astronautics (AIAA)' },
      { '@type': 'Organization', name: 'Institute of Electrical and Electronics Engineers (IEEE)' }
    ],
    knowsAbout: ['Embedded systems', 'Avionics', 'Rocketry', ...skills.flatMap((group) => group.tools.split(', '))],
    sameAs: [linkedin, profile]
  },
  hasPart: projects.map((item) => ({
    '@type': 'CreativeWork',
    name: item.name,
    description: item.description,
    keywords: item.tools.join(', '),
    creator: { '@id': site + '/#person' }
  }))
}).replaceAll('<', '\\u003c');
