"use client"

import { motion } from "framer-motion"
import { Code2, Sparkles } from "lucide-react"

export default function About() {
  return (
    <section id="about" className="relative py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Me
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass rounded-2xl p-8">
              <div className="flex items-center gap-3 mb-4">
                <Code2 className="h-6 w-6 text-blue-400" />
                <span className="text-sm font-mono text-muted-foreground">/about-me</span>
              </div>
              <p className="text-muted-foreground leading-relaxed mb-4">
                I&apos;m a passionate software engineer and full-stack developer with expertise in
                building modern web applications, AI-powered tools, and scalable systems.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                With experience across the entire stack — from React/Next.js frontends to
                Python/FastAPI backends and everything in between — I love turning complex
                problems into simple, elegant solutions.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I&apos;m deeply interested in AI/ML, open source, and building products that
                make a real impact. Currently exploring LLMs, RAG systems, and agentic AI.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-4"
          >
            {[
              { label: "Status", value: "Active Developer", icon: Sparkles },
              { label: "Focus", value: "Full Stack + AI/ML", icon: Code2 },
            ].map((item) => (
              <div key={item.label} className="glass rounded-xl p-4 flex items-center gap-4">
                <item.icon className="h-5 w-5 text-blue-400" />
                <div>
                  <div className="text-sm text-muted-foreground">{item.label}</div>
                  <div className="font-medium">{item.value}</div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
