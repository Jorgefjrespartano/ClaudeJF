/**
 * Valida o conteúdo dos roteiros antes de publicar:
 *   npm run test:content
 *
 * Verifica, para TODAS as combinações plataforma × situação × aparelho:
 *  - se existe ao menos um passo;
 *  - se os ids dos passos são únicos (o progresso salvo depende disso);
 *  - se a marcação **destaque** e [link](url) está bem formada;
 *  - se todos os links são https:// ou mailto:.
 */
import { DEVICES, PLATFORMS, resolveRoute, SITUATIONS } from '../src/content/plataformas';
import { CHAPTERS } from '../src/content/capitulos';

const errors: string[] = [];
const LINK = /\[(.+?)\]\((.+?)\)/g;

function checkMarkup(where: string, text: string) {
  const withoutLinks = text.replace(LINK, '');
  if ((withoutLinks.match(/\*\*/g) ?? []).length % 2 !== 0) errors.push(`${where}: ** desbalanceado`);
  if (/\[|\]\(/.test(withoutLinks.replace(/\*\*/g, ''))) errors.push(`${where}: link mal formado`);
  for (const m of text.matchAll(LINK)) {
    if (!/^(https:\/\/|mailto:)/.test(m[2])) errors.push(`${where}: link não seguro "${m[2]}"`);
  }
}

const table: string[] = [];
for (const p of PLATFORMS) {
  for (const l of p.links) if (!l.url.startsWith('https://')) errors.push(`${p.id}: link oficial não https ${l.url}`);
  p.warning.paragraphs.forEach((t, i) => checkMarkup(`${p.id}/atenção#${i}`, t));
  for (const s of SITUATIONS) {
    const row: string[] = [];
    for (const d of DEVICES) {
      const r = resolveRoute(p.id, s.id, d.id);
      const where = r.key;
      if (r.steps.length === 0) errors.push(`${where}: sem passos`);
      const ids = new Set<string>();
      for (const st of r.steps) {
        if (ids.has(st.id)) errors.push(`${where}: id repetido ${st.id}`);
        ids.add(st.id);
        checkMarkup(`${where}/${st.id}`, st.text);
      }
      if (r.alternative) checkMarkup(`${where}/alternativa`, r.alternative);
      row.push(String(r.steps.length).padStart(3));
    }
    table.push(`${p.id.padEnd(10)} ${s.id.padEnd(11)} ${row.join(' ')}`);
  }
}

for (const c of CHAPTERS) {
  c.blocks.forEach((b, i) => {
    const texts: string[] =
      b.type === 'paragraph' || b.type === 'alert' ? [b.text]
      : b.type === 'bullets' ? b.items
      : b.type === 'steps' || b.type === 'cards' ? b.items.map((x) => x.text)
      : b.type === 'faq' ? b.items.map((x) => x.a)
      : [];
    texts.forEach((t, j) => checkMarkup(`capítulo ${c.id}#${i}.${j}`, t));
  });
}

console.log('Passos por roteiro            PC  iOS  And');
console.log(table.join('\n'));
console.log(`\n${PLATFORMS.length * SITUATIONS.length * DEVICES.length} combinações verificadas.`);
if (errors.length) {
  console.error(`\n${errors.length} problema(s):\n- ` + errors.join('\n- '));
  process.exit(1);
}
console.log('Conteúdo OK ✔');
