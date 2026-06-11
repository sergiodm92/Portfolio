import React, { useEffect, useState } from "react";
import { Link as Link1 } from "react-scroll";
import { TypeAnimation } from "react-type-animation";
import CountUp from "react-countup";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import Link from "next/link";
import { getYearsOfExperience } from "@/Data/experience";

export const Hero = () => {
  const { t } = useTranslation();

  const [language, setLanguage] = useState("es");
  useEffect(() => {
    if (localStorage.getItem("language") !== language) {
      setLanguage(localStorage.getItem("language"));
    }
  }, [language]);

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerWidth > 768) {
        document.documentElement.style.setProperty('--scroll-y', window.scrollY * 0.3 + 'px');
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  return (
    <>
      <section
        className="relative pt-28 personal-wrapper overflow-hidden bg-blue-500/5"
        id="home"
      >
        <div className="absolute inset-0" id="overlay"></div>
        <div className="container">
          <div className="grid md:grid-cols-2 grid-cols-1 items-center gap-[30px]">
            <div>
              <h4 data-animate="fade-up-pronounced" data-delay="0" className="font-bold lg:text-[40px] text-3xl lg:leading-normal leading-normal mb-4">
                <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">{t("hi")}</span> <br />
                <TypeAnimation
                  sequence={[
                    // Same substring at the start will only be typed out once, initially
                    "Sergio David",
                    1000, // wait 1s before replacing "Mice" with "Hamsters"
                    "Full Stack",
                    1000,
                    "Back-End",
                    1000,
                    "Front-End",
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  className="typewrite text-cyan-400"
                  repeat={Infinity}
                />
                <span
                  className="typewrite text-cyan-400"
                  data-period="2000"
                  data-type='[ "Dennis Scott", "Website Designer", "Web Developer", "UI/UX Designer" ]'
                >
                  {" "}
                  <span className="wrap"></span>{" "}
                </span>
              </h4>
              <p data-animate="fade-up-pronounced" data-delay="1" className="text-slate-400 max-w-xl">{t("hero_subtitle")}</p>
              <div data-animate="fade-up-pronounced" data-delay="2" className="flex mt-6" style={{gap:"1rem"}} >
                <Link1
                  href=""
                  className="btn bg-gradient-to-r from-blue-500 to-cyan-500 border-blue-500 hover:shadow-lg hover:shadow-blue-500/30 text-white rounded-md"
                >
                  {t("hire_me")}
                </Link1>
                <Link
                  href={
                    language === "es" ? "/pdfs/cv.pdf" : "/pdfs/cvenglish.pdf"
                  }
                  target="_blank"
                  className="btn bg-blue-500/10 hover:bg-blue-500 border-blue-500/10 hover:border-blue-500 text-blue-500 hover:text-white rounded-md ms-1"
                >
                  {t("download_cv")}
                </Link>
              </div>
            </div>
            <div data-animate="scale-in" className="relative">
              <div className="absolute inset-0 bg-[radial-gradient(circle,rgba(59,130,246,0.15)_0%,transparent_70%)] scale-125 -z-10 animate-glow-pulse"></div>
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{
                  height: "auto",
                  width: "100%",
                  aspectRatio: "516/535",
                  transform: 'translateY(var(--scroll-y, 0))',
                }}
                src="/images/avatar.png"
                alt=""
              />
              <div data-animate="fade-up" data-delay="0" className="absolute lg:bottom-20 md:bottom-10 bottom-2 ltr:md:-left-5 ltr:left-2 rtl:md:-right-5 rtl:right-2 p-4 rounded-lg shadow-md dark:shadow-gray-800 bg-white dark:bg-slate-900 m-3 w-44 text-center">
                <span className="text-3xl font-medium mb-0 text-blue-400">
                  <span className="counter-value font-bold" data-target="125">
                    {" "}
                    <CountUp
                      start={0}
                      className="counter-value"
                      end={15}
                      duration={2.75}
                    />
                  </span>
                  +
                </span>
                <h6 className="text-sm text-slate-400 mt-1">
                  {t("projects_completed")}
                </h6>
              </div>
              <div data-animate="fade-up" data-delay="1" className="absolute lg:top-80 md:top-56 top-48 ltr:md:-right-0 ltr:right-2 rtl:md:-left-0 rtl:left-2 p-4 rounded-lg shadow-md dark:shadow-gray-800 bg-white dark:bg-slate-900 m-3 w-44 text-center">
                <h6 className="font-semibold">Full Stack</h6>
                <h6 className="text-sm text-slate-400 mt-1">
                  {t("years_experience", { years: getYearsOfExperience() })}
                </h6>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="relative">
        <div className="absolute block w-full h-auto bottom-[25px] z-1 left-0">
          <Link href="#about">
            <i className="mdi mdi-arrow-down absolute top-0 left-0 right-0 text-center inline-flex items-center justify-center rounded-full bg-white dark:bg-slate-900 h-12 w-12 mx-auto shadow-md dark:shadow-gray-800"></i>
          </Link>
        </div>
      </div>
    </>
  );
};
