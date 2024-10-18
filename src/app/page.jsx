"use client";
import React, { useState, useEffect } from "react";
import HomeContainer from "../components/home/container";
import Loader from "../components/common/loader";
import MainLayout from "../components/layouts/MainLayout";

export default function Index() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    if (typeof window !== "undefined") {
      document.documentElement.setAttribute("dir", "ltr");
      document.documentElement.classList.add("dark");
    }

    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 3000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : (
        <>
          <MainLayout>
            <HomeContainer />

          </MainLayout>
        </>
      )}
    </>
  );
}
