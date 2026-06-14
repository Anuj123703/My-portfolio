import { motion } from "framer-motion";
import { fadeIn } from "../utils/motion";

const projects = [
    {
        name: "Smart Leads Dashboard",
        desc: "A highly responsive full-stack MERN CRM platform featuring secure JWT authentication, robust REST APIs, and comprehensive lead tracking workflows.",
        tags: ["MongoDB", "Express.js", "React.js", "Node.js", "Tailwind CSS"],
        github: "https://github.com/Anuj123703/crm-project.git", 
        live: "https://crm-project-two-phi.vercel.app/",   
    },
    {
        name: "Weather Dashboard",
        desc: "A sleek real-time weather analytical application integrating third-party APIs to deliver live weather updates and geolocation-based forecasts.",
        tags: ["JavaScript", "React.js", "OpenWeather API", "Tailwind CSS"],
        github: "https://github.com/Anuj123703/Weather-app.git", 
        live: "https://weather-app-umber-five-50.vercel.app/", 
    },
];

const Projects = () => {
    return (
        <section id="Projects" className="py-24 px-6 md:px-12 bg-neutral-950 relative overflow-hidden">
            {/* Background Ambient Glow */}
            <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-blue-600/5 rounded-full blur-[130px] pointer-events-none" />
            <div className="absolute bottom-1/4 left-1/4 w-72 h-72 bg-cyan-500/5 rounded-full blur-[110px] pointer-events-none" />

            <div className="max-w-6xl mx-auto">
                {/* Section Header */}
                <h2 className="text-4xl md:text-5xl font-extrabold text-white tracking-tight mb-16 text-center">
                    Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Projects</span>
                </h2>

                {/* Projects Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {projects.map((project, i) => (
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
                                {/* Project Header: Decorative Folder Icon + Action Links */}
                                <div className="flex items-center justify-between mb-6">
                                    {/* Minimalist Folder Icon */}
                                    <svg className="w-10 h-10 text-cyan-400/80" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                                    </svg>

                                    {/* Project URLs */}
                                    <div className="flex items-center gap-4 text-neutral-400">
                                        <a href={project.github} target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200" title="Source Code">
                                            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                                                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.061.069-.061 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
                                            </svg>
                                        </a>
                                        <a href={project.live} target="_blank" rel="noreferrer" className="hover:text-white transition-colors duration-200" title="Live Site">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>

                                {/* Project Title & Body */}
                                <h3 className="text-2xl font-bold text-white group-hover:text-cyan-400 transition-colors duration-300 tracking-tight">
                                    {project.name}
                                </h3>
                                <p className="mt-3 text-neutral-400 text-sm md:text-base leading-relaxed font-light">
                                    {project.desc}
                                </p>
                            </div>

                            {/* Tech Stack Tags Block */}
                            <div className="flex flex-wrap gap-2 mt-8 pt-4 border-t border-white/5">
                                {project.tags.map((tag, tagIdx) => (
                                    <span
                                        key={tagIdx}
                                        className="text-xs font-mono font-medium tracking-wide text-neutral-400 bg-neutral-900 px-2.5 py-1 rounded-md border border-white/5"
                                    >
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;