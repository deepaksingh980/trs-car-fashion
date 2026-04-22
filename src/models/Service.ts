import mongoose, { Schema, Document, Model } from "mongoose";

export interface IService extends Document {
    title: string;
    description: string;
    category: "Accessories" | "Repair" | "Interior" | "Exterior" | "Other";
    priceRange?: string;
    imageUrl?: string;
    features?: string[];
}

const ServiceSchema: Schema = new Schema(
    {
        title: {
            type: String,
            required: [true, "Please provide a service title"],
        },
        description: {
            type: String,
            required: [true, "Please provide a description"],
        },
        category: {
            type: String,
            required: true,
            enum: ["Accessories", "Repair", "Interior", "Exterior", "Performance", "Other"],
        },
        priceRange: {
            type: String,
        },
        imageUrl: {
            type: String, // URL from upload or external
        },
        features: {
            type: [String], // Array of feature strings
        },
    },
    { timestamps: true }
);

const Service: Model<IService> =
    mongoose.models.Service || mongoose.model<IService>("Service", ServiceSchema);

export default Service;
