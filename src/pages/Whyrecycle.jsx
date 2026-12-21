import React from "react";
import { Link } from "react-router-dom";
import {
  Recycle,
  Leaf,
  Layers3,
  RefreshCw,
  ArrowUpRight,
  Check,
} from "lucide-react";
import { PageHero, CTA } from "../components/Sections";

const images = {
  hero: "/images/environment-hero.jpg",
  rubber: "/images/environment-rubber.jpg",
  steel: "/images/environment-steel.jpg",
  fibres: "/images/environment-fibres.jpg",
};

const streams = [
  {
    slug: "crumb-rubber",
    img: images.rubber,
    title: "Rubber",
    text: "The largest part of the tyre. Reduced to granules, it goes into sports surfaces, flooring, mats and moulded products.",
  },
  {
    slug: "steel-wire",
    img: images.steel,
    title: "Steel wire",
    text: "Strong steel wire from the bead and belts. Collected as clean metal for steel re-melting and the scrap trade.",
  },
  {
    slug: "textile-fibre",
    img: images.fibres,
    title: "Textile fibre",
    text: "The light textile cord inside the tyre. Recovered as a fibre stream for fillers, insulation and felt products.",
  },
];

export default function WhyRecycle() {
  return (
    <>
      <PageHero
        kicker="WHY RECYCLE TYRES"
        title={
          <>
            Old tyres are not waste.
            <br />
            They are <em>raw material.</em>
          </>
        }
        copy="Tyres are built to last, which is exactly why they are hard to dispose of. Recycling turns them back into materials that industry can use."
        image={images.hero}
      />

      {/* THE PROBLEM */}
      <section className="content-split container">
        <div>
          <span className="eyebrow">THE PROBLEM</span>
          <h2>
            A tyre does not simply <em>go away.</em>
          </h2>
        </div>
        <div>
          <p>
            Tyres are made from tough rubber, steel wire and textile cord so
            that they survive years of heavy use. That same durability means a
            discarded tyre stays around for a very long time, takes up space
            and is a poor candidate for dumping or burning.
          </p>
          <p>
            Recycling solves the problem at its root. Instead of treating the
            tyre as something to get rid of, we take it apart and put each
            material back to work.
          </p>
          <Link to="/products" className="under-link">
            See the materials we recover <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* WHAT IS INSIDE */}
      {/* <section className="products-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">WHAT IS INSIDE A TYRE</span>
            <h2>
              Three materials,
              <br />
              <em>each with a second life.</em>
            </h2>
            <p>
              Separating them is what makes recycling worthwhile, because each
              material has its own buyers and its own uses.
            </p>
          </div>

          <div className="product-grid">
            {streams.map((s, i) => (
              <Link
                to={"/products/" + s.slug}
                className="product-card"
                key={s.slug}
              >
                <div className="product-image">
                  <img src={s.img} alt={s.title} />
                  <span>0{i + 1}</span>
                  <b>
                    <ArrowUpRight />
                  </b>
                </div>
                <div className="product-info">
                  <small>RECOVERED MATERIAL</small>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="card-link">
                    View material <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section> */}

      {/* THE PROCESS */}
      <section id="process" className="recovery-section">
        <div className="container recovery-inner">
          <div className="recovery-heading">
            <span className="eyebrow">THE RECYCLING PROCESS</span>
            <h2>
              How a tyre becomes <em>three materials.</em>
            </h2>
            <p>
              The process follows three simple stages, from the tyre arriving
              at the unit to recovered material leaving it.
            </p>
          </div>

          <div className="recovery-layout">
            <div className="recovery-graphic">
              <div className="recovery-orbit rotating-orbit">
                <div className="orbit-track"></div>
                <div className="orbit-icon orbit-icon-one">
                  <Recycle size={30} />
                </div>
                <div className="orbit-icon orbit-icon-two">
                  <Layers3 size={30} />
                </div>
                <div className="orbit-icon orbit-icon-three">
                  <RefreshCw size={30} />
                </div>
                <div className="orbit-center">
                  <Recycle size={48} />
                  <span>
                    MATERIAL
                    <br />
                    RECOVERY
                  </span>
                </div>
              </div>
              <span className="orbit-caption">A CONTINUOUS CYCLE</span>
            </div>

            <div className="recovery-steps">
              <div className="recovery-step">
                <span className="recovery-number">01</span>
                <div className="recovery-step-content">
                  <h3>Collect &amp; prepare</h3>
                  <p>
                    End-of-life tyres are received and prepared for size
                    reduction.
                  </p>
                </div>
                <Recycle className="step-icon" size={25} />
              </div>

              <div className="recovery-step">
                <span className="recovery-number">02</span>
                <div className="recovery-step-content">
                  <h3>Reduce &amp; separate</h3>
                  <p>
                    Tyres are cut down and the rubber, steel wire and textile
                    fibre are separated from each other.
                  </p>
                </div>
                <Layers3 className="step-icon" size={25} />
              </div>

              <div className="recovery-step">
                <span className="recovery-number">03</span>
                <div className="recovery-step-content">
                  <h3>Supply for reuse</h3>
                  <p>
                    Each recovered material is packed and supplied to industries
                    that can use it.
                  </p>
                </div>
                <RefreshCw className="step-icon" size={25} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section className="container three-values">
        <div>
          <Recycle />
          <h3>Less tyre waste</h3>
          <p>Old tyres are processed and put to use instead of being dumped.</p>
        </div>
        <div>
          <Layers3 />
          <h3>Useful raw material</h3>
          <p>
            Rubber, steel and fibre come back as inputs for manufacturing.
          </p>
        </div>
        <div>
          <Leaf />
          <h3>Better use of resources</h3>
          <p>
            Recycled material can replace some of the virgin material
            industry would otherwise need.
          </p>
        </div>
      </section>

      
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



      {/* CLOSING */}
      <section className="about-closing container">
        <div>
          <span className="eyebrow">A MORE CIRCULAR FUTURE</span>
          <h2>
            Give resources <em>another purpose.</em>
          </h2>
        </div>
        <img
          src="/images/circular-tire-recycling-infographic.png"
          alt="Circular tyre recycling infographic"
        />
        <p>
          Every tyre we recycle is one more step towards keeping materials in
          use for longer. If you buy or use rubber, steel or fibre, talk to us
          about recycled supply.
        </p>
      </section>

      <CTA />
    </>
  );
}
