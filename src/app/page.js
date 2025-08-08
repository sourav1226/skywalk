"use client";
import Link from "next/link";
import ServicesSection from "@/components/ServicesSection";
import BannerSection from "@/components/BannerSection";
import AnimatedCounter from "@/components/AnimatedCounter";
import Image from 'next/image';

// src/app/page.js
export default function Home() {
  return (
    <>
      <div>
        <BannerSection />
        <section className="why-chooes-us gray-background">
          <div className="container">
            <div className="title">
              <h4>Why Choose Us</h4>
            </div>
            <div className="heading">
              <h1 className="text-start">
                Skywalk Global is a global IT Services company delivering
                services from the US, India, and Bolivia.
              </h1>
            </div>
            <div className="row gx-5">
              <div className="col-md-7 custom-991">
                <div className="img-container">
                  <Image
                    src="/asset/why-c-u.png"
                    alt="Skywalk Global Services"
                    width={600}
                    height={600}
                    className=" "
                  />{" "}
                </div>
              </div>
              <div className="col-md-5 custom-991">
                <div className="content">
                  <p>
                    With over a decade in the Industry, Skywalk Global is the
                    trusted technology service partner to aid your endeavors
                    using Artificial Intelligence, Cloud , and Data Analytics.
                    We provide IT consulting, application development,
                    enterprise services, and an unparalleled testing and project
                    management combination for diverse functional
                    industry-specific domains.{" "}
                  </p>
                </div>
                <Link
                  href="about-us"
                  className="btn-link-arrow justify-content-start"
                >
                  Read More
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </Link>
              </div>
            </div>
            <div className="floating-sec">
              <div className="container">
                <div className="row">
                  <div className="col-md-6">
                    <div className="content">
                      <h4 className="text-white">People</h4>
                      <AnimatedCounter target={100} withPlus={true} className="counter text-white" as="h4"/>
                      <h4 className="text-white">Skilled Innovation Hub to Competent Developer</h4>
                    </div>
                  </div>
                  <div className="col-md-6">
                    <div className="content">
                      <h4 className="text-white">World Offices</h4>
                       <AnimatedCounter target={3} className="counter text-white" as="h4" withPlus={true} />
                      <h4 className="text-white">Global Presence.</h4>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="schedule_meet">
          <div className="container">
            <div className="row gx-5">
              <div className="col-md-8 custom-991">
                <div className="img-container">
                  <Image
                    src="/asset/meet.png"
                    alt="Skywalk Global Services"
                    fill={true}
                    className=" "
                  />{" "}
                </div>
                <div className="effect-card">
                  <Link
                    href="contact-us"
                    className="service-button outline-hover"
                  >
                    Schedule Meet
                  </Link>
                </div>
              </div>
              <div className="col-md-4 custom-991">
                <div className="content">
                  <div className="item">
                    <h2>
                      We Consistently Conduct Business With Highest Moral And
                      Ethical Standards.
                    </h2>
                  </div>
                  <div className="item">
                    <ul>
                      <li>
                        <AnimatedCounter
                          target={100}
                          withPlus={true}
                          as="h1"
                          className="counter"
                        />
                        <p>Coding lines</p>
                      </li>
                      <li>
                        <AnimatedCounter
                          target={13}
                          withPlus={false}
                          as="h1"
                          className="counter"
                        />
                        <p className="text-start">Years of Experience</p>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="three-cart gray-background">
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
        <ServicesSection />
        <section className="why-chooes-us gray-background">
          <div className="container">
            <div className="title">
              <h4 className="text-start">Core Values</h4>
            </div>
            <div className="row gx-5">
              <div className="col-md-6">
                <div className="heading">
                  <h1 className="text-start">
                    Integrity is the cornerstone of our culture.
                  </h1>
                </div>
                <div className="content">
                  <p>
                    At Skywalk Global, we are committed to innovation and
                    collaboration. We adopt a collaborative approach to ensure
                    reliability and endless innovation of success stories,
                    enabling us to build lasting partnerships and deliver
                    measurable impact.
                  </p>
                  <p>
                    Our values of integrity and excellence in teamwork set us
                    apart from others. We make every team member feel valued and
                    empowered. Our technological excellence gives us a
                    competitive edge, with ongoing learning opportunities and a
                    nurturing environment for career development.
                  </p>
                </div>
                <div className="effect-card">
                  <Link href={"/"} className="service-button outline-hover ">
                    Achieve More with Us
                  </Link>
                </div>
              </div>
              <div className="col-md-6">
                <div className="img-container">
                  <Image
                    src="/asset/whychoos.png"
                    alt="Skywalk Global Core Values"
                    width={600}
                    height={600}
                    className=" "
                  />{" "}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
}
