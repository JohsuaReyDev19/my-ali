import { motion } from "framer-motion";

const dreams = [
  { icon: "✈️", title: "Travel Together", description: "Explore the world hand in hand" },
  { icon: "🏡", title: "Build a Home", description: "Create our little paradise" },
  { icon: "🌈", title: "Support Each Other", description: "Through every storm and sunshine" },
  { icon: "💑", title: "Grow Old Together", description: "Forever by your side" },
];

const FutureSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-10 right-10 text-5xl opacity-30">🌟</div>
      <div className="absolute bottom-10 left-10 text-5xl opacity-30">💕</div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
            Our Future Together
          </h2>
          <p className="font-serif text-lg text-muted-foreground">
            🌟 Dreams we'll make reality
          </p>
        </motion.div>

        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {dreams.map((dream, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              whileHover={{ scale: 1.02 }}
              className="group"
            >
              <div className="bg-gradient-to-br from-card via-rose-light/30 to-card rounded-3xl p-8 shadow-card border border-rose-light hover:shadow-glow transition-all duration-300 text-center">
                <motion.div
                  className="text-6xl mb-4"
                  whileHover={{ scale: 1.2, rotate: 10 }}
                  transition={{ type: "spring", stiffness: 300 }}
                >
                  {dream.icon}
                </motion.div>
                <h3 className="font-script text-3xl text-rose-dark mb-2">
                  {dream.title}
                </h3>
                <p className="font-serif text-muted-foreground">
                  {dream.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="inline-block bg-card/80 backdrop-blur-sm rounded-3xl px-12 py-8 shadow-glow border border-rose">
            <p className="font-script text-4xl text-gradient">
              "This is only the beginning..."
            </p>
            <p className="font-serif text-muted-foreground mt-4">
              Every day with you is a new adventure 💕
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FutureSection;
