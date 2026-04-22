"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaArrowRight } from "react-icons/fa";

const projects = [
    {
        id: 1,
        title: "Stealth Black Thar",
        category: "Full Modification",
        image: "https://images.unsplash.com/photo-1627454819213-17b47dfc29c4?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 2,
        title: "Luxury Lounge Innova",
        category: "Interior Customization",
        image: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 3,
        title: "Racing Red Civic",
        category: "Body Kit & Wrap",
        image: "https://images.unsplash.com/photo-1544837542-a63fc6e481e1?auto=format&fit=crop&q=80&w=800",
    },
    {
        id: 4,
        title: "Off-Road Beast Safari",
        category: "Performance Upgrade",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800",
    }
];

export default function FeaturedWorks() {
    return (
        <section className="py-24 bg-background border-b border-border">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                    <div className="text-center md:text-left">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold text-foreground font-outfit mb-2"
                        >
                            Featured <span className="text-primary">Masterpieces</span>
                        </motion.h2>
                        <p className="text-muted-foreground text-lg">Witness the art of automotive transformation.</p>
                    </div>
                    <Link href="/gallery" className="hidden md:flex items-center gap-2 text-primary font-bold hover:gap-3 transition-all">
                        View All Projects <FaArrowRight />
                    </Link>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {projects.map((project, index) => (
                        <motion.div
                            key={project.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="group relative h-96 rounded-2xl overflow-hidden cursor-pointer"
                        >
                            <div className="absolute inset-0 bg-primary/20 group-hover:bg-primary/0 transition-colors z-10"></div>
                            <img
                                src={project.image}
                                alt={project.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent flex flex-col justify-end p-6 z-20">
                                <span className="text-primary text-xs font-bold uppercase tracking-wider mb-2 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 delay-100">{project.category}</span>
                                <h3 className="text-white text-xl font-bold font-outfit translate-y-2 group-hover:translate-y-0 transition-transform duration-300">{project.title}</h3>
                            </div>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-8 text-center md:hidden">
                    <Link href="/gallery" className="inline-flex items-center gap-2 text-primary font-bold">
                        View All Projects <FaArrowRight />
                    </Link>
                </div>
            </div>
        </section>
    );
}
