import ContactPageContent from "@/components/ContactPageContent";
import dbConnect from "@/lib/db";
import Banner from "@/models/Banner";

export const metadata = {
    title: "Contact Us | TRS Car Fashion",
    description: "Get in touch with TRS Car Fashion for quotes, appointments, and inquiries.",
};

async function getBanner() {
    await dbConnect();
    const banner = await Banner.findOne({ page: "contact" });
    return banner ? JSON.parse(JSON.stringify(banner)) : null;
}

export default async function ContactPage() {
    const banner = await getBanner();
    return <ContactPageContent banner={banner} />;
}
