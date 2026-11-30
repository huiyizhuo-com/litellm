import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pages, render } from '../.ssr/prerender.js';

const template = await readFile('dist/index.html', 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
for (const page of pages) {
  const directory = resolve('dist', page.path.slice(1));
  await mkdir(directory, { recursive: true });
  const html = template
    .replace('<div id="root"></div>', `<div id="root">${render(page.path)}</div>`)
    .replace(/<title>.*?<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/<meta name="description" content="[^"]*"/, `<meta name="description" content="${escape(page.description)}"`);
  await writeFile(resolve(directory, 'index.html'), html);
  if (page.path === '/404') await writeFile(resolve('dist', '404.html'), html);
}
console.log(`Prerendered ${pages.length} pages, including the 404 page.`);
