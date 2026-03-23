"use client";

import Link from "next/link";

export default function HomePage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-wrap" aria-label="Lexio Home">
            <div className="brand-logo-frame">
              <img
                src="/lexio-logo.png"
                alt="Lexio logo"
                className="brand-logo-image"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div className="brand-logo-fallback">L</div>
            </div>
            <span className="brand-name">Lexio</span>
          </Link>

          <nav className="nav">
            <Link href="/">Home</Link>
            <Link href="/work">Work</Link>
            <Link href="/services">Services</Link>
            <Link href="/investment">Investment</Link>
            <Link href="/contact" className="nav-cta">
              Contact
            </Link>
          </nav>
        </div>
      </header>

      <section className="hero">
        <div className="hero-bg" />
        <div className="container">
          <div className="hero-brand reveal reveal-1">
            <div className="hero-logo-frame">
              <img
                src="/lexio-logo.png"
                alt="Lexio logo"
                className="hero-logo-image"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                  const fallback = e.currentTarget.nextElementSibling as HTMLElement | null;
                  if (fallback) fallback.style.display = "flex";
                }}
              />
              <div className="hero-logo-fallback">L</div>
            </div>

            <div className="hero-brand-copy">
              <div className="hero-wordmark">LEXIO</div>
              <p className="hero-brand-line">ESTD 2026</p>
            </div>
          </div>

          <p className="eyebrow reveal reveal-2">
            SHOPIFY / API / E-COMMERCE GROWTH SYSTEMS
          </p>

          <h1 className="hero-title reveal reveal-3">
            Premium storefronts and scalable systems for businesses ready to
            grow.
          </h1>

          <p className="hero-text reveal reveal-4">
            Lexio builds Shopify stores, custom integrations, and
            revenue-focused commerce systems for business owners who want more
            than a website. The goal is simple: stronger presentation, smoother
            operations, and measurable business growth.
          </p>

          <div className="hero-actions reveal reveal-5">
            <Link href="/contact" className="btn btn-primary">
              Book a Private Consultation
            </Link>
            <Link href="/work" className="btn btn-secondary">
              View Work
            </Link>
          </div>

          <div className="hero-note reveal reveal-5">
            Selective engagements for founders and small businesses that care
            about conversion, positioning, and long-term value.
          </div>
        </div>
      </section>

      <section className="section section-tight">
        <div className="container strip">
          <span>Shopify Development</span>
          <span>Custom API Integrations</span>
          <span>Rakuten / Mercari Optimization</span>
          <span>Conversion & Operational Improvement</span>
        </div>
      </section>

      <section className="section stats-section" id="results">
        <div className="container">
          <p className="section-label">SELECTED RESULTS</p>
          <h2 className="section-title narrow">
            Built with commercial outcomes in mind.
          </h2>

          <div className="stats-grid">
            <article className="stat-card lift-card">
              <div className="stat-number">50%</div>
              <h3>Sales Growth</h3>
              <p>
                Achieved through an e-commerce build designed to improve
                clarity, trust, and purchase flow.
              </p>
            </article>

            <article className="stat-card lift-card">
              <div className="stat-number">200%</div>
              <h3>Increase in Orders</h3>
              <p>
                Generated for a cleaning business after improving the site
                structure, offer presentation, and conversion path.
              </p>
            </article>

            <article className="stat-card lift-card">
              <div className="stat-number">ROI</div>
              <h3>Revenue-Focused Execution</h3>
              <p>
                Every build is approached as a commercial asset — not just a
                design project.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="about">
        <div className="container two-col">
          <div>
            <p className="section-label">ABOUT</p>
            <h2 className="section-title">
              Lexio is not a high-volume agency. It is a focused partner for
              business growth.
            </h2>
          </div>
          <div>
            <p className="section-text">
              Lexio works with small businesses and growing brands that need
              more than a visually attractive site. They need better structure,
              better systems, and a stronger foundation for revenue.
            </p>
            <p className="section-text">
              The work combines design, development, and commerce thinking —
              helping clients improve how their business looks, how it operates,
              and how it converts.
            </p>
            <p className="section-text muted">
              Independent by structure. Strategic by standard.
            </p>
          </div>
        </div>
      </section>

      <section className="section cta-section" id="contact">
        <div className="container cta-box">
          <p className="section-label">CONTACT</p>
          <h2 className="section-title narrow">
            If your business needs a stronger digital foundation, let’s talk.
          </h2>
          <p className="section-text narrow">
            Share a brief overview of your business, what you sell, and what you
            want to improve.
          </p>
          <a href="mailto:lexio7jlpt@gmail.com" className="btn btn-primary">
            Request a Consultation
          </a>
        </div>
      </section>
    </main>
  );
}