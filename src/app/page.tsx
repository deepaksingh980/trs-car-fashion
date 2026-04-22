import dbConnect from "@/lib/db";
import Banner from "@/models/Banner";
import HomePageContent from "@/components/HomePageContent";

async function getBanner() {
  await dbConnect();
  const banner = await Banner.findOne({ page: "home" });
  return banner ? JSON.parse(JSON.stringify(banner)) : null;
}

export default async function Home() {
  const banner = await getBanner();
  return <HomePageContent banner={banner} />;
}
