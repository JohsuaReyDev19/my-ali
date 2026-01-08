import { motion } from "framer-motion";
import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, Music } from "lucide-react";

const MusicSection = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef(null);

  const togglePlay = async () => {
    if (!audioRef.current) return;

    try {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.volume = 1;
        await audioRef.current.play(); // browser-safe
      }
      setIsPlaying(!isPlaying);
    } catch (err) {
      console.error("Audio play failed:", err);
    }
  };

  // Reset state when music ends
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  return (
    <section className="py-24 gradient-hero relative overflow-hidden">
      {/* Floating emojis */}
      <div className="absolute top-10 left-10 text-5xl opacity-30">🎵</div>
      <div className="absolute bottom-10 right-10 text-5xl opacity-30">💕</div>

      {/* AUDIO FIXED: must be inside /public */}
      <audio
        ref={audioRef}
        src="/public/music/oursong.mp3"
        preload="auto"
      />

      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center"
        >
          <h2 className="font-script text-5xl md:text-6xl text-gradient mb-4">
            Our Song
          </h2>
          <p className="font-serif text-lg text-muted-foreground mb-12">
            🎶 The melody that reminds me of us
          </p>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-md mx-auto"
          >
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-card border border-rose-light">
              
              {/* Album Art */}
              <motion.div
                className="w-48 h-48 mx-auto rounded-2xl bg-gradient-to-br from-rose-light to-gold-light flex items-center justify-center mb-6 shadow-soft"
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 10,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
              >
                <Music className="w-20 h-20 text-rose-dark" />
              </motion.div>

              <h3 className="font-script text-3xl text-rose-dark mb-2">
                "Our Special Song"
              </h3>
              <p className="font-serif text-muted-foreground mb-6">
                A song that tells our story
              </p>

              {/* Visual Progress Bar */}
              <div className="w-full h-2 bg-rose-light rounded-full mb-4 overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-rose to-gold rounded-full"
                  initial={{ width: "0%" }}
                  animate={isPlaying ? { width: "100%" } : { width: "0%" }}
                  transition={{ duration: 180, ease: "linear" }}
                />
              </div>

              {/* Controls */}
              <div className="flex justify-center">
                <Button
                  variant="romantic"
                  size="lg"
                  onClick={togglePlay}
                  className="gap-2"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-5 h-5" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-5 h-5" />
                      Play Our Song
                    </>
                  )}
                </Button>
              </div>

              {isPlaying && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-6 font-serif text-sm text-muted-foreground italic"
                >
                  ✨ Playing the melody of our love... ✨
                </motion.p>
              )}
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="mt-8 font-serif text-sm text-muted-foreground italic"
          >
            💕 Our special song to make this moment even more magical my Ali
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default MusicSection;
