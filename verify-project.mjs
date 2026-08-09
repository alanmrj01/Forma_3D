import fs from 'node:fs'
import path from 'node:path'

const required = [
  'index.html','package.json','main.tsx','App.tsx','Customizer.tsx','StatueViewer.tsx',
  'statueFactory.ts','catalog.ts','concept.ts','types.ts','styles.css','netlify.toml',
  'netlify/functions/gemini-concept.mjs','.env.example','CONFIGURAR_GEMINI_NETLIFY.md',
  'public/creditos-imagens.html','.stackblitzrc','.npmrc',
]
const missing = required.filter(file => !fs.existsSync(file))
if (missing.length) throw new Error(`Arquivos ausentes: ${missing.join(', ')}`)

const pkg = JSON.parse(fs.readFileSync('package.json','utf8'))
if (pkg.name !== 'forma-3d') throw new Error('Nome do package inesperado')
if (pkg.version !== '1.2.2') throw new Error('Versão do package inesperada')
if (pkg.scripts?.build !== 'tsc -b && vite build') throw new Error('Script build inesperado')
if (pkg.scripts?.dev !== 'vite --host 0.0.0.0 --port 5173' || pkg.scripts?.start !== 'vite --host 0.0.0.0 --port 5173') throw new Error('Scripts de inicialização StackBlitz inválidos')
if (pkg.stackblitz?.startCommand !== 'npm run dev' || pkg.stackblitz?.installDependencies !== true) throw new Error('Configuração stackblitz do package.json inválida')
if (/^\s*import\s/m.test(fs.readFileSync('package.json','utf8'))) throw new Error('ERRO CRÍTICO: package.json contém código TypeScript/JavaScript')
const stackblitzRc = JSON.parse(fs.readFileSync('.stackblitzrc','utf8'))
if (stackblitzRc.startCommand !== 'npm run dev' || stackblitzRc.installDependencies !== true) throw new Error('.stackblitzrc inválido')

const netlify = fs.readFileSync('netlify.toml','utf8')
if (!netlify.includes('publish = "dist"') || !netlify.includes('/api/gemini-concept') || !netlify.includes('netlify/functions')) {
  throw new Error('netlify.toml inválido')
}

const html = fs.readFileSync('index.html','utf8')
if (!html.startsWith('<!doctype html>') || !html.includes('/main.tsx') || !html.includes('pedido-personalizado') || !html.includes('Forma 3D')) {
  throw new Error('index.html inválido')
}

const app = fs.readFileSync('App.tsx','utf8')
if (!app.includes('FORMA 3D') || !app.includes('Créditos das imagens') || !app.includes('data-reveal')) {
  throw new Error('App.tsx não contém os elementos esperados da versão 1.2')
}

const viewer = fs.readFileSync('StatueViewer.tsx','utf8')
if (!viewer.includes('Math.PI - 0.005') || !viewer.includes('[5.6, -2.4, 6.4]') || !viewer.includes('rotateSpeed = .82')) {
  throw new Error('Viewer 3D não contém a liberação de ângulos esperada')
}

const functionCode = fs.readFileSync('netlify/functions/gemini-concept.mjs','utf8')
for (const token of ['GEMINI_API_KEYS','GEMINI_MODELOS','QUOTA_DIARIA','MODELO_SEM_QUOTA','LIMITE_MINUTO','API_KEY_INVALIDA','ERRO_SERVIDOR','ALTA_DEMANDA','PROBLEMA_REDE','responseMimeType','temperature: 0.0']) {
  if (!functionCode.includes(token)) throw new Error(`Tratativa Gemini ausente: ${token}`)
}

const allTextFiles = []
function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === '.git' || entry.name === 'node_modules' || entry.name === 'dist') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full)
    else if (/\.(?:ts|tsx|js|mjs|json|md|html|toml|example|gitignore)$/i.test(entry.name) || entry.name === '.env.example') allTextFiles.push(full)
  }
}
walk('.')
for (const file of allTextFiles) {
  const text = fs.readFileSync(file, 'utf8')
  if (/AIza[0-9A-Za-z_-]{20,}/.test(text) || /AQ\.[0-9A-Za-z_-]{20,}/.test(text)) {
    throw new Error(`Possível segredo Gemini embutido em ${file}`)
  }
  if (file !== 'verify-project.mjs' && /Forma Única|FORMA ÚNICA|forma-unica/i.test(text)) throw new Error(`Nome antigo encontrado em ${file}`)
}

const catalog = fs.readFileSync('catalog.ts','utf8')
const imageMatches = [...catalog.matchAll(/image\('([^']+)'\)/g)].map(match => match[1])
if (imageMatches.length < 10) throw new Error('Catálogo possui poucas imagens reais')
const uniqueImages = [...new Set(imageMatches)]
if (uniqueImages.length !== imageMatches.length) throw new Error('Há amostras reutilizando a mesma imagem no catálogo')
for (const filename of uniqueImages) {
  if (!fs.existsSync(path.join('public','catalog',filename))) throw new Error(`Imagem de catálogo ausente: ${filename}`)
}


const signatures = {
  'package.json': /^\s*\{/,
  'index.html': /^<!doctype html>/i,
  'App.tsx': /^import\s/m,
  'Customizer.tsx': /^import\s/m,
  'StatueViewer.tsx': /^import\s/m,
  'styles.css': /:root\s*\{/,
  'vite.config.ts': /defineConfig/,
}
for (const [file, signature] of Object.entries(signatures)) {
  const content = fs.readFileSync(file, 'utf8')
  if (!signature.test(content)) throw new Error(`Conteúdo incorreto ou arquivo trocado: ${file}`)
}
if (fs.readFileSync('package.json','utf8').includes("useEffect") || fs.readFileSync('package.json','utf8').includes("from 'react'")) {
  throw new Error('ERRO CRÍTICO: package.json recebeu conteúdo de componente React')
}

const localImportRegex = /from\s+['"](\.\.?\/[^'"]+)['"]/g
for (const file of ['App.tsx','Customizer.tsx','StatueViewer.tsx','catalog.ts','concept.ts','statueFactory.ts','main.tsx']) {
  const text = fs.readFileSync(file,'utf8')
  for (const match of text.matchAll(localImportRegex)) {
    const rel = match[1]
    const base = path.resolve(path.dirname(file), rel)
    const candidates = [base, `${base}.ts`, `${base}.tsx`, `${base}.js`, `${base}.mjs`, path.join(base,'index.ts'), path.join(base,'index.tsx')]
    if (!candidates.some(candidate => fs.existsSync(candidate))) throw new Error(`Import local não resolvido em ${file}: ${rel}`)
  }
}

console.log(`OK: estrutura Forma 3D 1.2.2, ${uniqueImages.length} imagens únicas, imports locais, viewer 3D, Netlify e Gemini sem segredo embutido.`)
