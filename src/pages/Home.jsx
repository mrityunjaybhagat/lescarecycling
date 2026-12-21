import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  ArrowLeft,
  ArrowRight,
  Pause,
  Play,
  MoveUpRight,
  Activity,
  TreePine,
  Building2,
  CarFront,
  Factory,
  Footprints,
} from "lucide-react";

import { products } from "../data";
import {
  SectionHeading,
  CTA,
  FeatureStrip,
} from "../components/Sections";

const hero = "/images/lesca-eco-tyre-hero.png";

export default function Home() {
  return (
    <>
      {/* HERO */}
      <section
        className="home-hero"
        style={{ "--hero-image": `url(${hero})` }}
      >
        <div className="hero-shade" />

        <div className="hero-orbit" aria-hidden="true">
          <div className="orbit-ring">
            <span>RECOVER</span>
            <span>REUSE</span>
            <span>RECYCLE</span>
          </div>

          <div className="orbit-core">
            <small>
              SECOND LIFE
              <br />
              FOR MATERIALS
            </small>
          </div>
        </div>

        <div className="container home-hero-content">
          <span className="eyebrow light">
            <i /> MATERIAL RECOVERY & RECYCLING
          </span>

          <h1>
            Giving tyres
            <br />
            <em>a greener</em>
            <br />
            next life.
          </h1>

          <p>
            LESCA INTERNATIONAL recovers rubber, steel and textile
            fibre from end-of-life tyres at our unit in Khalapur,
            Raigad, and supplies them to industry as recycled raw
            material.
          </p>

          <div className="hero-actions">
            <Link className="button button-green" to="/about">
              Discover LESCA <ArrowUpRight size={17} />
            </Link>

            <Link className="text-link light-link" to="/products">
              View our materials <MoveUpRight size={16} />
            </Link>
          </div>
        </div>

        <div className="hero-index">
          <span>01</span>
          <span className="index-line" />
          <span>04</span>
        </div>

        <div className="hero-caption">
          ENGINEERING A RESOURCEFUL TOMORROW
        </div>
      </section>

      {/* COMPANY INTRODUCTION */}
      <section className="intro-section container home-company-intro">
        <div className="intro-copy">
          <span className="eyebrow">
            ABOUT LESCA INTERNATIONAL
          </span>

          <h2>
            Quality materials.
            <br />
            <em>Dependable industrial supply.</em>
          </h2>

          <p>
            LESCA INTERNATIONAL specialises in reclaimed rubber and
            recovered industrial materials for the rubber and
            manufacturing industries. Our product range includes
            reclaimed rubber grades, crumb rubber, recovered steel
            wire and textile fibre.
          </p>

          <p>
            We focus on material quality, consistent specifications
            and customer requirements, with a commitment to
            responsible resource utilisation and lasting business
            relationships.
          </p>

          <Link to="/about" className="under-link">
            Discover LESCA <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="intro-photo">
          <img
            src="/images/industry/reclaimed-rubber-material.jpg"
            alt="Reclaimed rubber material for industrial applications"
            loading="lazy"
          />
        </div>
      </section>

      {/* PREMIUM RECYCLED MATERIALS */}
      <section className="products-section">
        <div className="container">
          <SectionHeading
            kicker="WHAT WE SUPPLY"
            title="Recycled materials, ready for industry."
            copy="Crumb rubber, steel wire and textile fibre, each recovered as its own stream so you get a clean, consistent material."
          />

          <div className="product-grid">
            {products.map((p) => (
              <Link
                to={"/products/" + p.slug}
                className="product-card"
                key={p.slug}
              >
                <div className="product-image">
                  <img src={p.image} alt={p.title} />
                </div>

                <div className="product-info">
                  <small>{p.eyebrow}</small>

                  <h3>{p.title}</h3>

                  <p>{p.description}</p>

                  <span className="card-link">
                    View material <ArrowUpRight size={15} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="all-products">
            <Link to="/products" className="under-link">
              View all materials <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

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
                <div className="application-icon">
                  <Activity />
                </div>
                <small>SPORT & FITNESS</small>
                <h3>Sports & Fitness</h3>
                <p>
                  Potential use in running tracks, gym flooring
                  and athletic surfaces.
                </p>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <div className="application-icon">
                  <Footprints />
                </div>
                <small>PLAY & RECREATION</small>
                <h3>Playgrounds</h3>
                <p>
                  Potential applications in playground surfacing
                  and recreational spaces.
                </p>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <div className="application-icon">
                  <Building2 />
                </div>
                <small>COMMERCIAL SPACES</small>
                <h3>Commercial Flooring</h3>
                <p>
                  Recycled rubber for selected flooring and
                  surface applications.
                </p>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <div className="application-icon">
                  <TreePine />
                </div>
                <small>OUTDOOR SPACES</small>
                <h3>Landscaping</h3>
                <p>
                  Potential use in decorative and practical
                  outdoor applications.
                </p>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <div className="application-icon">
                  <CarFront />
                </div>
                <small>AUTOMOTIVE</small>
                <h3>Automotive Components</h3>
                <p>
                  Potential use in selected rubber-based
                  automotive components.
                </p>
              </div>
            </article>

            <article className="application-card application-card--text">
              <div className="application-card-content">
                <div className="application-icon">
                  <Factory />
                </div>
                <small>INDUSTRIAL USE</small>
                <h3>Industrial Products</h3>
                <p>
                  Possible applications in industrial mats
                  and other rubber products.
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>

      {/* ROTATING TYRE SECTION */}
      <MaterialRecovery />

      {/* OUR APPROACH */}
      <section className="values-section">
        <div className="container">
          <SectionHeading
            kicker="WHY LESCA"
            title={
              <>
                Recycling that works
                <br />
                for your business.
              </>
            }
          />

          <FeatureStrip />
        </div>
      </section>

      <CTA />
    </>
  );
}

/* ========================================
   MATERIAL RECOVERY
======================================== */

const recoveredMaterials = [
  {
    title: "Crumb Rubber",
    image: "/images/products/crumb.webp",
    description:
      "The rubber fraction of an end-of-life tyre can be separated and reduced into granules for selected moulded goods, surfaces and rubber compounding applications.",
    link: "/rubber#crumb",
  },
  {
    title: "Recovered Steel Wire",
    image: "/images/products/steel.webp",
    description:
      "Steel from the tyre reinforcement is separated from the rubber stream, creating a recovered metal material for steel recycling and further processing.",
    link: "/products/steel-wire",
  },
  {
    title: "Textile Fibre",
    image: "/images/products/fibre.webp",
    description:
      "The textile fraction is recovered during material separation and may be used in fillers, insulation and other applications, depending on its specifications.",
    link: "/products/textile-fibre",
  },
];

function MaterialRecovery() {
  const [step, setStep] = useState(0);

  const [playing, setPlaying] = useState(
    () =>
      typeof window !== "undefined" &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const [pausedByInteraction, setPausedByInteraction] =
    useState(false);

  const count = recoveredMaterials.length;
  const active = ((step % count) + count) % count;

  const material = recoveredMaterials[active];

  useEffect(() => {
    if (!playing || pausedByInteraction) return;

    const timer = window.setInterval(() => {
      setStep((value) => value + 1);
    }, 5000);

    return () => window.clearInterval(timer);
  }, [playing, pausedByInteraction]);

  function selectMaterial(index) {
    setPlaying(false);

    setStep((value) => {
      const current = ((value % count) + count) % count;
      return value + ((index - current + count) % count);
    });
  }

  function move(direction) {
    setPlaying(false);
    setStep((value) => value + direction);
  }

  return (
    <section
      className="process-section material-recovery"
      aria-label="Material recovery showcase"
    >
      <div className="container">

        <SectionHeading
          kicker="MATERIAL RECOVERY"
          title="One tyre. Three valuable materials."
          copy="Explore how the components of an end-of-life tyre become industrial raw materials."
        />

        <div className="recovery-showcase">

          {/* ROTATING WHEEL */}
          <div className="recovery-wheel-area">

            <div
              className="recovery-wheel-pointer"
              aria-hidden="true"
            />

            <div
              className="recovery-wheel"
              style={{
                "--wheel-angle": `${-step * 120}deg`,
              }}
              aria-hidden="true"
            >
              <div className="recovery-wheel-rim">

                {recoveredMaterials.map((item, index) => (
                  <div
                    key={item.title}
                    className="recovery-wheel-spoke"
                    style={{
                      "--spoke-angle": `${index * 120}deg`,
                    }}
                  >
                    <img
                      src={item.image}
                      alt=""
                      loading="lazy"
                    />
                  </div>
                ))}

                <div className="recovery-wheel-hub" />

              </div>
            </div>

            <p className="recovery-wheel-label">
              End-of-life tyre
            </p>
          </div>

          {/* CURRENT PRODUCT */}
          <div className="recovery-result">

            <div
              className="recovery-result-content"
              key={material.title}
              aria-live={
                playing && !pausedByInteraction
                  ? "off"
                  : "polite"
              }
              onMouseEnter={() => setPausedByInteraction(true)}
              onMouseLeave={() => setPausedByInteraction(false)}
              onFocusCapture={() => setPausedByInteraction(true)}
              onBlurCapture={(event) => {
                if (
                  !event.currentTarget.contains(event.relatedTarget)
                ) {
                  setPausedByInteraction(false);
                }
              }}
            >
              <div className="recovery-result-photo">
                <img
                  src={material.image}
                  alt={material.title}
                  loading="lazy"
                />
              </div>

              <div className="recovery-result-copy">
                <span className="eyebrow">
                  RECOVERED MATERIAL
                </span>

                <h3>{material.title}</h3>

                <p>{material.description}</p>

                <Link
                  className="under-link"
                  to={material.link}
                >
                  View material <ArrowUpRight size={16} />
                </Link>
              </div>
            </div>

            {/* PRODUCT SELECTOR */}
            <div
              className="recovery-selector"
              aria-label="Choose a recovered material"
            >
              {recoveredMaterials.map((item, index) => (
                <button
                  key={item.title}
                  type="button"
                  aria-pressed={index === active}
                  onClick={() => selectMaterial(index)}
                >
                  {item.title}
                </button>
              ))}
            </div>

            {/* CONTROLS */}
            <div className="recovery-controls">

              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous material"
              >
                <ArrowLeft size={20} />
              </button>

              <button
                type="button"
                onClick={() => {
                  setPausedByInteraction(false);
                  setPlaying((value) => !value);
                }}
                aria-label={
                  playing
                    ? "Pause automatic rotation"
                    : "Play automatic rotation"
                }
              >
                {playing ? <Pause size={18} /> : <Play size={18} />}
              </button>

              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next material"
              >
                <ArrowRight size={20} />
              </button>

              <Link
                to="/why-recycling#process"
                className="under-link"
              >
                Explore the recycling process
                <ArrowUpRight size={15} />
              </Link>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}