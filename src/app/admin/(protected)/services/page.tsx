"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import Link from "next/link";
import toast from "react-hot-toast";
import { FaTrash, FaPlus, FaEdit } from "react-icons/fa";

export default function ManageServices() {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchServices();
    }, []);

    const fetchServices = async () => {
        try {
            const res = await axios.get("/api/services");
            setServices(res.data.data);
        } catch (error) {
            toast.error("Failed to fetch services");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this service?")) return;

        try {
            await axios.delete(`/api/services/${id}`);
            toast.success("Service deleted");
            fetchServices();
        } catch (error) {
            toast.error("Failed to delete service");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <div className="flex justify-between items-center mb-8">
                <h1 className="text-3xl font-bold text-white">Manage Services</h1>
                <Link
                    href="/admin/services/new"
                    className="bg-primary text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2 hover:bg-red-600 transition-colors"
                >
                    <FaPlus /> Add New Service
                </Link>
            </div>

            <div className="bg-neutral-900 rounded-2xl border border-gray-800 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-black/50 text-gray-400 border-b border-gray-800">
                                <th className="p-4">Image</th>
                                <th className="p-4">Title</th>
                                <th className="p-4">Category</th>
                                <th className="p-4">Price Range</th>
                                <th className="p-4">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {services.map((service: any) => (
                                <tr key={service._id} className="text-gray-300 hover:bg-gray-800/30 transition-colors">
                                    <td className="p-4">
                                        {service.imageUrl ? (
                                            <div className="w-12 h-12 rounded bg-gray-800 overflow-hidden">
                                                <img src={service.imageUrl} alt={service.title} className="w-full h-full object-cover" />
                                            </div>
                                        ) : (
                                            <div className="w-12 h-12 rounded bg-gray-800 flex items-center justify-center text-xs">No Img</div>
                                        )}
                                    </td>
                                    <td className="p-4 font-medium text-white">{service.title}</td>
                                    <td className="p-4">{service.category}</td>
                                    <td className="p-4">{service.priceRange || "N/A"}</td>
                                    <td className="p-4">
                                        <button
                                            onClick={() => handleDelete(service._id)}
                                            className="text-red-500 hover:text-red-400 p-2"
                                            title="Delete"
                                        >
                                            <FaTrash />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                            {services.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="p-8 text-center text-gray-500">No services found. Add one to get started.</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
