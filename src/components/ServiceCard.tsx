"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import { FaTools, FaCar, FaSprayCan, FaCogs } from "react-icons/fa";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: any;
    delay: number;
}

export default function ServiceCard({ title, description, icon: Icon, delay }: ServiceCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className="glass bg-card/50 border border-border p-8 rounded-2xl hover:border-primary/50 transition-all group cursor-pointer hover:shadow-2xl hover:shadow-primary/10"
        >
            <div className="w-14 h-14 bg-secondary rounded-full flex items-center justify-center mb-6 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors shadow-inner">
                <Icon size={24} />
            </div>
            <h3 className="text-xl font-bold text-card-foreground mb-3 font-outfit">{title}</h3>
            <p className="text-muted-foreground mb-6 leading-relaxed">{description}</p>
            <Link href="/services" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all group-hover:translate-x-1">
                Learn More <span className="text-lg">→</span>
            </Link>
        </motion.div>
    );
}
