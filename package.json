import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react'
import { cloneConcept, fallbackConcept, sanitizeConcept } from './concept'
import { StatueViewer } from './StatueViewer'
import type { AiConceptResponse, CatalogItem, ConceptSpec } from './types'

function fileToCompressedDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onerror = () => reject(new Error('Não foi possível ler a imagem.'))
    reader.onload = () => {
      const img = new Image()
      img.onerror = () => reject(new Error('Formato de imagem inválido.'))
      img.onload = () => {
        const max = 1280
        const scale = Math.min(1, max / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.max(1, Math.round(img.width * scale))
        canvas.height = Math.max(1, Math.round(img.height * scale))
        const ctx = canvas.getContext('2d')
        if (!ctx) return reject(new Error('Canvas indisponível.'))
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        resolve(canvas.toDataURL('image/jpeg', .82))
      }
      img.src = String(reader.result)
    }
    reader.readAsDataURL(file)
  })
}

interface Props {
  selectedItem: CatalogItem | null
  onSelectedItemChange: (item: CatalogItem | null) => void
}

export function Customizer({ selectedItem, onSelectedItemChange }: Props) {
  const [description, setDescription] = useState('')
  const [niche, setNiche] = useState(selectedItem?.group ?? 'Outro')
  const [style, setStyle] = useState('Decorativo premium')
  const [heightCm, setHeightCm] = useState(18)
  const [file, setFile] = useState<File | null>(null)
  const [imagePreview, setImagePreview] = useState<string>('')
  const [concept, setConcept] = useState<ConceptSpec>(() => fallbackConcept('', 'Outro', selectedItem ?? undefined))
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState('Escolha uma inspiração ou envie sua referência.')
  const [showOrder, setShowOrder] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)

  const selectedLabel = useMemo(() => selectedItem ? `${selectedItem.subgroup} · ${selectedItem.title}` : 'Personalização livre', [selectedItem])

  useEffect(() => {
    if (!selectedItem) return
    const mappedNiche = selectedItem.group === 'Religioso' ? `Religioso — ${selectedItem.subgroup}` : selectedItem.group
    setNiche(mappedNiche)
    const next = cloneConcept(selectedItem)
    next.heightCm = heightCm
    setConcept(next)
    setStatus('Inspiração aplicada sem IA. Você pode personalizar antes de gerar novamente.')
  }, [selectedItem])

  const chooseFile = async (nextFile: File | null) => {
    if (!nextFile) return
    if (!nextFile.type.startsWith('image/')) return setStatus('Envie uma imagem JPG, PNG ou WEBP.')
    if (nextFile.size > 10 * 1024 * 1024) return setStatus('A imagem deve ter no máximo 10 MB.')
    setFile(nextFile)
    try {
      const data = await fileToCompressedDataUrl(nextFile)
      setImagePreview(data)
      setStatus('Referência carregada. A IA só será usada para interpretar os detalhes visuais.')
    } catch (error) {
      setStatus(error instanceof Error ? error.message : 'Falha ao carregar a imagem.')
    }
  }

  const generate = async () => {
    const localFallback = fallbackConcept(description, niche, selectedItem ?? undefined)
    localFallback.heightCm = heightCm

    const needsAi = Boolean(imagePreview || description.trim().length >= 12)
    if (!needsAi) {
      setConcept({ ...localFallback, source: selectedItem ? 'catalog' : 'fallback' })
      setStatus('Prévia gerada localmente, sem consumir IA.')
      return
    }

    setLoading(true)
    setStatus('Interpretando apenas os detalhes necessários para montar a prévia 3D…')
    try {
      const response = await fetch('/api/gemini-concept', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          description: description.trim(), niche, style, heightCm,
          selectedCatalog: selectedItem ? { id: selectedItem.id, title: selectedItem.title, subgroup: selectedItem.subgroup } : null,
          imageDataUrl: imagePreview || null,
          fallback: localFallback,
        }),
      })
      if (!response.ok) throw new Error(`Serviço indisponível (${response.status})`)
      const data = await response.json() as AiConceptResponse
      const safe = sanitizeConcept(data.concept, localFallback)
      safe.heightCm = heightCm
      setConcept(safe)
      setStatus(data.source === 'gemini'
        ? 'Referência interpretada com Gemini. O modelo 3D abaixo é construído deterministicamente no navegador.'
        : (data.message || 'Gemini indisponível; prévia local aplicada sem bloquear sua experiência.'))
    } catch {
      setConcept({ ...localFallback, source: 'fallback' })
      setStatus('A consulta gratuita de IA não respondeu. A prévia local foi aplicada automaticamente.')
    } finally {
      setLoading(false)
    }
  }

  const updateColor = (field: 'primaryColor' | 'secondaryColor' | 'accentColor', value: string) => {
    setConcept(current => ({ ...current, [field]: value }))
  }

  return (
    <section className="customizer-section" id="criar">
      <div className="container">
        <div className="section-heading customizer-heading">
          <span className="eyebrow">SUA PEÇA COMEÇA AQUI</span>
          <h2>Insira sua imagem ou descreva. <em>Veja como seria em 3D.</em></h2>
          <p>A IA é usada somente quando há uma referência livre para interpretar. A montagem e a visualização 3D são feitas de forma determinística no próprio site.</p>
        </div>

        <div className="customizer-grid">
          <div className="customizer-form">
            <div className={`selected-reference${selectedItem ? ' has-reference' : ''}`}>
              {selectedItem && <img className="selected-reference-thumb" src={selectedItem.imageSrc} alt="" aria-hidden="true" />}
              <div className="selected-reference-copy">
                <span>Inspiração atual</span>
                <strong>{selectedLabel}</strong>
                <small>{selectedItem ? 'Referência aplicada imediatamente à prévia 3D, sem consumir IA.' : 'Envie uma imagem ou descreva livremente.'}</small>
              </div>
              {selectedItem && <button type="button" onClick={() => { onSelectedItemChange(null); setNiche('Outro') }}>Remover seleção</button>}
            </div>

            <div
              className={`dropzone${imagePreview ? ' has-image' : ''}`}
              onDragOver={(e) => e.preventDefault()}
              onDrop={(e) => { e.preventDefault(); void chooseFile(e.dataTransfer.files?.[0] ?? null) }}
              onClick={() => fileRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') fileRef.current?.click() }}
            >
              <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" hidden onChange={(e) => void chooseFile(e.target.files?.[0] ?? null)} />
              {imagePreview ? <img src={imagePreview} alt="Referência enviada" /> : <div><b>Arraste uma imagem aqui</b><span>ou clique para escolher JPG, PNG ou WEBP</span></div>}
            </div>

            <label className="field">
              <span>Descreva sua ideia ou os detalhes que quer preservar</span>
              <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={5} placeholder="Ex.: vestes claras, base escura, postura serena, detalhes dourados, 18 cm…" />
            </label>

            <div className="field-grid">
              <label className="field"><span>Nicho</span><select value={niche} onChange={(e) => setNiche(e.target.value)}>{['Religioso — Origem Africana','Religioso — outras origens','Pets','Pessoas','Veículos','Arquitetura','Personagem autoral','Outro'].map(x => <option key={x}>{x}</option>)}</select></label>
              <label className="field"><span>Estilo</span><select value={style} onChange={(e) => setStyle(e.target.value)}>{['Decorativo premium','Realista estilizado','Minimalista','Pedra / escultura','Multicolorido'].map(x => <option key={x}>{x}</option>)}</select></label>
              <label className="field"><span>Altura desejada</span><select value={heightCm} onChange={(e) => setHeightCm(Number(e.target.value))}><option value={12}>12 cm</option><option value={18}>18 cm</option><option value={25}>25 cm</option></select></label>
            </div>

            <button className="button button--primary generate-button" type="button" onClick={() => void generate()} disabled={loading}>
              {loading ? 'Criando prévia…' : 'Criar minha prévia 3D'}
            </button>
            <p className="status-line" aria-live="polite">{status}</p>
          </div>

          <div className="viewer-column">
            <div className="viewer-title-row"><div><span>PRÉVIA INTERATIVA</span><h3>{concept.title}</h3></div><span className={`source-badge source-badge--${concept.source}`}>{concept.source === 'gemini' ? 'IA usada na interpretação' : concept.source === 'catalog' ? 'Sem IA · catálogo' : 'Sem IA · fallback'}</span></div>
            <StatueViewer concept={concept} />
            <div className="color-controls">
              <label>Principal <input type="color" value={concept.primaryColor} onChange={e => updateColor('primaryColor', e.target.value)} /></label>
              <label>Secundária <input type="color" value={concept.secondaryColor} onChange={e => updateColor('secondaryColor', e.target.value)} /></label>
              <label>Detalhes <input type="color" value={concept.accentColor} onChange={e => updateColor('accentColor', e.target.value)} /></label>
            </div>
          </div>
        </div>

        <div className="environment-section">
          <div className="section-heading section-heading--compact"><span className="eyebrow">NO AMBIENTE</span><h2>Veja a escala e a presença da peça antes de produzir.</h2><p>São simulações 3D do mesmo conceito — não imagens geradas novamente por IA.</p></div>
          <div className="environment-grid">
            <article><StatueViewer concept={concept} compact sceneVariant="shelf" interactive={false} /><h3>Prateleira</h3><p>Referência de presença em uma superfície neutra.</p></article>
            <article><StatueViewer concept={concept} compact sceneVariant="bookcase" interactive={false} /><h3>Estante</h3><p>Comparação visual com livros e objetos decorativos.</p></article>
            <article><StatueViewer concept={concept} compact sceneVariant="desk" interactive={false} /><h3>Mesa / aparador</h3><p>Uma simulação mais próxima do uso cotidiano.</p></article>
          </div>
        </div>

        <div className="order-bridge">
          <div><span className="eyebrow">GOSTOU DA DIREÇÃO?</span><h2>Leve essa referência para um orçamento real.</h2><p>A prévia é conceitual. Antes de imprimir, o modelo final passa por ajuste técnico e validação para fabricação.</p></div>
          <button className="button button--dark" type="button" onClick={() => setShowOrder(v => !v)}>{showOrder ? 'Fechar formulário' : 'Quero orçamento desta peça'}</button>
        </div>

        {showOrder && <OrderForm concept={concept} description={description} niche={niche} heightCm={heightCm} />}
      </div>
    </section>
  )
}

