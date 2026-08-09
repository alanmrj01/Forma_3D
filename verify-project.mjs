import fs from 'node:fs'
import path from 'node:path'

const required = [
  '.gitattributes', '.stackblitzrc', '.npmrc', 'index.html', 'package.json', 'vite.config.ts',
  'main.tsx', 'App.tsx', 'Customizer.tsx', 'StatueViewer.tsx', 'catalog.ts', 'concept.ts',
  'statueFactory.ts', 'types.ts', 'styles.css', 'netlify.toml',
  'netlify/functions/gemini-concept.mjs', '.env.example', 'CONFIGURAR_GEMINI_NETLIFY.md',
  'creditos-imagens.html', 'iemanja-model.b64.txt', 'iemanja-preview.svg',
  'religioso-xango-3d.svg', 'religioso-eshu-wellcome.svg', 'religioso-orishas-abeokuta.svg',
  'religioso-orisha-bosque.svg', 'religioso-maria.svg', 'religioso-buddha.svg', 'pet-cachorro.svg',
  'pessoas-casal.svg', 'pessoas-profissao.svg', 'pessoas-memorial.svg', 'veiculo-moto.svg',
  'arquitetura-casa.svg', 'autoral-figurine.svg',
]

const missing = required.filter((file) => !fs.existsSync(file))
if (missing.length) throw new Error(`Arquivos ausentes: ${missing.join(', ')}`)
if (fs.existsSync('package-lock.json')) throw new Error('Remova package-lock.json antes de distribuir esta versão StackBlitz limpa.')

