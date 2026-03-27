import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-main.jpg";

export function HeroSection() {
  return (
    <section className="relative w-full h-[70vh] md:h-[85vh] overflow-hidden">
      <motion.img
        src={heroImage}
        alt="New season collection – woman in a beige linen suit"
        className="absolute inset-0 w-full h-full object-cover"
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.4, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-foreground/10" />
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-4">
        <motion.p
          className="font-body text-xs tracking-[0.3em] uppercase text-background/80 mb-3"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          Spring / Summer 2026
        </motion.p>
        <motion.h1
          className="font-display text-4xl md:text-6xl lg:text-7xl text-background leading-tight"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
        >
          New Arrivals
        </motion.h1>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.8 }}
        >
          <Link
            to="/"
            className="mt-8 inline-block font-body text-xs tracking-[0.2em] uppercase bg-background text-foreground px-8 py-3 hover:bg-background/90 transition-colors"
          >
            Shop Now
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
