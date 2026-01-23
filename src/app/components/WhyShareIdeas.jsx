import { motion } from "motion/react";
import { DollarSign, Users, Award, Rocket } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const benefits = [
  {
    icon: DollarSign,
    title: "Funding Access",
    description: "Get connected with our network of investors and funding partners for promising ideas",
    color: "bg-gradient-to-br from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700",
    hoverColor: "hover:shadow-emerald-500/20",
  },
  {
    icon: Rocket,
    title: "Partnership Potential",
    description: "Successful ideas may qualify for co-development partnerships with equity stakes",
    color: "bg-gradient-to-br from-blue-500 to-indigo-600 dark:from-blue-600 dark:to-indigo-700",
    hoverColor: "hover:shadow-blue-500/20",
  },
  {
    icon: Users,
    title: "Expert Network",
    description: "Access to mentors, industry experts, and technical resources to refine your idea",
    color: "bg-gradient-to-br from-purple-500 to-fuchsia-600 dark:from-purple-600 dark:to-fuchsia-700",
    hoverColor: "hover:shadow-purple-500/20",
  },
  {
    icon: Award,
    title: "Recognition",
    description: "Top innovators receive public recognition and awards for their contributions",
    color: "bg-gradient-to-br from-cyan-500 to-blue-600 dark:from-cyan-600 dark:to-blue-700",
    hoverColor: "hover:shadow-cyan-500/20",
  },
];

export function WhyShareIdeas() {
  return (
    <section className="py-20 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl text-blue-900 dark:text-white mb-2 font-['Poppins'] font-medium">
            Why Share Your Ideas With Us?
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto transition-colors duration-300">
            We provide more than just a platform - we offer a complete innovation ecosystem
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {benefits.map((benefit, index) => (
            <motion.div
              key={benefit.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className={`h-full hover:shadow-2xl ${benefit.hoverColor} transition-all duration-300 bg-white dark:bg-gray-800 hover:-translate-y-1`}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`w-10 h-10 rounded-xl ${benefit.color} flex items-center justify-center shadow-lg transition-all duration-300 flex-shrink-0`}>
                      <benefit.icon className="w-5 h-5 text-white" />
                    </div>
                    <h3 className="text-lg font-normal text-blue-900 dark:text-white transition-colors duration-300">
                      {benefit.title}
                    </h3>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-300 leading-relaxed transition-colors duration-300">
                    {benefit.description}
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
