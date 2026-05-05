import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { motion } from "framer-motion";
import hero1 from "@/assets/hero-1.jpg";

const About = () => (
  <div className="min-h-screen">
    <Navbar />
    <section className="section-padding">
      <div className="container mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-4xl md:text-5xl font-heading text-gradient text-center mb-6">About Our School</h1>
          <p className="text-center text-muted-foreground max-w-2xl mx-auto mb-12">
            Established in 1995, AK Kids School has been a beacon of quality education, nurturing generations of bright young minds.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <img src={hero1} alt="Our School" loading="lazy" width={1920} height={1080} className="rounded-lg shadow-lg" />
          <div className="space-y-4">
            <h2 className="font-heading text-2xl text-foreground">Our Story</h2>
            <p className="text-muted-foreground leading-relaxed">
              Born from a simple dream — to create a school where children learn with joy, play with freedom, and grow with values. 
              AK Kids School started with just 30 students and 5 teachers in a small building. Today, we're a thriving community 
              of 800+ students and 50+ dedicated educators.
            </p>
            <p className="text-muted-foreground leading-relaxed">
              Our philosophy is rooted in the belief that childhood is sacred. We blend the warmth and simplicity of 90s-era 
              schooling with modern curriculum standards, creating an environment where every child feels at home.
            </p>
            <h2 className="font-heading text-2xl text-foreground pt-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To provide holistic education that develops the mind, body, and spirit of every child — preparing them not just 
              for exams, but for life itself.
            </p>
          </div>
        </div>
      </div>
    </section>
    <Footer />
  </div>
);

export default About;
