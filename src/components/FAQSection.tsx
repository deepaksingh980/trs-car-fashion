"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
    {
        question: "Do you offer a warranty on modifications?",
        answer: "Yes, we provide a warranty on most of our accessories and modification services, ranging from 6 months to 2 years depending on the product.",
    },
    {
        question: "How long does a full interior detailing take?",
        answer: "A complete deep cleaning and interior detailing usually takes between 4 to 6 hours. For custom upholstery, it may take 2-3 days.",
    },
    {
        question: "Can I bring my own parts for installation?",
        answer: "Yes, we can install parts you've purchased elsewhere, but we cannot offer a warranty on the parts themselves, only on our labor.",
    },
    {
        question: "Do you provide ceramic coating services?",
        answer: "Absolutely! We use premium ceramic coating brands that offer 2-5 years of protection for your car's paint.",
    },
];

export default function FAQSection() {
    const [activeIndex, setActiveIndex] = useState<number | null>(null);

    const toggleFAQ = (index: number) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section className="py-24 bg-black">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-outfit mb-4 text-white">
                        Frequently Asked Questions
                    </h2>
                    <p className="text-gray-400">Everything you need to know about our services.</p>
                </div>

                <div className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`glass rounded-xl overflow-hidden transition-all duration-300 ${activeIndex === index ? 'border-primary/50' : 'border-gray-800'}`}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full flex items-center justify-between p-6 text-left focus:outline-none"
                            >
                                <span className={`font-bold text-lg font-outfit ${activeIndex === index ? 'text-primary' : 'text-gray-200'}`}>
                                    {faq.question}
                                </span>
                                <span className={`text-xl transition-transform duration-300 ${activeIndex === index ? 'rotate-45 text-primary' : 'text-gray-500'}`}>
                                    <FaPlus />
                                </span>
                            </button>

                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: "auto", opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        transition={{ duration: 0.3 }}
                                    >
                                        <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-gray-800/50 mt-2">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
