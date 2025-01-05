"use client";
import React, { useEffect, useState } from "react";
import { Link as Link1 } from "react-scroll";
import { useTranslation } from "react-i18next";

export default function Header() {
  const [stickyNavbar, setStickyNavbar] = useState(false);
  const [isOpenMobile, setIsOpenMobile] = useState(false);
  const { t } = useTranslation();

  useEffect(() => {
    if (typeof window !== "undefined") {
      window.addEventListener("scroll", windowScroll);
    }
    return () => {
      if (typeof window !== "undefined") {
        window.removeEventListener("scroll", windowScroll);
      }
    };
  }, []);

  function windowScroll() {
    setStickyNavbar(
      document.body.scrollTop >= 50 || document.documentElement.scrollTop >= 50
    );
  }

  return (
    <nav className={`navbar ${stickyNavbar ? "is-sticky" : ""}`} id="navbar">
      <div className="container flex flex-wrap items-center justify-between">
        <Link1 href="/" className="navbar-brand md:me-8">
          <p className="inline-block">sergio_dm_code</p>
        </Link1>

        <div className="nav-icons flex items-center lg_992:order-2 ms-auto md:ms-8">
          {!isOpenMobile && (
            <button
              data-collapse="menu-collapse"
              type="button"
              className="collapse-btn inline-flex items-center ms-2 text-dark dark:text-white lg_992:hidden"
              aria-controls="menu-collapse"
              aria-expanded="false"
              onClick={() => setIsOpenMobile(true)}
            >
              <span className="sr-only">Navigation Menu</span>
              <i className="mdi mdi-menu text-[24px]"></i>
            </button>
          )}
        </div>

        <div
          className={`${
            isOpenMobile
              ? "navbarMenuMobile"
              : "navigation lg_992:order-1 lg_992:flex hidden ms-auto"
          }`}
          id="menu-collapse"
        >
          {isOpenMobile && (
            <div
              className="navbarMobileClose"
              onClick={() => setIsOpenMobile(false)}
            />
          )}
          <ul className="navbar-nav" id="navbar-navlist">
            {[
              { id: "home", label: t("home") },
              { id: "about", label: t("about_me") },
              // { id: "service", label: t("services") },
              { id: "experience", label: t("experience") },
              { id: "project", label: t("projects") },
              { id: "contact", label: t("contact") },
            ].map((item) => (
              <li key={item.id} className="nav-item">
                <Link1
                  to={item.id}
                  activeClass="active"
                  spy={true}
                  smooth={true}
                  duration={500}
                  className="nav-link"
                  onClick={() => setIsOpenMobile(false)}
                >
                  {item.label}
                </Link1>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}
