import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import { BookOpen, Calculator, Globe, Palette, Music, Dumbbell } from "lucide-react";

const subjects = [
  { icon: BookOpen, name: "English & Hindi", desc: "Strong language foundations for expression and communication." },
  { icon: Calculator, name: "Mathematics", desc: "Problem-solving skills through fun and practical learning." },
  { icon: Globe, name: "Science & Social Studies", desc: "Exploring the world through experiments and stories." },
  { icon: Palette, name: "Art & Craft", desc: "Unleashing creativity through colors, shapes, and imagination." },
  { icon: Music, name: "Music & Dance", desc: "Rhythm, melody, and movement for joyful expression." },
  { icon: Dumbbell, name: "Physical Education", desc: "Building healthy bodies through sports and yoga." },
];

const Academics = () => (
  <div className="min-h-screen">
    <Navbar />
    <section className="section-padding">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-heading text-gradient text-center mb-6">Academics</h1>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            A well-rounded curriculum from Nursery to Class 10, designed to make learning an adventure.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {subjects.map((s, i) => (
            <motion.div
              key={s.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 gradient-primary rounded-lg flex items-center justify-center mb-4">
                <s.icon size={24} className="text-primary-foreground" />
              </div>
              <h3 className="font-heading text-lg text-foreground mb-2">{s.name}</h3>
              <p className="text-sm text-muted-foreground">{s.desc}</p>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 bg-muted rounded-xl p-8 md:p-12">
          <h2 className="font-heading text-2xl text-foreground mb-6 text-center">Academic Calendar Highlights</h2>
          <div className="grid md:grid-cols-2 gap-4 max-w-2xl mx-auto">
            {[
              "April - New Session Begins",
              "June - Summer Camp & Activities",
              "August - Independence Day Celebration",
              "October - Annual Sports Day",
              "December - Christmas & Winter Carnival",
              "January - Republic Day & Science Fair",
              "February - Annual Day & Cultural Fest",
              "March - Final Exams & Results",
            ].map((item) => (
              <div key={item} className="flex items-center gap-3 text-sm text-foreground">
                <span className="w-2 h-2 rounded-full bg-primary shrink-0" />
                {item}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default Academics;
