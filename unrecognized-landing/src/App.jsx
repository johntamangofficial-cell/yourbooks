import { useEffect, useRef, useState } from 'react'
import './App.css'

const CHECKOUT = 'https://whop.com/checkout/plan_WM9DeIpiSbeTy'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setVisible(true); obs.disconnect() } },
      { threshold }
    )
    if (ref.current) obs.observe(ref.current)
    return () => obs.disconnect()
  }, [threshold])
  return [ref, visible]
}

// ─── Sticky CTA Bar ────────────────────────────────────────────────────────────
function StickyBar() {
  const [show, setShow] = useState(false)
  useEffect(() => {
    const h = () => setShow(window.scrollY > 600)
    window.addEventListener('scroll', h)
    return () => window.removeEventListener('scroll', h)
  }, [])
  return (
    <div className={`sticky-bar ${show ? 'sticky-bar--visible' : ''}`}>
      <span className="sticky-bar__title">Disappear &amp; Comeback Unrecognized</span>
      <a href={CHECKOUT} className="btn btn--small">Buy Now — $19 →</a>
    </div>
  )
}

// ─── Hero ───────────────────────────────────────────────────────────────────
function Hero() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => { setTimeout(() => setLoaded(true), 100) }, [])
  return (
    <section className="hero">
      <div className="hero__noise" />
      <div className={`hero__content ${loaded ? 'hero__content--in' : ''}`}>
        <div className="hero__badge">● EBOOK · 2025 EDITION</div>
        <p className="hero__eyebrow">DISAPPEAR &amp; COMEBACK</p>
        <h1 className="hero__title">UNRECOGNIZED</h1>
        <p className="hero__quote"><span className="quote-dash">—</span> "The silent transformation no one saw coming" <span className="quote-dash">—</span></p>
        <p className="hero__tags">DISCIPLINE · FOCUS · TRANSFORMATION</p>

        <div className="hero__mockups">
          <div className="mockup mockup--left float-slow">
            <div className="mockup__inner mockup__inner--page">
              <div className="mock-page">
                <div className="mock-page__num">01</div>
                <div className="mock-page__lines">
                  {[...Array(8)].map((_,i)=><div key={i} className="mock-line" style={{width:`${60+Math.random()*35}%`}}/>)}
                </div>
              </div>
            </div>
          </div>

          <div className="mockup mockup--center float-mid">
            <div className="mockup__inner mockup__inner--cover">
              <div className="cover-book">
                <div className="cover-book__img-wrap">
                  <div className="cover-book__overlay" />
                  <div className="cover-book__text">
                    <p className="cb-sub">Disappear and comeback</p>
                    <p className="cb-title">UNRECOGNIZED</p>
                    <p className="cb-tagline">"THE SILENT TRANSFORMATION NO ONE SAW COMING"</p>
                    <p className="cb-tags">DISCIPLINE · FOCUS · TRANSFORMATION</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mockup mockup--right float-fast">
            <div className="mockup__inner mockup__inner--page2">
              <div className="mock-page dark">
                <p className="action-label">TAKE<br /><span>ACTION</span></p>
                <div className="mock-page__lines mt-8">
                  {[...Array(6)].map((_,i)=><div key={i} className="mock-line light" style={{width:`${55+Math.random()*40}%`}}/>)}
                </div>
              </div>
            </div>
          </div>

          <div className="mockup__badge mockup__badge--chapters">6 CHAPTERS</div>
          <div className="mockup__badge mockup__badge--pdf">DIGITAL PDF</div>
        </div>

        <div className="hero__tags hero__tags--bottom">DISCIPLINE · FOCUS · TRANSFORMATION</div>

        <a href={CHECKOUT} className="btn btn--hero pulse">Buy the Ebook — $19 →</a>
        <p className="hero__subtext">Instant PDF · 30-Day Guarantee · One-time payment</p>
      </div>
    </section>
  )
}

