import fs from 'node:fs'
import path from 'node:path'

// Validação manual/CI. NÃO faz parte do comando de desenvolvimento para que
// StackBlitz, Codespaces e Vite iniciem mesmo quando arquivos opcionais de
// deploy (.env.example, .npmrc, .gitattributes etc.) não forem enviados ao GitHub.
const runtimeRequired = [
  'index.html', 'package.json', 'vite.config.ts', 'main.tsx', 'App.tsx',
  'Customizer.tsx', 'StatueViewer.tsx', 'catalog.ts', 'concept.ts',
  'statueFactory.ts', 'types.ts', 'styles.css', 'iemanja-model.b64.txt',
  'iemanja-preview.svg', 'religioso-xango-3d.svg', 'religioso-eshu-wellcome.svg',
  'religioso-orishas-abeokuta.svg', 'religioso-orisha-bosque.svg',
  'religioso-maria.svg', 'religioso-buddha.svg', 'pet-cachorro.svg',
  'pessoas-casal.svg', 'pessoas-profissao.svg', 'pessoas-memorial.svg',
  'veiculo-moto.svg', 'arquitetura-casa.svg', 'autoral-figurine.svg',
]

const missing = runtimeRequired.filter((file) => !fs.existsSync(file))
if (missing.length) throw new Error(`Arquivos essenciais ausentes: ${missing.join(', ')}`)

const packageText = fs.readFileSync('package.json', 'utf8')
if (!/^\s*\{/.test(packageText) || /^\s*import\s/m.test(packageText) || /useEffect|from ['"]react['"]/.test(packageText)) {
  throw new Error('ERRO CRÍTICO: package.json não é JSON puro ou recebeu conteúdo de outro arquivo.')
}
const pkg = JSON.parse(packageText)
const tsNode = JSON.parse(fs.readFileSync('tsconfig.node.json', 'utf8'))
if (tsNode.compilerOptions?.allowImportingTsExtensions && !tsNode.compilerOptions?.noEmit && !tsNode.compilerOptions?.emitDeclarationOnly) {
  throw new Error('tsconfig.node.json inválido para Netlify/TypeScript: allowImportingTsExtensions exige noEmit ou emitDeclarationOnly.')
}

if (pkg.name !== 'forma-3d') throw new Error('Nome do package inesperado.')
if (pkg.scripts?.dev !== 'vite --host 0.0.0.0 --port 5173') throw new Error('Script dev inválido.')
if (pkg.stackblitz?.startCommand !== 'npm run dev') throw new Error('startCommand do StackBlitz inválido.')

const main = fs.readFileSync('main.tsx', 'utf8')
if (fs.statSync('main.tsx').size > 2048 || !main.includes("ReactDOM.createRoot(document.getElementById('root')!)")) {
  throw new Error('ERRO CRÍTICO: main.tsx foi substituído/corrompido.')
}

const html = fs.readFileSync('index.html', 'utf8')
if (!html.startsWith('<!doctype html>') || !html.includes('/main.tsx') || !html.includes('Forma 3D')) {
  throw new Error('index.html inválido.')
}

const catalog = fs.readFileSync('catalog.ts', 'utf8')
const imageRefs = [...catalog.matchAll(/new URL\('\.\/([^']+\.svg)'/g)].map((m) => m[1])
if (imageRefs.length !== 14 || new Set(imageRefs).size !== 14) {
  throw new Error(`Catálogo deve referenciar 14 imagens SVG locais únicas; encontrou ${imageRefs.length}.`)
}
for (const file of imageRefs) {
  const svg = fs.readFileSync(file, 'utf8')
  if (!svg.startsWith('<svg ') || !svg.includes('data:image/')) throw new Error(`Imagem local inválida: ${file}`)
}

const modelBase64 = fs.readFileSync('iemanja-model.b64.txt', 'ascii').trim()
if (!/^[A-Za-z0-9+/=]+$/.test(modelBase64)) throw new Error('Modelo base64 contém caracteres inválidos.')
const glb = Buffer.from(modelBase64, 'base64')
if (glb.length < 1_000_000 || glb.subarray(0, 4).toString('ascii') !== 'glTF') throw new Error('Modelo 3D incorporado não é um GLB válido.')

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

// Arquivos de deploy são opcionais durante o desenvolvimento. Se existirem,
// apenas fazemos uma checagem básica; sua ausência não impede npm run dev.
const optional = ['.gitattributes', '.stackblitzrc', '.npmrc', '.env.example', 'netlify.toml', 'netlify/functions/gemini-concept.mjs']
const absentOptional = optional.filter((file) => !fs.existsSync(file))
if (absentOptional.length) console.warn(`Aviso: arquivos opcionais de deploy ausentes: ${absentOptional.join(', ')}`)

if (fs.existsSync('netlify/functions/gemini-concept.mjs')) {
  const functionCode = fs.readFileSync('netlify/functions/gemini-concept.mjs', 'utf8')
  for (const token of ['GEMINI_API_KEYS','GEMINI_MODELOS','temperature: 0.0']) {
    if (!functionCode.includes(token)) throw new Error(`Tratativa Gemini ausente: ${token}`)
  }
}

console.log('OK: Forma 3D — arquivos essenciais de runtime validados. Arquivos opcionais de deploy não bloqueiam a inicialização.')
