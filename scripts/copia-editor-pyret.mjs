/**
 * Copia o editor Pyret do pacote `pyret-embed` para public/pyret-editor/, de onde
 * o site e os slides o carregam. Assim não dependemos do servidor padrão do pacote
 * (pyret-horizon.herokuapp.com). Roda sozinho antes de `npm run dev` e `npm run build`.
 *
 * O pacote tem ~170 MB; só copiamos o que o editor embutido usa. Ao atualizar a
 * versão do pacote, confira no navegador (aba Rede) se nenhum arquivo dá 404.
 */
import { cpSync, mkdirSync, rmSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const pacote = join(raiz, 'node_modules/pyret-embed/dist');
const destino = join(raiz, 'public/pyret-editor');

const arquivos = [
  'editor.embed.html',
  'css',
  'img',
  ...[
    'beforePyret.js',
    'cpo-main.jarr.gz.js',
    'editor-misc.min.js',
    'es6-shim.js',
    'events.js',
    'jquery-ui.min.js',
    'jquery.min.js',
    'localSettings.js',
    'vega-tooltip.min.js',
    'vega.min.js',
  ].map((js) => `js/${js}`),
];

rmSync(destino, { recursive: true, force: true });
mkdirSync(join(destino, 'js'), { recursive: true });
for (const arquivo of arquivos) {
  cpSync(join(pacote, 'build/web', arquivo), join(destino, arquivo), { recursive: true });
}
// Compilador TypeScript (`compiler: "ts"`), que o pacote do npm não inclui.
for (const arquivo of ['cpo-main-ts.jarr.gz.js', 'ts-compiler.gz.js']) {
  cpSync(join(raiz, 'vendor/pyret-ts', arquivo), join(destino, 'js', arquivo));
}
// Biblioteca que cria o iframe, usada pelos slides (o site a importa do pacote).
cpSync(join(pacote, 'pyret.js'), join(destino, 'pyret.js'));
