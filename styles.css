:root {
  color-scheme: light;
  --bg: #f4efe7;
  --bg-soft: #faf7f1;
  --card: rgba(255, 255, 255, .82);
  --card-strong: rgba(255, 255, 255, .94);
  --ink: #18201a;
  --muted: #5f685f;
  --line: rgba(24, 32, 26, .11);
  --line-strong: rgba(24, 32, 26, .18);
  --green: #60734f;
  --green-deep: #4f6541;
  --sage: #dce3d2;
  --gold: #d5b17a;
  --peach: #e9c6a5;
  --shadow: 0 24px 60px rgba(27, 32, 25, .12);
  --shadow-soft: 0 14px 34px rgba(27, 32, 25, .08);
  --radius-lg: 32px;
  --radius-md: 24px;
  --radius-sm: 18px;
  --container: min(1180px, calc(100% - 32px));
  font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
}

* { box-sizing: border-box; }
html { scroll-behavior: smooth; }
body {
  margin: 0;
  background:
    radial-gradient(circle at top left, rgba(221, 228, 209, .7), transparent 35%),
    radial-gradient(circle at bottom right, rgba(240, 208, 174, .6), transparent 28%),
    linear-gradient(180deg, #f9f6ef 0%, #f3ede3 100%);
  color: var(--ink);
}
img { display: block; max-width: 100%; }
button, input, textarea, select { font: inherit; }
a { color: inherit; text-decoration: none; }

.site-shell { min-height: 100vh; overflow: hidden; }
.container { width: var(--container); margin: 0 auto; }
.section { padding: 86px 0; }

.header {
  position: sticky;
  top: 0;
  z-index: 40;
  backdrop-filter: blur(16px);
  background: rgba(248, 244, 236, .72);
  border-bottom: 1px solid rgba(24, 32, 26, .06);
}
.header-inner {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 18px;
  min-height: 74px;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
}
.brand-mark {
  width: 48px;
  height: 48px;
  border-radius: 16px;
  display: grid;
  place-items: center;
  color: white;
  font-size: .92rem;
  font-weight: 900;
  letter-spacing: .08em;
  background: linear-gradient(145deg, #587245, #32402f);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.22), 0 10px 24px rgba(50, 64, 47, .22);
}
.brand b {
  display: block;
  letter-spacing: .08em;
  font-size: .92rem;
}
.brand small {
  display: block;
  color: var(--muted);
  font-size: .64rem;
  letter-spacing: .1em;
}
.header nav {
  display: flex;
  align-items: center;
  gap: 10px;
}
.header nav button {
  border: 0;
  border-radius: 999px;
  background: transparent;
  color: var(--ink);
  padding: 11px 14px;
  font-weight: 700;
  cursor: pointer;
  transition: transform .18s ease, background .18s ease, color .18s ease;
}
.header nav button:hover {
  background: rgba(255,255,255,.74);
  transform: translateY(-1px);
}
.header-cta {
  background: linear-gradient(135deg, #657b53, #46593b) !important;
  color: white !important;
  box-shadow: 0 12px 28px rgba(76, 97, 63, .24);
}

.button {
  border: 0;
  border-radius: 999px;
  padding: 14px 20px;
  font-weight: 800;
  cursor: pointer;
  transition: transform .2s ease, box-shadow .2s ease, background .2s ease, color .2s ease, opacity .2s ease;
}
.button:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 18px 32px rgba(32, 41, 31, .16);
}
.button:disabled { opacity: .72; cursor: wait; }
.button--primary,
.button--dark {
  color: white;
  background: linear-gradient(135deg, #667c54, #46593b);
}
.button--light {
  color: var(--ink);
  background: linear-gradient(135deg, #fffaf1, #efe8db);
}
.button--ghost {
  color: white;
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.14);
}

.eyebrow {
  display: inline-block;
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .16em;
  color: var(--green);
  text-transform: uppercase;
}
.eyebrow--light { color: #d9e5cf; }
.section-heading {
  max-width: 820px;
  display: grid;
  gap: 14px;
  margin-bottom: 28px;
}
.section-heading h2 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2rem, 4vw, 3.8rem);
  line-height: 1.02;
  font-weight: 500;
}
.section-heading h2 em {
  color: var(--green-deep);
  font-style: normal;
}
.section-heading p {
  margin: 0;
  color: var(--muted);
  line-height: 1.65;
}
.section-heading--center { text-align: center; margin-inline: auto; }
.section-heading--compact { max-width: 700px; }

.hero {
  position: relative;
  padding: 70px 0 56px;
  color: white;
  background:
    linear-gradient(135deg, rgba(12, 18, 13, .96), rgba(31, 41, 31, .92)),
    linear-gradient(135deg, #233023, #101512);
}
.hero::after {
  content: "";
  position: absolute;
  inset: 0;
  background-image:
    linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
  background-size: 24px 24px;
  pointer-events: none;
}
.hero-orb {
  position: absolute;
  border-radius: 999px;
  filter: blur(22px);
  opacity: .42;
  pointer-events: none;
}
.hero-orb--one {
  width: 320px;
  height: 320px;
  top: -120px;
  right: -30px;
  background: radial-gradient(circle, rgba(135,163,99,.75), transparent 70%);
  animation: drift 10s ease-in-out infinite;
}
.hero-orb--two {
  width: 240px;
  height: 240px;
  bottom: -80px;
  left: -30px;
  background: radial-gradient(circle, rgba(234, 188, 144, .72), transparent 72%);
  animation: drift 12s ease-in-out infinite reverse;
}
.hero-grid {
  position: relative;
  z-index: 1;
  display: grid;
  gap: 28px;
  align-items: center;
}
.hero-copy h1 {
  margin: 12px 0 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.5rem, 8vw, 5rem);
  line-height: .98;
  font-weight: 500;
}
.hero-copy h1 em { font-style: normal; color: #d8c59f; }
.hero-copy p {
  margin: 18px 0 0;
  max-width: 620px;
  color: rgba(239, 242, 238, .82);
  font-size: 1.02rem;
  line-height: 1.72;
}
.hero-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 24px;
}
.hero-trust {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-top: 22px;
}
.hero-trust span {
  padding: 10px 12px;
  border-radius: 999px;
  background: rgba(255,255,255,.08);
  border: 1px solid rgba(255,255,255,.1);
  color: rgba(239, 242, 238, .88);
  font-size: .78rem;
}
.hero-media {
  position: relative;
  min-height: 520px;
}
.float-card { animation: float 5.8s ease-in-out infinite; }
.hero-preview-card,
.hero-info-card {
  position: absolute;
  border: 1px solid rgba(255,255,255,.08);
  background: rgba(255,255,255,.08);
  backdrop-filter: blur(18px);
  box-shadow: 0 24px 60px rgba(0,0,0,.26);
}
.hero-preview-card {
  inset: 16px 22px 36px 0;
  border-radius: 34px;
  overflow: hidden;
}
.hero-preview-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  padding: 8px 12px;
  border-radius: 999px;
  background: rgba(20, 28, 21, .72);
  border: 1px solid rgba(255,255,255,.12);
  font-size: .7rem;
  font-weight: 800;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.hero-preview-image {
  width: 100%;
  height: 70%;
  object-fit: cover;
  object-position: center;
}
.hero-preview-copy {
  display: grid;
  gap: 8px;
  padding: 18px 20px 22px;
}
.hero-preview-copy span {
  color: #d6e4ca;
  font-size: .72rem;
  letter-spacing: .12em;
  text-transform: uppercase;
  font-weight: 800;
}
.hero-preview-copy strong {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.9rem;
  font-weight: 500;
}
.hero-preview-copy p {
  margin: 0;
  color: rgba(239,242,238,.86);
  line-height: 1.55;
  font-size: .9rem;
}
.hero-info-card {
  width: min(250px, 62%);
  right: 0;
  padding: 18px;
  border-radius: 24px;
}
.hero-info-card--top { top: 0; animation-delay: .5s; }
.hero-info-card--bottom { bottom: 0; animation-delay: 1s; }
.hero-info-card span {
  display: block;
  color: #d9e5cf;
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.hero-info-card strong {
  display: block;
  margin-top: 8px;
  font-size: 1rem;
  line-height: 1.45;
}

.catalog-section { background: linear-gradient(180deg, #fcfaf6 0%, #f5efe4 100%); }
.group-tabs {
  display: flex;
  gap: 10px;
  flex-wrap: wrap;
  margin-bottom: 18px;
}
.group-tabs button {
  border: 1px solid var(--line);
  background: rgba(255,255,255,.72);
  color: var(--ink);
  border-radius: 999px;
  padding: 12px 15px;
  font-weight: 800;
  cursor: pointer;
  transition: transform .18s ease, border-color .18s ease, background .18s ease;
}
.group-tabs button:hover,
.group-tabs button.is-active {
  transform: translateY(-1px);
  border-color: rgba(85, 102, 67, .28);
  background: #edf1e7;
}
.catalog-feature {
  display: grid;
  gap: 10px;
  margin-bottom: 20px;
  padding: 20px;
  border-radius: 26px;
  color: white;
  background: linear-gradient(135deg, #202722, #364338);
  box-shadow: var(--shadow-soft);
}
.catalog-feature span {
  color: #dbe7cf;
  font-size: .72rem;
  font-weight: 900;
  letter-spacing: .14em;
  text-transform: uppercase;
}
.catalog-feature strong {
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(1.5rem, 3vw, 2rem);
  font-weight: 500;
}
.catalog-feature p {
  margin: 0;
  color: rgba(239,242,238,.8);
  line-height: 1.58;
}
.catalog-feature button {
  justify-self: start;
  border: 0;
  border-radius: 999px;
  padding: 11px 16px;
  font-weight: 800;
  cursor: pointer;
  background: linear-gradient(135deg, #f6ecd9, #d8c096);
}
.catalog-grid {
  display: grid;
  gap: 16px;
}
.catalog-card {
  border: 1px solid var(--line);
  border-radius: 28px;
  overflow: hidden;
  padding: 0;
  text-align: left;
  width: 100%;
  background: var(--card-strong);
  cursor: pointer;
  box-shadow: 0 16px 36px rgba(30,33,30,.05);
  transition: transform .22s ease, box-shadow .22s ease, border-color .22s ease;
}
.catalog-card:hover,
.catalog-card.is-selected {
  transform: translateY(-4px);
  box-shadow: var(--shadow);
  border-color: rgba(93, 112, 79, .28);
}
.catalog-image-wrap {
  position: relative;
  overflow: hidden;
  aspect-ratio: 1 / 1;
  background: #ebe7df;
}
.catalog-image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  transition: transform .45s ease, filter .35s ease;
}
.catalog-card:hover .catalog-image,
.catalog-card.is-selected .catalog-image {
  transform: scale(1.05);
  filter: saturate(1.06);
}
.catalog-image-overlay {
  position: absolute;
  inset: auto 14px 14px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.trend-pill,
.catalog-image-cta {
  border-radius: 999px;
  padding: 9px 12px;
  backdrop-filter: blur(12px);
  background: rgba(18, 23, 18, .68);
  color: white;
  font-size: .68rem;
  font-weight: 800;
  letter-spacing: .05em;
  text-transform: uppercase;
}
.catalog-image-cta { background: rgba(91, 112, 74, .85); }
.catalog-card-copy {
  display: grid;
  gap: 10px;
  padding: 18px;
}
.catalog-meta {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}
.catalog-meta small {
  color: var(--muted);
  font-size: .76rem;
}
.catalog-meta span {
  padding: 6px 8px;
  border-radius: 999px;
  background: #edf1e7;
  color: #4b6043;
  font-size: .62rem;
  font-weight: 900;
  letter-spacing: .06em;
}
.catalog-card h3 {
  margin: 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.5rem;
  font-weight: 500;
}
.catalog-card p {
  margin: 0;
  color: var(--muted);
  line-height: 1.58;
  font-size: .92rem;
}
.catalog-card strong {
  color: var(--green-deep);
  font-size: .8rem;
}

.customizer-section {
  background: linear-gradient(180deg, #efe7db 0%, #f7f3ec 100%);
}
.customizer-heading em { color: #8f603f !important; }
.customizer-grid {
  display: grid;
  gap: 18px;
}
.customizer-form,
.viewer-column {
  min-width: 0;
  padding: 20px;
  border-radius: var(--radius-lg);
  border: 1px solid rgba(24,32,26,.08);
  background: rgba(255,255,255,.75);
  backdrop-filter: blur(12px);
  box-shadow: var(--shadow-soft);
}
.selected-reference {
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 4px 10px;
  align-items: center;
  padding: 14px;
  border-radius: 22px;
  background: linear-gradient(135deg, rgba(243, 238, 228, .95), rgba(232, 239, 225, .9));
  border: 1px solid rgba(24,32,26,.06);
}
.selected-reference span {
  grid-column: 1 / -1;
  color: var(--muted);
  font-size: .68rem;
  text-transform: uppercase;
  letter-spacing: .12em;
  font-weight: 900;
}
.selected-reference strong {
  font-size: .96rem;
}
.selected-reference button {
  border: 0;
  background: transparent;
  color: #9a674a;
  cursor: pointer;
  font-size: .76rem;
  font-weight: 700;
}
.dropzone {
  margin-top: 16px;
  min-height: 210px;
  display: grid;
  place-items: center;
  overflow: hidden;
  border-radius: 26px;
  border: 1.5px dashed rgba(24,32,26,.2);
  background: linear-gradient(135deg, #faf6ef, #f2efe8);
  cursor: pointer;
  transition: border-color .18s ease, transform .18s ease, box-shadow .18s ease;
}
.dropzone:hover {
  transform: translateY(-1px);
  border-color: rgba(86, 106, 71, .34);
  box-shadow: 0 18px 30px rgba(35, 44, 34, .08);
}
.dropzone > div {
  display: grid;
  gap: 8px;
  text-align: center;
  padding: 26px 18px;
}
.dropzone b { font-size: 1.02rem; }
.dropzone span {
  color: var(--muted);
  font-size: .82rem;
}
.dropzone img {
  width: 100%;
  height: 240px;
  object-fit: cover;
}
.field {
  display: grid;
  gap: 8px;
  margin-top: 14px;
}
.field > span {
  font-size: .76rem;
  font-weight: 900;
}
.field textarea,
.field input,
.field select {
  width: 100%;
  min-width: 0;
  border-radius: 16px;
  border: 1px solid var(--line);
  background: white;
  color: var(--ink);
  padding: 12px 13px;
  outline: none;
  transition: border-color .18s ease, box-shadow .18s ease;
}
.field textarea:focus,
.field input:focus,
.field select:focus {
  border-color: rgba(96, 115, 79, .48);
  box-shadow: 0 0 0 4px rgba(96,115,79,.12);
}
.field textarea { resize: vertical; }
.field-grid { display: grid; gap: 0; }
.generate-button { width: 100%; margin-top: 16px; }
.status-line {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: .77rem;
  line-height: 1.55;
}
.viewer-title-row {
  display: flex;
  align-items: start;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 12px;
}
.viewer-title-row span:first-child {
  color: var(--green);
  font-size: .66rem;
  letter-spacing: .14em;
  font-weight: 900;
}
.viewer-title-row h3 {
  margin: 4px 0 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.45rem;
  font-weight: 500;
}
.source-badge {
  flex: 0 0 auto;
  max-width: 164px;
  padding: 8px 10px;
  border-radius: 999px;
  background: #e6eadf;
  color: #52604d;
  font-size: .6rem;
  text-align: center;
  font-weight: 800;
}
.source-badge--gemini { background: #e7edf4; color: #516783; }
.source-badge--fallback { background: #f1e4da; color: #835b49; }
.viewer-shell { position: relative; }
.viewer-canvas {
  width: 100%;
  height: 480px;
  overflow: hidden;
  border-radius: 26px;
  background: linear-gradient(180deg, #f2eee6, #e6dfd3);
  box-shadow: inset 0 1px 0 rgba(255,255,255,.5);
  touch-action: none;
}
.viewer-shell--compact .viewer-canvas {
  height: 270px;
  border-radius: 20px;
}
.viewer-toolbar {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-top: 12px;
}
.viewer-toolbar button {
  border: 1px solid var(--line);
  background: white;
  color: var(--ink);
  border-radius: 999px;
  padding: 9px 12px;
  font-size: .72rem;
  font-weight: 700;
  cursor: pointer;
  transition: transform .18s ease, background .18s ease, border-color .18s ease;
}
.viewer-toolbar button:hover,
.viewer-toolbar button.is-active {
  transform: translateY(-1px);
  border-color: rgba(73, 96, 56, .3);
  background: #eff3ea;
}
.viewer-toolbar button.is-active {
  background: #1f261f;
  color: white;
}
.viewer-hint {
  margin: 10px 0 0;
  color: var(--muted);
  font-size: .74rem;
}
.color-controls {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 12px;
}
.color-controls label {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 9px;
  border-radius: 999px;
  background: #f1ece3;
  color: var(--ink);
  font-size: .7rem;
}
.color-controls input {
  width: 30px;
  height: 30px;
  border: 0;
  padding: 0;
  background: none;
}
.environment-section { margin-top: 54px; }
.environment-grid { display: grid; gap: 14px; }
.environment-grid article {
  min-width: 0;
  padding: 10px;
  border-radius: 26px;
  border: 1px solid rgba(24,32,26,.08);
  background: rgba(255,255,255,.76);
  box-shadow: var(--shadow-soft);
}
.environment-grid h3 {
  margin: 12px 10px 6px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.24rem;
  font-weight: 500;
}
.environment-grid p {
  margin: 0 10px 8px;
  color: var(--muted);
  font-size: .8rem;
  line-height: 1.52;
}
.order-bridge {
  margin-top: 48px;
  padding: 28px;
  border-radius: 32px;
  display: grid;
  gap: 20px;
  align-items: center;
  color: white;
  background: linear-gradient(135deg, #18201a, #303b31);
  box-shadow: var(--shadow);
}
.order-bridge h2 {
  margin: 8px 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.1rem, 6vw, 3.2rem);
  line-height: 1;
  font-weight: 500;
}
.order-bridge p {
  margin: 0;
  color: rgba(239,242,238,.8);
  line-height: 1.6;
}
.order-bridge .eyebrow { color: #d8e5cc; }
.order-form {
  margin-top: 14px;
  padding: 20px;
  border-radius: 26px;
  background: rgba(255,255,255,.78);
  display: grid;
  gap: 4px;
  box-shadow: var(--shadow-soft);
}
.order-success {
  margin-top: 14px;
  padding: 22px;
  border-radius: 24px;
  background: linear-gradient(135deg, #dfe8d8, #edf3e8);
}
.form-error { color: #934637; margin: 4px 0 0; }

.process-section { background: linear-gradient(180deg, #f8f5ee 0%, #f2ecdf 100%); }
.process-grid { display: grid; gap: 12px; }
.process-grid article {
  min-width: 0;
  padding: 22px;
  border-radius: 24px;
  background: rgba(255,255,255,.86);
  border: 1px solid rgba(24,32,26,.08);
  box-shadow: var(--shadow-soft);
  transition: transform .2s ease, box-shadow .2s ease;
}
.process-grid article:hover {
  transform: translateY(-3px);
  box-shadow: var(--shadow);
}
.process-grid article > span {
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.8rem;
  color: #a4b397;
}
.process-grid h3 {
  margin: 12px 0 8px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: 1.3rem;
  font-weight: 500;
}
.process-grid p {
  margin: 0;
  color: var(--muted);
  line-height: 1.58;
  font-size: .86rem;
}

.ai-section {
  color: white;
  background: linear-gradient(135deg, #2a302a, #121713);
}
.ai-layout {
  display: grid;
  gap: 26px;
}
.ai-layout h2 {
  margin: 10px 0 0;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.2rem, 7vw, 4rem);
  line-height: 1.02;
  font-weight: 500;
}
.ai-layout .eyebrow { color: #d8e5cc; }
.ai-points { display: grid; gap: 10px; }
.ai-points p {
  margin: 0;
  padding: 16px;
  border-radius: 18px;
  background: rgba(255,255,255,.06);
  color: rgba(239,242,238,.82);
  line-height: 1.58;
}

.faq-section { background: linear-gradient(180deg, #fbf8f2 0%, #f3eee5 100%); }
.faq-layout { display: grid; gap: 18px; }
.faq-list details {
  border-top: 1px solid rgba(24,32,26,.08);
  padding: 18px 0;
}
.faq-list summary {
  cursor: pointer;
  font-weight: 800;
  list-style: none;
}
.faq-list summary::-webkit-details-marker { display: none; }
.faq-list p {
  margin: 12px 0 0;
  color: var(--muted);
  line-height: 1.58;
}

.final-cta {
  padding: 78px 0;
  text-align: center;
  color: white;
  background: linear-gradient(135deg, #172019, #2e3930);
}
.final-cta .eyebrow { color: #d8e5cc; }
.final-cta h2 {
  margin: 12px auto 22px;
  max-width: 860px;
  font-family: Georgia, "Times New Roman", serif;
  font-size: clamp(2.5rem, 8vw, 4.6rem);
  line-height: .98;
  font-weight: 500;
}

footer {
  padding: 30px 0;
  background: #101310;
  color: #c2c9c1;
}
.footer-inner {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  text-align: center;
}
.brand--footer { color: white; }
.brand--footer .brand-mark { background: linear-gradient(145deg, #f2e8d7, #ddd0bb); color: #24301f; }
.footer-inner p { margin: 0; font-size: .75rem; }

@keyframes drift {
  0%, 100% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(8px, 14px, 0) scale(1.04); }
}
@keyframes float {
  0%, 100% { transform: translate3d(0, 0, 0); }
  50% { transform: translate3d(0, -8px, 0); }
}

@media (min-width: 700px) {
  .container { width: min(1180px, calc(100% - 64px)); }
  .catalog-grid { grid-template-columns: repeat(2, minmax(0, 1fr)); }
  .field-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 10px; }
  .environment-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .process-grid { grid-template-columns: repeat(5, minmax(0, 1fr)); }
  .order-form { grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px; }
  .order-form .button,
  .order-form .form-error { grid-column: 1 / -1; }
  .footer-inner { flex-direction: row; justify-content: space-between; text-align: left; }
}

@media (min-width: 920px) {
  .hero-grid { grid-template-columns: 1.04fr .96fr; }
  .catalog-grid { grid-template-columns: repeat(3, minmax(0, 1fr)); }
  .customizer-grid { grid-template-columns: .88fr 1.12fr; align-items: start; }
  .viewer-column { position: sticky; top: 90px; }
  .order-bridge { grid-template-columns: 1fr auto; }
  .ai-layout { grid-template-columns: 1fr 1fr; align-items: start; }
  .faq-layout { grid-template-columns: .82fr 1.18fr; }
}

@media (max-width: 919px) {
  .hero-media { min-height: 470px; }
  .hero-preview-card { inset: 26px 0 70px 0; }
  .hero-info-card { width: min(250px, 74%); }
}

@media (max-width: 680px) {
  .header nav button:not(.header-cta) { display: none; }
  .header-cta { font-size: .72rem !important; }
  .hero { padding-top: 48px; }
  .hero-actions .button,
  .catalog-feature button,
  .order-bridge .button { width: 100%; }
  .hero-media { min-height: 450px; }
  .hero-preview-card { inset: 6px 0 92px 0; }
  .hero-info-card {
    right: auto;
    left: 14px;
    width: calc(100% - 28px);
  }
  .hero-info-card--top { top: auto; bottom: 96px; }
  .hero-info-card--bottom { bottom: 10px; }
  .viewer-canvas { height: 430px; }
  .viewer-title-row { display: grid; }
  .source-badge { justify-self: start; }
  .environment-grid {
    grid-auto-flow: column;
    grid-auto-columns: 86%;
    overflow-x: auto;
    padding-bottom: 10px;
    scroll-snap-type: x mandatory;
  }
  .environment-grid article { scroll-snap-align: start; }
  .section { padding: 68px 0; }
  .customizer-section { padding-top: 68px; padding-bottom: 68px; }
}

@media (prefers-reduced-motion: reduce) {
  html { scroll-behavior: auto; }
  .button,
  .catalog-card,
  .process-grid article,
  .dropzone,
  .group-tabs button,
  .header nav button,
  .catalog-image,
  .float-card,
  .hero-orb {
    animation: none !important;
    transition: none !important;
  }
}

/* Forma 3D 1.2 — polimento de movimento, seleção visual e créditos */
[data-reveal] {
  opacity: 0;
  transform: translateY(18px);
  transition: opacity .55s ease, transform .55s cubic-bezier(.2,.75,.25,1);
}
[data-reveal].is-visible {
  opacity: 1;
  transform: translateY(0);
}

.selected-reference {
  grid-template-columns: auto minmax(0, 1fr) auto;
  gap: 12px;
}
.selected-reference-thumb {
  width: 62px;
  height: 62px;
  border-radius: 16px;
  object-fit: cover;
  box-shadow: 0 8px 18px rgba(31, 39, 31, .12);
}
.selected-reference-copy {
  min-width: 0;
  display: grid;
  gap: 3px;
}
.selected-reference-copy span {
  color: var(--muted);
  font-size: .66rem;
  text-transform: uppercase;
  letter-spacing: .12em;
  font-weight: 900;
}
.selected-reference-copy strong {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.selected-reference-copy small {
  color: var(--muted);
  line-height: 1.35;
  font-size: .69rem;
}
.footer-link {
  color: #dce6d5;
  font-size: .74rem;
  text-decoration: underline;
  text-decoration-color: rgba(220,230,213,.4);
  text-underline-offset: 4px;
}
.footer-link:hover { color: white; }

@media (max-width: 560px) {
  .selected-reference {
    grid-template-columns: auto minmax(0, 1fr);
  }
  .selected-reference button {
    grid-column: 1 / -1;
    justify-self: start;
    padding: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  [data-reveal] {
    opacity: 1 !important;
    transform: none !important;
  }
}
