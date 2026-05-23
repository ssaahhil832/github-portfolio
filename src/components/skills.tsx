"use client"

import { motion } from "framer-motion"
import {
  Code2, Database, Cloud, Brain, Layout, GitBranch, Container, Terminal, Smartphone, Shield,
} from "lucide-react"

const skillCategories = [
  {
    title: "Frontend",
    icon: Layout,
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Framer Motion"],
    color: "from-blue-400 to-cyan-400",
  },
  {
    title: "Backend",
    icon: Database,
    skills: ["Node.js", "Python", "FastAPI", "Flask", "Express"],
    color: "from-green-400 to-emerald-400",
  },
  {
    title: "AI / ML",
    icon: Brain,
    skills: ["LLMs", "OpenAI", "LangChain", "RAG", "Hugging Face"],
    color: "from-purple-400 to-pink-400",
  },
  {
    title: "DevOps",
    icon: Container,
    skills: ["Docker", "Git", "CI/CD", "Vercel", "Linux"],
    color: "from-orange-400 to-red-400",
  },
  {
    title: "Mobile",
    icon: Smartphone,
    skills: ["Flutter", "Dart", "React Native"],
    color: "from-blue-400 to-indigo-400",
  },
  {
    title: "Cloud",
    icon: Cloud,
    skills: ["AWS", "MongoDB", "PostgreSQL", "Prisma", "Redis"],
    color: "from-yellow-400 to-orange-400",
  },
]

export default function Skills() {
  return (
    <section id="skills" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Skills &{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Technologies
            </span>
          </h2>
          <p className="text-muted-foreground text-lg">Technologies I work with on a daily basis</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, i) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -5 }}
              className="glass rounded-xl p-6"
            >
              <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${category.color} mb-4`}>
                <category.icon className="h-5 w-5 text-white" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span key={skill} className="px-3 py-1 rounded-full text-xs font-medium bg-muted text-muted-foreground">
                    {skill}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
