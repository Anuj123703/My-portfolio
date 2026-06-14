import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const achievements = [
    {
        title: "1st Prize Winner",
        subtitle: "Inter-State Science Exhibition",
        year: "2021",
        category: "Award",
        desc: "Awarded top honors for designing and presenting an innovative technical prototype among state-level competitors.",
        // Trophy Icon
        icon: (
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l9-5-9-4-9 4 9 5z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
        )
    },
    {
        title: "Hackathon Competitor",
        subtitle: "Smart India Hackathon",
        year: "2024",
        category: "Hackathon",
        desc: "Collaborated within a fast-paced team environment to engineer software prototypes addressing national real-world problem statements.",
        // Code Brackets Icon
        icon: (
            <svg className="w-6 h-6 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
            </svg>
        )
    },
    {
        title: "Core Team Member",
        subtitle: "Event Management Team",
        year: "2025",
        category: "Leadership",
        desc: "Spearheaded operational execution, coordinated team logistics, and managed public relations for major institutional initiatives.",
        // Users Management Icon
        icon: (
            <svg className="w-6 h-6 text-blue-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
            </svg>
        )
    }
];

const Extras = () => {
    return (
        <section id="Achievements" className="py-24 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
            {/* Soft Ambient Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto">
                {/* Section Header */}
                <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-16 text-center">
                    Milestones & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Achievements</span>
                </h2>

                {/* Cards Container Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
                    {achievements.map((item, i) => (
                        <motion.div
                            key={i}
                            variants={fadeIn("up", i * 0.15)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            whileHover={{ y: -6 }}
                            className="p-6 md:p-8 bg-neutral-900/30 border border-white/5 backdrop-blur-sm rounded-3xl flex flex-col justify-between shadow-2xl hover:border-neutral-800 transition-all duration-300 group"
                        >
                            <div>
                                {/* Card Header Status Layer */}
                                <div className="flex items-center justify-between mb-6">
                                    <div className="p-3 bg-neutral-900 border border-white/5 rounded-2xl group-hover:border-cyan-500/20 transition-colors duration-300">
                                        {item.icon}
                                    </div>
                                    <span className="text-xs font-mono font-semibold tracking-wider text-neutral-500 uppercase">
                                        {item.year}
                                    </span>
                                </div>

                                {/* Achievement Metadata Titles */}
                                <span className="text-xs font-bold font-mono tracking-wider text-cyan-400 uppercase bg-cyan-500/10 px-2.5 py-1 rounded-md border border-cyan-500/20">
                                    {item.category}
                                </span>

                                <h3 className="text-xl font-bold text-white mt-4 group-hover:text-cyan-400 transition-colors duration-300 tracking-tight">
                                    {item.title}
                                </h3>

                                <p className="text-sm font-medium text-neutral-400 mt-1">
                                    {item.subtitle}
                                </p>

                                {/* Explanatory Context Content Block */}
                                <p className="mt-4 text-neutral-400 text-sm md:text-base leading-relaxed font-light">
                                    {item.desc}
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Extras;