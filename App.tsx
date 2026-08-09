import { useMemo, useState } from 'react'
import { catalogItems, groups } from './catalog'
import { Customizer } from './Customizer'
import type { CatalogItem } from './types'
import './styles.css'

function scrollTo(id: string) { document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }) }

export default function App() {
  const [activeGroup, setActiveGroup] = useState('Todos')
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(catalogItems[0])
  const filtered = useMemo(() => activeGroup === 'Todos' ? catalogItems : catalogItems.filter(item => item.group === activeGroup), [activeGroup])

  const selectItem = (item: CatalogItem) => {
    setSelectedItem(item)
    window.setTimeout(() => scrollTo('criar'), 60)
  }

  return <div className="site-shell">
    <header className="header">
      <div className="container header-inner">
        <a className="brand" href="#top" aria-label="Forma Única 3D"><span className="brand-mark">F</span><span><b>FORMA ÚNICA</b><small>ESTÚDIO 3D</small></span></a>
        <nav><button onClick={() => scrollTo('catalogo')}>Catálogo</button><button onClick={() => scrollTo('como-funciona')}>Como funciona</button><button className="header-cta" onClick={() => scrollTo('criar')}>Criar minha peça</button></nav>
      </div>
    </header>

    <main>
      <section className="hero" id="top">
        <div className="hero-orb hero-orb--one" /><div className="hero-orb hero-orb--two" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow eyebrow--light">PERSONALIZAÇÃO 3D SOB REFERÊNCIA</span>
            <h1>Não escolha uma estatueta.<br /><em>Crie uma que só poderia ser sua.</em></h1>
            <p>Envie uma imagem ou descreva sua ideia. Veja uma prévia 3D livre, gire com o mouse ou toque e ajuste a direção antes de pedir a produção.</p>
            <div className="hero-actions"><button className="button button--light" onClick={() => scrollTo('criar')}>Criar minha peça agora</button><button className="button button--ghost" onClick={() => scrollTo('catalogo')}>Explorar inspirações</button></div>
            <div className="hero-trust"><span>Prévia 3D interativa</span><span>Personalização por referência</span><span>Produção sob aprovação</span></div>
          </div>
          <div className="hero-sculpture" aria-hidden="true"><div className="hero-pedestal" /><div className="hero-figure"><i className="hero-head"/><i className="hero-torso"/><i className="hero-robe"/><i className="hero-accent"/></div><span className="hero-tag">gire • visualize • personalize</span></div>
        </div>
      </section>

      <section className="catalog-section section" id="catalogo">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">CATÁLOGO DE INSPIRAÇÕES</span><h2>Comece por um nicho. <em>Depois torne a peça sua.</em></h2><p>As imagens de catálogo são pontos de partida. Em peças religiosas, a referência enviada pelo cliente é o que orienta vestes, cores, postura e símbolos.</p></div>
          <div className="group-tabs">{groups.map(group => <button key={group} className={activeGroup === group ? 'is-active' : ''} onClick={() => setActiveGroup(group)}>{group}</button>)}</div>
          <div className="catalog-feature"><span>DESTAQUE DO CATÁLOGO</span><strong>Religioso · Origem Africana</strong><p>Uma área preparada para receber referências específicas de Orixás, entidades e outras representações, sem tratar uma única estética como padrão universal.</p><button onClick={() => setActiveGroup('Religioso')}>Ver referências religiosas</button></div>
          <div className="catalog-grid">{filtered.map(item => <button key={item.id} className={`catalog-card${selectedItem?.id === item.id ? ' is-selected' : ''}`} onClick={() => selectItem(item)}>
            <div className={`catalog-art catalog-art--${item.concept.archetype}`} style={{ '--c1': item.concept.primaryColor, '--c2': item.concept.secondaryColor, '--c3': item.concept.accentColor } as React.CSSProperties}><span/><i/><b/></div>
            <div className="catalog-card-copy"><div><small>{item.subgroup}</small>{item.badge && <span>{item.badge}</span>}</div><h3>{item.title}</h3><p>{item.description}</p><strong>Usar como ponto de partida →</strong></div>
          </button>)}</div>
        </div>
      </section>

      <Customizer selectedItem={selectedItem} onSelectedItemChange={setSelectedItem} />

      <section className="process-section section" id="como-funciona"><div className="container"><div className="section-heading section-heading--center"><span className="eyebrow">DO CONCEITO À IMPRESSÃO</span><h2>IA onde ajuda. <em>Controle técnico onde importa.</em></h2><p>O objetivo é usar o mínimo de IA necessário e nunca confundir uma prévia bonita com um arquivo pronto para impressão.</p></div><div className="process-grid">
        {[['01','Envie a referência','Foto, descrição ou inspiração do catálogo.'],['02','Monte a prévia','A IA interpreta quando necessário; o 3D é montado no navegador.'],['03','Ajuste e aprove','Gire livremente, compare no ambiente e refine a direção.'],['04','Validação técnica','O modelo final é preparado para impressão, suportes, escala e acabamento.'],['05','Produção','A peça aprovada segue para fabricação e acabamento.']].map(([n,t,p]) => <article key={n}><span>{n}</span><h3>{t}</h3><p>{p}</p></article>)}
      </div></div></section>

      <section className="ai-section section"><div className="container ai-layout"><div><span className="eyebrow">ARQUITETURA DE IA ENXUTA</span><h2>O site continua funcionando mesmo quando a cota gratuita não responde.</h2></div><div className="ai-points"><p><b>Sem referência livre:</b> catálogo e parâmetros geram a prévia sem IA.</p><p><b>Com imagem ou descrição:</b> Gemini interpreta somente características estruturais e visuais.</p><p><b>429, 503 ou timeout:</b> há rotação de chaves/modelos, backoff e fallback determinístico.</p><p><b>Chaves protegidas:</b> ficam nas variáveis de ambiente da Netlify, nunca no JavaScript público.</p></div></div></section>

      <section className="faq-section section"><div className="container faq-layout"><div className="section-heading"><span className="eyebrow">DÚVIDAS IMPORTANTES</span><h2>Antes de transformar a prévia em peça.</h2></div><div className="faq-list">
        <details><summary>O modelo mostrado no site já é o arquivo que vai para a impressora?</summary><p>Não. Ele é uma prévia conceitual interativa. O arquivo final precisa de validação técnica, malha adequada, escala, espessuras, suportes e acabamento antes da fabricação.</p></details>
        <details><summary>Posso enviar apenas uma foto?</summary><p>Sim. A foto pode ser usada para interpretar características visuais. Quanto mais ângulos e detalhes você fornecer posteriormente, melhor será o trabalho de modelagem final.</p></details>
        <details><summary>Por que o site não usa IA para tudo?</summary><p>Porque catálogo, viewer 3D, cores, escala visual e simulações de ambiente podem ser feitos deterministicamente. Isso reduz custo, dependência externa e falhas por cota.</p></details>
        <details><summary>Representações religiosas seguem um modelo fixo?</summary><p>Não. A personalização deve seguir a referência e os detalhes fornecidos pelo cliente, especialmente em tradições com diversidade de representações.</p></details>
      </div></div></section>

      <section className="final-cta"><div className="container"><span className="eyebrow eyebrow--light">SUA REFERÊNCIA PODE VIRAR UMA PEÇA</span><h2>Comece pela prévia. Decida a produção depois.</h2><button className="button button--light" onClick={() => scrollTo('criar')}>Criar minha prévia 3D</button></div></section>
    </main>

    <footer><div className="container footer-inner"><div className="brand brand--footer"><span className="brand-mark">F</span><span><b>FORMA ÚNICA</b><small>ESTÚDIO 3D</small></span></div><p>Prévia conceitual • fabricação sob validação técnica</p><span>© {new Date().getFullYear()}</span></div></footer>
  </div>
}
