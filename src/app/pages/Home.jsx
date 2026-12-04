import { motion, useScroll, useTransform } from "motion/react";
import { Sparkles, Rocket, Users, Award, TrendingUp, Target, Zap, Globe, Shield, Code, Server, Database, Cloud, Cpu, Lock, ArrowRight, GraduationCap, CheckCircle, Sprout, Heart, HandHeart, HeartHandshake, Building2, Briefcase, Lightbulb, BookOpen, Eye, Truck, Package } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

export function Home() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

  return (
    <div className="pt-16">
      {/* Hero Section - Banner Size */}
      <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black h-[400px] sm:h-[500px] md:h-[600px] lg:h-[700px] flex items-center">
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
                x: typeof window !== 'undefined' ? Math.random() * window.innerWidth : 0,
                y: typeof window !== 'undefined' ? Math.random() * 600 : 0,
                scale: Math.random() * 0.5 + 0.5
              }}
              animate={{
                y: typeof window !== 'undefined' ? [null, Math.random() * 600] : [0, 500],
                x: typeof window !== 'undefined' ? [null, Math.random() * window.innerWidth] : [0, 500],
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: Math.random() * 10 + 10,
                repeat: Infinity,
                ease: "linear"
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
            ease: "linear"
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
            ease: "linear"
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
                style={{ fontWeight: 100, letterSpacing: '0.02em', lineHeight: '1.2' }}
              >
                Transforming Ideas Into{' '}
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
                style={{ fontWeight: 300, lineHeight: '1.6' }}
              >
                Empowering businesses with scalable, future-ready technology solutions
              </motion.p>
            </motion.div>
          </div>
        </div>
      </section>


      {/* Our Innovation Services */}
      <section id="services" className="py-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgb(20, 184, 166) 1px, transparent 0)`,
            backgroundSize: '40px 40px'
          }}></div>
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
                color: "from-amber-500 to-orange-500"
              },
              {
                icon: Server,
                title: "Digital Transformation",
                description: "Modernize workflows and accelerate growth.",
                color: "from-blue-500 to-indigo-500"
              },
              {
                icon: Database,
                title: "AI & Data Solutions",
                description: "Data-driven systems with automation.",
                color: "from-purple-500 to-pink-500"
              },
              {
                icon: Cloud,
                title: "Cloud & DevOps",
                description: "Scale securely with cloud infrastructure.",
                color: "from-teal-500 to-cyan-500"
              }
            ].map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-white dark:bg-gray-800 p-6 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className="relative z-10 flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${service.color} rounded-xl flex items-center justify-center shadow-lg relative flex-shrink-0`}>
                    <service.icon className="w-5 h-5 text-white" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${service.color} rounded-xl blur-lg opacity-50`}></div>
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
              y: -5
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
                  repeatType: "reverse"
                }}
                className="w-full h-full"
                style={{
                  backgroundImage: `radial-gradient(circle, white 1px, transparent 1px)`,
                  backgroundSize: '50px 50px'
                }}
              ></motion.div>
            </div>

            <h2 className="text-3xl text-blue-900 dark:text-white mb-2 relative z-10 font-['Poppins'] font-medium">
              Build With Confidence
            </h2>
            <p className="text-lg text-gray-700 dark:text-gray-100 max-w-2xl mx-auto leading-relaxed relative z-10">
              Leverage robust software solutions and future-ready architecture to scale faster and smarter.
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
              "Enterprise Security"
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

      {/* Enterprise Capabilities & Solutions */}
      <section className="py-12 bg-white dark:bg-gray-900 transition-colors duration-300 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 dark:opacity-10 pointer-events-none">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgb(20, 184, 166) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-10"
          >
            <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
              Enterprise <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">Capabilities</span> & Solutions
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Engineered for high performance, maximum scalability, and modern business acceleration
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {[
              {
                icon: Code,
                title: "Custom Web & App Engineering",
                description:
                  "High-performance, intuitive digital applications tailored with responsive frontend frameworks and resilient backends.",
                tags: ["React", "Next.js", "Node.js", "TypeScript"],
                gradient: "from-teal-500 to-cyan-500",
                badgeColor: "text-teal-600 dark:text-teal-400 bg-teal-500/10 border-teal-500/20",
              },
              {
                icon: Cloud,
                title: "Cloud & Microservices",
                description:
                  "Distributed cloud-native infrastructure with containerization, automated CI/CD pipelines, and high availability.",
                tags: ["AWS", "Docker", "Kubernetes", "DevOps"],
                gradient: "from-blue-500 to-indigo-500",
                badgeColor: "text-blue-600 dark:text-blue-400 bg-blue-500/10 border-blue-500/20",
              },
              {
                icon: Database,
                title: "AI & Data Intelligence",
                description:
                  "Actionable business intelligence, machine learning pipelines, and smart automation to make data-driven decisions.",
                tags: ["Predictive AI", "Data Analytics", "Automation", "NLP"],
                gradient: "from-purple-500 to-pink-500",
                badgeColor: "text-purple-600 dark:text-purple-400 bg-purple-500/10 border-purple-500/20",
              },
              {
                icon: Shield,
                title: "Enterprise Security & APIs",
                description:
                  "Zero-trust security architecture, robust authentication standards, and high-throughput REST/GraphQL APIs.",
                tags: ["OAuth2 / SSO", "Zero-Trust", "REST / GraphQL", "Encryption"],
                gradient: "from-emerald-500 to-teal-500",
                badgeColor: "text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
              },
              {
                icon: HeartHandshake,
                title: "NGO & Impact Solutions",
                description:
                  "Accessible platforms featuring transparent donation flows, volunteer management, and real-time impact reporting.",
                tags: ["Donor Portals", "Volunteer Hub", "Impact Metrics", "Accessibility"],
                gradient: "from-amber-500 to-orange-500",
                badgeColor: "text-amber-600 dark:text-amber-400 bg-amber-500/10 border-amber-500/20",
              },
            ].map((item, index) => (
              <motion.article
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -4 }}
                className="group relative min-w-0 bg-gray-50 dark:bg-gray-800/80 p-4 rounded-xl transition-all duration-500 shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 flex flex-col justify-between"
              >
                <div>
                  <div
                    className={`w-10 h-10 mb-3 bg-gradient-to-br ${item.gradient} rounded-lg flex items-center justify-center shadow-md group-hover:scale-110 transition-transform duration-300`}
                  >
                    <item.icon className="w-5 h-5 text-white" />
                  </div>

                  <h3 className="text-base font-medium text-blue-900 dark:text-white mb-1.5 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
                    {item.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-1 pt-2.5 border-t border-gray-200 dark:border-gray-700/60 mt-auto">
                  {item.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className={`text-[11px] px-1.5 py-0.5 rounded font-medium border ${item.badgeColor}`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>

          {/* Key Metrics Strip */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700"
          >
            {[
              { label: "Uptime Reliability", value: "99.9%", icon: Zap },
              { label: "Faster Deployment", value: "2.5x", icon: Rocket },
              { label: "Security & Compliance", value: "100%", icon: Shield },
              { label: "Global Coverage", value: "24/7", icon: Globe },
            ].map((stat, idx) => (
              <div
                key={idx}
                className="flex items-center gap-3 p-3.5 rounded-xl bg-white dark:bg-gray-800 shadow-sm border border-gray-100 dark:border-gray-700/50"
              >
                <div className="w-10 h-10 rounded-lg bg-teal-500/10 dark:bg-teal-400/10 flex items-center justify-center flex-shrink-0 text-teal-600 dark:text-teal-400">
                  <stat.icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-lg font-bold text-blue-900 dark:text-white">
                    {stat.value}
                  </div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Industries We Serve */}
      <section className="py-8 bg-gray-50 dark:bg-gray-800 transition-colors duration-300 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(to right, rgb(20, 184, 166) 1px, transparent 1px), linear-gradient(to bottom, rgb(20, 184, 166) 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }}></div>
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
                description: "Digital solutions for farming and supply chain.",
                color: "from-green-500 to-emerald-500"
              },
              {
                icon: GraduationCap,
                title: "Education",
                description: "Modern learning platforms and automation.",
                color: "from-blue-500 to-indigo-500"
              },
              {
                icon: Heart,
                title: "Healthcare",
                description: "Smart patient systems and telemedicine.",
                color: "from-red-500 to-pink-500"
              },
              {
                icon: Building2,
                title: "Banking & Finance",
                description: "Secure financial automation platforms.",
                color: "from-amber-500 to-orange-500"
              },
              {
                icon: HandHeart,
                title: "NGO & Non-Profit",
                description: "Digital platforms for donors and social impact.",
                color: "from-purple-500 to-violet-500"
              },
              {
                icon: TrendingUp,
                title: "E-Commerce",
                description: "Retail automation and business intelligence.",
                color: "from-teal-500 to-cyan-500"
              },
              {
                icon: Cloud,
                title: "Cloud Services",
                description: "Scalable cloud infrastructure and migration.",
                color: "from-sky-500 to-blue-500"
              },
              {
                icon: Truck,
                title: "Drop Shipping",
                description: "Automated order fulfillment and logistics.",
                color: "from-orange-500 to-red-500"
              }
            ].map((industry, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group bg-white dark:bg-gray-900 p-6 rounded-2xl transition-all duration-500 shadow-lg hover:shadow-2xl relative overflow-hidden h-full"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>

                <div className="relative z-10 flex items-center gap-3 mb-4">
                  <div className={`w-10 h-10 bg-gradient-to-br ${industry.color} rounded-xl flex items-center justify-center shadow-lg relative flex-shrink-0`}>
                    <industry.icon className="w-5 h-5 text-white" />
                    <div className={`absolute inset-0 bg-gradient-to-br ${industry.color} rounded-xl blur-lg opacity-50`}></div>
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
            {/* Mission Card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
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
                To empower businesses and innovators by delivering scalable, transformative, and future-ready technology solutions that drive measurable impact.
              </p>
            </motion.div>

            {/* Vision Card */}
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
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
                To become a global leader in digital innovation, fostering a world where ideas evolve into breakthrough solutions that shape industries and uplift communities.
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
              Why Choose <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">SYNTIARO</span>?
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
                description: "We bring cutting-edge technology and modern frameworks to turn ideas into digital reality."
              },
              {
                icon: Award,
                title: "Quality & Scalability",
                description: "Our solutions are engineered to scale with your business while maintaining top-tier performance."
              },
              {
                icon: Zap,
                title: "Agile Delivery",
                description: "Our iterative development ensures transparency, flexibility, and rapid deployment."
              },
              {
                icon: Target,
                title: "Industry-Aligned",
                description: "We develop tailored solutions based on specific industry trends and unique business needs."
              },
              {
                icon: Users,
                title: "Long-Term Partnership",
                description: "We focus on sustainable relationships and continuous support throughout your journey."
              }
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
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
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
              Build the Future with <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400">SYNTIARO</span>
            </h2>
            <p className="text-base text-gray-700 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
              We nurture curious minds, encourage breakthrough thinking, and empower innovators to turn ideas into impact.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              {
                icon: Users,
                title: "Collaborative Culture",
                description: "A work environment driven by transparency, teamwork, and ownership."
              },
              {
                icon: Lightbulb,
                title: "Innovation Focus",
                description: "A culture where ideas thrive and innovation is valued at every stage."
              },
              {
                icon: BookOpen,
                title: "Continuous Learning",
                description: "Upskill through real-world challenges, mentorship, and training."
              },
              {
                icon: TrendingUp,
                title: "Growth & Leadership",
                description: "Build your future with opportunities designed to scale your career."
              }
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
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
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
      {/* Marketing Solutions – Querybee */}
      <section className="py-10 bg-gray-50 dark:bg-gray-800 transition-colors duration-300 relative overflow-hidden">
        <div className="absolute inset-0 opacity-5 dark:opacity-10">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage:
                "radial-gradient(circle at 1px 1px, rgb(20,184,166) 1px, transparent 0)",
              backgroundSize: "40px 40px",
            }}
          ></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-8"
          >
            <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
              Marketing With{" "}
              <a
                href="https://querybe.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600 dark:from-teal-400 dark:to-cyan-400 hover:underline"
              >
                Querybe
              </a>
            </h2>

            <p className="text-base text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Data-driven marketing solutions designed to increase visibility,
              engagement, and conversions.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: Globe,
                title: "SEO Optimization",
                desc: "Boost search rankings, organic traffic, and long-term brand visibility with proven SEO strategies.",
              },
              {
                icon: Target,
                title: "Lead Generation",
                desc: "Convert visitors into qualified leads using optimized funnels and performance marketing.",
              },
              {
                icon: TrendingUp,
                title: "Awareness Campaigns",
                desc: "Build brand authority through targeted digital campaigns across multiple platforms.",
              },
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -6 }}
                onClick={() => window.scrollTo({ top: 0 })}
                className="group cursor-pointer bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-200 dark:border-gray-700"
              >
                <div className="w-12 h-12 mb-4 bg-gradient-to-br from-teal-500 to-cyan-500 rounded-xl flex items-center justify-center shadow-lg">
                  <item.icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-lg font-normal text-blue-900 dark:text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                  {item.desc}
                </p>

                <div
                  onClick={() => window.location.href = "/marketing"}
                  className="inline-flex items-center gap-2 text-sm text-teal-600 dark:text-teal-400 font-medium"
                >
                  Explore Marketing
                  <ArrowRight className="w-4 h-4" />
                </div>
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
              ease: "linear"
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
              ease: "linear"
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
              Ready to transform your business with cutting-edge technology solutions?
            </motion.p>
          </motion.div>
        </div>
      </section>

    </div>
  );
}
