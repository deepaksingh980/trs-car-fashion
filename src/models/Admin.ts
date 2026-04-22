import mongoose, { Schema, Document, Model } from "mongoose";

export interface IAdmin extends Document {
    email: string;
    password?: string;
}

const AdminSchema: Schema = new Schema(
    {
        email: {
            type: String,
            required: [true, "Please provide an email"],
            unique: true,
        },
        password: {
            type: String,
            required: [true, "Please provide a password"],
            select: false, // Don't return password by default
        },
    },
    { timestamps: true }
);

const Admin: Model<IAdmin> =
    mongoose.models.Admin || mongoose.model<IAdmin>("Admin", AdminSchema);

export default Admin;
