import ServicesPageContent from "@/components/ServicesPageContent";
import dbConnect from "@/lib/db";
import Service from "@/models/Service";

import Banner from "@/models/Banner";

export const metadata = {
    title: "Our Services | TRS Car Fashion",
    description: "Explore our wide range of car services including accessories, AC repair, interior styling, and exterior modification.",
};

async function getServices() {
    await dbConnect();
    const services = await Service.find({}).sort({ createdAt: -1 });
    return JSON.parse(JSON.stringify(services));
}

async function getBanner() {
    await dbConnect();
    const banner = await Banner.findOne({ page: "services" });
    return banner ? JSON.parse(JSON.stringify(banner)) : null;
}

export default async function ServicesPage() {
    const services = await getServices();
    const banner = await getBanner();
    return <ServicesPageContent initialServices={services} banner={banner} />;
}
