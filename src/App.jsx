import Header from "./components/Header";
import Section from "./components/Section";
import CustomCursor from "./components/customCursor";
import EducationCard from "./components/EducationCard";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Skills from "./components/Skills";


function App() {
  return (
    <>
      <Header />

      <section id="home">
        <Section />
      </section>

      <CustomCursor />

      <section id="education">
        <EducationCard />
      </section>

      <section id="skills">
        <Skills />
      </section>

      <section id="projects">
        <Projects />
      </section>

      <section id="experience">
        <Experience />
      </section>

      <section id="contact">
        <Contact />
      </section>
    </>
  );
}

export default App;