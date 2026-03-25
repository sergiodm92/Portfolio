import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { expertiseData } from "../../../../Data/data";
import CountUp from "react-countup";
import { useTranslation } from "react-i18next";
import ReactIcon from "./components/React-icon";
import JavaScriptIcon from "./components/Javascript-icon";
import { SkillModal } from "./components/SkillModal";

export const AboutUs = () => {
  const { t } = useTranslation();
  const [selectedSkill, setSelectedSkill] = useState(null);

  return (
    <section className="relative md:py-24 py-16" id="about">
      <div className="container">
        <div className="grid lg:grid-cols-12 md:grid-cols-2 grid-cols-1 items-center gap-[30px]">
          <div className="lg:col-span-5 lg:px-8">
            <div data-animate="fade-in" className="relative">
              <div className="absolute inset-0 border dark:border-gray-800 rounded-full -mt-[10px] -ms-3 h-[100%] w-[100%] -z-1"></div>
              <Image
                src="/images/avatar2.png"
                alt=""
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "auto", width: "100%", aspectRatio:"455/512" }}
                className="rounded-full shadow-md shadow-gray-200 dark:shadow-gray-800"
              />
              <div className="absolute lg:bottom-20 md:bottom-10 bottom-6 ltr:lg:-right-16 rtl:lg:-left-16 ltr:md:-right-8 rtl:md:-left-8 ltr:right-0 rtl:left-0 p-4 rounded-lg shadow-md dark:shadow-gray-800 bg-white dark:bg-slate-900 m-3 w-44 text-center">
                <h6 className="font-semibold">{t("web_developer")}</h6>
                <span className="text-2xl font-medium text-blue-500 mb-0">
                  <span className="counter-value font-bold" data-target="7">
                    <CountUp
                      start={7}
                      className="counter-value"
                      end={20}
                      duration={2.75}
                    />
                  </span>
                  +
                </span>
                <span className="text-sm text-slate-400">
                  <br /> {t("technologies")}
                </span>
              </div>
            </div>
          </div>
          <ReactIcon />
          <JavaScriptIcon />
          <div className="lg:col-span-7">
            <div className="lg:ms-5">
              <h3 data-animate="fade-up" className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
                {t("about_title")}
              </h3>

              <p data-animate="fade-up" data-delay="1" className="text-slate-400 max-w-xl text-[15px]">
                {t("about_paraph")}
              </p>
              <p className="text-slate-400 max-w-xl text-[15px] mt-6">
                {t("about_paraph2")}
              </p>

              <div data-animate="fade-up" data-delay="2" className="mt-6">
                <Link
                  href="#project"
                  className="btn bg-blue-500/10 hover:bg-blue-500 border-blue-500/10 hover:border-blue-500 text-blue-500 hover:text-white rounded-md me-2 mt-2"
                >
                  {t("see_work")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="container md:mt-24 mt-16">
        <div data-animate="fade-up" className="grid grid-cols-1 pb-8 text-center">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title")}
          </h3>
          <p className="text-slate-400 max-w-xl mx-auto text-[15px]">
            {t("tech_paraph")}
          </p>
        </div>

        {[
          { key: "frontend", label: "Frontend" },
          { key: "backend", label: "Backend" },
          { key: "database", label: "Database & Cloud" },
          { key: "tools", label: "Tools" },
        ].map((cat, catIndex) => {
          const items = expertiseData.filter((item) => item.category === cat.key);
          return (
            <div key={cat.key} data-animate="fade-up" data-delay={catIndex} className="mb-8">
              <h6 className="text-sm font-semibold text-blue-400 uppercase tracking-wider mb-4">
                {cat.label}
              </h6>
              <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-2 gap-4">
                {items.map((item, index) => (
                  <div
                    key={index}
                    onClick={() => setSelectedSkill(item)}
                    className="group flex items-center gap-3 p-4 rounded-xl bg-white dark:bg-slate-900/60 dark:backdrop-blur-sm border border-blue-500/10 dark:border-blue-500/15 hover:border-blue-500/40 hover:shadow-lg hover:shadow-blue-500/15 hover:-translate-y-1 transition-all duration-300 cursor-pointer"
                  >
                    <div className="flex items-center justify-center h-10 w-10 rounded-lg bg-blue-500/10 group-hover:bg-blue-500 text-blue-500 group-hover:text-white transition-all duration-500 shrink-0">
                      <div className="scale-75">{item.Icon}</div>
                    </div>
                    <h4 className="text-[15px] font-medium">{item.title}</h4>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
      {selectedSkill && (
        <SkillModal skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
      )}
    </section>
  );
};
