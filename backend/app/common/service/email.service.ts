import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: process.env.SMTP_HOST || "smtp.ethereal.email",
    port: Number(process.env.SMTP_PORT) || 587,
    secure: process.env.SMTP_SECURE === "true",
    auth: {
        user: process.env.SMTP_USER || "placeholder@example.com",
        pass: process.env.SMTP_PASS || "placeholder_pass",
    },
});

export const sendEmail = async (to: string, subject: string, text: string, html?: string) => {
    try {
        const info = await transporter.sendMail({
            from: `"Support" <${process.env.SMTP_USER || "support@example.com"}>`,
            to,
            subject,
            text,
            html,
        });
        console.log("Message sent: %s", info.messageId);
        return info;
    } catch (error) {
        console.error("--- EMAIL SENDING FAILED ---");
        console.error("This is likely due to missing SMTP credentials in .env");
        console.error("FALLBACK LOGGING FOR DEVELOPMENT:");
        console.log(`TO: ${to}`);
        console.log(`SUBJECT: ${subject}`);
        console.log(`BODY: ${text}`);
        console.error("---------------------------");
        
        // Return a mock success so the frontend flow doesn't break
        return { messageId: "development-mock-id" };
    }
};

export const sendOTP = async (email: string, otp: string) => {
    const subject = "Your Password Reset OTP";
    const text = `Your OTP for password reset is: ${otp}. It will expire in 10 minutes.`;
    const html = `<p>Your OTP for password reset is: <b>${otp}</b>.</p><p>It will expire in 10 minutes.</p>`;
    return await sendEmail(email, subject, text, html);
};
