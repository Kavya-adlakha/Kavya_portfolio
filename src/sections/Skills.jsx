import { motion } from "framer-motion";
import skills from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-20 bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold text-gray-900 dark:text-gray-100 mb-12"
        >
          Skills
        </motion.h2>

        <div className="grid md:grid-cols-5 gap-8">
          {skills.map((skill, index) => {
            const Icon = skill.icon;
            return (
              <motion.div
                key={skill.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                whileHover={{
                  scale: 1.05,
                  boxShadow: `0px 4px 20px ${skill.color}55`, // soft glow
                }}
                className="p-6 rounded-xl shadow-md bg-white dark:bg-gray-800 transition duration-300 flex flex-col items-center cursor-pointer"
              >
                <motion.div whileHover={{ scale: 1.2 }}>
                  <Icon
                    className="text-5xl mb-3 transition-transform duration-300"
                    style={{ color: skill.color }}
                  />
                </motion.div>
                <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                  {skill.name}
                </h3>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
