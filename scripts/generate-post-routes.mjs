import { promises as fs } from 'node:fs';
import path from 'node:path';

const postsDir = path.resolve('public/content/posts');
const postTemplatePath = path.resolve('dist/blog/post/index.html');
const postsOutputDir = path.resolve('dist/blog');
const slugPattern = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const template = await fs.readFile(postTemplatePath, 'utf8');
const files = await fs.readdir(postsDir);
let generated = 0;

for (const file of files) {
  if (!file.endsWith('.json') || file === 'index.json') continue;

  const post = JSON.parse(await fs.readFile(path.join(postsDir, file), 'utf8'));
  if (post.status !== 'published') continue;
  if (!slugPattern.test(post.slug || '')) {
    throw new Error(`Invalid post slug "${post.slug || ''}" in ${file}`);
  }

  const outputPath = path.join(postsOutputDir, `${post.slug}.html`);
  const outputDir = path.join(postsOutputDir, post.slug);
  await fs.mkdir(outputDir, { recursive: true });
  await Promise.all([
    fs.writeFile(outputPath, template, 'utf8'),
    fs.writeFile(path.join(outputDir, 'index.html'), template, 'utf8'),
  ]);
  generated += 1;
}

console.log(`Generated ${generated} clean post routes.`);
