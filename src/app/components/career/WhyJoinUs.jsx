import { motion } from "motion/react";
import { Briefcase, Users, Code, Network, TrendingUp } from "lucide-react";

export function WhyJoinUs() {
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
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

  const benefits = [
    {
      icon: Briefcase,
      title: "Real-World Projects",
      description: "Gain practical experience on live projects.",
      gradient: "from-blue-500 to-indigo-500",
    },
    {
      icon: Users,
      title: "Mentorship",
      description: "Learn from experienced developers and designers.",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Code,
      title: "Skill Development",
      description: "Work with cutting-edge technologies.",
      gradient: "from-teal-500 to-cyan-500",
    },
    {
      icon: Network,
      title: "Networking",
      description: "Connect with like-minded professionals.",
      gradient: "from-orange-500 to-red-500",
    },
    {
      icon: TrendingUp,
      title: "Career Opportunities",
      description: "Potential for full-time roles post-internship.",
      gradient: "from-green-500 to-emerald-500",
    },
  ];

  return (
    <motion.section
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-100px" }}
      className="py-8 bg-white dark:bg-gray-900"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div variants={itemVariants} className="text-center mb-8">
          <h2 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2 font-medium">
            Why Join Us?
          </h2>
          <p className="text-base text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Grow your career with opportunities that matter
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
          {benefits.map((benefit) => (
            <motion.div
              key={benefit.title}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              transition={{ duration: 0.3 }}
            >
              <div className="h-full bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl transition-all duration-300 group relative overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${benefit.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div className={`w-12 h-12 bg-gradient-to-br ${benefit.gradient} rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300 flex-shrink-0`}>
                      <benefit.icon className="w-6 h-6 text-white" />
                    </div>
                    
                    <h3 className="text-xl text-gray-900 dark:text-white font-medium">
                      {benefit.title}
                    </h3>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {benefit.description}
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

