import img from "./../../images/about us.png";
function AboutUs() {
    return (
        <section className=" pt-36 px-6">
            <div className="max-w-4xl mx-auto text-center">
                <h2 className="text-4xl font-bold text-gray-800 mb-6">About Us</h2>
                <p className="text-lg text-gray-600 leading-relaxed  mb-6">
                    Welcome to <span className="font-semibold text-red-600">Our Company</span>!
                    We are a team of passionate developers and designers dedicated to creating modern,
                    user-friendly, and scalable digital solutions.
                </p>
                <p className="text-lg text-gray-600 leading-relaxed mb-6">
                    Our mission is simple: to make technology accessible, reliable, and impactful for
                    businesses and individuals alike.
                    With innovation and integrity, we strive to deliver outstanding results that matter.
                </p>
                <img
                    src={img}
                    alt="About Us"
                    className="h-[200px] w-[300px] shadow-lg flex justify-center items-center mx-auto"
                />
            </div>
        </section>
    );
}

export default AboutUs;
