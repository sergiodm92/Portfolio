'use client'
import React,{useEffect} from "react";
import dynamic from 'next/dynamic';

const NavbarLight = dynamic(() => import('../components/NavbarLight'),{ssr:false});
const HeroThree = dynamic(() => import('../components/HeroThree'),{ssr:false});
const AboutUs = dynamic(() => import('../components/AboutUs'),{ssr:false});
const Services = dynamic(() => import('../components/Service'),{ssr:false});
const CTABanner = dynamic(() => import('../components/CTABanner'),{ssr:false});
const Experience = dynamic(() => import('../components/Experience'),{ssr:false});
const Projects = dynamic(() => import('../components/Projects'),{ssr:false});
const Clients = dynamic(() => import('../components/Clients'),{ssr:false});
const Blogs = dynamic(() => import('../components/PublicWebs'),{ssr:false});
const GetInTouch = dynamic(() => import('../components/GetInTouch'),{ssr:false});
const Footer = dynamic(() => import('../components/Footer'),{ssr:false});
const Switcher = dynamic(() => import('../components/Switcher'),{ssr:false});

export default function Index(){
    useEffect(() => {
        if (typeof window !== "undefined"){
            document.documentElement.setAttribute("dir", "ltr");
            document.documentElement.classList.add('light');
            
        }
      }, []);
    return(
        <>
            <NavbarLight/>
            <HeroThree/>
            <AboutUs/>
            <Services/>
            <CTABanner/>
            <Experience/>
            <Projects/>
            <Clients/>
            <Blogs/>
            <GetInTouch/>
            <Footer/>
            <Switcher/>
        </>
    )
}