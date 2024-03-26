// "use client";
// import React, { useState, useEffect } from "react";
// import HomeContainer from "./home/container";
// import Navbar from "./common/navbar/Navbar";
// import Switcher from "./common/swich/Switcher";
// import { Footer } from "./common/footer/Footer";
// import Loader from "./common/loader";

// export default function Index() {
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     if (typeof window !== "undefined") {
//       document.documentElement.setAttribute("dir", "ltr");
//       document.documentElement.classList.add("dark");
//     }

//     const timer = setTimeout(() => {
//       setIsLoading(false);
//     }, 3000);

//     return () => clearTimeout(timer);
//   }, []);

//   return (
//     <>
//       {isLoading ? (
//         <Loader />
//       ) : (
//         <>
//           <Navbar />
//           <HomeContainer />
//           <Switcher />
//           <Footer />
//         </>
//       )}
//     </>
//   );
// }
