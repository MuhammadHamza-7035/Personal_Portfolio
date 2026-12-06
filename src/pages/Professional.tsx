import Hero from '../components/sections/Hero';
import StatsRow from '../components/sections/StatsRow';
import Education from '../components/sections/Education';
import Experience from '../components/sections/Experience';
import Skills from '../components/sections/Skills';
import Certifications from '../components/sections/Certifications';
import Projects from '../components/sections/Projects';

export default function Professional() {
  return (
    <>
      {/* Every section below ends with pb-section, which keeps the vertical rhythm even. */}
      <Hero />
      <StatsRow />
      <Education />
      <Experience />
      <Skills />
      <Certifications />
      <Projects />
    </>
  );
}
