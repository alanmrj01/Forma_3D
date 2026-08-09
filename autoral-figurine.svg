import { useEffect, useMemo, useState } from 'react'
import { catalogItems, groups } from './catalog'
import { Customizer } from './Customizer'
import type { CatalogItem } from './types'
import './styles.css'

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function App() {
  const [activeGroup, setActiveGroup] = useState('Todos')
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(catalogItems[0])

  const filtered = useMemo(
    () => activeGroup === 'Todos' ? catalogItems : catalogItems.filter(item => item.group === activeGroup),
    [activeGroup],
  )

  const heroItem = selectedItem ?? catalogItems[0]

  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return
        entry.target.classList.add('is-visible')
        observer.unobserve(entry.target)
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -28px' })
    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [activeGroup])

  const selectItem = (item: CatalogItem) => {
    setSelectedItem(item)
    window.setTimeout(() => scrollTo('criar'), 60)
  }

  return (
    <div className="site-shell">
      <header className="header">
        <div className="container header-inner">
          <a className="brand" href="#top" aria-label="Forma 3D">
            <span className="brand-mark">3D</span>
            <span>
              <b>FORMA 3D</b>
              <small>PERSONALIZAÇÃO SOB MEDIDA</small>
            </span>
          </a>
          <nav>
            <button onClick={() => scrollTo('catalogo')}>Catálogo</button>
            <button onClick={() => scrollTo('como-funciona')}>Como funciona</button>
            <button className="header-cta" onClick={() => scrollTo('criar')}>Criar minha peça</button>
          </nav>
        </div>
      </header>

      <main>
        <section className="hero" id="top">
          <div className="hero-orb hero-orb--one" />
          <div className="hero-orb hero-orb--two" />
          <div className="container hero-grid">
            <div className="hero-copy">
              <span className="eyebrow eyebrow--light">CATÁLOGO REAL + PRÉVIA 3D INTERATIVA</span>
              <h1>
                Envie sua referência e veja a sua peça ganhar forma em 3D.<br />
                <em>Aprove a direção visual no celular antes de seguir para o orçamento.</em>
              </h1>
              <p>
                Na Forma 3D, você parte de uma imagem real do catálogo, da sua própria referência ou de uma descrição livre.
                Em poucos instantes, a ideia vira uma prévia 3D interativa para reduzir dúvida, alinhar expectativa e vender com mais segurança antes da produção.
              </p>
              <div className="hero-actions">
                <button className="button button--light" onClick={() => scrollTo('criar')}>Criar minha peça agora</button>
                <button className="button button--ghost" onClick={() => scrollTo('catalogo')}>Ver nichos e inspirações</button>
              </div>
              <div className="hero-trust">
                <span>visualização 3D livre</span>
                <span>referências reais de catálogo</span>
                <span>produção sob aprovação</span>
              </div>
            </div>

            <div className="hero-media">
              <article className="hero-preview-card float-card">
                <div className="hero-preview-badge">Amostra do catálogo</div>
                <img src={heroItem.imageSrc} alt={heroItem.imageAlt} className="hero-preview-image" />
                <div className="hero-preview-copy">
                  <span>{heroItem.subgroup}</span>
                  <strong>{heroItem.title}</strong>
                  <p>{heroItem.description}</p>
                </div>
              </article>
              <article className="hero-info-card hero-info-card--top float-card">
                <span>ANTES DE PRODUZIR</span>
                <strong>Visualize em 3D, valide os detalhes principais e só então avance para o orçamento.</strong>
              </article>
              <article className="hero-info-card hero-info-card--bottom float-card">
                <span>FEITO SOB REFERÊNCIA</span>
                <strong>Referência → prévia 3D → ajustes finos → produção sob aprovação.</strong>
              </article>
            </div>
          </div>
        </section>

        <section className="catalog-section section" id="catalogo">
          <div className="container">
            <div className="section-heading" data-reveal>
              <span className="eyebrow">CATÁLOGO DE INSPIRAÇÕES</span>
              <h2>Escolha por nicho. <em>Clique na imagem e leve a referência para o 3D.</em></h2>
              <p>
                Selecionamos amostras com linguagem visual que funciona bem para esse mercado: produto em ambiente,
                close clean, acabamento premium e visual de presente personalizado.
              </p>
            </div>

            <div className="group-tabs">
              {groups.map(group => (
                <button
                  key={group}
                  className={activeGroup === group ? 'is-active' : ''}
                  onClick={() => setActiveGroup(group)}
                >
                  {group}
                </button>
              ))}
            </div>

            <div className="catalog-feature" data-reveal>
              <span>DESTAQUE DO CATÁLOGO</span>
              <strong>Religioso · Origem Africana</strong>
              <p>
                Área com ênfase especial para referências de origem africana, respeitando vestes, postura,
                cores e símbolos enviados pelo cliente.
              </p>
              <button onClick={() => setActiveGroup('Religioso')}>Ver referências religiosas</button>
            </div>

            <div className="catalog-grid">
              {filtered.map(item => (
                <button
                  key={item.id}
                  className={`catalog-card${selectedItem?.id === item.id ? ' is-selected' : ''}`}
                  data-reveal
                  onClick={() => selectItem(item)}
                >
                  <div className="catalog-image-wrap">
                    <img src={item.imageSrc} alt={item.imageAlt} className="catalog-image" loading="lazy" />
                    <div className="catalog-image-overlay">
                      <span className="trend-pill">{item.trendLabel}</span>
                      <span className="catalog-image-cta">Usar esta referência</span>
                    </div>
                  </div>
                  <div className="catalog-card-copy">
                    <div className="catalog-meta">
                      <small>{item.subgroup}</small>
                      {item.badge && <span>{item.badge}</span>}
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                    <strong>Plotar no componente 3D →</strong>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        <Customizer selectedItem={selectedItem} onSelectedItemChange={setSelectedItem} />

        <section className="process-section section" id="como-funciona">
          <div className="container">
            <div className="section-heading section-heading--center" data-reveal>
              <span className="eyebrow">DO CONCEITO À IMPRESSÃO</span>
              <h2>IA onde ajuda. <em>Controle técnico onde importa.</em></h2>
              <p>Usamos o mínimo de IA possível: a interpretação acontece só quando há descrição livre ou imagem enviada.</p>
            </div>
            <div className="process-grid">
              {[
                ['01', 'Escolha a referência', 'Clique em uma amostra real do catálogo ou envie sua própria imagem.'],
                ['02', 'Monte a prévia', 'O sistema interpreta apenas o necessário e constrói a visualização 3D no navegador.'],
                ['03', 'Gire livremente', 'Observe de vários ângulos, aproxime e ajuste a direção visual da peça.'],
                ['04', 'Validação técnica', 'A produção final considera escala, malha, suportes, acabamento e limites reais da impressão.'],
                ['05', 'Pedido e fabricação', 'Com a direção aprovada, a peça segue para orçamento e produção.'],
              ].map(([n, t, p]) => (
                <article key={n} data-reveal>
                  <span>{n}</span>
                  <h3>{t}</h3>
                  <p>{p}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ai-section section">
          <div className="container ai-layout" data-reveal>
            <div>
              <span className="eyebrow">MENOS INCERTEZA ANTES DO PEDIDO</span>
              <h2>Você não precisa imaginar como a ideia pode ficar.</h2>
            </div>
            <div className="ai-points">
              <p><b>Comece do jeito mais simples:</b> escolha uma referência do catálogo, envie uma imagem ou descreva o que deseja.</p>
              <p><b>Veja antes:</b> explore a peça em 3D, inclusive por baixo, por cima e por trás.</p>
              <p><b>Ajuste a direção:</b> tamanho, acabamento e detalhes entram no pedido antes da produção.</p>
              <p><b>IA só quando ajuda:</b> ela entra apenas para interpretar referências livres; o fluxo não depende dela para funcionar.</p>
            </div>
          </div>
        </section>

        <section className="faq-section section">
          <div className="container faq-layout" data-reveal>
            <div className="section-heading">
              <span className="eyebrow">DÚVIDAS IMPORTANTES</span>
              <h2>Antes de transformar a prévia em peça.</h2>
            </div>
            <div className="faq-list">
              <details>
                <summary>O modelo mostrado no site já é o arquivo que vai para a impressora?</summary>
                <p>Não. Ele é uma prévia conceitual interativa. O arquivo final precisa de validação técnica, escala, espessuras, suportes e acabamento antes da fabricação.</p>
              </details>
              <details>
                <summary>Posso enviar apenas uma foto?</summary>
                <p>Sim. A foto pode orientar a composição da peça. Quanto mais detalhes e ângulos você fornecer depois, melhor será o trabalho final.</p>
              </details>
              <details>
                <summary>Posso começar por uma imagem do catálogo e depois personalizar?</summary>
                <p>Sim. Esse é justamente o fluxo principal do site: escolher uma amostra real, plotar no 3D e refinar a direção da peça.</p>
              </details>
              <details>
                <summary>Representações religiosas seguem um modelo fixo?</summary>
                <p>Não. A personalização deve seguir a referência e os detalhes enviados pelo cliente, especialmente em tradições com diversidade de representações.</p>
              </details>
            </div>
          </div>
        </section>

        <section className="final-cta">
          <div className="container">
            <span className="eyebrow eyebrow--light">SUA REFERÊNCIA PODE VIRAR UMA PEÇA</span>
            <h2>Comece pela imagem. Explore em 3D. Decida a produção depois.</h2>
            <button className="button button--light" onClick={() => scrollTo('criar')}>Criar minha prévia 3D</button>
          </div>
        </section>
      </main>

      <footer>
        <div className="container footer-inner">
          <div className="brand brand--footer">
            <span className="brand-mark">3D</span>
            <span>
              <b>FORMA 3D</b>
              <small>PERSONALIZAÇÃO SOB MEDIDA</small>
            </span>
          </div>
          <p>Prévia conceitual interativa • fabricação sob validação técnica</p>
          <span>© {new Date().getFullYear()}</span>
        </div>
      </footer>
    </div>
  )
}
