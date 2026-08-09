const MODEL_COOLDOWN = new Map()
const KEY_COOLDOWN = new Map()

const MODELS = ['gemini-2.5-flash', 'gemini-2.5-flash-lite']
const TRANSIENT = new Set([408, 429, 500, 502, 503, 504])

function apiKeys() {
  const ordered = [1,2,3,4,5].map(n => process.env[`GEMINI_API_KEY_${n}`]).filter(Boolean)
  if (process.env.GEMINI_API_KEY) ordered.push(process.env.GEMINI_API_KEY)
  return [...new Set(ordered)]
}

function sleep(ms) { return new Promise(resolve => setTimeout(resolve, ms)) }
function jitter(ms) { return ms + Math.floor(Math.random() * 350) }

function parseImage(dataUrl) {
  if (!dataUrl || typeof dataUrl !== 'string') return null
  const match = /^data:(image\/(?:jpeg|png|webp));base64,(.+)$/i.exec(dataUrl)
  if (!match) return null
  if (match[2].length > 7_500_000) throw new Error('Imagem muito grande após compactação.')
  return { mimeType: match[1], data: match[2] }
}

function retrySeconds(text) {
  const match = /retry(?:Delay| in)?[^0-9]*(\d+(?:\.\d+)?)s/i.exec(text || '')
  return match ? Math.min(5, Math.max(1, Number(match[1]))) : 1
}

function isDailyQuota(text) {
  const v = String(text || '').toLowerCase()
  return v.includes('requestsperday') || v.includes('perday') || v.includes('requests per day') || v.includes('rpd') || v.includes('quota daily')
}

function safeFallback(raw) {
  const fallback = raw && typeof raw === 'object' ? raw : {}
  return {
    title: String(fallback.title || 'Peça personalizada').slice(0, 80), subtitle: String(fallback.subtitle || 'Prévia local').slice(0, 120),
    archetype: ['human','animal','vehicle','architecture','symbolic'].includes(fallback.archetype) ? fallback.archetype : 'human',
    primaryColor: /^#[0-9a-f]{6}$/i.test(fallback.primaryColor || '') ? fallback.primaryColor : '#b98b5d',
    secondaryColor: /^#[0-9a-f]{6}$/i.test(fallback.secondaryColor || '') ? fallback.secondaryColor : '#e9dfcf',
    accentColor: /^#[0-9a-f]{6}$/i.test(fallback.accentColor || '') ? fallback.accentColor : '#6d8765',
    baseColor: /^#[0-9a-f]{6}$/i.test(fallback.baseColor || '') ? fallback.baseColor : '#2d2a27',
    baseShape: ['round','square','organic'].includes(fallback.baseShape) ? fallback.baseShape : 'round',
    heightCm: Math.max(8, Math.min(30, Number(fallback.heightCm) || 18)), silhouette: ['slim','balanced','broad'].includes(fallback.silhouette) ? fallback.silhouette : 'balanced',
    headwear: ['none','crown','hat','veil','hood'].includes(fallback.headwear) ? fallback.headwear : 'none', accessory: ['none','staff','book','flower','shield','tool'].includes(fallback.accessory) ? fallback.accessory : 'none',
    pose: ['neutral','open-arms','one-arm-raised'].includes(fallback.pose) ? fallback.pose : 'neutral', surface: ['matte','stone','bronze','multicolor'].includes(fallback.surface) ? fallback.surface : 'matte',
    notes: Array.isArray(fallback.notes) ? fallback.notes.slice(0,5).map(x => String(x).slice(0,140)) : [], source: 'fallback',
  }
}

function normalizeConcept(candidate, fallback) {
  const fb = safeFallback(fallback)
  if (!candidate || typeof candidate !== 'object') return fb
  const choice = (value, allowed, def) => allowed.includes(value) ? value : def
  const color = (value, def) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : def
  return {
    title: typeof candidate.title === 'string' && candidate.title.trim() ? candidate.title.slice(0,80) : fb.title,
    subtitle: typeof candidate.subtitle === 'string' && candidate.subtitle.trim() ? candidate.subtitle.slice(0,120) : fb.subtitle,
    archetype: choice(candidate.archetype, ['human','animal','vehicle','architecture','symbolic'], fb.archetype),
    primaryColor: color(candidate.primaryColor, fb.primaryColor), secondaryColor: color(candidate.secondaryColor, fb.secondaryColor), accentColor: color(candidate.accentColor, fb.accentColor), baseColor: color(candidate.baseColor, fb.baseColor),
    baseShape: choice(candidate.baseShape, ['round','square','organic'], fb.baseShape), heightCm: Math.max(8, Math.min(30, Number(candidate.heightCm) || fb.heightCm)),
    silhouette: choice(candidate.silhouette, ['slim','balanced','broad'], fb.silhouette), headwear: choice(candidate.headwear, ['none','crown','hat','veil','hood'], fb.headwear),
    accessory: choice(candidate.accessory, ['none','staff','book','flower','shield','tool'], fb.accessory), pose: choice(candidate.pose, ['neutral','open-arms','one-arm-raised'], fb.pose),
    surface: choice(candidate.surface, ['matte','stone','bronze','multicolor'], fb.surface), notes: Array.isArray(candidate.notes) ? candidate.notes.filter(x => typeof x === 'string').slice(0,5).map(x => x.slice(0,140)) : fb.notes,
    source: 'gemini',
  }
}

