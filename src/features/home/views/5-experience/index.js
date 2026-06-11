import React from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import {
  experienceData,
  calculateMonths,
  getTotalExperience,
} from "@/Data/experience";

const timelineItemClass =
  "ms-8 md:ms-0 relative after:content-[''] after:absolute after:top-[9px] after:rounded-full after:z-10 after:w-2.5 after:h-2.5 after:bg-blue-500 md:after:mx-auto ltr:md:after:right-0 ltr:md:after:left-0 rtl:md:after:left-0 rtl:md:after:right-0 ltr:after:-left-9 rtl:after:-right-9 before:content-[''] before:absolute md:before:mx-auto ltr:md:before:right-0 ltr:md:before:left-0 ltr:before:-left-11 rtl:md:before:left-0 rtl:md:before:right-0 rtl:before:-right-11 before:rounded-full before:z-10 before:border-2 before:border-dashed before:border-gray-200 dark:before:border-gray-700 before:top-0 before:w-7 before:h-7 before:bg-white dark:before:bg-slate-900";

export const Experience = () => {
  const { t } = useTranslation();
  const now = new Date();

  return (
    <section
      className="relative md:py-24 py-16 bg-gray-50 dark:bg-slate-800"
      id="experience"
    >
      <div className="container">
        <div className="grid grid-cols-1 pb-8 text-center">
          <h3 data-animate="fade-up" className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("Experiences.title")}
          </h3>

          <p className="text-slate-400 max-w-xl mx-auto text-[15px]">
            {t("Experiences.subtitle")}
          </p>

          <span className="mt-4 mx-auto inline-block px-4 py-1.5 rounded-full bg-blue-500/10 text-blue-500 text-sm font-medium">
            {t("Experiences.total")}: {getTotalExperience()}
          </span>
        </div>

        <div className="grid grid-cols-1 mt-8">
          <div className="relative after:content-[''] after:absolute after:top-0 ltr:md:after:right-0 ltr:md:after:left-0 rtl:md:after:left-0 rtl:md:after:right-0 after:w-px after:h-full md:after:m-auto after:border-s-2 after:border-dashed after:border-gray-200 dark:after:border-gray-700 ms-3 md:ms-0">
            {experienceData.map((exp, index) => {
              const isLeft = exp.side === "left";
              const duration = exp.startDate
                ? ` (${calculateMonths(exp.startDate, exp.endDate ?? now)})`
                : "";

              return (
                <div
                  key={exp.id}
                  data-animate="fade-up"
                  data-delay={index}
                  className={`${index > 0 ? "mt-12 " : ""}${timelineItemClass}`}
                >
                  <div className="grid md:grid-cols-2">
                    <div
                      className={
                        isLeft
                          ? "md:text-end md:me-8 relative"
                          : "text-start md:ms-8 relative md:order-2"
                      }
                    >
                      {exp.logo.large ? (
                        <Image
                          src={exp.logo.src}
                          alt={exp.logo.alt}
                          height={120}
                          width={120}
                          style={{ width: "auto", height: "auto" }}
                        />
                      ) : (
                        <div
                          className={`rounded-full h-9 w-9 overflow-hidden ${
                            isLeft ? "md:ms-auto" : "md:me-auto"
                          }`}
                        >
                          <Image
                            src={exp.logo.src}
                            className={`h-full w-full object-cover ${
                              exp.logo.zoomClass ?? ""
                            }`}
                            alt={exp.logo.alt}
                            height={40}
                            width={40}
                          />
                        </div>
                      )}
                      <h5 className="my-2 font-semibold text-lg">
                        {exp.company}
                      </h5>
                      <h6 className="text-sm mb-0">
                        {exp.period}
                        {duration}
                      </h6>
                      {exp.badge && (
                        <span className="text-xs text-blue-400 font-medium">
                          {exp.badge}
                        </span>
                      )}
                    </div>

                    <div
                      className={
                        isLeft
                          ? "ltr:float-left rtl:float-right text-start md:ms-8 mt-6 md:mt-0"
                          : "ltr:float-left rtl:float-right md:text-end md:me-8 mt-6 md:mt-0 md:order-1"
                      }
                    >
                      <h5 className="title mb-1 font-semibold">{exp.role}</h5>
                      <p className="mt-3 mb-0 text-slate-400 text-[15px]">
                        {t(exp.descriptionKey)}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
