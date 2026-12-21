import React from "react";
import { Link } from "react-router-dom";
//import { ArrowUpRight, Check } from "lucide-react";
import { SectionHeading,PageHero, CTA } from "../components/Sections";
import { products } from "../data";

import {
  ArrowUpRight,
  Recycle,
  MoveUpRight,
  Activity,
  TreePine,
  Building2,
  CarFront,
  Factory,
  Footprints,
  Check
} from "lucide-react";

const industryImg =
  "/images/industry/industry-uses-hero.jpg";

const industries = [
  {
    title: "Sports & Recreation",
    text: "Running tracks, gym flooring, multi-sport courts and playground surfaces.",
  },
  {
    title: "Construction & Flooring",
    text: "Rubber flooring, tiles, mats and other building products.",
  },
  {
    title: "Road Infrastructure",
    text: "Rubber-modified asphalt and other road-related uses.",
  },
  {
    title: "Automotive & Industrial",
    text: "Moulded rubber parts, industrial mats and rubber-based products.",
  },
  {
    title: "Steel & Metal Recycling",
    text: "Recovered steel wire for re-melting and the scrap trade.",
  },
  {
    title: "Insulation & Felt Products",
    text: "Textile fibre for fillers, acoustic and insulating products.",
  },
];

export default function IndustryUses() {
  return (
    <>
      <PageHero
        kicker="INDUSTRY USES"
        title={
          <>
            Where recycled tyre
            <br />
            materials are <em>used.</em>
          </>
        }
        copy="Rubber, steel and textile fibre recovered from tyres go into sports surfaces, flooring, roads, steel making and more."
        image={industryImg}
      />










      
       {/* VERSATILE INDUSTRY SOLUTIONS */}
      <section className="applications-section">
        <div className="container">
          <SectionHeading
            kicker="APPLICATION POSSIBILITIES"
            title="Versatile Industry Solutions."
            copy="Recovered rubber can serve as a useful material for a range of applications. Explore some of the industries where recycled materials may find a second life."
          />

          <div className="application-grid">
            <article className="application-card application-card--text">
              <div className="application-card-content">
                <span className="application-number">01</span>
                <div className="application-icon"><Activity /></div>
                <small>SPORT & FITNESS</small>
                <h3>Sports & Fitness</h3>
                <p>
                  Potential use in running tracks, gym flooring and athletic
                  surfaces.
                </p>
                <span className="application-arrow"><ArrowUpRight /></span>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <span className="application-number">02</span>
                <div className="application-icon"><Footprints /></div>
                <small>PLAY & RECREATION</small>
                <h3>Playgrounds</h3>
                <p>
                  Potential applications in playground surfacing and
                  recreational spaces.
                </p>
                <span className="application-arrow"><ArrowUpRight /></span>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <span className="application-number">03</span>
                <div className="application-icon"><Building2 /></div>
                <small>COMMERCIAL SPACES</small>
                <h3>Commercial Flooring</h3>
                <p>
                  Recycled rubber for selected flooring and surface
                  applications.
                </p>
                <span className="application-arrow"><ArrowUpRight /></span>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <span className="application-number">04</span>
                <div className="application-icon"><TreePine /></div>
                <small>OUTDOOR SPACES</small>
                <h3>Landscaping</h3>
                <p>
                  Potential use in decorative and practical outdoor
                  applications.
                </p>
                <span className="application-arrow"><ArrowUpRight /></span>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <span className="application-number">05</span>
                <div className="application-icon"><CarFront /></div>
                <small>AUTOMOTIVE</small>
                <h3>Automotive Components</h3>
                <p>
                  Potential use in selected rubber-based automotive
                  components.
                </p>
                <span className="application-arrow"><ArrowUpRight /></span>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <span className="application-number">06</span>
                <div className="application-icon"><Factory /></div>
                <small>INDUSTRIAL USE</small>
                <h3>Industrial Products</h3>
                <p>
                  Possible applications in industrial mats and other rubber
                  products.
                </p>
                <span className="application-arrow"><ArrowUpRight /></span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* BY MATERIAL */}
      
      
{/* BY MATERIAL */}
<section className="products-section">
  <div className="container">
    <div className="section-heading">
      <span className="eyebrow">USES BY MATERIAL</span>
      <h2>
        What each material
        <br />
        <em>can be used for.</em>
      </h2>
    </div>

    <div className="uses-grid">

      {/* CRUMB RUBBER */}
      <article className="uses-card">
        <img
          src="/images/old-tire-to-crumb-rubber.png"
          alt="Old tyre to crumb rubber"
        />
        <div>
          <small>01 / CRUMB RUBBER</small>
          <ul>
            <li><Check size={15} /> Sports and running surfaces</li>
            <li><Check size={15} /> Playground surfacing</li>
            <li><Check size={15} /> Flooring and mats</li>
            <li><Check size={15} /> Moulded rubber products</li>
            <li><Check size={15} /> Landscaping</li>
          </ul>
          <Link to="/products/crumb-rubber" className="card-link">
            About crumb rubber <ArrowUpRight size={15} />
          </Link>
        </div>
      </article>

      {/* RECOVERED STEEL WIRE */}
      <article className="uses-card">
        <img
          src="/images/old-tire-to-steel-wire.png"
          alt="Old tyre to recovered steel wire"
        />
        <div>
          <small>02 / RECOVERED STEEL WIRE</small>
          <ul>
            <li><Check size={15} /> Steel re-melting</li>
            <li><Check size={15} /> Foundries and steel mills</li>
            <li><Check size={15} /> Metal recycling</li>
            <li><Check size={15} /> Scrap trade</li>
          </ul>
          <Link to="/products/steel-wire" className="card-link">
            About recovered steel wire <ArrowUpRight size={15} />
          </Link>
        </div>
      </article>

      {/* TEXTILE FIBRE */}
      <article className="uses-card">
        <img
          src="/images/old-tire-to-textile-fiber.png"
          alt="Old tyre to recovered textile fibre"
        />
        <div>
          <small>03 / TEXTILE FIBRE</small>
          <ul>
            <li><Check size={15} /> Fibrous fillers</li>
            <li><Check size={15} /> Insulation and acoustic products</li>
            <li><Check size={15} /> Felt and non-woven products</li>
            <li><Check size={15} /> Energy recovery</li>
          </ul>
          <Link to="/products/textile-fibre" className="card-link">
            About textile fibre <ArrowUpRight size={15} />
          </Link>
        </div>
      </article>

    </div>
  </div>
</section>

      
      
      
      
      <CTA />
    </>
  );
}
