import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useSiteContent } from "@/context/SiteContentContext";

const HeroSlider = () => {
  const { heroSlides } = useSiteContent();
  const [idx, setIdx] = useState(0);
  const slides = heroSlides.length > 0 ? heroSlides : [];

  useEffect(() => {
    if (slides.length === 0) {
      return undefined;
    }

    const t = setInterval(() => setIdx((i) => (i + 1) % slides.length), 5000);
    return () => clearInterval(t);
  }, [slides.length]);

  useEffect(() => {
    if (idx >= slides.length) {
      setIdx(0);
    }
  }, [idx, slides.length]);

  if (slides.length === 0) {
    return null;
  }

  return (
    <div className="relative h-[70vh] md:h-[85vh] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={idx}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
          className="absolute inset-0"
        >
          <img src={slides[idx].image} alt={slides[idx].title} className="w-full h-full object-cover" width={1920} height={1080} />
          <div className="absolute inset-0 bg-foreground/50" />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 flex items-center justify-center text-center px-4">
        <motion.div
          key={`text-${idx}`}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
        >
          <h1 className="text-3xl md:text-6xl font-heading text-background mb-4 drop-shadow-lg">
            {slides[idx].title}
          </h1>
          <p className="text-lg md:text-xl text-background/90 mb-8 font-body">
            {slides[idx].sub}
          </p>
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link to="/about" className="gradient-primary text-primary-foreground px-8 py-3 rounded-full text-lg font-bold hover:opacity-90 transition-opacity inline-block">
              Discover More
            </Link>
            <Link to="/admission" className="inline-block rounded-full border-2 border-background px-8 py-3 text-lg font-bold text-background transition-colors hover:bg-background hover:text-foreground">
              Apply Now
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIdx(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === idx ? "bg-accent scale-125" : "bg-background/50"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default HeroSlider;
