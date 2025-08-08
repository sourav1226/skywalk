"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

const Header = () => {
  useEffect(() => {
    const toggler = document.querySelector(".navbar-toggler");
    const menuIcon = document.getElementById("menuIcon");
    const navbarCollapse = document.getElementById("navbarContent");

    const handleClick = () => {
      const isOpen = navbarCollapse.classList.contains("show");
      menuIcon.textContent = isOpen ? "menu" : "close";
    };

    const handleShown = () => {
      menuIcon.textContent = "close";
    };

    const handleHidden = () => {
      menuIcon.textContent = "menu";
    };

    toggler?.addEventListener("click", handleClick);
    navbarCollapse?.addEventListener("shown.bs.collapse", handleShown);
    navbarCollapse?.addEventListener("hidden.bs.collapse", handleHidden);

    return () => {
      toggler?.removeEventListener("click", handleClick);
      navbarCollapse?.removeEventListener("shown.bs.collapse", handleShown);
      navbarCollapse?.removeEventListener("hidden.bs.collapse", handleHidden);
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark">
      <div className="container" style={{ gap: "20px" }}>
        <Link href={"/"} className="navbar-brand">
          <div className="logo_fonia">
            <Image
              src="/asset/logo.png"
              alt="Skywalk Global Logo"
              width={200}
              height={60}
              className="img-fluid"
            />
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="material-symbols-outlined" id="menuIcon">
            menu
          </span>
        </button>

        <div className="collapse navbar-collapse" id="navbarContent">
          <ul className="navbar-nav ms-auto" id="moving-right-side">
            <li className="nav-item">
              <Link href="/" className="nav-link active">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/about-us">
                About Us
              </Link>
            </li>
            <li className="nav-item dropdown" id="servicesDropdownParent">
              <div className="w-100">
                <Link
                  href="/services"
                  className="nav-link d-flex align-items-center"
                  id="servicesLink"
                >
                  Services
                  <span
                    className="material-symbols-outlined dropdown-toggle"
                    id="servicesToggleIcon"
                    style={{ cursor: "pointer" }}
                  >
                    arrow_drop_down
                  </span>
                </Link>
                <ul
                  className="dropdown-menu custom-dropdown"
                  id="servicesDropdown"
                >
                  <li>
                    <Link
                      className="dropdown-item"
                      href="/software-development"
                    >
                      Software Development
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/testing-services">
                      Testing Services
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/insights-analytics">
                      Insights & Analytics
                    </Link>
                  </li>
                  <li>
                    <Link className="dropdown-item" href="/IT-Infrastructure">
                      IT Infrastructure
                    </Link>
                  </li>

                  <li>
                    <Link className="dropdown-item" href="/staff-augmentation">
                      Staff Augmentation
                    </Link>
                  </li>
                </ul>
              </div>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/industries">
                Industry
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/career-landing">
                Careers
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" href="/blog">
                Blog
              </Link>
            </li>
            <li className="nav-item dis-none">
              <Link className="nav-link" href="/contact-us">
                Contact Us
              </Link>
            </li>
          </ul>
        </div>

        <div className="effect-card">
          <button className="service-button outline-hover">
            <Link href="/contact-us">Contact Us</Link>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Header;
