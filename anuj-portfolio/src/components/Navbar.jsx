import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Navbar = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("Home");

    const links = ["Home", "About", "Experience", "Skills", "Projects"];

    // 1. Scroll Effect for Glassmorphic Styling
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // 2. ✨ Intersection Observer: ऑटोमेटिक सेक्शन हाईलाइट लॉजिक
    useEffect(() => {
        const observerOptions = {
            root: null, // पूरे व्यूपोर्ट (स्क्रीन) को ट्रैक करेगा
            rootMargin: "-40% 0px -50% 0px", // जब सेक्शन स्क्रीन के सेंटर में होगा तब ट्रिगर होगा
            threshold: 0,
        };

        const observerCallback = (entries) => {
            entries.forEach((entry) => {
                // अगर सेक्शन स्क्रीन पर दिखाई दे रहा है
                if (entry.isIntersecting) {
                    setActiveSection(entry.target.id);
                }
            });
        };

        const observer = new IntersectionObserver(observerCallback, observerOptions);

        // सभी सेक्शन्स को ऑब्जर्वर से जोड़ना
        links.forEach((link) => {
            const section = document.getElementById(link);
            if (section) observer.observe(section);
        });

        return () => {
            links.forEach((link) => {
                const section = document.getElementById(link);
                if (section) observer.unobserve(section);
            });
        };
    }, []);

    // 3. Prevent Mobile Body Scroll
    useEffect(() => {
        document.body.style.overflow = open ? "hidden" : "unset";
        return () => { document.body.style.overflow = "unset"; };
    }, [open]);

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 border-b ${scrolled
                    ? "bg-neutral-950/70 backdrop-blur-xl border-white/5 py-3 shadow-[0_8px_32px_rgba(0,0,0,0.4)]"
                    : "bg-transparent border-transparent py-5"
                }`}
        >
            <div className="flex justify-between items-center px-6 md:px-12 max-w-7xl mx-auto">

                {/* Logo */}
                <motion.a
                    href="#Home"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="text-xl font-black text-white tracking-tight cursor-pointer flex items-center gap-1 group font-mono"
                >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">&lt;</span>
                    Anuj Kumar
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">/&gt;</span>
                </motion.a>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-2 bg-neutral-900/40 p-1.5 rounded-full border border-white/5 backdrop-blur-sm">
                    {links.map((link, index) => (
                        <div key={link} className="relative">
                            <a
                                href={`#${link}`}
                                className={`relative z-10 px-4 py-2 text-xs font-mono font-medium uppercase tracking-wider block transition-colors duration-300 ${activeSection === link ? "text-neutral-950 font-bold" : "text-neutral-400 hover:text-white"
                                    }`}
                            >
                                {link}
                            </a>

                            {/* एक्टिव लिंक होने पर ग्लोइंग बैकग्राउंड पिल */}
                            {activeSection === link && (
                                <motion.span
                                    layoutId="activePill"
                                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                    className="absolute inset-0 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-full z-0"
                                />
                            )}
                        </div>
                    ))}
                </div>

                {/* Hamburger Toggle Button */}
                <button
                    onClick={() => setOpen(!open)}
                    className="md:hidden flex flex-col justify-center items-center w-10 h-10 rounded-xl bg-white/5 border border-white/5 z-50 relative focus:outline-none"
                    aria-label="Toggle Menu"
                >
                    <div className="w-5 h-4 flex flex-col justify-between relative">
                        <motion.span
                            animate={open ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
                            className="w-5 h-[2px] bg-white block rounded-full origin-center"
                        />
                        <motion.span
                            animate={open ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                            className="w-5 h-[2px] bg-white block rounded-full"
                        />
                        <motion.span
                            animate={open ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
                            className="w-5 h-[2px] bg-white block rounded-full origin-center"
                        />
                    </div>
                </button>
            </div>

            {/* Mobile Fullscreen Glass Overlay Menu */}
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 w-full h-screen bg-neutral-950/98 backdrop-blur-2xl text-white flex flex-col justify-center items-center gap-6 md:hidden z-40"
                    >
                        {links.map((link, index) => (
                            <motion.div
                                key={link}
                                initial={{ opacity: 0, y: 25 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: 15 }}
                                transition={{ delay: index * 0.05 }}
                            >
                                <a
                                    href={`#${link}`}
                                    onClick={() => setOpen(false)}
                                    className={`text-3xl font-bold tracking-tight block relative transition-colors duration-300 ${activeSection === link ? "text-cyan-400" : "text-neutral-500"
                                        }`}
                                >
                                    {link}
                                </a>
                            </motion.div>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;