import { NextResponse } from "next/server"
import { fetchRepos, fetchContributions, categorizeRepos, getFeaturedRepos, getLanguageStats } from "@/lib/github"

export async function GET() {
  try {
    const repos = await fetchRepos()
    const contributions = await fetchContributions()
    const categories = categorizeRepos(repos)
    const featured = getFeaturedRepos(repos)
    const languageStats = getLanguageStats(repos)

    return NextResponse.json({
      repos,
      categories,
      featured,
      contributions,
      languageStats,
      totalRepos: repos.length,
      totalStars: repos.reduce((sum, r) => sum + r.stargazers_count, 0),
      totalForks: repos.reduce((sum, r) => sum + r.forks_count, 0),
    })
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch GitHub data" }, { status: 500 })
  }
}
