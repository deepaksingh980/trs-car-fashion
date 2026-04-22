import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Banner from "@/models/Banner";

export async function GET() {
    await dbConnect();
    try {
        const banners = await Banner.find({});
        return NextResponse.json(banners);
    } catch (error) {
        return NextResponse.json({ error: "Failed to fetch banners" }, { status: 500 });
    }
}

export async function POST(req: Request) {
    await dbConnect();
    try {
        const body = await req.json();
        const { page, title, subtitle, imageUrl } = body;

        // IDs are not passed for creating/updating by page key usually, but let's handle upsert
        if (!page || !title || !imageUrl) {
            return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
        }

        const banner = await Banner.findOneAndUpdate(
            { page },
            { title, subtitle, imageUrl },
            { new: true, upsert: true }
        );

        return NextResponse.json(banner, { status: 201 });
    } catch (error) {
        return NextResponse.json({ error: "Failed to save banner" }, { status: 500 });
    }
}
