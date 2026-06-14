import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Footer = () => {
    const currentYear = new Date().getFullYear();
    const [isModalOpen, setIsModalOpen] = useState(false);

    // जब पॉपअप खुले तो बैकग्राउंड स्क्रॉल लॉक करने के लिए
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isModalOpen]);

    const socialLinks = [
        {
            name: "GitHub",
            url: "https://github.com/Anuj123703",
            isPopupTrigger: false,
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.061.069-.061 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                </svg>
            )
        },
        {
            name: "LinkedIn",
            url: "https://www.linkedin.com/in/anuj-kumar-891249285/",
            isPopupTrigger: false,
            icon: (
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
            )
        },
        {
            name: "Contact Cards",
            url: "#",
            isPopupTrigger: true, // इसे पॉपअप ट्रिगर बनाने के लिए
            icon: (
                // ✨ नया आईडी कार्ड / कांटेक्ट इन्फो SVG आइकन
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2" />
                </svg>
            )
        }
    ];

    return (
        <footer className="py-8 px-6 md:px-12 bg-neutral-950 border-t border-white/5 relative overflow-hidden">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Copyright Segment */}
                <p className="text-neutral-500 text-sm font-light tracking-wide order-2 md:order-1 text-center md:text-left">
                    &copy; {currentYear} <span className="text-neutral-300 font-medium transition-colors duration-300 hover:text-cyan-400 cursor-default">Anuj Kumar</span>. All Rights Reserved.
                </p>

                {/* Social Media Anchor Matrix */}
                <div className="flex items-center gap-6 order-1 md:order-2">
                    {socialLinks.map((social, index) => {
                        return social.isPopupTrigger ? (
                            // पॉपअप बटन के लिए
                            <motion.button
                                key={index}
                                onClick={() => setIsModalOpen(true)}
                                whileHover={{ y: -3, scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="text-neutral-400 hover:text-cyan-400 transition-colors duration-300 block focus:outline-none"
                                aria-label={social.name}
                            >
                                {social.icon}
                            </motion.button>
                        ) : (
                            // सामान्य लिंक्स के लिए
                            <motion.a
                                key={index}
                                href={social.url}
                                target="_blank"
                                rel="noreferrer"
                                whileHover={{ y: -3, scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                                className="text-neutral-400 hover:text-cyan-400 transition-colors duration-300 block"
                                aria-label={social.name}
                            >
                                {social.icon}
                            </motion.a>
                        );
                    })}
                </div>
            </div>

            {/* ✨ Premium Contact Details Popup Modal */}
            <AnimatePresence>
                {isModalOpen && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
                        {/* Backdrop Blur Layer */}
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsModalOpen(false)}
                            className="absolute inset-0 bg-neutral-950/60 backdrop-blur-md"
                        />

                        {/* Modal Card Content Box */}
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 20 }}
                            transition={{ type: "spring", stiffness: 300, damping: 25 }}
                            className="relative w-full max-w-sm bg-neutral-900/90 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl z-10 overflow-hidden"
                        >
                            {/* Ambient Subtle Glow */}
                            <div className="absolute -top-12 -left-12 w-32 h-32 bg-cyan-500/10 rounded-full blur-2xl pointer-events-none" />

                            {/* Close Button */}
                            <button
                                onClick={() => setIsModalOpen(false)}
                                className="absolute top-4 right-4 text-neutral-500 hover:text-white bg-white/5 hover:bg-white/10 p-1.5 rounded-full transition-colors duration-200"
                            >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                                </svg>
                            </button>

                            {/* Header Titles */}
                            <div className="mb-6">
                                <h3 className="text-xl font-bold text-white tracking-tight">Connect Direct</h3>
                                <p className="text-xs text-neutral-400 font-mono uppercase tracking-wider mt-1">Contact Information</p>
                            </div>

                            {/* Dynamic Communications Action Matrix */}
                            <div className="flex flex-col gap-3">

                                {/* 1. Calling Mobile Number */}
                                <a
                                    href="tel:+917355238434" // 👈 यहाँ अपना असली मोबाइल नंबर डालें (+91 के साथ)
                                    className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-xl hover:border-cyan-500/30 hover:bg-cyan-500/5 transition-all duration-300 group"
                                >
                                    <div className="p-2 bg-neutral-800 rounded-lg text-cyan-400 group-hover:bg-cyan-500 group-hover:text-neutral-950 transition-colors duration-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">Call Me</p>
                                        <p className="text-sm text-neutral-200 font-medium mt-0.5">+91 7355238434</p> {/* 👈 यहाँ अपना नंबर बदलें */}
                                    </div>
                                </a>

                                {/* 2. WhatsApp Direct Chat Line */}
                                <a
                                    href="https://wa.me/917355238434" // 👈 wa.me/ के बाद बिना स्पेस/प्लस के अपना नंबर डालें
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-xl hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300 group"
                                >
                                    <div className="p-2 bg-neutral-800 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-neutral-950 transition-colors duration-300">
                                        {/* WhatsApp Vector Icon */}
                                        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.513 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.713-1.455L0 24zm6.59-4.846c1.66.986 3.288 1.498 4.76 1.499 5.379 0 9.761-4.375 9.764-9.754.002-2.607-1.012-5.059-2.859-6.908-1.848-1.848-4.301-2.86-6.91-2.861-5.385 0-9.766 4.375-9.77 9.756-.002 2.13.574 4.21 1.666 6.012L1.912 21.18l4.735-1.243z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">WhatsApp</p>
                                        <p className="text-sm text-neutral-200 font-medium mt-0.5">Message on WhatsApp</p>
                                    </div>
                                </a>

                                {/* 3. Direct Gmail Mailto Line */}
                                <a
                                    href="shakyaanuj031@gmail.com" // 👈 यहाँ अपनी ईमेल आईडी डालें
                                    className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-xl hover:border-blue-500/30 hover:bg-blue-500/5 transition-all duration-300 group"
                                >
                                    <div className="p-2 bg-neutral-800 rounded-lg text-blue-400 group-hover:bg-blue-500 group-hover:text-neutral-950 transition-colors duration-300">
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <div>
                                        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-neutral-500">Email Address</p>
                                        <p className="text-sm text-neutral-200 font-medium mt-0.5 truncate max-w-[220px]">shakyaanuj031@gmail.com</p> {/* 👈 यहाँ अपनी ईमेल बदलें */}
                                    </div>
                                </a>

                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </footer>
    );
};

export default Footer;