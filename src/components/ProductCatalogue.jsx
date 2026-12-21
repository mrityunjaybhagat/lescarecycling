import React from "react";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function ProductCatalogue() {
  return (
    <section className="products-section">
      <div className="container">

        <div className="section-heading">
          <span className="eyebrow">Our Products</span>
          <h2>Premium Recycled Materials</h2>
        </div>

        <div className="products">

          <article className="product">
            <img
              src="/images/products/powder.webp"
              alt="Super Fine Grade"
              loading="lazy"
            />
            <div className="product-body">
              <h3>Super Fine Grade</h3>
              <p>
                Reclaimed rubber for adhesives, extruded articles
                and quality moulded products.
              </p>
              <Link to="/rubber#super-fine">
                View details <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>

          <article className="product">
            <img
              src="/images/products/granules.webp"
              alt="Fine Grade"
              loading="lazy"
            />
            <div className="product-body">
              <h3>Fine Grade</h3>
              <p>
                Reclaimed rubber for tyres, hoses,
                conveyor belts and moulded products.
              </p>
              <Link to="/rubber#fine">
                View details <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>

          <article className="product">
            <img
              src="/images/industry/reclaimed-rubber-material.jpg"
              alt="Medium Grade"
              loading="lazy"
            />
            <div className="product-body">
              <h3>Medium Grade</h3>
              <p>
                Reclaimed rubber for footwear soles,
                rubber sheets and industrial applications.
              </p>
              <Link to="/rubber#medium">
                View details <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>

          <article className="product">
            <img
              src="/images/products/crumb.webp"
              alt="Crumb Rubber"
              loading="lazy"
            />
            <div className="product-body">
              <h3>Crumb Rubber</h3>
              <p>
                Recycled rubber particles for rubber compounding,
                road construction and industrial uses.
              </p>
              <Link to="/rubber#crumb">
                View details <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>

          <article className="product">
            <img
              src="/images/products/steel.webp"
              alt="Recovered Steel Wire"
              loading="lazy"
            />
            <div className="product-body">
              <h3>Recovered Steel Wire</h3>
              <p>
                Steel recovered from end-of-life tyres
                for metal recycling and industrial reuse.
              </p>
              <Link to="/products/steel-wire">
                View details <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>

          <article className="product">
            <img
              src="/images/products/fibre.webp"
              alt="Textile Fibre"
              loading="lazy"
            />
            <div className="product-body">
              <h3>Textile Fibre</h3>
              <p>
                Recovered textile material for fibrous fillers,
                insulation and other industrial applications.
              </p>
              <Link to="/products/textile-fibre">
                View details <ArrowUpRight size={18} />
              </Link>
            </div>
          </article>

        </div>
      </div>
    </section>
  );
}