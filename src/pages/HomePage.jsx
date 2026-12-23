
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import AboutSection from '../components/AboutSection'
import WeddingServices from '../components/WeddingServices'
import DestinationWeddings from '../components/DestinationWeddings'
import HowItWorks from '../components/HowItWorks'
import FeaturedVendors from '../components/FeaturedVendors'
import WeddingGallery from '../components/WeddingGallery'
import DreamWedding from '../components/DreamWedding'
import Testimonials from '../components/Testimonials'
import Footer from '../components/Footer'

function HomePage({ setModal, setNotice }) {
  return (
    <main id="home">

      {/* 1. NAVBAR */}
      <Navbar
        setModal={setModal}
        setNotice={setNotice}
      />

      {/* 2. HERO */}
      <Hero setModal={setModal} />

      {/* 3. ABOUT */}
      <AboutSection />

      {/* 4. WEDDING SERVICES */}
      <WeddingServices />

      {/* 5. DESTINATION WEDDINGS */}
      <DestinationWeddings />

      {/* 6. HOW IT WORKS */}
      <HowItWorks />

      {/* 7. FEATURED VENDORS */}
      <FeaturedVendors />

      {/* 8. WEDDING GALLERY */}
      <WeddingGallery />

      {/* 9. DREAM WEDDING */}
      <DreamWedding />

      {/* 10. TESTIMONIALS */}
      <Testimonials />

      {/* 11. FOOTER */}
      <Footer />

    </main>
  )
}

export default HomePage
