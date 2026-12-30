"use client"

import { useState } from "react"

const cities = {
  Tehran: { temperature: 20, condition: "Sunny", forecast: [24, 18, 15] },
  London: { temperature: 10, condition: "Cloudy", forecast: [12, 8, 5] },
  Montreal: { temperature: -5, condition: "Snow", forecast: [-10, 0, 5] },
}

export default function Weather() {
  const [city, setCity] = useState<keyof typeof cities>("Tehran")
  const [unit, setUnit] = useState("C")
  const weather = cities[city]
  const format = (celsius: number) =>
    `${unit === "C" ? celsius : Math.round(celsius * 9 / 5 + 32)}°${unit}`

  return <main>
    <header>
      <strong>Daybreak</strong>
      <label>City
        <select value={city} onChange={event => setCity(event.target.value as keyof typeof cities)}>
          {Object.keys(cities).map(name => <option key={name}>{name}</option>)}
        </select>
      </label>
    </header>
    <section>
      <div className="controls">
        <h1>{city}</h1>
        <div aria-label="Temperature unit" role="group">
          {["C", "F"].map(value => <button key={value} aria-pressed={unit === value}
            onClick={() => setUnit(value)}>°{value}</button>)}
        </div>
      </div>
      <p>{weather.condition}</p>
      <output aria-label="Current temperature">{format(weather.temperature)}</output>
      <h2>3-day forecast</h2>
      <ul>
        {weather.forecast.map((temperature, index) => <li key={index}>
          {["Tomorrow", "Day 2", "Day 3"][index]}
          <b>{format(temperature)}</b>
        </li>)}
      </ul>
    </section>
    <footer>Sample weather data</footer>
  </main>
}
