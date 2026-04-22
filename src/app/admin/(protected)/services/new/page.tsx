"use client";
import React, { useState } from "react";
import axios from "axios";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { FaArrowLeft } from "react-icons/fa";
import Link from "next/link";

export default function NewService() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        description: "",
        category: "Accessories",
        priceRange: "",
        imageUrl: "",
        features: "",
    });

    const handleChange = (e: any) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);

        try {
            // Convert features string to array
            const serviceData = {
                ...formData,
                features: formData.features.split(",").map((f) => f.trim()).filter(Boolean),
            };

            await axios.post("/api/services", serviceData);
            toast.success("Service added successfully");
            router.push("/admin/services");
        } catch (error) {
            toast.error("Failed to add service");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto">
            <Link href="/admin/services" className="flex items-center text-gray-400 hover:text-white mb-6 transition-colors">
                <FaArrowLeft className="mr-2" /> Back to Services
            </Link>

            <h1 className="text-3xl font-bold text-white mb-8">Add New Service</h1>

            <form onSubmit={handleSubmit} className="bg-neutral-900 p-8 rounded-2xl border border-gray-800 space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-400 mb-2">Service Title *</label>
                        <input
                            type="text"
                            name="title"
                            required
                            value={formData.title}
                            onChange={handleChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                            placeholder="e.g. Ceramic Coating"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-2">Category *</label>
                        <select
                            name="category"
                            value={formData.category}
                            onChange={handleChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                        >
                            <option value="Accessories">Accessories</option>
                            <option value="Repair">Repair</option>
                            <option value="Interior">Interior</option>
                            <option value="Exterior">Exterior</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>
                </div>

                <div>
                    <label className="block text-gray-400 mb-2">Description *</label>
                    <textarea
                        name="description"
                        required
                        rows={4}
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                        placeholder="Detailed description of the service..."
                    ></textarea>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-gray-400 mb-2">Price Range (Optional)</label>
                        <input
                            type="text"
                            name="priceRange"
                            value={formData.priceRange}
                            onChange={handleChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                            placeholder="e.g. ₹5,000 - ₹10,000"
                        />
                    </div>
                    <div>
                        <label className="block text-gray-400 mb-2">Image URL</label>
                        <input
                            type="text"
                            name="imageUrl"
                            value={formData.imageUrl}
                            onChange={handleChange}
                            className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                            placeholder="https://example.com/image.jpg"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-400 mb-2">Features (Comma separated)</label>
                    <input
                        type="text"
                        name="features"
                        value={formData.features}
                        onChange={handleChange}
                        className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-primary focus:outline-none"
                        placeholder="e.g. 2 Year Warranty, Genuine Parts, Expert Installation"
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-primary text-white font-bold py-4 rounded-lg hover:bg-red-600 transition-colors mt-4"
                >
                    {loading ? "Adding Service..." : "Create Service"}
                </button>
            </form>
        </div>
    );
}
