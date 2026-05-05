import { motion } from "framer-motion";

const stats = [
  { num: "800+", label: "Happy Students" },
  { num: "50+", label: "Dedicated Teachers" },
  { num: "99%", label: "Pass Rate" },
  { num: "25+", label: "Years of Excellence" },
];

const StatsSection = () => (
  <section className="gradient-primary section-padding">
    <div className="container mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
        >
          <p className="text-4xl md:text-5xl font-heading text-primary-foreground">{s.num}</p>
          <p className="text-primary-foreground/80 font-body mt-1">{s.label}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default StatsSection;
