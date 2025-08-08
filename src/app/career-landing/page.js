"use client";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useEffect } from "react";

export default function Careers() {
  useEffect(() => {
    document.title = "Careers | Skywalk Global";
  }, []);

  return (
    <>
      <style>{`
        .hover-effect {
          transition: all 0.3s ease-in-out;
        }
        .hover-effect:hover {
          transform: translateY(-5px);
          box-shadow: 0 0.75rem 1.5rem rgba(0, 0, 0, 0.1);
        }
        .bg-blue {
          background-color: #1e3a8a;
        }
        .btn-orange {
          background-color: #ff6f3c;
          color: #fff;
          border: none;
        }
        .btn-orange:hover {
          background-color: #e65a21;
          color: #fff;
          transform: scale(1.05);
          transition: all 0.3s ease;
        }
        .inner-banner.blog {
          background: url(/asset/career-back.jpg) no-repeat center center;
        }
      `}</style>

      {/* Banner */}
      <section className="inner-banner blog">
        <div className="container">
          <div className="title">
            <h2>Your Future Starts Here</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      {/* We Care About You */}
      <section className="insights-section insudtries-block py-5 secondrow">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-7 display-flex">
              <h2>We Care About You</h2>
              <p>
                Your success is linked to your wellbeing, and it&#39;s our priority.
                We provide comprehensive support covering physical, mental, and
                financial aspects. From health and financial programs to flexible
                arrangements, we&#39;re here to ensure you can perform at your best,
                both in life and at work.
              </p>
            </div>
            <div className="col-md-5">
              <img src="/asset/career/img-6.jpg" alt="Blog" />
            </div>
          </div>
        </div>
      </section>

      {/* Career Path */}
      <section className="insights-section insudtries-block py-5">
        <div className="container">
          <h2 className="mb-5 text-center">Where Do You See Yourself?</h2>
          <div className="row g-4">
            <div className="col-md-6">
              <div className="card h-100 shadow border-0 rounded-4 p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="icon-wrap blue text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 60, height: 60 }}>
                    <i className="bi bi-rocket-takeoff fs-3"></i>
                  </div>
                  <h4 className="mb-0 fw-semibold">Just Starting Out?</h4>
                </div>
                <p className="text-muted">
                  Launch your career with real-world experience, mentorship, and
                  guidance from experts who genuinely care about your growth.
                </p>
                <div className="blog-but">
                  <Link href="/careers" className="service-button outline-hover">
                    <i className="fa fa-caret-right" aria-hidden="true"></i>
                    Explore Our Jobs Opening
                  </Link>
                </div>
              </div>
            </div>

            <div className="col-md-6">
              <div className="card h-100 shadow border-0 rounded-4 p-4">
                <div className="d-flex align-items-center mb-3">
                  <div className="icon-wrap orange text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 60, height: 60 }}>
                    <i className="bi bi-award fs-3"></i>
                  </div>
                  <h4 className="mb-0 fw-semibold">Already Experienced?</h4>
                </div>
                <p className="text-muted">
                  Take the next step in your career with us. We provide
                  opportunities to innovate, lead, and make a real impact in a
                  collaborative environment.
                </p>
                <div className="blog-but">
                  <Link href="/contact-us" className="service-button outline-hover">
                    <i className="fa fa-caret-right" aria-hidden="true"></i>
                    Explore Our Jobs Opening
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Skywalk Global */}
      <section className="py-5 secondrow insudtries-block">
        <div className="container">
          <h2 className="text-center mb-5">Why Choose Skywalk Global?</h2>
          <div className="row g-4">
            {/* Card 1 */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4 p-4 hover-effect">
                <div className="d-flex align-items-start mb-3">
                  <div className="icon-wrap orange text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                    <i className="bi bi-mortarboard-fill fs-4"></i>
                  </div>
                  <h5 className="mb-0 fw-semibold">Learning That Pays Off</h5>
                </div>
                <p className="text-muted mb-0">
                  We invest in your skills—literally! Pursuing Microsoft or other
                  industry certifications? We reimburse exam costs and even cover
                  retakes.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4 p-4 hover-effect">
                <div className="d-flex align-items-start mb-3">
                  <div className="icon-wrap blue text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                    <i className="bi bi-globe-americas fs-4"></i>
                  </div>
                  <h5 className="mb-0 fw-semibold">Dream Big, Go Global</h5>
                </div>
                <p className="text-muted mb-0">
                  Aspiring to a global career? We support your dreams by filing
                  H1B visas for qualified employees.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4 p-4 hover-effect">
                <div className="d-flex align-items-start mb-3">
                  <div className="icon-wrap orange text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                    <i className="bi bi-emoji-smile-fill fs-4"></i>
                  </div>
                  <h5 className="mb-0 fw-semibold">Fun Fridays & Beyond</h5>
                </div>
                <p className="text-muted mb-0">
                  We believe in work-life balance. Enjoy engaging team activities
                  like Fun Fridays, team lunches, and exciting outings.
                </p>
              </div>
            </div>

            {/* Card 4 */}
            <div className="col-md-6">
              <div className="card h-100 shadow-sm border-0 rounded-4 p-4 hover-effect">
                <div className="d-flex align-items-start mb-3">
                  <div className="icon-wrap blue text-white rounded-circle d-flex align-items-center justify-content-center me-3" style={{ width: 50, height: 50 }}>
                    <i className="bi bi-megaphone-fill fs-4"></i>
                  </div>
                  <h5 className="mb-0 fw-semibold">No Barriers, Just Access</h5>
                </div>
                <p className="text-muted mb-0">
                  At Skywalk Global, everyone has a voice. Our flat hierarchy means
                  you can share ideas directly with leadership—even our CEO.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Inclusive Workplace */}
      <section className="insights-section insudtries-block py-5">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-5">
              <img src="/asset/career/img-2.jpg" alt="Blog" />
            </div>
            <div className="col-md-7 display-flex">
              <h2>An Inclusive Workplace</h2>
              <p>
                Diversity, equity, and inclusion aren&#39;t just buzzwords—they&#39;re the
                foundation of our culture. Every individual is valued, heard, and
                empowered to succeed.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Be a Change-Maker */}
      <section className="insights-section insudtries-block py-5 secondrow">
        <div className="container">
          <div className="row mb-5 pb-3">
            <div className="col-md-7 display-flex">
              <h2>Be a Change-Maker</h2>
              <p>
                When you join Skywalk Global, you&#39;re not just building your
                career—you&#39;re part of something bigger.
              </p>
            </div>
            <div className="col-md-5">
              <img src="/asset/career/img-3.jpg" alt="Blog" />
            </div>
          </div>
        </div>
      </section>

      {/* Join Our Talent Network */}
      <section className="py-5 bg-blue text-white">
        <div className="container">
          <div className="row align-items-center justify-content-between">
            <div className="col-md-6">
              <div className="ratio ratio-16x9 rounded-4 shadow">
                <iframe
                  src="https://www.youtube.com/embed/uXns6qxaHJI"
                  title="Join Our Talent Network"
                  frameBorder="0"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
            <div className="col-md-6 mb-4 mb-md-0">
              <h2 className="fw-bold">
                Join Our <span style={{ color: "var(--orange)" }}>Talent Network</span>
              </h2>
              <p className="fs-5 text-white">
                Haven&#39;t found the perfect role yet? Stay connected for updates on new
                opportunities, exclusive events, and company news.
              </p>
              <Link href="/careers" className="btn btn-orange px-4 py-2 rounded-pill mt-3 fw-semibold">
                Join Our Community
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
