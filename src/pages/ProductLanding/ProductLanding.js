import React from "react"
import "./ProductLanding.scss"

const FEATURES = [
  {
    icon: "⚡",
    title: "Instant Alerts",
    description:
      "Get real-time portfolio and price notifications directly on your finger — no phone required.",
  },
  {
    icon: "💎",
    title: "Premium Build",
    description:
      "Titanium shell with a scratch-resistant sapphire display, built for everyday wear.",
  },
  {
    icon: "🔋",
    title: "7-Day Battery",
    description:
      "Fast magnetic charging delivers a full week of use on a single 20-minute charge.",
  },
]

export const ProductLanding = () => {
  return (
    <div className="productLanding">
      <header className="productLanding__header">
        <div className="productLanding__container productLanding__headerInner">
          <span className="productLanding__logo">NitroPulse</span>
          <nav className="productLanding__nav" aria-label="Product navigation">
            <a href="#features">Features</a>
            <a href="#about">About</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      <main>
        <section className="productLanding__hero" id="about">
          <div className="productLanding__container productLanding__heroGrid">
            <div className="productLanding__heroText">
              <p className="productLanding__eyebrow">New · Smart Wearable</p>
              <h1 className="productLanding__title">NitroPulse Smart Ring</h1>
              <p className="productLanding__description">
                Meet NitroPulse — the smart ring that keeps you connected to what
                matters. Track your health, receive crypto alerts, and stay in the
                flow without reaching for your phone. Lightweight, waterproof, and
                designed for the modern digital lifestyle.
              </p>
              <a className="productLanding__cta" href="#contact">
                Pre-order Now
              </a>
            </div>
            <figure className="productLanding__heroImageWrap">
              <img
                src={`${process.env.PUBLIC_URL}/product-ring.svg`}
                alt="NitroPulse Smart Ring product render"
                className="productLanding__heroImage"
              />
            </figure>
          </div>
        </section>

        <section className="productLanding__features" id="features">
          <div className="productLanding__container">
            <h2 className="productLanding__sectionTitle">Why NitroPulse?</h2>
            <div className="productLanding__featureGrid">
              {FEATURES.map((feature) => (
                <article key={feature.title} className="productLanding__featureCard">
                  <span className="productLanding__featureIcon" aria-hidden="true">
                    {feature.icon}
                  </span>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="productLanding__footer" id="contact">
        <div className="productLanding__container productLanding__footerInner">
          <div>
            <strong>NitroPulse Inc.</strong>
            <p>123 Innovation Drive, San Francisco, CA 94107</p>
          </div>
          <div className="productLanding__footerContact">
            <p>
              Email:{" "}
              <a href="mailto:hello@nitropulse.io">hello@nitropulse.io</a>
            </p>
            <p>
              Phone: <a href="tel:+14155550123">+1 (415) 555-0123</a>
            </p>
          </div>
        </div>
        <p className="productLanding__copyright">
          © {new Date().getFullYear()} NitroPulse. All rights reserved.
        </p>
      </footer>
    </div>
  )
}

export default ProductLanding
