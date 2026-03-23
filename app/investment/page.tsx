"use client";

import Link from "next/link";

export default function InvestmentPage() {
  return (
    <main className="site-shell">
      <header className="site-header">
        <div className="container header-inner">
          <Link href="/" className="brand-wrap" aria-label="Lexio Home">
            <div className="brand-symbol">L</div>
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

      <section className="hero" style={{ paddingBottom: "64px" }}>
        <div className="hero-bg" />
        <div className="container">
          <p className="eyebrow reveal reveal-1">
            INVESTMENT / PRICING / ENGAGEMENTS
          </p>

          <h1 className="hero-title reveal reveal-2">
            Structured for value, clarity, and long-term usefulness.
          </h1>

          <p className="hero-text reveal reveal-3">
            Lexio’s pricing is designed for small businesses and growing brands
            that want a stronger digital foundation without sacrificing quality.
            Each engagement is scoped with a focus on business value, not just
            deliverables.
          </p>

          <div className="hero-actions reveal reveal-4">
            <Link href="/contact" className="btn btn-primary">
              Request a Consultation
            </Link>
            <Link href="/services" className="btn btn-secondary">
              View Services
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="section-label">PRICING OVERVIEW</p>
          <h2 className="section-title">
            Four ways to work with Lexio.
          </h2>

          <div className="pricing-grid">
            <article className="pricing-card featured-card">
              <div className="pricing-tag">Starter</div>
              <h3>Starter Build</h3>
              <div className="pricing-price">$500</div>
              <p>
                For individual businesses that need a clean, professional
                storefront foundation.
              </p>
              <ul>
                <li>Small-scale Shopify build or redesign</li>
                <li>Essential setup</li>
                <li>Core page styling</li>
                <li>Mobile optimization</li>
                <li>Launch-ready structure</li>
              </ul>
            </article>

            <article className="pricing-card lift-card">
              <div className="pricing-tag">Growth</div>
              <h3>Growth Build</h3>
              <div className="pricing-price">From $1,200</div>
              <p>
                For businesses ready to improve presentation, conversion, and
                customer flow.
              </p>
              <ul>
                <li>Store structure refinement</li>
                <li>Product and collection improvement</li>
                <li>Conversion-focused updates</li>
                <li>Premium presentation upgrades</li>
                <li>Strategic UX adjustments</li>
              </ul>
            </article>

            <article className="pricing-card lift-card">
              <div className="pricing-tag">Systems</div>
              <h3>Custom Systems</h3>
              <div className="pricing-price">Custom Quote</div>
              <p>
                For API integrations, automation, or more complex multi-platform
                commerce work.
              </p>
              <ul>
                <li>API integrations</li>
                <li>Workflow improvements</li>
                <li>Shopify / Rakuten / Mercari coordination</li>
                <li>Operational system refinement</li>
                <li>Tailored implementation scope</li>
              </ul>
            </article>

            <article className="pricing-card support-card lift-card">
              <div className="pricing-tag">Support</div>
              <h3>Ongoing Support</h3>
              <div className="pricing-price">$100 / month</div>
              <p>
                Light monthly support for updates, maintenance, and small
                improvements.
              </p>
              <ul>
                <li>Minor content updates</li>
                <li>Product or banner changes</li>
                <li>Light design adjustments</li>
                <li>Basic maintenance support</li>
                <li>Small monthly refinements</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <p className="section-label">POSITIONING</p>
              <h2 className="section-title">
                Entry pricing, premium standards.
              </h2>
            </div>
            <div>
              <p className="section-text">
                Current pricing is intentionally structured to support smaller
                businesses and individual operators at an early stage, while
                still keeping the work focused, direct, and high-standard.
              </p>
              <p className="section-text">
                The goal is not to compete on being cheap. It is to provide
                clear, useful work that improves the business in a meaningful
                way.
              </p>
            </div>
          </div>

          <div className="cards three" style={{ marginTop: "36px" }}>
            <article className="card lift-card">
              <h3>Clarity first</h3>
              <p>
                Each engagement is scoped to avoid confusion, unnecessary
                deliverables, or vague expectations.
              </p>
            </article>

            <article className="card lift-card">
              <h3>Value over volume</h3>
              <p>
                The work is designed to create leverage through stronger
                structure, better presentation, and smoother business flow.
              </p>
            </article>

            <article className="card lift-card">
              <h3>Selective support</h3>
              <p>
                Lexio keeps scope controlled so every project receives careful
                attention and a clear standard of execution.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="section-label">ONGOING SUPPORT</p>
          <h2 className="section-title">
            Monthly support is designed to stay light and useful.
          </h2>

          <div className="two-col" style={{ marginTop: "28px" }}>
            <div className="pricing-card featured-card">
              <div className="pricing-tag">Monthly Support</div>
              <h3>What It Covers</h3>
              <ul>
                <li>Minor content edits</li>
                <li>Product updates</li>
                <li>Banner or visual changes</li>
                <li>Light design adjustments</li>
                <li>Small monthly refinements</li>
              </ul>
            </div>

            <div className="pricing-card lift-card">
              <div className="pricing-tag">Separate Scope</div>
              <h3>What Is Not Included</h3>
              <ul>
                <li>Full redesign work</li>
                <li>New page creation</li>
                <li>Heavy custom coding</li>
                <li>API development</li>
                <li>Large operational tasks</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">FAQ</p>
          <h2 className="section-title">Common pricing questions.</h2>

          <div className="faq-list">
            <article className="faq-item lift-card">
              <h3>Is the $500 plan enough for a full business site?</h3>
              <p>
                It is best suited for a smaller Shopify build, a clean entry
                setup, or a focused redesign. More complex needs are better
                suited to the Growth or Custom Systems scope.
              </p>
            </article>

            <article className="faq-item lift-card">
              <h3>How is custom pricing decided?</h3>
              <p>
                Custom work is priced based on complexity, system requirements,
                and the amount of strategic or technical work involved.
              </p>
            </article>

            <article className="faq-item lift-card">
              <h3>Can I start with a smaller scope and expand later?</h3>
              <p>
                Yes. That is often the best approach for smaller businesses that
                want to build a stronger foundation first and refine further
                over time.
              </p>
            </article>

            <article className="faq-item lift-card">
              <h3>Do you offer low-cost rush work?</h3>
              <p>
                Not usually. Lexio is designed around focused, higher-standard
                work rather than rushed volume-based delivery.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-box">
          <p className="section-label">NEXT STEP</p>
          <h2 className="section-title narrow">
            Choose the right level of support for where the business is now.
          </h2>
          <p className="section-text narrow">
            If the goal is stronger presentation, cleaner systems, and better
            commercial structure, the next step is a focused conversation.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Contact Lexio
          </Link>
        </div>
      </section>
    </main>
  );
}