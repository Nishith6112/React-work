import React from "react"
import { BrowserRouter, Route, Routes } from "react-router-dom"
import Navbar from "./Components/Home-page/NavBar"
import AboutUs from "./Components/About-Us/About"
import Blog from "./Components/Blog/Blog-Page"
import PricingPage from "./Components/Pricing/Pricing-Page"
import ServivesPage from "./Components/Services-Section/Servives-Page"
import UseCasePage from "./Components/Use-Cases/Use-Case-page"
import RequestButton from "./Components/Request-Button/Request-Button"
import HomePage from "./Components/Home-page"


function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about-us" element={<AboutUs />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/services-section" element={<ServivesPage />} />
        <Route path="/use-case" element={<UseCasePage />} />
        <Route path="/quote" element={<RequestButton />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
