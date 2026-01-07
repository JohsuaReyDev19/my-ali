import { motion } from "framer-motion";

const timelineEvents = [
  {
    icon: "💕",
    title: "First Chat",
    date: "The Beginning",
    description: "The moment our worlds collided and everything changed.",
  },
  {
    icon: "🌹",
    title: "First Date",
    date: "A Special Day",
    description: "Nervous hearts, butterfly feelings, and the start of something magical.",
  },
  {
    icon: "💖",
    title: "First 'I Love You'",
    date: "Unforgettable Moment",
    description: "Three words that meant everything, and still do.",
  },
  {
    icon: "🎉",
    title: "Special Monthsary",
    date: "Celebrations",
    description: "Our first monthsary we've celebrated together on samgy makes our bond stronger.",
  },
  {
    icon: "💍",
    title: "Our Future",
    date: "Dreams Together",
    description: "The beautiful journey ahead, hand in hand, heart to heart. soon",
  },
];

const TimelineSection = () => {
  return (
    <section className="py-24 bg-background relative overflow-hidden">
      <div className="absolute top-20 right-10 text-4xl opacity-20">⏳</div>
      <div className="absolute bottom-20 left-10 text-4xl opacity-20">💕</div>

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
            Our Love Story
          </h2>
          <p className="font-serif text-lg text-muted-foreground">
            ⏳ A timeline of our beautiful journey
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-rose-light via-rose to-gold rounded-full" />

          {timelineEvents.map((event, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: index % 2 === 0 ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className={`relative flex items-center mb-12 ${
                index % 2 === 0 ? "flex-row" : "flex-row-reverse"
              }`}
            >
              {/* Content */}
              <div className={`w-5/12 ${index % 2 === 0 ? "text-right pr-8" : "text-left pl-8"}`}>
                <div className="bg-card rounded-2xl p-6 shadow-card border border-rose-light hover:shadow-glow transition-shadow duration-300">
                  <p className="text-sm text-muted-foreground font-serif mb-1">
                    {event.date}
                  </p>
                  <h3 className="font-script text-2xl text-rose-dark mb-2">
                    {event.title}
                  </h3>
                  <p className="font-serif text-foreground">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Center icon */}
              <div className="absolute left-1/2 transform -translate-x-1/2 z-10">
                <motion.div
                  whileHover={{ scale: 1.2 }}
                  className="w-14 h-14 rounded-full bg-card border-4 border-rose flex items-center justify-center shadow-glow"
                >
                  <span className="text-2xl">{event.icon}</span>
                </motion.div>
              </div>

              {/* Empty space for the other side */}
              <div className="w-5/12" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
