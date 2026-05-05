import { motion } from "framer-motion";
import libraryImg from "@/assets/facility-library.jpg";
import labImg from "@/assets/facility-lab.jpg";
import sportsImg from "@/assets/facility-sports.jpg";
import computerImg from "@/assets/facility-computer.jpg";

const facilities = [
  { img: libraryImg, title: "Library", desc: "A cozy world of books and imagination" },
  { img: labImg, title: "Science Lab", desc: "Hands-on experiments that spark curiosity" },
  { img: sportsImg, title: "Sports Ground", desc: "Run, play, and grow stronger every day" },
  { img: computerImg, title: "Computer Lab", desc: "From CRT monitors to coding dreams" },
];

const FacilitiesSection = () => (
  <section className="section-padding bg-muted">
    <div className="container mx-auto">
      <h2 className="text-3xl md:text-4xl font-heading text-center text-gradient mb-4">Our Facilities</h2>
      <p className="text-center text-muted-foreground mb-12 max-w-xl mx-auto">Where 90s nostalgia meets quality education</p>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {facilities.map((f, i) => (
          <motion.div
            key={f.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="bg-card rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow group"
          >
            <div className="overflow-hidden h-48">
              <img src={f.img} alt={f.title} loading="lazy" width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-4">
              <h3 className="font-heading text-lg text-primary">{f.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{f.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default FacilitiesSection;
