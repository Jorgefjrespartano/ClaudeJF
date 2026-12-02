/**
 * Pós-build web: injeta no dist/sw.js a lista de TODOS os arquivos gerados
 * (JS de cada tela, fontes de ícones, imagens), para que o app funcione
 * 100% offline já após a primeira visita.
 *   npm run build:web
 */
const fs = require('fs');
const path = require('path');

const dist = path.join(__dirname, '..', 'dist');
const files = [];
(function walk(dir) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    if (fs.statSync(full).isDirectory()) walk(full);
    else if (!/\.(map|txt)$/.test(name) && name !== 'sw.js' && name !== 'metadata.json') {
      files.push('/' + path.relative(dist, full).split(path.sep).join('/'));
    }
  }
})(dist);

const swPath = path.join(dist, 'sw.js');
const version = Date.now().toString(36);
let sw = fs.readFileSync(swPath, 'utf8');
sw = sw
  .replace(/const CACHE = '[^']+';/, `const CACHE = 'recupereja-${version}';`)
  .replace(/const PRECACHE = \[[^\]]*\];/, `const PRECACHE = ['/', ${files.filter((f) => f !== '/index.html').map((f) => JSON.stringify(f)).join(', ')}];`);
fs.writeFileSync(swPath, sw);
console.log(`sw.js: ${files.length} arquivos pré-carregados para uso offline (cache ${version}).`);
