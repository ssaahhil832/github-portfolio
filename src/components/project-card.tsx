"use client"

import { motion } from "framer-motion"
import { Star, GitFork, ExternalLink } from "lucide-react"
import { Badge } from "@/components/ui/badge"
import { getLanguageColor, truncate, formatDate } from "@/lib/utils"
import type { GitHubRepo } from "@/types"

interface Props {
  repo: GitHubRepo
  index: number
  onSelect: (repo: GitHubRepo) => void
  featured?: boolean
  badge?: string
}

export default function ProjectCard({ repo, index, onSelect, featured, badge }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group relative cursor-pointer"
      onClick={() => onSelect(repo)}
    >
      <div className={`relative h-full rounded-xl p-[1px] overflow-hidden transition-all duration-300
        ${featured ? "bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500" : "bg-border group-hover:bg-gradient-to-br group-hover:from-blue-500/50 group-hover:via-purple-500/50 group-hover:to-pink-500/50"}
      `}>
        <div className="relative h-full rounded-[11px] bg-background p-5 flex flex-col">
          {badge && (
            <div className="absolute -top-2 -right-2 z-10">
              <Badge variant="gradient" className="text-[10px] px-2 py-0.5 whitespace-nowrap">
                {badge}
              </Badge>
            </div>
          )}

          <div className="flex items-start justify-between mb-3">
            <h3 className="font-semibold text-base truncate flex-1">{repo.name}</h3>
            {repo.homepage && (
              <a
                href={repo.homepage}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="ml-2 p-1 rounded hover:bg-muted transition-colors"
              >
                <ExternalLink className="h-4 w-4 text-muted-foreground" />
              </a>
            )}
          </div>

          <p className="text-sm text-muted-foreground mb-4 flex-1 line-clamp-2">
            {truncate(repo.description || "No description", 100)}
          </p>

          <div className="flex flex-wrap gap-1.5 mb-4">
            {repo.topics.slice(0, 3).map((topic) => (
              <Badge key={topic} variant="secondary" className="text-[10px] px-1.5 py-0">
                {topic}
              </Badge>
            ))}
          </div>

          <div className="flex items-center gap-4 text-xs text-muted-foreground mt-auto">
            {repo.language && (
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: getLanguageColor(repo.language) }} />
                <span>{repo.language}</span>
              </div>
            )}
            <div className="flex items-center gap-1">
              <Star className="h-3 w-3" />
              {repo.stargazers_count}
            </div>
            <div className="flex items-center gap-1">
              <GitFork className="h-3 w-3" />
              {repo.forks_count}
            </div>
            <span className="ml-auto">{formatDate(repo.updated_at)}</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
