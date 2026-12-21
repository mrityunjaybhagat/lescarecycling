import React, { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  ArrowUpRight,
  FlaskConical,
  Gauge,
  ChevronRight,
} from "lucide-react";

import { PageHero, CTA } from "../components/Sections";
import ProductCatalogue from "../components/ProductCatalogue";

export default function Rubber() {
  const grades = [
    { id: "super-fine", label: "Super Fine Grade" },
    { id: "fine", label: "Fine Grade" },
    { id: "medium", label: "Medium Grade" },
    { id: "crumb", label: "Crumb Rubber" },
  ];
  const [activeGrade, setActiveGrade] = useState("super-fine");
  const { hash } = useLocation();

  useEffect(() => {
    const id = hash.slice(1);
    if (["super-fine", "fine", "medium", "crumb"].includes(id)) {
      setActiveGrade(id);
    }
  }, [hash]);

  function handleTabKey(event, index) {
    let next;
    if (["ArrowDown", "ArrowRight"].includes(event.key)) next = (index + 1) % grades.length;
    else if (["ArrowUp", "ArrowLeft"].includes(event.key)) next = (index + grades.length - 1) % grades.length;
    else if (event.key === "Home") next = 0;
    else if (event.key === "End") next = grades.length - 1;
    else return;
    event.preventDefault();
    setActiveGrade(grades[next].id);
    document.getElementById(`tab-${grades[next].id}`)?.focus();
  }

  return (
    <>
      <PageHero
        kicker="Our Products"
        title="Whole Tyre Reclaim Rubber"
        copy="Quality reclaim rubber produced from carefully selected scrap whole tyres for diverse industrial and rubber manufacturing applications."
        image="/images/industry/reclaimed-rubber-material.jpg"
      />

      {/* Introduction and Recommended Usage */}
      <section className="rubber-overview">
        <div className="container">
          <div className="rubber-overview-content">
            <div className="rubber-source">
              <span className="eyebrow">Whole Tyre Reclaim Rubber</span>
              <h2>Quality Begins With Quality Material</h2>

              <h3>Source</h3>
              <p>
                Product quality is usually predefined during the phase of
                careful and smart purchasing. Our Whole Tyre Reclaim Rubber
                range is produced from scrap whole tyres, with quality raw
                material selection playing an important role in the finished
                product.
              </p>

              <h3>Advantages</h3>
              <ul className="rubber-advantages-list">
                <li>Faster mixing cycle.</li>
                <li>Improved die swell.</li>
                <li>
                  Reduced electrical power consumption through compound
                  behaviour and faster mixing cycles.
                </li>
                <li>
                  Practically no reduction in hot-air ageing properties.
                </li>
              </ul>

              <Link to="/contact" className="under-link">
                Discuss Your Requirements <ArrowUpRight size={17} />
              </Link>
            </div>

            <div className="rubber-recommendation">
              <h3>Recommended Usage</h3>
              <p>
                Recommended usage expressed in PHR (Parts per Hundred Rubber).
              </p>

              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr>
                      <th>Application</th>
                      <th>Recommended PHR</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr><td>Auto Tyres</td><td>10</td></tr>
                    <tr><td>Cycle Tyres</td><td>40</td></tr>
                    <tr><td>Tread Rubber</td><td>20</td></tr>
                    <tr><td>Molded Goods</td><td>40</td></tr>
                    <tr><td>Footwear</td><td>30</td></tr>
                    <tr><td>Matting</td><td>60</td></tr>
                    <tr><td>Conveyor Belts</td><td>30</td></tr>
                    <tr><td>Battery Containers</td><td>80</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="rubber-grades">
        <div className="container">
          <div className="eyebrow">Product Grades</div>
          <h2>Explore our rubber grades.</h2>
          <div className="rubber-tabs-layout">
            <div className="rubber-tabs" role="tablist" aria-label="Rubber grades">
              {grades.map((grade, index) => (
                <button
                  key={grade.id}
                  id={`tab-${grade.id}`}
                  type="button"
                  role="tab"
                  aria-selected={activeGrade === grade.id}
                  aria-controls={grade.id}
                  tabIndex={activeGrade === grade.id ? 0 : -1}
                  onClick={() => setActiveGrade(grade.id)}
                  onKeyDown={(event) => handleTabKey(event, index)}
                >
                  {grade.label}<ChevronRight size={17} />
                </button>
              ))}
            </div>
            <div className="rubber-tab-content">
      {/* Super Fine Grade */}
      <section className="rubber-grade-section" id="super-fine" role="tabpanel" aria-labelledby="tab-super-fine" hidden={activeGrade !== "super-fine"}>
        <div className="container">
          <div className="rubber-grade-intro">
            <img
              src="/images/industry/super-fine-applications.jpg"
              alt="Super Fine Grade Reclaim Rubber"
            />

            <div className="rubber-grade-info">
              <h2>Super Fine Grade</h2>
              <h3>Applications</h3>
              <ul className="rubber-application-list">
                <li>Adhesives</li>
                <li>Extruded articles</li>
                <li>Quality molded goods</li>
                <li>Calendered products</li>
              </ul>
            </div>
          </div>

          <div className="rubber-grade-tables">
            <div className="rubber-spec-group">
              <h3><FlaskConical size={19} /> Chemical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Ash Content (%)</td><td>ASTM D297-18</td><td>10 ± 2</td></tr>
                    <tr><td>Carbon Black (%)</td><td>ASTM E1131</td><td>25 ± 2</td></tr>
                    <tr><td>Acetone Extract (%)</td><td>ASTM D297-18</td><td>14 ± 2</td></tr>
                    <tr><td>RHC (%)</td><td>ASTM E1131</td><td>50 Min</td></tr>
                    <tr><td>Volatile Matter</td><td>—</td><td>1% Max</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rubber-spec-group">
              <h3><Gauge size={19} /> Physical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Specific Gravity (gm/cc)</td><td>ASTM D297-18</td><td>1.14 ± 0.03</td></tr>
                    <tr><td>Tensile Strength (kg/cm²)</td><td>ASTM D412</td><td>60 Min</td></tr>
                    <tr><td>Elongation at Break (%)</td><td>ASTM D412</td><td>250 Min</td></tr>
                    <tr><td>Hardness at Shore A</td><td>ASTM 2240</td><td>57 ± 5</td></tr>
                    <tr><td>Mooney Viscosity ML (1+4) @100°C</td><td>ASTM D1646</td><td>40–60</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Fine Grade */}
      <section className="rubber-grade-section" id="fine" role="tabpanel" aria-labelledby="tab-fine" hidden={activeGrade !== "fine"}>
        <div className="container">
          <div className="rubber-grade-intro">
            <img
              src="/images/industry/fine-grade-applications.jpg"
              alt="Fine Grade Reclaim Rubber"
            />

            <div className="rubber-grade-info">
              <h2>Fine Grade</h2>
              <h3>Applications</h3>
              <ul className="rubber-application-list">
                <li>Tyres</li>
                <li>Hoses</li>
                <li>Quality molded goods</li>
                <li>Conveyor belts</li>
              </ul>
            </div>
          </div>

          <div className="rubber-grade-tables">
            <div className="rubber-spec-group">
              <h3><FlaskConical size={19} /> Chemical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Ash Content (%)</td><td>ASTM D297-18</td><td>10 ± 2</td></tr>
                    <tr><td>Carbon Black (%)</td><td>ASTM E1131</td><td>25 ± 2</td></tr>
                    <tr><td>Acetone Extract (%)</td><td>ASTM D297-18</td><td>14 ± 2</td></tr>
                    <tr><td>RHC (%)</td><td>ASTM E1131</td><td>50 Min</td></tr>
                    <tr><td>Volatile Matter</td><td>—</td><td>1% Max</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rubber-spec-group">
              <h3><Gauge size={19} /> Physical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Specific Gravity (gm/cc)</td><td>ASTM D297-18</td><td>1.14 ± 0.03</td></tr>
                    <tr><td>Tensile Strength (kg/cm²)</td><td>ASTM D412</td><td>55 Min</td></tr>
                    <tr><td>Elongation at Break (%)</td><td>ASTM D412</td><td>230 Min</td></tr>
                    <tr><td>Hardness at Shore A</td><td>ASTM 2240</td><td>57 ± 5</td></tr>
                    <tr><td>Mooney Viscosity ML (1+4) @100°C</td><td>ASTM D1646</td><td>40–60</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Medium Grade */}
      <section className="rubber-grade-section" id="medium" role="tabpanel" aria-labelledby="tab-medium" hidden={activeGrade !== "medium"}>
        <div className="container">
          <div className="rubber-grade-intro">
            <img
              src="/images/industry/medium-grade-applications.jpg"
              alt="Medium Grade Reclaim Rubber"
            />

            <div className="rubber-grade-info">
              <h2>Medium Grade</h2>
              <h3>Applications</h3>
              <ul className="rubber-application-list">
                <li>Bicycle tyres</li>
                <li>Footwear soles</li>
                <li>Tyre flaps</li>
                <li>Rubber sheets</li>
                <li>Battery containers</li>
              </ul>
            </div>
          </div>

          <div className="rubber-grade-tables">
            <div className="rubber-spec-group">
              <h3><FlaskConical size={19} /> Chemical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Ash Content (%)</td><td>ASTM D297-18</td><td>7 ± 2</td></tr>
                    <tr><td>Carbon Black (%)</td><td>ASTM E1131</td><td>27 ± 2</td></tr>
                    <tr><td>Acetone Extract (%)</td><td>ASTM D297-18</td><td>6 ± 2</td></tr>
                    <tr><td>RHC (%)</td><td>ASTM E1131</td><td>55 Min</td></tr>
                    <tr><td>Volatile Matter</td><td>—</td><td>1% Max</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rubber-spec-group">
              <h3><Gauge size={19} /> Physical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Specific Gravity</td><td>ASTM D297-18</td><td>1 Max*</td></tr>
                  </tbody>
                </table>
              </div>
              <p className="rubber-spec-note">
                *Only this physical index value was available in the supplied specification.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Crumb Rubber */}
      <section className="rubber-grade-section" id="crumb" role="tabpanel" aria-labelledby="tab-crumb" hidden={activeGrade !== "crumb"}>
        <div className="container">
          <div className="rubber-grade-intro">
            <img
              src="/images/products/crumb.webp"
              alt="Crumb Rubber granules"
            />

            <div className="rubber-grade-info">
              <h2>Crumb Rubber</h2>
              <h3>Applications</h3>
              <ul className="rubber-application-list">
                <li>Compounding for various rubber products</li>
                <li>Road construction</li>
              </ul>
            </div>
          </div>

          <div className="rubber-grade-tables">
            <div className="rubber-spec-group">
              <h3><FlaskConical size={19} /> Chemical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Ash Content (%)</td><td>ASTM D297-18</td><td>10 ± 2</td></tr>
                    <tr><td>Carbon Black (%)</td><td>ASTM E1131</td><td>25 ± 2</td></tr>
                    <tr><td>Acetone Extract (%)</td><td>ASTM D297-18</td><td>14 ± 2</td></tr>
                    <tr><td>RHC (%)</td><td>ASTM E1131</td><td>50 Min</td></tr>
                    <tr><td>Volatile Matter</td><td>—</td><td>1% Max</td></tr>
                  </tbody>
                </table>
              </div>
            </div>

            <div className="rubber-spec-group">
              <h3><Gauge size={19} /> Physical Index</h3>
              <div className="rubber-table-wrap">
                <table className="rubber-spec-table">
                  <thead>
                    <tr><th>Test Name</th><th>Test Method</th><th>Content</th></tr>
                  </thead>
                  <tbody>
                    <tr><td>Specific Gravity (gm/cc)</td><td>ASTM D297-18</td><td>1.14 ± 0.03</td></tr>
                    <tr><td>Tensile Strength (kg/cm²)</td><td>ASTM D412</td><td>45 Min</td></tr>
                    <tr><td>Elongation at Break (%)</td><td>ASTM D412</td><td>210 Min</td></tr>
                    <tr><td>Hardness at Shore A</td><td>ASTM 2240</td><td>57 ± 5</td></tr>
                    <tr><td>Mooney Viscosity ML (1+4) @100°C</td><td>ASTM D1646</td><td>40–60</td></tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </section>

            </div>
          </div>
        </div>
      </section>

      <ProductCatalogue />

      <CTA />
    </>
  );
}
