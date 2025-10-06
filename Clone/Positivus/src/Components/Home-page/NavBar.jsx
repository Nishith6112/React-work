import React from "react";
import logo from "../../images/Iconlogo.png"; // adjust path if different
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-white z-50 flex items-center justify-between py-4 px-8 shadow-sm">

      <div className="text-2xl font-bold flex items-center gap-2">
        <img src={logo} alt="Positivus Logo" className="w-6 h-6" />
        <span>
          <Link to='/'> Positivus</Link></span>
      </div>


    <ul className="flex space-x-8 text-gray-700 font-medium">
  <li>
    <Link to='/about-us' className="hover:text-black cursor-pointer">About us</Link>
  </li>
  <li>
    <Link to='/services-section' className="hover:text-black cursor-pointer">Services</Link>
  </li>
  <li>
    <Link to='/use-case' className="hover:text-black cursor-pointer">Use Cases</Link>
  </li>
  <li>
    <Link to='/pricing' className="hover:text-black cursor-pointer">Pricing</Link>
  </li>
  <li>
    <Link to='/blog' className="hover:text-black cursor-pointer">Blog</Link>
  </li>
</ul>


      <Link to="/quote" className="ml-6">
        <button className="ml-6 border border-black px-4 py-2 rounded-lg hover:bg-black hover:text-white transition">
          Request a quote
        </button>
      </Link>
    </nav>
  );
}

export default Navbar;
