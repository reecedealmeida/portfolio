import { education, experience, linkedin, profile, projects, resume, site, skills, summary } from '$lib/portfolio';

export const prerender = true;

const list = <T>(items: readonly T[], line: (item: T) => string) => items.map((item) => '- ' + line(item)).join('\n');

/** The whole portfolio as Markdown, for AI tools. It is built from the same data as the page. */
const text = `# Reece DeAlmeida

> ${summary}

## Links

- [Portfolio](${site}/): projects with 3D models, experience and education
- [Resume](${site}${resume}): one-page PDF
- [LinkedIn](${linkedin}): the best way to get in touch
- [GitHub](${profile}): code, including this site

## Education

${list(education, (item) => `${item.degree}, ${item.school} (${item.period})${item.groups ? '. ' + item.groups : ''}`)}

Expected graduation: spring 2029.

## Experience

${experience.map((job) => `### ${job.role}, ${job.place} (${job.period})\n\n${job.note}`).join('\n\n')}

## Projects

${projects.map((item) => `### ${item.name} (${item.context}, ${item.year})\n\n${item.description} ${item.result}\n\nTools: ${item.tools.join(', ')}`).join('\n\n')}

## Skills

${list(skills, (group) => `${group.name}: ${group.tools}`)}
`;

export const GET = () => new Response(text, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
