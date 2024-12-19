"use client";
import React, { useEffect, useState, useCallback } from "react";
import Link from "next/link";
import { animateScroll as scroll } from "react-scroll";
import * as Unicons from "@iconscout/react-unicons";

const ScrollToTop = () => {

    const [scrollProgress, setScrollProgress] = useState(0);
    const [scrollToTops, setScrollToTops] = useState(false);

    const scrollToTop = useCallback(() => {
        scroll.scrollToTop({
            duration: 500,
            smooth: true,
        });
    }, []);

    const handleScroll = useCallback(() => {
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPosition = window.scrollY;

        setScrollToTops(scrollPosition >= 500);

        const progress = (scrollPosition / scrollHeight) * 100;
        setScrollProgress(progress);
    }, []);

    useEffect(() => {
        if (typeof window !== "undefined") {
            window.addEventListener("scroll", handleScroll);
        }

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [handleScroll]);

    return (
        <Link
            href="#"
            onClick={scrollToTop}
            id="back-to-top"
            className={`${scrollToTops
                ? "fixed text-lg rounded-full z-10 bottom-5 right-5 h-12 w-12 text-center bg-amber-500 text-white leading-9 flex items-center justify-center "
                : "hidden"
                }`}
        >
            <div
                className="relative w-12 h-12 border-4 rounded-full z-9 flex items-center justify-center"
                style={{
                    background: `conic-gradient(#ea580c ${scrollProgress}%, #ffa80f ${scrollProgress}%)`,
                }}
            >
                <div className="flex items-center justify-center relative w-10 h-10 border-4 rounded-full z-12 bg-amber-500">
                    <Unicons.UilArrowUp width={18} />
                </div>
            </div>
        </Link>
    );
};

export default ScrollToTop;
