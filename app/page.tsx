import {Header, Hero, SiteMotion} from '../components/SiteShell';
import Projects from '../components/projects/Projects';
import {About, Expertise, Experience, Notes} from '../components/career/Career';
import Contact, {SiteFooter} from '../components/Contact';

export default function Page(){
  return <SiteMotion>
    <a className="skip-nav" href="#main">Skip to content</a>
    <Header/>
    <main id="main">
      <Hero/>
      <Projects/>
      <About/>
      <Expertise/>
      <Experience/>
      <Notes/>
      <Contact/>
    </main>
    <SiteFooter/>
  </SiteMotion>;
}
