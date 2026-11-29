import Intro from '@/components/intro'
import AboutSection from '@/components/about'
import Experience from '@/components/experience';
import Skills from '@/components/skills';
import Projects from '@/components/projects';
import Footer from '@/components/contact-footer';

export default function Home() {

  return (
    <>
   <Intro/>
   <AboutSection/>
   <Experience/>
   <Skills/>
   <Projects/>
   <Footer/>
    </>
  );
}