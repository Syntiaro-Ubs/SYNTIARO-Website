import { motion } from "motion/react";
import { Target, Eye, Users, Lightbulb, Rocket, Award } from "lucide-react";
import heroImg from "../../assets/imgj.png";
import whoImg from "../../assets/whoimg.jpg";
import SEO from "../components/SEO";

export function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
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

  const values = [
    {
      icon: Lightbulb,
      title: "Innovation",
      description:
        "Pioneering creative solutions that transform challenges into opportunities",
    },
    {
      icon: Users,
      title: "Collaboration",
      description:
        "Building strong partnerships to achieve shared success and growth",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "Delivering superior quality in every project and interaction",
    },
    {
      icon: Rocket,
      title: "Agility",
      description:
        "Adapting quickly to evolving market demands and technologies",
    },
  ];

  return (
    <>
      <SEO
        title="About SYNTIARO - Our Mission and Vision"
        description="Learn about SYNTIARO's mission to empower innovation through technology. Discover our story, values, and commitment to transforming ideas into reality."
      />
      <div className="min-h-screen bg-white dark:bg-gray-950 transition-colors duration-300">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          className="relative pt-32 pb-16 overflow-hidden"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0">
            <img
              src={heroImg}
              alt="Hero Image"
              fill
              className="w-full h-fullobject-cover scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-br from-gray-700/90 via-slate-600/85 to-gray-850/90"></div>
          </div>

          {/* Animated gradient orbs */}
          <div className="absolute inset-0 opacity-20">
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl animate-pulse"></div>
            <div
              className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl animate-pulse"
              style={{ animationDelay: "1s" }}
            ></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center space-y-6"
            >
              <motion.h1
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-6xl md:text-7xl lg:text-8xl tracking-tight"
                style={{ fontWeight: 100, letterSpacing: "0.02em" }}
              ></motion.h1>

              <motion.h2
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                className="text-2xl md:text-3xl lg:text-4xl text-white max-w-4xl mx-auto"
                style={{ fontWeight: 100, letterSpacing: "0.02em" }}
              >
                Empowering Innovation Through Technology
              </motion.h2>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.7 }}
                className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed"
              >
                At SYNTIARO, we transform ideas into digital realities.
              </motion.p>
            </motion.div>
          </div>
        </motion.section>

        {/* Who We Are Section */}
        <motion.section
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="py-16 bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div variants={itemVariants}>
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-teal-500 to-cyan-500 rounded-3xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                    <img
                      src={whoImg}
                      alt="Who We Are"
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/40 via-transparent to-transparent"></div>
                  </div>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="space-y-6 lg:pl-8">
                <h3 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-4 font-['Poppins'] pb-3 border-b border-gray-300 dark:border-gray-700">
                  Who We Are
                </h3>

                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  SYNTIARO is a dynamic IT services company focused on building
                  intelligent, scalable, and future-ready digital solutions. We
                  help businesses innovate, grow, and transform through
                  technology.
                </p>

                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  Founded with a vision to empower enterprises, we deliver IT
                  solutions that drive efficiency, competitiveness, and
                  long-term success in the digital age.
                </p>

                <motion.div
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className="relative bg-white dark:bg-gray-800/50 backdrop-blur-sm p-6 rounded-xl border-l-4 border-teal-500 shadow-lg hover:shadow-xl transition-all duration-300"
                >
                  <div className="absolute top-4 right-4 text-teal-500/20 dark:text-teal-400/20">
                    <svg
                      className="w-12 h-12"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                    </svg>
                  </div>
                  <p className="text-gray-800 dark:text-gray-200 font-medium italic relative z-10">
                    Transforming the technology landscape with innovative IT
                    solutions that empower businesses to thrive in the digital
                    era.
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
          className="py-16 bg-white dark:bg-gray-950"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h3 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-4 font-['Poppins'] pb-3 border-b border-gray-300 dark:border-gray-700 inline-block">
                Our Mission & Vision
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
                Guided by purpose, driven by innovation
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-full bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-teal-900/20 dark:to-cyan-900/20 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-teal-400/20 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-cyan-400/20 to-transparent rounded-tr-full"></div>

                  <div className="relative z-10 p-8 md:p-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Target className="w-8 h-8 text-white" />
                    </div>

                    <h4 className="text-3xl font-bold text-teal-700 dark:text-teal-400 mb-5">
                      Mission
                    </h4>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                      To empower businesses and innovators by delivering
                      scalable, transformative, and future-ready technology
                      solutions that drive measurable impact.
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-teal-500 to-cyan-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
              >
                <div className="relative h-full bg-gradient-to-br from-slate-50 to-gray-100 dark:from-slate-900/30 dark:to-gray-900/30 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group">
                  {/* Decorative elements */}
                  <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-slate-400/20 to-transparent rounded-bl-full"></div>
                  <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-gray-400/20 to-transparent rounded-tr-full"></div>

                  <div className="relative z-10 p-8 md:p-10">
                    <div className="w-16 h-16 bg-gradient-to-br from-slate-800 to-gray-900 rounded-2xl flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300">
                      <Eye className="w-8 h-8 text-white" />
                    </div>

                    <h4 className="text-3xl font-bold text-slate-800 dark:text-slate-300 mb-5">
                      Vision
                    </h4>

                    <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-lg">
                      To become a global leader in digital innovation, fostering
                      a world where ideas evolve into breakthrough solutions
                      that shape industries and uplift communities.
                    </p>
                  </div>

                  <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-slate-800 to-gray-700 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left"></div>
                </div>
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
          className="py-16 relative overflow-hidden bg-gradient-to-b from-gray-50 to-white dark:from-gray-900 dark:to-gray-950"
        >
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 opacity-5 dark:opacity-10">
            <img
              src="https://images.unsplash.com/photo-1573757056004-065ad36e2cf4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0ZWNobm9sb2d5JTIwaW5ub3ZhdGlvbiUyMGRpZ2l0YWx8ZW58MXx8fHwxNzY2NzUwNjgyfDA&ixlib=rb-4.1.0&q=80&w=1080"
              alt="Technology background"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="w-full px-8 sm:px-12 lg:px-16">
            <motion.div variants={itemVariants} className="text-center mb-16">
              <h3 className="text-4xl md:text-5xl font-light text-gray-900 dark:text-white mb-4 font-['Poppins'] pb-3 border-b border-gray-300 dark:border-gray-700 inline-block">
                Our Core Values
              </h3>
              <p className="text-lg text-gray-600 dark:text-gray-400 mt-6 max-w-2xl mx-auto">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {values.map((value, index) => (
                <motion.div
                  key={value.title}
                  variants={itemVariants}
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="h-full bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group relative overflow-hidden">
                    <motion.div
                      className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                      initial={{ x: "-100%" }}
                      whileHover={{ x: "100%" }}
                      transition={{ duration: 0.6 }}
                    ></motion.div>

                    <div className="relative z-10 flex items-center gap-3 mb-4">
                      <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 flex-shrink-0">
                        <value.icon className="w-5 h-5 text-white" />
                      </div>
                      <h4 className="text-lg font-normal text-gray-900 dark:text-white">
                        {value.title}
                      </h4>
                    </div>

                    <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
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
          className="py-16 bg-gradient-to-br from-slate-900 via-teal-900 to-cyan-900 dark:from-slate-950 dark:via-teal-950 dark:to-cyan-950 text-white relative overflow-hidden"
        >
          {/* Decorative elements */}
          <div className="absolute inset-0 opacity-10">
            {/* Grid Pattern */}
            <div
              className="absolute inset-0"
              style={{
                backgroundImage:
                  "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
                backgroundSize: "50px 50px",
              }}
            ></div>

            {/* Gradient Orbs */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-teal-500 rounded-full filter blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-cyan-500 rounded-full filter blur-3xl"></div>

            {/* Additional decorative circles */}
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 border-2 border-white/20 rounded-full"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 border border-white/10 rounded-full"></div>
          </div>

          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
              <motion.div
                variants={itemVariants}
                className="order-2 lg:order-1"
              >
                <div className="space-y-8">
                  <div>
                    <h3 className="text-4xl md:text-5xl font-light mb-6 font-['Poppins'] pb-3 border-b border-white/30">
                      Building the Future of Technology
                    </h3>
                    <p className="text-xl text-gray-200 leading-relaxed">
                      We are a dynamic and innovative IT services company ready
                      to transform the technology landscape. Founded with
                      passion and purpose, we provide businesses with
                      cutting-edge IT solutions.
                    </p>
                  </div>

                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 border border-white/20 hover:bg-white/15 transition-colors duration-300">
                    <p className="text-sm text-gray-300 mb-3 uppercase tracking-wider">
                      Company Identification Number
                    </p>
                    <p className="font-mono text-2xl text-teal-300 font-semibold">
                      U72900PN2022PTC207371
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-6">
                    <div className="text-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-300 group">
                      <p className="text-5xl font-normal text-teal-300 mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">
                        2022
                      </p>
                      <p className="text-sm text-gray-300 uppercase tracking-wide">
                        Founded
                      </p>
                    </div>
                    <div className="text-center p-6 bg-white/10 backdrop-blur-md rounded-xl border border-white/20 hover:bg-white/15 transition-all duration-300 group">
                      <p className="text-5xl font-normal text-cyan-300 mb-2 group-hover:scale-110 transition-transform duration-300 inline-block">
                        100+
                      </p>
                      <p className="text-sm text-gray-300 uppercase tracking-wide">
                        Projects
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                variants={itemVariants}
                className="order-1 lg:order-2"
              >
                <div className="relative group">
                  <div className="absolute -inset-1 bg-gradient-to-r from-teal-400 to-cyan-400 rounded-3xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                    <img
                      src="https://images.unsplash.com/photo-1760629863094-5b1e8d1aae74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmdXR1cmlzdGljJTIwdGVjaG5vbG9neSUyMGlubm92YXRpb258ZW58MXx8fHwxNzY2ODE4Njc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Futuristic technology"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-teal-900/60 via-transparent to-transparent"></div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.section>

        {/* Call to Action */}
        <motion.section
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="py-12 bg-white dark:bg-gray-950"
        >
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h3 className="text-3xl md:text-4xl font-light text-gray-900 dark:text-white mb-4 font-['Poppins'] pb-3 border-b border-gray-300 dark:border-gray-700 inline-block">
              Ready to Transform Your Business?
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed">
              Let's collaborate to build innovative solutions that drive your
              success
            </p>
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow: "0 20px 40px rgba(0,0,0,0.1)",
              }}
              whileTap={{ scale: 0.98 }}
              className="px-8 py-3 bg-white dark:bg-gray-800 text-teal-600 dark:text-teal-400 font-semibold rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 border-2 border-teal-500 hover:bg-teal-50 dark:hover:bg-gray-700"
            >
              Get Started Today
            </motion.button>
          </div>
        </motion.section>
      </div>
    </>
  );
}
