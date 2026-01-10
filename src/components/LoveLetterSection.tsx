import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const LoveLetterSection = () => {
  const [displayText, setDisplayText] = useState("");
  const [isInView, setIsInView] = useState(false);
  
  const fullText = "Hello my Ali I just want to be a good man for you, No matter where life takes us, I choose you every day. You are my today and all of my tomorrows. In your arms, I have found my home, and in your heart, I have found my love. Every love story is beautiful, I'll keep trying to become the best version of my self so you know it's only you I love, my beautiful Ali💖";

  useEffect(() => {
    if (!isInView) return;
    
    let index = 0;
    const timer = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 40);

    return () => clearInterval(timer);
  }, [isInView]);

  return (
    <section className="py-24 gradient-romantic relative overflow-hidden">
      <div className="absolute top-10 left-10 text-5xl opacity-30">💌</div>
      <div className="absolute bottom-10 right-10 text-5xl opacity-30">✨</div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
            A Letter From My Heart
          </h2>
          <p className="font-serif text-lg text-muted-foreground">
            💌 Words I want you to always remember
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          onViewportEnter={() => setIsInView(true)}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 md:p-12 shadow-card border border-rose-light relative">
            {/* Decorative corners */}
            <div className="absolute top-4 left-4 text-2xl opacity-50">💕</div>
            <div className="absolute top-4 right-4 text-2xl opacity-50">💕</div>
            <div className="absolute bottom-4 left-4 text-2xl opacity-50">💕</div>
            <div className="absolute bottom-4 right-4 text-2xl opacity-50">💕</div>

            <p className="font-script text-3xl text-rose-dark mb-6">My Dearest Love,</p>
            
            <p className="font-serif text-xl md:text-2xl text-foreground leading-relaxed min-h-[200px] italic">
              {displayText}
              <motion.span
                className="inline-block w-0.5 h-6 bg-rose ml-1 align-middle"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.5, repeat: Infinity }}
              />
            </p>

            <div className="mt-8 text-right">
              <p className="font-script text-2xl text-rose-dark">
                Forever Yours Ali ko,
              </p>
              <p className="font-script text-3xl text-gradient mt-2">
                With All My Love 💕
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default LoveLetterSection;
