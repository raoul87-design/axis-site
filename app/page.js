import HeroMesh from "./HeroMesh"
import Motion from "./Motion"
import Services from "./Services"

function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-row">
        <a href="#" className="wm grad nav-wm">axis</a>
        <nav className="nav-links">
          <a href="#werk" className="mono">Werk</a>
          <a href="#model" className="mono">Model</a>
          <a href="#studio" className="mono">Studio</a>
          <a href="#contact" className="mono">Contact</a>
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="hero" className="hero">
      <HeroMesh />
      <div className="hero-grain" aria-hidden="true" />
      <div className="hero-dim" aria-hidden="true" />
      <div className="wrap hero-inner">
        <p className="mono hero-fade" style={{ animationDelay: "0ms" }}>Studio · Twente, NL</p>
        <h1 className="display display-hero hero-h1">
          <span className="hero-h1-line">Een studio die meedenkt</span>{" "}
          <span className="hero-h1-line hero-h1-cursive grad">én bouwt.</span>
        </h1>
        <p className="hero-sub hero-fade" style={{ animationDelay: "460ms" }}>
          De meeste tooling strandt niet op techniek, maar op de vraag erachter. Axis begint bij het
          bedrijf: wat loopt stroef, waar verdwijnt tijd, wat mist er echt. Daarna bouwen we het, in
          weken.
        </p>
      </div>
    </section>
  )
}

function Cols({ items }) {
  return (
    <div className="model-cols">
      {items.map((c) => (
        <div key={c.title} className="model-col" data-reveal>
          {c.n && <p className="mono model-col-n">{c.n}</p>}
          <h3 className="display display-md model-col-title">{c.title}</h3>
          <p className="model-col-body">{c.body}</p>
        </div>
      ))}
    </div>
  )
}

const STAYD_CASE = [
  { title: "Het probleem", body: "Personal trainers verliezen klanten niet tijdens de sessie, maar op de dagen ertussen. De coach maakt een plan, de klant valt stil, en pas bij de volgende afspraak blijkt dat er niets van terecht is gekomen. Bestaande coachingsoftware lost dat niet op: die verwacht dat de klant een app opent die hij vergeet." },
  { title: "De keuze", body: "Geen eigen app, maar WhatsApp. Daar zit de klant al. Elke ochtend één bericht met wat hij vandaag gaat doen, elke avond één vraag of het gelukt is. De coach ziet in zijn dashboard wie op koers ligt en wie afglijdt, voordat die klant opzegt." },
  { title: "Wat er staat", body: "Een werkend platform: dagelijkse check-ins via WhatsApp, een AI-coach die het plan van de trainer kent, voeding- en trainingsregistratie, en een dashboard waarin de coach zijn hele klantenbestand ziet. Gebouwd naast een fulltime baan, in iteraties, met echte gebruikers vanaf de eerste week." },
]

function StaydVisual() {
  const days = ["M", "D", "W", "D", "V", "Z", "Z"]
  const done = [0, 1, 3]
  const today = 3
  return (
    <div className="stayd-mock">
      <div className="stayd-mock-top">
        <svg viewBox="0 0 64 24" width="64" height="24" className="stayd-mock-wm">
          <text x="0" y="18" fontFamily="system-ui, -apple-system, sans-serif" fontWeight="700" fontSize="19" letterSpacing="-0.5" fill="#edf2ee">stayd</text>
          <circle cx="57" cy="19.5" r="3" fill="#22c55e" />
        </svg>
        <svg viewBox="0 0 40 40" width="52" height="52">
          <circle cx="20" cy="20" r="16" fill="none" stroke="#1E2823" strokeWidth="4" />
          <circle
            cx="20" cy="20" r="16" fill="none" stroke="#22C55E" strokeWidth="4"
            strokeDasharray="100.5" strokeDashoffset="30" strokeLinecap="round"
            transform="rotate(-90 20 20)"
          />
        </svg>
      </div>

      <div className="stayd-mock-card">
        <span className="stayd-mock-check">
          <svg viewBox="0 0 14 14" width="14" height="14">
            <polyline points="2,7 6,11 12,3" fill="none" stroke="#0B0F0D" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <div>
          <p className="stayd-mock-commit">Ochtendrun</p>
          <p className="stayd-mock-status">Voltooid</p>
        </div>
      </div>

      <div className="stayd-mock-week">
        {days.map((d, i) => (
          <span
            key={i}
            className={`stayd-mock-day${done.includes(i) ? " done" : ""}${i === today ? " today" : ""}`}
          >
            {d}
          </span>
        ))}
      </div>
    </div>
  )
}

