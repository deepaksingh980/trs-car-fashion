"use client";
import React, { useState } from "react";
import { motion } from "framer-motion";
import { FaMapMarkerAlt, FaPhone, FaEnvelope, FaClock, FaChevronDown } from "react-icons/fa";
import ContactForm from "@/components/ContactForm";

const faqs = [
    {
        question: "Do I need to book an appointment?",
        answer: "Appointments are recommended for lengthy services like detailing or wraps to ensure dedicated time for your vehicle. Walk-ins are welcome for quick accessories."
    },
    {
        question: "Do you provide warranties on modifications?",
        answer: "Yes, we provide warranties on specific products like PPF, ceramic coating, and certain electronic accessories. Ask our team for details."
    },
    {
        question: "Can I get a custom quote online?",
        answer: "Absolutely! Fill out the form above with your car model and requirements, and we'll send you a preliminary estimate."
    }
];

// ... imports

interface ContactPageContentProps {
    banner?: any;
}

export default function ContactPageContent({ banner }: ContactPageContentProps) {
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main className="bg-background min-h-screen text-foreground">
            {/* Hero Section */}
            <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url("${banner?.imageUrl || 'https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1920'}")` }}
                >
                    <div className="absolute inset-0 bg-black/70" />
                </div>
                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-4xl md:text-6xl font-bold text-white font-outfit mb-4"
                    >
                        {banner?.title ? (
                            <span dangerouslySetInnerHTML={{ __html: banner.title }} />
                        ) : (
                            <span>Get In <span className="text-primary">Touch</span></span>
                        )}
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-gray-300 max-w-2xl mx-auto"
                    >
                        {banner?.subtitle || "Ready to transform your ride? We're just a message away."}
                    </motion.p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 relative z-20 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Info Cards */}
                    <div className="lg:col-span-1 space-y-6">
                        {[
                            { icon: FaPhone, title: "Call Us", content: "+91 98765 43210", sub: "Mon-Sat 9am-6pm" },
                            { icon: FaEnvelope, title: "Email Us", content: "info@trscarfashion.com", sub: "Online 24/7" },
                            { icon: FaMapMarkerAlt, title: "Visit Us", content: "Shop 123, Auto Market", sub: "Main Road, City - 123456" }
                        ].map((item, index) => (
                            <motion.div
                                key={index}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: index * 0.1 + 0.3 }}
                                className="bg-card p-6 rounded-2xl border border-border shadow-lg flex items-start gap-4 hover:border-primary/50 transition-colors"
                            >
                                <div className="p-3 bg-primary/10 text-primary rounded-lg text-xl">
                                    <item.icon />
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg font-outfit text-foreground">{item.title}</h3>
                                    <p className="text-foreground font-medium">{item.content}</p>
                                    <p className="text-muted-foreground text-sm">{item.sub}</p>
                                </div>
                            </motion.div>
                        ))}

                        {/* Social Proof Mini */}
                        <div className="bg-gradient-to-br from-primary to-red-800 p-8 rounded-2xl text-white shadow-xl text-center">
                            <h3 className="font-bold text-2xl font-outfit mb-2">5000+</h3>
                            <p className="opacity-90">Happy Customers & Counting</p>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="lg:col-span-2 bg-card p-8 rounded-2xl border border-border shadow-2xl"
                    >
                        <h2 className="text-2xl font-bold mb-6 font-outfit">Send a Message</h2>
                        <ContactForm />
                    </motion.div>
                </div>

                {/* Map Section */}
                <section className="mt-24">
                    <div className="text-center mb-10">
                        <h2 className="text-3xl font-bold font-outfit mb-2">Find Us on Map</h2>
                        <p className="text-muted-foreground">Easy to reach, hard to leave (because you'll love it here).</p>
                    </div>
                    <div className="rounded-3xl overflow-hidden h-[400px] border border-border shadow-2xl grayscale hover:grayscale-0 transition-all duration-500">
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15024.960205830919!2d72.571362!3d23.022505!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjPCsDAxJzIxLjAiTiA3MsKwMzQnMTYuOSJF!5e0!3m2!1sen!2sin!4v1626084567890!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen={true}
                            loading="lazy"
                        ></iframe>
                    </div>
                </section>

                {/* FAQ Section */}
                <section className="mt-24 max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold font-outfit text-center mb-10">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {faqs.map((faq, index) => (
                            <div key={index} className="border border-border rounded-xl bg-card overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                                    className="w-full flex justify-between items-center p-6 text-left focus:outline-none"
                                >
                                    <span className="font-bold text-lg">{faq.question}</span>
                                    <FaChevronDown className={`transition-transform duration-300 ${openFaq === index ? "rotate-180 text-primary" : "text-muted-foreground"}`} />
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openFaq === index ? "auto" : 0 }}
                                    className="overflow-hidden"
                                >
                                    <div className="p-6 pt-0 text-muted-foreground">
                                        {faq.answer}
                                    </div>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </section>
            </div>
        </main>
    );
}
