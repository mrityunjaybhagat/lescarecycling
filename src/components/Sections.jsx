import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Recycle,
  Factory,
  ShieldCheck,
  Leaf,
} from "lucide-react";
export function PageHero({ kicker, title, copy, image }) {
  return (
    <section
      className="page-hero"
      style={{
        "--hero-image": `url(${image || "https://images.unsplash.com/photo-1567789884554-0b844b597180?auto=format&fit=crop&w=2000&q=85"})`,
      }}
    >
      <div className="container page-hero-content">
        <span className="eyebrow light">{kicker}</span>
        <h1>{title}</h1>
        {copy && <p>{copy}</p>}
      </div>
    </section>
  );
}
export function SectionHeading({ kicker, title, copy, dark = false }) {
  return (
    <div className={"section-heading " + (dark ? "on-dark" : "")}>
      <span className="eyebrow">{kicker}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}
export function CTA() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow light">GET A QUOTE</span>
          <h2>Looking for recycled rubber, steel or fibre?</h2>
          <p>
            Tell us the material, quantity and delivery location, and the LESCA
            team will get back to you.
          </p>
        </div>
        <Link className="button button-light" to="/contact">
          Send an enquiry <ArrowUpRight size={17} />
        </Link>
      </div>
    </section>
  );
}
export function FeatureStrip() {
  return (
    <div className="feature-strip">
      <div>
        <Recycle />
        <strong>Complete recovery</strong>
        <span>Rubber, steel and fibre, each recovered</span>
      </div>
      <div>
        <Factory />
        <strong>Built for industry</strong>
        <span>Material for manufacturers and traders</span>
      </div>
      <div>
        <ShieldCheck />
        <strong>Agreed specifications</strong>
        <span>Grade, size and packing confirmed per order</span>
      </div>
      <div>
        <Leaf />
        <strong>Circular by design</strong>
        <span>Keeping materials in use, not discarded</span>
      </div>
    </div>
  );
}
