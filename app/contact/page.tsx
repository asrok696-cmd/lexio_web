"use client";

import Link from "next/link";

export default function ContactPage() {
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

      <section className="hero contact-hero">
        <div className="hero-bg" />
        <div className="container">
          <p className="eyebrow reveal reveal-1">
            CONTACT / CONSULTATION / PROJECT INQUIRY
          </p>

          <h1 className="hero-title reveal reveal-2">
            Tell Lexio about the project.
          </h1>

          <p className="hero-text reveal reveal-3">
            Share a brief overview of the business, current setup, and what
            needs to improve. A clear inquiry leads to a more useful next step.
          </p>

          <div className="hero-actions reveal reveal-4">
            <a href="mailto:lexio7jlpt@gmail.com" className="btn btn-primary">
              Email Lexio Directly
            </a>
            <Link href="/investment" className="btn btn-secondary">
              Review Investment
            </Link>
          </div>
        </div>
      </section>

      <section className="section contact-section">
        <div className="container contact-layout">
          <article className="contact-panel contact-form-panel">
            <div className="contact-panel-head">
              <p className="section-label">PROJECT INQUIRY</p>
              <h2 className="section-title contact-panel-title">
                Start with a structured overview.
              </h2>
              <p className="section-text contact-panel-text">
                This is designed to make the first conversation more precise.
                The clearer the business context, the easier it is to define the
                right scope.
              </p>
            </div>

            <form className="contact-form-v2">
              <div className="contact-form-grid">
                <div className="field">
                  <label className="field-label" htmlFor="name">
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    className="field-input"
                    placeholder="Your name"
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="business">
                    Business Name
                  </label>
                  <input
                    id="business"
                    name="business"
                    type="text"
                    className="field-input"
                    placeholder="Your business or brand"
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="email">
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    className="field-input"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="website">
                    Website
                  </label>
                  <input
                    id="website s(optional)"
                    name="website"
                    type="text"
                    className="field-input"
                    placeholder="https://yourwebsite.com"
                  />
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="revenue">
                    Monthly Revenue Range
                  </label>
                  <select
                    id="revenue"
                    name="revenue"
                    className="field-input field-select"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a range
                    </option>
                    <option>Pre-launch</option>
                    <option>Under $1k / month</option>
                    <option>$1k–$5k / month</option>
                    <option>$5k–$20k / month</option>
                    <option>$20k+ / month</option>
                  </select>
                </div>

                <div className="field">
                  <label className="field-label" htmlFor="projectType">
                    Project Type
                  </label>
                  <select
                    id="projectType"
                    name="projectType"
                    className="field-input field-select"
                    defaultValue=""
                  >
                    <option value="" disabled>
                      Select a project type
                    </option>
                    <option>Shopify Build</option>
                    <option>Shopify Redesign</option>
                    <option>E-commerce Optimization</option>
                    <option>API Integration</option>
                    <option>Ongoing Support</option>
                    <option>Not sure yet</option>
                  </select>
                </div>
              </div>

              <div className="field field-full">
                <label className="field-label" htmlFor="overview">
                  Brief Overview
                </label>
                <textarea
                  id="overview"
                  name="overview"
                  className="field-input field-textarea"
                  placeholder="What does the business sell, what is the current setup, and what do you want to improve?"
                />
              </div>

              <div className="contact-submit-row">
                <button type="button" className="btn btn-primary">
                  Inquiry Form Coming Soon
                </button>
                <p className="contact-submit-note">
                  For now, direct email is the fastest way to start.
                </p>
              </div>
            </form>
          </article>

          <aside className="contact-sidebar">
            <article className="contact-info-card contact-info-primary lift-card">
              <p className="section-label">DIRECT CONTACT</p>
              <h3 className="contact-info-title">Email Lexio</h3>
              <p className="contact-info-text">
                For direct inquiries, the fastest current method is email.
              </p>
              <a href="mailto:lexio7jlpt@gmail.com" className="contact-mail-link">
                lexio7jlpt@gmail.com
              </a>
            </article>

            <article className="contact-info-card lift-card">
              <p className="section-label">BEST FIT</p>
              <h3 className="contact-info-title">Who Lexio works best with</h3>
              <ul className="contact-bullet-list">
                <li>Small businesses with an active offer</li>
                <li>Growing commerce brands</li>
                <li>Founders who want better structure and presentation</li>
                <li>Businesses that value clean execution</li>
              </ul>
            </article>

            <article className="contact-info-card lift-card">
              <p className="section-label">WHAT HELPS</p>
              <h3 className="contact-info-title">Useful context to include</h3>
              <ul className="contact-bullet-list">
                <li>A link to the current store or website</li>
                <li>A clear outline of what is not working</li>
                <li>Any timeline expectations</li>
                <li>A realistic sense of project scope</li>
              </ul>
            </article>
          </aside>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <p className="section-label">PROCESS</p>
          <h2 className="section-title">What happens after you reach out.</h2>

          <div className="process-grid">
            <article className="process-item lift-card">
              <span>01</span>
              <h3>Review</h3>
              <p>
                Lexio reviews the business context, project type, and likely
                scope.
              </p>
            </article>

            <article className="process-item lift-card">
              <span>02</span>
              <h3>Fit Assessment</h3>
              <p>
                If the project is aligned, the next step is a more focused
                conversation.
              </p>
            </article>

            <article className="process-item lift-card">
              <span>03</span>
              <h3>Scope</h3>
              <p>
                The required work is clarified based on what the business
                actually needs.
              </p>
            </article>

            <article className="process-item lift-card">
              <span>04</span>
              <h3>Next Step</h3>
              <p>
                A clear recommendation is made on the best engagement path.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section cta-section">
        <div className="container cta-box">
          <p className="section-label">READY TO TALK?</p>
          <h2 className="section-title narrow">
            The strongest projects start with clarity.
          </h2>
          <p className="section-text narrow">
            A short, well-structured inquiry usually leads to a better outcome
            than a vague request. Lexio is built for focused projects with clear
            commercial intent.
          </p>
          <a href="mailto:lexio7jlpt@gmail.com" className="btn btn-primary">
            Email Lexio
          </a>
        </div>
      </section>
    </main>
  );
}