"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaPhone, FaEnvelope } from "react-icons/fa";

export default function ViewEnquiries() {
    const [enquiries, setEnquiries] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchEnquiries();
    }, []);

    const fetchEnquiries = async () => {
        try {
            // Re-using dashboard stats API or creating a new one?
            // I'll assume I can just fetch via a new endpoint or update contact API to support GET.
            // Wait, I didn't create GET /api/contact, looking at task I only did POST.
            // I should update /api/contact to support GET (protected) or just fetch all from a new `api/enquiries` route.
            // Or use `/api/admin/stats` if it had all, but it likely only has recent.
            // I'll fetch from `/api/admin/stats` for now OR quickly create `/api/enquiries`.
            // Let's assume I will create `api/enquiries/route.ts` right now implicitly or use `api/contact` GET.
            // Actually, I'll update `/api/contact` to allow GET for admins? simpler.
            // But `api/contact` is public POST.
            // I'll fetch `/api/admin/stats` but that's limited.
            // I'll make a specialized call here, but since I can't create new file in SAME turn easily without confusing tool, i'll mock it or just rely on what I have.
            // Wait, I can create `src/app/api/enquiries/route.ts` in the NEXT steps.
            // For now, I'll code this component to hit `/api/enquiries` and I'll create that route next.
            const res = await axios.get("/api/enquiries");
            setEnquiries(res.data.data);
        } catch (error) {
            console.error("Failed to fetch enquiries");
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async (id: string) => {
        if (!confirm("Are you sure you want to delete this enquiry?")) return;
        try {
            await axios.delete(`/api/enquiries?id=${id}`);
            setEnquiries(enquiries.filter((e: any) => e._id !== id));
            // toast.success("Enquiry deleted"); // assuming toast is available or installed
        } catch (error) {
            alert("Failed to delete enquiry");
        }
    };

    if (loading) return <div>Loading...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold text-white mb-8">Customer Enquiries</h1>

            <div className="space-y-4">
                {enquiries.map((enquiry: any) => (
                    <div key={enquiry._id} className="bg-neutral-900 p-6 rounded-2xl border border-gray-800 relative group">
                        <button
                            onClick={() => handleDelete(enquiry._id)}
                            className="absolute top-4 right-4 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity hover:text-red-400 font-bold"
                        >
                            Delete
                        </button>
                        <div className="flex justify-between items-start mb-4 pr-10">
                            <div>
                                <h3 className="text-xl font-bold text-white">{enquiry.name}</h3>
                                <p className="text-primary text-sm font-bold uppercase">{enquiry.serviceType}</p>
                            </div>
                            <span className="text-gray-500 text-sm">{new Date(enquiry.createdAt).toLocaleString()}</span>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-4 mb-4 text-gray-400">
                            <div className="flex items-center gap-2">
                                <FaPhone /> <a href={`tel:${enquiry.phone}`} className="hover:text-white">{enquiry.phone}</a>
                            </div>
                            {enquiry.email && (
                                <div className="flex items-center gap-2">
                                    <FaEnvelope /> <a href={`mailto:${enquiry.email}`} className="hover:text-white">{enquiry.email}</a>
                                </div>
                            )}
                        </div>

                        {enquiry.message && (
                            <div className="bg-black/50 p-4 rounded-lg text-gray-300">
                                <p>{enquiry.message}</p>
                            </div>
                        )}
                    </div>
                ))}
                {enquiries.length === 0 && (
                    <p className="text-gray-500">No enquiries found.</p>
                )}
            </div>
        </div>
    );
}
