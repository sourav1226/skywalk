"use client";
import Link from 'next/link';

export default function Industries() {
  return (
    <>
      <style>{`
        .blocks div {
          margin: 10px;
          text-align: start;
        }

        .blocks .material-icons {
          font-size: 36px;
          color: var(--orange);
          margin-bottom: 5px;
        }
      `}</style>

      <section className="inner-banner indusry">
        <div className="container">
          <div className="title">
            <h2>Our Industries</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      {/* Block 1: Insurance */}
      <section className="insights-section insudtries-block py-5 secondrow">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-5">
              <img src="/asset/Insurance.jpg" alt="Insurance" />
            </div>
            <div className="col-md-7">
              <h2>Insurance</h2>
              <h4>Streamlining Insurance with <br /> Skywalk Global Services</h4>
              <p>Skywalk Global delivers IT solutions for Life & Health, Property & Casualty, and Pre-need Insurance sectors with AI, automation, and compliance-ready systems.</p>
              <hr />
              <h4>Technology-Driven Insurance, Built on Trust</h4>
              <p>Skywalk Global enables insurance providers to modernize operations across life, health, and pre-need segments. We use AI, automation, and compliant technologies to streamline policy management, claims, and integrations.</p>
              <div className="d-flex blocks">
                <div>
                  <span className="material-icons">smart_toy</span>
                  {/* <p>AI and document<br /> automation icons</p> */}
                </div>
                <div>
                  <span className="material-icons">description</span>
                  {/* <p>Policy lifecycle<br /> illustrations</p> */}
                </div>
                <div>
                  <span className="material-icons">verified_user</span>
                  {/* <p>Regulatory <br />shield symbol</p> */}
                </div>
              </div>
              <p>Modernized pre-need policy management using Blazor UI, REST APIs, and Azure DevOps for a leading funeral insurance firm.</p>
              <div className="blog-but">
                <Link href="/contact-us" className="service-button outline-hover">
                  <i className="fa fa-caret-right" aria-hidden="true"></i> Digitize Your Insurance Workflows
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 2: Fintech */}
      <section className="insights-section insudtries-block py-5">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-7">
              <h2>Fintech & Retirement Solutions</h2>
              <h4>Fintech & Insurance with Digital Banking,<br />& AI Services</h4>
              <p>Digital banking, fraud detection, and risk management solutions.</p>
              <hr />
              <h4>Banking Beyond Boundaries, Powered by Fintech </h4>
              <p>We empower financial institutions with AI, and analytics to enhance security and decision-making. Key technologies include .NET, Angular, Python, and SQL.</p>
              <div className="d-flex blocks">
                <div>
                  <span className="material-icons">account_balance_wallet</span>
                  {/* <p>Digital wallets and<br />secure payments icons</p> */}
                </div>
                <div>
                  <span className="material-icons">link</span>
                  {/* <p>Blockchain nodes and fraud<br />prevention graphics</p> */}
                </div>
                <div>
                  <span className="material-icons">visibility</span>
                  {/* <p>Display section</p> */}
                </div>
              </div>
              <p>Fintech client reduced onboarding risk through AI-driven fraud detection.</p>
              <div className="blog-but">
                <Link href="/contact-us" className="service-button outline-hover">
                  <i className="fa fa-caret-right" aria-hidden="true"></i> Transform Your Fintech Operations →
                </Link>
              </div>
            </div>
            <div className="col-md-5">
              <img src="/asset/Fintech_img1.jpg" alt="Fintech" />
            </div>
          </div>
        </div>
      </section>

      {/* Block 3: Healthcare */}
      <section className="insights-section insudtries-block py-5 secondrow">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-5">
              <img src="/asset/Healthcare-and-Medicare_img1.jpg" alt="Healthcare" />
            </div>
            <div className="col-md-7">
              <h2>Healthcare & Medicare</h2>
              <h4>Healthcare with EHR, Telemedicine &<br />Hospital Management Services</h4>
              <p>Hospital systems, telehealth platforms, and EHR integration for digital patient care and compliance.</p>
              <hr />
              <h4>Reimagine the Future of IT Healthcare</h4>
              <p>Skywalk Global transforms healthcare delivery through secure EHR, telemedicine platforms, and AI analytics. We ensure HIPAA compliance and seamless care coordination.</p>
              <div className="d-flex blocks">
                <div>
                  <span className="material-icons">folder_shared</span>
                  {/* <p>EHR and patient<br />data icons</p> */}
                </div>
                <div>
                  <span className="material-icons">medical_services</span>
                  {/* <p>Virtual doctor/patient<br />illustrations</p> */}
                </div>
                <div>
                  <span className="material-icons">security</span>
                  {/* <p>Compliance and<br />shield elements</p> */}
                </div>
              </div>
              <p>Secure EHR and AI patient engagement tools implemented across hospital networks.</p>
              <div className="blog-but">
                <Link href="/contact-us" className="service-button outline-hover">
                  <i className="fa fa-caret-right" aria-hidden="true"></i> Start Your AI-Driven Healthcare Journey →
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Block 4: Heavy Machinery */}
      <section className="insights-section insudtries-block py-5 secondrow">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-7">
              <h2>Heavy Machinery & Equipment</h2>
              <h4>Digital Solutions for Heavy<br />Equipment & Machinery Industries</h4>
              <p>Data analytics, Power BI dashboards, CRM integration, and D365 for equipment sales and services.</p>
              <hr />
              <h4>Powering Infrastructure with Data and Intelligence</h4>
              <p>Skywalk Global provides integrated platforms for equipment sales, rentals, and servicing. Using D365, Power BI, and SharePoint, we deliver intelligent analytics and lifecycle tracking.</p>
              <div className="d-flex blocks">
                <div>
                  <span className="material-icons">engineering</span>
                  {/* <p>Construction<br />machinery icons</p> */}
                </div>
                <div>
                  <span className="material-icons">build_circle</span>
                  {/* <p>Rental and service<br />workflow diagrams</p> */}
                </div>
                <div>
                  <span className="material-icons">insights</span>
                  {/* <p>Analytics dashboard<br />previews</p> */}
                </div>
              </div>
              <p>Analytics and D365 integration improved decision-making for a leading Caterpillar® equipment provider.</p>
              <div className="blog-but">
                <Link href="/contact-us" className="service-button outline-hover">
                  <i className="fa fa-caret-right" aria-hidden="true"></i> Boost Machinery Operations with Smart Tech →
                </Link>
              </div>
            </div>
            <div className="col-md-5">
              <img src="/asset/Heavy.jpg" alt="Heavy Machinery" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
