import { useState, useEffect } from "react"
import "./App.css"
import {
  HERO,
  SECTIONS,
  INTERESTS,
  PROJECTS,
  CURRENTLY,
  CONTACT,
  FOOTER,
} from "./data/content"

// Sections without content are hidden, along with their nav links.
const VISIBLE = {
  interests: INTERESTS.length > 0,
  projects: PROJECTS.length > 0,
  currently: CURRENTLY.items.length > 0,
  contact: true,
}

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener("scroll", onScroll)
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  const links = Object.entries(SECTIONS).filter(([key]) => VISIBLE[key])

  return (
    <nav className={`navbar ${scrolled ? "navbar--scrolled" : ""}`}>
      <a href="#top" className="navbar__logo">
        LM<span className="navbar__dot">.</span>
      </a>
      <ul className="navbar__links">
        {links.map(([key, s]) => (
          <li key={key}>
            <a href={`#${s.id}`} className="navbar__link">{s.nav}</a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__bg-blob blob1" />
      <div className="hero__bg-blob blob2" />
      <div className="hero__bg-blob blob3" />

      <div className="hero__content">
        <h1 className="hero__name">{HERO.name}</h1>
        <div className="hero__tags">
          {HERO.tags.map((t) => (
            <span key={t} className="tag tag--pink">{t}</span>
          ))}
        </div>
        <p className="hero__bio">{HERO.bio}</p>
        <div className="hero__ctas">
          {HERO.ctas.map((c) => (
            <a key={c.href} href={c.href} className="hero__cta">{c.label}</a>
          ))}
        </div>
      </div>
      <div className="hero__deco">
        <div className="deco-ring" />
        <div className="deco-dot-grid" />
      </div>
    </section>
  )
}

function SectionTitle({ children, dot = "." }) {
  return (
    <h2 className="section-title">
      {children} <span className="section-title__dot">{dot}</span>
    </h2>
  )
}

// Shared by Projects and Latest Commits
function Card({ item }) {
  const meta = [item.date, ...(item.tags ?? [])].filter(Boolean)
  return (
    <article className="card" style={{ "--accent": item.color }}>
      {meta.length > 0 && <span className="card__tag">{meta.join(" · ")}</span>}
      <h3 className="card__name">{item.name}</h3>
      <p className="card__desc">{item.description}</p>
      {item.links?.length > 0 && (
        <div className="card__links">
          {item.links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="card__link"
              target="_blank"
              rel="noopener noreferrer"
            >
              {l.label} ↗
            </a>
          ))}
        </div>
      )}
    </article>
  )
}

function Interests() {
  return (
    <section id={SECTIONS.interests.id} className="section">
      <SectionTitle>{SECTIONS.interests.title}</SectionTitle>
      {INTERESTS.map((p, i) => (
        <p key={i} className="interests__bio">{p}</p>
      ))}
    </section>
  )
}

function Projects() {
  return (
    <section id={SECTIONS.projects.id} className="section">
      <SectionTitle>{SECTIONS.projects.title}</SectionTitle>
      <div className="card-grid">
        {PROJECTS.map((p) => <Card key={p.name} item={p} />)}
      </div>
    </section>
  )
}

function Currently() {
  return (
    <section id={SECTIONS.currently.id} className="section">
      <SectionTitle>{SECTIONS.currently.title}</SectionTitle>
      <p className="section__sub">
        {CURRENTLY.intro} (last updated {CURRENTLY.lastUpdated})
      </p>
      <div className="card-grid">
        {CURRENTLY.items.map((c) => <Card key={c.name} item={c} />)}
      </div>
    </section>
  )
}

function ContactForm() {
  const [status, setStatus] = useState("idle") // idle | sending | sent | error
  const enabled = Boolean(CONTACT.formspreeId)

  async function handleSubmit(e) {
    e.preventDefault()
    const form = e.currentTarget
    setStatus("sending")
    try {
      const res = await fetch(`https://formspree.io/f/${CONTACT.formspreeId}`, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      form.reset()
      setStatus("sent")
    } catch {
      setStatus("error")
    }
  }

  if (status === "sent") {
    return <p className="contact__status contact__status--ok">Thanks! Your message was sent. ✨</p>
  }

  return (
    <form className="contact__form" onSubmit={handleSubmit}>
      <fieldset disabled={!enabled || status === "sending"}>
        <label className="contact__field">
          Name
          <input name="name" type="text" autoComplete="name" required maxLength={100} />
        </label>
        <label className="contact__field">
          Email
          <input name="email" type="email" autoComplete="email" required maxLength={200} />
        </label>
        <label className="contact__field contact__field--full">
          Message
          <textarea name="message" rows={5} required maxLength={5000} />
        </label>
        {/* Honeypot: hidden from people, bots fill it and Formspree drops the submission */}
        <input type="text" name="_gotcha" className="contact__honeypot" tabIndex={-1} autoComplete="off" aria-hidden="true" />
        <button type="submit" className="contact__btn contact__btn--send">
          {!enabled ? "Contact form coming soon" : status === "sending" ? "Sending…" : "Send message ✉"}
        </button>
      </fieldset>
      {status === "error" && (
        <p className="contact__status contact__status--err">
          Something went wrong. Please try again, or reach me on LinkedIn.
        </p>
      )}
    </form>
  )
}

function Contact() {
  return (
    <section id={SECTIONS.contact.id} className="section contact">
      <SectionTitle dot="!">{SECTIONS.contact.title}</SectionTitle>
      <p className="section__sub">{CONTACT.subtitle}</p>
      <ContactForm />
      <div className="contact__links">
        <a
          href={CONTACT.linkedin}
          className="contact__btn contact__btn--linkedin"
          target="_blank"
          rel="noopener noreferrer"
        >
          My LinkedIn ↗
        </a>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer className="footer">
      <span>{FOOTER} © {new Date().getFullYear()}</span>
    </footer>
  )
}

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        {VISIBLE.interests && <Interests />}
        {VISIBLE.projects && <Projects />}
        {VISIBLE.currently && <Currently />}
        <Contact />
      </main>
      <Footer />
    </>
  )
}

export default App
