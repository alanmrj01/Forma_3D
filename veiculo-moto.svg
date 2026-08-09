export type Archetype = 'human' | 'animal' | 'vehicle' | 'architecture' | 'symbolic'
export type BaseShape = 'round' | 'square' | 'organic'

export interface ConceptSpec {
  title: string
  subtitle: string
  archetype: Archetype
  primaryColor: string
  secondaryColor: string
  accentColor: string
  baseColor: string
  baseShape: BaseShape
  heightCm: number
  silhouette: 'slim' | 'balanced' | 'broad'
  headwear: 'none' | 'crown' | 'hat' | 'veil' | 'hood'
  accessory: 'none' | 'staff' | 'book' | 'flower' | 'shield' | 'tool'
  pose: 'neutral' | 'open-arms' | 'one-arm-raised'
  surface: 'matte' | 'stone' | 'bronze' | 'multicolor'
  notes: string[]
  source: 'catalog' | 'gemini' | 'fallback'
}

export interface CatalogItem {
  id: string
  group: string
  subgroup: string
  title: string
  description: string
  badge?: string
  trendLabel: string
  imageSrc: string
  imageAlt: string
  concept: ConceptSpec
}

export interface AiConceptResponse {
  ok: boolean
  source: 'gemini' | 'fallback'
  concept: ConceptSpec
  message?: string
  diagnostics?: {
    model?: string
    keyIndex?: number
    attempts?: number
  }
}
