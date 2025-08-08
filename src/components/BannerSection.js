'use client';

import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';

import 'swiper/css';
import 'swiper/css/pagination';

export default function BannerSection() {
  const slides = [
    {
      title: '13 Years of Driving',
      subtitle: 'Innovation for Your Business Growth',
      text: `Unlock your technology potential with Skywalk Global's secure, scalable, and agile IT Cloud Consulting, Application Development, Testing, and Migration Services.`,
      link: 'insights-analytics',
      image: '/asset/banner_2.png',
      menuActive: 'Insights & Analytics',
    },
    {
      title: 'Accelerate Your Growth',
      subtitle: 'with Our Cloud & DevOps Services',
      text: `Enhance agility and reduce costs by migrating to the cloud. Our expert team ensures seamless transition, automated pipelines, and scalable infrastructure.`,
      link: 'IT-Infrastructure',
      image: '/asset/banner_1.png',
      menuActive: 'IT Infrastructure',
    },
    {
      title: 'Build Scalable Apps',
      subtitle: 'with Microservices Architecture',
      text: `Transform monolithic systems into flexible microservices that enable faster deployments, enhanced reliability, and easy integration across your digital ecosystem.`,
      link: 'software-development',
      image: '/asset/banner_3.png',
      menuActive: 'Software Development',
    },
    {
      title: 'Empower Your Team',
      subtitle: 'with Expert Staff Augmentation',
      text: `Access specialized IT talent on demand. Our flexible staffing solutions help scale your projects quickly while maintaining high productivity and quality standards.`,
      link: 'staff-augmentation',
      image: '/asset/banner_4.png',
      menuActive: 'Staff Augmentation',
    },
  ];

  const menuItems = ['Insights & Analytics', 'IT Infrastructure', 'Software Development', 'Staff Augmentation'];

  return (
    <section className="banner_sec">
      <Swiper
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true }}
        autoplay={{ delay: 5000 }}
        loop={true}
        modules={[Autoplay, Pagination]}
        className="banner-slider"
        
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div
              className="image-container"
              style={{ backgroundImage: `url(${slide.image})` }}
            >
              <div className="container h-100">
                <div className="row h-100">
                  <div className="col-md-12">
                    <div className="content h-100">
                      <h1 className="text-white">
                        <span className="color-orange-span">{slide.title} </span>
                        <br />
                        {slide.subtitle}
                      </h1>
                      <p className="Slidertext text-white">{slide.text}</p>
                      <div className="effect-card">
                        <a href={slide.link} className="service-button outline-hover">
                          {slide.link.includes('staff') ? 'Get Started' : 'Know More'}
                        </a>
                      </div>
                    </div>
                  </div>
                  <div className="menu-list">
                    <ul>
                      {menuItems.map((item, i) => (
                        <li key={i} className={item === slide.menuActive ? 'active' : ''}>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
