import { motion } from "framer-motion";
import principalImg from "@/assets/principal.jpg";

const PrincipalSection = () => (
  <section className="section-padding">
    <div className="container mx-auto grid md:grid-cols-2 gap-12 items-center">
      <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <img src={principalImg} alt="Principal" loading="lazy" width={512} height={640} className="rounded-lg shadow-lg max-w-xs mx-auto" />
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
        <p className="text-sm text-primary font-semibold uppercase tracking-wide">Principal's Message</p>
        <h2 className="text-3xl md:text-4xl font-heading text-foreground mt-2 mb-6">Shaping Minds, Building Futures</h2>
        <p className="text-muted-foreground leading-relaxed mb-4">
          At AK Kids School, we believe education goes beyond textbooks. We nurture curiosity, creativity, and character — just like the good old days when learning was a joyful adventure.
        </p>
        <p className="text-muted-foreground leading-relaxed mb-6">
          With a team of passionate educators, we ensure every child receives the love and guidance they deserve to shine bright.
        </p>
        <p className="font-heading text-primary">— Mr. A. Kumar, Principal</p>
      </motion.div>
    </div>
  </section>
);

export default PrincipalSection;
