import React from "react";
import { Link } from "react-router-dom";
import {
  Recycle,
  Leaf,
  Target,
  Users,
  ShieldCheck,
  Globe2,
  Lightbulb,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import { PageHero, CTA } from "../components/Sections";

const images = {
  hero: "/images/vision-mission-hero.jpg",
  vision: "/images/vision-mission.jpg",
  planet: "/images/environment-hero.jpg",
};

const commitments = [
  {
    icon: ShieldCheck,
    title: "Responsible Business",
    text: "Acting as a responsible corporate citizen and protecting the environment.",
  },
  {
    icon: Users,
    title: "People & Development",
    text: "Investing in our people, their development and their wellbeing.",
  },
  {
    icon: Target,
    title: "Customer Commitment",
    text: "Providing customers with quality recycled materials and dependable services.",
  },
  {
    icon: Globe2,
    title: "Global Competitiveness",
    text: "Building a globally competitive and sustainable recycling business.",
  },
  {
    icon: Lightbulb,
    title: "Innovation & Improvement",
    text: "Encouraging innovation, continuous improvement and operational excellence.",
  },
  {
    icon: TrendingUp,
    title: "Long-term Value",
    text: "Creating lasting value through responsible and efficient use of resources.",
  },
];

export default function VisionMission() {
  return (
    <>
      <PageHero
        kicker="OUR PURPOSE"
        title={
          <>
            Building a future
            <br />
            with <em>purpose.</em>
          </>
        }
        copy="Our vision and mission guide everything we do — from recovering valuable materials to creating a more sustainable future."
        image={images.hero}
      />

      {/* OUR VISION */}
      <section className="content-split container">
        <div>
          <span className="eyebrow">OUR VISION</span>
          <h2>
            Creating lasting value through <em>responsible growth.</em>
          </h2>
        </div>

        <div>
          <p>
            To be a sustainable, responsible and forward-thinking business,
            creating lasting value for our customers, partners, communities
            and the environment.
          </p>

          <p>
            As environmental challenges grow and natural resources become
            increasingly limited, Lesca Recycling is committed to developing
            better ways to recover and reuse valuable materials. Through
            continuous innovation, investment in technology and a focus on
            material recovery, we aim to contribute to more efficient and
            responsible waste management.
          </p>

          <p>
            We believe that end-of-life tyres represent valuable resources.
            By transforming discarded tyres into reusable materials, we help
            reduce waste, support industry and contribute to a more circular
            economy.
          </p>

          <Link to="/products" className="under-link">
            Explore our recovered materials <ArrowUpRight size={16} />
          </Link>
        </div>
      </section>

      {/* VISION IMAGE */}
      <section className="about-image-section container">
        <div className="about-image">
          <img
            src={images.vision}
            alt="Lesca Recycling vision and commitment to sustainability"
          />
        </div>
      </section>

      {/* OUR MISSION */}
      <section className="products-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">OUR MISSION</span>

            <h2>
              Driven by purpose.
              <br />
              <em>Guided by responsibility.</em>
            </h2>

            <p>
              We aim to achieve our vision through a set of core commitments
              that shape our business, our relationships and the way we work.
            </p>
          </div>

          <div className="product-grid">
            {commitments.map((item, index) => {
              const Icon = item.icon;

              return (
                <div className="product-card mission-card" key={item.title}>
                  <div className="product-image mission-icon">
                    <Icon size={38} strokeWidth={1.5} />
                    <span>0{index + 1}</span>
                  </div>

                  <div className="product-info">
                    <small>OUR COMMITMENT</small>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* OUR PLANET */}
      <section className="recovery-section">
        <div className="container recovery-inner">
          <div className="recovery-heading">
            <span className="eyebrow">OUR PLANET</span>

            <h2>
              Better resources.
              <br />
              <em>A greener tomorrow.</em>
            </h2>

            <p>
              At Lesca Recycling, we believe that a better future starts with
              responsible resource management.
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
                  <Leaf size={30} />
                </div>

                <div className="orbit-icon orbit-icon-three">
                  <TrendingUp size={30} />
                </div>

                <div className="orbit-center">
                  <Recycle size={48} />
                  <span>
                    A GREENER
                    <br />
                    PLANET
                  </span>
                </div>
              </div>

              <span className="orbit-caption">
                A MORE SUSTAINABLE FUTURE
              </span>
            </div>

            <div className="recovery-steps">
              <div className="recovery-step">
                <span className="recovery-number">01</span>

                <div className="recovery-step-content">
                  <h3>Recover</h3>
                  <p>
                    Recovering valuable materials from end-of-life tyres
                    instead of allowing useful resources to go to waste.
                  </p>
                </div>

                <Recycle className="step-icon" size={25} />
              </div>

              <div className="recovery-step">
                <span className="recovery-number">02</span>

                <div className="recovery-step-content">
                  <h3>Recycle</h3>
                  <p>
                    Processing discarded tyres to separate rubber, steel
                    and textile fibre into useful material streams.
                  </p>
                </div>

                <RefreshCwIcon />

              </div>

              <div className="recovery-step">
                <span className="recovery-number">03</span>

                <div className="recovery-step-content">
                  <h3>Reuse</h3>
                  <p>
                    Supporting industries with recycled materials that
                    can serve as alternatives to virgin raw materials.
                  </p>
                </div>

                <Leaf className="step-icon" size={25} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* OUR COMMITMENT */}
      <section className="container three-values">
        <div>
          <Recycle />
          <h3>Resource Recovery</h3>
          <p>
            Giving valuable materials from end-of-life tyres another purpose.
          </p>
        </div>

        <div>
          <Leaf />
          <h3>Environmental Responsibility</h3>
          <p>
            Supporting better waste management and more responsible
            resource use.
          </p>
        </div>

        <div>
          <Globe2 />
          <h3>Circular Economy</h3>
          <p>
            Keeping materials in circulation and supporting a more
            sustainable industrial future.
          </p>
        </div>
      </section>

      {/* CLOSING */}
      <section className="about-closing container">
        <div>
          <span className="eyebrow">OUR COMMITMENT TO TOMORROW</span>

          <h2>
            Turning today's waste into <em>tomorrow's resources.</em>
          </h2>
        </div>

        <img
          src={images.planet}
          alt="Sustainable recycling and environmental protection"
        />

        <p>
          Every step towards responsible recycling makes a difference.
          At Lesca Recycling, we are committed to recovering valuable
          resources, reducing waste and contributing to a more
          sustainable future.
        </p>
      </section>

      <CTA />
    </>
  );
}

function RefreshCwIcon() {
  return <Recycle className="step-icon" size={25} />;
}