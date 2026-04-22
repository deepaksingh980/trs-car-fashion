import AboutPageContent from "@/components/AboutPageContent";
import dbConnect from "@/lib/db";
import Banner from "@/models/Banner";

export const metadata = {
    title: "About Us | TRS Car Fashion",
    description: "Learn about our journey, values, and the expert team behind TRS Car Fashion.",
};

async function getBanner() {
    await dbConnect();
    const banner = await Banner.findOne({ page: "about" });
    return banner ? JSON.parse(JSON.stringify(banner)) : null;
}

export default async function AboutPage() {
    const banner = await getBanner();
    return <AboutPageContent banner={banner} />;
}
