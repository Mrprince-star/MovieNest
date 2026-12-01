import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';

const root = process.cwd();
const ignoredDirectories = new Set(['.git', 'node_modules', '.next', '.vercel', 'coverage', 'dist', 'build']);
const textExtensions = new Set([
  '.css', '.html', '.js', '.jsx', '.json', '.md', '.mdx', '.mjs', '.svg',
  '.ts', '.tsx', '.txt', '.xml', '.yaml', '.yml'
]);
const violations = [];

async function scan(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) {
      if (!ignoredDirectories.has(entry.name)) await scan(fullPath);
      continue;
    }
    if (!entry.isFile() || !textExtensions.has(path.extname(entry.name).toLowerCase())) continue;

    const content = await readFile(fullPath, 'utf8');
    content.split(/\\r?\\n/).forEach((line, index) => {
      if (line.includes('\\u2014')) violations.push({ file: path.relative(root, fullPath), line: index + 1 });
    });
  }
}

await scan(root);
if (violations.length) {
  console.error('Em dashes are not allowed in MovieNest source or content:');
  for (const item of violations) console.error(`- ${item.file}:${item.line}`);
  process.exitCode = 1;
} else {
  console.log('No em dashes found in MovieNest text files.');
}
