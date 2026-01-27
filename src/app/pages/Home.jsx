import { motion, useScroll, useTransform } from "motion/react";
import {
  Sparkles,
  Rocket,
  Users,
  Award,
  TrendingUp,
  Target,
  Zap,
  Globe,
  Shield,
  Code,
  Server,
  Database,
  Cloud,
  Cpu,
  Lock,
  ArrowRight,
  GraduationCap,
  ShoppingCart,
  CheckCircle,
  Sprout,
  Heart,
  Building2,
  Briefcase,
  Lightbulb,
  BookOpen,
  Eye,
  Truck,
  Package,
} from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import SEO from "../components/SEO";

export function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <>
      <SEO />
      <div className="pt-16">
        {/* Hero Section - Banner Size */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black h-[500px] md:h-[600px] flex items-center">
          <div className="absolute inset-0 opacity-30">
            <div className="absolute inset-0 bg-[url('/src/assets/imgh.png')] bg-cover bg-center bg-no-repeat"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/20 to-black/40"></div>
          </div>

          {/* Animated Particles */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(15)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-teal-400/30 rounded-full"
                initial={{
                  x:
                    typeof window !== "undefined"
                      ? Math.random() * window.innerWidth
                      : 0,
                  y: typeof window !== "undefined" ? Math.random() * 600 : 0,
                  scale: Math.random() * 0.5 + 0.5,
                }}
                animate={{
                  y:
                    typeof window !== "undefined"
                      ? [null, Math.random() * 600]
                      : [0, 500],
                  x:
                    typeof window !== "undefined"
                      ? [null, Math.random() * window.innerWidth]
                      : [0, 500],
                  opacity: [0, 1, 0],
                }}
                transition={{
                  duration: Math.random() * 10 + 10,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            ))}
          </div>

          {/* Floating Gradient Orbs */}
          <motion.div
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360],
            }}
            transition={{
              duration: 20,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute top-10 left-5 w-80 h-80 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"
          />
          <motion.div
            animate={{
              scale: [1, 1.3, 1],
              rotate: [360, 180, 0],
            }}
            transition={{
              duration: 25,
              repeat: Infinity,
              ease: "linear",
            }}
            className="absolute bottom-10 right-5 w-80 h-80 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
          />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
            <div className="flex items-center justify-center min-h-full">
              {/* Text Content */}
              <motion.div
                style={{ opacity, scale }}
                className="text-center max-w-4xl"
              >
                {/* Main Heading */}
                <motion.h1
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.2 }}
                  className="text-4xl md:text-6xl lg:text-7xl text-white mb-8"
                  style={{
                    fontWeight: 100,
                    letterSpacing: "0.02em",
                    lineHeight: "1.2",
                  }}
                >
                  Transforming Ideas Into{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 via-cyan-400 to-blue-400">
                    Digital Reality
                  </span>
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                  className="text-lg md:text-xl text-gray-300/90 max-w-2xl mx-auto"
                  style={{ fontWeight: 300, lineHeight: "1.6" }}
                >
                  Empowering businesses with scalable, future-ready technology
                  solutions
                </motion.p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Our Innovation Services */}
        <section
          id="services"
          className="py-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden"
        >
          <div className="absolute inset-0 opacity-5 dark:opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(20, 184, 166) 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            ></div>
          </div>

          <div className="w-full px-8 sm:px-12 lg:px-16 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-6"
            >
              <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
                Our Innovation Services
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Comprehensive solutions to drive your digital transformation
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
              {[
                {
                  icon: Code,
                  title: "Innovation Consulting",
                  description: "Transform ideas into actionable strategies.",
                  color: "from-amber-500 to-orange-500",
                },
                {
                  icon: Server,
                  title: "Digital Transformation",
                  description: "Modernize workflows and accelerate growth.",
                  color: "from-blue-500 to-indigo-500",
                },
                {
                  icon: Database,
                  title: "AI & Data Solutions",
                  description: "Data-driven systems with automation.",
                  color: "from-purple-500 to-pink-500",
                },
                {
                  icon: Cloud,
                  title: "Cloud & DevOps",
                  description: "Scale securely with cloud infrastructure.",
                  color: "from-teal-500 to-cyan-500",
                },
              ].map((service, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group relative bg-white dark:bg-gray-800 p-6 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  ></div>

                  <div className="relative z-10 flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-lg relative flex-shrink-0`}
                    >
                      <service.icon className="w-5 h-5 text-white" />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-xl blur-lg opacity-50`}
                      ></div>
                    </div>
                    <h3 className="text-lg font-normal text-blue-900 dark:text-white">
                      {service.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
                    {service.description}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              whileHover={{
                boxShadow: "0 25px 50px -12px rgba(0, 0, 0, 0.5)",
                y: -5,
              }}
              className="relative bg-white dark:bg-black rounded-2xl p-8 text-center shadow-[0_20px_40px_-12px_rgba(0,0,0,0.3)] hover:shadow-[0_25px_50px_-12px_rgba(0,0,0,0.5)] transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 opacity-10">
                <motion.div
                  animate={{
                    backgroundPosition: ["0% 0%", "100% 100%"],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    repeatType: "reverse",
                  }}
                  className="w-full h-full"
                  style={{
                    backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                    backgroundSize: "50px 50px",
                  }}
                ></motion.div>
              </div>

              <h2 className="text-3xl text-blue-900 dark:text-white mb-2 relative z-10 font-['Poppins'] font-medium">
                Build With Confidence
              </h2>
              <p className="text-lg text-gray-700 dark:text-gray-100 max-w-2xl mx-auto leading-relaxed relative z-10">
                Leverage robust software solutions and future-ready architecture
                to scale faster and smarter.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Unlock Growth */}
        <section className="py-8 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
                Unlock Growth & Operational Excellence
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Empower your teams with easy-to-use tools and scalable solutions
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {[
                "User-Friendly Interface",
                "Seamless Integration",
                "Scalable Architecture",
                "Real-Time Analytics",
                "24/7 Support",
                "Enterprise Security",
              ].map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  whileHover={{ scale: 1.05, x: 5 }}
                  className="flex items-center gap-3 bg-gradient-to-r from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-4 rounded-xl transition-all duration-300 shadow-md hover:shadow-xl cursor-pointer"
                >
                  <CheckCircle className="w-6 h-6 text-teal-500 dark:text-teal-400 flex-shrink-0" />
                  <span className="text-sm text-gray-800 dark:text-gray-200">
                    {feature}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Our Products - POS & LMS */}
        <section className="py-8 bg-gray-50 dark:bg-gray-800 transition-colors duration-300 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `radial-gradient(circle at 1px 1px, rgb(20, 184, 166) 1px, transparent 0)`,
                backgroundSize: "40px 40px",
              }}
            ></div>
          </div>

          <div className="px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl font-light text-blue-900 dark:text-white mb-2">
                Our{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">
                  Products
                </span>
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                Powerful solutions designed to transform your business
                operations
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* POS Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-teal-500/10 via-cyan-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating Orb */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 180, 360],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-20 -right-20 w-40 h-40 bg-gradient-to-r from-teal-500/20 to-cyan-500/20 rounded-full blur-3xl"
                />

                <div className="relative z-10 flex flex-col flex-grow">
                  {/* Image Section - Upper Part */}
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1742238896849-303d74d8a8de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjByZXRhaWwlMjBwb3MlMjBzeXN0ZW18ZW58MXx8fHwxNzY3MDAyMDk5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Modern POS System"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-teal-500/20 to-cyan-500/20" />
                  </div>

                  {/* Content Section - Lower Part */}
                  <div className="p-5 flex flex-col flex-grow">
                    {/* Icon */}
                    <div className="mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <ShoppingCart className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-2">
                      Point of Sale (POS)
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                      Modern retail management system with inventory tracking,
                      sales analytics, and seamless payment processing.
                      Streamline your retail operations with our intuitive POS
                      solution.
                    </p>

                    {/* CTA Button */}
                    <div className="flex justify-center mt-auto">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-4 py-2 bg-white dark:bg-gray-800 text-teal-600 dark:text-teal-400 rounded-lg border-2 border-teal-500 hover:bg-teal-50 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 text-sm"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* LMS Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500 flex flex-col"
              >
                {/* Background Gradient */}
                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-indigo-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

                {/* Floating Orb */}
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [360, 180, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-20 -left-20 w-40 h-40 bg-gradient-to-r from-blue-500/20 to-indigo-500/20 rounded-full blur-3xl"
                />

                <div className="relative z-10 flex flex-col flex-grow">
                  {/* Image Section - Upper Part */}
                  <div className="relative h-48 overflow-hidden">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1568585219057-9206080e6c74?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjY5MTY5OTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                      alt="Online Learning Platform"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-blue-500/20 to-indigo-500/20" />
                  </div>

                  {/* Content Section - Lower Part */}
                  <div className="p-5 flex flex-col flex-grow">
                    {/* Icon */}
                    <div className="mb-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center shadow-lg">
                        <GraduationCap className="w-6 h-6 text-white" />
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-2">
                      Learning Management System
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed text-sm">
                      Comprehensive e-learning platform with course management,
                      student tracking, and interactive assessments. Transform
                      education with our advanced LMS solution.
                    </p>

                    {/* CTA Button */}
                    <div className="flex justify-center mt-auto">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        className="px-4 py-2 bg-white dark:bg-gray-800 text-teal-600 dark:text-teal-400 rounded-lg border-2 border-teal-500 hover:bg-teal-50 dark:hover:bg-gray-700 transition-all duration-300 flex items-center gap-2 text-sm"
                      >
                        Learn More
                        <ArrowRight className="w-4 h-4" />
                      </motion.button>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="py-8 bg-gray-50 dark:bg-gray-800 transition-colors duration-300 relative overflow-hidden">
          <div className="absolute inset-0 opacity-5 dark:opacity-10">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: `linear-gradient(to right, rgb(20, 184, 166) 1px, transparent 1px), linear-gradient(to bottom, rgb(20, 184, 166) 1px, transparent 1px)`,
                backgroundSize: "60px 60px",
              }}
            ></div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-6"
            >
              <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
                Industries We Serve
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-300">
                Delivering customized IT solutions across diverse sectors
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Sprout,
                  title: "Agriculture",
                  description:
                    "Digital solutions for farming and supply chain.",
                  color: "from-green-500 to-emerald-500",
                },
                {
                  icon: GraduationCap,
                  title: "Education",
                  description: "Modern learning platforms and automation.",
                  color: "from-blue-500 to-indigo-500",
                },
                {
                  icon: Heart,
                  title: "Healthcare",
                  description: "Smart patient systems and telemedicine.",
                  color: "from-red-500 to-pink-500",
                },
                {
                  icon: Building2,
                  title: "Banking & Finance",
                  description: "Secure financial automation platforms.",
                  color: "from-amber-500 to-orange-500",
                },
                {
                  icon: Users,
                  title: "HRM & CRM",
                  description: "Optimized workforce management solutions.",
                  color: "from-purple-500 to-violet-500",
                },
                {
                  icon: TrendingUp,
                  title: "E-Commerce",
                  description: "Retail automation and business intelligence.",
                  color: "from-teal-500 to-cyan-500",
                },
                {
                  icon: Cloud,
                  title: "Cloud Services",
                  description: "Scalable cloud infrastructure and migration.",
                  color: "from-sky-500 to-blue-500",
                },
                {
                  icon: Truck,
                  title: "Drop Shipping",
                  description: "Automated order fulfillment and logistics.",
                  color: "from-orange-500 to-red-500",
                },
              ].map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-900 p-6 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-2xl relative overflow-hidden h-full"
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}
                  ></div>

                  <div className="relative z-10 flex items-center gap-3 mb-4">
                    <div
                      className={`w-10 h-10 bg-gradient-to-br ${industry.color} rounded-xl flex items-center justify-center shadow-lg relative flex-shrink-0`}
                    >
                      <industry.icon className="w-5 h-5 text-white" />
                      <div
                        className={`absolute inset-0 bg-gradient-to-br ${industry.color} rounded-xl blur-lg opacity-50`}
                      ></div>
                    </div>
                    <h3 className="text-lg font-normal text-blue-900 dark:text-white">
                      {industry.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
                    {industry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-10"
            >
              <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
                Our Mission & Vision
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative bg-gradient-to-br from-blue-50 to-teal-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden group"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-20 -right-20 w-48 h-48 bg-teal-300/20 dark:bg-teal-500/20 rounded-full blur-3xl"
                ></motion.div>

                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-2xl flex items-center justify-center shadow-2xl flex-shrink-0">
                    <Target className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-normal text-blue-900 dark:text-white">
                    Mission
                  </h3>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed relative z-10">
                  To empower businesses and innovators by delivering scalable,
                  transformative, and future-ready technology solutions that
                  drive measurable impact.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="relative bg-gradient-to-br from-teal-50 to-cyan-50 dark:from-gray-800 dark:to-gray-900 p-8 rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-500 overflow-hidden group"
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, -90, 0],
                  }}
                  transition={{
                    duration: 20,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className="absolute -top-20 -left-20 w-48 h-48 bg-cyan-300/20 dark:bg-cyan-500/20 rounded-full blur-3xl"
                ></motion.div>

                <div className="relative z-10 flex items-center gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-cyan-500 to-blue-500 rounded-2xl flex items-center justify-center shadow-2xl flex-shrink-0">
                    <Eye className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-2xl font-normal text-blue-900 dark:text-white">
                    Vision
                  </h3>
                </div>
                <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed relative z-10">
                  To become a global leader in digital innovation, fostering a
                  world where ideas evolve into breakthrough solutions that
                  shape industries and uplift communities.
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Why Choose SYNTIARO */}
        <section className="py-10 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
          <div className="w-full px-8 sm:px-12 lg:px-16">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
                Why Choose{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">
                  SYNTIARO
                </span>
                ?
              </h2>
              <p className="text-base text-gray-600 dark:text-gray-300">
                Excellence-driven approach to digital innovation
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
              {[
                {
                  icon: Sparkles,
                  title: "Innovation First",
                  description:
                    "We bring cutting-edge technology and modern frameworks to turn ideas into digital reality.",
                },
                {
                  icon: Award,
                  title: "Quality & Scalability",
                  description:
                    "Our solutions are engineered to scale with your business while maintaining top-tier performance.",
                },
                {
                  icon: Zap,
                  title: "Agile Delivery",
                  description:
                    "Our iterative development ensures transparency, flexibility, and rapid deployment.",
                },
                {
                  icon: Target,
                  title: "Industry-Aligned",
                  description:
                    "We develop tailored solutions based on specific industry trends and unique business needs.",
                },
                {
                  icon: Users,
                  title: "Long-Term Partnership",
                  description:
                    "We focus on sustainable relationships and continuous support throughout your journey.",
                },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-900 p-6 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-2xl relative overflow-hidden h-full"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  ></motion.div>

                  <div className="relative z-10 flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 dark:from-teal-600 dark:to-cyan-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                      <value.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-normal text-blue-900 dark:text-white">
                      {value.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
                    {value.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Build the Future */}
        <section className="py-10 relative overflow-hidden">
          <div className="absolute inset-0">
            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1601509876296-aba16d4c10a4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc2NjcxMjI4M3ww&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center bg-fixed"></div>
            <div className="absolute inset-0 bg-gradient-to-b from-white/95 via-gray-50/90 to-white/95 dark:from-gray-900/95 dark:via-gray-800/90 dark:to-gray-900/95"></div>
          </div>

          <div className="w-full px-8 sm:px-12 lg:px-16 relative z-10">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-8"
            >
              <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-3 font-['Poppins'] font-medium">
                Build the Future with{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">
                  SYNTIARO
                </span>
              </h2>
              <p className="text-base text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
                We nurture curious minds, encourage breakthrough thinking, and
                empower innovators to turn ideas into impact.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  icon: Users,
                  title: "Collaborative Culture",
                  description:
                    "A work environment driven by transparency, teamwork, and ownership.",
                },
                {
                  icon: Lightbulb,
                  title: "Innovation Focus",
                  description:
                    "A culture where ideas thrive and innovation is valued at every stage.",
                },
                {
                  icon: BookOpen,
                  title: "Continuous Learning",
                  description:
                    "Upskill through real-world challenges, mentorship, and training.",
                },
                {
                  icon: TrendingUp,
                  title: "Growth & Leadership",
                  description:
                    "Build your future with opportunities designed to scale your career.",
                },
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-900 p-6 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-2xl relative overflow-hidden h-full"
                >
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  ></motion.div>

                  <div className="relative z-10 flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-br from-teal-500 to-cyan-500 dark:from-teal-600 dark:to-cyan-600 rounded-xl flex items-center justify-center shadow-lg flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-normal text-blue-900 dark:text-white">
                      {benefit.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed relative z-10">
                    {benefit.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-12 bg-white dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
          <div className="absolute inset-0 overflow-hidden">
            <motion.div
              animate={{
                scale: [1, 1.5, 1],
                rotate: [0, 180, 360],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{
                duration: 25,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -top-40 -left-40 w-80 h-80 bg-teal-500/20 dark:bg-teal-500/10 rounded-full blur-3xl"
            ></motion.div>
            <motion.div
              animate={{
                scale: [1, 1.3, 1],
                rotate: [360, 180, 0],
                opacity: [0.05, 0.1, 0.05],
              }}
              transition={{
                duration: 20,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute -bottom-40 -right-40 w-80 h-80 bg-cyan-500/20 dark:bg-cyan-500/10 rounded-full blur-3xl"
            ></motion.div>
          </div>

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="text-3xl md:text-5xl text-gray-900 dark:text-white mb-2 font-['Poppins']"
              >
                Be a Part of Innovation.
              </motion.h2>
              <motion.h3
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl md:text-4xl text-gray-900 dark:text-white mb-6 font-['Poppins']"
              >
                Be a Part of Excellence.
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed"
              >
                Ready to transform your business with cutting-edge technology
                solutions?
              </motion.p>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
