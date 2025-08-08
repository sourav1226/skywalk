'use client';

import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'next/navigation';

export default function ApplyNowPage() {
  const searchParams = useSearchParams();
  const jobId = searchParams.get('jobId');

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    message: '',
    resume: null,
  });

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: files ? files[0] : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // For now just log data
    console.log("Submitting application for Job ID:", jobId);
    console.log("Form data:", formData);

    // You can send this to an API or backend here
    alert("Form submitted (check console for data)");
  };

  return (
    <>
      <section className="inner-banner testing">
        <div className="container">
          <div className="title">
            <h2>Our Careers</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      <section className="inner-block carrers">
        <div className="container">
          <h2 className="text-center mb-4">Apply for the position</h2>
          {jobId && (
            <p className="text-center mb-3">
              <strong>Job ID:</strong> {jobId}
            </p>
          )}

          <form className="center-form" onSubmit={handleSubmit}>
            <div className="row g-3">
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="First Name"
                  name="firstName"
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="text"
                  className="form-control"
                  placeholder="Last Name"
                  name="lastName"
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Email"
                  name="email"
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="col-md-6">
                <input
                  type="tel"
                  className="form-control"
                  placeholder="Phone Number"
                  name="phone"
                  required
                  onChange={handleChange}
                />
              </div>
              <div className="col-12">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Covering Letter"
                  name="message"
                  required
                  onChange={handleChange}
                ></textarea>
              </div>
              <div className="col-12 text-center">
                <label className="form-label">
                  Upload CV/Resume
                  <input
                    type="file"
                    name="resume"
                    className="form-control mt-2"
                    required
                    onChange={handleChange}
                  />
                </label>
              </div>
              <div className="col-12 text-center mt-4 sent-but">
                <button type="submit" className="submit-btn">
                  Send
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
