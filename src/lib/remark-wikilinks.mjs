// Mengubah [[slug]] atau [[slug|label]] menjadi tautan antar-catatan.
// Judul diambil dari frontmatter setiap catatan saat build.
import fs from 'node:fs';
import path from 'node:path';
import { visit } from 'unist-util-visit';

const NOTES_DIR = path.resolve('src/content/notes');

function walk(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((d) => {
    const p = path.join(dir, d.name);
    return d.isDirectory() ? walk(p) : /\.mdx?$/.test(d.name) ? [p] : [];
  });
}

export function noteTitles() {
  const map = new Map();
  for (const file of walk(NOTES_DIR)) {
    const raw = fs.readFileSync(file, 'utf8');
    const m = raw.match(/^title:\s*["']?(.+?)["']?\s*$/m);
    const id = path.basename(file).replace(/\.mdx?$/, '');
    map.set(id, m ? m[1] : id);
  }
  return map;
}

const RE = /\[\[([^\]|#]+)(?:#([^\]|]+))?(?:\|([^\]]+))?\]\]/g;

export default function remarkWikilinks() {
  return (tree) => {
    const titles = noteTitles();
    visit(tree, 'text', (node, index, parent) => {
      if (!parent || index == null || !RE.test(node.value)) return;
      RE.lastIndex = 0;
      const out = [];
      let last = 0;
      let m;
      while ((m = RE.exec(node.value))) {
        if (m.index > last) out.push({ type: 'text', value: node.value.slice(last, m.index) });
        const slug = m[1].trim();
        const exists = titles.has(slug);
        const label = m[3]?.trim() || titles.get(slug) || slug;
        out.push({
          type: 'link',
          url: exists ? `/catatan/${slug}${m[2] ? '#' + m[2] : ''}` : '#',
          data: {
            hProperties: {
              className: exists ? ['wikilink'] : ['wikilink', 'wikilink-missing'],
              title: exists ? label : 'Catatan ini belum ditanam',
            },
          },
          children: [{ type: 'text', value: label }],
        });
        last = m.index + m[0].length;
      }
      if (last < node.value.length) out.push({ type: 'text', value: node.value.slice(last) });
      parent.children.splice(index, 1, ...out);
      return index + out.length;
    });
  };
}
