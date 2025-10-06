import john from "./../../images/JohnSmith.png";
import jane from "./../../images/Jane-Doe.png";
import michael from "./../../images/Michael-Brown.png";
import emily from "./../../images/Emily-Johnson.png";
import brian from "./../../images/Brian-Williams.png";
import sarah from "./../../images/Sarah-Kim.png";
import linkedinLogo from "./../../images/Linkedin-icon.png";

function Team() {
    const teamMembers = [
        {
            name: "John Smith",
            role: "CEO and Founder",
            experience:
                "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
            image: john,
            linkedin: "https://www.linkedin.com/",
        },
        {
            name: "Jane Doe",
            role: "Director of Operations",
            experience:
                "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
            image: jane,
            linkedin: "https://www.linkedin.com/",
        },
        {
            name: "Michael Brown",
            role: "Senior SEO Specialist",
            experience:
                "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
            image: michael,
            linkedin: "https://www.linkedin.com/",
        },
        {
            name: "Emily Johnson",
            role: "PPC Manager",
            experience:
                "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
            image: emily,
            linkedin: "https://www.linkedin.com/",
        },
        {
            name: "Brian Williams",
            role: "Social Media Specialist",
            experience:
                "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
            image: brian,
            linkedin: "https://www.linkedin.com/",
        },
        {
            name: "Sarah Kim",
            role: "Content Creator",
            experience:
                "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
            image: sarah,
            linkedin: "https://www.linkedin.com/",
        },
    ];

    return (
        <div className="p-10 bg-white">
            <div className="flex gap-4 mb-10">
                <h2 className="bg-lime-400 text-black px-3 py-1  rounded-sm font-semibold inline-block">Team</h2>
                <p className=" text-gray-600 mt-2">
                    Meet the skilled and experienced team behind our <br /> successful digital
                    marketing strategies
                </p>
            </div>

            <div className="grid  sm:grid-cols-2 md:grid-cols-3 gap-8">
                {teamMembers.map((member, index) => (
                    <div
                        key={index}
                        className="relative rounded-2xl shadow-md border p-6 bg-white  hover:shadow-lg transition flex items-start gap-4">

                    
                        <a
                            href={member.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="absolute top-4 right-4">
                            <img src={linkedinLogo} alt="LinkedIn" className="w-6 h-6" />
                        </a>

                  
                        <div className="relative w-16 h-16  rotate-45 flex items-center justify-center overflow-hidden shrink-0">
                            <img
                                src={member.image}
                                alt={member.name}
                                className="w-14 h-14 object-cover -rotate-45"
                            />
                        </div>

                        {/* Text Section */}
                        <div className="flex-1">
                            <h3 className="font-bold text-lg">{member.name}</h3>
                            <p className="text-gray-500 text-sm">{member.role}</p>
                            <div className="mt-5 border-t border-gray-300 my-2"></div>
                            <p className="flex justify-center items-center text-gray-700 text-sm">{member.experience}</p>
                        </div>
                    </div>
                ))}
            </div>

            {/* Button */}
            <div className="flex justify-end text-center mt-10">
                <button className="px-6 py-3 bg-black text-white rounded-lg shadow-md hover:bg-gray-800 transition">
                    See all team
                </button>
            </div>
        </div>
    );
}

export default Team;
