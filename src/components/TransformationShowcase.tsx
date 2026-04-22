"use client";
import { useState } from "react";
import { motion } from "framer-motion";

export default function TransformationShowcase() {
    const [sliderValue, setSliderValue] = useState(50);

    const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSliderValue(Number(e.target.value));
    };

    return (
        <section className="py-24 bg-card relative overflow-hidden">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-outfit">Before & <span className="text-primary">After</span></h2>
                    <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
                        Drag the slider to see the dramatic difference our premium detailing and modification services make.
                    </p>
                </div>

                <div className="relative w-full max-w-5xl mx-auto aspect-[16/9] md:aspect-[21/9] rounded-3xl overflow-hidden shadow-2xl border border-border">
                    {/* After Image (Background) */}
                    <div
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=1200")' }}
                    >
                        <span className="absolute top-4 right-4 bg-primary/90 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">AFTER</span>
                    </div>

                    {/* Before Image (Foreground - Clipped) */}
                    <div
                        className="absolute inset-0 bg-cover bg-center border-r-[3px] border-white"
                        style={{
                            backgroundImage: 'url("https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&q=80&w=1200")',
                            width: `${sliderValue}%`,
                            filter: 'grayscale(100%) contrast(1.2)'
                        }}
                    >
                        <span className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">BEFORE</span>
                    </div>

                    {/* Slider Control */}
                    <input
                        type="range"
                        min="0"
                        max="100"
                        value={sliderValue}
                        onChange={handleSliderChange}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-30"
                    />

                    {/* Slider Handle Visual */}
                    <div
                        className="absolute top-0 bottom-0 w-1 bg-transparent z-20 pointer-events-none flex items-center justify-center"
                        style={{ left: `${sliderValue}%` }}
                    >
                        <div className="w-10 h-10 bg-white rounded-full shadow-xl flex items-center justify-center -ml-[2px] border-4 border-primary/20">
                            <div className="w-1.5 h-6 bg-primary rounded-full"></div>
                            <div className="w-1.5 h-6 bg-primary rounded-full ml-1"></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
