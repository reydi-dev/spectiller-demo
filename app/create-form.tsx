"use client"

import { useRouter } from "next/navigation"
import { FormEvent, useState } from "react"

export default function CreateForm({ projectId }: { projectId?: number }) {
  const router = useRouter()
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")
  const type = projectId ? "task" : "project"

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    setPending(true)
    setError("")
    try {
      const response = await fetch(projectId ? `/api/projects/${projectId}/tasks` : "/api/projects", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await response.json()
      if (!response.ok) {
        setError(data.error)
        return
      }
      form.reset()
      router.refresh()
    } catch {
      setError("Could not save. Check the local server and try again.")
    } finally {
      setPending(false)
    }
  }

  return <form onSubmit={submit}>
    <h2>New {type}</h2>
    {projectId ? <>
      <label>Title<input name="title" required /></label>
      <label>Description<textarea name="description" rows={4} required /></label>
    </> : <>
      <label>Project name<input name="name" required /></label>
      <label>Public GitHub URL<input name="repository" placeholder="https://github.com/owner/repo" required /></label>
    </>}
    {error && <p role="alert">{error}</p>}
    <button disabled={pending}>{pending ? "Saving…" : `Create ${type}`}</button>
  </form>
}
