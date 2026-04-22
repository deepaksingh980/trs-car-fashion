"use client";
import { FaPlus } from "react-icons/fa";

const stats = [
    { value: "10+", label: "Years Experience" },
    { value: "2k+", label: "Cars Modified" },
    { value: "500+", label: "Happy Customers" },
    { value: "100%", label: "Quality Guarantee" },
];

export default function StatsSection() {
    return (
        <section className="py-20 bg-black border-t border-b border-gray-900">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="space-y-2">
                            <h3 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500 font-outfit">
                                {stat.value}
                            </h3>
                            <p className="text-primary font-medium tracking-wide text-sm md:text-base uppercase">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