// ─── Social Proof Bar ─────────────────────────────────────────────────────────
function ProofBar() {
  const [ref, visible] = useInView()
  return (
    <div ref={ref} className={`proof-bar ${visible ? 'fade-in' : ''}`}>
      <div className="proof-bar__inner">
        <div className="proof-item"><span className="proof-icon">★</span> 4.9 / 5 Rating</div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">↓</span> 8,200+ Downloads</div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">◎</span> Discipline · Focus · Transformation</div>
        <div className="proof-divider" />
        <div className="proof-item"><span className="proof-icon">✓</span> 30-Day Refund</div>
      </div>
    </div>
  )
}

// ─── About Section ────────────────────────────────────────────────────────────
function About() {
  const [ref, visible] = useInView()
  return (
    <section ref={ref} className={`about ${visible ? 'fade-in' : ''}`}>
      <div className="about__inner">
        <div className="about__left">
          <div className="book-card float-slow">
            <div className="book-card__inner">
              <div className="book-card__cover">
                <div className="book-card__cover-text">
                  <p className="bct-sub">Disappear &amp; Comeback</p>
                  <p className="bct-title">UNRECOGNIZED</p>
                  <p className="bct-tag">"THE SILENT TRANSFORMATION NO ONE SAW COMING"</p>
                </div>
                <div className="book-card__man-silhouette" />
              </div>
              <div className="book-card__footer">
                <span>Disappear &amp; Comeback<br/><small>Unrecognized — The Full Blueprint</small></span>
                <span className="book-card__year">2025</span>
              </div>
            </div>
          </div>
        </div>
        <div className="about__right">
          <p className="about__label">ABOUT THE BOOK</p>
          <h2 className="about__headline">Silence Today.<br/><em>Dominate Tomorrow.</em></h2>
          <p className="about__body">Most people announce their moves before they make them. They post the goal, celebrate the start, and wonder why nothing changes.</p>
          <p className="about__body">This book is for the rare few willing to disappear — to evolve in private and return as someone no one recognizes.</p>
          <div className="about__pills">
            <span className="pill">● MOVE IN SILENCE</span>
            <span className="pill">● FOCUS DEEPLY</span>
            <span className="pill">● RETURN UNSTOPPABLE</span>
          </div>
          <a href={CHECKOUT} className="btn btn--dark">Own the Blueprint — $19 →</a>
          <p className="about__subtext">Instant access · No subscription</p>
        </div>
      </div>
    </section>
  )
}

