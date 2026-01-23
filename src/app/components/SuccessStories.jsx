import { motion } from "motion/react";
import { Card, CardContent } from "./ui/card";
import { Badge } from "./ui/badge";

const stories = [
  {
    title: "Eco-Friendly Packaging",
    description: "Sarah's biodegradable packaging solution is now used by 3 major retailers",
    image: "https://images.unsplash.com/photo-1755606159507-a98b20d06578?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlY28lMjBmcmllbmRseSUyMHBhY2thZ2luZyUyMHN1c3RhaW5hYmxlfGVufDF8fHx8MTc2NjczMDQ5OXww&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2022",
    impact: "Reduced plastic waste by 40%",
  },
  {
    title: "AI-Powered Recruitment",
    description: "James developed an AI tool that reduces hiring bias and improves candidate matching",
    image: "https://images.unsplash.com/photo-1763718528755-4bca23f82ac3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBSSUyMHRlY2hub2xvZ3klMjByZWNydWl0bWVudCUyMGhpcmluZ3xlbnwxfHx8fDE3NjY3MzA1MDB8MA&ixlib=rb-4.1.0&q=80&w=1080",
    year: "2021",
    impact: "Used by 50+ companies",
  },
];

export function SuccessStories() {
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
            Innovation Success Stories
          </h2>
          <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto transition-colors duration-300">
            See how other innovators have transformed their ideas with our support
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stories.map((story, index) => (
            <motion.div
              key={story.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <Card className="overflow-hidden h-full hover:shadow-2xl transition-all duration-300 bg-white dark:bg-gray-800 hover:-translate-y-1">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-indigo-950/80 dark:from-black/80 to-transparent"></div>
                  <div className="absolute top-4 left-4">
                    <Badge className="bg-gradient-to-r from-teal-500 to-cyan-500 dark:from-teal-600 dark:to-cyan-600 text-white border-0 transition-colors duration-300">
                      Implemented: {story.year}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6 bg-white dark:bg-gray-800 transition-colors duration-300">
                  <h3 className="text-lg font-normal text-blue-900 dark:text-white mb-3 transition-colors duration-300">
                    {story.title}
                  </h3>
                  <p className="text-sm text-gray-600 dark:text-gray-300 mb-4 leading-relaxed transition-colors duration-300">
                    {story.description}
                  </p>
                  <div className="flex items-center gap-2 pt-4 transition-colors duration-300">
                    <div className="h-1 w-12 bg-gradient-to-r from-emerald-500 to-teal-600 dark:from-emerald-600 dark:to-teal-700 rounded-full transition-colors duration-300" />
                    <span className="text-sm font-semibold text-emerald-600 dark:text-emerald-500 transition-colors duration-300">
                      {story.impact}
                    </span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
