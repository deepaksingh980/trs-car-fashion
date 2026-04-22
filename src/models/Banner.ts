import mongoose from "mongoose";

const BannerSchema = new mongoose.Schema({
    page: {
        type: String,
        required: true,
        unique: true, // "home", "services", "gallery", "about", "contact"
        enum: ["home", "services", "gallery", "about", "contact"],
    },
    title: {
        type: String,
        required: true,
    },
    subtitle: {
        type: String,
    },
    imageUrl: {
        type: String,
        required: true,
    },
}, { timestamps: true });

export default mongoose.models.Banner || mongoose.model("Banner", BannerSchema);
