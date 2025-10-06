import Navbar from "./Components/React-Task/HomePage/navbar"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import HeroSection from "./Components/React-Task/HomePage/hero"
import ServicesFeedback from "./Components/React-Task/HomePage/ServicesFeedback"
import ServicesSection from "./Components/React-Task/HomePage/services"
import ContactUs from "./Components/React-Task/HomePage/ContactUs"
import ProductPage from "./Components/React-Task/Products/Main-Products-Page"
import ServicesPage from "./Components/React-Task/Services/Main-Services-Page"
import OurWork from "./Components/React-Task/Our Work/Main-Our-Work-Page"
function App() {


  return (

    <BrowserRouter>
      <Navbar />
      <Routes>

        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <ServicesSection />
              <ServicesFeedback />
              <ContactUs />
            </>
          }
        />

        <Route path="/products" element={<ProductPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/our-work" element={<OurWork />} />


      </Routes>
    </BrowserRouter>


  )
}

export default App
