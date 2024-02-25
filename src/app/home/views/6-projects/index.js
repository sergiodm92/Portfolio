"use client"
import { HiInformationCircle } from "react-icons/hi";
import React, { useState } from "react";
import Link from "next/link";
import * as Unicons from "@iconscout/react-unicons";
import Lightbox from "react-18-image-lightbox";
import "../../../../../node_modules/react-18-image-lightbox/style.css";
import Image from "next/image";
import { imagesWorksArray as images } from "../../../Data/data";
import * as IconSi from "react-icons/si";
import { useTranslation } from "react-i18next";

export const Projects = () => {
  const [photoIndex, setActiveIndex] = useState(0);
  const [isOpen, setOpen] = useState(false);
  const [project, setProject] = useState(0);
  const { t } = useTranslation();

  const handleCLick = (index) => {
    setActiveIndex(index);
    setProject(index);
    setOpen(!isOpen);
  };

  const handleCLickModal = (index) => {
    setActiveIndex(index);
    setProject(index);
    setOpen(!isOpen);
  };

  //My Work & Projects

  return (
    <>
      <section className="relative md:py-24 py-16" id="project">
        <div className="container">
          <div className="grid grid-cols-1 pb-8 text-center">
            <h3 className="mb-6 md:text-2xl text-xl md:leading-normal leading-normal font-semibold">
              {t("works_and_projects")}
            </h3>
            <p className="text-slate-400 max-w-xl mx-auto text-[15px]">
              {t("works_and_projects_description")}
            </p>
          </div>
          <div className="grid lg:grid-cols-4 md:grid-cols-4 grid-cols-1 mt-4 gap-[30px]">
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "auto", width: "100%" }}
                src="/images/works/gestioncarnes.png"
                alt=""
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  React App
                </Link>
                <span className="block text-sm text-slate-400">
                  Don Alberto Gestión
                </span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://www.youtube.com/watch?v=Xgg6sWChzWs"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <IconSi.SiYoutube width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "auto", width: "100%" }}
                src="/images/works/gestionin.jpg"
                alt=""
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  Next.js App
                </Link>
                <span className="block text-sm text-slate-400">
                  Instituto del Norte Gestión
                </span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://www.youtube.com/watch?v=Xgg6sWChzWs"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <IconSi.SiYoutube width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "auto", width: "100%" }}
                src="/images/works/wedding.jpg"
                alt=""
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  Next.js App
                </Link>
                <span className="block text-sm text-slate-400">
                  Invitación 15 años
                </span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://wedding-invitation-front.vercel.app/invitation/demo"
                  target="_blank"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilLink width={16} />
                </Link>

                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "100%", width: "100%" }}
                src="/images/works/bspay.jpg"
                alt="BSPay"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  BSPay Landing
                </Link>
                <span className="block text-sm text-slate-400">BSP Pay</span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(3)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://bspay-landing.vercel.app"
                  target="_blank"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilLink width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "100%", width: "100%" }}
                src="/images/works/bspbroker.jpg"
                alt="broker"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  Broker Landing
                </Link>
                <span className="block text-sm text-slate-400">BSP Broker</span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(3)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://bsp-broker-landing.vercel.app/"
                  target="_blank"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilLink width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "100%", width: "100%" }}
                src="/images/works/bsp1.png"
                alt=""
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  Bussiness Shop
                </Link>
                <span className="block text-sm text-slate-400">
                  Crypto Shop
                </span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://www.businessshop.ai"
                  target="_blank"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilLink width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "100%", width: "100%" }}
                src="/images/works/monbasa0.png"
                alt=""
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  Monbasa
                </Link>
                <span className="block text-sm text-slate-400">Landing</span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://www.monbasacantera.com/"
                  target="_blank"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilLink width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
            <div className="relative group overflow-hidden rounded-lg shadow shadow-slate-200 dark:shadow-gray-800">
              <Image
                height={0}
                width={0}
                sizes="100vw"
                style={{ height: "100%", width: "100%" }}
                alt=""
                src="/images/works/blackfrida3.png"
              />
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-b to-slate-900 from-transparent transition-all duration-500"></div>
              <div className="absolute bottom-0 opacity-0 group-hover:opacity-100 m-6 transition-all duration-500">
                <Link
                  href="#!"
                  className="text-white hover:text-amber-500 font-semibold transition-all duration-500"
                >
                  BlackFrida
                </Link>
                <span className="block text-sm text-slate-400">Landing</span>
              </div>
              <div className="absolute z-10 opacity-0 group-hover:opacity-100 top-1/2 -translate-y-1/2 right-0 left-0 mx-auto text-center transition-all duration-500">
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilCamera width={16} />
                </Link>
                <Link
                  href="https://www.blackfrida.com.mx/"
                  target="_blank"
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <Unicons.UilLink width={16} />
                </Link>
                <Link
                  href="#"
                  onClick={() => handleCLick(0)}
                  className="btn bg-amber-500 hover:bg-amber-600 border-amber-500 hover:border-amber-600 text-white btn-icon rounded-full lightbox"
                >
                  <HiInformationCircle width={30} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
      {isOpen && (
        <Lightbox
          mainSrc={images[project][photoIndex]}
          nextSrc={images[(photoIndex + 1) % images.length]}
          prevSrc={images[(photoIndex + images.length - 1) % images.length]}
          onCloseRequest={() => setOpen(false)}
          onMovePrevRequest={() =>
            setActiveIndex((photoIndex + images.length - 1) % images.length)
          }
          onMoveNextRequest={() =>
            setActiveIndex((photoIndex + 1) % images.length)
          }
        />
      )}
    </>
  );
};
