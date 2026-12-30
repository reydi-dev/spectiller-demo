import { db } from "@/lib/db"
import { verifyRepository } from "@/lib/github"

export async function GET() {
  return Response.json(db.prepare("SELECT * FROM projects ORDER BY id DESC").all())
}

export async function POST(request: Request) {
  const input = await request.json().catch(() => null)
  const name = typeof input?.name === "string" && input.name.trim()
  if (!name || typeof input.repository !== "string") {
    return Response.json({ error: "Enter a project name and repository URL." }, { status: 400 })
  }
  const result = await verifyRepository(input.repository.trim())
  if ("error" in result) return Response.json(result, { status: 422 })

  const project = db.prepare("INSERT INTO projects (name, repository, branch) VALUES (?, ?, ?)")
    .run(name, result.repository, result.branch)
  return Response.json({ id: Number(project.lastInsertRowid) }, { status: 201 })
}