function promptFor(body) {
  return `Você é um interpretador VISUAL ESTRUTURAL para uma prévia de estatueta 3D. Não gere texto de marketing. Não identifique pessoas reais. Não invente identidade, religião, etnia ou atributos pessoais a partir de uma foto. Use SOMENTE características visuais explicitamente observáveis e a descrição fornecida pelo usuário.\n\nObjetivo: transformar a referência em poucos parâmetros que um construtor 3D procedural simples consiga representar. A prévia NÃO é o modelo final imprimível.\n\nContexto escolhido pelo usuário:\n- nicho: ${String(body.niche || 'Outro').slice(0,80)}\n- estilo: ${String(body.style || 'Decorativo premium').slice(0,80)}\n- altura: ${Number(body.heightCm) || 18} cm\n- descrição: ${String(body.description || '').slice(0,1200)}\n- inspiração de catálogo: ${body.selectedCatalog ? JSON.stringify(body.selectedCatalog).slice(0,400) : 'nenhuma'}\n\nRetorne SOMENTE JSON válido com exatamente estes campos:\n{\n  "title":"nome curto da peça",\n  "subtitle":"resumo visual curto",\n  "archetype":"human|animal|vehicle|architecture|symbolic",\n  "primaryColor":"#RRGGBB",\n  "secondaryColor":"#RRGGBB",\n  "accentColor":"#RRGGBB",\n  "baseColor":"#RRGGBB",\n  "baseShape":"round|square|organic",\n  "heightCm":18,\n  "silhouette":"slim|balanced|broad",\n  "headwear":"none|crown|hat|veil|hood",\n  "accessory":"none|staff|book|flower|shield|tool",\n  "pose":"neutral|open-arms|one-arm-raised",\n  "surface":"matte|stone|bronze|multicolor",\n  "notes":["até 5 observações visuais objetivas"]\n}\n\nEm referências religiosas, não presuma que uma representação é universal. Preserve apenas detalhes informados ou visíveis na referência.`
}

async function callGemini(model, key, body, timeoutMs = 22000) {
  const controller = new AbortController()
  const timer = setTimeout(() => controller.abort(), timeoutMs)
  try {
    const image = parseImage(body.imageDataUrl)
    const parts = [{ text: promptFor(body) }]
    if (image) parts.push({ inlineData: image })
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
      method: 'POST', signal: controller.signal,
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({ contents: [{ role: 'user', parts }], generationConfig: { responseMimeType: 'application/json', temperature: .35, maxOutputTokens: 1200 } }),
    })
    const text = await response.text()
    if (!response.ok) return { ok: false, status: response.status, raw: text }
    let outer
    try { outer = JSON.parse(text) } catch { return { ok: false, status: 502, raw: 'Resposta externa não era JSON.' } }
    const generated = outer?.candidates?.[0]?.content?.parts?.map(p => p.text || '').join('') || ''
    if (!generated) return { ok: false, status: 502, raw: 'Resposta sem conteúdo utilizável.' }
    const clean = generated.replace(/^```json\s*/i, '').replace(/```$/i, '').trim()
    try { return { ok: true, value: JSON.parse(clean) } } catch { return { ok: false, status: 502, raw: 'JSON de conceito inválido.' } }
  } catch (error) {
    if (error?.name === 'AbortError') return { ok: false, status: 408, raw: 'Timeout da consulta Gemini.' }
    return { ok: false, status: 503, raw: String(error?.message || error) }
  } finally { clearTimeout(timer) }
}

export const handler = async (event) => {
  const headers = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }
  if (event.httpMethod !== 'POST') return { statusCode: 405, headers, body: JSON.stringify({ ok:false, error:'Método não permitido.' }) }
  let body
  try { body = JSON.parse(event.body || '{}') } catch { return { statusCode:400, headers, body:JSON.stringify({ ok:false, error:'JSON inválido.' }) } }
  const fallback = safeFallback(body.fallback)
  const keys = apiKeys()
  if (!keys.length) return { statusCode:200, headers, body:JSON.stringify({ ok:true, source:'fallback', concept:fallback, message:'Nenhuma chave Gemini configurada; prévia local usada.' }) }

  let attempts = 0
  const now = Date.now()
  for (const model of MODELS) {
    if ((MODEL_COOLDOWN.get(model) || 0) > now) continue
    let skipModel = false
    for (let k = 0; k < keys.length; k++) {
      if (skipModel) break
      const key = keys[k]
      const keyId = `${k}:${key.slice(-4)}`
      if ((KEY_COOLDOWN.get(keyId) || 0) > Date.now()) continue
      for (let retry = 0; retry < 2; retry++) {
        attempts++
        const result = await callGemini(model, key, body)
        if (result.ok) return { statusCode:200, headers, body:JSON.stringify({ ok:true, source:'gemini', concept:normalizeConcept(result.value, fallback), diagnostics:{ model, keyIndex:k+1, attempts } }) }
        const status = result.status
        const raw = String(result.raw || '')
        console.warn(`[Gemini] modelo=${model} chave=${k+1} tentativa=${retry+1} status=${status} ${raw.slice(0,260)}`)
        if (status === 403 || /leaked|invalid api key|api key not valid/i.test(raw)) { KEY_COOLDOWN.set(keyId, Date.now() + 24*60*60*1000); break }
        if (status === 429 && isDailyQuota(raw)) { KEY_COOLDOWN.set(keyId, Date.now() + 6*60*60*1000); break }
        if (status === 503) { MODEL_COOLDOWN.set(model, Date.now() + 60*1000); skipModel = true; break }
        if (!TRANSIENT.has(status)) break
        if (retry === 0) await sleep(jitter(status === 429 ? retrySeconds(raw)*1000 : 900))
      }
    }
  }
  return { statusCode:200, headers, body:JSON.stringify({ ok:true, source:'fallback', concept:fallback, message:'Cotas/modelos gratuitos indisponíveis no momento. A prévia local foi aplicada automaticamente.', diagnostics:{ attempts } }) }
}
