# Compilador TypeScript do Pyret

Arquivos usados pelo editor com `compiler: "ts"`. O pacote `pyret-embed` do npm não os inclui, então guardamos uma cópia da versão publicada pelo code.pyret.org:

- Origem: `https://d251z2akfyabv3.cloudfront.net/releases/2b4a64e/` (`cpo-main-ts.jarr.gz.js` e `ts-compiler.gz.js`)
- Baixados em 29/12/2026, para uso com `pyret-embed` 0.1.11

`scripts/copia-editor-pyret.mjs` os copia para `public/pyret-editor/js/`.

Para atualizar (junto com o `pyret-embed`): abra o código-fonte de https://code.pyret.org/editor, veja a pasta `releases/<versão>` em `window.PYRET`, baixe os dois arquivos dela, refaça o `SHA256SUMS` e execute as soluções dos labs no site.

Para voltar ao compilador padrão, remova `compiler: 'ts'` de `src/components/PyretEmbed.jsx` e de `src/data/slides/pyret-live.html`.
