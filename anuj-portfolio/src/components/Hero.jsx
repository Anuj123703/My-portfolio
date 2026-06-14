import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import { fadeIn } from "../utils/motion";

const Hero = () => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    // पॉपअप खुलने पर बैकग्राउंड स्क्रॉल लॉक करने के लिए
    useEffect(() => {
        if (isModalOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
        return () => { document.body.style.overflow = "unset"; };
    }, [isModalOpen]);

    return (
        <section
            id="Home"
            className="relative h-screen flex flex-col justify-center items-center text-center px-6 bg-neutral-950 overflow-hidden"
        >
            {/* Background Ambient Glow Effects */}
            <div className="absolute top-1/3 left-1/4 w-72 h-72 bg-cyan-500/20 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute bottom-1/3 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" />

            {/* Main Content */}
            <div className="relative z-10 flex flex-col items-center">
                <motion.h1
                    variants={fadeIn("up", 0)}
                    initial="hidden"
                    animate="show"
                    className="text-5xl md:text-7xl font-extrabold text-white tracking-tight leading-tight"
                >
                    Hi, I'm{" "}
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 drop-shadow-sm">
                        Anuj Kumar
                    </span>
                </motion.h1>

                <div className="mt-6 max-w-2xl">
                    <motion.p
                        variants={fadeIn("up", 0.2)}
                        initial="hidden"
                        animate="show"
                        className="text-lg md:text-xl text-neutral-400 font-light"
                    >
                        B.Tech ECE Student <span className="text-cyan-500 mx-2">|</span> Web Developer
                    </motion.p>

                    <motion.div
                        variants={fadeIn("up", 0.3)}
                        initial="hidden"
                        animate="show"
                        className="mt-2 text-sm md:text-base text-neutral-400 font-light"
                    >
                        <span className="text-cyan-500 block text-xs font-mono tracking-wider uppercase mb-1">Student of</span>
                        <a
                            href="https://www.mmmut.ac.in/"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-neutral-300 hover:text-cyan-400 font-medium transition-colors duration-300 underline underline-offset-4 decoration-neutral-800 hover:decoration-cyan-400"
                        >
                            Madan Mohan Malviya University of Technology, Gorakhpur
                        </a>
                    </motion.div>
                </div>

                {/* Call To Action Buttons */}
                <motion.div
                    variants={fadeIn("up", 0.4)}
                    initial="hidden"
                    animate="show"
                    className="mt-10 flex flex-col sm:flex-row gap-4 sm:gap-6 z-20"
                >
                    {/* 📄 Download Resume Button */}
                    <a
                        href="/ANUJ_KUMAR_Resume Template_MMMUT.pdf" // 👈 आपका रिज्यूमे public फोल्डर में होना चाहिए
                        download="Anuj_Kumar_Resume.pdf" // डाउनलोड होने वाले फाइल का नाम
                    >
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-medium rounded-full shadow-[0_0_30px_rgba(6,182,212,0.3)] hover:shadow-[0_0_40px_rgba(6,182,212,0.5)] transition-all duration-300 flex items-center justify-center gap-2 group"
                        >
                            Download Resume
                            {/* Download Arrow Icon */}
                            <svg
                                className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-0.5"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth={2}
                                viewBox="0 0 24 24"
                            >
                                <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                            </svg>
                        </motion.button>
                    </a>

                    {/* 📇 Contact Me Button */}
                    <motion.button
                        onClick={() => setIsModalOpen(true)}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="px-8 py-3.5 bg-transparent border border-neutral-700 text-neutral-300 font-medium rounded-full hover:bg-neutral-800 hover:text-white transition-colors duration-300 focus:outline-none"
                    >
                        Contact Me
                    </motion.button>
                </motion.div>
            </div>

            {/* Scroll Down Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1, duration: 1 }}
                className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-neutral-500"
            >
                <span className="text-xs uppercase tracking-[0.2em]">Scroll</span>
                <motion.div
                    animate={{ y: [0, 8, 0] }}
                    transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                    className="w-5 h-8 border-2 border-neutral-500 rounded-full flex justify-center p-1"
                >
                    <div className="w-1 h-2 bg-neutral-500 rounded-full" />
                </motion.div>
            </motion.div>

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
                            className="relative w-full max-w-sm bg-neutral-900/90 border border-white/10 backdrop-blur-xl rounded-3xl p-6 shadow-2xl z-10 overflow-hidden text-left"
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
                                    href="tel:+917355238434" // 👈 यहाँ अपना नंबर बदलें (+91 के साथ)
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
                                    href="https://wa.me/917355238434" // 👈 wa.me/ के बाद बिना स्पेस के अपना नंबर डालें
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-4 p-3 bg-white/5 border border-white/5 rounded-xl hover:border-emerald-500/30 hover:bg-emerald-500/5 transition-all duration-300 group"
                                >
                                    <div className="p-2 bg-neutral-800 rounded-lg text-emerald-400 group-hover:bg-emerald-500 group-hover:text-neutral-950 transition-colors duration-300">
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
                                    href="mailto:shakyaanuj031@gmail.com" // 👈 यहाँ अपनी ईमेल आईडी बदलें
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
        </section>
    );
};

export default Hero;