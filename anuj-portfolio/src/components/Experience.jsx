import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const experiences = [
    {
        role: <a href="./JOBLUU.jpeg" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Web Development Training
        </a>,
        company: "JOBLUU",
        duration: "June 2024 - July 2024",
        type: "Remote",
        points: [
            "Trained in HTML, CSS, JavaScript, and React architectures to build modular client-side features.",
            "Engineered responsive UI/UX flows ensuring cross-browser performance and fluid device compatibility.",
            "Collaborated on modern design systems to bridge performance optimizations with clean visuals."
        ]
    },
    {
        role: <a href="./offer-letter.pdf" target="_blank" rel="noopener noreferrer" className="text-cyan-400 hover:text-cyan-300 transition-colors duration-300">
            Web Development Intern
        </a>,
        company: "inAmigoes Foundations",
        duration: "June 2026 - till two weeks ",
        type: "Remote",
        points: [
            "Developed dynamic and reusable components using React to enhance application scalability.",
            "Implemented responsive designs with Tailwind CSS ensuring seamless experience across devices.",
            "Optimized frontend performance by reducing load times and improving rendering efficiency.",
            "Collaborated with team members using Git for version control and efficient workflow management."
        ]
    }
];

const Experience = () => {
    return (
        <section id="Experience" className="py-24 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute top-1/4 left-10 w-80 h-80 bg-cyan-500/5 rounded-full blur-[130px] pointer-events-none" />

            <div className="max-w-4xl mx-auto">
                {/* Section Header */}
                <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-12 text-center md:text-left">
                    Professional <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Experience</span>
                </h2>

                <div className="space-y-8">
                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            variants={fadeIn("up", 0.2)}
                            initial="hidden"
                            whileInView="show"
                            viewport={{ once: true }}
                            whileHover={{ y: -4 }}
                            className="p-6 md:p-8 rounded-2xl bg-neutral-900/30 border border-white/5 backdrop-blur-sm shadow-xl hover:border-neutral-800 transition-all duration-300 group"
                        >
                            {/* Card Header Info */}
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/5">
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300">
                                        {exp.role}
                                    </h3>
                                    <p className="text-neutral-400 font-medium mt-1 text-base">
                                        {exp.company}
                                    </p>
                                </div>

                                {/* Info Pills */}
                                <div className="flex flex-wrap items-center gap-2 md:self-center">
                                    <span className="px-3 py-1 text-xs font-semibold text-neutral-400 bg-neutral-900/80 rounded-full border border-white/5 font-mono">
                                        {exp.duration}
                                    </span>
                                    <span className="px-3 py-1 text-xs font-semibold text-cyan-400 bg-cyan-500/10 rounded-full border border-cyan-500/20 font-mono">
                                        {exp.type}
                                    </span>
                                </div>
                            </div>

                            {/* Bullet Points */}
                            <ul className="space-y-4">
                                {exp.points.map((point, idx) => (
                                    <li key={idx} className="flex items-start gap-3 text-neutral-400 text-sm md:text-base leading-relaxed">
                                        {/* Premium custom glowing list bullet marker */}
                                        <span className="flex-shrink-0 w-1.5 h-1.5 rounded-full bg-cyan-500 mt-2.5 shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                                        <span>{point}</span>
                                    </li>
                                ))}
                            </ul>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;