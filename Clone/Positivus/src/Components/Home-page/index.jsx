import React from 'react'
import Hero from './Hero-Page'
import Brands from './logos'
import Services from './Services'
import CaseStudies from './Proposal-Case-Study'
import ContactUs from './Contact-Us'
import Team from './Team'
import WorkingProcess from './Working-Process'
import Testimonials from './Testimonials'



function HomePage() {
  return (
    <>
      <Hero />
      <Brands />
          <Services />
      <CaseStudies />
      <WorkingProcess/>
      <Team />
      <Testimonials/>
         <ContactUs/>
    </>
  )
}

export default HomePage
