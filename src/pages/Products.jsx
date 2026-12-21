import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { products } from "../data";
import { PageHero, CTA } from "../components/Sections";

export default function Products() {
  return (
    <>
      <PageHero
        kicker="OUR MATERIALS"
        title={
          <>
            Recovered materials.
            <br />
            <em>New possibilities.</em>
          </>
        }
        copy="Rubber, steel and textile fibre, recovered from end-of-life tyres and ready for a second life."
        image={products[0].image}
      />
      <section className="products-section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">WHAT WE SUPPLY</span>
            <h2>
              Three streams from <em>every tyre.</em>
            </h2>
            <p>
              Choose a material to see where it comes from, how it is
              recovered and what it is used for. Grades, sizes and packing are
              confirmed with you at enquiry.
            </p>
          </div>
          <div className="product-grid">
            {products.map((p, i) => (
              <Link to={"/products/" + p.slug} className="product-card" key={p.slug}>
                <div className="product-image">
                  <img src={p.image} alt={p.title} />
                  <span>0{i + 1}</span>
                  <b><ArrowUpRight /></b>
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
        </div>
      </section>
      <CTA />
    </>
  );
}
