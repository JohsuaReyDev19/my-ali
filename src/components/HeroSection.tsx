import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Heart } from "lucide-react";

interface HeroSectionProps {
  onSurpriseClick: () => void;
}

const HeroSection = ({ onSurpriseClick }: HeroSectionProps) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center gradient-hero overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-10 text-6xl animate-float opacity-40">💕</div>
      <div className="absolute top-40 right-20 text-4xl animate-float opacity-30" style={{ animationDelay: "1s" }}>✨</div>
      <div className="absolute bottom-40 left-20 text-5xl animate-float opacity-35" style={{ animationDelay: "2s" }}>💖</div>
      <div className="absolute bottom-20 right-10 text-3xl animate-float opacity-40" style={{ animationDelay: "0.5s" }}>🌹</div>

      <div className="container mx-auto px-6 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <motion.div
            className="inline-block mb-6"
            animate={{ scale: [1, 1.1, 1] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: "easeInOut" }}
          >
            <Heart className="w-16 h-16 text-rose fill-rose mx-auto" />
          </motion.div>

          <h1 className="font-script text-6xl md:text-8xl lg:text-9xl text-gradient mb-6 leading-tight">
            To the Love of My Life
          </h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="font-serif text-xl md:text-2xl text-muted-foreground mb-4 italic"
          >
            💕 This website Ali ko is made just for you 💕
          </motion.p>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="font-serif text-lg text-muted-foreground mb-12 max-w-md mx-auto"
          >
            Every moment with you is a treasure. Scroll down to explore our journey together.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 0.5 }}
          >
            <Button
              variant="romantic"
              size="xl"
              onClick={onSurpriseClick}
              className="group"
            >
              <span>Click for a Surprise</span>
              <motion.span
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                💝
              </motion.span>
            </Button>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <div className="w-6 h-10 rounded-full border-2 border-rose flex items-start justify-center p-2">
            <motion.div
              className="w-1.5 h-3 rounded-full bg-rose"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
