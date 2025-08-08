// src/app/page.js
export default function About() {
  return (
    <>
      <div>
        <section className="inner-banner">
          <div className="container">
            <div className="title">
              <h2>About</h2>
              <hr />
              <h3>Skywalk Global</h3>
            </div>
          </div>
        </section>
        <section className="inner-block">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <img src="asset/about_img.png" alt="about" />
              </div>
              <div className="col-md-6">
                <h2>
                  The Best Global Cloud <br />
                  Technology Consulting
                  <br /> IT Services{" "}
                </h2>
                <p className="fs">
                  Unlock your technology with Skywalk Global to secure,
                  scalable, and agile services with expert IT Cloud Consulting,
                  Application Development, Testing, and Migration Services.
                </p>
                <p>
                  Years of Expertise in Innovating Technology at Every Step of
                  your Business Growth
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="inner-block about-details">
          <div className="container">
            <div className="row">
              <div className="col-md-6">
                <h5>About Us</h5>
                <p>
                  With over a decade in the Industry, Skywalk Global is the
                  trusted technology service partner to aid your endeavors using
                  Artificial Intelligence, Cloud , and Data Analytics. We
                  provide IT consulting, application development, enterprise
                  services, and an unparalleled testing and project management
                  combination for diverse functional industry-specific domains.
                  We are focused on transforming businesses by deploying
                  advanced technologies with precise strategies.
                </p>
                <p>
                  At Skywalk Global, we understand your priority regarding
                  digital assists. Our secured risk management protocols help
                  organizations mitigate data risks, ensuring seamless
                  operations without disruptions. By prioritizing hassle-free
                  execution and maintaining high productivity, we deliver timely
                  services.
                </p>
                <p>
                  Our customer-centric approach is at the core of everything we
                  do. We understand that technology services are just one part
                  of the equation. We focus on delivering strategic value that
                  drives measurable success. Leveraging advanced technologies
                  with industry expertise, enhancing flexibility and sustained
                  growth with our cost-effective and scalable business services
                  in an ever-growing digital world is made easier with the help
                  of our experts. We empower organizations to thrive at a
                  competitive edge.
                </p>
                <p>
                  At Skywalk Global, we are committed to innovation and
                  collaboration. We adopt a collaborative approach to ensure
                  reliability and endless innovation of success stories,
                  enabling us to build lasting partnerships and deliver
                  measurable impact.
                </p>
              </div>
              <div className="col-md-6">
                <img src="asset/about-img2.png" alt />
              </div>
            </div>
          </div>
        </section>
        <section className="three-cart">
          <div className="container">
            <div className="row gx-5">
              {/* Vision */}
              <div className="col-md-4 custom-991">
                <div className="item">
                  <div className="img-container">
                    <span className="material-symbols-outlined">
                      visibility
                    </span>{" "}
                    {/* Changed icon */}
                  </div>
                  <div className="content">
                    <h4>Vision</h4>
                    <p>
                      To be the global leader in digital transformation,
                      empowering organizations with innovative, secure, and
                      agile IT services that redefine industry standards and
                      drive sustainable growth in a connected world.
                    </p>
                  </div>
                </div>
              </div>
              {/* Mission */}
              <div className="col-md-4 custom-991">
                <div className="item">
                  <div className="img-container">
                    <span className="material-symbols-outlined">flag</span>{" "}
                    {/* Changed icon */}
                  </div>
                  <div className="content">
                    <h4>Mission</h4>
                    <p>
                      At Skywalk Global, we collaborate with visionary seekers
                      to envision the next-generation IT services that catalyze
                      transformative growth. Leveraging breakthrough
                      technologies and strategic insights, we craft bespoke
                      digital strategies that enable our clients to redefine
                      industry standards and secure enduring success.
                    </p>
                  </div>
                </div>
              </div>
              {/* Strategic Approach */}
              <div className="col-md-4 custom-991">
                <div className="item">
                  <div className="img-container">
                    <span className="material-symbols-outlined">
                      account_tree
                    </span>{" "}
                    {/* Changed icon */}
                  </div>
                  <div className="content">
                    <h4>Strategic Approach</h4>
                    <p>
                      We follow a structured, client-centric approach to
                      delivering cutting-edge IT services. Our end-to-end
                      engagement model ensures seamless execution, from initial
                      consultation to long-term optimization, enabling
                      businesses to scale efficiently while minimizing risks.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="strategy-section">
          <div className="container">
            <div className="strategy-wrapper">
              {/* Image */}
              <div className="strategy-image">
                <img src="asset/excellence-img.jpg" alt="IT Strategy Image" />
              </div>
              {/* Content */}
              <div className="strategy-content">
                <h3>Our Strategic Approach to IT Excellence</h3>
                <p>
                  At Skywalk Global, we follow a structured, client-centric
                  approach to delivering cutting-edge IT services. Our
                  end-to-end engagement model ensures seamless execution, from
                  initial consultation to long-term optimization, enabling
                  businesses to scale efficiently while minimizing risks.
                </p>
                <div className="strategy-point">
                  <span className="icon">|</span>
                  <strong>Consultation &amp; Strategy :</strong>
                  <p>
                    We assess business needs and create a tailored strategy for
                    digital transformation.
                  </p>
                </div>
                <div className="strategy-point">
                  <span className="icon">|</span>
                  <strong>Implementation &amp; Integration :</strong>
                  <p>
                    Our experts deploy secure, scalable services while ensuring
                    seamless integration with existing systems.
                  </p>
                </div>
                <div className="strategy-point">
                  <span className="icon">|</span>
                  <strong>Optimization &amp; Support :</strong>
                  <p>
                    We provide continuous monitoring, support, and enhancements
                    to maximize operational efficiency and ROI.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="engagement-section">
          <div className="container">
            <h2>
              <span className="highlight">Why Our</span>{" "}
              <strong>Engagement Model</strong>{" "}
              <span className="highlight">Stands Out</span>
            </h2>
            <div className="engagement-cards">
              {/* Card 1 */}
              <div className="card-wrapper">
                <div className="icon-line">
                  <div className="icon-circle">
                    <img src="asset/strategy.png" alt="Strategy Icon" />
                  </div>
                </div>
                <div className="card-box">
                  <h3>End-to-End Expertise</h3>
                  <p className="text-center-important text-white">
                    From strategy to execution, we handle every stage of IT
                    transformation.
                  </p>
                </div>
              </div>
              {/* Card 2 */}
              <div className="card-wrapper">
                <div className="icon-line gray">
                  <div className="icon-circle">
                    <img src="asset/business.png" alt="Business Icon" />
                  </div>
                </div>
                <div className="card-box">
                  <h3>
                    Business
                    <br />
                    Driven Approach
                  </h3>
                  <p className="text-center-important text-white">
                    Every solution is aligned with measurable business
                    objectives.
                  </p>
                </div>
              </div>
              {/* Card 3 */}
              <div className="card-wrapper">
                <div className="icon-line purple">
                  <div className="icon-circle">
                    <img src="asset/future.png" alt="Future Icon" />
                  </div>
                </div>
                <div className="card-box">
                  <h3>
                    Scalable &amp; Future
                    <br />
                    Proof services
                  </h3>
                  <p className="text-center-important text-white">
                    Designed to grow with your business, ensuring long-term
                    success.
                  </p>
                </div>
              </div>
            </div>
            <div className="footer-text">
              <h3>
                Looking to
                <br />
                <span>transform your IT strategy?</span>
              </h3>
              <p className="text-center-important text-white">
                Let’s create a roadmap to success. Contact Skywalk Global today!
              </p>
            </div>
          </div>
        </section>
        <section className="strategy-section">
          <div className="container">
            <div className="strategy-wrapper">
              {/* Image */}
              <div className="strategy-image">
                <img src="asset/presenc-img.jpg" alt="IT Strategy Image" />
              </div>
              {/* Content */}
              <div className="strategy-content">
                <h3>Our Global Presence </h3>
                <div className="strategy-point">
                  <span className="icon">|</span>
                  <p>
                    Skywalk Global serves a diverse clientele, including
                    financial institutions, healthcare organizations, and
                    educational institutions.{" "}
                  </p>
                </div>
                <div className="strategy-point">
                  <span className="icon">|</span>
                  <p>
                    With delivery capabilities in the United States, India, and
                    Bolivia, the company ensures global coverage with localized
                    expertise.
                  </p>
                </div>
                <div className="strategy-point">
                  <span className="icon">|</span>
                  <p>
                    By integrating emerging technologies with strategic
                    consulting, Skywalk Global delivers tailored IT services
                    that empower businesses to innovate, scale, and thrive in a
                    dynamic market landscape.
                  </p>
                </div>
                <p className="fs-5 fw-bold">
                  Accelerate Your Digital Transformation
                  <br /> Partner with Skywalk Global
                </p>
              </div>
            </div>
          </div>
          <div
            className="container mt-5 "
            style={{
              background: "#fff",
              width: "80%",
              margin: "0 auto",
              padding: 20,
            }}
          >
            <div className="row">
              <div className="col-md-8 strategy-content">
                <h3>
                  <a href="career-landing">Careers</a>
                </h3>
                <h6>
                  Join Skywalk Global Careers in IT &amp; Consulting Services{" "}
                </h6>
                <p>
                  <b>
                    Unlock the potential career prospects at Skywalk Global. Be
                    a part of our team of innovators and problem-solvers who
                    bring excellence in IT services and consulting. Apply now!
                  </b>
                </p>
                <p>Ignite Your Passion to Grow with Skywalk Global </p>
                <p>
                  At Skywalk Global, we believe in fostering innovation and
                  endless opportunities for people&apos;s growth. We believe in
                  a collaborative workspace for professionals to grow, share
                  ideas, and seek visionaries who can value and drive
                  significant changes. Our partnership collaborations globally
                  leverage us with state-of-the-art technology and strategies to
                  redefine business frameworks that enhance customer-centric
                  approaches, which is at the heart of everything we do.{" "}
                </p>
                <p>
                  Our values of integrity and excellence in teamwork set us
                  apart from others. We make every team member feel valued and
                  empowered. Our technological excellence gives us a competitive
                  edge, with ongoing learning opportunities and a nurturing
                  environment for career development.
                </p>
                <p>
                  <b>
                    Join us and be part of redefining the future of technology.{" "}
                  </b>
                </p>
                <p className="fs-6">
                  <b>
                    Are you ready to elevate your career?
                    <br />
                    Explore our open positions and apply today!
                    <br />
                    <a href="careers.php">Join Us Now</a>{" "}
                  </b>
                </p>
              </div>
              <div className="col-md-4">
                <img src="asset/careers-img.jpg" alt />
              </div>
            </div>
          </div>
        </section>
        <section className="team-section">
          <div className="container">
            <h2 className="team-heading">
              <span>Our Team</span>
            </h2>
            <div className="row justify-content-center g-4">
              {/* Card 1 */}
              <div className="col-md-3">
                <div className="team-card text-center p-4">
                  <img
                    src="asset/henry.jpg"
                    className="rounded-circle mb-3"
                    alt="Henry Wood"
                  />
                  <h5 className="fw-bold">Henry Wood</h5>
                  <p className="text-muted mb-3 text-center-important">
                    Business Development
                  </p>
                  <div className="social-icons-n d-flex justify-content-center gap-3">
                    <a
                      target="_blank"
                      href="https://www.linkedin.com/in/henry-dean-wood/"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </div>
                </div>
              </div>
              {/* Card 2 */}
              <div className="col-md-3">
                <div className="team-card text-center p-4">
                  <img
                    src="asset/shany.jpg"
                    className="rounded-circle mb-3"
                    alt="Shany Thankachan"
                  />
                  <h5 className="fw-bold">Shany Thankachan</h5>
                  <p className="text-muted mb-3 text-center-important">
                    Solution Architect
                  </p>
                  <div className="social-icons-n d-flex justify-content-center gap-3">
                    <a
                      target="_blank"
                      href="https://www.linkedin.com/in/shany-thankachan-33535094/"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </div>
                </div>
              </div>
              {/* Card 3 */}
              <div className="col-md-3">
                <div className="team-card text-center p-4">
                  <img
                    src="asset/siri.jpg"
                    className="rounded-circle mb-3"
                    alt="Siri Kusuma"
                  />
                  <h5 className="fw-bold">Siri Kusuma</h5>
                  <p className="text-muted mb-3 text-center-important">
                    Talent Acquisition
                  </p>
                  <div className="social-icons-n d-flex justify-content-center gap-3">
                    <a
                      target="_blank"
                      href="https://www.linkedin.com/in/siri-kusuma-aaa908232/"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </div>
                </div>
              </div>
              {/* Card 4 */}
              <div className="col-md-3">
                <div className="team-card text-center p-4">
                  <img
                    src="asset/hari.jpg"
                    className="rounded-circle mb-3"
                    alt="Hari Krishna Gurajala"
                  />
                  <h5 className="fw-bold">Hari Krishna Gurajala</h5>
                  <p className="text-muted mb-3 text-center-important">
                    Offshore Delivery
                  </p>
                  <div className="social-icons-n d-flex justify-content-center gap-3">
                    <a
                      target="_blank"
                      href="https://www.linkedin.com/in/hari-krishna-gurajala-a3957913/"
                    >
                      <i className="fab fa-linkedin-in" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
