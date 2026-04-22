import dbConnect from "@/lib/db";
import Gallery from "@/models/Gallery";

export const metadata = {
    title: "Gallery | TRS Car Fashion",
    description: "View our latest work, car modifications, and accessory installations.",
};

async function getGallery() {
    await dbConnect();
    const items = await Gallery.find({}).sort({ createdAt: -1 });
    return JSON.parse(JSON.stringify(items));
}

import GalleryGrid from "@/components/GalleryGrid";

import Banner from "@/models/Banner";

export default async function GalleryPage() {
    const items = await getGallery();
    const banner = await getBanner();

    // Fallback items with varied categories and sizes for demo
    const fallbackItems = [
        { id: 1, imageUrl: "https://images.unsplash.com/photo-1601362840469-51e4d8d58785?auto=format&fit=crop&q=80&w=800", title: "Luxury Interior", category: "Interior" },
        { id: 2, imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800", title: "Matte Black Wrap", category: "Wrap" },
        { id: 3, imageUrl: "https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?auto=format&fit=crop&q=80&w=800", title: "Premium Audio", category: "Accessories" },
        { id: 4, imageUrl: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=800", title: "Engine Detailing", category: "Repair" },
        { id: 5, imageUrl: "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&q=80&w=800", title: "Blue Chrome wrap", category: "Wrap" },
        { id: 6, imageUrl: "https://images.unsplash.com/photo-1580273916550-e323be2eb09c?auto=format&fit=crop&q=80&w=800", title: "Leather Seat Covers", category: "Interior" },
        { id: 7, imageUrl: "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&q=80&w=800", title: "Alloy Wheel Coating", category: "Exterior" },
        { id: 8, imageUrl: "https://images.unsplash.com/photo-1507136566006-cfc505b114fc?auto=format&fit=crop&q=80&w=800", title: "Dashboard Wrap", category: "Interior" },
    ];

    const displayItems = items.length > 0 ? items : fallbackItems;

    return (
        <div className="bg-background min-h-screen text-foreground">
            {/* Dynamic Hero Section */}
            <section className="relative h-[40vh] flex items-center justify-center overflow-hidden mb-12">
                <div
                    className="absolute inset-0 bg-cover bg-center z-0"
                    style={{ backgroundImage: `url("${banner?.imageUrl || 'https://images.unsplash.com/photo-1503376763036-066120622c74?auto=format&fit=crop&q=80&w=1920'}")` }}
                >
                    <div className="absolute inset-0 bg-black/70" />
                </div>
                <div className="relative z-10 text-center max-w-4xl mx-auto px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white font-outfit mb-4">
                        {banner?.title ? (
                            <span dangerouslySetInnerHTML={{ __html: banner.title }} />
                        ) : (
                            <span><span className="text-primary">Our</span> Masterpieces</span>
                        )}
                    </h1>
                    <p className="text-xl text-gray-300 max-w-2xl mx-auto">
                        {banner?.subtitle || "Explore our portfolio of transformed vehicles. From subtle upgrades to complete overhauls."}
                    </p>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
                <GalleryGrid initialItems={displayItems} />
            </div>
        </div>
    );
}

async function getBanner() {
    await dbConnect();
    const banner = await Banner.findOne({ page: "gallery" });
    return banner ? JSON.parse(JSON.stringify(banner)) : null;
}
