// Skills.jsx
import {  useRef, useState } from "react";
import { FaHtml5, FaCss3Alt, FaJs, FaReact, FaNode, FaGithub } from "react-icons/fa";
import { SiMongodb, SiTailwindcss, SiExpress, SiTypescript, SiNextdotjs } from "react-icons/si";
import { motion } from "framer-motion";


const skills = [
  { name: "HTML", icon: <FaHtml5 className="text-orange-500" />, color: "bg-orange-500/10" },
  { name: "CSS", icon: <FaCss3Alt className="text-blue-500" />, color: "bg-blue-500/10" },
  { name: "JavaScript", icon: <FaJs className="text-yellow-400" />, color: "bg-yellow-400/10" },
  { name: "TypeScript", icon: <SiTypescript className="text-blue-600" />, color: "bg-blue-600/10" },
  { name: "ReactJS", icon: <FaReact className="text-cyan-400" />, color: "bg-cyan-400/10" },
  { name: "NextJS", icon: <SiNextdotjs className="text-white" />, color: "bg-white/10" },
  { name: "NodeJS", icon: <FaNode className="text-green-600" />, color: "bg-green-600/10" },
  { name: "ExpressJS", icon: <SiExpress className="text-white" />, color: "bg-white/10" },
  { name: "MongoDB", icon: <SiMongodb className="text-green-500" />, color: "bg-green-500/10" },
  { name: "TailwindCSS", icon: <SiTailwindcss className="text-sky-400" />, color: "bg-sky-400/10" },
  { name: "GitHub", icon: <FaGithub className="text-gray-300" />, color: "bg-gray-300/10" },
];

const Skills = () => {
  const [activeSkill, setActiveSkill] = useState(null);

  const skillsRef = useRef(null);


  return (
   <section
  id="skills"
  className="h-[90vh] w-full px-4 md:px-20 py-10 bg-gradient-to-b from-black to-gray-900 text-white scroll-mt-[10vh] flex items-center"
>
  <div className="max-w-7xl mx-auto w-full flex flex-col justify-center">
    <motion.h2
      className="text-3xl md:text-4xl font-bold mb-6 text-center"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
    >
      My <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-600">Technical Skills</span>
    </motion.h2>

    <div className="relative">
      <div
        ref={skillsRef}
        className="flex space-x-6 overflow-x-auto no-scrollbar py-6 px-4 snap-x snap-mandatory"
        style={{ scrollBehavior: "smooth" }}
    
      >
        {skills.map((skill, index) => (
          <motion.div
            key={index}
            className={`min-w-[150px] h-[180px] ${skill.color} rounded-2xl shadow-lg flex flex-col items-center justify-center text-center p-4 snap-center cursor-pointer border border-gray-800 hover:border-cyan-400/30 transition-all relative`}
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.98 }}
            onHoverStart={() => setActiveSkill(index)}
            onHoverEnd={() => setActiveSkill(null)}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
            viewport={{ once: true }}
          >
            <div className="text-5xl mb-3">{skill.icon}</div>
            <p className="text-lg font-semibold">{skill.name}</p>
            {activeSkill === index && (
              <motion.div
                className="absolute -bottom-5 h-1 w-16 bg-cyan-400 rounded-full"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            )}
          </motion.div>
        ))}
      </div>

      {/* Edge fade for aesthetics */}
      <div className="absolute left-0 top-0 h-full w-20 bg-gradient-to-r from-black to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 h-full w-20 bg-gradient-to-l from-black to-transparent pointer-events-none" />
    </div>

    <motion.div
      className="mt-8 p-6 bg-gray-900/30 rounded-xl border border-gray-850 backdrop-blur-sm min-h-[140px] flex items-center justify-center transition-all duration-300"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        key={activeSkill !== null ? activeSkill : "default"}
        initial={{ opacity: 0, y: 5 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
        className="text-center w-full"
      >
        {activeSkill !== null ? (
          <div>
            <h3 className="text-2xl font-bold text-cyan-400 mb-2">{skills[activeSkill].name}</h3>
            <p className="text-gray-300 max-w-2xl mx-auto">{getSkillDescription(skills[activeSkill].name)}</p>
          </div>
        ) : (
          <div>
            <h3 className="text-xl font-bold text-gray-400 mb-2">Technical Expertise</h3>
            <p className="text-gray-500 max-w-2xl mx-auto">
              Hover over or click any skill card above to learn more about my experience and how I apply these technologies to design and build professional production applications.
            </p>
          </div>
        )}
      </motion.div>
    </motion.div>
  </div>
</section>

  );
};

function getSkillDescription(skillName) {
  const descriptions = {
    HTML: "The foundation of all web development. I create semantic, accessible HTML structures for optimal SEO and user experience.",
    CSS: "Crafting beautiful, responsive designs with modern CSS techniques including Flexbox, Grid, and animations.",
    JavaScript: "Building interactive web experiences with modern ES6+ features, async programming, and DOM manipulation.",
    TypeScript: "Developing more robust applications with type safety and enhanced developer experience.",
    ReactJS: "Building dynamic single-page applications with reusable components and efficient state management.",
    NextJS: "Creating server-rendered React applications with optimized performance and SEO benefits.",
    NodeJS: "Developing scalable server-side applications and APIs with JavaScript runtime environment.",
    ExpressJS: "Building robust backend services and RESTful APIs with this minimalist Node.js framework.",
    MongoDB: "Working with NoSQL databases to store and manage flexible, document-oriented data.",
    TailwindCSS: "Implementing utility-first CSS for rapid UI development with customizable design systems.",
    GitHub: "Version control and collaborative development using Git workflows and GitHub features.",
  };
  return descriptions[skillName] || `Professional experience with ${skillName}.`;
}

export default Skills;
