import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="not-found-section">
      <div className="container not-found-content">

        <div className="not-found-code">404</div>

        <span className="eyebrow">
          <i /> PAGE NOT FOUND
        </span>

        <h1>Sorry, this page is unavailable.</h1>

        <p>
          The page you are looking for may have been moved,
          removed or is temporarily unavailable.
        </p>

        <div className="not-found-actions">
          <Link to="/" className="button button-green">
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <Link to="/contact" className="under-link">
            Contact Us <ArrowUpRight size={16} />
          </Link>
        </div>

      </div>
    </section>
  );
}