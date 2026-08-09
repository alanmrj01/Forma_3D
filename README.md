# Forma Única 3D — MVP 1.0.0

Site React + Vite + TypeScript para catálogo e personalização de estatuetas, com viewer 3D livre e uso mínimo de IA.

## O que já funciona

- Hero e catálogo neutro por nichos.
- `Religioso > Origem Africana` com ênfase visual e linguagem de personalização por referência.
- Upload por clique ou arrastar/soltar de JPG/PNG/WEBP.
- Campo de descrição, estilo e tamanho.
- Viewer 3D real em Three.js com `OrbitControls`: mouse/toque, zoom, frente, lado, vista superior e giro automático.
- Prévia 3D construída deterministicamente no navegador para 5 arquétipos: humano, animal, veículo, arquitetura e simbólico.
- Três simulações 3D de ambiente (prateleira, estante e mesa), reutilizando o mesmo conceito sem gerar três novas imagens por IA.
- Ajuste de cores ao vivo.
- Formulário de orçamento via Netlify Forms (`pedido-personalizado`).
- Integração Gemini opcional por Netlify Function, sem API central externa.
- Fallback local: mesmo sem chave, quota, internet ou IA, o usuário recebe uma prévia.

## Limite proposital do MVP

O viewer é uma **prévia conceitual 3D livre**, não um gerador automático de STL final. Gemini interpreta a referência em parâmetros estruturais; a malha mostrada é procedural. Para transformar uma pessoa, pet ou referência arbitrária em uma escultura fiel e imprimível, ainda é necessária uma etapa de modelagem/geração de malha dedicada e validação técnica antes do fatiamento.

Isso evita prometer ao cliente uma malha fabricável quando existe apenas uma imagem bonita.

## Por que a chave Gemini não fica no React

Uma chave colocada no navegador fica exposta a qualquer visitante e pode ser copiada. Por isso o projeto usa uma **Netlify Function dentro do próprio site**:

`React -> /api/gemini-concept -> Netlify Function -> Gemini`

Não existe API Central externa. A função é publicada junto com o mesmo projeto e lê as chaves em variáveis de ambiente.

## Configurar chaves Gemini

Na Netlify:

1. `Site configuration`
2. `Environment variables`
3. adicione `GEMINI_API_KEY_1`, `GEMINI_API_KEY_2`, etc.
4. faça novo deploy.

O código aceita até 5 chaves numeradas mais `GEMINI_API_KEY` como alternativa.

**Não coloque chaves reais em `.env` enviado ao GitHub.**

## Tratamento de erro Gemini

A função `netlify/functions/gemini-concept.mjs` implementa:

- múltiplas chaves;
- `gemini-2.5-flash` e `gemini-2.5-flash-lite`;
- timeout;
- retry limitado;
- backoff + jitter;
- rotação de chave em 429 de quota diária;
- cooldown de chave inválida/bloqueada;
- em 503, evita repetir o mesmo modelo em todas as chaves;
- validação do JSON retornado;
- fallback determinístico sem bloquear o visitante.

A estratégia segue o mesmo princípio operacional do ERP: IA é complemento e indisponibilidade de quota não pode derrubar o fluxo.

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
- pasta de Functions;
- proxy `/api/gemini-concept`;
- fallback SPA.

## Estrutura

Os arquivos principais do frontend ficam na raiz para reduzir problemas de importação no StackBlitz/GitHub. A única pasta estrutural obrigatória é `netlify/functions`, porque é onde a Netlify descobre a função serverless.
