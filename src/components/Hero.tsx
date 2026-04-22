"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

// ... imports

interface HeroProps {
    banner?: any;
}

export default function Hero({ banner }: HeroProps) {
    return (
        <div className="relative h-[90vh] flex items-center justify-center overflow-hidden bg-background">
            {/* Background Image/Gradient */}
            <div
                className="absolute inset-0 z-0 bg-cover bg-center opacity-30 dark:opacity-50"
                style={{ backgroundImage: `url("${banner?.imageUrl || 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920'}")` }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/80" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="text-primary font-bold tracking-widest uppercase mb-4 font-outfit"
                >
                    {banner?.subtitle ? "Premium Car Fashion Studio" : "Premium Car Fashion Studio"} {/* You might want to map subtitle here if intended, but subtitle is usually longer. keeping as is or mapping? */}
                </motion.p>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="text-5xl md:text-7xl font-extrabold text-foreground mb-6 uppercase tracking-tight font-outfit"
                >
                    {banner?.title ? (
                        <span dangerouslySetInnerHTML={{ __html: banner.title }} />
                    ) : (
                        <span>
                            Redefine Your <br />
                            <span className="text-gradient-primary">
                                Driving Experience
                            </span>
                        </span>
                    )}
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4 }}
                    className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10"
                >
                    {banner?.subtitle || "From luxury interiors to high-performance accessories, we give your car the makeover it deserves."}
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6 }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <Link
                        href="/services"
                        className="px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full hover:bg-red-600 transition-all transform hover:scale-105 flex items-center gap-2 shadow-lg shadow-primary/20"
                    >
                        Explore Services <FaArrowRight />
                    </Link>
                    <Link
                        href="/contact"
                        className="px-8 py-4 border border-input text-foreground font-bold rounded-full hover:bg-foreground hover:text-background transition-all transform hover:scale-105"
                    >
                        Book Appointment
                    </Link>
                </motion.div>
            </div>
        </div>
    );
}
