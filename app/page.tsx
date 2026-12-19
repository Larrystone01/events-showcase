"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  Instagram,
  Mail,
  MapPin,
  Menu,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

const services = [
  {
    number: "01",
    title: "Wedding Planning",
    description:
      "From the first conversation to the final dance, we bring every detail together for a celebration that feels unmistakably yours.",
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85",
  },
  {
    number: "02",
    title: "Corporate Events",
    description:
      "Thoughtful experiences for teams, clients and partners—planned with purpose, precision and a clear point of view.",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1100&q=85",
  },
  {
    number: "03",
    title: "Social Celebrations",
    description:
      "Birthdays, anniversaries and milestone moments designed to bring people together and give them something to remember.",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1100&q=85",
  },
];

const gallery = [
  {
    category: "Weddings",
    title: "An intimate garden celebration",
    image:
      "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Corporate",
    title: "A night to connect",
    image:
      "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Weddings",
    title: "The art of a beautiful table",
    image:
      "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Celebrations",
    title: "A reason to gather",
    image:
      "https://images.unsplash.com/photo-1530103862676-de8c9de006a5?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Weddings",
    title: "A timeless setting",
    image:
      "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  },
  {
    category: "Corporate",
    title: "Designed for a moment",
    image:
      "https://images.unsplash.com/photo-1507504031003-b417219a0?auto=format&fit=crop&w=1000&q=85",
  },
];

const filters = ["All", "Weddings", "Corporate", "Celebrations"];

export default function HomePage() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeFilter, setActiveFilter] = useState("All");
  const [formSent, setFormSent] = useState(false);

  const visibleGallery =
    activeFilter === "All"
      ? gallery
      : gallery.filter((item) => item.category === activeFilter);

  const closeMenu = () => setMenuOpen(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get("name") || "");
    const email = String(formData.get("email") || "");
    const eventType = String(formData.get("eventType") || "");
    const date = String(formData.get("date") || "");
    const details = String(formData.get("details") || "");
    const message = `Hello PRO 360 Events,%0A%0AMy name is ${encodeURIComponent(name)}.%0AEmail: ${encodeURIComponent(email)}%0AEvent type: ${encodeURIComponent(eventType)}%0APreferred date: ${encodeURIComponent(date)}%0ADetails: ${encodeURIComponent(details)}%0A%0AI'd like to discuss my event.`;
    window.open(`https://wa.me/2348034592741?text=${message}`, "_blank");
    setFormSent(true);
    event.currentTarget.reset();
  }

  return (
    <main>
      <div className="announcement">
        <span>Independent website concept</span>
        <span className="announcement-dot" />
        <span>Created to explore a refreshed digital experience for PRO 360 Events</span>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="PRO 360 Events home">
          <span className="brand-mark">P<span>360</span></span>
          <span className="brand-name">PRO 360 <small>EVENTS</small></span>
        </a>

        <button
          className="mobile-menu-button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        <nav className={menuOpen ? "nav nav-open" : "nav"}>
          <a href="#about" onClick={closeMenu}>Our approach</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#portfolio" onClick={closeMenu}>Portfolio</a>
          <a href="#contact" onClick={closeMenu}>Contact</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Plan your event <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-image" />
        <div className="hero-shade" />
        <div className="hero-content">
          <motion.p
            className="eyebrow light"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            THE ART OF BRINGING PEOPLE TOGETHER
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.1 }}
          >
            Moments made<br />
            <em>meaningful.</em>
          </motion.h1>
          <motion.p
            className="hero-description"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            Considered planning. Beautiful details. Experiences that stay with you long after the day is done.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
          >
            <a className="button button-light" href="#contact">
              Start a conversation <ArrowUpRight size={16} />
            </a>
            <a className="text-link light-link" href="#portfolio">
              Explore our work <ArrowDown size={15} />
            </a>
          </motion.div>
        </div>
        <div className="hero-side-note">AKURE · NIGERIA</div>
        <div className="hero-bottom">
          <span>PLANNED WITH PURPOSE</span>
          <span>01 / 04</span>
        </div>
      </section>

      <section className="intro section-pad" id="about">
        <div className="intro-label">
          <span className="eyebrow">A MORE THOUGHTFUL APPROACH</span>
          <span className="section-index">01 — WHO WE ARE</span>
        </div>
        <div className="intro-copy">
          <h2>Every gathering has a story. <em>Let's make yours unforgettable.</em></h2>
          <div className="intro-bottom">
            <p>
              The best events don't happen by chance. They come together through
              clear thinking, careful coordination and an understanding of what
              matters most to the people in the room.
            </p>
            <a className="round-link" href="#services" aria-label="Explore our services">
              <ArrowDown size={19} />
            </a>
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-heading">
          <div>
            <span className="eyebrow">WHAT WE DO</span>
            <h2>Good plans. <em>Great moments.</em></h2>
          </div>
          <p>From intimate gatherings to large-scale occasions, every detail has a place.</p>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <motion.article
              className="service-card"
              key={service.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <div className="service-image-wrap">
                <img src={service.image} alt="" className="service-image" />
                <span className="service-number">{service.number}</span>
              </div>
              <div className="service-card-copy">
                <h3>{service.title}</h3>
                <p>{service.description}</p>
                <a href="#contact" className="arrow-link">Discuss your event <ArrowUpRight size={15} /></a>
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="statement">
        <div className="statement-image" />
        <div className="statement-content">
          <Sparkles size={20} strokeWidth={1.2} />
          <span className="eyebrow light">THE PRO 360 DIFFERENCE</span>
          <h2>It's not just an event.<br /><em>It's how it makes<br />people feel.</em></h2>
          <p>
            A calm, considered process makes room for the moments that matter.
            We bring the moving parts together so you can be fully present.
          </p>
          <a className="text-link light-link" href="#contact">Let's create something <ArrowUpRight size={16} /></a>
        </div>
      </section>

      <section className="portfolio section-pad" id="portfolio">
        <div className="section-heading portfolio-heading">
          <div>
            <span className="eyebrow">A FEEL FOR THE POSSIBILITIES</span>
            <h2>Gathered with <em>intention.</em></h2>
          </div>
          <p>A visual direction for the celebrations, connections and details we love bringing to life.</p>
        </div>
        <div className="filter-row" aria-label="Filter portfolio">
          {filters.map((filter) => (
            <button
              key={filter}
              className={activeFilter === filter ? "filter-button active" : "filter-button"}
              onClick={() => setActiveFilter(filter)}
            >
              {filter}
            </button>
          ))}
        </div>
        <div className="gallery-grid">
          {visibleGallery.map((item, index) => (
            <motion.article
              layout
              key={item.title}
              className={`gallery-item gallery-item-${index % 3}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <img src={item.image} alt={item.title} />
              <div className="gallery-overlay">
                <span>{item.category}</span>
                <h3>{item.title}</h3>
                <ArrowUpRight size={20} />
              </div>
            </motion.article>
          ))}
        </div>
        <p className="image-disclaimer">
          Illustrative imagery for this independent concept. Replace with PRO 360 Events' approved event photographs before launch.
        </p>
      </section>

      <section className="process section-pad">
        <div className="section-heading">
          <div>
            <span className="eyebrow">HOW WE WORK</span>
            <h2>Clear from the <em>beginning.</em></h2>
          </div>
          <p>A simple, collaborative process keeps every decision moving in the right direction.</p>
        </div>
        <div className="process-grid">
          {[
            ["01", "We listen", "We start with your vision, priorities and the feeling you want your guests to leave with."],
            ["02", "We shape the plan", "We bring the details, people and practical decisions into one considered plan."],
            ["03", "We bring it to life", "We coordinate the moving parts so you can enjoy the experience as it unfolds."],
          ].map(([number, title, description]) => (
            <div className="process-item" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-copy">
          <span className="eyebrow">LET'S START SOMETHING</span>
          <h2>Tell us what<br /><em>you're imagining.</em></h2>
          <p>Share a few details and let's start shaping an experience that feels right for you.</p>
          <div className="contact-details">
            <a href="tel:+2348034592741"><Phone size={16} /> +234 803 459 2741</a>
            <span><MapPin size={16} /> Akure, Ondo State, Nigeria</span>
            <a href="mailto:admin@eventsbypro360.com"><Mail size={16} /> admin@eventsbypro360.com</a>
          </div>
        </div>
        <form className="enquiry-form" onSubmit={handleSubmit}>
          <div className="form-heading">
            <span>EVENT ENQUIRY</span>
            <span>01 / 01</span>
          </div>
          <label>
            Your name
            <input name="name" placeholder="e.g. Tolu Adeyemi" required />
          </label>
          <label>
            Email address
            <input name="email" type="email" placeholder="you@example.com" required />
          </label>
          <div className="form-row">
            <label>
              Event type
              <span className="select-wrap">
                <select name="eventType" defaultValue="" required>
                  <option value="" disabled>Select event</option>
                  <option>Wedding</option>
                  <option>Corporate event</option>
                  <option>Birthday / celebration</option>
                  <option>Other</option>
                </select>
                <ChevronDown size={15} />
              </span>
            </label>
            <label>
              Preferred date
              <input name="date" type="date" />
            </label>
          </div>
          <label>
            Tell us a little about it
            <textarea name="details" rows={3} placeholder="Venue, guest count, ideas or anything you'd like us to know..." />
          </label>
          <button className="button button-dark submit-button" type="submit">
            Send an enquiry <ArrowUpRight size={16} />
          </button>
          {formSent && (
            <p className="success-message"><CheckCircle2 size={16} /> Your WhatsApp enquiry has been opened. Please send it to complete your enquiry.</p>
          )}
          <p className="form-note">This concept form opens WhatsApp with your enquiry details. No information is stored on this demo website.</p>
        </form>
      </section>

      <footer className="footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">P<span>360</span></span>
          <span className="brand-name">PRO 360 <small>EVENTS</small></span>
        </a>
        <p>Thoughtfully planned. Beautifully experienced.</p>
        <div className="footer-bottom">
          <span>© 2026 PRO 360 Events — Independent concept design</span>
          <a href="#home">Back to top ↑</a>
        </div>
      </footer>
    </main>
  );
}
