"use client";
import React, { useEffect } from "react";
import HomeContainer from "./home/container";

export default function Index() {
  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("dir", "ltr");
      document.documentElement.classList.add("dark");
    }
  }, []);
  return <HomeContainer />;
}
