"use client";
import { motion } from "framer-motion";
import { FaQuoteLeft } from "react-icons/fa";

const testimonials = [
    {
        name: "Rahul Sharma",
        role: "Car Enthusiast",
        text: "TRS Car Fashion completely transformed my Creta. The interior work is top-notch and feels extremely premium. Highly recommended!",
    },
    {
        name: "Amit Patel",
        role: "Business Owner",
        text: "Best place for car accessories in the city. Genuine parts and very professional staff. My car's AC is working perfectly now.",
    },
    {
        name: "Priya Singh",
        role: "Doctor",
        text: "I loved the variety of seat covers they have. The fitting was perfect and done within the promised time. Great service!",
    },
];

export default function Testimonials() {
    return (
        <section className="py-24 bg-background">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-4 font-outfit">What Our Customers Say</h2>
                    <div className="w-20 h-1 bg-primary mx-auto rounded-full"></div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.2 }}
                            className="bg-card border border-border p-8 rounded-2xl relative shadow-lg hover:shadow-xl transition-all hover:border-primary/30 group"
                        >
                            <FaQuoteLeft className="text-primary text-4xl mb-6 opacity-30 group-hover:opacity-100 transition-opacity" />
                            <p className="text-muted-foreground mb-6 italic leading-relaxed">"{t.text}"</p>
                            <div>
                                <h4 className="text-card-foreground font-bold font-outfit text-lg">{t.name}</h4>
                                <p className="text-primary text-sm font-medium">{t.role}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
