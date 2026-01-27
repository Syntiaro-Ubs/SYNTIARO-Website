import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function CareerHero() {
  const scrollToOpenings = () => {
    const openingsElement = document.getElementById("current-openings");
    openingsElement?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black h-[450px] flex items-center">
      {/* Animated background image overlay */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWFtJTIwd29ya3xlbnwxfHx8fDE3NjY3NDc3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')`,
          }}
          animate={{
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        {/* REDUCED black overlay */}
        <div
          className="absolute inset-0 bg-gradient-to-br 
          from-gray-900/55 
          via-black/45 
          to-slate-950/55 
          dark:from-black/60 
          dark:via-gray-950/50 
          dark:to-black/60"
        />
      </div>

      {/* Animated background orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-20 right-20 w-96 h-96 bg-purple-500/20 dark:bg-purple-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.2, 1.1, 1],
            opacity: [0.3, 0.5, 0.4, 0.3],
            x: [0, -30, 20, 0],
            y: [0, 40, -20, 0],
            rotate: [0, 90, 180, 360],
          }}
          transition={{
            duration: 12,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute bottom-20 left-20 w-96 h-96 bg-teal-500/20 dark:bg-teal-500/10 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.3, 1.15, 1],
            opacity: [0.2, 0.4, 0.35, 0.2],
            x: [0, 40, -30, 0],
            y: [0, -30, 20, 0],
            rotate: [0, -90, -180, -360],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />

        <motion.div
          className="absolute top-1/2 left-1/2 w-72 h-72 bg-cyan-500/15 dark:bg-cyan-500/8 rounded-full blur-3xl"
          animate={{
            scale: [1, 1.4, 1.2, 1],
            opacity: [0.25, 0.45, 0.3, 0.25],
            x: [0, -50, 30, 0],
            y: [0, 30, -40, 0],
            rotate: [0, 180, 270, 360],
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      </div>

      {/* Hero content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1
            className="text-4xl md:text-5xl text-white mb-3 font-['Poppins']"
            style={{ fontWeight: 100, letterSpacing: "0.02em" }}
          >
            Careers at SYNTIARO
          </h1>

          <p
            className="text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-teal-300 via-cyan-300 to-blue-300 mb-6 font-['Poppins']"
            style={{ fontWeight: 100, letterSpacing: "0.02em" }}
          >
            Be a part of innovation and excellence.
          </p>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Button
              onClick={scrollToOpenings}
              className="bg-white text-teal-600 hover:bg-gray-50 border border-teal-200 shadow-lg hover:shadow-xl transition-all duration-300 px-6 py-3 group"
            >
              See Current Openings
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