// ─── Chapters (Raw Real No Filler) ───────────────────────────────────────────
function Chapters() {
  const [ref, visible] = useInView()
  const chapters = [
    { num: '01', title: 'Kill The Weak Version of Yourself', tags: 'DOPAMINE · DISCIPLINE' },
    { num: '02', title: 'The Code of Silence', tags: 'MINDSET · FOCUS' },
    { num: '03', title: 'Fix Your Body, Fix Your Life', tags: 'HEALTH · ENERGY' },
    { num: '04', title: 'Detach from Approval', tags: 'IDENTITY · PURPOSE' },
    { num: '05', title: 'The Comeback Blueprint', tags: 'EXECUTION · RETURN' },
    { num: '+', title: '30-Day Disappear Protocol', tags: 'BONUS', bonus: true },
  ]
  return (
    <section ref={ref} className={`chapters ${visible ? 'fade-in' : ''}`}>
      <div className="chapters__noise" />
      <div className="chapters__inner">
        <p className="section-label white-label">INSIDE THE BOOK</p>
        <h2 className="chapters__headline">RAW. REAL.<br />NO FILLER.</h2>
        <p className="chapters__sub">Every chapter is a direct blueprint — written to rewire how you think, move, and operate.</p>

        <div className="chapters__mockup-row">
          <div className="book-spread float-slow">
            <div className="book-spread__page left-page">
              <div className="bp-num">01</div>
              <div className="bp-title">Kill The<br />Weak<br />Version</div>
              <div className="bp-lines">{[...Array(5)].map((_,i)=><div key={i} className="bp-line"/>)}</div>
            </div>
            <div className="book-spread__page center-page featured">
              <p className="featured-sub">DISAPPEAR AND COMEBACK</p>
              <p className="featured-title">UNRECOGNIZED</p>
              <p className="featured-tagline">THE SILENT TRANSFORMATION NO ONE SAW COMING</p>
              <div className="featured-pills">
                <span>● MOVE IN SILENCE</span>
                <span>● FOCUS DEEPLY</span>
                <span>● TRANSFORM PRIVATELY</span>
              </div>
              <div className="featured-footer">FULL OVERVIEW<br/><strong>Discipline · Focus ·<br/>Transformation</strong></div>
            </div>
            <div className="book-spread__page right-page">
              <div className="rp-tag">Your Life</div>
              <div className="bp-lines">{[...Array(7)].map((_,i)=><div key={i} className="bp-line light"/>)}</div>
            </div>
          </div>
        </div>

        <div className="chapters__list">
          {chapters.map((ch, i) => (
            <div key={i} className={`chapter-row ${ch.bonus ? 'chapter-row--bonus' : ''}`} style={{animationDelay: `${i * 0.08}s`}}>
              <span className="chapter-row__num">{ch.num}</span>
              <span className="chapter-row__title">{ch.title}</span>
              <span className={`chapter-row__tag ${ch.bonus ? 'bonus-tag' : ''}`}>{ch.tags}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── What's Inside ────────────────────────────────────────────────────────────
function WhatsInside() {
  const [ref, visible] = useInView()
  const items = [
    { ch: 'CH. 1', title: 'Cut dopamine addiction — reclaim deep focus', desc: 'How overstimulation quietly destroys your capacity to build anything meaningful.' },
    { ch: 'CH. 2', title: 'The silent discipline framework', desc: 'Build habits so deep, no one notices them forming until the results are undeniable.' },
    { ch: 'CH. 3', title: 'Physical transformation as mental fuel', desc: 'Your energy, sleep, and body affect every other area of your life — more than you think.' },
    { ch: 'CH. 4', title: 'Mental rewiring — detach from approval', desc: 'Move with purpose, not performance. Build for yourself, not the audience.' },
    { ch: 'CH. 5', title: 'The comeback blueprint — let results speak', desc: 'When to resurface, how to carry yourself, and why silence is your biggest asset.' },
    { ch: 'BONUS', title: 'Bonus: 30-Day Disappear Protocol', desc: 'A daily action plan to begin your transformation the moment you finish reading.', bonus: true },
  ]
  return (
    <section ref={ref} className={`whats-inside ${visible ? 'fade-in' : ''}`}>
      <div className="whats-inside__inner">
        <p className="section-label">WHAT'S INSIDE</p>
        <h2 className="whats-inside__headline">EVERYTHING TO<br />REBUILD YOURSELF</h2>
        <p className="whats-inside__sub">No theory. Just the exact shifts that separate men who talk about change from men who become it.</p>
        <div className="inside-list">
          {items.map((item, i) => (
            <div key={i} className="inside-item" style={{animationDelay: `${i * 0.1}s`}}>
              <div className="inside-item__check">✓</div>
              <div className="inside-item__body">
                <p className="inside-item__title">{item.title}</p>
                <p className="inside-item__desc">{item.desc}</p>
              </div>
              <span className={`inside-item__ch ${item.bonus ? 'bonus-ch' : ''}`}>{item.ch}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── Why This Works ──────────────────────────────────────────────────────────
function WhyItWorks() {
  const [ref, visible] = useInView()
  return (
    <section ref={ref} className={`why-works ${visible ? 'fade-in' : ''}`}>
      <div className="why-works__inner">
        <div className="why-works__left">
          <div className="why-stack">
            <div className="why-card why-card--back float-slow">
              <div className="why-card__cover">
                <p className="wcc-sub">Disappear and comeback</p>
                <p className="wcc-title">UNRECOGNIZED</p>
                <p className="wcc-tagline">"THE SILENT TRANSFORMATION NO ONE SAW COMING"</p>
                <p className="wcc-tags">DISCIPLINE · FOCUS · TRANSFORMATION</p>
              </div>
            </div>
            <div className="why-card why-card--front float-mid">
              <div className="why-card__cover why-card__cover--blue">
                <p className="wcc-sub">Disappear and comeback</p>
                <p className="wcc-title blue-title">UNRECOGNIZED</p>
                <div className="wcc-features">
                  <div className="wcc-feat">● MOVE IN SILENCE</div>
                  <div className="wcc-feat">● FOCUS DEEPLY</div>
                  <div className="wcc-feat">● TRANSFORM PRIVATELY</div>
                  <div className="wcc-feat">● UNRECOGNIZED</div>
                </div>
                <p className="wcc-bottom-quote">"SILENCE TODAY.<br/>DOMINATE TOMORROW."</p>
              </div>
            </div>
          </div>
          <div className="why-thumb float-fast">
            <div className="why-thumb__inner">
              <p className="wt-sub">Disappear and comeback</p>
              <p className="wt-title">UNRECOGNIZED</p>
            </div>
          </div>
          <div className="why-readers-badge">
            <span className="why-readers-num">8.2k+</span>
            <span className="why-readers-label">READERS</span>
          </div>
        </div>
        <div className="why-works__right">
          <p className="section-label">WHY THIS WORKS</p>
          <h2 className="why-works__headline">Not a motivational book. A blueprint.</h2>
          <p className="why-works__body">Most books tell you to wake up at 5am and visualize success. This one tells you the truth about why you're stuck — and exactly what to do about it.</p>
          <blockquote className="why-quote">
            <p>"They didn't see the work. They'll feel the result."</p>
            <footer>— Readers, consistently</footer>
          </blockquote>
          <div className="why-pills">
            <span className="why-pill">★ 4.9 RATING</span>
            <span className="why-pill">● PDF INSTANT</span>
            <span className="why-pill">● $19 ONCE</span>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── Final CTA ────────────────────────────────────────────────────────────────
function FinalCTA() {
  const [ref, visible] = useInView()
  return (
    <section ref={ref} className={`final-cta ${visible ? 'fade-in' : ''}`}>
      <div className="final-cta__noise" />
      <div className="final-cta__inner">
        <div className="final-book float-slow">
          <div className="final-book__mockup">
            <div className="fb-features">
              <p className="fb-brand">UNRECOGNIZED</p>
              <p className="fb-tagline">THE SILENT TRANSFORMATION NO ONE SAW COMING</p>
              <div className="fb-list">
                <div className="fb-item"><span className="fb-icon">◈</span> <div><strong>MOVE IN SILENCE</strong><p>Not every move needs an audience.</p></div></div>
                <div className="fb-item"><span className="fb-icon">◈</span> <div><strong>FOCUS DEEPLY</strong><p>Distraction is intentional. Purpose isn't.</p></div></div>
                <div className="fb-item"><span className="fb-icon">◈</span> <div><strong>TRANSFORM PRIVATELY</strong><p>Silence builds. Temporary Purpose isn't.</p></div></div>
                <div className="fb-item"><span className="fb-icon">◈</span> <div><strong>UNRECOGNIZED</strong><p>Change deeply. They won't believe it's you.</p></div></div>
              </div>
              <p className="fb-bottom">"SILENCE TODAY.<br/><strong>DOMINATE TOMORROW."</strong></p>
            </div>
            <div className="fb-quote-badge">
              <p>"They didn't see the work. They'll feel the result."</p>
              <div className="fb-stars">★★★★★</div>
            </div>
          </div>
          <div className="final-book__badge">INSTANT PDF DOWNLOAD</div>
        </div>

        <p className="final-cta__eyebrow">READY TO DISAPPEAR?</p>
        <h2 className="final-cta__headline">ONE BOOK.<br />ONE SHIFT.</h2>
        <p className="final-cta__tagline">The silent transformation no one saw coming.</p>

        <div className="final-price">
          <span className="price-dollar">$</span>
          <span className="price-num">19</span>
          <span className="price-old">$49</span>
        </div>
        <p className="final-price-label">LAUNCH PRICE · LIMITED TIME</p>

        <a href={CHECKOUT} className="btn btn--final pulse">Get Instant Access — $19 →</a>

        <div className="final-guarantees">
          <span>🔒 Secure Checkout</span>
          <span>📄 Instant PDF</span>
          <span>↩ 30-Day Refund</span>
        </div>
      </div>
      <footer className="footer">
        <p>© 2025 Unrecognized. All rights reserved.</p>
      </footer>
    </section>
  )
}

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <>
      <StickyBar />
      <Hero />
      <ProofBar />
      <About />
      <Chapters />
      <WhatsInside />
      <WhyItWorks />
      <FinalCTA />
    </>
  )
}
