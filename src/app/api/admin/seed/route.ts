import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Service from "@/models/Service";
import Gallery from "@/models/Gallery";
import Banner from "@/models/Banner";

export async function GET() {
    await dbConnect();
    try {
        // 1. Seed Banners
        const banners = [
            {
                page: "home",
                title: "Redefine Your <br /> <span class='text-gradient-primary'>Driving Experience</span>",
                subtitle: "Premium Car Fashion Studio. From luxury interiors to high-performance accessories.",
                imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1920"
            },
            {
                page: "services",
                title: "Expert <span class='text-primary'>Care</span>, <br/> Ultimate <span class='stroke-text'>Style</span>",
                subtitle: "From routine maintenance to complete transformations, we do it all with precision.",
                imageUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=1920"
            },
            {
                page: "about",
                title: "Redefining <span class='text-primary'>Automotive Style</span>",
                subtitle: "TRS Car Fashion is more than a workshop; it's where passion meets precision.",
                imageUrl: "https://images.unsplash.com/photo-1493238792015-164e8502561c?auto=format&fit=crop&q=80&w=1920"
            },
            {
                page: "gallery",
                title: "<span class='text-primary'>Our</span> Masterpieces",
                subtitle: "Explore our portfolio of transformed vehicles. From subtle upgrades to complete overhauls.",
                imageUrl: "https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80&w=1920"
            },
            {
                page: "contact",
                title: "Get In <span class='text-primary'>Touch</span>",
                subtitle: "Ready to transform your ride? We're just a message away.",
                imageUrl: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?auto=format&fit=crop&q=80&w=1920"
            }
        ];

        for (const b of banners) {
            await Banner.findOneAndUpdate({ page: b.page }, b, { upsert: true, new: true });
        }

        // 2. Seed Services (Only if empty to avoid dups on re-run, or upsert by title)
        const servicesCount = await Service.countDocuments();
        if (servicesCount === 0) {
            const services = [
                {
                    title: "Ceramic Coating",
                    category: "Exterior",
                    description: "Long-lasting protection and gloss for your car's paintwork.",
                    priceRange: "₹8,000 - ₹25,000",
                    features: ["9H Hardness", "Hydrophobic Effect", "3-5 Year Warranty"],
                    imageUrl: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "PPF (Paint Protection Film)",
                    category: "Exterior",
                    description: "Ultimate defense against scratches, stone chips, and minor abrasions.",
                    priceRange: "₹40,000+",
                    features: ["Self-Healing", "Yellowing Resistant", "High Clarity"],
                    imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "Custom Upholstery",
                    category: "Interior",
                    description: "Premium leather and fabric seat covers tailored to your style.",
                    priceRange: "₹5,000 - ₹30,000",
                    features: ["Nappa Leather Options", "Custom Stitching", "Perfect Fit"],
                    imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "Ambient Lighting",
                    category: "Interior",
                    description: "Set the mood with app-controlled multi-color ambient lighting strips.",
                    priceRange: "₹3,500 - ₹12,000",
                    features: ["64 Colors", "App Control", "Music Sync"],
                    imageUrl: "https://images.unsplash.com/photo-1549399542-7e3f8b79c341?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "Car Audio Upgrade",
                    category: "Performance",
                    description: "High-fidelity sound systems including speakers, subwoofers, and amplifiers.",
                    priceRange: "₹10,000 - ₹1,00,000+",
                    features: ["JBL / Sony / Pioneer", "Custom Enclosures", "Precision Tuning"],
                    imageUrl: "https://images.unsplash.com/photo-1558486012-817176f84c6d?auto=format&fit=crop&q=80&w=600"
                },
                {
                    title: "AC Overhaul",
                    category: "Repair",
                    description: "Complete diagnostics, gas refill, and compressor repair for chilling cooling.",
                    priceRange: "₹1,500 - ₹15,000",
                    features: ["Leak Detection", "Gas Refill", "Compressor Service"],
                    imageUrl: "https://images.unsplash.com/photo-1632823471365-1c2548847d5e?auto=format&fit=crop&q=80&w=600"
                }
            ];
            await Service.insertMany(services);
        }

        // 3. Seed Gallery (Only if empty)
        const galleryCount = await Gallery.countDocuments();
        if (galleryCount === 0) {
            const galleryItems = [
                { imageUrl: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800", title: "Luxury Interior", category: "Interior" },
                { imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800", title: "Matte Black Wrap", category: "Wrap" }, // Mapping Wrap to Exterior/Other might be needed if using strict categories, but Gallery schema is loose string
                { imageUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", title: "Premium Audio", category: "Accessories" },
                { imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800", title: "Engine Detailing", category: "Repair" },
                { imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800", title: "Blue Chrome wrap", category: "Wrap" },
                { imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2eb09c?auto=format&fit=crop&q=80&w=800", title: "Leather Seat Covers", category: "Interior" },
                { imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800", title: "Alloy Wheel Coating", category: "Exterior" },
                { imageUrl: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&q=80&w=800", title: "Dashboard Wrap", category: "Interior" },
            ];
            await Gallery.insertMany(galleryItems);
        }

        return NextResponse.json({ success: true, message: "Database seeded successfully!" });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, error: "Seeding failed" }, { status: 500 });
    }
}
