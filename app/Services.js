// "Wat we doen": three panels. Stacked by default; globals.css overlaps them and
// Motion.js swaps them on scroll where the section is pinned.

function Check() {
  return (
    <svg className="frag-check" viewBox="0 0 14 14" width="12" height="12">
      <polyline points="2,7 6,11 12,3" fill="none" stroke="#0b0f0d" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function Dashboard() {
  const kpis = [
    { k: "Omzet Q4", v: "€ 412k", d: "+12%" },
    { k: "Pipeline", v: "38", d: "+5" },
    { k: "Doorlooptijd", v: "6,2 dg", d: "−0,8" },
  ]
  const actions = [
    { c: "var(--accent-3)", t: "Offerte nabellen" },
    { c: "var(--switch)", t: "Planning week 12" },
    { c: "var(--accent-4)", t: "Factuur controleren" },
  ]
  const line = "M0 84 C24 80 34 62 58 66 S94 78 116 56 S152 40 174 46 S214 30 240 14"
  return (
    <div className="frag-dash">
      {kpis.map((x) => (
        <div key={x.k} className="frag-card frag-kpi">
          <span className="frag-dim">{x.k}</span>
          <span className="frag-figure">
            <span className="frag-value" data-count={x.v}>{x.v}</span>
            <span className="frag-delta">{x.d}</span>
          </span>
        </div>
      ))}
      <div className="frag-card frag-chart">
        <span className="frag-dim">Omzet per maand</span>
        <div className="frag-plot">
          <svg viewBox="0 0 240 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="frag-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#22c55e" stopOpacity="0.28" />
                <stop offset="1" stopColor="#22c55e" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} V100 H0 Z`} fill="url(#frag-fill)" />
            <path className="frag-line" d={line} fill="none" stroke="#22c55e" strokeWidth="2" vectorEffect="non-scaling-stroke" />
          </svg>
          <i className="frag-dot" />
        </div>
        <div className="frag-dim frag-months">
          {["jul", "aug", "sep", "okt", "nov", "dec"].map((m) => <span key={m}>{m}</span>)}
        </div>
      </div>
      <div className="frag-card frag-actions">
        <span className="frag-dim">Acties</span>
        {actions.map((a) => (
          <span key={a.t} className="frag-action">
            <i style={{ background: a.c }} />
            {a.t}
          </span>
        ))}
      </div>
    </div>
  )
}

function Agent() {
  const steps = ["Gegevens opgehaald uit CRM", "Prijsregels toegepast", "Concept klaargezet ter controle"]
  return (
    <div className="frag-agent">
      <p className="frag-bubble">Zet de offerte voor de nieuwe aanvraag klaar</p>
      <div className="frag-card frag-steps">
        {steps.map((s) => (
          <p key={s} className="frag-step">
            <span className="frag-box"><Check /></span>
            {s}
          </p>
        ))}
      </div>
      <p className="frag-dim frag-time" data-count="17 seconden">17 seconden</p>
    </div>
  )
}

function Phone() {
  const rows = [
    { c: "var(--switch)", icon: "M3 5h12v10H3zM3 8.5h12M6 3v3M12 3v3", a: "Intake nieuwe klant", b: "Vandaag, 10:30" },
    { c: "var(--accent-3)", icon: "M5 2.5h5l3.5 3.5v9.5h-8.5zM7 9h4.5M7 12h4.5", a: "Document ondertekenen", b: "Wacht op akkoord" },
    { c: "var(--accent-4)", icon: "M9 2.5l6 3v7l-6 3-6-3v-7zM3 5.5l6 3 6-3M9 8.5v7", a: "Levering bevestigd", b: "Gisteren, 16:05" },
  ]
  return (
    <div className="frag-phone">
      <p className="frag-phone-title">Overzicht</p>
      {rows.map((r) => (
        <div key={r.a} className="frag-row">
          <i style={{ background: r.c }}>
            <svg viewBox="0 0 18 18" width="18" height="18">
              <path d={r.icon} fill="none" stroke="#0b0f0d" strokeWidth="1.5" strokeLinejoin="round" strokeLinecap="round" />
            </svg>
          </i>
          <div>
            <p>{r.a}</p>
            <p className="frag-dim">{r.b}</p>
          </div>
        </div>
      ))}
      <span className="frag-button">
        Nieuwe aanvraag
        <i className="frag-tap" />
      </span>
      <div className="frag-toast">
        <span className="frag-toast-check"><Check /></span>
        Aanvraag verstuurd
      </div>
    </div>
  )
}

const PANELS = [
  { title: "Interne tooling", body: "Dashboards, pipelines en workflows die nu in Excel en losse tools rondzwerven. Eén plek waar het klopt, gebouwd om het proces van dit bedrijf, niet om een standaardpakket.", glow: "var(--stayd)", Visual: Dashboard },
  { title: "AI waar het werkt", body: "Repeterend werk automatiseren, informatie ontsluiten, agents die een taak echt afmaken. Geen AI om de AI, wel waar het uren scheelt.", glow: "var(--switch)", Visual: Agent },
  { title: "Platformen en apps", body: "Van eerste idee tot werkend product. Webapplicaties, klantportalen, interne platformen.", glow: "var(--accent-4)", Visual: Phone },
]

export default function Services() {
  return (
    <section id="wat-we-doen" className="section services">
      <div className="wrap">
        <div className="services-head">
          <h2 className="mono section-label" data-reveal>
            Wat we doen<span className="visually-hidden"> — maatwerk software en interne tooling</span>
          </h2>
          <div className="services-progress" aria-hidden="true">
            {PANELS.map((p) => <span key={p.title}><i /></span>)}
          </div>
        </div>
        <div className="services-panels">
          {PANELS.map(({ title, body, glow, Visual }, i) => (
            <div key={title} className="service">
              <div data-reveal>
                <p className="mono service-num">0{i + 1}</p>
                <h3 className="display service-title">{title}</h3>
                <p className="service-body">{body}</p>
              </div>
              <div className="frag" style={{ "--glow": glow }} aria-hidden="true" data-reveal>
                <Visual />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
