# Forma 3D — configuração segura do Gemini na Netlify

1. Abra o projeto na Netlify.
2. Entre em **Site configuration > Environment variables**.
3. Crie `GEMINI_API_KEYS`.
4. Cole nela, separadas por vírgula, as mesmas chaves privadas que já são usadas pelo ERP 44.9.
5. Crie `GEMINI_MODELOS` com `gemini-2.5-flash,gemini-2.5-flash-lite`.
6. Opcionalmente mantenha os limites padrão abaixo:
   - `MAX_CHAVES_POR_MODELO_ALTA_DEMANDA=1`
   - `MAX_CHAVES_POR_MODELO_REDE=2`
   - `MAX_CHAVES_POR_MODELO_SERVIDOR=1`
   - `CIRCUIT_BREAKER_SERVIDOR_SEGUNDOS=10`
7. Faça um novo deploy.

## Segurança

Nunca coloque as chaves em `App.tsx`, `Customizer.tsx`, `.env` versionado ou qualquer arquivo dentro de `public/`. A chamada do navegador vai para `/api/gemini-concept`; a Netlify Function lê o segredo apenas no servidor.

O arquivo `.env.example` contém somente os nomes das variáveis e pode permanecer no repositório.
