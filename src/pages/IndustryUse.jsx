
import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight, Factory, Recycle } from "lucide-react";
import { PageHero, CTA } from "../components/Sections";

const IndustryUse = () => {
  return (
    <>
      <PageHero
        title="Industry Uses"
        subtitle="Discover the many applications of whole tyre reclaim rubber across manufacturing and industry."
        image="/images/industry/industry-uses-hero.jpg"
      />

      
<section className="industry-intro">
  <div className="container">
    <div className="industry-intro-card">
      <div className="industry-intro-image">
        <img
          src="/images/industry/reclaimed-rubber-material.jpg"
          alt="Reclaimed rubber material"
        />
        <span className="industry-image-label">SUSTAINABLE MATERIALS</span>
      </div>

      <div className="industry-intro-content">
        <span className="industry-kicker">APPLICATION POSSIBILITIES</span>
        <h2>Giving Reclaimed Rubber a New Purpose.</h2>
        <p>
          Whole tyre reclaim rubber can be used in a variety of rubber
          manufacturing applications. Depending on the grade and
          requirements of the finished product, it serves industries
          producing tyres, hoses, footwear, molded goods and more.
        </p>

        <div className="industry-intro-points">
          <div>
            <Recycle />
            <span>
              <strong>Resource Recovery</strong>
              <small>Supporting material reuse</small>
            </span>
          </div>
          <div>
            <Factory />
            <span>
              <strong>Industrial Applications</strong>
              <small>Versatile manufacturing uses</small>
            </span>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section className="industry-grades">
  <div className="container">

    <div className="industry-section-heading">
      <span className="industry-kicker">OUR RUBBER GRADES</span>
      <h2>Applications Across Industries.</h2>
      <p>
        Explore the applications associated with each grade of
        whole tyre reclaim rubber.
      </p>
    </div>

    <div className="industry-grade-grid">

      <article className="industry-grade-card">
        <div className="industry-grade-image">
          <img
            src="/images/industry/super-fine-applications.jpg"
            alt="Rubber extrusions, molded components and industrial rubber products"
          />
          <span className="industry-image-label">GRADE 01</span>
        </div>
        <div className="industry-grade-content">
          <span className="industry-kicker">PRECISION APPLICATIONS</span>
          <h3>Super Fine Grade</h3>
          <p>
            Suitable for applications requiring fine-grade reclaim
            rubber in manufacturing and rubber processing.
          </p>
          <h4>Applications</h4>
          <ul>
            <li>Adhesives</li>
            <li>Extruded articles</li>
            <li>Quality molded goods</li>
            <li>Calendered products</li>
          </ul>
        </div>
      </article>

      <article className="industry-grade-card">
        <div className="industry-grade-image">
          <img
            src="/images/industry/fine-grade-applications.jpg"
            alt="Tyres, rubber hoses and conveyor belt products"
          />
          <span className="industry-image-label">GRADE 02</span>
        </div>
        <div className="industry-grade-content">
          <span className="industry-kicker">TYRE & INDUSTRIAL PRODUCTS</span>
          <h3>Fine Grade</h3>
          <p>
            Used in the production of various tyre and industrial
            rubber products.
          </p>
          <h4>Applications</h4>
          <ul>
            <li>Tyres</li>
            <li>Hoses</li>
            <li>Quality molded goods</li>
            <li>Conveyor belts</li>
          </ul>
        </div>
      </article>

      <article className="industry-grade-card">
        <div className="industry-grade-image">
          <img
            src="/images/industry/medium-grade-applications.jpg"
            alt="Bicycle tyres, footwear soles, rubber sheets and battery containers"
          />
          <span className="industry-image-label">GRADE 03</span>
        </div>
        <div className="industry-grade-content">
          <span className="industry-kicker">MOULDED & GENERAL PRODUCTS</span>
          <h3>Medium Grade</h3>
          <p>
            Applied in the manufacture of footwear and several
            everyday and industrial rubber products.
          </p>
          <h4>Applications</h4>
          <ul>
            <li>Bicycle tyres</li>
            <li>Footwear soles</li>
            <li>Tyre flaps</li>
            <li>Rubber sheets</li>
            <li>Battery containers</li>
          </ul>
        </div>
      </article>

      <article className="industry-grade-card">
        <div className="industry-grade-image">
          <img
            src="/images/industry/crumb-rubber-applications.jpg"
            alt="Crumb rubber used in rubber compounding and road construction"
          />
          <span className="industry-image-label">GRADE 04</span>
        </div>
        <div className="industry-grade-content">
          <span className="industry-kicker">COMPOUNDING & INFRASTRUCTURE</span>
          <h3>Crumb Rubber</h3>
          <p>
            Crumb rubber can be used in rubber compounding and
            selected road construction applications.
          </p>
          <h4>Applications</h4>
          <ul>
            <li>Compounding of various rubber products</li>
            <li>Construction of roads</li>
          </ul>
        </div>
      </article>

    </div>
  </div>
</section>

      <section className="industry-bottom">
        <div className="container industry-bottom-inner">
          <div>
            <span className="industry-kicker">FIND THE RIGHT GRADE</span>
            <h2>Explore the Possibilities of Reclaimed Rubber.</h2>
            <p>
              Looking for reclaim rubber for your manufacturing
              requirements? Get in touch with our team.
            </p>
            <Link to="/contact" className="industry-contact-link">
              Discuss Your Requirements <ArrowUpRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
};

export default IndustryUse;
