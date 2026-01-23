import { motion } from "motion/react";
import { CircleCheck, Video, Smartphone, Users } from "lucide-react";

export function LMSFeatures() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const whyChooseFeatures = [
    {
      icon: CircleCheck,
      title: "Integrated attendance, exams & analytics",
    },
    {
      icon: Video,
      title: "Live classes, recordings & virtual classrooms",
    },
    {
      icon: Smartphone,
      title: "Mobile learning with automated certification",
    },
    {
      icon: Users,
      title: "Trusted by 1000+ institutions",
    },
  ];

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="py-12 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
            Why Choose Our Smart LMS?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-4xl mx-auto">
            Designed for scale, security, and simplicity — our LMS enables institutions to manage learning effortlessly and grow confidently.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {whyChooseFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-full bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="flex flex-col items-center text-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 flex-shrink-0">
                    <feature.icon className="w-7 h-7 text-white" />
                  </div>
                  <div>
                    <h3 className="text-base text-gray-900 dark:text-white font-medium">
                      {feature.title}
                    </h3>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={itemVariants}
          className="relative overflow-hidden rounded-2xl shadow-lg group"
        >
          {/* Subtle gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-teal-50 via-cyan-50 to-blue-50 dark:from-teal-950/20 dark:via-cyan-950/20 dark:to-blue-950/20"></div>
          
          {/* Animated overlay patterns */}
          <div className="absolute inset-0 opacity-10 dark:opacity-5">
            <motion.div
              className="absolute top-0 right-0 w-64 h-64 bg-teal-200 dark:bg-teal-400 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.2, 1],
                x: [0, -20, 0],
                y: [0, 20, 0],
              }}
              transition={{
                duration: 8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            <motion.div
              className="absolute bottom-0 left-0 w-64 h-64 bg-cyan-200 dark:bg-cyan-400 rounded-full blur-3xl"
              animate={{
                scale: [1, 1.3, 1],
                x: [0, 20, 0],
                y: [0, -20, 0],
              }}
              transition={{
                duration: 10,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center py-10 px-6 border border-gray-200 dark:border-gray-700 rounded-2xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h3 className="text-xl md:text-2xl text-gray-800 dark:text-gray-100 mb-3 font-['Poppins'] font-light">
                Elevate Academic & Corporate Training
              </h3>
              <p className="text-gray-600 dark:text-gray-400 text-base max-w-3xl mx-auto mb-5 font-light">
                Transform your educational ecosystem with our next-gen LMS platform designed for modern learning experiences
              </p>
              <div className="flex flex-wrap justify-center gap-6 text-gray-500 dark:text-gray-400 text-sm font-light">
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500"></div>
                  <span>Cloud-Based</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-cyan-500"></div>
                  <span>AI-Powered</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-500"></div>
                  <span>Scalable</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-purple-500"></div>
                  <span>Secure</span>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
