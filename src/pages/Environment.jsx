
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowUpRight,
  Recycle,
  Leaf,
  Globe2,
  Droplets,
  Flame,
  Mountain,
  Factory,
  RefreshCw,
  Sprout,
  ShieldCheck,
} from "lucide-react";

const images = {
  hero: "/images/industry/industry-uses-hero.jpg",
  tyres: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?auto=format&fit=crop&w=1000&q=85",
  nature: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1800&q=85",
  recycling: "https://images.unsplash.com/photo-1532601224476-15c79f2f7a51?auto=format&fit=crop&w=1200&q=85",
  rubber: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1200&q=85",
};

const challenges = [
  {
    icon: Droplets,
    number: "01",
    title: "Environmental Pressure",
    description:
      "Improperly discarded tyres can contribute to environmental pollution and create challenges for responsible waste management.",
  },
  {
    icon: Flame,
    number: "02",
    title: "Fire Hazards",
    description:
      "Stockpiles of waste tyres can present serious fire risks, potentially releasing harmful smoke and residues.",
  },
  {
    icon: Mountain,
    number: "03",
    title: "Landfill Challenges",
    description:
      "Waste tyres take up valuable space and can remain in the environment for a very long time.",
  },
];

const recoverySteps = [
  {
    number: "01",
    title: "Recover",
    description:
      "End-of-life tyres are collected and directed towards responsible recovery processes.",
    icon: Recycle,
  },
  {
    number: "02",
    title: "Separate",
    description:
      "Processing helps recover useful materials such as rubber, steel and textile fibre.",
    icon: RefreshCw,
  },
  {
    number: "03",
    title: "Reuse",
    description:
      "Recovered materials can become inputs for new products and applications, depending on their specifications.",
    icon: Sprout,
  },
];

const commitments = [
  {
    icon: Leaf,
    title: "Resource Recovery",
    description:
      "Supporting the recovery of valuable materials from end-of-life tyres.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible Processing",
    description:
      "Valuing responsible handling and processing throughout the recovery journey.",
  },
  {
    icon: Globe2,
    title: "Circular Thinking",
    description:
      "Encouraging a more resource-conscious approach to materials and manufacturing.",
  },
];

export default function Environment() {
  return (
    <main className="environment-page">

      {/* HERO */}
      <section className="environment-hero">
        <img
          src={images.hero}
          alt="Recycling and environmental responsibility"
          className="environment-hero-image"
        />
        <div className="environment-hero-overlay" />

        <div className="environment-container environment-hero-content">
          <span className="environment-eyebrow">
            OUR ENVIRONMENTAL RESPONSIBILITY
          </span>

          <h1>
            The environmental impact
            <br />
            of <span>scrap tyres.</span>
          </h1>

          <p>
            Every end-of-life tyre holds materials with the potential for
            another purpose. We believe responsible recovery is an important
            step towards a more circular future.
          </p>

          <a href="#environment-story" className="environment-primary-link">
            Discover Our Approach <ArrowUpRight size={18} />
          </a>
        </div>

        <div className="environment-hero-bottom">
          <span>PEOPLE</span>
          <span>PLANET</span>
          <span>RESPONSIBLE PROGRESS</span>
        </div>
      </section>

      {/* INTRODUCTION */}
      <section
        className="environment-intro environment-container"
        id="environment-story"
      >
        <div className="environment-intro-label">
          <span className="environment-dot" />
          WHY IT MATTERS
        </div>

        <div className="environment-intro-content">
          <h2>
            Waste is not always
            <br />
            the end of the story.
          </h2>

          <p>
            Scrap tyres are a significant waste-management challenge. When
            discarded without proper management, they can occupy valuable
            land, create fire hazards and contribute to environmental
            problems.
          </p>

          <p>
            But tyres also contain materials that can be recovered and put
            back to productive use. Through recycling, we can help reduce
            waste and support a more resource-conscious future.
          </p>
        </div>
      </section>

      {/* ENVIRONMENTAL CHALLENGES */}
      <section className="environment-challenges">
        <div className="environment-container">
          <div className="environment-section-heading">
            <div>
              <span className="environment-eyebrow green-eyebrow">
                THE CHALLENGE
              </span>
              <h2>
                The impact of
                <br />
                discarded tyres.
              </h2>
            </div>

            <p>
              Improperly managed scrap tyres can create environmental and
              public-safety concerns. Responsible collection and recovery
              matter.
            </p>
          </div>

          <div className="environment-challenge-grid">
            {challenges.map((item) => {
              const Icon = item.icon;

              return (
                <article className="environment-challenge-card" key={item.number}>
                  <div className="environment-card-top">
                    <span>{item.number}</span>
                    <Icon size={27} strokeWidth={1.5} />
                  </div>

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* RECOVERY PROCESS */}


      {/* COMMITMENTS */}
      <section className="environment-commitments">
        <div className="environment-container">
          <div className="environment-section-heading">
            <div>
              <span className="environment-eyebrow green-eyebrow">
                THE LESCA APPROACH
              </span>
              <h2>
                Responsibility in
                <br />
                every resource.
              </h2>
            </div>

            <p>
              Our environmental direction is guided by the value of recovered
              materials and a more responsible approach to resources.
            </p>
          </div>

          <div className="environment-commitment-grid">
            {commitments.map((item, index) => {
              const Icon = item.icon;

              return (
                <article className="environment-commitment-card" key={item.title}>
                  <span className="environment-commitment-number">
                    0{index + 1}
                  </span>

                  <Icon size={30} strokeWidth={1.5} />

                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="environment-cta">
        <div className="environment-container environment-cta-content">
          <div>
            <span className="environment-eyebrow">
              LET'S MOVE FORWARD
            </span>

            <h2>
              Better resources.
              <br />
              Better possibilities.
            </h2>

            <p>
              Connect with LESCA to explore our recycled materials and
              potential applications.
            </p>
          </div>

          <Link to="/contact" className="environment-cta-button">
            Get In Touch <ArrowUpRight size={19} />
          </Link>
        </div>
      </section>

    </main>
  );
}
