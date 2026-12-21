import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { PageHero, CTA } from "../components/Sections";
import ProductCatalogue from "../components/ProductCatalogue";
import { products } from "../data";

const steel = products.find((p) => p.slug === "steel-wire");

export default function SteelWire() {
  return (
    <>
      <PageHero
        kicker="RECOVERED INDUSTRIAL MATERIALS"
        title={
          <>
            Recovered <em>Steel Wire.</em>
          </>
        }
        copy="Recovered ferrous material for steel recycling, metal processing and industrial applications."
        image={steel.heroImage || steel.image}
      />

      {/* PRODUCT OVERVIEW */}
      <section className="intro-section container">
        <div className="intro-copy">
          <span className="eyebrow">PRODUCT OVERVIEW</span>

          <h2>
            Recovering steel.
            <br />
            <em>Preserving its value.</em>
          </h2>

          <p>
            Steel wire is an important material recovered during
            the recycling of end-of-life tyres. Used as a
            reinforcing component in tyre construction, steel
            provides structural strength, stability and durability.
          </p>

          <p>
            During tyre recycling, the steel wire is separated
            from the rubber and textile components through
            mechanical processing and magnetic separation.
            The recovered material can then be returned to the
            metal recycling industry as a secondary raw material.
          </p>

          <p>
            LESCA INTERNATIONAL supplies recovered steel wire
            for metal recyclers, steel manufacturers and
            industrial businesses, with a focus on material
            suitability and customer requirements.
          </p>

          <Link to="/contact" className="under-link">
            Enquire about steel wire
            <ArrowUpRight size={16} />
          </Link>
        </div>

        <div className="intro-photo">
          <img
            src={steel.transformationImage}
            alt="Transformation of end-of-life tyres into recovered steel wire"
            loading="lazy"
          />
        </div>
      </section>

      {/* PRODUCT INFORMATION */}
      <section className="corporate-content container">

        <article className="corporate-section">
          <span className="eyebrow">MATERIAL CHARACTERISTICS</span>

          <h2>
            A valuable <em>secondary raw material.</em>
          </h2>

          <p>
            The steel used in tyre reinforcement is designed
            to withstand demanding mechanical conditions.
            Once recovered, it retains value as a ferrous
            material that can be processed and recycled into
            new steel products.
          </p>

          <p>
            Recovered tyre steel typically consists of wires
            of varying lengths and thicknesses, depending
            on the original tyre construction and the
            recovery process.
          </p>

          <ul>
            <li>Magnetic ferrous material.</li>
            <li>Recoverable and recyclable steel content.</li>
            <li>Suitable for further metal processing.</li>
            <li>
              Potential substitute for certain grades of
              conventional steel scrap.
            </li>
            <li>
              Supports the continued circulation of
              industrial raw materials.
            </li>
          </ul>
        </article>

        {/* APPLICATIONS */}
        <article className="corporate-section">
          <span className="eyebrow">INDUSTRIAL APPLICATIONS</span>

          <h2>
            Supporting the <em>steel recycling industry.</em>
          </h2>

          <p>
            Recovered steel wire has a range of potential
            applications within the ferrous metal recycling
            and manufacturing industries.
          </p>

          <h3>Steel Mills and Foundries</h3>

          <p>
            Recovered steel may be used as part of the scrap
            feedstock for metal melting and steel production,
            subject to the receiving facility's material
            specifications and processing requirements.
          </p>

          <h3>Ferrous Metal Recycling</h3>

          <p>
            Metal recycling businesses can collect, segregate
            and further process recovered tyre steel for
            supply to suitable downstream industries.
          </p>

          <h3>Secondary Steel Production</h3>

          <p>
            Recycling recovered steel contributes to the
            availability of secondary raw materials and
            reduces dependence on newly extracted resources.
          </p>
        </article>

        {/* ENVIRONMENTAL VALUE */}
        <article className="corporate-section">
          <span className="eyebrow">RESPONSIBLE RESOURCE UTILISATION</span>

          <h2>
            Retaining value through <em>recycling.</em>
          </h2>

          <p>
            Recovering steel from end-of-life tyres prevents
            a valuable industrial material from being lost
            through disposal. Returning this material to the
            steel recycling chain helps conserve natural
            resources and supports more efficient material
            utilisation.
          </p>

          <p>
            At LESCA INTERNATIONAL, our approach to material
            recovery is focused on creating practical
            industrial value while contributing towards
            responsible resource management.
          </p>
        </article>

        {/* PRODUCT SUPPLY */}
        <article className="corporate-section">
          <span className="eyebrow">PRODUCT SUPPLY</span>

          <h2>
            Meeting your <em>material requirements.</em>
          </h2>

          <p>
            Material suitability depends on the intended
            application, processing conditions and individual
            customer specifications.
          </p>

          <p>
            Contact our team to discuss material characteristics,
            residual rubber content, packaging, quantities,
            availability and commercial requirements.
          </p>

          <Link to="/contact" className="under-link">
            Request product information
            <ArrowUpRight size={16} />
          </Link>
        </article>

      </section>

      <ProductCatalogue />

      <CTA />
    </>
  );
}