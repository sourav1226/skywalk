"use client";
import { useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContactPage() {
  return (
    <>
      <div>
        <section className="inner-banner">
          <div className="container">
            <div className="title">
              <h2>Contact Us</h2>
              <hr />
              <h3>Skywalk Global</h3>
            </div>
          </div>
        </section>
        <section className="container">
          <div className="row mt-5 g-4">
            <div className="col-md-6">
              <h2>
                Feel free to reach via
                <br />
                Contact us Form
              </h2>
              <form className="contact-form">
                <div className="form-group error">
                  <input type="text" placeholder="Your name*" />
                  <span className="icon">
                    <i className="fas fa-user" />
                  </span>{" "}
                </div>
                <div className="form-group error">
                  <input type="email" placeholder="Your email address*" />
                  <span className="icon">
                    <i className="fas fa-envelope" />
                  </span>{" "}
                </div>
                <div className="form-group error">
                  <input type="Phone" placeholder="Your Phone Number*" />
                  <span className="icon">
                    <i className="fas fa-phone-volume" />
                  </span>{" "}
                </div>
                <div className="form-group">
                  <textarea placeholder="Your message" defaultValue={""} />
                  <span className="icon">
                    <i className="fas fa-comment-dots" />
                  </span>{" "}
                </div>
                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
            <div className="col-md-6">
              <div className="contact-info">
                {" "}
                <img src="asset/contact1.jpg" alt="Contact" />{" "}
              </div>
            </div>
          </div>
        </section>
        <section className="container">
            <div className="row g-4">
              <div className="contactus-left col-md-6 my-5">
                <div className="contact-info">
                  <h2 className="text-white">Global Presence</h2>
                  <div className="info-block">
                    <h4 className="text-white">Timezone Support:</h4>
                    <p className="text-white">
                      {" "}
                      Coverage in all the US Timezones
                    </p>
                  </div>
                  <div className="info-block">
                    <h4 className="text-white">Office Locations:</h4>
                    <p className="text-white">
                      Headquartered in the US with Offshore Development Centers
                      in&nbsp;India&nbsp;&amp;&nbsp;Bolivia
                    </p>
                  </div>
                  <div className="info-block">
                    <h4 className="text-white">US Coverage :</h4>
                    <p className="text-white">
                      {" "}
                      Serving clients from coast to coast
                    </p>
                  </div>
                </div>
              </div>
              <div className="contactus-right col-md-6">
                <div className="contact-info">
                  <h2>Locations</h2>
                  <div className="info-block">
                    <h4>Asia</h4>
                    <p>India</p>
                  </div>
                  <div className="info-block">
                    <h4>North America </h4>
                    <p>United States</p>
                  </div>
                  <div className="info-block">
                    <h4>South America </h4>
                    <p>Bolivia</p>
                  </div>
                </div>
              </div>
            </div>
        </section>
        <div className="container">
          <div className="row text-center mb-4">
            {/* Address */}
            <div className="col-md-4 mb-4">
              <div className="p-3 border rounded shadow-sm">
                <h2 className="text-center mb-4">United States</h2>
                <i className="fas fa-map-marker-alt fa-3x text-primary mb-2" />
                <h5>Address</h5>
                <p style={{ textAlign: "center!important" }}>
                  5548 NW 2nd Street, Suite 104 Des Moines, <br/>IA 50313
                </p>
                <i className="fas fa-phone fa-3x text-success mb-2" />
                <h5>Phone</h5>
                <p style={{ textAlign: "center!important" }}>+1515 974-6768</p>
                <i className="fas fa-envelope fa-3x text-danger mb-2" />
                <h5>E-Mail</h5>
                <p style={{ textAlign: "center!important" }}>
                  contact@skywalkglobal.net
                </p>
              </div>
            </div>

            <div className="col-md-4 mb-4">
              <div className="p-3 border rounded shadow-sm">
                <h2 className="text-center mb-4">India</h2>
                <i className="fas fa-map-marker-alt fa-3x text-primary mb-2" />
                <h5>Address</h5>
                <p style={{ textAlign: "center!important" }}>
                  2nd Floor, Gayatri Building Technopark Campus, Trivandrum
                  695581
                </p>
                <i className="fas fa-phone fa-3x text-success mb-2" />
                <h5>Phone</h5>
                <p style={{ textAlign: "center!important" }}>+91 77363-47333</p>
                <i className="fas fa-envelope fa-3x text-danger mb-2" />
                <h5>E-Mail</h5>
                <p style={{ textAlign: "center!important" }}>
                  contact@skywalkglobal.net
                </p>
              </div>
            </div>
            <div className="col-md-4 mb-4">
              <div className="p-3 border rounded shadow-sm">
                <h2 className="text-center mb-4">Bolivia</h2>
                <i className="fas fa-map-marker-alt fa-3x text-primary mb-2" />
                <h5>Address</h5>
                <p style={{ textAlign: "center!important" }}>
                  Avenida Alexander 27119 Edificio Ambar 1b Achumani, La Paz,
                  Bolivia
                </p>
                <i className="fas fa-phone fa-3x text-success mb-2" />
                <h5>Phone</h5>
                <p style={{ textAlign: "center!important" }}>+591 7017-7240</p>
                <i className="fas fa-envelope fa-3x text-danger mb-2" />
                <h5>E-Mail</h5>
                <p style={{ textAlign: "center!important" }}>
                  contact@skywalkglobal.net
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
