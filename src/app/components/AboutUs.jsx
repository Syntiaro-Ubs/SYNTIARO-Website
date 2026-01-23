import { motion } from "motion/react";
import { Target, Eye, Users, Lightbulb, Rocket, Award } from "lucide-react";

export function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: "easeOut",
      },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1 },
    hover: {
      scale: 1.05,
      transition: {
        duration: 0.3,
        ease: "easeInOut",
      },
    },
  };

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description: "Pioneering creative solutions that transform challenges into opportunities",
    },
    {
      icon: Users,
      title: "Collaboration",
      description: "Building strong partnerships to achieve shared success and growth",
    },
    {
      icon: Award,
      title: "Excellence",
      description: "Delivering superior quality in every project and interaction",
    },
    {
      icon: Rocket,
      title: "Agility",
      description: "Adapting quickly to evolving market demands and technologies",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-black transition-colors duration-300">
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative pt-32 pb-20 overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/10 via-teal-900/10 to-cyan-900/10 dark:from-blue-950/30 dark:via-teal-950/30 dark:to-cyan-950/30"></div>
        
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-teal-500 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500 rounded-full filter blur-3xl"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl mb-6 font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-900 via-teal-700 to-cyan-600 dark:from-teal-400 dark:via-cyan-400 dark:to-blue-400">
              SYNTIARO
            </h1>
            <h2 className="text-2xl md:text-4xl mb-6 font-semibold text-gray-800 dark:text-gray-100">
              Empowering Innovation Through Technology
            </h2>
            <p className="text-lg md:text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
              At SYNTIARO, we transform ideas into digital realities.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* Who We Are Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px] group">
                <img
                  src="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBvZmZpY2UlMjB0ZWFtd29ya3xlbnwxfHx8fDE3NjY3MTA3MzZ8MA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Team collaboration"
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <div className="inline-block">
                <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-2">
                  Who We Are
                </h3>
                <div className="h-1 w-24 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full"></div>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                SYNTIARO is a dynamic IT services company focused on building intelligent, scalable, and future-ready digital solutions. We help businesses innovate, grow, and transform through technology.
              </p>
              
              <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                Founded with a vision to empower enterprises, we deliver IT solutions that drive efficiency, competitiveness, and long-term success in the digital age.
              </p>

              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-gradient-to-r from-teal-500/10 to-cyan-500/10 dark:from-teal-500/20 dark:to-cyan-500/20 p-6 rounded-xl border-l-4 border-teal-500"
              >
                <p className="text-gray-800 dark:text-gray-200 font-medium italic">
                  "Transforming the technology landscape with innovative IT solutions that empower businesses to thrive in the digital era."
                </p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Mission & Vision Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-gray-100 via-white to-gray-50 dark:from-gray-900 dark:via-black dark:to-gray-950"
      >
        <div className="max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Mission & Vision
            </h3>
            <div className="h-1 w-32 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mx-auto"></div>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div
              variants={cardHoverVariants}
              initial="rest"
              whileHover="hover"
              className="relative"
            >
              <motion.div
                variants={itemVariants}
                className="h-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700 overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-teal-500/20 to-transparent rounded-bl-full"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition-transform duration-300">
                    <Target className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-teal-600 dark:text-teal-400 mb-4">
                    Mission
                  </h4>
                  
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    To empower businesses and innovators by delivering scalable, transformative, and future-ready technology solutions that drive measurable impact.
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </motion.div>
            </motion.div>

            <motion.div
              variants={cardHoverVariants}
              initial="rest"
              whileHover="hover"
              className="relative"
            >
              <motion.div
                variants={itemVariants}
                className="h-full bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border border-gray-200 dark:border-gray-700 overflow-hidden group"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500/20 to-transparent rounded-bl-full"></div>
                
                <div className="relative z-10">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-500 rounded-xl flex items-center justify-center mb-6 transform group-hover:rotate-6 transition-transform duration-300">
                    <Eye className="w-8 h-8 text-white" />
                  </div>
                  
                  <h4 className="text-2xl font-bold text-blue-600 dark:text-blue-400 mb-4">
                    Vision
                  </h4>
                  
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    To become a global leader in digital innovation, fostering a world where ideas evolve into breakthrough solutions that shape industries and uplift communities.
                  </p>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-blue-600 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Core Values Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden"
      >
        <div className="absolute inset-0 opacity-30 dark:opacity-20">
          <img
            src="https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWx8ZW58MXx8fHwxNzY2NzUwNjgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Technology background"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-white/95 to-white dark:from-gray-900 dark:via-gray-900/95 dark:to-gray-900"></div>
        </div>

        <div className="relative max-w-7xl mx-auto">
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Our Core Values
            </h3>
            <div className="h-1 w-32 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-full mx-auto"></div>
            <p className="text-gray-600 dark:text-gray-400 mt-4 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                variants={itemVariants}
                custom={index}
                whileHover={{ y: -10 }}
                className="group"
              >
                <div className="h-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm rounded-xl p-6 shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-2xl transition-all duration-300">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                    <value.icon className="w-7 h-7 text-white" />
                  </div>
                  
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                    {value.title}
                  </h4>
                  
                  <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* Company Background Section */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-teal-900 via-blue-900 to-cyan-900 dark:from-teal-950 dark:via-blue-950 dark:to-cyan-950 text-white"
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div variants={itemVariants}>
              <div className="relative rounded-2xl overflow-hidden shadow-2xl h-[400px]">
                <img
                  src="https://images.unsplash.com/photo-1517982904537-aa60aa9789b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1pc3Npb24lMjB2aXNpb258ZW58MXx8fHwxNzY2ODEwNDU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Business vision"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-teal-900/80 via-transparent to-transparent"></div>
              </div>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-6">
              <h3 className="text-3xl md:text-4xl font-bold mb-4">
                Building the Future of Technology
              </h3>
              
              <div className="space-y-4 text-gray-200">
                <p className="leading-relaxed text-lg">
                  We are a dynamic and innovative IT services company ready to transform the technology landscape. Founded with passion and purpose, we provide businesses with cutting-edge IT solutions.
                </p>
                
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 border border-white/20">
                  <p className="text-sm text-gray-300 mb-2">Company Identification Number</p>
                  <p className="font-mono text-xl text-teal-300">U72900PN2022PTC207371</p>
                </div>

                <div className="grid grid-cols-2 gap-4 pt-4">
                  <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                    <p className="text-3xl font-bold text-teal-300">2022</p>
                    <p className="text-sm text-gray-300">Founded</p>
                  </div>
                  <div className="text-center p-4 bg-white/10 backdrop-blur-sm rounded-lg">
                    <p className="text-3xl font-bold text-cyan-300">100+</p>
                    <p className="text-sm text-gray-300">Projects Delivered</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Call to Action */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
            Ready to Transform Your Business?
          </h3>
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
            Let's collaborate to build innovative solutions that drive your success
          </p>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-8 py-4 bg-gradient-to-r from-teal-500 to-cyan-500 text-white font-semibold rounded-lg shadow-lg hover:shadow-xl transition-all duration-300"
          >
            Get Started Today
          </motion.button>
        </div>
      </motion.section>
    </div>
  );
}

