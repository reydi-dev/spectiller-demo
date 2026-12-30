import { chromium } from "playwright-core"
import assert from "node:assert/strict"

const browser = await chromium.launch({ channel: "chrome" })
try {
  const page = await browser.newPage()
  await page.goto("http://127.0.0.1:3139/", { waitUntil: "networkidle" })
  const check = async (current, forecast) => {
    assert.equal(await page.locator("output").innerText(), current)
    assert.deepEqual(await page.locator("li b").allTextContents(), forecast)
  }
  await check("20°C", ["24°C", "18°C", "15°C"])
  await page.getByRole("button", { name: "°F" }).click()
  await check("68°F", ["75°F", "64°F", "59°F"])
  await page.getByLabel("City").selectOption("Montreal")
  await check("23°F", ["14°F", "32°F", "41°F"])
  await page.getByRole("button", { name: "°C" }).click()
  await check("-5°C", ["-10°C", "0°C", "5°C"])
  console.log("PASS: forecast units, city change and round trip")
} finally {
  await browser.close()
}
