import { motion } from "motion/react";
import { Zap, RefreshCw, FileCheck, Store, CircleCheck } from "lucide-react";

export function POSFeatures() {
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

  const features = [
    {
      icon: Zap,
      title: "Lightning-Fast Billing",
      description: "Complete sales in seconds",
      gradient: "from-yellow-500 to-orange-500",
    },
    {
      icon: RefreshCw,
      title: "Real-Time Inventory",
      description: "Instant stock updates",
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: FileCheck,
      title: "GST Ready",
      description: "Tax-ready invoices",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      icon: Store,
      title: "Multi-Store Support",
      description: "Centralized control",
      gradient: "from-purple-500 to-pink-500",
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
      <div className="w-full px-8 sm:px-12 lg:px-16">
        <motion.div variants={itemVariants} className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-4 font-['Poppins'] font-medium">
            Why Choose Syntiaro POS
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Built to Power Smarter, Faster Businesses
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              whileHover={{ y: -12 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-full bg-white dark:bg-gray-800/80 backdrop-blur-sm rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: '-100%' }}
                  whileHover={{ x: '100%' }}
                  transition={{ duration: 0.6 }}
                ></motion.div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 bg-gradient-to-br ${feature.gradient} rounded-xl flex items-center justify-center shadow-md group-hover:shadow-lg transition-all duration-300 flex-shrink-0`}>
                      <feature.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-normal text-gray-900 dark:text-white">
                      {feature.title}
                    </h3>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
