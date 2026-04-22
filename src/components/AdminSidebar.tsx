"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaHome, FaList, FaImages, FaEnvelope, FaSignOutAlt } from "react-icons/fa";
import axios from "axios";
import toast from "react-hot-toast";

const menuItems = [
    { name: "Dashboard", href: "/admin/dashboard", icon: FaHome },
    { name: "Services", href: "/admin/services", icon: FaList },
    { name: "Banners", href: "/admin/banners", icon: FaImages },
    { name: "Gallery", href: "/admin/gallery", icon: FaImages },
    { name: "Enquiries", href: "/admin/enquiries", icon: FaEnvelope },
];

export default function AdminSidebar() {
    const pathname = usePathname();
    const router = useRouter();

    const handleLogout = async () => {
        try {
            await axios.post("/api/auth/logout");
            toast.success("Logged out successfully");
            router.push("/admin/login");
        } catch (error) {
            toast.error("Logout failed");
        }
    };

    return (
        <div className="w-64 bg-neutral-900 border-r border-gray-800 min-h-screen p-6 fixed left-0 top-0">
            <div className="mb-10 flex items-center gap-2">
                <h2 className="text-2xl font-bold text-white tracking-wider">
                    TRS<span className="text-primary">ADMIN</span>
                </h2>
            </div>

            <nav className="space-y-4">
                {menuItems.map((item) => (
                    <Link
                        key={item.name}
                        href={item.href}
                        className={`flex items-center gap-4 px-4 py-3 rounded-lg transition-colors ${pathname === item.href
                            ? "bg-primary text-white"
                            : "text-gray-400 hover:bg-gray-800 hover:text-white"
                            }`}
                    >
                        <item.icon />
                        <span className="font-medium">{item.name}</span>
                    </Link>
                ))}

                <button
                    onClick={handleLogout}
                    className="flex items-center gap-4 px-4 py-3 rounded-lg text-gray-400 hover:bg-red-900/20 hover:text-red-500 w-full mt-auto transition-colors"
                >
                    <FaSignOutAlt />
                    <span className="font-medium">Logout</span>
                </button>
            </nav>
        </div>
    );
}
