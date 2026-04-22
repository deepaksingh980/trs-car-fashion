"use client";

import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import Testimonials from "@/components/Testimonials";
import ProcessSection from "@/components/ProcessSection";
import FAQSection from "@/components/FAQSection";
import StatsSection from "@/components/StatsSection";
import BrandsSection from "@/components/BrandsSection";
import FeaturedWorks from "@/components/FeaturedWorks";
import TransformationShowcase from "@/components/TransformationShowcase";
import { FaCar, FaCogs, FaTools, FaSprayCan, FaStar, FaShieldAlt, FaClock } from "react-icons/fa";
import { motion } from "framer-motion";
import Link from "next/link";

interface HomePageContentProps {
    banner?: any;
}

export default function HomePageContent({ banner }: HomePageContentProps) {
    const services = [
        {
            title: "Car Accessories",
            description: "Premium seat covers, floor mats, infotainment systems, and more to upgrade your ride.",
            icon: FaCar,
        },
        {
            title: "AC Repair & Service",
            description: "Complete air conditioning diagnostics, gas refilling, and cooling solutions.",
            icon: FaTools,
        },
        {
            title: "Exterior Modification",
            description: "Custom wraps, body kits, spoilers, and paint protection films (PPF).",
            icon: FaSprayCan,
        },
        {
            title: "Interior Detailing",
            description: "Deep cleaning, dashboard styling, ambient lighting, and luxury upholstery.",
            icon: FaCogs,
        },
    ];

    return (
        <main className="bg-background text-foreground overflow-hidden">
            <Hero banner={banner} />

            <BrandsSection />

            {/* Services Preview */}
            <section className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto relative">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10"></div>
                <div className="text-center mb-16">
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold uppercase tracking-widest mb-2 font-outfit"
                    >
                        Our Expertise
                    </motion.p>
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-5xl font-bold font-outfit mb-4"
                    >
                        Premium Car <span className="text-primary">Services</span>
                    </motion.h2>
                    <div className="w-20 h-1 bg-gradient-to-r from-primary to-red-900 mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={index}
                            {...service}
                            delay={index * 0.1}
                        />
                    ))}
                </div>
            </section>

            <FeaturedWorks />

            <TransformationShowcase />

            <ProcessSection />


            {/* Why Choose Us */}
            <section className="py-24 bg-muted/30 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-bold mb-6 font-outfit">Why Choose <span className="text-gradient-primary">TRS?</span></h2>
                            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
                                We are more than just a car shop; we are automotive enthusiasts dedicated to perfection. With years of experience and a passion for cars, we ensure your vehicle gets the best treatment possible.
                            </p>

                            <div className="space-y-6">
                                {[
                                    { icon: FaStar, title: "Premium Quality", text: "We use only genuine and top-rated parts." },
                                    { icon: FaShieldAlt, title: "Trusted Service", text: "Transparent pricing and reliable workmanship." },
                                    { icon: FaClock, title: "Timely Delivery", text: "We respect your time and value your car." },
                                ].map((item, i) => (
                                    <div key={i} className="flex items-start gap-4 group">
                                        <div className="bg-primary/10 p-4 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                                            <item.icon size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-xl font-outfit mb-1">{item.title}</h4>
                                            <p className="text-muted-foreground">{item.text}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative rounded-3xl overflow-hidden shadow-2xl border border-border glass"
                        >
                            <div className="aspect-[4/3] bg-gradient-to-br from-background to-muted flex items-center justify-center text-muted-foreground">
                                <div className="text-center">
                                    <FaCar size={64} className="mx-auto mb-4 opacity-50" />
                                    <p className="font-outfit text-xl">Premium Workshop</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            <StatsSection />

            <Testimonials />

            <FAQSection />

            {/* CTA Section */}
            <section className="py-24 bg-primary relative overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
                    <h2 className="text-3xl md:text-6xl font-bold text-white mb-6 font-outfit">Ready to Upgrade Your Ride?</h2>
                    <p className="text-white/90 text-xl mb-10 max-w-2xl mx-auto">
                        Book an appointment today or visit our showroom to explore the latest trends in car fashion.
                    </p>
                    <Link
                        href="/contact"
                        className="px-12 py-5 bg-background text-foreground font-bold rounded-full hover:bg-muted hover:scale-105 transition-all shadow-2xl inline-block font-outfit"
                    >
                        Contact Us Now
                    </Link>
                </div>
            </section>
        </main>
    );
}
