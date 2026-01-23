import { motion } from "motion/react";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import { Button } from "../ui/button";

export function CurrentOpenings() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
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

  const jobs = [
    {
      title: "Senior Full Stack Developer",
      department: "Engineering",
      location: "Pune, India",
      type: "Full-time",
      description: "Build scalable web applications using modern technologies.",
    },
    {
      title: "UI/UX Designer",
      department: "Design",
      location: "Remote",
      type: "Full-time",
      description: "Create stunning user experiences and intuitive interfaces.",
    },
    {
      title: "Business Analyst",
      department: "Business",
      location: "Pune, India",
      type: "Full-time",
      description: "Analyze business requirements and drive strategic decisions.",
    },
    {
      title: "DevOps Engineer",
      department: "Infrastructure",
      location: "Hybrid",
      type: "Full-time",
      description: "Manage and optimize our cloud infrastructure and CI/CD pipelines.",
    },
    {
      title: "Data Scientist",
      department: "Analytics",
      location: "Remote",
      type: "Full-time",
      description: "Extract insights from data and build predictive models.",
    },
    {
      title: "Product Manager",
      department: "Product",
      location: "Pune, India",
      type: "Full-time",
      description: "Lead product strategy and drive innovation.",
    },
  ];

  return (
    <section id="current-openings" className="py-8 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
        >
          <motion.div variants={itemVariants} className="text-center mb-8">
            <h2 className="text-3xl md:text-4xl text-gray-900 dark:text-white mb-2 font-medium">
              Current Openings
            </h2>
            <p className="text-base text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Explore exciting opportunities and join our growing team
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {jobs.map((job, index) => (
              <motion.div
                key={index}
                variants={itemVariants}
                whileHover={{ y: -8 }}
                transition={{ duration: 0.3 }}
                className="bg-gradient-to-b from-gray-50 to-white dark:from-gray-800 dark:to-gray-900 rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-200 dark:border-gray-700 hover:border-teal-500 dark:hover:border-teal-400 transition-all duration-300 group flex flex-col"
              >
                <div className="mb-4 flex-grow">
                  <h3 className="text-xl text-gray-900 dark:text-white mb-3 font-medium">
                    {job.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 text-sm">
                    {job.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mb-4 text-sm text-gray-500 dark:text-gray-400">
                  <div className="flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4 text-teal-500" />
                    <span>{job.department}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-teal-500" />
                    <span>{job.location}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-teal-500" />
                    <span>{job.type}</span>
                  </div>
                </div>

                <Button className="w-full bg-white dark:bg-gray-800 text-teal-600 dark:text-teal-400 hover:bg-gray-50 dark:hover:bg-gray-700 border border-teal-200 dark:border-teal-500 shadow-md hover:shadow-lg transition-all duration-300 group mt-auto">
                  Apply Now
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" />
                </Button>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
