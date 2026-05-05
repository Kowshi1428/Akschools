import { motion } from "framer-motion";
import { BookOpen, Heart, Star } from "lucide-react";

const values = [
  { icon: BookOpen, title: "Excellence", desc: "Committed to the highest standards of academic achievement." },
  { icon: Star, title: "Innovation", desc: "Blending old-school values with modern teaching methods." },
  { icon: Heart, title: "Community", desc: "A warm family where every child belongs and thrives." },
];

const ValuesSection = () => (
  <section className="section-padding">
    <div className="container mx-auto grid md:grid-cols-3 gap-8">
      {values.map((v, i) => (
        <motion.div
          key={v.title}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.15 }}
          className="text-center p-8 rounded-xl bg-card shadow-sm hover:shadow-md transition-shadow border border-border"
        >
          <div className="w-14 h-14 gradient-primary rounded-full flex items-center justify-center mx-auto mb-4">
            <v.icon size={28} className="text-primary-foreground" />
          </div>
          <h3 className="font-heading text-xl text-foreground mb-2">{v.title}</h3>
          <p className="text-muted-foreground text-sm">{v.desc}</p>
        </motion.div>
      ))}
    </div>
  </section>
);

export default ValuesSection;
