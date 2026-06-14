import { motion } from "framer-motion";
import { fadeIn, staggerContainer } from "../utils/motion";

const skillCategories = [
    {
        title: "Languages",
        // आपके केटेगरी को दर्शाने के लिए SVG आइकॉन
        icon: (
            <svg className="w-5 h-5 text-cyan-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        ),
        skills: ["Python", "JavaScript", "C", "C++", "SQL"],
    },
    {
        title: "Frontend",
        icon: (
            <svg className="w-5 h-5 text-blue-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
        ),
        skills: ["React.js", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
        title: "Backend & DB",
        icon: (
            <svg className="w-5 h-5 text-indigo-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
            </svg>
        ),
        skills: ["Node.js", "Express.js", "MongoDB"],
    },
    {
        title: "Tools & Design",
        icon: (
            <svg className="w-5 h-5 text-purple-400" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z" />
            </svg>
        ),
        skills: ["Git", "GitHub", "Figma"],
    },
];

const Skills = () => {
    return (
        <section id="Skills" className="py-28 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
            {/* Background Ambient Lights - Enhanced For Dual Glow */}
            <div className="absolute top-10 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute bottom-10 right-1/4 w-[450px] h-[450px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="text-center mb-20">
                    <p className="text-xs font-mono tracking-[0.25em] text-cyan-500 uppercase mb-3 font-semibold">
                        My Knowledge Base
                    </p>
                    <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight">
                        Technical <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-500 to-indigo-500">Skills</span>
                    </h2>
                    <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-blue-500 mx-auto mt-4 rounded-full opacity-60" />
                </div>

                {/* Categories Grid Container */}
                <motion.div
                    variants={staggerContainer}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true, margin: "-100px" }}
                    className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
                >
                    {skillCategories.map((category, catIndex) => (
                        <motion.div
                            key={catIndex}
                            variants={fadeIn("up", catIndex * 0.08)}
                            className="group p-6 rounded-2xl bg-neutral-900/20 border border-white/5 backdrop-blur-md shadow-2xl flex flex-col justify-between hover:border-neutral-800 hover:bg-neutral-900/40 hover:shadow-[0_0_40px_rgba(6,182,212,0.05)] transition-all duration-500"
                        >
                            <div>
                                {/* Category Title with Icon & Animated Border */}
                                <div className="flex items-center gap-3 mb-6 border-b border-white/5 pb-3 group-hover:border-neutral-800 transition-colors duration-500">
                                    <div className="p-2 bg-white/5 rounded-xl border border-white/5 group-hover:bg-white/10 group-hover:border-white/10 transition-all duration-300">
                                        {category.icon}
                                    </div>
                                    <h3 className="text-sm font-bold text-neutral-300 tracking-wider uppercase group-hover:text-white transition-colors duration-300">
                                        {category.title}
                                    </h3>
                                </div>

                                {/* Skills Tag Wrap */}
                                <div className="flex flex-wrap gap-2">
                                    {category.skills.map((skill, skillIndex) => (
                                        <motion.span
                                            key={skillIndex}
                                            whileHover={{ scale: 1.04, y: -2 }}
                                            whileTap={{ scale: 0.96 }}
                                            className="px-3.5 py-2 text-xs md:text-sm font-medium text-neutral-400 bg-neutral-950/60 border border-white/5 rounded-xl cursor-pointer hover:text-white hover:border-cyan-500/30 hover:bg-gradient-to-br hover:from-cyan-500/5 hover:to-blue-500/5 transition-all duration-300 shadow-sm font-sans"
                                        >
                                            {skill}
                                        </motion.span>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Skills;