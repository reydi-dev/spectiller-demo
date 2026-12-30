import { mkdirSync } from "node:fs"
import { DatabaseSync } from "node:sqlite"

function openDatabase() {
  mkdirSync("data", { recursive: true })
  const db = new DatabaseSync("data/tasks.sqlite")
  db.exec(`
    CREATE TABLE IF NOT EXISTS projects (
      id INTEGER PRIMARY KEY,
      name TEXT NOT NULL,
      repository TEXT NOT NULL,
      branch TEXT NOT NULL
    );
    CREATE TABLE IF NOT EXISTS tasks (
      id INTEGER PRIMARY KEY,
      project_id INTEGER NOT NULL REFERENCES projects(id),
      title TEXT NOT NULL,
      description TEXT NOT NULL
    );
    CREATE INDEX IF NOT EXISTS tasks_project ON tasks(project_id);
  `)
  return db
}

const local = globalThis as typeof globalThis & { taskDatabase?: DatabaseSync }
export const db = local.taskDatabase ??= openDatabase()

export type Project = { id: number; name: string; repository: string; branch: string }
export type Task = { id: number; title: string; description: string }
