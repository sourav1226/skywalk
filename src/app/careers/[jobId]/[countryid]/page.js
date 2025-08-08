// app/careers/[jobId]/[countryid]/page.jsx

import React from "react";
import Link from 'next/link';

export default async function JobDetailPage({ params }) {
  const { jobId, countryid } = params;

  const baseUrl = (process.env.NEXT_PUBLIC_BASE_URL || "http://staffnip.com").replace(/\/$/, "");

  let job = null;

  try {
    const res = await fetch(
      `${baseUrl}/api/job-description?reqid=${jobId}&countryid=${countryid}`,
      {
        cache: "no-store",
      }
    );

    if (!res.ok) throw new Error(`Failed to fetch: ${res.status}`);

    const data = await res.json();
    console.log("API Response:", data);

    // Ensure data exists
    const jobList = data?.data || [];

    // Match using job_id
    job = jobList.find((j) => j.job_id?.toString() === jobId);

    // Fallback: if job_id is missing (null), just take the first job
    if (!job && jobList.length === 1) {
      job = jobList[0];
    }

  } catch (error) {
    console.error("Error fetching job details:", error);
    return <div className="container py-5">Failed to load job details.</div>;
  }

  if (!job) {
    return <div className="container py-5">Job not found</div>;
  }

  return (
    <>
      <section className="inner-banner bloginfo">
        <div className="container">
          <div className="title">
            <h2>Our Careers</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      <section className="inner-block carrer-ap carrers">
        <div className="container">
          <h2>{job.title}</h2>

          <div className="row mt-4 mb-2">
            <div className="col-md-3 mb-4">
              <div className="insights-value-item align-items-start">
                <div className="value-text-wrapper">
                  <h5>Job Type</h5>
                  <p className="insights-text">{job.req_type || "—"}</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="insights-value-item align-items-start">
                <div className="value-text-wrapper">
                  <h5>Job Location</h5>
                  <p className="insights-text">{job.location || "—"}</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="insights-value-item align-items-start">
                <div className="value-text-wrapper">
                  <h5>Primary Skills</h5>
                  <p className="insights-text">{job.primary_skills || "—"}</p>
                </div>
              </div>
            </div>

            <div className="col-md-3 mb-4">
              <div className="insights-value-item align-items-start">
                <div className="value-text-wrapper">
                  <h5>Duration</h5>
                  <p className="insights-text">{job.duration || "—"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="cutm-line"></div>

          <div className="job-des">
            <h5 className="mt-4">Job Summary</h5>

            <div
              className="insights-text"
              dangerouslySetInnerHTML={{ __html: job.notes || "No description available." }}
            ></div>

            <div className="col-12 mt-4 sent-but1">
              <Link href={`/applynow?jobId=${jobId}`}>
  <button type="button" className="submit-btn">Apply Now</button>
</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
