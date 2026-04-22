import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Service from "@/models/Service";

export async function PUT(
    req: Request,
    { params }: { params: { id: string } }
) {
    await dbConnect();
    try {
        const body = await req.json();
        const service = await Service.findByIdAndUpdate(params.id, body, {
            new: true,
            runValidators: true,
        });
        if (!service) {
            return NextResponse.json({ success: false, error: "Service not found" }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: service });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}

export async function DELETE(
    req: Request,
    { params }: { params: { id: string } }
) {
    await dbConnect();
    try {
        const service = await Service.findByIdAndDelete(params.id);
        if (!service) {
            return NextResponse.json({ success: false, error: "Service not found" }, { status: 404 });
        }
        return NextResponse.json({ success: true, data: {} });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
