import mongoose, { Schema, Document, Model } from "mongoose";

export interface IGallery extends Document {
    title?: string;
    imageUrl: string;
    category: "Accessories" | "Modification" | "Repair" | "All";
}

const GallerySchema: Schema = new Schema(
    {
        title: {
            type: String,
        },
        imageUrl: {
            type: String,
            required: [true, "Please provide an image URL"],
        },
        category: {
            type: String,
            default: "All",
        },
    },
    { timestamps: true }
);

const Gallery: Model<IGallery> =
    mongoose.models.Gallery || mongoose.model<IGallery>("Gallery", GallerySchema);

export default Gallery;
