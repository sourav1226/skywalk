'use client'
import Link from "next/link";

const Footer = () => {
  return (
    <div className="template_design_footer">
      <footer>
        <div className="footer-container">
          <div className="container">
            <div className="row">
              {/* Our Certifications */}
              <div className="col-lg-6 col-md-6">
                <h3 className="footer-title footer-other-link">Our Certifications</h3>
                <div
                  className="imgs-container"
                  style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'start',
                    alignItems: 'start',
                    marginTop: 0,
                  }}
                >
                  <img
                    style={{ width: '75%' }}
                    src="/asset/New folder/certifi.jpg"
                    alt="Certification"
                  />
                </div>
              </div>

              {/* Quick Links */}
              <div className="col-lg-3 col-md-6">
                <h3 className="footer-title footer-other-link">Quick links</h3>
                <ul className="footer-links">
                  <li><Link href="/about-us">About us </Link></li>
                  <li><Link href="/services">Services</Link></li>
                  <li><Link href="/career-landing">Careers</Link></li>
                </ul>
              </div>

              {/* Contact Us */}
              <div className="col-lg-3 col-md-6">
                <h3 className="footer-title footer-other-link">Contact us</h3>
                <div className="contact-email">
                  <Link href="mailto:contact@skywalkglobal.net">
                    <i className="fas fa-envelope mb-2" style={{ color: 'white', fontSize: 15 }}></i>{' '}
                    contact@skywalkglobal.net
                  </Link>
                  <br />
                  <Link href="tel:5159746768">
                    <i className="fas fa-phone mb-2" style={{ color: 'white', fontSize: 15 }}></i>{' '}
                    +1 515 974-6768
                  </Link>
                </div>
                <div className="social-icons mt-3">
                  <Link href="#">
                    <img
                      src="/asset/linkedin.png"
                      alt="LinkedIn"
                      width="20"
                      className="  "
                    />
                  </Link>
                  <Link href="#">
                    <img
                      src="/asset/twitter.png"
                      alt="Twitter"
                      width="20"
                      className="  "
                    />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>

        <hr className="custom-hr" id="bottom_hr_linefooter" />

        <div className="container footer-container">
          <div className="footer-bottom">
            <div className="footer-copyright">
              &copy; Copyright 2025 Skywalk Global. All rights reserved.
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Footer
