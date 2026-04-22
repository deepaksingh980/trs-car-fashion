import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Enquiry from "@/models/Enquiry";
import Service from "@/models/Service";
import Gallery from "@/models/Gallery";

export async function GET() {
    await dbConnect();
    try {
        const totalEnquiries = await Enquiry.countDocuments();
        const totalServices = await Service.countDocuments();
        const totalGalleryImages = await Gallery.countDocuments();
        const recentEnquiries = await Enquiry.find().sort({ createdAt: -1 }).limit(5);

        return NextResponse.json({
            success: true,
            data: {
                totalEnquiries,
                totalServices,
                totalGalleryImages,
                recentEnquiries
            },
        });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
