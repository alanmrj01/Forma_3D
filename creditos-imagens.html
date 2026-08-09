import type { CatalogItem, ConceptSpec } from './types'

const colorMap: Record<string, string> = {
  azul: '#5f7ea2', verde: '#6f8d61', vermelho: '#9d4d50', dourado: '#c89a4d', ouro: '#c89a4d',
  branco: '#eee8dc', preto: '#272727', rosa: '#bd7d8d', roxo: '#746489', marrom: '#84624a', cinza: '#8c8c86',
}

export function cloneConcept(item?: CatalogItem): ConceptSpec {
  if (!item) return fallbackConcept('', 'Outro', undefined)
  return JSON.parse(JSON.stringify(item.concept)) as ConceptSpec
}

export function fallbackConcept(description: string, niche: string, selected?: CatalogItem): ConceptSpec {
  const base = selected ? cloneConcept(selected) : {
    title: 'Peça personalizada', subtitle: 'Prévia conceitual gerada localmente', archetype: 'human' as const,
    primaryColor: '#b98b5d', secondaryColor: '#e9dfcf', accentColor: '#6d8765', baseColor: '#2d2a27',
    baseShape: 'round' as const, heightCm: 18, silhouette: 'balanced' as const, headwear: 'none' as const,
    accessory: 'none' as const, pose: 'neutral' as const, surface: 'matte' as const, notes: [], source: 'fallback' as const,
  }

  const text = `${description} ${niche}`.toLowerCase()
  for (const [word, color] of Object.entries(colorMap)) {
    if (text.includes(word)) base.primaryColor = color
  }
  if (/cachorr|gato|pet|animal/.test(text)) base.archetype = 'animal'
  if (/carro|moto|ve[ií]culo/.test(text)) base.archetype = 'vehicle'
  if (/casa|fachada|pr[eé]dio|arquitet/.test(text)) base.archetype = 'architecture'
  if (/busto|memorial|pessoa|santo|orix|entidade|caboclo|profiss|casal/.test(text)) base.archetype = 'human'
  if (/iemanj|yemanj/.test(text)) {
    base.title = 'Iemanjá — referência personalizada'
    base.primaryColor = '#89aed7'
    base.secondaryColor = '#edf4fb'
    base.accentColor = '#d2b46d'
    base.baseColor = '#d7dce2'
    base.surface = 'multicolor'
    base.headwear = 'crown'
    base.pose = 'open-arms'
  }
  if (/coroa|tiara/.test(text)) base.headwear = 'crown'
  if (/chap[eé]u/.test(text)) base.headwear = 'hat'
  if (/v[eé]u|manto/.test(text)) base.headwear = 'veil'
  if (/cajado|bengala|lan[cç]a/.test(text)) base.accessory = 'staff'
  if (/livro/.test(text)) base.accessory = 'book'
  if (/flor/.test(text)) base.accessory = 'flower'
  if (/escudo/.test(text)) base.accessory = 'shield'
  if (/bra[cç]o.*aberto|bra[cç]os.*abertos/.test(text)) base.pose = 'open-arms'
  base.subtitle = selected ? `Inspirado em ${selected.title}` : 'Prévia conceitual gerada sem IA'
  base.notes = description ? [description.slice(0, 160)] : ['Ajuste cores, tamanho e detalhes antes do orçamento.']
  base.source = selected ? 'catalog' : 'fallback'
  return base
}

export function sanitizeConcept(input: Partial<ConceptSpec>, fallback: ConceptSpec): ConceptSpec {
  const archetypes = ['human', 'animal', 'vehicle', 'architecture', 'symbolic'] as const
  const bases = ['round', 'square', 'organic'] as const
  const silhouettes = ['slim', 'balanced', 'broad'] as const
  const headwears = ['none', 'crown', 'hat', 'veil', 'hood'] as const
  const accessories = ['none', 'staff', 'book', 'flower', 'shield', 'tool'] as const
  const poses = ['neutral', 'open-arms', 'one-arm-raised'] as const
  const surfaces = ['matte', 'stone', 'bronze', 'multicolor'] as const
  const pick = <T extends readonly string[]>(value: unknown, allowed: T, fb: T[number]) =>
    typeof value === 'string' && allowed.includes(value as T[number]) ? value as T[number] : fb
  const hex = (value: unknown, fb: string) => typeof value === 'string' && /^#[0-9a-f]{6}$/i.test(value) ? value : fb

  return {
    title: typeof input.title === 'string' && input.title.trim() ? input.title.slice(0, 80) : fallback.title,
    subtitle: typeof input.subtitle === 'string' && input.subtitle.trim() ? input.subtitle.slice(0, 120) : fallback.subtitle,
    archetype: pick(input.archetype, archetypes, fallback.archetype),
    primaryColor: hex(input.primaryColor, fallback.primaryColor),
    secondaryColor: hex(input.secondaryColor, fallback.secondaryColor),
    accentColor: hex(input.accentColor, fallback.accentColor),
    baseColor: hex(input.baseColor, fallback.baseColor),
    baseShape: pick(input.baseShape, bases, fallback.baseShape),
    heightCm: Math.max(8, Math.min(30, Number(input.heightCm) || fallback.heightCm)),
    silhouette: pick(input.silhouette, silhouettes, fallback.silhouette),
    headwear: pick(input.headwear, headwears, fallback.headwear),
    accessory: pick(input.accessory, accessories, fallback.accessory),
    pose: pick(input.pose, poses, fallback.pose),
    surface: pick(input.surface, surfaces, fallback.surface),
    notes: Array.isArray(input.notes) ? input.notes.filter((x): x is string => typeof x === 'string').slice(0, 5).map(x => x.slice(0, 140)) : fallback.notes,
    source: input.source === 'gemini' ? 'gemini' : fallback.source,
  }
}
