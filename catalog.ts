import type { CatalogItem, ConceptSpec } from './types'

const baseConcept = (partial: Partial<ConceptSpec>): ConceptSpec => ({
  title: 'Peça personalizada',
  subtitle: 'Prévia conceitual para personalização',
  archetype: 'human',
  primaryColor: '#c49a58',
  secondaryColor: '#f2eadc',
  accentColor: '#7e8b6a',
  baseColor: '#332f2a',
  baseShape: 'round',
  heightCm: 18,
  silhouette: 'balanced',
  headwear: 'none',
  accessory: 'none',
  pose: 'neutral',
  surface: 'matte',
  notes: [],
  source: 'catalog',
  ...partial,
})

export const catalogItems: CatalogItem[] = [
  {
    id: 'afro-orixas', group: 'Religioso', subgroup: 'Origem Africana',
    title: 'Orixás', badge: 'DESTAQUE',
    description: 'Ponto de partida para uma peça criada conforme a referência, vestes, cores e símbolos informados pelo cliente.',
    concept: baseConcept({ title: 'Orixá — referência personalizada', primaryColor: '#d8ad55', secondaryColor: '#fff5dc', accentColor: '#7c9b8b', surface: 'multicolor', headwear: 'crown', accessory: 'staff', pose: 'open-arms' }),
  },
  {
    id: 'afro-entidades', group: 'Religioso', subgroup: 'Origem Africana',
    title: 'Entidades',
    description: 'Criação sob referência para representar vestimentas, postura e elementos escolhidos pelo cliente.',
    concept: baseConcept({ title: 'Entidade — referência personalizada', primaryColor: '#8d3f46', secondaryColor: '#171717', accentColor: '#d7b78b', surface: 'multicolor', headwear: 'hat', accessory: 'staff' }),
  },
  {
    id: 'afro-ancestralidade', group: 'Religioso', subgroup: 'Origem Africana',
    title: 'Ancestralidade',
    description: 'Estatueta personalizada a partir de imagem, descrição ou referência simbólica fornecida pelo cliente.',
    concept: baseConcept({ title: 'Ancestralidade — peça sob medida', primaryColor: '#77614c', secondaryColor: '#e7dfd2', accentColor: '#a27b50', surface: 'stone', headwear: 'hood', accessory: 'book' }),
  },
  {
    id: 'afro-caboclos', group: 'Religioso', subgroup: 'Origem Africana',
    title: 'Caboclos e referências de mata',
    description: 'Base visual neutra para personalizar a peça de acordo com a referência enviada.',
    concept: baseConcept({ title: 'Referência de mata personalizada', primaryColor: '#5f774f', secondaryColor: '#d9c7a5', accentColor: '#a55739', surface: 'multicolor', accessory: 'staff' }),
  },
  {
    id: 'religioso-catolico', group: 'Religioso', subgroup: 'Católico',
    title: 'Santos e devoções',
    description: 'Peças devocionais personalizadas a partir de imagens de referência do cliente.',
    concept: baseConcept({ title: 'Peça devocional personalizada', primaryColor: '#dfd5c1', secondaryColor: '#6680a3', accentColor: '#c8a45e', surface: 'stone', headwear: 'veil', accessory: 'book' }),
  },
  {
    id: 'religioso-outros', group: 'Religioso', subgroup: 'Outras origens',
    title: 'Outras referências religiosas',
    description: 'Envie a referência específica para criarmos uma prévia respeitando os detalhes fornecidos.',
    concept: baseConcept({ title: 'Referência religiosa personalizada', primaryColor: '#d5c9b4', secondaryColor: '#f5f0e6', accentColor: '#8878a2', surface: 'matte' }),
  },
  {
    id: 'pet', group: 'Pets', subgroup: 'Pets', title: 'Seu pet em miniatura',
    description: 'Use uma foto do seu cão, gato ou outro pet como referência para a peça.',
    concept: baseConcept({ title: 'Pet personalizado', archetype: 'animal', primaryColor: '#aa7753', secondaryColor: '#e8c49e', accentColor: '#455d50', surface: 'matte' }),
  },
  {
    id: 'casal', group: 'Pessoas', subgroup: 'Casais e família', title: 'Casal ou família',
    description: 'Uma lembrança feita a partir de uma foto e dos detalhes que você quiser preservar.',
    concept: baseConcept({ title: 'Casal personalizado', primaryColor: '#d7b2a4', secondaryColor: '#efe8df', accentColor: '#a86674', surface: 'multicolor', pose: 'open-arms' }),
  },
  {
    id: 'profissao', group: 'Pessoas', subgroup: 'Profissões', title: 'Profissão em miniatura',
    description: 'Uniforme, ferramentas e postura podem ser adaptados à profissão escolhida.',
    concept: baseConcept({ title: 'Profissão personalizada', primaryColor: '#667e91', secondaryColor: '#e7ecef', accentColor: '#c5a05e', accessory: 'tool', surface: 'multicolor' }),
  },
  {
    id: 'memorial', group: 'Pessoas', subgroup: 'Memorial', title: 'Busto ou peça memorial',
    description: 'Prévia respeitosa baseada nas imagens e detalhes fornecidos pelo cliente.',
    concept: baseConcept({ title: 'Peça memorial personalizada', primaryColor: '#b7aa95', secondaryColor: '#ddd3c4', accentColor: '#746b61', surface: 'stone' }),
  },
  {
    id: 'veiculo', group: 'Veículos', subgroup: 'Carros e motos', title: 'Seu carro ou sua moto',
    description: 'Cor, rodas e detalhes podem ser descritos e usados na prévia conceitual.',
    concept: baseConcept({ title: 'Veículo personalizado', archetype: 'vehicle', primaryColor: '#445b73', secondaryColor: '#c8d0d7', accentColor: '#d8a24d', baseShape: 'square', surface: 'multicolor' }),
  },
  {
    id: 'casa', group: 'Arquitetura', subgroup: 'Casas e lugares', title: 'Casa ou lugar especial',
    description: 'Uma miniatura arquitetônica inspirada na fachada ou no lugar que você enviar.',
    concept: baseConcept({ title: 'Casa personalizada', archetype: 'architecture', primaryColor: '#d8c2a0', secondaryColor: '#6f7e6b', accentColor: '#a95e47', baseShape: 'square', surface: 'matte' }),
  },
  {
    id: 'rpg', group: 'Autoral', subgroup: 'RPG e personagens próprios', title: 'Personagem autoral',
    description: 'Transforme um personagem criado por você em uma peça decorativa original.',
    concept: baseConcept({ title: 'Personagem autoral', primaryColor: '#656083', secondaryColor: '#c7b7db', accentColor: '#d9a24e', surface: 'multicolor', accessory: 'shield', pose: 'one-arm-raised' }),
  },
]

export const groups = ['Todos', 'Religioso', 'Pets', 'Pessoas', 'Veículos', 'Arquitetura', 'Autoral']
