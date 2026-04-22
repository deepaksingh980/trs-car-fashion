"use client";
import React from 'react';

// Using simple text logos for now or icons, as actual brand logos might need SVGs
// For a production app, you would import SVG assets
const brands = [
    "3M", "Garware", "Sony", "JBL", "Pioneer", "Meguairs", "Osram", "Philips"
];

export default function BrandsSection() {
    return (
        <section className="py-12 bg-neutral-950 border-y border-gray-900 overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 mb-8 text-center">
                <p className="text-gray-500 text-sm font-bold uppercase tracking-widest">Trusted By World Class Brands</p>
            </div>

            <div className="relative flex overflow-x-hidden group">
                <div className="animate-marquee whitespace-nowrap flex items-center gap-16 px-8">
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <span
                            key={index}
                            className="text-2xl md:text-3xl font-bold font-outfit text-gray-700 hover:text-white transition-colors cursor-pointer select-none"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
                <div className="animate-marquee2 whitespace-nowrap flex items-center gap-16 px-8 absolute top-0">
                    {[...brands, ...brands, ...brands].map((brand, index) => (
                        <span
                            key={index}
                            className="text-2xl md:text-3xl font-bold font-outfit text-gray-700 hover:text-white transition-colors cursor-pointer select-none"
                        >
                            {brand}
                        </span>
                    ))}
                </div>
            </div>
        </section>
    );
}
