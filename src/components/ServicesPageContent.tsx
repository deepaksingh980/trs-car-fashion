"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaCar, FaTools, FaSprayCan, FaCogs, FaCheck, FaArrowRight, FaShieldAlt, FaCompactDisc, FaFan } from "react-icons/fa";
import Link from "next/link";
import BrandsSection from "@/components/BrandsSection";

interface ServiceItem {
    id?: string | number;
    title: string;
    description: string;
    category: string;
    priceRange?: string;
    features?: string[];
    icon?: any;
    image?: string;
}

interface ServicesPageContentProps {
    initialServices: ServiceItem[];
    banner?: any;
}

const categories = ["All", "Interior", "Exterior", "Performance", "Repair"];

const extendedServices = [
    {
        title: "Ceramic Coating",
        category: "Exterior",
        description: "Long-lasting protection and gloss for your car's paintwork.",
        priceRange: "₹8,000 - ₹25,000",
        features: ["9H Hardness", "Hydrophobic Effect", "3-5 Year Warranty"],
        image: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=600"
    },
    {
        title: "PPF (Paint Protection Film)",
        category: "Exterior",
        description: "Ultimate defense against scratches, stone chips, and minor abrasions.",
        priceRange: "₹40,000+",
        features: ["Self-Healing", "Yellowing Resistant", "High Clarity"],
        image: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=600"
    },
    {
        title: "Custom Upholstery",
        category: "Interior",
        description: "Premium leather and fabric seat covers tailored to your style.",
        priceRange: "₹5,000 - ₹30,000",
        features: ["Nappa Leather Options", "Custom Stitching", "Perfect Fit"],
        image: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600"
    },
    {
        title: "Ambient Lighting",
        category: "Interior",
        description: "Set the mood with app-controlled multi-color ambient lighting strips.",
        priceRange: "₹3,500 - ₹12,000",
        features: ["64 Colors", "App Control", "Music Sync"],
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600"
    },
    {
        title: "Car Audio Upgrade",
        category: "Performance",
        description: "High-fidelity sound systems including speakers, subwoofers, and amplifiers.",
        priceRange: "₹10,000 - ₹1,00,000+",
        features: ["JBL / Sony / Pioneer", "Custom Enclosures", "Precision Tuning"],
        image: "https://images.unsplash.com/photo-1558486012-817176f84c6d?auto=format&fit=crop&q=80&w=600"
    },
    {
        title: "AC Overhaul",
        category: "Repair",
        description: "Complete diagnostics, gas refill, and compressor repair for chilling cooling.",
        priceRange: "₹1,500 - ₹15,000",
        features: ["Leak Detection", "Gas Refill", "Compressor Service"],
        image: "https://images.unsplash.com/photo-1632823471365-1c2548847d5e?auto=format&fit=crop&q=80&w=600"
    }
];

