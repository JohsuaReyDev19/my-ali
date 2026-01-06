import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

// Import images
import img1 from "@/assets/memories/papu.jpg";
import img2 from "@/assets/memories/firstdate.jpg";
import img3 from "@/assets/memories/607689343_856747590472203_881668475121969454_n.jpg";
import img4 from "@/assets/memories/memory3.jpg";
import img5 from "@/assets/memories/OXHP6708.jpg";
import img6 from "@/assets/memories/memory5.jpg";

const memories = [
  {
    id: 1,
    image: img1,
    caption: "The day you stole my heart 💕",
    date: "Our First Meeting",
  },
  {
    id: 2,
    image: img2,
    caption: "I was happiest here with you 🌅",
    date: "Our First Monthsary",
  },
  {
    id: 3,
    image: img3,
    caption: "Sunset together 🌅",
    date: "Our First Trip",
  },
  {
    id: 4,
    image: img4,
    caption: "Your smile lights up my world ✨",
    date: "Random Cute Moment",
  },
  {
    id: 5,
    image: img5,
    caption: "Every moment is precious 💖",
    date: "Favorite Memory",
  },
  {
    id: 6,
    image: img6,
    caption: "Forever grateful for you 🌹",
    date: "Special Day",
  },
];

const MemoriesSection = () => {
  const [hoveredId, setHoveredId] = useState(null);
  const [selectedMemory, setSelectedMemory] = useState(null);

  return (
    <>
      {/* MAIN SECTION */}
      <section className="py-24 bg-cream relative overflow-hidden">
        <div className="absolute top-10 right-10 text-4xl opacity-20">📸</div>
        <div className="absolute bottom-10 left-10 text-4xl opacity-20">💕</div>

        <div className="container mx-auto px-6">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
              Our Memories
            </h2>
            <p className="font-serif text-lg text-muted-foreground">
              📸 Moments that made my heart skip a beat
            </p>
          </motion.div>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {memories.map((memory, index) => (
              <motion.div
                key={memory.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative group cursor-pointer"
                onMouseEnter={() => setHoveredId(memory.id)}
                onMouseLeave={() => setHoveredId(null)}
                onClick={() => setSelectedMemory(memory)}
              >
                <div className="aspect-square rounded-2xl overflow-hidden shadow-card relative">
                  <img
                    src={memory.image}
                    alt={memory.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />

                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-300" />

                  <motion.div
                    className="absolute inset-0 flex items-center justify-center p-6 text-center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: hoveredId === memory.id ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div>
                      <p className="font-script text-3xl text-white mb-2">
                        {memory.caption}
                      </p>
                      <p className="font-serif text-sm text-white/80">
                        {memory.date}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
            className="text-center mt-12 font-serif text-muted-foreground italic"
          >
            ✨ Click a memory to relive it ✨
          </motion.p>
        </div>
      </section>

      {/* MODAL */}
      <AnimatePresence>
        {selectedMemory && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedMemory(null)}
          >
            <motion.div
              className="bg-white rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 200 }}
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedMemory.image}
                alt={selectedMemory.caption}
                className="w-full h-80 object-cover"
              />

              <div className="p-6 text-center">
                <p className="font-script text-4xl text-rose-dark mb-2">
                  {selectedMemory.caption}
                </p>
                <p className="font-serif text-muted-foreground">
                  {selectedMemory.date}
                </p>
              </div>

              <button
                onClick={() => setSelectedMemory(null)}
                className="absolute top-4 right-4 text-white bg-black/40 hover:bg-black/60 rounded-full w-8 h-8 flex items-center justify-center"
              >
                ✕
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default MemoriesSection;
