"use client";
import React, { useEffect } from "react";
import HomeContainer from "./home/container";
import Navbar from "./common/navbar/Navbar";
import { Footer } from "./common/footer/Footer";
import Switcher from "./common/swich/Switcher";

export default function Index() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("dir", "ltr");
      document.documentElement.classList.add("dark");
    }
  }, []);
  return (
    <>
      <Navbar />
      <HomeContainer />
      <Switcher />
      <Footer />
    </>
  );
}
