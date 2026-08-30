import {
  Hero,
  AboutUs,
  Services,
  Banner,
  Experience,
  Projects,
  Clients,
  Blogs,
  Contact,
  Contributions,
} from "../views";

const HomeContainer = () => {


  return (
    <main>

        <>
          <Hero />
          <AboutUs />
          <Services />
          <Banner />
          <Experience />
          <Projects />
          <Contributions />
          {/* <Clients /> asd */}
          {/* <Blogs /> */}
          <Contact />
        </>
      
    </main>
  );
};

export default HomeContainer;