function OrderForm({ concept, description, niche, heightCm }: { concept: ConceptSpec; description: string; niche: string; heightCm: number }) {
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault(); setError('')
    const form = e.currentTarget
    const data = new FormData(form)
    data.set('form-name', 'pedido-personalizado')
    data.set('categoria', niche)
    data.set('tamanho', `${heightCm} cm`)
    data.set('descricao', description)
    data.set('conceito', JSON.stringify(concept))
    try {
      await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data as unknown as Record<string, string>).toString() })
      setSent(true)
    } catch { setError('Não foi possível enviar agora. Tente novamente em instantes.') }
  }
  if (sent) return <div className="order-success"><strong>Pedido recebido.</strong><p>A referência da sua prévia foi registrada para orçamento.</p></div>
  return <form className="order-form" name="pedido-personalizado" data-netlify="true" onSubmit={submit}>
    <input type="hidden" name="form-name" value="pedido-personalizado" />
    <label className="field"><span>Nome</span><input name="nome" required /></label>
    <label className="field"><span>E-mail</span><input name="email" type="email" required /></label>
    <label className="field"><span>WhatsApp</span><input name="whatsapp" inputMode="tel" required /></label>
    <button className="button button--primary" type="submit">Enviar para orçamento</button>
    {error && <p className="form-error">{error}</p>}
  </form>
}
