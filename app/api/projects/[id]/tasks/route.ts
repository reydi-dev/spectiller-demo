import { db } from "@/lib/db"

type Context = { params: Promise<{ id: string }> }

async function projectId(context: Context) {
  const id = Number((await context.params).id)
  if (Number.isSafeInteger(id) && db.prepare("SELECT id FROM projects WHERE id = ?").get(id)) return id
}

function missingProject() {
  return Response.json({ error: "Project not found." }, { status: 404 })
}

export async function GET(_: Request, context: Context) {
  const id = await projectId(context)
  if (!id) return missingProject()
  return Response.json(db.prepare("SELECT * FROM tasks WHERE project_id = ? ORDER BY id DESC").all(id))
}

export async function POST(request: Request, context: Context) {
  const id = await projectId(context)
  if (!id) return missingProject()
  const input = await request.json().catch(() => null)
  const title = typeof input?.title === "string" && input.title.trim()
  const description = typeof input?.description === "string" && input.description.trim()
  if (!title || !description) {
    return Response.json({ error: "Enter a task title and description." }, { status: 400 })
  }
  const task = db.prepare("INSERT INTO tasks (project_id, title, description) VALUES (?, ?, ?)")
    .run(id, title, description)
  return Response.json({ id: Number(task.lastInsertRowid) }, { status: 201 })
}
