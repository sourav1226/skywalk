"use client";


export default function BlogPage() {
  
  return (
    <>
      {/* Inner Banner */}
      <section className="inner-banner blog">
        <div className="container">
          <div className="title">
            <h2>Blog</h2>
            <hr />
            <h3>Skywalk Global</h3>
          </div>
        </div>
      </section>

      {/* First Blog Feature */}
      <section className="insights-section blog py-5">
        <div className="container">
          <div className="row align-items-center mb-5 pb-3">
            <div className="col-md-6">
              <img src="asset/blog1.jpeg" alt="Blog" />
            </div>
            <div className="col-md-6">
              <h4 className="insights-subtitle">
                Dos and Don’ts of Asking Questions as a Candidate or Hiring Manager
              </h4>
              <div className="entry-meta">
                <span className="published">
                  <span className="far fa-clock"></span>
                  <a href="#">September 20, 2023</a>
                </span>
                <span className="author">
                  <span className="far fa-keyboard"></span>
                  <a href="#">Site Admin</a>
                </span>
                <span className="comment-count">
                  <span className="far fa-comment"></span>
                  <a href="#"><span>Comments</span></a>
                </span>
              </div>
              <p className="insights-text">
                Interviews are the most valuable feat of the hiring process...
              </p>
              <div className="blog-but">
                <a className="service-button outline-hover">
                  <i className="fa fa-caret-right" aria-hidden="true"></i> Read More
                </a>
              </div>
            </div>
          </div>
          <div className="cutm-line mt-3"></div>
        </div>
      </section>

      {/* Blog Grid Section */}
      <section className="services all-blog">
        <div className="container">
          <div className="row gx-5">
            {[
              {
                img: "blog2.jpeg",
                title: "Boost Your Virtual Meetings: 7 Communication Strategies...",
                date: "September 20, 2023",
                desc: "The Harris Poll’s survey for Grammarly says 72% of business leaders believe effective communication enhances productivity...",
              },
              {
                img: "blog3.jpg",
                title: "How To Be Ready For The Top 3 Tech Jobs In The US For 2023-2024",
                date: "July 9, 2023",
                desc: "As technology progresses and the job market evolves...",
              },
              {
                img: "blog4.jpg",
                title: "AI in Recruitment: Benefits and Drawbacks / Pros and Cons",
                date: "March 8, 2023",
                desc: "The use of AI is rapidly advancing in various industries...",
              },
              {
                img: "blog1.jpeg",
                title: "7 Ways to Spot Fraudulent Candidates",
                date: "August 4, 2022",
                desc: "Remote work options and virtual hiring have brought great ease...",
              },
              {
                img: "blog2.jpeg",
                title: "7 Reasons Snowflake is the Preferred Cloud Data Warehouse",
                date: "June 10, 2022",
                desc: "Remote work options and virtual hiring have brought great ease...",
              },
              {
                img: "blog3.jpg",
                title: "Recruitment Services for Quality US IT Staffing",
                date: "August 4, 2022",
                desc: "US IT staff have seen a steady growth with organizations...",
              },
            ].map((blog, i) => (
              <div className="col-md-4" key={i}>
                <div className="item">
                  <img src={`asset/${blog.img}`} alt="Blog" className="img-fluid border-n" />
                  <div className="content mt-3">
                    <h5>{blog.title}</h5>
                  </div>
                  <div className="entry-meta">
                    <span className="published">
                      <span className="far fa-clock"></span>
                      <a href="#">{blog.date}</a>
                    </span>
                    <span className="author">
                      <span className="far fa-keyboard"></span>
                      <a href="#">Site Admin</a>
                    </span>
                    <span className="comment-count">
                      <span className="far fa-comment"></span>
                      <a href="#"><span>Comments</span></a>
                    </span>
                  </div>
                  <div className="bottom-part">
                    <p>{blog.desc}</p>
                    <div className="blog-but">
                      <a className="service-button outline-hover">
                        Read More <span className="material-symbols-outlined">arrow_forward</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
