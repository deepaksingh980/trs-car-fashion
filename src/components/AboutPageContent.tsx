"use client";
import { motion } from "framer-motion";
import { FaTrophy, FaUsers, FaHandshake, FaArrowRight, FaCheckCircle } from "react-icons/fa";
import Link from "next/link";
import Image from "next/image";

const stats = [
    { label: "Years Experience", value: "12+" },
    { label: "Cars Modified", value: "5000+" },
    { label: "Awards Won", value: "15" },
    { label: "Happy Clients", value: "100%" },
];

const values = [
    {
        icon: FaTrophy,
        title: "Excellence",
        description: "We don't settle for 'good'. We strive for perfection in every wrap, coating, and modification."
    },
    {
        icon: FaUsers,
        title: "Customer First",
        description: "Your vision is our blueprint. We listen, consult, and deliver results that exceed expectations."
    },
    {
        icon: FaHandshake,
        title: "Integrity",
        description: "Honest pricing, genuine parts, and transparent processes form the core of our business."
    }
];

const team = [
    {
        name: "Rahul Sharma",
        role: "Founder & Lead Designer",
        image: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Priya Singh",
        role: "Operations Manager",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Amit Patel",
        role: "Technical Head",
        image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=400"
    },
    {
        name: "Suresh Kumar",
        role: "Senior Detailer",
        image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400"
    }
];

// ... imports

interface AboutPageContentProps {
    banner?: any;
}

export default function AboutPageContent({ banner }: AboutPageContentProps) {
    return (
        <main className="bg-background text-foreground">
            {/* Hero Section */}
            <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url("${banner?.imageUrl || 'https://images.unsplash.com/photo-1493238792015-164e8502561c?auto=format&fit=crop&q=80&w=1920'}")` }}
                >
                    <div className="absolute inset-0 bg-black/70" />
                </div>

                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <motion.span
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block"
                    >
                        Est. 2012
                    </motion.span>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-4xl md:text-6xl font-bold text-white font-outfit mb-6"
                    >
                        {banner?.title ? (
                            <span dangerouslySetInnerHTML={{ __html: banner.title }} />
                        ) : (
                            <span>Redefining <span className="text-primary">Automotive Style</span></span>
                        )}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        {banner?.subtitle || "TRS Car Fashion is more than a workshop; it's where passion meets precision."}
                    </motion.p>
                </div>
            </section>

            {/* Stats Bar */}
            <div className="bg-primary py-12 relative z-20 -mt-10 mx-4 md:mx-10 rounded-2xl shadow-2xl">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center text-white">
                        {stats.map((stat, index) => (
                            <div key={index}>
                                <div className="text-4xl font-bold font-outfit mb-1">{stat.value}</div>
                                <div className="text-white/80 text-sm font-medium uppercase tracking-wider">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Our Story */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-2">Our Story</h2>
                            <h3 className="text-3xl md:text-4xl font-bold font-outfit mb-6">From Passion Project to <span className="text-primary">Industry Leader</span></h3>
                            <div className="space-y-4 text-muted-foreground text-lg leading-relaxed">
                                <p>
                                    TRS Car Fashion began with a simple idea: that every car deserves to be unique. What started as a small garage project by auto-enthusiasts has grown into one of the most respected names in vehicle modification.
                                </p>
                                <p>
                                    Over the last decade, we have constantly evolved, adopting the latest technologies in paint protection, wrapping, and performance tuning. Our workshop is not just a place for repairs; it is a studio where art is created on wheels.
                                </p>
                            </div>

                            <ul className="mt-8 space-y-3">
                                {["Certified Professionals", "Premium Materials Only", "State-of-the-art Equipment"].map((item, i) => (
                                    <li key={i} className="flex items-center gap-3 font-medium text-foreground">
                                        <FaCheckCircle className="text-primary" /> {item}
                                    </li>
                                ))}
                            </ul>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-primary/20 transform rotate-3 rounded-2xl -z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1597587974345-a7b57aed8af7?auto=format&fit=crop&q=80&w=800"
                                alt="Workshop"
                                className="rounded-2xl shadow-2xl w-full"
                            />
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-neutral-900 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl -z-10"></div>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4">Our Core <span className="text-primary">Values</span></h2>
                        <p className="text-gray-400 max-w-2xl mx-auto">The principles that drive every bolt we tighten and every wrap we apply.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((val, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-white/5 border border-white/10 p-8 rounded-2xl hover:bg-white/10 transition-colors"
                            >
                                <div className="w-14 h-14 bg-primary/20 text-primary rounded-xl flex items-center justify-center mb-6 text-2xl">
                                    <val.icon />
                                </div>
                                <h3 className="text-xl font-bold font-outfit mb-3">{val.title}</h3>
                                <p className="text-gray-400 leading-relaxed">{val.description}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="py-24 bg-background">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4 text-foreground">Meet The <span className="text-primary">Masters</span></h2>
                        <p className="text-muted-foreground max-w-2xl mx-auto">The talented hands and creative minds behind your dream car.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {team.map((member, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                                className="group relative overflow-hidden rounded-xl"
                            >
                                <div className="aspect-[3/4] overflow-hidden bg-muted">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                    />
                                </div>
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent flex flex-col justify-end p-6">
                                    <h3 className="text-white text-lg font-bold font-outfit">{member.name}</h3>
                                    <p className="text-primary text-sm font-medium">{member.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-primary relative overflow-hidden">
                <div className="active inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10 absolute w-full h-full left-0 top-0"></div>
                <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
                    <h2 className="text-3xl md:text-5xl font-bold text-white font-outfit mb-6">Experience Excellence Firsthand</h2>
                    <p className="text-white/90 text-lg mb-8">
                        Visit our workshop to see our team in action. Coffee is on us!
                    </p>
                    <Link
                        href="/contact"
                        className="inline-flex items-center gap-2 bg-white text-primary font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-colors shadow-xl"
                    >
                        Plan Your Visit <FaArrowRight />
                    </Link>
                </div>
            </section>
        </main>
    );
}
