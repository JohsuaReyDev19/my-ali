import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Gift, Heart, Sparkles } from "lucide-react";

const SurpriseSection = () => {
  const [isRevealed, setIsRevealed] = useState(false);

  return (
    <section className="py-24 bg-cream relative overflow-hidden">
      <div className="absolute top-10 right-10 text-5xl opacity-30">🎁</div>
      <div className="absolute bottom-10 left-10 text-5xl opacity-30">✨</div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
            A Special Surprise
          </h2>
          <p className="font-serif text-lg text-muted-foreground mb-12">
            🎁 Something just for you
          </p>

          <div className="max-w-lg mx-auto">
            <AnimatePresence mode="wait">
              {!isRevealed ? (
                <motion.div
                  key="hidden"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8, rotateY: 90 }}
                  transition={{ duration: 0.5 }}
                  className="bg-card rounded-3xl p-12 shadow-card border border-rose-light"
                >
                  <motion.div
                    animate={{ 
                      scale: [1, 1.1, 1],
                      rotate: [-5, 5, -5]
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="text-8xl mb-8"
                  >
                    🎁
                  </motion.div>
                  
                  <p className="font-script text-2xl text-rose-dark mb-6">
                    A surprise awaits you...
                  </p>
                  
                  <Button
                    variant="surprise"
                    size="xl"
                    onClick={() => setIsRevealed(true)}
                    className="
                      group
                      px-4 py-2 text-sm gap-2
                      sm:px-6 sm:py-3 sm:text-base
                      lg:px-8 lg:py-4 lg:text-lg
                    "
                  >
                    <Gift className="w-4 h-4 sm:w-5 sm:h-5" />
                    <span>Open Your Surprise</span>
                    <Sparkles className="w-4 h-4 sm:w-5 sm:h-5" />
                  </Button>
                </motion.div>
              ) : (
                <motion.div
                  key="revealed"
                  initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                  animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                  transition={{ duration: 0.6 }}
                  className="bg-gradient-to-br from-rose-light via-card to-gold-light rounded-3xl p-12 shadow-glow border border-rose"
                >
                  {/* Confetti effect */}
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 overflow-hidden pointer-events-none"
                  >
                    {[...Array(20)].map((_, i) => (
                      <motion.div
                        key={i}
                        className="absolute text-2xl"
                        initial={{ 
                          x: "50%", 
                          y: "50%",
                          opacity: 1 
                        }}
                        animate={{ 
                          x: `${Math.random() * 100}%`,
                          y: `${Math.random() * 100}%`,
                          opacity: 0
                        }}
                        transition={{ 
                          duration: 2,
                          delay: i * 0.1,
                          ease: "easeOut"
                        }}
                      >
                        {["💕", "✨", "💖", "🌹", "💝"][i % 5]}
                      </motion.div>
                    ))}
                  </motion.div>

                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.3, type: "spring" }}
                  >
                    <Heart className="w-20 h-20 text-rose fill-rose mx-auto mb-6 animate-heart-beat" />
                  </motion.div>

                  <motion.h3
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="font-script text-4xl text-rose-dark mb-6"
                  >
                    My Promise to You
                  </motion.h3>

                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="space-y-4 font-serif text-lg text-foreground"
                  >
                    <p>💕 I promise to love you unconditionally</p>
                    <p>💕 I promise to be your best friend</p>
                    <p>💕 I promise to support your dreams</p>
                    <p>💕 I promise to make you smile every day</p>
                    <p>💕 I promise to cherish every moment with you</p>
                  </motion.div>

                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-8 font-script text-2xl text-gradient"
                  >
                    You are my forever Ali💖
                  </motion.p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default SurpriseSection;
