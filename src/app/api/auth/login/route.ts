import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Admin from "@/models/Admin";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET || "default_secret";

export async function POST(req: Request) {
    try {
        await dbConnect();
        const { email, password } = await req.json();

        if (!email || !password) {
            return NextResponse.json(
                { error: "Please provide email and password" },
                { status: 400 }
            );
        }

        // Check if admin exists
        const admin = await Admin.findOne({ email }).select("+password");

        // Seed initial admin if none exists (Development convenience)
        if (!admin) {
            const count = await Admin.countDocuments();
            if (count === 0) {
                // Create first admin
                const hashedPassword = await bcrypt.hash(password, 10);
                const newAdmin = await Admin.create({
                    email,
                    password: hashedPassword,
                });

                // Login immediately
                const token = jwt.sign(
                    { id: newAdmin._id, email: newAdmin.email },
                    JWT_SECRET,
                    { expiresIn: "1d" }
                );

                const response = NextResponse.json({
                    message: "Admin created and logged in",
                    success: true,
                });

                response.cookies.set("token", token, {
                    httpOnly: true,
                    secure: process.env.NODE_ENV === "production",
                    maxAge: 86400,
                    path: "/",
                });

                return response;
            }
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Validate password
        const isMatch = await bcrypt.compare(password, admin.password as string);
        if (!isMatch) {
            return NextResponse.json(
                { error: "Invalid credentials" },
                { status: 401 }
            );
        }

        // Create token
        const token = jwt.sign(
            { id: admin._id, email: admin.email },
            JWT_SECRET,
            { expiresIn: "1d" }
        );

        const response = NextResponse.json({
            message: "Login successful",
            success: true,
        });

        response.cookies.set("token", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            maxAge: 86400,
            path: "/",
        });

        return response;
    } catch (error: any) {
        return NextResponse.json({ error: error.message }, { status: 500 });
    }
}
