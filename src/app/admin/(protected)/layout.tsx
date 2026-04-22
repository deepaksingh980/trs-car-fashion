import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import AdminSidebar from "@/components/AdminSidebar";

export default function ProtectedAdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const token = cookies().get("token");

    if (!token) {
        redirect("/admin/login");
    }

    return (
        <div className="flex bg-black min-h-screen">
            <AdminSidebar />
            <div className="ml-64 flex-1 p-8 text-white">
                {children}
            </div>
        </div>
    );
}
