"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export default function CareersPage() {
  const [jobs, setJobs] = useState([]);
  const [countryFilter, setCountryFilter] = useState(""); // Default: All

  // ✅ This fetches data every time the country filter changes
  useEffect(() => {
    async function fetchJobs() {
      try {
        let url = "/api/jobs";
        if (countryFilter !== "") {
          url += `?countryid=${countryFilter}`;
        }

        console.log("Fetching from:", url); // Debugging
        const response = await fetch(url);
        const data = await response.json();
        setJobs(data);
      } catch (error) {
        console.error("Error fetching jobs:", error);
      }
    }

    fetchJobs();
  }, [countryFilter]);
  return (
    <div>
      <section className="inner-banner career">
        <div className="container">
          <div className="title">
            <h2>Career</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>
      <section className="insights-section color py-5">
        <div className="container ">
          {/* Main Description */}
          <div className="row align-items-center mt-3 mb-2">
            <div className="col-md-6">
              <h4 className="insights-subtitle">
                Welcome to
                <br />
                Careers at Skywalk Global{" "}
              </h4>
              <p className="insights-text">
                Where you&#39;re empowered to combine your passions with our
                reach to engineer a smarter, more connected world.
              </p>
              {/* <div class="blog-but"> <Link class="service-button outline-hover">Watch video <i class="fa fa-caret-right" aria-hidden="true"></i></Link> </div> */}
            </div>
            <div className="col-md-6">
              {" "}
              <img src="asset/career.jpg" alt="career" />{" "}
            </div>
          </div>
          <div className="cutm-line mt-5"> </div>
        </div>
      </section>
      <section className="carrer-main">
        <div className="container">
          {/* Careers Section */}
          <div className="row justify-content-between align-items-center mb-4 pb-3">
            <div className="col-auto">
              <h3>Careers</h3>
            </div>
            {/* Dropdown for Location */}
            <div className="col-auto count">
              <label htmlFor="locationDropdown" className="form-label">
                With Country ID
              </label>
              <select
                className="form-select"
                onChange={(e) => setCountryFilter(e.target.value)}
                value={countryFilter}
              >
                <option value="">All</option>
                <option value="6">India</option>
                <option value="7">United States</option>
              </select>
            </div>
          </div>
          {/* SLIDER SECTION */}
          <div className="row">
            {jobs.map((job) => (
              <div className="col-md-4" key={job.id}>
                <div className="item">
                  <div className="bottom-part">
                    <div className="row">
                      <div className="col-md-12">
                        <div className="insights-value-item align-items-start">
                          <div className="value-text-wrapper">
                            <h6>{job.title}</h6>
                            <p className="insights-text">
                              Job Type: {job.req_type || "N/A"}
                            </p>
                            <p className="insights-text">
                              Job Location: {job.location || "N/A"}
                            </p>

                            {/* ✅ Dynamic Link */}
                            <Link
                              href={`/careers/${job.id}/${job.countryid}`}
                              className="insights-text fw-bold pt-1 orange-color d-inline-block"
                            >
                              Click for more details
                            </Link>
                            {/* ✅ You can style <Link> directly with className */}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="insights-section color pt-3">
        <div className="container">
          {/* Main Description */}
          <div className="cutm-line mb-5"> </div>
          <div className="row align-items-center mb-2 pb-3">
            <div className="col-md-5">
              <iframe
                width="100%"
                height={320}
                src="https://www.youtube.com/embed/uXns6qxaHJI?si=kj8GJWRLgJmourSj"
                title="YouTube video player"
                frameBorder={0}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            </div>
            <div className="col-md-7">
              <div className="Community">
                <h4 className="insights-subtitle">
                  A Community Where
                  <br />
                  Everyone Can Thrive at Skywalk Global
                </h4>
                <p className="insights-text">
                  At Skywalk Global, we&#39;re focused on building an inclusive
                  environ¬ment where everyone feels welcomed, heard, and
                  celebrated.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
