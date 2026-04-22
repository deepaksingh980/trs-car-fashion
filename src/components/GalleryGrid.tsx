"use client";
import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaSearch, FaTimes, FaExpandAlt, FaFilter } from "react-icons/fa";

interface GalleryItem {
    _id?: string;
    id?: number | string;
    imageUrl: string;
    title: string;
    category: string;
}

interface GalleryGridProps {
    initialItems: GalleryItem[];
}

const categories = ["All", "Interior", "Exterior", "Accessories", "Repair", "Wrap"];

export default function GalleryGrid({ initialItems }: GalleryGridProps) {
    const [filter, setFilter] = useState("All");
    const [search, setSearch] = useState("");
    const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null);

    const filteredItems = initialItems.filter((item) => {
        const matchesFilter = filter === "All" || item.category === filter;
        const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase()) ||
            item.category.toLowerCase().includes(search.toLowerCase());
        return matchesFilter && matchesSearch;
    });

    return (
        <div className="w-full">
            {/* Controls */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
                {/* Categories */}
                <div className="flex flex-wrap justify-center gap-2">
                    {categories.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${filter === cat
                                    ? "bg-primary text-white shadow-lg shadow-primary/25 scale-105"
                                    : "bg-muted text-muted-foreground hover:bg-muted/80"
                                }`}
                        >
                            {cat}
                        </button>
                    ))}
                </div>

                {/* Search */}
                <div className="relative w-full md:w-64">
                    <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    <input
                        type="text"
                        placeholder="Search gallery..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        className="w-full pl-10 pr-4 py-2 rounded-full bg-muted border-none focus:ring-2 focus:ring-primary text-foreground placeholder-muted-foreground"
                    />
                </div>
            </div>

            {/* Grid */}
            <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
                <AnimatePresence>
                    {filteredItems.map((item, index) => (
                        <motion.div
                            layout
                            initial={{ opacity: 0, scale: 0.8 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.8 }}
                            transition={{ duration: 0.3 }}
                            key={item._id || item.id || index}
                            className={`group relative overflow-hidden rounded-xl cursor-pointer bg-muted border border-border ${index % 3 === 0 ? "lg:col-span-2 lg:row-span-2" : "col-span-1 row-span-1"}`}
                            onClick={() => setSelectedImage(item)}
                        >
                            <img
                                src={item.imageUrl}
                                alt={item.title}
                                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-4 backdrop-blur-sm">
                                <span className="bg-primary px-3 py-1 rounded-full text-white text-xs font-bold uppercase mb-2 tracking-wider">{item.category}</span>
                                <h3 className="text-white font-bold text-xl text-center font-outfit">{item.title}</h3>
                                <FaExpandAlt className="text-white mt-4 opacity-50 group-hover:opacity-100 transition-opacity" />
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>
            </motion.div>

            {filteredItems.length === 0 && (
                <div className="text-center py-20 text-muted-foreground">
                    <FaFilter className="mx-auto text-4xl mb-4 opacity-20" />
                    <p className="text-xl">No items found matching your criteria.</p>
                </div>
            )}

            {/* Lightbox */}
            <AnimatePresence>
                {selectedImage && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-4"
                        onClick={() => setSelectedImage(null)}
                    >
                        <button
                            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
                            onClick={() => setSelectedImage(null)}
                        >
                            <FaTimes size={32} />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            className="relative max-w-5xl max-h-[85vh] w-full rounded-2xl overflow-hidden"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <img
                                src={selectedImage.imageUrl}
                                alt={selectedImage.title}
                                className="w-full h-full object-contain max-h-[85vh]"
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 to-transparent p-6 sm:p-8">
                                <span className="text-primary font-bold uppercase tracking-widest text-sm">{selectedImage.category}</span>
                                <h2 className="text-white text-3xl font-bold font-outfit mt-1">{selectedImage.title}</h2>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
