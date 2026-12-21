import React from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowUpRight, Recycle, Factory, Leaf, Check } from "lucide-react";
import { products } from "../data";
import { PageHero, CTA } from "../components/Sections";
import ProductCatalogue from "../components/ProductCatalogue";

export default function ProductDetail() {
  const { slug } = useParams();
  const p = products.find((x) => x.slug === slug);

  if (!p) return <ProductsNotFound />;

  const others = products.filter((x) => x.slug !== p.slug);

  return (
    <>
      <PageHero
        kicker={p.eyebrow}
        title={
          <>
            {p.title}
            <br />
            <em>Material recovery.</em>
          </>
        }
        copy={p.description}
        image={p.image}
      />

      {/* OVERVIEW */}
      <section>
        <div className="container content-split">
          <div>
            <span className="eyebrow">MATERIAL OVERVIEW</span>
            <h2>
              Useful materials begin with <em>careful recovery.</em>
            </h2>
          </div>
          <div>
            <p>{p.detail}</p>
            <p>
              For availability, grades, packaging and pricing, please get in
              touch with the LESCA INTERNATIONAL team.
            </p>
            <Link to="/contact" className="button button-green">
              Request product information <ArrowUpRight size={16} />
            </Link>
          </div>
        </div>
      </section>

      {/* TRANSFORMATION */}
      <section>
        <div className="container about-story">
          <div className="about-story-copy">
            <span className="eyebrow">FROM WASTE TO RESOURCE</span>
            <h2>
              From old tyre to <em>{p.title.toLowerCase()}.</em>
            </h2>
            <p>{p.process}</p>
            <Link to="/why-recycling#process" className="under-link">
              See the recovery process <ArrowUpRight size={16} />
            </Link>
          </div>

          <div className="about-story-image">
            <img
              src={p.transformationImage}
              alt={`Old tyres transformed into ${p.title}`}
              style={{ objectFit: "contain", background: "#f5f7f5" }}
            />
            <span>OLD TYRES → {p.title.toUpperCase()}</span>
          </div>
        </div>
      </section>

      {/* APPLICATIONS */}
      <section className="product-uses">
        <div className="container">
          <span className="eyebrow">WHERE IT CAN BE USED</span>
          <h2>Potential applications</h2>
          <ul>
            {p.applications.map((a) => (
              <li key={a}>
                <Check size={16} /> {a}
              </li>
            ))}
          </ul>
          <p className="application-note">
            Applications are illustrative. Suitability depends on the grade,
            specification and end-product requirements.
          </p>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      {/* <section>
        <div className="container three-values">
          <div>
            <Recycle />
            <h3>Resource Recovery</h3>
            <p>Useful materials recovered from end-of-life tyres.</p>
          </div>
          <div>
            <Factory />
            <h3>Industrial Applications</h3>
            <p>Recovered materials that can feed a range of industries.</p>
          </div>
          <div>
            <Leaf />
            <h3>Circular Economy</h3>
            <p>A more resource-conscious approach to materials.</p>
          </div>
        </div>
      </section> */}

      {/* OTHER MATERIALS */}
      <section className="other-materials">
        <div className="container">
          <span className="eyebrow">ALSO FROM THE TYRE</span>
          <div className="other-materials-grid">
            {others.map((o) => (
              <Link key={o.slug} to={"/products/" + o.slug}>
                <img src={o.transformationImage} alt="" />
                <span>
                  <b>{o.title}</b>
                  <small>
                    View material <ArrowUpRight size={13} />
                  </small>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>
          
      <ProductCatalogue/>    
      <CTA />
    </>
  );
}

function ProductsNotFound() {
  return (
    <section className="products-section">
      <div className="container">
        <h2>Product not found</h2>
        <Link to="/products" className="under-link">
          Back to Products <ArrowUpRight size={16} />
        </Link>
      </div>
    </section>
  );
}
