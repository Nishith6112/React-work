import { Link } from "react-router-dom";
function Navbar() {
    return (
        // navbar -section
        <div className="fixed top-0 left-0 z-50 w-full opacity-90">
            <div className="flex bg-amber-50 items-center justify-between px-4 py-6">

                <Link
                    to="/"
                    className="bg-amber-50 text-black font-bold border-2 rounded-xl text-b-xl px-4 py-2 inline-block">
                    AD.TECH
                </Link>

                <div className="space-x-8 text-lg font-bold text-gray-700">
                    <Link
                        to="/our-work"
                        className="bg-amber-50 border-2 rounded-xl px-4 py-2 hover:bg-[#5E936C]">
                        Our Work
                    </Link>
                    <Link
                        to="/products"
                        className="bg-amber-50 border-2 rounded-xl px-4 py-2 hover:bg-[#5E936C]">
                        Products
                    </Link>
                    <Link
                        to="/services"
                        className="bg-amber-50 border-2 rounded-xl px-4 py-2 hover:bg-[#5E936C]">
                        Services
                    </Link>
                </div>
            </div>
        </div>
    )
}
export default Navbar

