import { chromium } from "playwright-core"
import assert from "node:assert/strict"

const browser = await chromium.launch({ channel: "chrome" })
try {
  const page = await browser.newPage()
  await page.goto("http://127.0.0.1:3139/", { waitUntil: "networkidle" })
  const name = page.getByLabel("Project name")
  const url = page.getByLabel("Public GitHub URL")
  const alert = page.getByRole("alert").filter({ hasText: "Enter a GitHub URL" })
  const submit = page.getByRole("button", { name: "Create project" })
  const posts = []
  page.on("request", request => {
    if (request.method() === "POST" && new URL(request.url()).pathname === "/api/projects") {
      posts.push(request.postDataJSON())
    }
  })
  await name.fill("Demo")
  await url.fill("https://example.com/repo")
  await submit.click()
  await alert.waitFor({ timeout: 10000 })
  assert.equal(posts.length, 1)
  await name.fill("Demo 2")
  assert.equal(await alert.isVisible(), true, "Renaming must preserve the URL error")
  await url.fill("https://github.com/reydi-dev/spectiller-demo")
  await alert.waitFor({ state: "hidden", timeout: 2000 })
  assert.equal(await name.inputValue(), "Demo 2")
  assert.equal(await url.inputValue(), "https://github.com/reydi-dev/spectiller-demo")
  assert.equal(posts.length, 1, "Editing must not submit the form")
  await url.fill("https://example.com/repo")
  await submit.click()
  await alert.waitFor({ timeout: 10000 })
  assert.equal(posts.length, 2)
  assert.equal(posts[1].repository, "https://example.com/repo")
  console.log("PASS: field-specific errors, explicit submission and retained values")
} finally {
  await browser.close()
}