export default function ServicesPageContent({ initialServices, banner }: ServicesPageContentProps) {
    const [activeCategory, setActiveCategory] = useState("All");

    // Merge fallback extended services if initialServices is small (for demo)
    const allServices = initialServices.length > 2 ? initialServices : extendedServices;

    const filteredServices = activeCategory === "All"
        ? allServices
        : allServices.filter(s => s.category === activeCategory);

    return (
        <main className="bg-background text-foreground min-h-screen">
            {/* Hero Section */}
            <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url("${banner?.imageUrl || 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1920'}")` }}
                >
                    <div className="absolute inset-0 bg-black/70" />
                </div>
                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-7xl font-bold text-white font-outfit mb-4"
                    >
                        {banner?.title ? (
                            <span dangerouslySetInnerHTML={{ __html: banner.title }} />
                        ) : (
                            <span>Expert <span className="text-primary">Care</span>, <br /> Ultimate <span className="stroke-text">Style</span></span>
                        )}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        {banner?.subtitle || "From routine maintenance to complete transformations, we do it all with precision."}
                    </motion.p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                {/* Category Filter */}
                <div className="flex flex-wrap justify-center gap-3 mb-16">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setActiveCategory(cat)}
                            className={`px-6 py-3 rounded-full text-sm font-bold transition-all border ${activeCategory === cat
                                ? "bg-primary border-primary text-white shadow-lg shadow-primary/25 scale-105"
                                : "bg-card border-border text-foreground hover:border-primary/50"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Services Grid */}
                <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredServices.map((service, index) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.3, delay: index * 0.05 }}
                            key={index}
                            className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary transition-all group shadow-lg hover:shadow-2xl flex flex-col"
                        >
                            <div className="h-56 bg-muted relative overflow-hidden">
                                <img
                                    src={service.image || "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?auto=format&fit=crop&q=80&w=600"}
                                    alt={service.title}
                                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                                <div className="absolute top-4 right-4 bg-black/70 backdrop-blur-md text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                                    {service.category}
                                </div>
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-2xl font-bold font-outfit text-foreground group-hover:text-primary transition-colors pr-4">{service.title}</h3>
                                </div>
                                <p className="text-muted-foreground mb-6 line-clamp-2 flex-grow">{service.description}</p>

                                {service.features && (
                                    <ul className="space-y-2 mb-8 bg-muted/50 p-4 rounded-xl">
                                        {service.features.map((feature, i) => (
                                            <li key={i} className="flex items-center text-sm font-medium text-foreground/80">
                                                <FaCheck className="text-primary mr-2 flex-shrink-0" size={12} /> {feature}
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                <div className="flex items-center justify-between mt-auto pt-6 border-t border-border">
                                    <span className="font-bold text-lg text-primary">{service.priceRange || "Custom Quote"}</span>
                                    <Link
                                        href="/contact"
                                        className="flex items-center gap-2 text-sm font-bold text-foreground hover:text-primary transition-colors group/btn"
                                    >
                                        Book Now <FaArrowRight className="transform group-hover/btn:translate-x-1 transition-transform" />
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>

            {/* Process Section */}
            <section className="py-24 bg-muted/30 relative">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">How We Work</h2>
                        <p className="text-muted-foreground text-lg">Simple steps to get your car back on the road, better than ever.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                        {[
                            { step: "01", title: "Consultation", desc: "We inspect your vehicle and discuss your needs." },
                            { step: "02", title: "Proposal", desc: "You get a transparent quote with no hidden costs." },
                            { step: "03", title: "Execution", desc: "Our unmatched experts work their magic." },
                            { step: "04", title: "Delivery", desc: "Drive away with a smile and a warranty." }
                        ].map((item, i) => (
                            <div key={i} className="relative p-8 rounded-2xl bg-card border border-border group hover:border-primary/50 transition-all">
                                <div className="text-6xl font-bold text-primary/10 absolute top-4 right-6 group-hover:text-primary/20 transition-colors font-outfit">
                                    {item.step}
                                </div>
                                <h3 className="text-xl font-bold mb-3 mt-4 font-outfit">{item.title}</h3>
                                <p className="text-muted-foreground relative z-10">{item.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Brands Section Integration */}
            <div className="py-10 border-t border-border">
                <BrandsSection />
            </div>

            {/* Final CTA */}
            <section className="py-20 bg-primary relative overflow-hidden text-center">
                <div className="active inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 absolute w-full h-full left-0 top-0"></div>
                <div className="relative z-10 max-w-4xl mx-auto px-4">
                    <h2 className="text-3xl md:text-5xl font-bold text-white font-outfit mb-6">Ready to upgrade your drive?</h2>
                    <Link href="/contact" className="inline-block bg-white text-primary font-bold text-lg px-8 py-4 rounded-full hover:bg-gray-100 transition-colors shadow-2xl">
                        Get a Free Quote
                    </Link>
                </div>
            </section>
        </main>
    );
}
