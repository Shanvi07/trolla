const nodemailer = require("nodemailer");
const Contact = require("../models/contact");

exports.getContact = (req, res) => {
    res.render("contact", { message: req.flash("message") });
};

exports.postContact = async (req, res) => {
    const { name, phone, email_from, company, subject, description } = req.body;

    try {
        const submission = await Contact.create({
            name,
            phone,
            email: email_from,
            company,
            subject,
            message: description
        });

        req.flash("message", "Message sent successfully!");

        try {
            const transporter = nodemailer.createTransport({
                service: "gmail",
                auth: { user: process.env.EMAIL_USER, pass: process.env.EMAIL_PASS }
            });

            await transporter.sendMail({
                from: process.env.EMAIL_USER,
                replyTo: email_from,
                to: process.env.EMAIL_USER,
                subject: `Trolla contact form: ${subject}`,
                text: `From: ${name} <${email_from}>\nPhone: ${phone || "-"}\nCompany: ${company || "-"}\n\n${description}`
            });

            submission.emailSent = true;
            await submission.save();
        } catch (mailError) {
            console.error("Contact saved but email failed:", mailError.message);
        }
    } catch (error) {
        console.error("Error saving contact submission:", error);
        req.flash("message", "Something went wrong. Please try again.");
    }

    return res.redirect("/contact");
};