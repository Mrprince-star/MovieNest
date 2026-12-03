import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const metadataPath = path.join(root, 'lib/blog.ts');
const articlePagePath = path.join(root, 'app/blog/[slug]/page.tsx');
const contentDirectory = path.join(root, 'content');

const [metadataSource, articlePageSource, contentFiles] = await Promise.all([
  readFile(metadataPath, 'utf8'),
  readFile(articlePagePath, 'utf8'),
  readdir(contentDirectory, { withFileTypes: true }),
]);

const metadataSlugs = [...metadataSource.matchAll(/^\s*slug:\s*["']([^"']+)["'],?/gm)].map((match) => match[1]);
const mdxSlugs = contentFiles
  .filter((entry) => entry.isFile() && entry.name.endsWith('.mdx'))
  .map((entry) => entry.name.slice(0, -4));
const imports = [...articlePageSource.matchAll(/^import\s+(\w+)\s+from\s+['"]@\/content\/([^'"]+)\.mdx['"];?$/gm)]
  .map((match) => ({ component: match[1], slug: match[2] }));
const mapMatch = articlePageSource.match(/const articleContent\s*=\s*\{([\s\S]*?)\n\};/);
if (!mapMatch) throw new Error('Could not find the article content registry in the article page.');
const registry = [...mapMatch[1].matchAll(/^\s*['"]([^'"]+)['"]\s*:\s*(\w+),?$/gm)]
  .map((match) => ({ slug: match[1], component: match[2] }));

const errors = [];
const duplicates = (values) => values.filter((value, index) => values.indexOf(value) !== index);
for (const slug of duplicates(metadataSlugs)) errors.push('Duplicate article metadata slug: ' + slug);
for (const slug of duplicates(mdxSlugs)) errors.push('Duplicate MDX filename slug: ' + slug);
for (const slug of duplicates(registry.map((entry) => entry.slug))) errors.push('Duplicate article registry key: ' + slug);

const postsMatch = metadataSource.match(/export const BLOG_POSTS: BlogPost\\[\\] = \\[([\\s\\S]*?)\\n\\];/);
if (!postsMatch) errors.push('Could not find the BLOG_POSTS metadata array.');
else {
  const postBlocks = [...postsMatch[1].matchAll(/^  \\{\\n([\\s\\S]*?)^  \\},?$/gm)].map((match) => match[1]);
  for (const block of postBlocks) {
    const slug = block.match(/^\\s*slug:\\s*["']([^"']+)["'],?/m)?.[1] ?? 'unknown';
    const sourcesMatch = block.match(/^    sources:\\s*\\[([\\s\\S]*?)^    \\],?$/m);
    if (!sourcesMatch) continue;
    const sourceUrls = [...sourcesMatch[1].matchAll(/url:\\s*["']([^"']+)["']/g)].map((match) => match[1]);
    for (const url of duplicates(sourceUrls)) {
      errors.push('Duplicate source URL in article ' + slug + ': ' + url);
    }
  }
}

const metadataSet = new Set(metadataSlugs);
const mdxSet = new Set(mdxSlugs);
const importMap = new Map(imports.map((entry) => [entry.slug, entry.component]));
const registryMap = new Map(registry.map((entry) => [entry.slug, entry.component]));

for (const slug of metadataSet) {
  if (!mdxSet.has(slug)) errors.push('Metadata has no matching content/' + slug + '.mdx file.');
  if (!importMap.has(slug)) errors.push('Metadata slug is not imported by the article page: ' + slug);
  if (!registryMap.has(slug)) errors.push('Metadata slug is missing from the article content registry: ' + slug);
}
for (const slug of mdxSet) {
  if (!metadataSet.has(slug)) errors.push('MDX file has no metadata entry: ' + slug);
  if (!importMap.has(slug)) errors.push('MDX file is not imported by the article page: ' + slug);
}
for (const slug of registryMap.keys()) {
  if (!metadataSet.has(slug)) errors.push('Article registry key has no metadata entry: ' + slug);
  if (!importMap.has(slug)) errors.push('Article registry key has no matching import: ' + slug);
}
for (const [slug, component] of registryMap) {
  if (importMap.get(slug) !== component) errors.push('Article registry component does not match its import: ' + slug);
}
for (const slug of importMap.keys()) {
  if (!metadataSet.has(slug)) errors.push('Article import has no metadata entry: ' + slug);
  if (!registryMap.has(slug)) errors.push('Article import is missing from the content registry: ' + slug);
}

const pageSizeMatch = metadataSource.match(/export const BLOG_PAGE_SIZE\s*=\s*(\d+);/);
if (!pageSizeMatch) errors.push('BLOG_PAGE_SIZE must be exported from lib/blog.ts.');
else {
  const pageSize = Number(pageSizeMatch[1]);
  const testCases = [[0, 0], [1, 1], [11, 1], [12, 1], [13, 2], [24, 2], [25, 3], [120, 10], [1000, 84]];
  for (const [count, expectedPages] of testCases) {
    const actualPages = Math.ceil(count / pageSize);
    if (actualPages !== expectedPages) errors.push('Pagination calculation failed for ' + count + ' articles.');
  }
}

if (errors.length) {
  console.error('MovieNest blog integrity check failed:');
  for (const error of errors) console.error('- ' + error);
  process.exitCode = 1;
} else {
  console.log('Blog integrity check passed: ' + metadataSlugs.length + ' metadata entries, ' + mdxSlugs.length + ' MDX files, and ' + registry.length + ' article registry entries are aligned.');
  console.log('Pagination calculation passed for libraries up to 1,000 articles.');
}
