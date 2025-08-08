"use client";


export default function StaffAugmentation() {
  return (
    <>
      <section className="inner-banner staff">
        <div className="container">
          <div className="title">
            <h2>Staff Augmentation</h2>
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
                <h2 className="insights-title">Staff Augmentation</h2>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="row align-items-center mb-5">
            <div className="col-md-5">
              <img src="asset/scalabl1.jpg" alt="scalable" className="img-fluid border-n" />
            </div>
            <div className="col-md-6">
              <h4 className="insights-subtitle">
                Scalable Staffing & Payroll Services with Skywalk Global LLC
              </h4>
              <p className="insights-text">
                Optimize workforce management with Skywalk Global's Staffing & Payroll Services. From IT Staff Augmentation to Compliance & Payroll, we ensure seamless hiring and payroll efficiency.
              </p>
              <h5 className="insights-subsubtitle">Scalable Workforce Services for Agile Business Growth</h5>
              <p className="insights-text">
                Organizations in a dynamic business landscape require flexible workforce services to scale efficiently and meet evolving demands. At Skywalk Global, we provide comprehensive staffing and resource augmentation services, ensuring businesses have the right talent at the right time with seamless payroll management and compliance services. Our services empower businesses with cost-effective hiring, streamlined payroll management, and risk-free compliance to drive operational efficiency and workforce stability.
              </p>
            </div>
          </div>

          <div className="cutm-line"></div>

          {/* IT Staff Augmentation */}
          <div className="row align-items-center mb-5 p-10">
            <div className="col-md-6 order-md-1 order-2">
              <h4 className="insights-subtitle">IT Staff<br />Augmentation</h4>
              <span className="insights-badge">Client Challenge</span>
              <p className="insights-text">
                Multiple technology firms needed skilled software developers on short notice to meet project deadlines but faced hiring delays and talent shortages.
              </p>
              <span className="insights-badge">Service Provided</span>
              <p className="insights-text">
                Skywalk Global provided on-demand IT staff augmentation, sourcing and deploying experienced professionals who seamlessly integrated into the client's teams.
              </p>
            </div>
            <div className="col-md-6 order-md-2 order-1 text-center">
              <img src="asset/itstaff.jpg" alt="Itstaff" className="img-fluid rounded border-n" />
            </div>
          </div>

          {/* Value Delivered */}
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
                <img src="asset/icon11.png" alt="Decision Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">
                    Streamlined hiring processes, ensuring faster workforce deployment.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon12.png" alt="Reporting Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">
                    Provided scalable staffing models, allowing flexibility based on project needs.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="insights-value-item d-flex align-items-start">
                <img src="asset/icon13.png" alt="Inventory Icon" className="value-icon me-3" />
                <div className="value-text-wrapper">
                  <p className="insights-text">
                    Enhanced team productivity, ensuring business continuity without long-term commitments.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <div className="row service-btns">
            <div className="col-md-2 mx-auto">
              <a href="#" className="bg-orange">Schedule Meet</a>
            </div>
          </div>

        </div>
      </section>
    </>
  );
}
