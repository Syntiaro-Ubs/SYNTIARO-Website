import { motion } from "motion/react";
import { Target, Eye, Users, Lightbulb, Rocket, Award } from "lucide-react";

export function AboutUs() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const cardHoverVariants = {
    rest: { scale: 1 },
    hover: { scale: 1.05, transition: { duration: 0.3 } },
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
    <div className="min-h-screen overflow-x-hidden bg-gradient-to-br from-gray-50 via-white to-gray-100 dark:from-gray-950 dark:via-gray-900 dark:to-black">

      {/* ================= HERO SECTION ================= */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="
          relative
          pt-28 pb-24
          bg-[url('https://images.unsplash.com/photo-1521737604893-d14cc237f11d')]
          bg-cover bg-no-repeat
          bg-center
          sm:bg-[center_top]
          lg:bg-center
        "
      >
        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/60 to-black/40"></div>

        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Empowering Innovation Through Technology
            </h2>

            <p className="text-lg md:text-xl text-gray-200 max-w-3xl mx-auto">
              At <span className="text-teal-400 font-semibold">SYNTIARO</span>, we
              transform ideas into digital realities.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* ================= WHO WE ARE ================= */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div variants={itemVariants}>
            <div className="relative h-[400px] rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab"
                alt="Team collaboration"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          <motion.div variants={itemVariants} className="space-y-6">
            <h3 className="text-3xl md:text-4xl font-bold">
              Who We Are
            </h3>
            <p className="text-gray-700 dark:text-gray-300 text-lg">
              SYNTIARO is a dynamic IT services company focused on building
              intelligent, scalable, and future-ready digital solutions.
            </p>
            <p className="text-gray-700 dark:text-gray-300 text-lg">
              We help businesses innovate, grow, and transform through technology.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* ================= MISSION & VISION ================= */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-100 dark:bg-gray-900"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Mission */}
          <motion.div
            variants={cardHoverVariants}
            initial="rest"
            whileHover="hover"
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl"
          >
            <Target className="w-10 h-10 text-teal-500 mb-4" />
            <h4 className="text-2xl font-bold mb-2">Mission</h4>
            <p className="text-gray-600 dark:text-gray-300">
              Deliver scalable, transformative, and future-ready technology
              solutions that create measurable impact.
            </p>
          </motion.div>

          {/* Vision */}
          <motion.div
            variants={cardHoverVariants}
            initial="rest"
            whileHover="hover"
            className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-xl"
          >
            <Eye className="w-10 h-10 text-blue-500 mb-4" />
            <h4 className="text-2xl font-bold mb-2">Vision</h4>
            <p className="text-gray-600 dark:text-gray-300">
              To become a global leader in digital innovation shaping industries
              and communities.
            </p>
          </motion.div>
        </div>
      </motion.section>

      {/* ================= CORE VALUES ================= */}
      <motion.section
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        className="py-20 px-4 sm:px-6 lg:px-8"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value) => (
            <motion.div
              key={value.title}
              variants={itemVariants}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg"
            >
              <value.icon className="w-8 h-8 text-teal-500 mb-4" />
              <h4 className="text-xl font-bold mb-2">{value.title}</h4>
              <p className="text-gray-600 dark:text-gray-300 text-sm">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </motion.section>
    </div>
  );
}
