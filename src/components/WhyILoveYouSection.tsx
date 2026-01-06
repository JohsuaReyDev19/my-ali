import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const reasons = [
  { emoji: "😊", reason: "Your beautiful smile that lights up my world" },
  { emoji: "💝", reason: "Your kind and loving heart" },
  { emoji: "🤗", reason: "The way you understand me without words" },
  { emoji: "😂", reason: "Your laugh that makes everything better" },
  { emoji: "💪", reason: "Your strength and determination" },
  { emoji: "🌟", reason: "The way you believe in me" },
  { emoji: "🤝", reason: "Your endless support and encouragement" },
  { emoji: "✨", reason: "Everything about you, just the way you are" },
];

const WhyILoveYouSection = () => {
  return (
    <section className="py-24 gradient-romantic relative overflow-hidden">
      <div className="absolute top-10 left-10 text-5xl opacity-30">💬</div>
      <div className="absolute bottom-10 right-10 text-5xl opacity-30">❤️</div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
            Why I Love You
          </h2>
          <p className="font-serif text-lg text-muted-foreground">
            💬 Let me count the ways...
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          {reasons.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.03, y: -5 }}
              className="group"
            >
              <div className="bg-card/90 backdrop-blur-sm rounded-2xl p-6 shadow-card border border-rose-light hover:shadow-glow transition-all duration-300 flex items-center gap-4">
                <motion.div
                  className="flex-shrink-0 w-14 h-14 rounded-full bg-rose-light flex items-center justify-center group-hover:bg-rose transition-colors duration-300"
                  whileHover={{ rotate: 10 }}
                >
                  <span className="text-2xl">{item.emoji}</span>
                </motion.div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <Heart className="w-4 h-4 text-rose fill-rose" />
                    <span className="font-serif text-sm text-rose-dark">Reason #{index + 1}</span>
                  </div>
                  <p className="font-serif text-foreground">
                    {item.reason}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-12 font-script text-3xl text-gradient"
        >
          And a million more reasons... 💕
        </motion.p>
      </div>
    </section>
  );
};

export default WhyILoveYouSection;
