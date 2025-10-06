import { useState } from "react";

const steps = [
    {
        id: 1,
        title: "Consultation",
        description:
            "During the initial consultation, we will discuss your business goals and objectives, target audience, and current marketing efforts. This will allow us to understand your needs and tailor our services to best fit your requirements.",
    },
    {
        id: 2,
        title: "Research and Strategy Development",
        description:
            "We analyze market trends, competitors, and your target audience to create a strong and actionable marketing strategy.",
    },
    {
        id: 3,
        title: "Implementation",
        description:
            "We execute the planned strategies across chosen platforms ensuring alignment with your business objectives.",
    },
    {
        id: 4,
        title: "Monitoring and Optimization",
        description:
            "We continuously track performance, identify opportunities, and refine campaigns to achieve maximum results.",
    },
    {
        id: 5,
        title: "Reporting and Communication",
        description:
            "We provide regular reports with insights, progress updates, and transparent communication.",
    },
    {
        id: 6,
        title: "Continual Improvement",
        description:
            "We focus on long-term growth by optimizing and enhancing strategies based on evolving business needs.",
    },
];

function WorkingProcess() {
    const [openId, setOpenId] = useState(null);

    const toggleStep = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <section className="max-w-3xl mx-auto px-4 py-10 font-sans">
            {/* Header */}
            <div className="flex items-start gap-4 mb-8">
                <span className="bg-lime-400 text-black px-3 py-1 rounded-sm font-semibold">
                    Our Working Process
                </span>
                <p className="text-sm text-gray-600">
                    Step-by-Step Guide to Achieving <br /> Your Business Goals
                </p>
            </div>


            <div className="space-y-4">
                {steps.map((step) => (
                    <div
                        key={step.id}
                        className={`rounded-2xl shadow-md border transition-all duration-300 ${openId === step.id ? "bg-lime-400" : "bg-gray-100"
                            }`}
                    >
                        <button
                            onClick={() => toggleStep(step.id)}
                            className="flex justify-between items-center w-full px-6 py-5 text-left"
                        >
                            <div className="flex items-center gap-4">
                                <span className="text-2xl font-bold">0{step.id}</span>
                                <span className="font-medium">{step.title}</span>
                            </div>
                            <span className="text-2xl font-bold">
                                {openId === step.id ? "−" : "+"}
                            </span>
                        </button>

                        {openId === step.id && (
                            <div className="px-6 pb-5 text-sm text-gray-700 border-t border-black/30">
                                {step.description}
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </section>
    );
}

export default WorkingProcess;
