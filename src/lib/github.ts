import type { GitHubRepo, ContributionData, LanguageStats } from "@/types"

const GITHUB_USERNAME = "ssaahhil832"

export async function fetchRepos(): Promise<GitHubRepo[]> {
  const res = await fetch(
    `https://api.github.com/users/${GITHUB_USERNAME}/repos?per_page=100&sort=updated`,
    { next: { revalidate: 3600 } }
  )
  if (!res.ok) throw new Error("Failed to fetch repos")
  return res.json()
}

export async function fetchRepoLanguages(repoName: string): Promise<Record<string, number>> {
  const res = await fetch(
    `https://api.github.com/repos/${GITHUB_USERNAME}/${repoName}/languages`,
    { next: { revalidate: 3600 } }
  )
  if (!res.ok) return {}
  return res.json()
}

export async function fetchContributions(): Promise<ContributionData> {
  const query = `
    query {
      user(login: "${GITHUB_USERNAME}") {
        contributionsCollection {
          contributionCalendar {
            totalContributions
            weeks {
              contributionDays {
                contributionCount
                date
                color
              }
            }
          }
        }
      }
    }
  `
  const res = await fetch("https://api.github.com/graphql", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.GITHUB_TOKEN || ""}`,
    },
    body: JSON.stringify({ query }),
    next: { revalidate: 3600 },
  })
  if (!res.ok) return { totalContributions: 0, weeks: [] }
  const data = await res.json()
  const cal = data?.data?.user?.contributionsCollection?.contributionCalendar
  if (!cal) return { totalContributions: 0, weeks: [] }
  return {
    totalContributions: cal.totalContributions,
    weeks: cal.weeks.map((w: { contributionDays: { contributionCount: number; date: string; color: string }[] }) => ({
      days: w.contributionDays.map((d) => ({
        count: d.contributionCount,
        date: d.date,
        level: d.contributionCount === 0 ? 0 : d.contributionCount <= 3 ? 1 : d.contributionCount <= 6 ? 2 : d.contributionCount <= 9 ? 3 : 4,
      })),
    })),
  }
}

export function categorizeRepos(repos: GitHubRepo[]) {
  const categories: Record<string, GitHubRepo[]> = {
    "Full Stack Projects": [],
    "AI / ML Projects": [],
    "Web Development": [],
    "Python Projects": [],
    "College Projects": [],
    "Mini Projects": [],
    "Other": [],
  }

  const aiKeywords = ["ai", "ml", "machine learning", "deep learning", "neural", "llm", "gpt", "rag", "openai", "chatbot", "voice", "agent", "intelligence", "tensorflow", "pytorch", "nlp"]
  const fullStackKeywords = ["next", "react", "fullstack", "full-stack", "app", "api", "backend", "frontend", "dashboard", "portfolio", "web app"]
  const pythonKeywords = ["python", "flask", "django", "fastapi", "pandas", "numpy"]
  const webKeywords = ["html", "css", "javascript", "typescript", "web", "website", "landing", "page", "frontend", "ui"]
  const collegeKeywords = ["college", "jntu", "university", "student", "edu", "academic", "assignment"]
  const miniKeywords = ["practice", "demo", "test", "tutorial", "exercise", "mini", "small", "sample", "basic"]

  for (const repo of repos) {
    const name = repo.name.toLowerCase()
    const desc = (repo.description || "").toLowerCase()
    const topics = repo.topics.map((t) => t.toLowerCase())
    const searchText = `${name} ${desc} ${topics.join(" ")}`

    if (aiKeywords.some((k) => searchText.includes(k)) && !miniKeywords.some((k) => searchText.includes(k))) {
      categories["AI / ML Projects"].push(repo)
    } else if (fullStackKeywords.some((k) => searchText.includes(k))) {
      categories["Full Stack Projects"].push(repo)
    } else if (pythonKeywords.some((k) => searchText.includes(k))) {
      categories["Python Projects"].push(repo)
    } else if (webKeywords.some((k) => searchText.includes(k))) {
      categories["Web Development"].push(repo)
    } else if (collegeKeywords.some((k) => searchText.includes(k))) {
      categories["College Projects"].push(repo)
    } else if (miniKeywords.some((k) => searchText.includes(k)) || repo.size < 100) {
      categories["Mini Projects"].push(repo)
    } else {
      categories["Other"].push(repo)
    }
  }

  return Object.fromEntries(
    Object.entries(categories).filter(([, repos]) => repos.length > 0)
  ) as Record<string, GitHubRepo[]>
}

export function getFeaturedRepos(repos: GitHubRepo[]): GitHubRepo[] {
  return [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.forks_count - a.forks_count)
    .slice(0, 6)
}

export function getLanguageStats(repos: GitHubRepo[]): LanguageStats[] {
  const langMap = new Map<string, number>()
  for (const repo of repos) {
    if (repo.language) {
      langMap.set(repo.language, (langMap.get(repo.language) || 0) + 1)
    }
  }
  const total = Array.from(langMap.values()).reduce((a, b) => a + b, 0)
  return Array.from(langMap.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([language, count]) => ({
      language,
      count,
      percentage: Math.round((count / total) * 100),
      color: getLanguageColorSimple(language),
    }))
}

function getLanguageColorSimple(lang: string): string {
  const colors: Record<string, string> = {
    TypeScript: "#3178c6",
    JavaScript: "#f1e05a",
    Python: "#3572A5",
    Java: "#b07219",
    HTML: "#e34c26",
    CSS: "#563d7c",
    "C++": "#f34b7d",
    Dart: "#00B4AB",
    Swift: "#ffac45",
    Kotlin: "#A97BFF",
    Go: "#00ADD8",
    Rust: "#dea584",
    Ruby: "#701516",
    PHP: "#4F5D95",
    Shell: "#89e051",
  }
  return colors[lang] || "#6b7280"
}
