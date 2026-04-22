import mongoose, { Schema, Document, Model } from "mongoose";

export interface IEnquiry extends Document {
    name: string;
    phone: string;
    email?: string;
    serviceType: string;
    message?: string;
    status: "New" | "Contacted" | "Completed";
}

const EnquirySchema: Schema = new Schema(
    {
        name: {
            type: String,
            required: [true, "Please provide a name"],
        },
        phone: {
            type: String,
            required: [true, "Please provide a phone number"],
        },
        email: {
            type: String,
        },
        serviceType: {
            type: String,
            required: true,
        },
        message: {
            type: String,
        },
        status: {
            type: String,
            enum: ["New", "Contacted", "Completed"],
            default: "New",
        },
    },
    { timestamps: true }
);

const Enquiry: Model<IEnquiry> =
    mongoose.models.Enquiry || mongoose.model<IEnquiry>("Enquiry", EnquirySchema);

export default Enquiry;
