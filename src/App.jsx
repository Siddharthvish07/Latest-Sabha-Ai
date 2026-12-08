import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import HeroSection from './sections/HeroSection.jsx'
import AboutSection from './sections/AboutSection.jsx'
import HowItWorksSection from './sections/HowItWorksSection.jsx'
import FeaturesSection from './sections/FeaturesSection.jsx'
import ModulesSection from './sections/ModulesSection.jsx'
import WhyChooseSection from './sections/WhyChooseSection.jsx'
import FAQSection from './sections/FAQSection.jsx'
import ContactSection from './sections/ContactSection.jsx'

function App() {
  return (
    <div className="atcs-site">
      <Header />
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <ModulesSection />
        <HowItWorksSection />
        <WhyChooseSection />
        <FAQSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  )
}

export default App





