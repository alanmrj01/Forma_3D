# Forma 3D — MVP 1.3.4

Site React + Vite + TypeScript para catálogo e personalização de estatuetas, com viewer 3D livre, referências visuais reais e uso mínimo de IA.

## O que já funciona

- Identidade oficial **Forma 3D**.
- Tema mais profissional, responsivo e mobile-first, com hover, profundidade, movimento sutil e reveal no scroll.
- Catálogo neutro por nichos, com ênfase em `Religioso > Origem Africana`.
- Imagens reais de referência baixadas para o próprio projeto e empacotadas pelo Vite; não dependem de URLs externas em runtime. Os créditos de origem ficam em `creditos-imagens.html`.
- Clique em qualquer amostra aplica imediatamente o conceito daquela referência ao viewer 3D sem consumir IA e leva o usuário à área de personalização.
- Upload por clique ou arrastar/soltar de JPG/PNG/WEBP.
- Campo de descrição, estilo e tamanho.
- Viewer real em Three.js + `OrbitControls`, agora renderizando uma malha detalhada derivada do arquivo `iemanja.3mf` enviado pelo usuário, otimizada para web e incorporada como texto Base64 em `iemanja-model.b64.txt`, com giro 360°, zoom, pan e visão inferior totalmente liberada.
- O antigo boneco procedural não é mais usado na interface: todas as áreas 3D exibem o mesmo modelo detalhado de Iemanjá como referência visual enquanto a personalização final não possui uma malha própria.
- Três simulações 3D de ambiente (prateleira, estante e mesa), reutilizando o mesmo conceito sem novas consultas à IA.
- Ajuste de cores ao vivo.
- Formulário de orçamento via Netlify Forms (`pedido-personalizado`).
- Integração Gemini opcional por Netlify Function do próprio site, **sem API Central externa**.
- Fallback local: sem chave, quota, internet ou disponibilidade do Gemini, o fluxo continua funcionando.

## Limite proposital do MVP

O viewer é uma **prévia conceitual 3D interativa**, não um gerador automático de STL final. Gemini é usado apenas para interpretar referências livres em parâmetros estruturais. A malha final para impressão ainda deve passar por modelagem/geração dedicada e validação técnica antes do slicer.

## Arquitetura Gemini: mesma lógica operacional do ERP, sem copiar segredos para o frontend

A implementação foi revisada tendo como referência o cliente Gemini do ERP 44.9 e o fluxo da API Central 2.7.6 enviados junto com esta versão.

O contrato preferencial de configuração é o mesmo do ERP:

```env
GEMINI_API_KEYS=chave1,chave2,chave3
GEMINI_MODELOS=gemini-2.5-flash,gemini-2.5-flash-lite
MAX_CHAVES_POR_MODELO_ALTA_DEMANDA=1
MAX_CHAVES_POR_MODELO_REDE=2
MAX_CHAVES_POR_MODELO_SERVIDOR=1
CIRCUIT_BREAKER_SERVIDOR_SEGUNDOS=10
```

**As chaves reais do ERP não são gravadas no ZIP nem no React.** Elas devem ser copiadas para as variáveis de ambiente da Netlify. Isso permite reutilizar as mesmas chaves privadas sem expô-las no navegador ou no GitHub.

O fluxo é:

`React -> /api/gemini-concept -> Netlify Function do mesmo site -> Gemini`

Não existe uma API Central separada para o Forma 3D.

## Tratamento de erro Gemini

`netlify/functions/gemini-concept.mjs` implementa os mesmos princípios de proteção usados no ERP:

- lista de modelos configurável via `GEMINI_MODELOS`;
- várias chaves configuráveis em `GEMINI_API_KEYS`;
- compatibilidade com `GEMINI_API_KEY_1...10`;
- bloqueio por combinação **chave + modelo** quando a quota diária/modelo é o problema;
- descarte de chave em 401/403;
- descarte de modelo em 404;
- outra chave em limite por minuto/429 temporário;
- número reduzido de tentativas por modelo em 503/504 de alta demanda;
- número reduzido de chaves em falha de rede;
- circuit breaker em 500/502;
- timeout;
- `temperature: 0.0` e resposta solicitada como JSON;
- recuperação tolerante de JSON com code fence, BOM, vírgula final e objeto balanceado;
- fallback determinístico retornado com HTTP 200 quando a IA não está disponível, sem quebrar a experiência principal.

A função nunca envia a chave para o cliente e os logs usam apenas o índice da chave, não o segredo.

## Imagens do catálogo

A pesquisa de mercado foi usada para orientar a linguagem visual das amostras — close de peça, objeto isolado, presente personalizado, busto, veículo sob referência, maquete e estatuária religiosa. O catálogo usa arquivos de imagem baixados e armazenados no próprio projeto, evitando hotlink e imagens quebradas. As referências de origem/licença ficam em `creditos-imagens.html`.

## Desenvolvimento

```bash
npm install
npm run dev
```

## Validação

```bash
npm run typecheck
npm run build
npm run verify
```

## Deploy Netlify

`netlify.toml` já possui:

- build `npm run build`;
- publish `dist`;
- pasta `netlify/functions`;
- proxy `/api/gemini-concept`;
- fallback SPA.

Antes do deploy, configure as variáveis descritas em `CONFIGURAR_GEMINI_NETLIFY.md`.

## Estrutura

Os arquivos do frontend e os assets visuais usados pelo Vite ficam diretamente na raiz para reduzir problemas de upload no GitHub/StackBlitz. A única pasta funcional obrigatória é `netlify/functions`.


### Inicialização automática no StackBlitz
A versão 1.3.4 mantém `.stackblitzrc` explícito e scripts `dev`/`start`. O projeto não inclui `package-lock.json`; o StackBlitz gera o lock a partir do `package.json` válido ao instalar as dependências.


## Proteção StackBlitz / Netlify 1.3.4
Esta distribuição não contém imagens JPG/PNG/WEBP nem GLB binário. As imagens são SVGs locais autocontidos e o modelo 3D é armazenado em Base64 textual. Isso reduz o risco de um upload ao GitHub substituir um `.tsx` por um arquivo binário. `npm run dev` executa `verify-project.mjs` antes de iniciar o Vite.


## Correção Netlify 1.3.4

- `tsconfig.node.json` mantém `allowImportingTsExtensions` com `noEmit: true`, combinação válida para TypeScript 5.6 e que elimina o erro TS5096 no `tsc -b`.
- `verify-project.mjs` valida essa condição antes do deploy e também reconhece as 14 imagens SVG locais atuais do catálogo.
