"use client";
import { FaCheck } from "react-icons/fa";
import Link from "next/link";
import { motion } from "framer-motion";

const packages = [
    {
        name: "Basic Care",
        price: "₹1,999",
        description: "Essential maintenance for your daily drive.",
        features: ["Complete Exterior Wash", "Interior Vacuuming", "Dashboard Polishing", "Tyre Dressing", "Air Freshener"],
        highlight: false
    },
    {
        name: "Premium Shine",
        price: "₹4,999",
        description: "Advanced detailing for a showroom finish.",
        features: ["Foam Wash & Wax", "Deep Interior Cleaning", "Engine Bay Detailing", "Windshield Polishing", "Leather Conditioning", "UV Protection"],
        highlight: true
    },
    {
        name: "Elite Protection",
        price: "₹9,999",
        description: "Ultimate protection and restoration.",
        features: ["Ceramic Coating Application", "Paint Correction", "Headlight Restoration", "Odor Elimination", "Complete Carpet Extraction", "3-Year Warranty"],
        highlight: false
    }
];

export default function PricingPackages() {
    return (
        <section className="py-24 bg-background relative" id="pricing">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-3xl -z-10"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-outfit">Transparent <span className="text-primary">Pricing</span></h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Choose a package that suits your needs. No hidden costs, just premium service.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
                    {packages.map((pkg, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`relative rounded-3xl p-8 border ${pkg.highlight
                                ? "bg-card border-primary shadow-2xl scale-105 z-10"
                                : "bg-card/50 border-border shadow-lg"
                                }`}
                        >
                            {pkg.highlight && (
                                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-sm font-bold px-4 py-1 rounded-full uppercase tracking-wider">
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-2xl font-bold text-foreground mb-2 font-outfit">{pkg.name}</h3>
                            <div className="flex items-baseline gap-1 mb-4">
                                <span className="text-4xl font-bold text-primary">{pkg.price}</span>
                                <span className="text-muted-foreground">/ starting</span>
                            </div>
                            <p className="text-muted-foreground mb-8 text-sm">{pkg.description}</p>

                            <ul className="space-y-4 mb-8">
                                {pkg.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-foreground/80 text-sm">
                                        <div className={`w-5 h-5 rounded-full flex items-center justify-center ${pkg.highlight ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"}`}>
                                            <FaCheck size={10} />
                                        </div>
                                        {feature}
                                    </li>
                                ))}
                            </ul>

                            <Link
                                href="/contact"
                                className={`block w-full py-4 rounded-xl text-center font-bold transition-all ${pkg.highlight
                                    ? "bg-primary text-white hover:bg-red-600 shadow-lg shadow-primary/25"
                                    : "bg-muted text-foreground hover:bg-muted/80"
                                    }`}
                            >
                                Choose Plan
                            </Link>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
