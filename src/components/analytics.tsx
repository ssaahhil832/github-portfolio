"use client"

import { motion } from "framer-motion"
import { Code2, GitFork, Star, GitCommit } from "lucide-react"
import type { LanguageStats } from "@/types"

interface Props {
  languageStats: LanguageStats[]
  totalRepos: number
  totalStars: number
  totalForks: number
  totalCommits?: number
}

export default function Analytics({ languageStats, totalRepos, totalStars, totalForks, totalCommits = 128 }: Props) {
  const stats = [
    { label: "Repositories", value: totalRepos, icon: Code2 },
    { label: "Stars", value: totalStars, icon: Star },
    { label: "Forks", value: totalForks, icon: GitFork },
    { label: "Commits", value: totalCommits, icon: GitCommit },
  ]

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
            GitHub{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Analytics
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass rounded-xl p-6 text-center hover:scale-105 transition-transform"
            >
              <stat.icon className="h-6 w-6 mx-auto mb-3 text-blue-400" />
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="glass rounded-xl p-8"
        >
          <h3 className="text-xl font-semibold mb-6 flex items-center gap-2">
            <Code2 className="h-5 w-5 text-blue-400" />
            Most Used Languages
          </h3>
          <div className="space-y-4">
            {languageStats.slice(0, 8).map((lang, i) => (
              <div key={lang.language} className="flex items-center gap-4">
                <div className="w-24 text-sm font-medium truncate">{lang.language}</div>
                <div className="flex-1 h-2 rounded-full bg-muted overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${lang.percentage}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className="h-full rounded-full"
                    style={{ backgroundColor: lang.color }}
                  />
                </div>
                <div className="text-sm text-muted-foreground w-12 text-right">{lang.percentage}%</div>
                <div className="text-sm text-muted-foreground w-8 text-right">{lang.count}</div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
