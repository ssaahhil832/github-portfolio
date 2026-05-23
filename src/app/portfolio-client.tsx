"use client"

import { useEffect, useState } from "react"
import dynamic from "next/dynamic"
import AnimatedBackground from "@/components/animated-background"
import ThemeToggle from "@/components/theme-toggle"
import Hero from "@/components/hero"
import About from "@/components/about"
import Skills from "@/components/skills"
import CurrentlyLearning from "@/components/currently-learning"
import Analytics from "@/components/analytics"
import Heatmap from "@/components/heatmap"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import { Skeleton } from "@/components/ui/skeleton"
import type { GitHubRepo, ContributionData, LanguageStats } from "@/types"

const Projects = dynamic(() => import("@/components/projects"), {
  loading: () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {Array.from({ length: 6 }).map((_, i) => (
        <Skeleton key={i} className="h-48 rounded-xl" />
      ))}
    </div>
  ),
})

interface GitHubData {
  repos: GitHubRepo[]
  categories: Record<string, GitHubRepo[]>
  featured: GitHubRepo[]
  contributions: ContributionData
  languageStats: LanguageStats[]
  totalRepos: number
  totalStars: number
  totalForks: number
}

export default function PortfolioClient() {
  const [data, setData] = useState<GitHubData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    fetch("/api/github")
      .then((res) => res.json())
      .then((json) => {
        if (json.error) throw new Error(json.error)
        setData(json as GitHubData)
      })
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-400 mb-2">Failed to load GitHub data</p>
          <p className="text-sm text-muted-foreground">{error}</p>
        </div>
      </div>
    )
  }

  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <ThemeToggle />

      <Hero />

      <About />

      <Skills />

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-4 max-w-7xl mx-auto">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      ) : data ? (
        <>
          <Projects categories={data.categories} featured={data.featured} />
          <CurrentlyLearning />
          <Analytics
            languageStats={data.languageStats}
            totalRepos={data.totalRepos}
            totalStars={data.totalStars}
            totalForks={data.totalForks}
          />
          <Heatmap data={data.contributions} />
        </>
      ) : null}

      <Contact />
      <Footer />
    </main>
  )
}