const packageText = fs.readFileSync('package.json', 'utf8')
if (!/^\s*\{/.test(packageText) || /^\s*import\s/m.test(packageText) || /useEffect|from ['"]react['"]/.test(packageText)) {
  throw new Error('ERRO CRÍTICO: package.json não é JSON puro ou recebeu conteúdo de outro arquivo.')
}
const pkg = JSON.parse(packageText)
if (pkg.name !== 'forma-3d' || pkg.version !== '1.3.1') throw new Error('Nome/versão do package inesperados.')
const expectedDev = 'node verify-project.mjs && vite --host 0.0.0.0 --port 5173'
if (pkg.scripts?.dev !== expectedDev || pkg.scripts?.start !== expectedDev) throw new Error('Scripts de inicialização StackBlitz inválidos.')
if (pkg.stackblitz?.startCommand !== 'npm run dev' || pkg.stackblitz?.installDependencies !== true) throw new Error('Configuração stackblitz no package.json inválida.')

const stackblitz = JSON.parse(fs.readFileSync('.stackblitzrc', 'utf8'))
if (stackblitz.startCommand !== 'npm run dev' || stackblitz.installDependencies !== true) throw new Error('.stackblitzrc inválido.')

const main = fs.readFileSync('main.tsx', 'utf8')
if (fs.statSync('main.tsx').size > 2048 || !main.startsWith("import React from 'react'\n") || !main.includes("ReactDOM.createRoot(document.getElementById('root')!)")) {
  throw new Error('ERRO CRÍTICO: main.tsx foi substituído/corrompido. Ele deve ser um pequeno arquivo UTF-8 de entrada React.')
}

const html = fs.readFileSync('index.html', 'utf8')
if (!html.startsWith('<!doctype html>') || !html.includes('/main.tsx') || !html.includes('Forma 3D')) throw new Error('index.html inválido.')

const catalog = fs.readFileSync('catalog.ts', 'utf8')
const imageRefs = [...catalog.matchAll(/new URL\('\.\/([^']+\.svg)'/g)].map((m) => m[1])
if (imageRefs.length !== 13 || new Set(imageRefs).size !== 13) throw new Error(`Catálogo deve referenciar 13 imagens SVG locais únicas; encontrou ${imageRefs.length}.`)
for (const file of imageRefs) {
  const svg = fs.readFileSync(file, 'utf8')
  if (!svg.startsWith('<svg ') || !svg.includes('data:image/')) throw new Error(`Imagem local incorporada inválida: ${file}`)
}

const preview = fs.readFileSync('iemanja-preview.svg', 'utf8')
if (!preview.startsWith('<svg ') || !preview.includes('data:image/png;base64,')) throw new Error('Preview local de Iemanjá inválido.')

const modelBase64 = fs.readFileSync('iemanja-model.b64.txt', 'ascii').trim()
if (!/^[A-Za-z0-9+/=]+$/.test(modelBase64)) throw new Error('Modelo base64 contém caracteres inválidos.')
const glb = Buffer.from(modelBase64, 'base64')
if (glb.length < 1_000_000 || glb.subarray(0, 4).toString('ascii') !== 'glTF') throw new Error('Modelo 3D incorporado não decodifica para um GLB válido.')

const viewer = fs.readFileSync('StatueViewer.tsx', 'utf8')
for (const token of ['GLTFLoader', 'iemanja-model.b64.txt', 'iemanja-preview.svg', 'base64ToArrayBuffer', 'loader.parse', 'Math.PI - .005', '[5.5, -6.2, 5.8]', 'Giro automático']) {
  if (!viewer.includes(token)) throw new Error(`Viewer 3D sem requisito esperado: ${token}`)
}

const localImportRegex = /from\s+['"](\.\.?\/[^'"]+)['"]/g
for (const file of ['App.tsx','Customizer.tsx','StatueViewer.tsx','catalog.ts','concept.ts','statueFactory.ts','main.tsx']) {
  const text = fs.readFileSync(file, 'utf8')
  for (const match of text.matchAll(localImportRegex)) {
    const rel = match[1]
    const base = path.resolve(path.dirname(file), rel)
    const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.mjs`, path.join(base, 'index.ts'), path.join(base, 'index.tsx')]
    if (!candidates.some((candidate) => fs.existsSync(candidate))) throw new Error(`Import local não resolvido em ${file}: ${rel}`)
  }
}

const allowedBinaryExtensions = new Set([])
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (['.git', 'node_modules', 'dist', '.netlify'].includes(entry.name)) continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) { walk(full); continue }
    const ext = path.extname(entry.name).toLowerCase()
    if (allowedBinaryExtensions.has(ext)) continue
    const buf = fs.readFileSync(full)
    if (buf.includes(0)) throw new Error(`Arquivo binário inesperado detectado no projeto: ${full}`)
    const roundTrip = Buffer.from(buf.toString('utf8'), 'utf8')
    if (!buf.equals(roundTrip)) throw new Error(`Arquivo não UTF-8 detectado: ${full}`)
  }
}
walk('.')

const attrs = fs.readFileSync('.gitattributes', 'utf8')
for (const token of ['*.tsx text eol=lf', '*.json text eol=lf', '*.svg text eol=lf', '*.txt text eol=lf']) {
  if (!attrs.includes(token)) throw new Error(`.gitattributes sem regra: ${token}`)
}

const functionCode = fs.readFileSync('netlify/functions/gemini-concept.mjs', 'utf8')
for (const token of ['GEMINI_API_KEYS','GEMINI_MODELOS','QUOTA_DIARIA','MODELO_SEM_QUOTA','LIMITE_MINUTO','API_KEY_INVALIDA','ERRO_SERVIDOR','ALTA_DEMANDA','PROBLEMA_REDE','responseMimeType','temperature: 0.0']) {
  if (!functionCode.includes(token)) throw new Error(`Tratativa Gemini ausente: ${token}`)
}

for (const file of required.filter((f) => !f.endsWith('.b64.txt'))) {
  const text = fs.readFileSync(file, 'utf8')
  if (/AIza[0-9A-Za-z_-]{20,}/.test(text) || /AQ\.[0-9A-Za-z_-]{20,}/.test(text)) throw new Error(`Possível segredo Gemini exposto em ${file}`)
}

console.log('OK: Forma 3D 1.3.1 — projeto 100% textual, StackBlitz protegido contra arquivos binários trocados, 13 imagens locais incorporadas e modelo 3D validado.')
