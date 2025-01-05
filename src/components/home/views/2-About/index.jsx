import React from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  expertiseDataGeneral, 
  expertiseDataLenguages, 
  expertiseDataBackEnd, 
  expertiseDataDataBase, 
  expertiseDataFrontEnd, 
  expertiseDataMobile, 
  expertiseDataCloud 
} from "../../../../Data/skills-data";
import CountUp from "react-countup";
import { useTranslation } from "react-i18next";
import ReactIcon from "./components/React-icon";
import JavaScriptIcon from "./components/Javascript-icon";

export const About = () => {
  const { t } = useTranslation();

  return (
    <section className="relative md:py-24 py-16" id="about">
      <div className="container">
        <div className="grid lg:grid-cols-12 md:grid-cols-2 grid-cols-1 items-center gap-[30px]">
          <div className="relative lg:col-span-5 lg:px-8">
            <div className="relative">
              <div className="absolute inset-0 border dark:border-gray-800 rounded-full -mt-[10px] -ms-3 h-[100%] w-[100%] -z-1"></div>
              <Image
                src="/images/avatar2.png"
                alt=""
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "auto", width: "100%", aspectRatio: "455/512" }}
                className="rounded-full shadow-md shadow-gray-200 dark:shadow-gray-800"
              />
              <div className="absolute lg:bottom-20 md:bottom-10 bottom-6 ltr:lg:-right-16 rtl:lg:-left-16 ltr:md:-right-8 rtl:md:-left-8 ltr:right-0 rtl:left-0 p-4 rounded-lg shadow-md dark:shadow-gray-800 bg-white dark:bg-slate-900 m-3 w-44 text-center">
                <h6 className="font-semibold">{t("web_developer")}</h6>
                <span className="text-2xl font-medium text-amber-500 mb-0">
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
          <div className="lg:col-span-7">
            <div className="lg:ms-5">
              <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
                {t("about_title")}
              </h3>

              <p className="text-slate-400 max-w-xl text-[15px]">
                {t("about_paraph")}
              </p>
              <p className="text-slate-400 max-w-xl text-[15px] mt-6">
                {t("about_paraph2")}
              </p>
              <p className="text-slate-400 max-w-xl text-[15px] mt-6">
                {t("about_paraph3")}
              </p>

              <div className="mt-6">
                <Link
                  href="#project"
                  className="btn bg-amber-500/10 hover:bg-amber-500 border-amber-500/10 hover:border-amber-500 text-amber-500 hover:text-white rounded-md me-2 mt-2"
                >
                  {t("see_work")}
                </Link>
              </div>
            </div>
          </div>
        </div>
        {/* <div className="absolute top-0 left-[10vw]">
          <ReactIcon />
        </div>
        <div className="absolute bottom-0 left-0 ">
          <JavaScriptIcon />
        </div> */}
      </div>
      <div className="container md:mt-24 mt-16">
        <div className="grid grid-cols-1 text-center">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title")}
          </h3>
          <p className="text-slate-400 max-w-xl mx-auto text-[15px]">
            {t("tech_paraph")}
          </p>
        </div>
      </div>

{/* 

      <div className="container">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_general")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px]">
          {expertiseDataGeneral.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div> */}


      <div className="container mt-16">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_languages")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px]">
          {expertiseDataLenguages.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      <div className="container mt-16">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_backend")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px]">
          {expertiseDataBackEnd.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      <div className="container mt-16">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_database")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px]">
          {expertiseDataDataBase.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      <div className="container mt-16">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_frontend")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px]">
          {expertiseDataFrontEnd.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      


      <div className="container mt-16">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_cloud")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1  gap-[30px]">
          {expertiseDataCloud.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>


      <div className="container mt-16">
        <div className="grid grid-cols-1 text-start">
          <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
            {t("tech_title_mobile")}
          </h3>
        </div>
        <div className="grid lg:grid-cols-4 md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-[30px]">
          {expertiseDataMobile.map((item, index) => {
            return (
              <div
                className="flex group shadow cursor-pointer shadow-gray-200 dark:shadow-gray-800 dark:hover:shadow-gray-700 items-center p-3 rounded-lg bg-white dark:bg-slate-900 "
                key={index}
              >
                <div className="flex items-center justify-center h-[45px] min-w-[45px] -rotate-45 bg-amber-500/10 group-hover:bg-amber-500 text-amber-500 group-hover:text-white text-center rounded-xl me-5 transition-all duration-500">
                  <div className="rotate-45">{item.Icon}</div>
                </div>
                <div className="flex-1">
                  <h4 className="mb-0 text-[17px] font-medium">{item.title}</h4>
                </div>
              </div>
            );
          })}
        </div>
      </div>



    </section>
  );
};
