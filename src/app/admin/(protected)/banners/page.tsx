"use client";
import React, { useState, useEffect } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaSave, FaImage } from "react-icons/fa";

interface Banner {
    page: string;
    title: string;
    subtitle: string;
    imageUrl: string;
}

const pages = [
    { id: "home", label: "Home Page" },
    { id: "services", label: "Services Page" },
    { id: "gallery", label: "Gallery Page" },
    { id: "about", label: "About Us Page" },
    { id: "contact", label: "Contact Us Page" },
];

export default function BannersPage() {
    const [banners, setBanners] = useState<Record<string, Banner>>({});
    const [selectedPage, setSelectedPage] = useState("home");
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        subtitle: "",
        imageUrl: "",
    });

    useEffect(() => {
        fetchBanners();
    }, []);

    useEffect(() => {
        // Update form when selected page changes
        if (banners[selectedPage]) {
            setFormData({
                title: banners[selectedPage].title,
                subtitle: banners[selectedPage].subtitle || "",
                imageUrl: banners[selectedPage].imageUrl,
            });
        } else {
            setFormData({ title: "", subtitle: "", imageUrl: "" });
        }
    }, [selectedPage, banners]);

    const fetchBanners = async () => {
        try {
            const res = await axios.get("/api/banners");
            const bannersMap: Record<string, Banner> = {};
            res.data.forEach((b: Banner) => {
                bannersMap[b.page] = b;
            });
            setBanners(bannersMap);
        } catch (error) {
            console.error("Failed to fetch banners");
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            const payload = { ...formData, page: selectedPage };
            const res = await axios.post("/api/banners", payload);

            setBanners(prev => ({
                ...prev,
                [selectedPage]: res.data
            }));

            toast.success("Banner updated successfully!");
        } catch (error) {
            toast.error("Failed to update banner");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-white mb-8 font-outfit">Manage Page Banners</h1>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                {/* Sidebar Page Selection */}
                <div className="lg:col-span-1 space-y-2">
                    {pages.map(page => (
                        <button
                            key={page.id}
                            onClick={() => setSelectedPage(page.id)}
                            className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${selectedPage === page.id
                                    ? "bg-primary text-white"
                                    : "bg-neutral-900 text-gray-400 hover:bg-neutral-800"
                                }`}
                        >
                            {page.label}
                        </button>
                    ))}
                </div>

                {/* Edit Form */}
                <div className="lg:col-span-3">
                    <div className="bg-neutral-900 p-8 rounded-2xl border border-gray-800">
                        <h2 className="text-xl font-bold text-white mb-6 uppercase tracking-wider flex items-center gap-2">
                            Editing: <span className="text-primary">{pages.find(p => p.id === selectedPage)?.label}</span>
                        </h2>

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Banner Title</label>
                                <input
                                    type="text"
                                    value={formData.title}
                                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="Enter main heading..."
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Subtitle / Description</label>
                                <textarea
                                    value={formData.subtitle}
                                    onChange={(e) => setFormData({ ...formData, subtitle: e.target.value })}
                                    className="w-full bg-black border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-primary"
                                    placeholder="Enter descriptive text..."
                                    rows={3}
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-400 mb-2">Background Image URL</label>
                                <div className="flex gap-4">
                                    <div className="flex-1 relative">
                                        <FaImage className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" />
                                        <input
                                            type="url"
                                            value={formData.imageUrl}
                                            onChange={(e) => setFormData({ ...formData, imageUrl: e.target.value })}
                                            className="w-full bg-black border border-gray-700 rounded-lg pl-10 pr-4 py-3 text-white focus:outline-none focus:border-primary"
                                            placeholder="https://..."
                                            required
                                        />
                                    </div>
                                </div>
                                <p className="text-xs text-gray-500 mt-2">Paste a high-quality image URL (Unsplash, etc.)</p>
                            </div>

                            {/* Preview */}
                            {formData.imageUrl && (
                                <div className="relative h-48 rounded-xl overflow-hidden border border-gray-700 mt-4 group">
                                    <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors z-10" />
                                    <img
                                        src={formData.imageUrl}
                                        alt="Preview"
                                        className="w-full h-full object-cover"
                                    />
                                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center p-4">
                                        <h3 className="text-2xl font-bold text-white mb-2">{formData.title}</h3>
                                        <p className="text-gray-200 text-sm max-w-lg">{formData.subtitle}</p>
                                    </div>
                                </div>
                            )}

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary text-white font-bold py-3 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                            >
                                <FaSave />
                                {loading ? "Saving..." : "Save Banner"}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}
