"use client"
import {
  Hero,
  About,
  Services,
  Banner,
  Experience,
  Projects,
  Clients,
  Blogs,
  Contact,
} from "../views";

const HomeContainer = () => {


  return (
    <main>

        <>
          <Hero />
          <About />
          {/* <Services /> */}
          {/* <Banner /> */}
          <Experience />
          <Projects />
          {/* <Clients /> */}
          {/* <Blogs /> */}
          <Contact />
        </>
      
    </main>
  );
};

export default HomeContainer;
