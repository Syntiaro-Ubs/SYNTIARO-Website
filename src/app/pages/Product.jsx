import {
  ArrowRight,
  Building2,
  GraduationCap,
  Heart,
  Palette,
  ShoppingCart,
  Sprout,
  TrendingUp,
  Users,
} from "lucide-react";
import { motion } from "motion/react";
import SEO from "../components/SEO";

export function Product() {
  return (
    <>
      <SEO
        title="Our Products - SYNTIARO"
        description="Explore SYNTIARO's innovative product portfolio including LMS, POS systems, and custom digital solutions designed to transform your business operations."
      />
      <div className="pt-16">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-slate-950 dark:from-black dark:via-gray-950 dark:to-black border-b-4 border-teal-500 dark:border-teal-400 py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="text-center"
            >
              <h1
                className="text-5xl md:text-6xl font-bold text-white mb-6"
                style={{ fontFamily: "Poppins, sans-serif" }}
              >
                High-Impact{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                  Product Design
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto">
                We build digital products that solve real-world challenges and
                drive measurable results
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mockup Preview Section */}
        <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <Palette className="w-16 h-16 text-teal-500 dark:text-teal-400 mx-auto mb-6" />
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 dark:text-white mb-4">
                Mockup Preview
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300 max-w-2xl mx-auto">
                Experience our design philosophy through interactive prototypes
                and live demos
              </p>
            </motion.div>

            {/* Featured Products */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              {[
                {
                  icon: GraduationCap,
                  title: "LMS",
                  subtitle: "Learning Management System",
                  description:
                    "Learning Management System for modern education delivery and tracking.",
                  gradient: "from-blue-600 to-indigo-600",
                },
                {
                  icon: ShoppingCart,
                  title: "POS",
                  subtitle: "Point of Sale System",
                  description:
                    "Point of Sale system designed for seamless billing and business operations.",
                  gradient: "from-teal-600 to-cyan-600",
                },
              ].map((product, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="group relative overflow-hidden bg-gradient-to-br from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 p-10 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-teal-500 dark:hover:border-teal-400 transition-all duration-300 shadow-xl hover:shadow-2xl"
                >
                  <div
                    className={`w-20 h-20 bg-gradient-to-br ${product.gradient} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}
                  >
                    <product.icon className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-3xl font-bold text-blue-900 dark:text-white mb-2">
                    {product.title}
                  </h3>
                  <p className="text-lg text-teal-600 dark:text-teal-400 mb-4 font-semibold">
                    {product.subtitle}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                    {product.description}
                  </p>
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-teal-600 dark:text-teal-400 font-bold hover:gap-4 transition-all duration-300"
                  >
                    Explore More <ArrowRight className="w-5 h-5" />
                  </motion.button>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Industries We Serve */}
        <section className="py-20 bg-gray-50 dark:bg-gray-800 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <h2 className="text-4xl md:text-5xl font-bold text-blue-900 dark:text-white mb-4">
                Industries We Serve
              </h2>
              <p className="text-xl text-gray-700 dark:text-gray-300">
                Delivering customized IT solutions across diverse sectors to
                drive growth and innovation
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                {
                  icon: Sprout,
                  title: "Agriculture",
                  description:
                    "Digital solutions for farming, supply chain, and agri-management.",
                  color: "from-green-500 to-emerald-500",
                },
                {
                  icon: GraduationCap,
                  title: "Education",
                  description:
                    "Modern learning platforms and academic automation.",
                  color: "from-blue-500 to-indigo-500",
                },
                {
                  icon: Heart,
                  title: "Healthcare",
                  description:
                    "Smart patient systems, telemedicine, and digital health.",
                  color: "from-red-500 to-pink-500",
                },
                {
                  icon: Building2,
                  title: "Banking & Finance",
                  description:
                    "Secure platforms for financial automation and digital payments.",
                  color: "from-amber-500 to-orange-500",
                },
                {
                  icon: Users,
                  title: "HRM & CRM",
                  description:
                    "Optimized workforce and customer management solutions.",
                  color: "from-purple-500 to-violet-500",
                },
                {
                  icon: TrendingUp,
                  title: "E-Commerce",
                  description:
                    "Retail automation, dropshipping, and business intelligence.",
                  color: "from-teal-500 to-cyan-500",
                },
              ].map((industry, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="group bg-white dark:bg-gray-900 p-8 rounded-2xl border-2 border-gray-200 dark:border-gray-700 hover:border-teal-500 dark:hover:border-teal-400 transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-1"
                >
                  <div
                    className={`w-14 h-14 bg-gradient-to-br ${industry.color} rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-md`}
                  >
                    <industry.icon className="w-7 h-7 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-blue-900 dark:text-white mb-3">
                    {industry.title}
                  </h3>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {industry.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-blue-900 to-teal-600 dark:from-teal-700 dark:to-cyan-700 transition-colors duration-300">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
                Ready to Transform Your Industry?
              </h2>
              <p className="text-xl text-gray-100 mb-8 max-w-2xl mx-auto">
                Let's build custom solutions tailored to your business needs
              </p>
              <motion.a
                href="#innovation"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="inline-block px-8 py-4 bg-white text-teal-600 font-bold rounded-lg hover:bg-gray-100 transition-colors duration-300 shadow-xl"
              >
                Start Your Project
              </motion.a>
            </motion.div>
          </div>
        </section>
      </div>
    </>
  );
}
