import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../utils/motion";

const education = [
    {
        title: <a href="./1,2_3,4_5,6_semester result.pdf" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            B.Tech (Electronics & Communication Engineering)
        </a>,
        place: "MMMUT Gorakhpur",
        year: "2023-2027",
        detail: "CGPA: 6.86 till 6th sem",
    },
    {
        title: <a href="./12th_class_result.jpg" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Class XII
        </a>,
        place: "M.L.B Inter College ",
        year: "2020-2021",
        detail: "79.77%",
    },
    {
        title: <a href="./10th_class_result.jpg" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Class X
        </a>,
        place: "M.L.B Inter College ",
        year: "2018-2019",
        detail: "72.89%",
    },
];

const AboutEducation = () => {
    return (
        <section id="About" className="py-24 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
            {/* Subtle background glow */}
            <div className="absolute top-1/2 right-0 w-72 h-72 bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">

                {/* Left Column: Profile Intro ("About") */}
                <motion.div
                    variants={fadeIn("right", 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="lg:col-span-5"
                >
                    <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-6">
                        About & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Education</span>
                    </h2>
                    <p className="text-neutral-400 leading-relaxed mb-6 font-light text-base md:text-lg">
                        I am an Electronics and Communication Engineering student with a deep passion for full-stack development. I thrive at the intersection of hardware fundamentals and modern software applications, building clean, performant, and reliable digital experiences.
                    </p>
                    <div className="p-5 rounded-2xl bg-neutral-900/40 border border-white/5 backdrop-blur-sm">
                        <span className="text-xs text-cyan-400 font-bold tracking-wider uppercase block mb-1">Current Focus</span>
                        <p className="text-sm text-neutral-300">
                            Currently focused on Data Structures & Algorithms for strong problem-solving
                            and actively building full-stack projects to enhance my development skills.
                        </p>
                    </div>
                </motion.div>

                {/* Right Column: Vertical Timeline Track ("Education") */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="lg:col-span-7 relative border-l-2 border-neutral-800/80 ml-4 md:ml-6 pl-6 md:pl-10 space-y-10"
                >
                    {education.map((edu, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn("up", index * 0.15)}
                            className="relative group"
                        >
                            {/* Animated Node Circle on Timeline */}
                            <div className="absolute -left-[31px] md:-left-[49px] top-1.5 w-4 h-4 rounded-full bg-neutral-950 border-2 border-cyan-500 group-hover:bg-cyan-400 transition-colors duration-300 z-10 shadow-[0_0_10px_rgba(6,182,212,0.4)]" />

                            {/* Card Content block */}
                            <div className="p-6 rounded-2xl bg-neutral-900/20 border border-white/5 hover:border-neutral-800 transition-all duration-300 backdrop-blur-sm group-hover:translate-x-1">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
                                    <h3 className="text-xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                                        {edu.title}
                                    </h3>
                                    <span className="inline-block px-3 py-1 text-xs font-semibold text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/20 w-max font-mono">
                                        {edu.year}
                                    </span>
                                </div>

                                <p className="text-neutral-400 font-medium text-sm md:text-base">{edu.place}</p>

                                <div className="mt-4 pt-3 border-t border-white/5 flex items-center gap-2">
                                    <span className="text-xs uppercase tracking-wider text-neutral-500 font-medium">Result:</span>
                                    <span className="text-sm font-mono text-neutral-200 bg-neutral-900 px-2.5 py-1 rounded-md border border-white/5">
                                        {edu.detail}
                                    </span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

            </div>
        </section>
    );
};

export default AboutEducation;