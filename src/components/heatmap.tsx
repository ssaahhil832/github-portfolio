"use client"

import { motion } from "framer-motion"
import type { ContributionData } from "@/types"

interface Props {
  data: ContributionData
}

export default function Heatmap({ data }: Props) {
  if (!data.weeks.length) {
    return (
      <section className="relative py-24 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-muted-foreground">Contribution data requires a GitHub token with GraphQL access.</p>
        </div>
      </section>
    )
  }

  const levels = ["bg-muted", "bg-green-900/30", "bg-green-700/50", "bg-green-500/70", "bg-green-400/90"]

  return (
    <section className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <h2 className="text-3xl font-bold mb-2">
            Contribution{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Heatmap
            </span>
          </h2>
          <p className="text-muted-foreground">{data.totalContributions} contributions in the last year</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="glass rounded-xl p-6 overflow-x-auto"
        >
          <div className="flex gap-[3px]" style={{ minWidth: data.weeks.length * 14 }}>
            {data.weeks.map((week, wi) => (
              <div key={wi} className="flex flex-col gap-[3px]">
                {week.days.map((day, di) => (
                  <div
                    key={di}
                    className={`w-3 h-3 rounded-sm ${levels[day.level]}`}
                    title={`${day.count} contributions on ${day.date}`}
                  />
                ))}
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
