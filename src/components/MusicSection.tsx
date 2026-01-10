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
        await audioRef.current.play(); // user-triggered = allowed
      }
      setIsPlaying(!isPlaying);
    } catch (err) {
      console.error("Audio play failed:", err);
    }
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const handleEnded = () => setIsPlaying(false);
    audio.addEventListener("ended", handleEnded);

    return () => audio.removeEventListener("ended", handleEnded);
  }, []);

  return (
    <section className="py-24 gradient-hero relative overflow-hidden">
      <div className="absolute top-10 left-10 text-5xl opacity-30">🎵</div>
      <div className="absolute bottom-10 right-10 text-5xl opacity-30">💕</div>

      {/* ✅ FIXED AUDIO PATH */}
      <audio
        ref={audioRef}
        src="/music/oursong.mp3"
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

          <motion.div className="max-w-md mx-auto">
            <div className="bg-card/80 backdrop-blur-sm rounded-3xl p-8 shadow-card">
              <motion.div
                className="w-48 h-48 mx-auto rounded-2xl flex items-center justify-center mb-6"
                animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                transition={{
                  duration: 10,
                  repeat: isPlaying ? Infinity : 0,
                  ease: "linear",
                }}
              >
                <Music className="w-20 h-20" />
              </motion.div>

              <div className="flex justify-center">
                <Button onClick={togglePlay} size="lg" className="gap-2">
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
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default MusicSection;
