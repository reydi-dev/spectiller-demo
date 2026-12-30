import Link from "next/link"
import { notFound } from "next/navigation"
import { db, Project, Task } from "@/lib/db"
import CreateForm from "../../create-form"

export const dynamic = "force-dynamic"

export default async function ProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const id = Number((await params).id)
  if (!Number.isSafeInteger(id)) notFound()
  const project = db.prepare("SELECT * FROM projects WHERE id = ?").get(id) as Project | undefined
  if (!project) notFound()
  const tasks = db.prepare("SELECT * FROM tasks WHERE project_id = ? ORDER BY id DESC").all(id) as Task[]
  return <>
    <Link href="/">← All projects</Link>
    <h1>{project.name}</h1>
    <a href={project.repository}>{project.repository} ↗</a> · {project.branch}
    <div className="columns">
      <section>
        <h2>Tasks</h2>
        {tasks.map(task => <article className="card" key={task.id}>
          <strong>{task.title}</strong>
          <p>{task.description}</p>
        </article>)}
        {!tasks.length && <p>No tasks yet.</p>}
      </section>
      <CreateForm projectId={id} />
    </div>
  </>
}
