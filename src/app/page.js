'use client'
import React,{useEffect, useState} from "react";
import dynamic from 'next/dynamic'
import HeroTwo from "./components/HeroTwo";
import HeroThree from "./components/HeroThree";

const Navbar = dynamic(() => import('./components/Navbar'));
const HeroOne = dynamic(() => import('./components/HeroOne'));
const AboutUs = dynamic(() => import('./components/AboutUs'));
const Services = dynamic(() => import('./components/Service'));
const CTABanner = dynamic(() => import('./components/CTABanner'));
const Experience = dynamic(() => import('./components/Experience'));
const Projects = dynamic(() => import('./components/Projects'));
const Clients = dynamic(() => import('./components/Clients'));
const PublicWebs = dynamic(() => import('./components/PublicWebs'));
const GetInTouch = dynamic(() => import('./components/GetInTouch'));
const Footer = dynamic(() => import('./components/Footer'));
const Switcher = dynamic(() => import('./components/Switcher'));

export default function Index(){
    document.documentElement.classList.add('dark');
    const [loading,setLoading] = useState(true)
    useEffect(() => {
        if (typeof window !== "undefined"){
            document.documentElement.setAttribute("dir", "ltr");
        }
      }, []);

    return(
        <>
            <Navbar/>
            <HeroOne/>
            <AboutUs/>
            <Services/>
            <CTABanner/>
            <Experience/>
            <Projects/>
            <Clients/>
            <PublicWebs/>
            <GetInTouch/>
            <Footer/>
            <Switcher/>
        </>
    )
}