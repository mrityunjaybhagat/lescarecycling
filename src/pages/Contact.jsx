import React from "react";
import { PageHero } from "../components/Sections";
import { company } from "../data";
import { MapPin, Mail, ArrowUpRight } from "lucide-react";

const contactImg = "/images/industry/industry-uses-hero.jpg";

export default function ContactPage() {
  const handleSubmit = (e) => {
    e.preventDefault();

    const d = new FormData(e.currentTarget);

    const subject = encodeURIComponent("Website enquiry — " + d.get("name"));

    const body = encodeURIComponent(
      "Name: " + d.get("name") +
      "\nCompany: " + d.get("company") +
      "\nEmail: " + d.get("email") +
      "\nPhone: " + d.get("phone") +
      "\nEnquiry: " + d.get("message")
    );

    window.location.href =
      "mailto:" + company.email + "?subject=" + subject + "&body=" + body;
  };

  return (
    <>
      <PageHero
        kicker="CONTACT LESCA"
        title={<>Let's talk about<br /><em>what comes next.</em></>}
        copy="Looking for crumb rubber, recovered steel wire or textile fibre? Send us your requirement and we will come back to you."
        image={contactImg}
      />

      <section className="contact-section container">
        <div className="contact-info">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Tell us what<br />you <em>need.</em></h2>
          <p>Whether you want a quote, a sample or just more information about our materials, send us a message.</p>

          <div className="enquiry-checklist">
            <b>It helps if you mention</b>
            <ul>
              <li>Which material you are interested in</li>
              <li>Approximate quantity you need</li>
              <li>Particle size or grade, if you know it</li>
              <li>Where it needs to be delivered</li>
            </ul>
          </div>

          <div className="contact-detail">
            <MapPin />
            <span>
              <b>Unit Address</b>
              {company.address}
            </span>
          </div>

          <a className="contact-detail" href={"mailto:" + company.email}>
            <Mail />
            <span>
              <b>Email</b>
              {company.email}
            </span>
          </a>
        </div>

        <form className="enquiry-form" onSubmit={handleSubmit}>
          <span className="eyebrow">ENQUIRY FORM</span>

          <div className="form-row">
            <label>Your name<input name="name" required placeholder="Full name" /></label>
            <label>Company<input name="company" placeholder="Company name" /></label>
          </div>

          <div className="form-row">
            <label>Email address<input name="email" type="email" required placeholder="you@company.com" /></label>
            <label>Phone number<input name="phone" placeholder="+91" /></label>
          </div>

          <label>
            Your requirement
            <textarea name="message" rows="5" required placeholder="Material, quantity, delivery location and anything else we should know" />
          </label>

          <button className="button button-green" type="submit">
            Send enquiry <ArrowUpRight size={16} />
          </button>

          <small className="form-note">
            This form opens your email application with the enquiry details.
            A server-side form can be connected before launch.
          </small>
        </form>
      </section>
      <section className="products-section">
        <div className="container">
          <div className="section-heading"><span className="eyebrow">INTERNATIONAL ENQUIRIES</span><h2>Connecting India with <em>global industry.</em></h2><p>Contact us to discuss material requirements and delivery destinations.</p></div>
          <img className="global-network" src="/images/global-network.svg" alt="Illustrative international business connections from India" />
        </div>
      </section>
    </>
  );
}