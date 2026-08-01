import Navbar from '../components/Navbar'
import MainSection from '../components/MainSection'
import HowItWorks from '../components/HowItWorks'
import About from '../components/About'
import Service from '../components/Service'
import PatientDashboardPreview from '../components/PatientDashboardPreview'
import DoctorDashboardPreview from '../components/DoctorDashboardPreview'
import FAQSection from '../components/FAQSection'
import Footer from '../components/Footer'

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <MainSection />
      <HowItWorks />
      <About />
      <div id="find-doctor">
        <Service />
      </div>

      <PatientDashboardPreview />
      <DoctorDashboardPreview />
      <FAQSection />
      <Footer />
    </div>
  )
}