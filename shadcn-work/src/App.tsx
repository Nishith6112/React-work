// App.tsx
import { BrowserRouter, Routes, Route } from "react-router-dom";
import HeroPage from "./components/Homepage/hero";
import Services from "./components/Homepage/services";
import ContactUs from "./components/Homepage/contact-us";
import LearnMore from "./components/Homepage/learn-more";
import Signup from "./components/Homepage/signup"; // signup/create account page

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HeroPage />} />
        <Route path="/learn-more" element={<LearnMore />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/contact-us" element={<ContactUs />} />
      </Routes>
      <Services />
      <ContactUs />
    </BrowserRouter>
  );
}

export default App;
