import React from "react";
import { PageHero } from "../components/Sections";

export default function QualityStatement() {
  return (
    <>
      <PageHero
        kicker="QUALITY STATEMENT"
        title={
          <>
            Commitment to Quality.
            <br />
            <em>Built on Trust.</em>
          </>
        }
        copy="Delivering reliable industrial materials through a consistent focus on quality, customer requirements and continuous improvement."
        image="/images/industry/reclaimed-rubber-material.jpg"
      />

      <section className="corporate-content container">

        {/* QUALITY STATEMENT */}
        <div className="corporate-section">
          <h2>Our Quality Statement</h2>

          <p className="corporate-lead">
            At LESCA INTERNATIONAL, quality is fundamental
            to our business philosophy and our relationship
            with every customer.
          </p>

          <p>
            We are committed to supplying reliable reclaimed
            rubber and recovered industrial materials that
            meet the diverse requirements of the rubber and
            manufacturing industries.
          </p>

          <p>
            Our approach to quality begins with careful material
            selection and extends to processing, material
            specifications, packaging and supply. We recognise
            that consistency and suitability are essential
            considerations for our customers and their
            industrial applications.
          </p>

          <p>
            By understanding customer requirements and focusing
            on continuous improvement, we strive to deliver
            dependable and cost-effective material solutions
            while building sustainable, long-term business
            relationships.
          </p>
        </div>

        {/* QUALITY OBJECTIVES */}
        <div className="corporate-section">
          <h2>Our Quality Objectives</h2>

          <p>
            Our commitment to quality is guided by the following
            principles:
          </p>

          <ul>
            <li>
              Giving importance to raw material quality
              and selection.
            </li>

            <li>
              Maintaining a consistent focus on product
              specifications and material suitability.
            </li>

            <li>
              Understanding and responding to individual
              customer requirements.
            </li>

            <li>
              Encouraging continuous improvement in
              processing techniques and operational efficiency.
            </li>

            <li>
              Providing clear and reliable product information
              to customers and business partners.
            </li>

            <li>
              Promoting responsible utilisation of resources
              and sustainable industrial practices.
            </li>
          </ul>
        </div>

        {/* TRANSPARENCY AND RESPONSIBILITY */}
        <div className="corporate-section">
          <h2>Transparency & Responsibility</h2>

          <p>
            We believe that transparency throughout the supply
            chain plays an important role in establishing
            confidence between suppliers, manufacturers and
            end users.
          </p>

          <p>
            Clear communication regarding material properties,
            specifications, intended applications and handling
            requirements helps customers make informed
            decisions when selecting industrial raw materials.
          </p>

          <ul>
            <li>
              Communicating relevant material specifications
              and product characteristics.
            </li>

            <li>
              Understanding the intended applications and
              requirements of our customers.
            </li>

            <li>
              Encouraging responsible material handling
              and storage practices.
            </li>

            <li>
              Maintaining clear communication throughout
              the business relationship.
            </li>

            <li>
              Supporting customers in selecting materials
              appropriate to their intended applications.
            </li>
          </ul>
        </div>

        {/* CONTINUOUS IMPROVEMENT */}
        <div className="corporate-section">
          <h2>Continuous Improvement</h2>

          <p>
            Quality is an ongoing commitment rather than
            a one-time achievement. At LESCA INTERNATIONAL,
            we believe that continuous improvement is essential
            to delivering better material solutions and
            strengthening our industrial competitiveness.
          </p>

          <p>
            By balancing operational efficiency, customer
            satisfaction and environmental responsibility,
            we aim to create lasting value for our customers,
            business partners and other stakeholders.
          </p>

          <p className="corporate-lead">
            We believe in delivering more than quality materials —
            we believe in building trust that lasts.
          </p>
        </div>

      </section>
    </>
  );
}