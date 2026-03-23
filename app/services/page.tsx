"use client";

import Link from "next/link";

export default function ServicesPage() {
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
            SERVICES / SHOPIFY / SYSTEMS
          </p>

          <h1 className="hero-title reveal reveal-2">
            High-value execution for modern commerce businesses.
          </h1>

          <p className="hero-text reveal reveal-3">
            Lexio helps individual businesses and growing brands build better
            storefronts, cleaner systems, and stronger digital foundations for
            revenue.
          </p>

          <div className="hero-actions reveal reveal-4">
            <Link href="/contact" className="btn btn-primary">
              Start a Project
            </Link>
            <Link href="/investment" className="btn btn-secondary">
              View Investment
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">CORE SERVICES</p>
          <h2 className="section-title">
            Structured around clarity, conversion, and scale.
          </h2>

          <div className="cards services-grid">
            <article className="card service-card lift-card">
              <h3>Shopify Store Development</h3>
              <p>
                Clean, modern Shopify storefronts built to improve trust,
                presentation, and purchasing flow.
              </p>
              <ul>
                <li>New Shopify store setup</li>
                <li>Store redesign or refinement</li>
                <li>Core page styling</li>
                <li>Collection and product structure</li>
                <li>Mobile optimization</li>
                <li>Launch-ready build support</li>
              </ul>
            </article>

            <article className="card service-card lift-card">
              <h3>Custom API Integrations</h3>
              <p>
                Tailored integrations and workflow support for businesses that
                want more efficient operations behind the storefront.
              </p>
              <ul>
                <li>Shopify API integrations</li>
                <li>Workflow automation support</li>
                <li>Inventory and order sync</li>
                <li>Third-party tool connections</li>
                <li>Custom system logic planning</li>
                <li>Operational streamlining</li>
              </ul>
            </article>

            <article className="card service-card lift-card">
              <h3>E-commerce Optimization</h3>
              <p>
                Practical improvements across Shopify, Rakuten, and Mercari to
                strengthen both conversion and day-to-day efficiency.
              </p>
              <ul>
                <li>Store structure refinement</li>
                <li>Marketplace listing optimization</li>
                <li>Purchase flow improvements</li>
                <li>Conversion-focused updates</li>
                <li>Visual trust improvements</li>
                <li>Multi-platform cleanup</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="section-label">WHAT THIS LOOKS LIKE</p>
          <h2 className="section-title">
            The work is not just aesthetic. It is commercial.
          </h2>

          <div className="cards three">
            <article className="card lift-card">
              <h3>Stronger presentation</h3>
              <p>
                A better storefront changes how a business is perceived. Cleaner
                structure and premium presentation increase trust and help
                higher-value products feel worth buying.
              </p>
            </article>

            <article className="card lift-card">
              <h3>Smoother operations</h3>
              <p>
                Better systems reduce repetitive work, simplify updates, and
                make it easier to manage growth across platforms.
              </p>
            </article>

            <article className="card lift-card">
              <h3>More useful growth foundation</h3>
              <p>
                The goal is to create an asset that supports revenue — not just
                a website that looks polished on launch day.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="two-col">
            <div>
              <p className="section-label">BEST FIT</p>
              <h2 className="section-title">
                Lexio works best with businesses that are already in motion.
              </h2>
            </div>
            <div>
              <p className="section-text">
                The best fit is usually a founder, individual operator, or
                growing commerce brand that wants to improve how the business
                looks, converts, and runs.
              </p>
              <p className="section-text">
                This is especially useful for businesses that have already
                started selling and need a cleaner, stronger setup for the next
                stage.
              </p>
            </div>
          </div>

          <div className="pricing-grid" style={{ marginTop: "36px" }}>
            <article className="pricing-card featured-card">
              <div className="pricing-tag">Good Fit</div>
              <h3>Ideal Clients</h3>
              <ul>
                <li>Small businesses with active offers</li>
                <li>Individual brands building a stronger presence</li>
                <li>Merchants selling on Shopify or marketplaces</li>
                <li>Founders who value clean, premium execution</li>
                <li>Businesses that want measurable improvement</li>
              </ul>
            </article>

            <article className="pricing-card lift-card">
              <div className="pricing-tag">Not Ideal</div>
              <h3>Less Suitable Projects</h3>
              <ul>
                <li>Rush jobs with unclear goals</li>
                <li>Very low-budget quick builds</li>
                <li>High-volume content-only requests</li>
                <li>Projects needing daily full-time management</li>
                <li>Work with no focus on structure or results</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="section-label">ONGOING SUPPORT</p>
          <h2 className="section-title">
            Light support is available after launch.
          </h2>

          <div className="two-col" style={{ marginTop: "28px" }}>
            <div className="price-box">
              <div className="price-line">Starting at</div>
              <div className="price-number">$100 / month</div>
              <p>
                Designed for smaller ongoing updates, maintenance, and light
                refinements after the main build is complete.
              </p>
            </div>

            <div>
              <p className="section-text">
                This works well for businesses that need a dependable point of
                support without committing to a larger monthly engagement.
              </p>
              <p className="section-text">
                Larger redesigns, custom features, or heavier development work
                are scoped separately.
              </p>
            </div>
          </div>

          <div className="pricing-grid" style={{ marginTop: "36px" }}>
            <article className="pricing-card lift-card">
              <div className="pricing-tag">Included</div>
              <h3>What Support Covers</h3>
              <ul>
                <li>Minor content edits</li>
                <li>Product or banner changes</li>
                <li>Light design adjustments</li>
                <li>Basic maintenance requests</li>
                <li>Small monthly refinements</li>
              </ul>
            </article>

            <article className="pricing-card lift-card">
              <div className="pricing-tag">Separate Scope</div>
              <h3>What Is Quoted Separately</h3>
              <ul>
                <li>Full redesign work</li>
                <li>New page creation</li>
                <li>Custom coding or features</li>
                <li>API development</li>
                <li>Large operational tasks</li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-box">
          <p className="section-label">NEXT STEP</p>
          <h2 className="section-title narrow">
            Need a storefront, a system, or a cleaner path to growth?
          </h2>
          <p className="section-text narrow">
            If the business is already moving and the next goal is better
            structure, better presentation, and better results, Lexio is built
            for that stage.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Get in Touch
          </Link>
        </div>
      </section>
    </main>
  );
}