import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-16 gradient-romantic relative overflow-hidden">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 mb-6"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <Heart className="w-6 h-6 text-rose fill-rose" />
            <Heart className="w-8 h-8 text-rose fill-rose" />
            <Heart className="w-6 h-6 text-rose fill-rose" />
          </motion.div>

          <p className="font-serif text-lg text-foreground mb-2">
            Made with <span className="text-rose">❤️</span> for the one I love
          </p>

          <p className="font-script text-3xl text-gradient mb-8">
            I love you Ali ko, always and forever.
          </p>

          <div className="flex justify-center gap-4 text-3xl">
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0 }}
            >
              💕
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.2 }}
            >
              💖
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.4 }}
            >
              💝
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.6 }}
            >
              🌹
            </motion.span>
            <motion.span
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
            >
              ✨
            </motion.span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
