import nodemailer from "nodemailer";

const transporter = nodemailer.createTransport({
    host: "smtp.gmail.com",
    port: 587,
    secure: false,
    auth: {
        type: "OAuth2",
        user: process.env.GOOGLE_USER,
        clientId: process.env.GOOGLE_CLIENT_ID,
        clientSecret: process.env.GOOGLE_CLIENT_SECRET,
        refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    },
});

transporter.verify()
    .then(() => { console.log("Email transporter ready to send mails") })
    .catch(() => { console.log("Error in connecting mail server") })

export const sendMail = async ({ to, subject, html }) => {
    try {
        const info = await transporter.sendMail({
            from: `"Perplexity" <${process.env.GOOGLE_USER}>`,
            to,
            subject,
            html,
        });

        console.log("Message sent:", info.messageId);
    } catch (error) {
        console.error("Error sending email:", error);
    }
};