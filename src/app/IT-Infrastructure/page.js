"use client";

export default function ITInfrastructurePage() {
  return (
    <>
      {/* Header component can be imported if modularized */}
      <section className="inner-banner insfra">
        <div className="container">
          <div className="title">
            <h2>IT Infrastructure</h2>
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
                <h2 className="insights-title">IT Infrastructure</h2>
              </div>
            </div>
          </div>

          {/* Description Block 1 */}
          <div className="row align-items-center mb-5">
            <div className="col-md-5">
              <img src="asset/robust.jpg" alt="Insights" className="img-fluid border-n" />
            </div>
            <div className="col-md-6">
              <h4 className="insights-subtitle">Robust IT Infrastructure Services by Skywalk Global</h4>
              <p className="insights-text">
                Optimize and modernize your IT infrastructure with Skywalk Global’s comprehensive services. From cloud
                migration to secure deployments, we build scalable and efficient environments for your business.
              </p>
              <h5 className="insights-subsubtitle">Building Resilient and Scalable IT Foundations</h5>
              <p className="insights-text">
                We leverage industry-leading technologies like AWS and Azure to ensure scalability, security, and
                operational agility. Our solutions improve operational efficiency, enhance cost savings, and secure your
                digital ecosystem.
              </p>
            </div>
          </div>

          <div className="cutm-line" />

          {/* Cloud Migration */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2">
              <h4 className="insights-subtitle">Cloud Migration <br /> & Strategy</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Several financial services firms struggled with legacy infrastructure, leading to high maintenance costs,
                security concerns, and performance issues.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global executed a phased cloud migration strategy with workload optimization and seamless integration.
              </p>
            </div>
            <div className="col-md-6 order-md-2 order-1 text-center">
              <img src="asset/cloud.jpg" alt="Warehousing" className="img-fluid rounded border-n" />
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
                img: "asset/icon11.png",
                text: "Enhanced system reliability and business continuity with a resilient cloud infrastructure.",
              },
              {
                img: "asset/icon12.png",
                text: "Reduced operational overhead by optimizing IT costs and resource allocation.",
              },
              {
                img: "asset/icon13.png",
                text: "Enabled faster deployment cycles, allowing quicker adaptation to market needs.",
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

          {/* Hybrid Cloud */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2 text-center">
              <img src="asset/hybrid.jpg" alt="Reporting" className="img-fluid rounded border-n" />
            </div>
            <div className="col-md-6 order-md-2 order-1">
              <h4 className="insights-subtitle">Hybrid & <br /> Multi-Cloud Services</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Enterprises needed to manage workloads across providers while ensuring compliance and flexibility.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global integrated Azure and Google Cloud with on-prem infrastructure into a secure hybrid environment.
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
                img: "asset/icon14.png",
                text: "Improved workload distribution across environments for better efficiency.",
              },
              {
                img: "asset/icon15.png",
                text: "Strengthened security compliance, aligning with industry regulations.",
              },
              {
                img: "asset/icon16.png",
                text: "Accelerated data processing and insights generation to support business decisions.",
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

          {/* IT Deployment */}
          <div className="cutm-line" />
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2">
              <h4 className="insights-subtitle">IT Infrastructure <br /> Deployment</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Healthcare providers required scalable infrastructure for telemedicine and secure patient interaction.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global deployed a cloud-based infrastructure with high availability, security, and scalability.
              </p>
            </div>
            <div className="col-md-6 order-md-2 order-1 text-center">
              <img src="asset/it0infra1.jpg" alt="itinfra" className="img-fluid rounded border-n" />
            </div>
          </div>

          {/* Value Delivered 3 */}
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
                img: "asset/icon17.png",
                text: "Enhanced business continuity, enabling seamless patient access to healthcare.",
              },
              {
                img: "asset/icon18.png",
                text: "Optimized IT maintenance costs with cloud-based efficiencies.",
              },
              {
                img: "asset/icon19.png",
                text: "Improved data security and regulatory compliance, ensuring HIPAA adherence.",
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

          {/* CTA Button */}
          <div className="row service-btns">
            <div className="col-md-2 mx-auto">
              <a href="#" className="bg-orange">Schedule Meet</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer component can be imported if modularized */}
    </>
  );
}
