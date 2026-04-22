import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Enquiry from "@/models/Enquiry";

export async function GET() {
    await dbConnect();
    try {
        const enquiries = await Enquiry.find({}).sort({ createdAt: -1 });
        return NextResponse.json({ success: true, data: enquiries });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to fetch enquiries" }, { status: 400 });
    }
}


export async function DELETE(req: Request) {
    await dbConnect();
    try {
        const { searchParams } = new URL(req.url);
        const id = searchParams.get("id");

        if (!id) {
            return NextResponse.json({ success: false, error: "ID required" }, { status: 400 });
        }

        await Enquiry.findByIdAndDelete(id);
        return NextResponse.json({ success: true, message: "Enquiry deleted" });
    } catch (error) {
        return NextResponse.json({ success: false, error: "Failed to delete enquiry" }, { status: 500 });
    }
}
