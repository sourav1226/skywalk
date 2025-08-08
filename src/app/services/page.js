"use client";
import Link from "next/link";

export default function ServicesPage() {
  return (
    <div>
      {/*?php include 'header.php';?*/}
      <section className="inner-banner">
        <div className="container">
          <div className="title">
            <h2>Services</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>
      <section className="inner-block">
        <div className="container">
          <div className="row">
            <div className="col-md-12">
              <div className="abt-block">
                <h2>Our Skywalk Gobal Services</h2>
                <img src="asset/line-img.png" alt />
              </div>
            </div>
          </div>
        </div>
        <div className="container py-5">
          <div className="row justify-content-center gy-4">
            <div className="col-md-4">
              <div className="service-card green-bg">
                <div className="icon-wrapper">
                  <img src="asset/icon3.png" alt="Software Development" />
                </div>
                <h5 className="card-title">Software Development</h5>
                <p>
                  Custom Software Development &amp; Enterprise Solutions by
                  Skywalk Global
                </p>
                <div className="arrow-icon">
                  <Link href="software-development">
                    <i className="fas fa-angles-right" />
                  </Link>
                </div>
              </div>
            </div>
            {/* Card 4 */}
            <div className="col-md-4">
              <div className="service-card blue-bg">
                <div className="icon-wrapper">
                  <img src="asset/icon4.png" alt="Testing Services" />
                </div>
                <h5 className="card-title">Testing Services</h5>
                <p>
                  The provided content does not include any details for &quot;Testing
                  Services&quot;
                </p>
                <div className="arrow-icon">
                  <Link href="testing-services">
                    <i className="fas fa-angles-right" />
                  </Link>
                </div>
              </div>
            </div>
            {/* Card 5 */}
            {/* Card 1 */}
            <div className="col-md-4">
              <div className="service-card">
                <div className="icon-wrapper">
                  <img src="asset/icon1.png" alt="Insights & Analytics" />
                </div>
                <h5 className="card-title">Insights &amp; Analytics</h5>
                <p>
                  The Best Data-Driven Insights &amp; Analytics with Skywalk
                  Global Services
                </p>
                <div className="arrow-icon">
                  <Link href="insights-analytics">
                    <i className="fas fa-angles-right" />
                  </Link>
                </div>
              </div>
            </div>
            {/* Card 2 */}
            <div className="col-md-4">
              <div className="service-card pink-bg">
                <div className="icon-wrapper">
                  <img src="asset/icon2.png" alt="IT Infrastructure" />
                </div>
                <h5 className="card-title">IT Infrastructure</h5>
                <p>Robust IT Infrastructure Services by Skywalk Global</p>
                <div className="arrow-icon">
                  <Link href="IT-Infrastructure">
                    <i className="fas fa-angles-right" />
                  </Link>
                </div>
              </div>
            </div>
            {/* Card 3 */}
            
            <div className="col-md-4">
              <div className="service-card light-bg">
                <div className="icon-wrapper">
                  <img src="asset/icon5.png" alt="Staff Augmentation" />
                </div>
                <h5 className="card-title">Staff Augmentation</h5>
                <p>
                  Scalable Staffing &amp; Payroll Services with Skywalk Global
                  LLC
                </p>
                <div className="arrow-icon">
                  <Link href="staff-augmentation">
                    <i className="fas fa-angles-right" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
