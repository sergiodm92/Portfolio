import { AiFillApi } from "react-icons/ai";
import * as IconSi from "react-icons/si";
import { DiJava, DiMongodb } from "react-icons/di";
import { GrReactjs } from "react-icons/gr";

const scale_1 = 1.2

export const projects = [
  {
    title: "NestJS Telemetry",
    subtitle: "Open Source",
    image: {
      src: "/images/works/nestjs-telemetry.png",
      alt: "NestJS Telemetry dashboard showing requests, exceptions, logs and cache entries",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://sergiodm92.github.io/nestjs-telemetry/",
    },
    repository: {
      link: "https://github.com/sergiodm92/nestjs-telemetry",
    },
    npm: {
      link: "https://www.npmjs.com/package/@nestjs-telemetry/core",
    },
    technologies: [
      {
        title: "TypeScript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Nest.js",
        Icon: <IconSi.SiNestjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Node.js",
        Icon: <IconSi.SiNodedotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "SQLite",
        Icon: <IconSi.SiSqlite style={{ scale: scale_1 }} />,
      },
      {
        title: "Tailwind CSS",
        Icon: <IconSi.SiTailwindcss style={{ scale: scale_1 }} />,
      },
      {
        title: "npm",
        Icon: <IconSi.SiNpm style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "nestjs-telemetry-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  // {
  //   title: "Pikapp",
  //   subtitle: "Mobile App",
  //   image: {
  //     src: "/images/works/pikapp.png",
  //     alt: "Pikapp mobile application",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "",
  //   },
  //   technologies: [
  //     {
  //       title: "React Native",
  //       Icon: <IconSi.SiReact style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Laravel",
  //       Icon: <IconSi.SiLaravel style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "PHP",
  //       Icon: <IconSi.SiPhp style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Filament",
  //       Icon: <AiFillApi style={{ scale: 2 }} />,
  //     },
  //   ],
  //   info: {
  //     text: "pikapp-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
  {
    title: "Involve",
    subtitle: "Corporate site",
    image: {
      src: "/images/works/involvepr.png",
      alt: "Involve software solutions website",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://involvepr.com/",
    },
    technologies: [
      {
        title: "React",
        Icon: <GrReactjs style={{ scale: scale_1 }} />,
      },
      {
        title: "TypeScript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Tailwind CSS",
        Icon: <IconSi.SiTailwindcss style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: scale_1 }} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "involve-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "DR Full Code",
    subtitle: "Landing page",
    image: {
      src: "/images/works/drfullcode.png",
      alt: "DR Full Code software company website",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.drfullcode.tech/",
    },
    technologies: [
      {
        title: "React",
        Icon: <GrReactjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "drfullcode-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "OrderNow",
    subtitle: "Restaurant Platform",
    image: {
      src: "/images/works/ordernow.png",
      alt: "OrderNow restaurant management platform",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://ordernow.drfullcode.tech/",
    },
    technologies: [
      {
        title: "React",
        Icon: <GrReactjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Java",
        Icon: <DiJava style={{ scale: scale_1 }} />,
      },
      {
        title: "Spring Boot",
        Icon: <IconSi.SiSpringboot style={{ scale: scale_1 }} />,
      },
      {
        title: "PostgreSQL",
        Icon: <IconSi.SiPostgresql style={{ scale: scale_1 }} />,
      },
      {
        title: "Docker",
        Icon: <IconSi.SiDocker style={{ scale: scale_1 }} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "ordernow-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Puello Herrera & Alies",
    subtitle: "Landing & Dashboard",
    image: {
      src: "/images/works/phalegal.png",
      alt: "Puello Herrera & Alies law firm website",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://phalegal.do/",
    },
    technologies: [
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: scale_1 }} />,
      },
      {
        title: "LinkedIn",
        Icon: <IconSi.SiLinkedin style={{ scale: scale_1 }} />,
      },
      {
        title: "Instagram",
        Icon: <IconSi.SiInstagram style={{ scale: scale_1 }} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "phalegal-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  // {
  //   title: "Ricsa",
  //   subtitle: "Landing & Dashboard",
  //   image: {
  //     src: "/images/works/ricsa.png",
  //     alt: "Ricsa financial company website",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "https://ricsa.com.ar/",
  //   },
  //   technologies: [
  //     {
  //       title: "React",
  //       Icon: <GrReactjs style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "TypeScript",
  //       Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Next.js",
  //       Icon: <IconSi.SiNextdotjs style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Tailwind CSS",
  //       Icon: <IconSi.SiTailwindcss style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "HTML5",
  //       Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "CSS3",
  //       Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
  //     },
  //   ],
  //   info: {
  //     text: "ricsa-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
  {
    title: "NexEventa",
    subtitle: "Event Platform",
    image: {
      src: "/images/works/nexeventa.png",
      alt: "NexEventa event platform",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.nexeventa.com/",
    },
    technologies: [
      {
        title: "React",
        Icon: <GrReactjs style={{ scale: scale_1 }} />,
      },
      {
        title: "TypeScript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Tailwind CSS",
        Icon: <IconSi.SiTailwindcss style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "nexeventa-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Don Alberto Gestión",
    subtitle: "React App",
    image: {
      src: "/images/works/gestioncarnes.png",
      alt: "Don alberto gestión image",
    },
    images: [
      { src: "/images/works/gestioncarnes.png", alt: "Don Alberto Gestión — login" },
      { src: "/images/works/gestion2.jpg", alt: "Don Alberto Gestión — screen 2" },
      { src: "/images/works/gestion3.jpg", alt: "Don Alberto Gestión — screen 3" },
      { src: "/images/works/gestion4.jpg", alt: "Don Alberto Gestión — screen 4" },
      { src: "/images/works/gestion5.jpg", alt: "Don Alberto Gestión — screen 5" },
      { src: "/images/works/gestion6.jpg", alt: "Don Alberto Gestión — screen 6" },
      { src: "/images/works/gestion7.jpg", alt: "Don Alberto Gestión — screen 7" },
      { src: "/images/works/gestion8.jpg", alt: "Don Alberto Gestión — screen 8" },
      { src: "/images/works/gestion9.jpg", alt: "Don Alberto Gestión — screen 9" },
      { src: "/images/works/gestion10.jpg", alt: "Don Alberto Gestión — screen 10" },
    ],
    youtube: {
      link: "Xgg6sWChzWs",
    },
    website: {
      link: "",
    },
    info: {
      text: "don-alberto-description",
    },
    technologies: [
      {
        title: "Javascript",
        Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
      },
      {
        title: "Node.js",
        Icon: <IconSi.SiNodedotjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Express",
        Icon: <IconSi.SiExpress style={{ scale: scale_1 }} />,
      },
      {
        title: "React",
        Icon: <IconSi.SiReact style={{ scale: scale_1 }} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1 }} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
      {
        title: "Firebase",
        Icon: <IconSi.SiFirebase style={{ scale: scale_1 }} />,
      },
      {
        title: "Api REST",
        Icon: <AiFillApi style={{ scale: 2 }} />,
      },
      {
        title: "GitHub",
        Icon: <IconSi.SiGithub style={{ scale: 2 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },
    ],
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Instituto del Norte Gestión",
    subtitle: "React App",
    image: {
      src: "/images/works/gestionin.jpg",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "",
    },
    info: {
      text: "norte-gestion-description",
    },
    technologies: [
      {
        title: "Typescript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1}} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1 }} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
      {
        title: "Python",
        Icon: <IconSi.SiPython style={{ scale: scale_1 }} />,
      },
      {
        title: "FastAPI",
        Icon: <IconSi.SiFastapi style={{ scale: scale_1 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },
      {
        title: "Firebase",
        Icon: <IconSi.SiFirebase style={{ scale: scale_1 }} />,
      },
      {
        title: "Api REST",
        Icon: <AiFillApi style={{ scale: 2 }} />,
      },
      {
        title: "GitHub",
        Icon: <IconSi.SiGithub style={{ scale: 2 }} />,
      },
    ],
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Invitaciónes de fiestas",
    subtitle: "Invitation page",
    image: {
      src: "/images/works/wedding.jpg",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://wedding-invitation-front.vercel.app/invitation/demo",
    },
    technologies: [
      {
        title: "Typescript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1}} />,
      },
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
      {
        title: "Python",
        Icon: <IconSi.SiPython style={{ scale: scale_1 }} />,
      },
      {
        title: "FastAPI",
        Icon: <IconSi.SiFastapi style={{ scale: scale_1 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: 0.9 }} />,
      },
      {
        title: "Api REST",
        Icon: <AiFillApi style={{ scale: 2 }} />,
      },
      {
        title: "GitHub",
        Icon: <IconSi.SiGithub style={{ scale: 2 }} />,
      },
      {
        title: "Firebase",
        Icon: <IconSi.SiFirebase style={{ scale: 1}} />,
      },
    ],
    info: {
      text: "invitation-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Business Shop",
    subtitle: "Landing page",
    image: {
      src: "/images/works/bsp1.png",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.businessshop.ai",
    },
    technologies: [
      {
        title: "Javascript",
        Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <IconSi.SiNextdotjs style={{ scale: scale_1}} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1}} />,
      },
      {
        title: "React-Query",
        Icon: <IconSi.SiReactquery style={{ scale: scale_1 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
      {
        title: "Bootstrap",
        Icon: <IconSi.SiBootstrap style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "business-shop-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Business Shop Admin Panel",
    subtitle: "Dashboard",
    image: {
      src: "/images/works/adminpanel.png",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "",
    },
    technologies: [
      {
        title: "Typescript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <GrReactjs style={{ scale: scale_1}} />,
      },
      {
        title: "Material-UI",
        Icon: <IconSi.SiMui style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: scale_1 }} />,
      },
      {
        title: "React-Query",
        Icon: <IconSi.SiReactquery style={{ scale: scale_1 }} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1}} />,
      },
      {
        title: "Nest.js",
        Icon: <IconSi.SiNestjs style={{ scale: scale_1 }} />,
      },
      {
        title: "MongoDB",
        Icon: <IconSi.SiMongodb style={{ scale: scale_1 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      }
    ],
    info: {
      text: "business-shop-admin-panel-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "BSPay",
    subtitle: "Info page",
    image: {
      src: "/images/works/bspay.jpg",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.bspay.io/",
    },
    technologies: [
      {
        title: "Typescript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <GrReactjs style={{ scale: scale_1}} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1}} />,
      },
      {
        title: "React-Query",
        Icon: <IconSi.SiReactquery style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: 1.8 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
      {
        title: "Tailwind CSS",
        Icon: <IconSi.SiTailwindcss style={{ scale: 1.8 }} />,
      },
    ],
    info: {
      text: "bspay-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "BSP Broker",
    subtitle: "Info page",
    image: {
      src: "/images/works/bspbroker.jpg",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.bspbroker.io/",
    },
    technologies: [
      {
        title: "Typescript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <GrReactjs style={{ scale: scale_1}} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1}} />,
      },
      {
        title: "React-Query",
        Icon: <IconSi.SiReactquery style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: 1.8 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      },
      {
        title: "Tailwind CSS",
        Icon: <IconSi.SiTailwindcss style={{ scale: scale_1 }} />,
      },
    ],
    info: {
      text: "bspbroker-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Cantera Monbasa",
    subtitle: "Landing page",
    image: {
      src: "/images/works/monbasa0.png",
      alt: "",
    },
    images: [
      { src: "/images/works/monbasa0.png", alt: "Cantera Monbasa — home" },
      { src: "/images/works/monbasa.png", alt: "Cantera Monbasa — hero detail" },
      { src: "/images/works/monbasa1.png", alt: "Cantera Monbasa — mobile view" },
    ],
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.monbasacantera.com/",
    },
    technologies: [
      {
        title: "Javascript",
        Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <GrReactjs style={{ scale: scale_1}} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      }
    ],
    info: {
      text: "monbasa-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "BlackFrida",
    subtitle: "Landing page",
    image: {
      src: "/images/works/blackfrida3.png",
      alt: "",
    },
    images: [
      { src: "/images/works/blackfrida3.png", alt: "BlackFrida — home" },
      { src: "/images/works/blackfrida.png", alt: "BlackFrida — about section" },
      { src: "/images/works/blackfrida2.png", alt: "BlackFrida — services section" },
    ],
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.blackfrida.com.mx/",
    },
    technologies: [
      {
        title: "Javascript",
        Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <GrReactjs style={{ scale: scale_1}} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      }
    ],
    info: {
      text: "blackfrida-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Crypto Risk Landing",
    subtitle: "Landing page",
    image: {
      src: "/images/works/cryptorisk.png",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://www.cryptorisk.club/",
    },
    technologies: [
      {
        title: "Javascript",
        Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
      },
      {
        title: "React",
        Icon: <GrReactjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Bootstrap",
        Icon: <IconSi.SiBootstrap style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: 1.8 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      }
    ],
    info: {
      text: "crypto-risk-landing-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Crypto Risk Dashboard",
    subtitle: "Dapp",
    image: {
      src: "/images/works/cryptoriskdapp.png",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "https://dapp.cryptorisk.club/",
    },
    technologies: [
      {
        title: "Javascript",
        Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
      },
      {
        title: "React",
        Icon: <GrReactjs style={{ scale: scale_1 }} />,
      },
      {
        title: "Bootstrap",
        Icon: <IconSi.SiBootstrap style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: scale_1 }} />,
      },
      {
        title: "React-Query",
        Icon: <IconSi.SiReactquery style={{ scale: scale_1 }} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1}} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      }
    ],
    info: {
      text: "crypto-risk-dapp-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  {
    title: "Crypto Risk Admin Panel",
    subtitle: "Dashboard",
    image: {
      src: "/images/works/adminpanel.png",
      alt: "",
    },
    youtube: {
      link: "",
    },
    website: {
      link: "",
    },
    technologies: [
      {
        title: "Typescript",
        Icon: <IconSi.SiTypescript style={{ scale: scale_1 }} />,
      },
      {
        title: "Next.js",
        Icon: <GrReactjs style={{ scale: scale_1}} />,
      },
      {
        title: "Material-UI",
        Icon: <IconSi.SiMui style={{ scale: scale_1 }} />,
      },
      {
        title: "I18Next",
        Icon: <IconSi.SiI18Next style={{ scale: scale_1 }} />,
      },
      {
        title: "React-Query",
        Icon: <IconSi.SiReactquery style={{ scale: scale_1 }} />,
      },
      {
        title: "Redux",
        Icon: <IconSi.SiRedux style={{ scale: scale_1}} />,
      },
      {
        title: "Nest.js",
        Icon: <IconSi.SiNestjs style={{ scale: scale_1 }} />,
      },
      {
        title: "MongoDB",
        Icon: <DiMongodb style={{ scale: scale_1 }} />,
      },
      {
        title: "Figma",
        Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
      },      
      {
        title: "HTML5",
        Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
      },
      {
        title: "CSS3",
        Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
      }
    ],
    info: {
      text: "crypto-risk-admin-panel-description",
    },
    carousel: {
      positionImage: "",
    },
  },
  // {
  //   title: "Movie App",
  //   subtitle: "Landing page",
  //   image: {
  //     src: "/images/works/blackfrida3.png",
  //     alt: "",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "https://www.blackfrida.com.mx/",
  //   },
  //   technologies: [
  //     {
  //       title: "Javascript",
  //       Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Next.js",
  //       Icon: <GrReactjs style={{ scale: scale_1}} />,
  //     },
  //     {
  //       title: "Figma",
  //       Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
  //     },      
  //     {
  //       title: "HTML5",
  //       Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "CSS3",
  //       Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
  //     }
  //   ],
  //   info: {
  //     text: "movie-app-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
  // {
  //   title: "Chat App",
  //   subtitle: "Chat aplication",
  //   image: {
  //     src: "/images/works/blackfrida3.png",
  //     alt: "",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "https://www.blackfrida.com.mx/",
  //   },
  //   technologies: [
  //     {
  //       title: "Javascript",
  //       Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Next.js",
  //       Icon: <GrReactjs style={{ scale: scale_1}} />,
  //     },
  //     {
  //       title: "Figma",
  //       Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
  //     },      
  //     {
  //       title: "HTML5",
  //       Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "CSS3",
  //       Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
  //     }
  //   ],
  //   info: {
  //     text: "chat-app-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
  // {
  //   title: "The Cat App",
  //   subtitle: "Landing page",
  //   image: {
  //     src: "/images/works/blackfrida3.png",
  //     alt: "",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "https://www.blackfrida.com.mx/",
  //   },
  //   technologies: [
  //     {
  //       title: "Javascript",
  //       Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Next.js",
  //       Icon: <GrReactjs style={{ scale: scale_1}} />,
  //     },
  //     {
  //       title: "Figma",
  //       Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
  //     },      
  //     {
  //       title: "HTML5",
  //       Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "CSS3",
  //       Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
  //     }
  //   ],
  //   info: {
  //     text: "the-cat-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
  // {
  //   title: "ToDo list app",
  //   subtitle: "SPA",
  //   image: {
  //     src: "/images/works/blackfrida3.png",
  //     alt: "",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "https://www.blackfrida.com.mx/",
  //   },
  //   technologies: [
  //     {
  //       title: "Javascript",
  //       Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Next.js",
  //       Icon: <GrReactjs style={{ scale: scale_1}} />,
  //     },
  //     {
  //       title: "Figma",
  //       Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
  //     },      
  //     {
  //       title: "HTML5",
  //       Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "CSS3",
  //       Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
  //     }
  //   ],
  //   info: {
  //     text: "to-do-list-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
  // {
  //   title: "Weather App",
  //   subtitle: "SPA",
  //   image: {
  //     src: "/images/works/blackfrida3.png",
  //     alt: "",
  //   },
  //   youtube: {
  //     link: "",
  //   },
  //   website: {
  //     link: "https://www.blackfrida.com.mx/",
  //   },
  //   technologies: [
  //     {
  //       title: "Javascript",
  //       Icon: <IconSi.SiJavascript style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "Next.js",
  //       Icon: <GrReactjs style={{ scale: scale_1}} />,
  //     },
  //     {
  //       title: "Figma",
  //       Icon: <IconSi.SiFigma style={{ scale: scale_1 }} />,
  //     },      
  //     {
  //       title: "HTML5",
  //       Icon: <IconSi.SiHtml5 style={{ scale: scale_1 }} />,
  //     },
  //     {
  //       title: "CSS3",
  //       Icon: <IconSi.SiCss3 style={{ scale: scale_1 }} />,
  //     }
  //   ],
  //   info: {
  //     text: "weather-app-description",
  //   },
  //   carousel: {
  //     positionImage: "",
  //   },
  // },
];

/**
 * Normalizes a project's artwork into a gallery.
 *
 * Projects declare either a single `image` or an ordered `images` array; both
 * shapes exist in the data, so every consumer reads through this helper instead
 * of branching on the field.
 */
export const getProjectImages = (project) => {
  if (project?.images?.length) return project.images;
  return project?.image ? [project.image] : [];
};
