"use client"

import { useState, useMemo } from "react"
import { motion } from "framer-motion"
import { Search } from "lucide-react"
import ProjectCard from "@/components/project-card"
import ProjectModal from "@/components/project-modal"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import type { GitHubRepo } from "@/types"

interface Props {
  categories: Record<string, GitHubRepo[]>
  featured: GitHubRepo[]
}

const FEATURED_BADGES = ["Production Ready", "AI Powered", "Most Advanced", "Best UI", "Full Stack"]

export default function Projects({ categories, featured }: Props) {
  const [search, setSearch] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedRepo, setSelectedRepo] = useState<GitHubRepo | null>(null)

  const allRepos = useMemo(() => Object.values(categories).flat(), [categories])
  const categoryNames = ["All", ...Object.keys(categories)]

  const filtered = useMemo(() => {
    let repos = selectedCategory === "All" ? allRepos : categories[selectedCategory] || []
    if (search) {
      const q = search.toLowerCase()
      repos = repos.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          (r.description || "").toLowerCase().includes(q) ||
          r.topics.some((t) => t.toLowerCase().includes(q))
      )
    }
    return repos.sort((a, b) => b.stargazers_count - a.stargazers_count)
  }, [allRepos, categories, selectedCategory, search])

  return (
    <section id="projects" className="relative py-24 px-4">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Featured{" "}
            <span className="bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            A showcase of my best work — click any project to learn more.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {featured.map((repo, i) => (
            <ProjectCard
              key={repo.id}
              repo={repo}
              index={i}
              onSelect={setSelectedRepo}
              featured
              badge={FEATURED_BADGES[i % FEATURED_BADGES.length]}
            />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-8"
        >
          <h3 className="text-2xl font-bold mb-8 text-center">All Repositories</h3>

          <div className="flex flex-col md:flex-row gap-4 items-center justify-between mb-8">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search repositories..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-card border border-border focus:outline-none focus:ring-2 focus:ring-blue-500/50 text-sm"
              />
            </div>

            <div className="flex flex-wrap gap-2">
              {categoryNames.map((cat) => (
                <Button
                  key={cat}
                  variant={selectedCategory === cat ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(cat)}
                  className="rounded-full text-xs"
                >
                  {cat}
                  {cat !== "All" && (
                    <span className="ml-1.5 opacity-70">({categories[cat]?.length || 0})</span>
                  )}
                </Button>
              ))}
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((repo, i) => (
            <ProjectCard key={repo.id} repo={repo} index={i} onSelect={setSelectedRepo} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20 text-muted-foreground">
            <p>No repositories found matching your criteria.</p>
          </div>
        )}
      </div>

      <ProjectModal repo={selectedRepo} open={!!selectedRepo} onOpenChange={(open) => !open && setSelectedRepo(null)} />
    </section>
  )
}
