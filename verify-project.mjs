import fs from 'node:fs'

const required = ['index.html','package.json','main.tsx','App.tsx','Customizer.tsx','StatueViewer.tsx','statueFactory.ts','catalog.ts','concept.ts','styles.css','netlify.toml','netlify/functions/gemini-concept.mjs']
const missing = required.filter(p => !fs.existsSync(p))
if (missing.length) throw new Error(`Arquivos ausentes: ${missing.join(', ')}`)
const pkg = JSON.parse(fs.readFileSync('package.json','utf8'))
if (pkg.scripts?.build !== 'tsc -b && vite build') throw new Error('Script build inesperado')
const netlify = fs.readFileSync('netlify.toml','utf8')
if (!netlify.includes('publish = "dist"') || !netlify.includes('/api/gemini-concept')) throw new Error('netlify.toml inválido')
const html = fs.readFileSync('index.html','utf8')
if (!html.startsWith('<!doctype html>') || !html.includes('/main.tsx') || !html.includes('pedido-personalizado')) throw new Error('index.html inválido')
const functionCode = fs.readFileSync('netlify/functions/gemini-concept.mjs','utf8')
if (functionCode.includes('AIza')) throw new Error('Possível chave Gemini embutida no código')
console.log('Estrutura, package.json, Netlify e ausência de chave embutida: OK')
