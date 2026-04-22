"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";
import { FaTrash, FaPlus } from "react-icons/fa";

export default function ManageGallery() {
    const [images, setImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [newImage, setNewImage] = useState({ imageUrl: "", title: "", category: "All" });

    useEffect(() => {
        fetchGallery();
    }, []);

    const fetchGallery = async () => {
        try {
            const res = await axios.get("/api/gallery");
            setImages(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await axios.post("/api/gallery", newImage);
            toast.success("Image added to gallery");
            setNewImage({ imageUrl: "", title: "", category: "All" });
            fetchGallery();
        } catch (error) {
            toast.error("Failed to add image");
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Delete this image?")) return;
        try {
            await axios.delete(`/api/gallery/${id}`);
            toast.success("Image deleted");
            fetchGallery();
        } catch (error) {
            toast.error("Failed to delete image");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-8">Manage Gallery</h1>

            {/* Add New Image Form */}
            <div className="bg-neutral-900 p-6 rounded-2xl border border-gray-800 mb-10">
                <h3 className="text-xl font-bold text-white mb-4">Add New Image</h3>
                <form onSubmit={handleCreate} className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <input
                        type="text"
                        placeholder="Image URL"
                        required
                        value={newImage.imageUrl}
                        onChange={(e) => setNewImage({ ...newImage, imageUrl: e.target.value })}
                        className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    <input
                        type="text"
                        placeholder="Title (Optional)"
                        value={newImage.title}
                        onChange={(e) => setNewImage({ ...newImage, title: e.target.value })}
                        className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none"
                    />
                    <select
                        value={newImage.category}
                        onChange={(e) => setNewImage({ ...newImage, category: e.target.value })}
                        className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:border-primary focus:outline-none"
                    >
                        <option value="All">All Categories</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Modification">Modification</option>
                        <option value="Repair">Repair</option>
                    </select>
                    <button
                        type="submit"
                        className="bg-primary text-white font-bold py-2 rounded-lg hover:bg-red-600 transition-colors flex items-center justify-center gap-2"
                    >
                        <FaPlus /> Add
                    </button>
                </form>
            </div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                {images.map((img: any) => (
                    <div key={img._id} className="relative group rounded-xl overflow-hidden border border-gray-800">
                        <img src={img.imageUrl} alt={img.title} className="w-full h-48 object-cover" />
                        <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2">
                            <button
                                onClick={() => handleDelete(img._id)}
                                className="bg-red-600 text-white p-2 rounded-full hover:bg-red-700"
                            >
                                <FaTrash />
                            </button>
                            <span className="text-xs text-gray-300">{img.category}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
