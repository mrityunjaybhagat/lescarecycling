import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

import { PageHero, CTA } from "../components/Sections";
import { products } from "../data";

const aboutImg = "/images/industry/reclaimed-rubber-material.jpg";

const productImages = {
  "crumb-rubber": "/images/products/crumb.webp",
  "steel-wire": "/images/products/steel.webp",
  "textile-fibre": "/images/products/fibre.webp",
};

export default function AboutPage() {
  return (
    <>
      {/* HERO */}
      <PageHero
        kicker="ABOUT LESCA INTERNATIONAL"
        title={
          <>
            Quality Materials.
            <br />
            <em>Responsible Manufacturing.</em>
          </>
        }
        copy="Reclaimed rubber and recovered industrial materials for diverse manufacturing and industrial applications."
        image={aboutImg}
      />

      {/* WHO WE ARE */}
      <section className="content-split container">

        <div>
          <span className="eyebrow">WHO WE ARE</span>

          <h2>
            Quality is at the heart of{" "}
            <em>everything we do.</em>
          </h2>
        </div>

        <div>
          <p>
            At LESCA INTERNATIONAL, quality, productivity and
            responsible industrial practices go hand in hand.
            Based in Khalapur, Raigad, Maharashtra, we specialise
            in reclaimed rubber and recovered industrial materials,
            catering to the diverse requirements of the rubber
            and manufacturing industries.
          </p>

          <p>
            Our product portfolio includes Super Fine Grade,
            Fine Grade, Medium Grade, Crumb Rubber, recovered
            steel wire and textile fibre. We focus on material
            consistency, product suitability and customer
            requirements to deliver reliable and cost-effective
            industrial material solutions.
          </p>

          <p>
            We believe that industrial growth and environmental
            responsibility can work together. Through continuous
            improvement and responsible resource utilisation,
            we aim to create value for our customers while
            contributing towards a more sustainable industrial
            future.
          </p>

          <p>
            Our business philosophy is centred on quality,
            dependable service and building long-term
            relationships with our customers and business partners.
          </p>

          <Link to="/vision-mission" className="under-link">
            Our Vision & Mission <ArrowUpRight size={16} />
          </Link>
        </div>

      </section>

      {/* OUR PRODUCT PORTFOLIO */}
      <section className="products-section">
        <div className="container">

          <div className="section-heading">
            <span className="eyebrow">OUR PRODUCT PORTFOLIO</span>

            <h2>
              Materials for <em>modern industries.</em>
            </h2>

            <p>
              Our product range serves diverse industrial
              applications, with material grades and specifications
              suited to different customer requirements.
            </p>
          </div>

          <div className="about-materials">
            {products.map((p) => (
              <Link
                to={"/products/" + p.slug}
                key={p.slug}
              >
                <img
                  src={productImages[p.slug] || p.image}
                  alt={p.title}
                  loading="lazy"
                />

                <span>
                  <b>{p.title}</b>
                  <em>{p.description}</em>
                </span>
              </Link>
            ))}
          </div>

          <div className="all-products">
            <Link to="/products" className="under-link">
              Explore our products <ArrowUpRight size={16} />
            </Link>
          </div>

        </div>
      </section>

      {/* OUR CORE VALUES */}
      <section className="values-section">
        <div className="container">

          <div className="section-heading">
            <span className="eyebrow">OUR PHILOSOPHY</span>

            <h2>
              Our <em>Core Values.</em>
            </h2>
          </div>

          <div className="three-values">

            <div>
              <h3>Quality & Consistency</h3>

              <p>
                Delivering materials with a focus on quality,
                consistency and suitability for industrial
                applications.
              </p>
            </div>

            <div>
              <h3>Continuous Improvement</h3>

              <p>
                Encouraging innovation, operational efficiency
                and responsible utilisation of resources.
              </p>
            </div>

            <div>
              <h3>Customer Relationships</h3>

              <p>
                Building lasting business relationships through
                dependable products, clear communication
                and customer-focused service.
              </p>
            </div>

          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}