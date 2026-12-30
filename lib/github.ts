export async function verifyRepository(input: string) {
  const match = input.match(/^https:\/\/github\.com\/([a-z0-9-]+)\/([a-z0-9_.-]+)\/?$/i)
  const repo = match?.[2].replace(/\.git$/i, "")
  if (!match || !repo || repo === "." || repo === "..") {
    return { error: "Enter a GitHub URL like https://github.com/owner/repository." }
  }

  const unavailable = { error: "GitHub verification failed. Check your connection or try again later." }
  try {
    const response = await fetch(`https://api.github.com/repos/${match[1]}/${repo}`, {
      headers: { Accept: "application/vnd.github+json", "User-Agent": "SpecTiller" },
      signal: AbortSignal.timeout(10000),
      cache: "no-store",
    })
    if (response.status === 404) return { error: "Repository not found. Check the URL and make sure it is public." }
    if (!response.ok) return unavailable
    const data = await response.json()
    if (data.private || data.visibility !== "public") return { error: "Choose a public repository." }
    if (typeof data.default_branch !== "string" || !data.default_branch) return unavailable
    return { repository: data.html_url as string, branch: data.default_branch as string }
  } catch {
    return unavailable
  }
}
