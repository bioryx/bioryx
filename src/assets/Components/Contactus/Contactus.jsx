import { useState } from "react";
import { motion as Motion } from "framer-motion";
import style from "./Contactus.module.css";

const RECIPIENT_EMAIL = "bioryx.official@gmail.com";

export default function Contactus() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [subject, setSubject] = useState("");
    const [message, setMessage] = useState("");
    const [errors, setErrors] = useState({});
    const [statusMessage, setStatusMessage] = useState("");

    const clearFieldError = (field) => {
        if (errors[field]) {
            setErrors((prev) => ({ ...prev, [field]: undefined }));
        }
        if (statusMessage) {
            setStatusMessage("");
        }
    };

    const validateForm = () => {
        const nextErrors = {};
        if (!name.trim()) {
            nextErrors.name = "Please enter your name.";
        }
        if (!email.trim()) {
            nextErrors.email = "Please enter your email address.";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
            nextErrors.email = "Please enter a valid email address.";
        }
        if (!subject.trim()) {
            nextErrors.subject = "Please enter a subject.";
        }
        if (!message.trim()) {
            nextErrors.message = "Please enter your message.";
        }
        setErrors(nextErrors);
        return Object.keys(nextErrors).length === 0;
    };

    const buildMailBody = () =>
        [
            message.trim(),
            "",
            "---",
            `From: ${name.trim()}`,
            `Email: ${email.trim()}`,
        ].join("\n");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
            RECIPIENT_EMAIL
        )}&su=${encodeURIComponent(subject.trim())}&body=${encodeURIComponent(
            buildMailBody()
        )}`;
        window.open(gmailUrl, "_blank", "noopener,noreferrer");
        setStatusMessage("Gmail compose opened in a new tab.");
    };

    return (
        <section className={style.contactSection}>
            <Motion.div
                className={style.container}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
            >
                <header className={style.header}>
                    <h1 className={style.title}>Contact Us</h1>
                    {/* <p className={style.subtitle}>
                        Send a message directly to{" "}
                        <a href={`mailto:${RECIPIENT_EMAIL}`} className={style.emailLink}>
                            {RECIPIENT_EMAIL}
                        </a>
                    </p> */}
                </header>

                <form onSubmit={handleSubmit} noValidate className={style.formCard}>
                    <div className={style.twoCol}>
                        <div className={style.fieldGroup}>
                            <label htmlFor="contact-name" className={style.label}>
                                Name
                            </label>
                            <input
                                id="contact-name"
                                type="text"
                                value={name}
                                onChange={(e) => {
                                    setName(e.target.value);
                                    clearFieldError("name");
                                }}
                                placeholder="Your name"
                                className={`${style.input} ${errors.name ? style.inputError : ""}`}
                            />
                            {errors.name && <span className={style.errorText}>{errors.name}</span>}
                        </div>

                        <div className={style.fieldGroup}>
                            <label htmlFor="contact-email" className={style.label}>
                                Email
                            </label>
                            <input
                                id="contact-email"
                                type="email"
                                value={email}
                                onChange={(e) => {
                                    setEmail(e.target.value);
                                    clearFieldError("email");
                                }}
                                placeholder="you@example.com"
                                className={`${style.input} ${errors.email ? style.inputError : ""}`}
                            />
                            {errors.email && <span className={style.errorText}>{errors.email}</span>}
                        </div>
                    </div>

                    <div className={style.fieldGroup}>
                        <label htmlFor="contact-subject" className={style.label}>
                            Subject
                        </label>
                        <input
                            id="contact-subject"
                            type="text"
                            value={subject}
                            onChange={(e) => {
                                setSubject(e.target.value);
                                clearFieldError("subject");
                            }}
                            placeholder="What is this regarding?"
                            className={`${style.input} ${errors.subject ? style.inputError : ""}`}
                        />
                        {errors.subject && <span className={style.errorText}>{errors.subject}</span>}
                    </div>

                    <div className={style.fieldGroup}>
                        <label htmlFor="contact-message" className={style.label}>
                            Message
                        </label>
                        <textarea
                            id="contact-message"
                            rows={5}
                            value={message}
                            onChange={(e) => {
                                setMessage(e.target.value);
                                clearFieldError("message");
                            }}
                            placeholder="Write your message..."
                            className={`${style.textarea} ${errors.message ? style.inputError : ""}`}
                        />
                        {errors.message && <span className={style.errorText}>{errors.message}</span>}
                    </div>

                    {statusMessage && (
                        <p className={style.statusText} role="status">
                            {statusMessage}
                        </p>
                    )}

                    <div className={style.actions}>
                        <button type="submit" className={style.submitBtn}>
                            Send Mail
                        </button>
                    </div>
                </form>
            </Motion.div>
        </section>
    );
}
