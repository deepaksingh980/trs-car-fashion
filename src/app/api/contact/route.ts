import { NextResponse } from "next/server";
import dbConnect from "@/lib/db";
import Enquiry from "@/models/Enquiry";
import { createTransport } from "nodemailer";

export async function POST(req: Request) {
    await dbConnect();
    try {
        const body = await req.json();

        // Save to DB
        const enquiry = await Enquiry.create(body);

        // Send Email
        const { name, phone, email, serviceType, message } = body;

        // Check if SMTP vars are present
        if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
            const transporter = createTransport({
                host: process.env.SMTP_HOST,
                port: Number(process.env.SMTP_PORT) || 587,
                auth: {
                    user: process.env.SMTP_USER,
                    pass: process.env.SMTP_PASS,
                },
            });

            // Email to Admin
            await transporter.sendMail({
                from: `"TRS Car Fashion Website" <${process.env.SMTP_USER}>`,
                to: process.env.ADMIN_EMAIL || process.env.SMTP_USER,
                subject: `New Enquiry: ${serviceType} from ${name}`,
                html: `
          <h2>New Website Enquiry</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Phone:</strong> ${phone}</p>
          <p><strong>Email:</strong> ${email || "N/A"}</p>
          <p><strong>Service:</strong> ${serviceType}</p>
          <p><strong>Message:</strong></p>
          <p>${message}</p>
        `,
            });

            // Auto-reply to customer (if email provided)
            if (email) {
                try {
                    await transporter.sendMail({
                        from: `"TRS Car Fashion" <${process.env.SMTP_USER}>`,
                        to: email,
                        subject: "Thank you for contacting TRS Car Fashion",
                        html: `
                  <h2>Hi ${name},</h2>
                  <p>Thank you for reaching out to TRS Car Fashion. We have received your enquiry regarding <strong>${serviceType}</strong>.</p>
                  <p>Our team will contact you shortly.</p>
                  <br>
                  <p>Best Regards,</p>
                  <p><strong>TRS Car Fashion Team</strong></p>
                `,
                    });
                } catch (err) {
                    console.error("Failed to send auto-reply", err);
                    // Don't fail the request if auto-reply fails
                }
            }
        } else {
            console.warn("SMTP credentials missing, email skipped.");
        }

        return NextResponse.json({ success: true, data: enquiry }, { status: 201 });
    } catch (error: any) {
        return NextResponse.json({ success: false, error: error.message }, { status: 400 });
    }
}
