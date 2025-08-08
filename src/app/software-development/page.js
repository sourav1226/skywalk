"use client";

export default function SoftwareDevelopmentPage() {
  return (
    <>
      <section className="inner-banner soft">
        <div className="container">
          <div className="title">
            <h2>Software Development</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      <section className="insights-section py-5">
        <div className="container">
          {/* Title */}
          <div className="row mb-5">
            <div className="col-12 text-center">
              <div className="insights-title-wrapper">
                <h2 className="insights-title">Software Development</h2>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="row align-items-center mb-5">
            <div className="col-md-5">
              <img src="asset/Custom_Software.jpg" alt="Insights" className="img-fluid border-n" />
            </div>
            <div className="col-md-6">
              <h4 className="insights-subtitle">
                Custom Software Development & Enterprise Solutions by Skywalk Global
              </h4>
              <p className="insights-text">
                Drive innovation with Skywalk Global&#39;s custom software development services. We build tailored
                applications and enterprise solutions that streamline operations, enhance efficiency, and meet unique
                business needs.
              </p>
              <h5 className="insights-subsubtitle">
                Innovate, Develop, Deliver:
                <br />
                Custom Software Solutions
              </h5>
              <p className="insights-text">
                At Skywalk Global, we deliver cutting-edge software development services, empowering businesses with
                tailored applications to streamline processes, enhance efficiency, and achieve long-term success. Our
                solutions improve productivity, enhance decision-making, and ensure seamless operations through
                industry-leading technology implementations.
              </p>
            </div>
          </div>

          <div className="cutm-line" />

          {/* Use Case 1 */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2">
              <h4 className="insights-subtitle">Custom Software Development</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Many logistics companies require a tailored tracking and analytics solution to optimize delivery routes
                and minimize delays.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global developed a cloud-based custom software application with real-time tracking, automated
                reporting, and AI-driven route optimization.
              </p>
            </div>
            <div className="col-md-6 order-md-2 order-1 text-center">
              <img src="asset/sft.jpg" alt="Warehousing" className="img-fluid rounded border-n" />
            </div>
          </div>

          {/* Value Delivered 1 */}
          <div className="row text-center">
            <div className="col-12 mb-4">
              <div className="insights-title-wrapper">
                <div className="wave-line" />
                <h4 className="insights-title">Value Delivered</h4>
                <div className="wave-line" />
              </div>
            </div>
            {[
              {
                img: "asset/sicon1.png",
                text: "Improved delivery efficiency, ensuring faster turnaround times.",
              },
              {
                img: "asset/sicon2.png",
                text: "Enhanced data accuracy, reducing operational bottlenecks.",
              },
              {
                img: "asset/sicon3.png",
                text: "Strengthened customer satisfaction, ensuring timely deliveries.",
              },
            ].map((item, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <div className="insights-value-item d-flex align-items-start">
                  <img src={item.img} alt="Value Icon" className="value-icon me-3" />
                  <div className="value-text-wrapper">
                    <p className="insights-text">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Use Case 2 */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2 text-center">
              <img src="asset/sft2.jpg" alt="Reporting" className="img-fluid rounded border-n" />
            </div>
            <div className="col-md-6 order-md-2 order-1">
              <h4 className="insights-subtitle">Custom Software Development</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Multiple financial services companies require a tailored CRM solution to manage customer interactions
                effectively.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global developed a custom CRM platform, incorporating AI-powered insights and workflow automation
                to enhance customer engagement and streamline processes.
              </p>
            </div>
          </div>

          {/* Value Delivered 2 */}
          <div className="row text-center">
            <div className="col-12 mb-4">
              <div className="insights-title-wrapper">
                <div className="wave-line" />
                <h4 className="insights-title">Value Delivered</h4>
                <div className="wave-line" />
              </div>
            </div>
            {[
              {
                img: "asset/sicon4.png",
                text: "Improved sales conversion through automated lead tracking.",
              },
              {
                img: "asset/sicon5.png",
                text: "Strengthened customer engagement with real-time analytics.",
              },
              {
                img: "asset/sicon3.png",
                text: "Enhanced operational efficiency, reducing manual workload.",
              },
            ].map((item, idx) => (
              <div className="col-md-4 mb-4" key={idx}>
                <div className="insights-value-item d-flex align-items-start">
                  <img src={item.img} alt="Value Icon" className="value-icon me-3" />
                  <div className="value-text-wrapper">
                    <p className="insights-text">{item.text}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA */}
          <div className="row service-btns">
            <div className="col-md-2 mx-auto">
              <a href="#" className="bg-orange">
                Schedule Meet
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
