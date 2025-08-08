"use client";
import Link from "next/link";

export default function InsightsAnalyticsPage() {
  return (
    <div>
      {/* Header include — convert to component if modularized */}

      <section className="inner-banner analytics">
        <div className="container">
          <div className="title">
            <h2>Insights & Analytics</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      <section className="insights-section py-5">
        <div className="container">

          {/* Section Title */}
          <div className="row mb-5">
            <div className="col-12 text-center">
              <div className="insights-title-wrapper">
                <h2 className="insights-title">Insights & Analytics</h2>
              </div>
            </div>
          </div>

          {/* Main Description */}
          <div className="row align-items-center mb-5">
            <div className="col-md-5">
              <img src="asset/insights-hero.png" alt="Insights" className="img-fluid border-n" />
            </div>
            <div className="col-md-6">
              <h4 className="insights-subtitle">The Best Data-Driven Insights & Analytics with Skywalk Global Services</h4>
              <p className="insights-text">
                Unlock business growth with Skywalk Global’s Insights & Analytics Services. From Data Engineering &
                Warehousing to Predictive Analytics, we turn raw data into actionable intelligence.
              </p>
              <h5 className="insights-subsubtitle">Transforming Data into Actionable Intelligence</h5>
              <p className="insights-text">
                At Skywalk Global, we provide end-to-end data services that help organizations collect, store, analyze, and
                act on insights. Our services enable businesses to optimize processes, make informed decisions, and drive
                long-term growth.
              </p>
            </div>
          </div>

          <div className="cutm-line"></div>

          {/* Warehousing Section */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2">
              <h4 className="insights-subtitle">Data Engineering<br /> & Warehousing Services</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Multiple e-commerce clients faced challenges in managing fragmented data across various systems. The lack of
                a centralized repository resulted in reporting delays and inaccurate inventory tracking.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global implemented a cloud-based data warehousing system, consolidating data from various sources
                into a unified, secure platform. Automated data pipelines ensured real-time updates and improved data
                governance.
              </p>
            </div>
            <div className="col-md-6 order-md-2 order-1 text-center">
              <img src="asset/warehousing.jpg" alt="Warehousing" className="img-fluid rounded border-n" />
            </div>
          </div>

          {/* Value Delivered 1 */}
          <div className="row text-center">
            <div className="col-12 mb-4">
              <div className="insights-title-wrapper">
                <div className="wave-line"></div>
                <h4 className="insights-title">Value Delivered</h4>
                <div className="wave-line"></div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon6.png" alt="Decision Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">Enabled real-time decision making with structured, accessible data.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon7.png" alt="Reporting Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">Improved reporting accuracy, ensuring consistent and reliable insights.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon8.png" alt="Inventory Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">Enhanced inventory tracking, reducing inefficiencies in stock management.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Reporting Section */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2 text-center">
              <img src="asset/reporting-img.jpg" alt="Reporting" className="img-fluid rounded border-n" />
            </div>
            <div className="col-md-6 order-md-2 order-1">
              <h4 className="insights-subtitle">Business <br />Intelligence & Reporting</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Multiple healthcare providers struggled with slow reporting, leading to delays in patient care and
                regulatory compliance.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global deployed Microsoft Power BI dashboards, integrating data across
                multiple sources into a single, intuitive platform. Our team also trained staff to leverage real-time
                analytics.
              </p>
            </div>
          </div>

          {/* Value Delivered 2 */}
          <div className="row text-center">
            <div className="col-12 mb-4">
              <div className="insights-title-wrapper">
                <div className="wave-line"></div>
                <h4 className="insights-title">Value Delivered</h4>
                <div className="wave-line"></div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon6.png" alt="Decision Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">Accelerated executive decision-making with faster, more reliable reporting.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon9.png" alt="Reporting Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">Strengthened regulatory compliance through improved data accuracy.</p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon10.png" alt="Inventory Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">Enabled healthcare teams to enhance patient care with actionable insights.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="row service-btns">
            <div className="col-md-2 mx-auto">
              <Link href="#" className="bg-orange d-block text-center py-2 text-white rounded">Schedule Meet</Link>
            </div>
          </div>

        </div>
      </section>

      {/* Footer include — convert to component if modularized */}
    </div>
  );
}
