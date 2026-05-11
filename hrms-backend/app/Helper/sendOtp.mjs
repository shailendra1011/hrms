import nodemailer from "nodemailer";
import { SESClient, SendRawEmailCommand } from "@aws-sdk/client-ses";

const ses = new SESClient({
    region: "ap-south-1",
    port: 465,
});

const transporter = nodemailer.createTransport({
    SES: {
        ses,
        aws: { SendRawEmailCommand }
    }
});

export async function sendOtp() {
    try {
        const info = await transporter.sendMail({
            from: "noreply@ith.co.in", 
            to: "shailendrashukla1011@gmail.com",
            subject: "Your OTP Code",
            html: `<h2>Your OTP is 1234</h2>`
        });

        return {
            success: true,
            messageId: info.messageId
        };
    } catch (error) {
        console.error("Email send failed:", error);
        return {
            success: false,
            error: error.message
        };
    }
}
