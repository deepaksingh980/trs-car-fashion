"use client";
import React, { useEffect, useState } from "react";
import axios from "axios";
import { FaList, FaImages, FaEnvelope, FaBell } from "react-icons/fa";

export default function AdminDashboard() {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {
        try {
            const res = await axios.get("/api/admin/stats");
            setStats(res.data.data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <div>Loading stats...</div>;

    return (
        <div>
            <h1 className="text-3xl font-bold mb-8 text-white">Dashboard Overview</h1>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
                <div className="bg-neutral-900 p-6 rounded-2xl border border-gray-800 flex items-center gap-4">
                    <div className="p-4 bg-blue-900/30 text-blue-500 rounded-xl">
                        <FaEnvelope size={24} />
                    </div>
                    <div>
                        <p className="text-gray-400">Total Enquiries</p>
                        <h3 className="text-3xl font-bold text-white">{stats?.totalEnquiries}</h3>
                    </div>
                </div>
                <div className="bg-neutral-900 p-6 rounded-2xl border border-gray-800 flex items-center gap-4">
                    <div className="p-4 bg-green-900/30 text-green-500 rounded-xl">
                        <FaList size={24} />
                    </div>
                    <div>
                        <p className="text-gray-400">Active Services</p>
                        <h3 className="text-3xl font-bold text-white">{stats?.totalServices}</h3>
                    </div>
                </div>
                <div className="bg-neutral-900 p-6 rounded-2xl border border-gray-800 flex items-center gap-4">
                    <div className="p-4 bg-purple-900/30 text-purple-500 rounded-xl">
                        <FaImages size={24} />
                    </div>
                    <div>
                        <p className="text-gray-400">Gallery Items</p>
                        <h3 className="text-3xl font-bold text-white">{stats?.totalGalleryImages}</h3>
                    </div>
                </div>
            </div>

            {/* Recent Activity */}
            <div className="bg-neutral-900 rounded-2xl border border-gray-800 p-8">
                <h3 className="text-xl font-bold text-white mb-6">Recent Enquiries</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-800 text-gray-400">
                                <th className="pb-4">Name</th>
                                <th className="pb-4">Service</th>
                                <th className="pb-4">Phone</th>
                                <th className="pb-4">Date</th>
                                <th className="pb-4">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-800">
                            {stats?.recentEnquiries?.map((enquiry: any) => (
                                <tr key={enquiry._id} className="text-gray-300">
                                    <td className="py-4">{enquiry.name}</td>
                                    <td className="py-4">{enquiry.serviceType}</td>
                                    <td className="py-4">{enquiry.phone}</td>
                                    <td className="py-4">{new Date(enquiry.createdAt).toLocaleDateString()}</td>
                                    <td className="py-4">
                                        <span className={`px-2 py-1 rounded text-xs font-bold ${enquiry.status === 'New' ? 'bg-green-900/50 text-green-400' : 'bg-gray-800 text-gray-400'
                                            }`}>
                                            {enquiry.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                            {stats?.recentEnquiries?.length === 0 && (
                                <tr>
                                    <td colSpan={5} className="py-6 text-center text-gray-500">No enquiries found</td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
