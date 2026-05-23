"use client"

import { motion } from "framer-motion"
import { Brain, Cloud, Layout, Globe } from "lucide-react"

const learningItems = [
  { title: "AI / ML", description: "LLMs, RAG systems, Agentic AI", icon: Brain, progress: 75 },
  { title: "Full Stack", description: "Next.js, TypeScript, Tailwind", icon: Layout, progress: 85 },
  { title: "Cloud", description: "AWS, Docker, CI/CD", icon: Cloud, progress: 60 },
  { title: "Web3", description: "Blockchain, Smart Contracts", icon: Globe, progress: 30 },
]

export default function CurrentlyLearning() {
  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Currently{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Learning
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">Technologies I&apos;m actively exploring and mastering</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {learningItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-xl p-6"
            >
              <item.icon className="h-8 w-8 mb-4 text-blue-400" />
              <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
              <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
              <div className="h-1.5 rounded-full bg-muted overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${item.progress}%` }}
                  viewport={{ once: true }}
                  transition={{ duration: 1, delay: i * 0.2 }}
                  className="h-full rounded-full bg-gradient-to-r from-blue-500 to-purple-500"
                />
              </div>
              <div className="text-xs text-muted-foreground mt-1 text-right">{item.progress}%</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
