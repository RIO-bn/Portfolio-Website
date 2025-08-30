import Header from './components/Header.jsx'
import Hero from './components/Hero.jsx'
import Skills from './components/Skills.jsx'
import About from './components/About.jsx'
import Experience from './components/Experiences.jsx'
import Projects from './components/Projects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
export default function App() {
  
  return (
    <main>
      {/* Your application content goes here */  }
      <img src="/gradient.png" className="absolute top-0 right-0 opacity-60 -z-1"></img>

      
      <div className="h-0 w-[40rem] absolute top-[20%] right-[-5%] shadow-[0_0_900px_20px_#e99b63] -rotate-[30deg]-z-10"></div>

      <Header />
      
      <Hero/>
      <About></About>
      <Skills />
      <Experience/>
      <Projects />
      <Contact />
      <Footer />
    </main>
  )
}