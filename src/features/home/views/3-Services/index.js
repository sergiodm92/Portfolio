import React from "react";
import Link from "next/link";
import { servicesData } from "../../../../Data/data";
import { useTranslation } from "react-i18next";

export const Services = () => {
  const { t } = useTranslation();
  return (
    <section
      className="relative md:py-24 py-16 bg-gray-50 dark:bg-slate-800"
      id="service"
    >
      <div className="container">
        <div className="grid grid-cols-1 pb-8 text-center">
          <h3 data-animate="fade-up" className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("Services.title")}
          </h3>

          <p className="text-slate-400 max-w-xl mx-auto text-[15px]">
            {t("Services.subtitle")}
          </p>
        </div>

        <div className="grid lg:grid-cols-3 md:grid-cols-2 grid-cols-1 mt-8 gap-[30px]">
          {servicesData.map((item, index) => {
            const Icon = item.Icon;
            return (
              <div
                data-animate="fade-up"
                data-delay={index}
                className="px-6 py-10 shadow shadow-gray-200 hover:shadow-md dark:shadow-gray-800 dark:hover:shadow-gray-700 transition duration-500 rounded-2xl bg-white dark:bg-slate-900/60 dark:backdrop-blur-sm border border-blue-500/10 dark:border-blue-500/15 shadow-md shadow-blue-500/10 hover:shadow-lg hover:shadow-blue-500/15 hover:border-blue-500/25 dark:hover:border-blue-500/40"
                key={index}
              >
                <Icon className="h-10 w-10 stroke-1 text-blue-500" />

                <div className="content mt-7">
                  <Link
                    href=""
                    className="title h5 text-[17px] font-medium hover:text-blue-500"
                  >
                    {t(item.title)}
                  </Link>
                  <p className="text-slate-400 mt-3 text-[15px]">
                    {t(item.desc)}
                  </p>

                  {/* <div className="mt-5">
                            <Link href="" className="hover:text-blue-500 dark:hover:text-blue-500 after:bg-blue-500 dark:text-white transition duration-500 inline-flex items-center gap-1">Read More <Unicons.UilArrowRight width={16}/></Link>
                        </div> */}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