function Werk() {
  return (
    <section id="werk" className="section">
      <div className="wrap">
        <h2 className="mono section-label" data-reveal>Gebouwde producten</h2>
        <div className="ventures">
          <article
            className="venture venture-stayd"
            data-reveal
            style={{ "--v-color": "var(--stayd)" }}
          >
            <div className="venture-visual venture-visual-stayd" aria-hidden="true">
              <StaydVisual />
            </div>
            <div className="venture-body">
              <div className="venture-index">
                <span className="venture-num mono">01</span>
                <span className="venture-underline" />
              </div>
              <h3 className="display venture-name">
                stayd<span style={{ color: "var(--stayd)" }}>.</span>
              </h3>
              <p className="mono venture-status" style={{ color: "var(--stayd)" }}>Live · eigen product</p>
              <p className="venture-desc">
                Dagelijkse accountability voor personal trainers en hun klanten. Een coach maakt het
                plan, stayd. zorgt via WhatsApp dat de klant het uitvoert. Live sinds 2026.
              </p>
              <a href="https://stayd.nl" target="_blank" rel="noopener noreferrer" className="venture-link venture-link-stayd">
                stayd.nl <span aria-hidden="true">→</span>
              </a>
            </div>
            <div className="case">
              {STAYD_CASE.map((c) => (
                <div key={c.title}>
                  <h4 className="display display-md case-title">{c.title}</h4>
                  <p className="case-body">{c.body}</p>
                </div>
              ))}
            </div>
          </article>

          <article
            className="venture venture-switch"
            data-reveal
            style={{ "--v-color": "var(--switch)" }}
          >
            <div className="venture-visual venture-visual-switch" aria-hidden="true">
              <svg viewBox="0 0 200 200" width="100%" height="100%" preserveAspectRatio="xMidYMid meet">
                <g fill="none" stroke="var(--switch)" strokeWidth="1">
                  <rect x="24" y="24" width="152" height="152" opacity="0.25" />
                  <rect x="24" y="24" width="76" height="76" opacity="0.4" />
                  <rect x="100" y="100" width="76" height="76" opacity="0.4" />
                  <circle cx="100" cy="100" r="46" opacity="0.55" />
                  <line x1="24" y1="176" x2="176" y2="24" opacity="0.3" />
                </g>
              </svg>
            </div>
            <div className="venture-body">
              <div className="venture-index">
                <span className="venture-num mono">02</span>
                <span className="venture-underline" />
              </div>
              <h3 className="display venture-name">The Switch</h3>
              <p className="mono venture-status" style={{ color: "var(--switch)" }}>In aanbouw</p>
              <p className="venture-desc">
                The Switch, een platform in aanbouw. Nog niet live. Meer volgt zodra er iets te
                laten zien is.
              </p>
            </div>
          </article>
        </div>
        <p className="mono ventures-more" data-reveal>
          Eigen producten, gebouwd om te bewijzen dat het kan.
        </p>
      </div>
    </section>
  )
}

function Model() {
  const cols = [
    { n: "i", title: "Doorgronden", body: "Eerst het bedrijf in. Welke processen lopen stroef, waar verdwijnt tijd, wat mist er echt. Geen aannames en geen rapport van honderd pagina's." },
    { n: "ii", title: "Bouwen", body: "Een werkend product in weken, niet kwartalen. Geen roadmap-theater. We bouwen wat nodig is om te toetsen of het klopt, met de nieuwste technieken waar die het product beter of de bouw sneller maken." },
    { n: "iii", title: "Overdragen", body: "Het moet draaien zonder ons. Tooling die blijft werken als wij weg zijn, geen afhankelijkheid die elk kwartaal terugkomt op de factuur." },
  ]
  return (
    <section id="model" className="section">
      <div className="wrap">
        <h2 className="mono section-label" data-reveal>Hoe we werken</h2>
        <p className="display display-statement model-statement" data-reveal>
          Wij beginnen bij het vraagstuk, bouwen in weken wat daaruit volgt, en leveren iets op dat
          zonder ons blijft draaien.
        </p>
        <Cols items={cols} />
      </div>
    </section>
  )
}

function Studio() {
  const facts = [
    { k: "Basis", v: "Twente, NL" },
    { k: "Werkgebied", v: "Oost-Nederland en remote" },
    { k: "Achtergrond", v: "Vijftien jaar commerciële en technische rollen" },
    { k: "Netwerk", v: "Specialisten voor maatwerk, per opdracht samengesteld" },
    { k: "Entiteit", v: "Eenmanszaak · KVK 42061969" },
  ]
  return (
    <section id="studio" className="section studio">
      <div className="wrap">
        <h2 className="mono section-label" data-reveal>Over Axis</h2>
        <div className="studio-grid">
          <div>
            <p className="display display-statement studio-statement" data-reveal>
              Vijftien jaar in commerciële en technische rollen, van senior consultant tot directie.
              Een bedrijf doorgronden en er iets voor bouwen zijn voor mij nooit twee aparte vakken
              geweest.
            </p>
            <div className="studio-person" data-reveal>
              <p>Raoul Steenkamp</p>
              <a href="https://www.linkedin.com/in/raoulsteenkamp/" target="_blank" rel="noopener noreferrer" className="venture-link venture-link-stayd">
                LinkedIn <span aria-hidden="true">→</span>
              </a>
            </div>
            <p className="studio-network" data-reveal>
              Voor wat de studio zelf niet bouwt, staat een netwerk van specialisten klaar. Per
              opdracht samengesteld, niet vooraf vastgelegd.
            </p>
          </div>
          <dl className="studio-facts">
            {facts.map((f) => (
              <div key={f.k} className="studio-fact" data-reveal>
                <dt className="mono">{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section id="contact" className="section contact">
      <div className="wrap">
        <h2 className="mono section-label" data-reveal>Contact</h2>
        <h3 className="display display-statement" data-reveal>Begin met een werksessie</h3>
        <p className="contact-body" data-reveal>
          Niemand stuurt een mail waarin staat &lsquo;ik wil een platform&rsquo;. Daarom begint het met een
          dagdeel. We lopen door het bedrijf, ik stel de vervelende vragen, en aan het eind weet je wat er
          gebouwd moet worden, wat het ongeveer kost en of het die investering waard is. Geen
          verplichting daarna.
        </p>
        <a href="mailto:raoul@axisapp.nl" className="display display-hero contact-cta" data-reveal>
          <em>Iets bouwen? →</em>
        </a>
        <p className="mono contact-address" data-reveal>
          raoul@axisapp.nl
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-row">
        <span className="wm grad footer-wm">axis</span>
        <p className="mono">Axis App · KVK 42061969 · axisapp.nl</p>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />
      <main>
        <Hero />
        <Services />
        <Werk />
        <Model />
        <Studio />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
