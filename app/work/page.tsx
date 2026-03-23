"use client";

import Link from "next/link";

export default function WorkPage() {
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
          <p className="eyebrow reveal reveal-1">WORK / CASE STUDIES / SAMPLE</p>

          <h1 className="hero-title reveal reveal-2">
            Selected direction, sample concepts, and commercial case studies.
          </h1>

          <p className="hero-text reveal reveal-3">
            This page combines sample visual direction and realistic case study
            structure — showing how Lexio approaches premium commerce
            presentation and measurable business improvement.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="section-label">SAMPLE VISUALS</p>
          <h2 className="section-title">
            Concept-driven previews for premium commerce.
          </h2>

          <div className="pricing-grid" style={{ marginTop: "36px" }}>
            <article className="pricing-card featured-card">
              <div className="pricing-tag">Sample 01</div>
              <h3>Storefront Concept</h3>

              <div className="mock-window">
                <div className="mock-window-top">
                  <span />
                  <span />
                  <span />
                </div>

                <div className="mock-store-hero">
                  <div className="mock-store-copy">
                    <p className="mock-kicker">NEW COLLECTION</p>
                    <h4>Quiet luxury for modern interiors.</h4>
                    <p>
                      A premium storefront concept focused on clarity, mood, and
                      high-trust presentation.
                    </p>
                    <div className="mock-pill">View Collection</div>
                  </div>

                  <div className="mock-store-image">
                    <div className="mock-image-label">Hero Visual</div>
                  </div>
                </div>

                <div className="mock-product-row">
                  <div className="mock-product-card">
                    <div className="mock-product-thumb" />
                    <div className="mock-product-name">Lounge Chair</div>
                    <div className="mock-product-price">$480</div>
                  </div>

                  <div className="mock-product-card">
                    <div className="mock-product-thumb" />
                    <div className="mock-product-name">Oak Side Table</div>
                    <div className="mock-product-price">$220</div>
                  </div>

                  <div className="mock-product-card">
                    <div className="mock-product-thumb" />
                    <div className="mock-product-name">Floor Lamp</div>
                    <div className="mock-product-price">$190</div>
                  </div>
                </div>
              </div>

              <p>
                A sample premium storefront concept designed for clean product
                presentation, strong visual trust, and a more refined buying
                atmosphere.
              </p>
            </article>

            <article className="pricing-card lift-card">
              <div className="pricing-tag">Sample 02</div>
              <h3>Product Detail Direction</h3>

              <div className="mock-window">
                <div className="mock-product-layout">
                  <div className="mock-pdp-image">
                    <div className="mock-image-label">Product Image</div>
                  </div>

                  <div className="mock-pdp-content">
                    <p className="mock-kicker">FEATURED PRODUCT</p>
                    <h4>Stone Black Accent Chair</h4>
                    <div className="mock-price-large">$640</div>
                    <p className="mock-copy-small">
                      Premium positioning through cleaner hierarchy, pricing
                      clarity, and a more confident CTA structure.
                    </p>
                    <div className="mock-spec-row">
                      <span>Solid Oak</span>
                      <span>Matte Finish</span>
                      <span>In Stock</span>
                    </div>
                    <div className="mock-pill">Add to Cart</div>
                  </div>
                </div>
              </div>

              <p>
                A sample product page direction focused on premium positioning,
                cleaner hierarchy, and stronger purchase confidence.
              </p>
            </article>

            <article className="pricing-card lift-card">
              <div className="pricing-tag">Sample 03</div>
              <h3>Commerce System View</h3>

              <div className="mock-window">
                <div className="mock-metric-row">
                  <div className="mock-metric">
                    <div className="mock-metric-label">Revenue</div>
                    <div className="mock-metric-value">$18.4k</div>
                  </div>
                  <div className="mock-metric">
                    <div className="mock-metric-label">Orders</div>
                    <div className="mock-metric-value">214</div>
                  </div>
                  <div className="mock-metric">
                    <div className="mock-metric-label">AOV</div>
                    <div className="mock-metric-value">$86</div>
                  </div>
                </div>

                <div className="mock-chart-area">
                  <div className="mock-chart-label">Growth Overview</div>
                  <div className="mock-chart-bars">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>

                <div className="mock-table-area">
                  <div className="mock-table-head">
                    <span>Channel</span>
                    <span>Status</span>
                    <span>Sync</span>
                  </div>
                  <div className="mock-table-row">
                    <span>Shopify</span>
                    <span>Active</span>
                    <span>Live</span>
                  </div>
                  <div className="mock-table-row">
                    <span>Rakuten</span>
                    <span>Updated</span>
                    <span>Synced</span>
                  </div>
                  <div className="mock-table-row">
                    <span>Mercari</span>
                    <span>Managed</span>
                    <span>Queued</span>
                  </div>
                </div>
              </div>

              <p>
                A systems-oriented sample concept showing how operational
                clarity and data structure can support scalable growth.
              </p>
            </article>

            <article className="pricing-card support-card lift-card">
              <div className="pricing-tag">Direction</div>
              <h3>Visual Strategy</h3>

              <div className="mock-window mock-strategy-window">
                <div className="mock-strategy-block">
                  <p className="mock-kicker">BRAND PRINCIPLES</p>
                  <h4>Quiet. Premium. Commercial.</h4>
                  <p className="mock-copy-small">
                    Sample visuals are used to communicate taste and structural
                    thinking without relying on cheap-looking stock imagery.
                  </p>
                </div>

                <div className="mock-strategy-lines">
                  <div className="mock-line long" />
                  <div className="mock-line medium" />
                  <div className="mock-line short" />
                </div>
              </div>

              <p>
                Sample visuals help communicate design direction, tone, and
                system thinking before a fully customized engagement begins.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="section-label">CASE STUDIES</p>
          <h2 className="section-title">Result-oriented examples.</h2>

          <div className="case-list">
            <article className="case-item">
              <div className="case-meta">CASE STUDY 01</div>
              <h3>E-commerce Store Build — 50% Sales Growth</h3>
              <p>
                A small online business needed a more refined storefront and a
                clearer customer journey. The previous experience did not
                communicate enough trust or purchasing confidence.
              </p>
              <p>
                The store was rebuilt with stronger structure, improved product
                presentation, and a cleaner buying flow.
              </p>
              <p className="muted">
                Outcome: a 50% increase in sales and a stronger premium feel
                across the customer experience.
              </p>
            </article>

            <article className="case-item">
              <div className="case-meta">CASE STUDY 02</div>
              <h3>Cleaning Business Website — 200% Increase in Orders</h3>
              <p>
                A cleaning business needed a site that would convert visitors
                more effectively into inquiries and bookings.
              </p>
              <p>
                The offer presentation, page structure, and call-to-action flow
                were redesigned to make the service easier to understand and
                easier to book.
              </p>
              <p className="muted">
                Outcome: a 200% increase in incoming orders through a clearer,
                more conversion-focused website.
              </p>
            </article>

            <article className="case-item">
              <div className="case-meta">CASE STUDY 03</div>
              <h3>Multi-Platform Seller — Operational Cleanup</h3>
              <p>
                A merchant working across Shopify, Rakuten, and Mercari needed a
                cleaner workflow and better store consistency.
              </p>
              <p>
                By refining listings, improving structure, and simplifying the
                operational process, the business gained a stronger foundation
                for scaling.
              </p>
              <p className="muted">
                Outcome: less friction, faster updates, and a more manageable
                e-commerce system overall.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-box">
          <p className="section-label">NEXT STEP</p>
          <h2 className="section-title narrow">
            Need a store, a system, or a clearer growth foundation?
          </h2>
          <p className="section-text narrow">
            Lexio works best with businesses that want clean execution,
            stronger positioning, and commercially useful design.
          </p>
          <Link href="/contact" className="btn btn-primary">
            Start a Conversation
          </Link>
        </div>
      </section>
    </main>
  );
}