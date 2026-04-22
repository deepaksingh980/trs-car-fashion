"use client";
import { motion } from "framer-motion";
import { FaCheckCircle, FaTools, FaCarSide, FaHandshake } from "react-icons/fa";

const steps = [
    {
        icon: FaHandshake,
        title: "Consultation",
        description: "We discuss your vision, requirements, and budget to tailor the perfect solution for your car.",
    },
    {
        icon: FaTools,
        title: "Craftsmanship",
        description: "Our expert technicians get to work using premium materials and state-of-the-art tools.",
    },
    {
        icon: FaCarSide,
        title: "Delivery",
        description: "Walk out with a transformed vehicle that exceeds your expectations, ready for the road.",
    },
];

export default function ProcessSection() {
    return (
        <section className="py-24 bg-neutral-900 relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
                <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            </div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-bold font-outfit mb-4"
                    >
                        How We <span className="text-primary">Work</span>
                    </motion.h2>
                    <p className="text-gray-400 max-w-2xl mx-auto">
                        A seamless three-step process to give your car the makeover it deserves.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
                    {/* Connecting Line (Desktop) */}
                    <div className="hidden md:block absolute top-12 left-0 w-full h-0.5 bg-gray-800 -z-10"></div>

                    {steps.map((step, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="glass p-8 rounded-2xl md:bg-transparent md:border-none md:p-0 text-center"
                        >
                            <div className="w-24 h-24 mx-auto bg-black border-4 border-gray-800 rounded-full flex items-center justify-center text-primary mb-6 relative z-10 shadow-xl">
                                <step.icon size={32} />
                                <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white font-bold text-sm border-2 border-black">
                                    {index + 1}
                                </div>
                            </div>
                            <h3 className="text-xl font-bold mb-3 font-outfit text-white">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed">{step.description}</p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
