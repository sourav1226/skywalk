'use client';
import Slider from 'react-slick';
import Link from 'next/link';

export default function ServicesSection() {
  const settings = {
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    autoplay: false,
    autoplaySpeed: 2000,
    slidesToShow: 2, // Show 2 cards side-by-side
    slidesToScroll: 1,
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 1, // 1 card for mobile/tablet
        },
      },
    ],
  };

  const services = [

    {
      icon: 'code_blocks',
      title: 'Software Development',
      link: 'software-development',
      para1: 'We develop scalable, secure, and performance-driven software tailored to your business needs.',
      para2: 'From enterprise apps to SaaS products, we provide full-cycle software engineering services.',
    },
    {
      icon: 'check_circle',
      title: 'Testing Services',
      link: 'testing-services',
      para1: 'Ensure quality and performance with our automated and manual software testing services.',
      para2: 'From functional testing to security and regression tests, we ensure flawless deployments.',
    },
    {
      icon: 'trending_up',
      title: 'Insights And Analytics',
      link: 'insights-analytics',
      para1: 'We turn raw data into actionable intelligence with our end-to-end analytics solutions—from data warehousing to predictive insights.',
      para2: 'Empower your business with faster decisions, better reporting, and data-driven growth strategies.',
    },
    {
      icon: 'lan',
      title: 'IT Infrastructure',
      link: 'IT-Infrastructure',
      para1: 'Ensure your enterprise backbone is scalable and secure with our comprehensive IT infrastructure solutions.',
      para2: 'We help design, implement, and maintain robust networks, cloud systems, and hybrid infrastructures.',
    },
    
    {
      icon: 'group_add',
      title: 'Staff Augmentation',
      link: 'staff-augmentation',
      para1: 'Scale your teams on-demand with our expert IT talent pool across technologies and domains.',
      para2: 'We provide skilled developers, analysts, testers, and DevOps engineers to meet your project needs.',
    },
  ];

  return (
    <section className="services">
      <div className="container">
        <div className="title">
          <h4>IT Solutions</h4>
        </div>
        <div className="heading">
          <h1>Services Offered</h1>
        </div>

        {/* SLIDER */}
        <Slider {...settings} className="">
          {services.map((item, idx) => (
            <div key={idx} className="slider-item">
              <div className="item">
                <div className="content">
                  <div className="img-container">
                    <span className="material-symbols-outlined">{item.icon}</span>
                  </div>
                  <h1>
                    {item.title.split(' ').slice(0, -1).join(' ')}
                    <br />
                    {item.title.split(' ').slice(-1)}
                  </h1>
                </div>
                <div className="bottom-part">
                  <p>{item.para1}</p>
                  <Link href={item.link} className="btn-link-arrow justify-content-start">
                    Read More
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </Link>
                  <hr className="hr-19" />
                  <p>{item.para2}</p>
                </div>
              </div>
            </div>
          ))}
        </Slider>

        {/* Static Bottom Section */}
        <div className="row mt-5 bottom_row_sec">
          <div className="col-md-7 custom-991">
            <div className="img-conteiner">
              <img src="/asset/data.png" alt="Enterprise Services" />
            </div>
            <div className="content">
              <h2>Healthcare & Medicare</h2>
              <p>
                The healthcare industry is rapidly evolving, and Skywalk Global is driving this transformation with intelligent IT services that improve patient care and operational efficiency. Our comprehensive suite of healthcare services breaks down traditional barriers and creates a seamless, integrated digital ecosystem for hospitals, clinics, and pharmaceutical organizations.
              </p>
              <Link href="industries" className="btn-link-arrow justify-content-start">
                Read More
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
            </div>
          </div>
          <div className="col-md-5 custom-991">
            <div className="heading">
              <h1>Skywalk Global Technology-Driven Insurance, Built on Trust</h1>
            </div>
            <div className="content">
              <h2>Insurance</h2>
              <p>
                At Skywalk Global, we empower the insurance domain with innovative technology services to boost efficiency, enhance customer experience, and drive digital transformation. We harness our deep industry expertise to help insurers navigate evolving market dynamics and regulatory landscapes with agility and precision.
              </p>
            </div>
            <div className="content">
              <h2>Technology</h2>
              <p>
                Skywalk Global is at the forefront of the digital revolution, delivering state-of-the-art IT and technology services that propel businesses into a digital-first era. We blend creativity with technical excellence to craft services that drive efficiency, enhance security, and enable scalable growth.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
