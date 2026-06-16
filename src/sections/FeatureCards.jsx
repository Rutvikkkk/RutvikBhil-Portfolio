import { abilities } from "../constants";
import { motion } from "framer-motion";

const FeatureCards = () => (
  <div className="w-full padding-x-lg py-12">
    <div className="mx-auto grid-3-cols">
      {abilities.map(({ imgPath, title, desc }, index) => (
        <motion.div
          key={title}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          className="card-border rounded-2xl p-8 flex flex-col gap-4 bg-zinc-950/20 hover:bg-zinc-950/60 border-zinc-900 hover:border-cyan-500/30 hover:-translate-y-2 hover:shadow-[0_15px_35px_rgba(6,182,212,0.08)] transition-all duration-500 cursor-default"
        >
          <div className="size-14 flex items-center justify-center rounded-2xl bg-cyan-950/20 border border-cyan-500/10 text-cyan-400 p-3 shadow-inner">
            <img src={imgPath} alt={title} className="w-full h-full object-contain animate-pulse" />
          </div>
          <h3 className="text-white text-2xl font-bold mt-2">{title}</h3>
          <p className="text-gray-400 text-base leading-relaxed">{desc}</p>
        </motion.div>
      ))}
    </div>
  </div>
);

export default FeatureCards;