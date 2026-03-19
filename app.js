import SunCalc from "https://cdn.skypack.dev/suncalc@1.9.0";

const detectLocationBtn = document.getElementById("detect-location-btn");
const searchLocationBtn = document.getElementById("search-location-btn");
const locationInput = document.getElementById("location-input");
const hijriRegionSelect = document.getElementById("hijri-region-select");
const statusText = document.getElementById("status-text");
const locationLabel = document.getElementById("location-label");
const weatherNowContent = document.getElementById("weather-now-content");
const outfitContent = document.getElementById("outfit-content");
const forecastContent = document.getElementById("forecast-content");
const moonContent = document.getElementById("moon-content");
const moonPhaseChip = document.getElementById("moon-phase-chip");
const openSkyGraphBtn = document.getElementById("open-sky-graph-btn");
const skyDialog = document.getElementById("sky-dialog");
const closeSkyDialogBtn = document.getElementById("close-sky-dialog-btn");
const skyCanvas = document.getElementById("sky-canvas");
const globeCanvas = document.getElementById("globe-canvas");
const phaseGuideDialog = document.getElementById("phase-guide-dialog");
const closePhaseGuideBtn = document.getElementById("close-phase-guide-btn");
const phaseGuideContent = document.getElementById("phase-guide-content");

const weatherCodeMap = {
  0: "Clear sky",
  1: "Mainly clear",
  2: "Partly cloudy",
  3: "Overcast",
  45: "Fog",
  48: "Rime fog",
  51: "Light drizzle",
  53: "Drizzle",
  55: "Dense drizzle",
  56: "Light freezing drizzle",
  57: "Freezing drizzle",
  61: "Slight rain",
  63: "Rain",
  65: "Heavy rain",
  66: "Freezing rain",
  67: "Heavy freezing rain",
  71: "Light snow",
  73: "Snow",
  75: "Heavy snow",
  77: "Snow grains",
  80: "Rain showers",
  81: "Rain showers",
  82: "Violent rain showers",
  85: "Snow showers",
  86: "Heavy snow showers",
  95: "Thunderstorm",
  96: "Storm with hail",
  99: "Strong hail storm",
};

const weatherIconMap = {
  clear: "☀️",
  cloud: "☁️",
  fog: "🌫️",
  drizzle: "🌦️",
  rain: "🌧️",
  snow: "❄️",
  storm: "⛈️",
  unknown: "🌡️",
};

const moonPhaseGuide = [
  {
    name: "New Moon",
    icon: "🌑",
    explanation:
      "The moon is between Earth and the sun, so the lit side faces away from us. It is very hard or impossible to see.",
  },
  {
    name: "Waxing Crescent",
    icon: "🌒",
    explanation:
      "A thin crescent appears and grows each evening after sunset. This is often the first visible sign of a new lunar month.",
  },
  {
    name: "First Quarter",
    icon: "🌓",
    explanation:
      "About half the moon is lit. It rises around midday and is visible in the afternoon/evening sky.",
  },
  {
    name: "Waxing Gibbous",
    icon: "🌔",
    explanation:
      "More than half is lit and getting brighter each night, leading up to full moon.",
  },
  {
    name: "Full Moon",
    icon: "🌕",
    explanation:
      "The entire face appears lit from Earth. It rises near sunset and stays visible most of the night.",
  },
  {
    name: "Waning Gibbous",
    icon: "🌖",
    explanation:
      "After full moon, the lit area starts shrinking. It is often visible late at night and early morning.",
  },
  {
    name: "Last Quarter",
    icon: "🌗",
    explanation:
      "Half the moon is lit again, now on the opposite side compared with first quarter.",
  },
  {
    name: "Waning Crescent",
    icon: "🌘",
    explanation:
      "A thin crescent remains before new moon. Best seen before sunrise in the early morning.",
  },
];

let currentGeo = null;
let currentPlaceName = "";
let currentMoonData = null;
let currentTimeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
let currentReferenceDate = null;

const hijriProfiles = {
  global: {
    label: "Global astronomical",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
  saudi: {
    label: "Saudi Arabia (Umm al-Qura style)",
    minMoonAgeHours: 12,
    minMoonAltitudeDeg: 4,
    useAstronomicalForOfficial: true,
  },
  uae: {
    label: "UAE official tendency",
    minMoonAgeHours: 16,
    minMoonAltitudeDeg: 6,
    useAstronomicalForOfficial: false,
  },
  egypt: {
    label: "Egypt official tendency",
    minMoonAgeHours: 16,
    minMoonAltitudeDeg: 6,
    useAstronomicalForOfficial: false,
  },
  pakistan: {
    label: "Pakistan sighting tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 8,
    useAstronomicalForOfficial: false,
  },
  india: {
    label: "India regional sighting tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 8,
    useAstronomicalForOfficial: false,
  },
  qatar: {
    label: "Qatar official tendency",
    minMoonAgeHours: 16,
    minMoonAltitudeDeg: 6,
    useAstronomicalForOfficial: false,
  },
  kuwait: {
    label: "Kuwait official tendency",
    minMoonAgeHours: 16,
    minMoonAltitudeDeg: 6,
    useAstronomicalForOfficial: false,
  },
  bahrain: {
    label: "Bahrain official tendency",
    minMoonAgeHours: 16,
    minMoonAltitudeDeg: 6,
    useAstronomicalForOfficial: false,
  },
  oman: {
    label: "Oman official tendency",
    minMoonAgeHours: 17,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
  jordan: {
    label: "Jordan official tendency",
    minMoonAgeHours: 16,
    minMoonAltitudeDeg: 6,
    useAstronomicalForOfficial: false,
  },
  morocco: {
    label: "Morocco local sighting tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 8,
    useAstronomicalForOfficial: false,
  },
  turkiye: {
    label: "Turkiye official tendency",
    minMoonAgeHours: 15,
    minMoonAltitudeDeg: 5,
    useAstronomicalForOfficial: false,
  },
  indonesia: {
    label: "Indonesia regional sighting tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
  malaysia: {
    label: "Malaysia regional sighting tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
  canada: {
    label: "Canada community tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
  uk: {
    label: "United Kingdom community tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
  usa: {
    label: "United States community tendency",
    minMoonAgeHours: 18,
    minMoonAltitudeDeg: 7,
    useAstronomicalForOfficial: false,
  },
};

function setStatus(message, isError = false) {
  statusText.textContent = message;
  statusText.style.color = isError ? "var(--danger)" : "var(--muted)";
}

function formatTime(dateObj, timeZone = currentTimeZone) {
  return new Intl.DateTimeFormat([], {
    hour: "2-digit",
    minute: "2-digit",
    timeZone,
  }).format(dateObj);
}

function formatDay(dateStr) {
  const d = new Date(`${dateStr}T00:00:00`);
  return d.toLocaleDateString([], { weekday: "short", month: "short", day: "numeric" });
}

function dateFromYmdLocal(ymd) {
  const [yearStr, monthStr, dayStr] = ymd.split("-");
  const year = Number(yearStr);
  const month = Number(monthStr);
  const day = Number(dayStr);
  if (!year || !month || !day) {
    return new Date();
  }
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function directionFromDegrees(deg) {
  const dirs = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];
  const idx = Math.round(((deg % 360) / 45)) % 8;
  return dirs[idx];
}

function weatherIconForCode(code) {
  if (code === 0 || code === 1) return weatherIconMap.clear;
  if (code === 2 || code === 3) return weatherIconMap.cloud;
  if (code === 45 || code === 48) return weatherIconMap.fog;
  if (code >= 51 && code <= 57) return weatherIconMap.drizzle;
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) return weatherIconMap.rain;
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return weatherIconMap.snow;
  if (code >= 95) return weatherIconMap.storm;
  return weatherIconMap.unknown;
}

async function geocodeLocation(query) {
  const url =
    "https://geocoding-api.open-meteo.com/v1/search?count=1&name=" +
    encodeURIComponent(query);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Could not search location.");
  }
  const data = await res.json();
  if (!data.results || !data.results.length) {
    throw new Error("No location found. Try a nearby city.");
  }
  const item = data.results[0];
  const labelParts = [item.name, item.admin1, item.country].filter(Boolean);
  return {
    latitude: item.latitude,
    longitude: item.longitude,
    name: labelParts.join(", "),
  };
}

async function reverseGeocode(lat, lon) {
  const url =
    "https://geocoding-api.open-meteo.com/v1/reverse?count=1&latitude=" +
    lat +
    "&longitude=" +
    lon;
  const res = await fetch(url);
  if (!res.ok) {
    return `${lat.toFixed(3)}, ${lon.toFixed(3)}`;
  }
  const data = await res.json();
  const item = data.results && data.results[0];
  if (!item) {
    return `${lat.toFixed(3)}, ${lon.toFixed(3)}`;
  }
  return [item.name, item.admin1, item.country].filter(Boolean).join(", ");
}

async function fetchWeather(lat, lon) {
  const params = new URLSearchParams({
    latitude: lat.toString(),
    longitude: lon.toString(),
    daily:
      "weathercode,temperature_2m_max,temperature_2m_min,wind_speed_10m_max,wind_gusts_10m_max,precipitation_probability_max,snowfall_sum,precipitation_sum",
    current:
      "temperature_2m,relative_humidity_2m,weathercode,wind_speed_10m,wind_gusts_10m,wind_direction_10m,precipitation",
    forecast_days: "7",
    timezone: "auto",
    wind_speed_unit: "kmh",
  });

  const url = `https://api.open-meteo.com/v1/forecast?${params.toString()}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Weather service unavailable.");
  }
  return res.json();
}

function moonPhaseName(phase) {
  if (phase < 0.03 || phase > 0.97) return "New Moon";
  if (phase < 0.22) return "Waxing Crescent";
  if (phase < 0.28) return "First Quarter";
  if (phase < 0.47) return "Waxing Gibbous";
  if (phase < 0.53) return "Full Moon";
  if (phase < 0.72) return "Waning Gibbous";
  if (phase < 0.78) return "Last Quarter";
  return "Waning Crescent";
}

function buildOutfitRecommendation(current, dailyToday) {
  const lines = [];
  const temp = current.temperature_2m;
  const wind = current.wind_speed_10m;
  const gust = current.wind_gusts_10m;
  const rainProb = dailyToday.precipitation_probability_max;
  const snow = dailyToday.snowfall_sum;

  if (temp <= 2) {
    lines.push("Thermal base layer + insulated mid-layer + heavy windproof/waterproof coat.");
    lines.push("Wear insulated pants and warm wool socks.");
  } else if (temp <= 10) {
    lines.push("Long-sleeve base + warm sweater/fleece + weather-resistant jacket.");
    lines.push("Use closed, water-resistant footwear.");
  } else if (temp <= 18) {
    lines.push("Light layers: breathable shirt with a medium jacket for wind shifts.");
  } else if (temp <= 28) {
    lines.push("Breathable top and comfortable pants/jeans; keep a light outer layer for evening wind.");
  } else {
    lines.push("Light, breathable clothing (moisture-wicking fabric), avoid heavy layers.");
  }

  if (wind >= 35 || gust >= 50) {
    lines.push("High wind alert: prioritize a windproof outer shell and secure accessories.");
  } else if (wind >= 20) {
    lines.push("Moderate wind: a wind-resistant jacket is recommended.");
  }

  if (rainProb >= 60 || current.precipitation > 0.2) {
    lines.push("Carry a compact umbrella and choose a waterproof outer layer.");
  } else if (rainProb >= 30) {
    lines.push("Pack a light rain shell in case showers develop.");
  }

  if (snow >= 0.5) {
    lines.push("Snow possible: wear insulated, non-slip boots and gloves.");
  }

  if (temp <= 8 && wind >= 20) {
    lines.push("Wind chill may feel much colder; add a beanie and scarf.");
  }

  if (temp >= 26) {
    lines.push("Use sunglasses and stay hydrated; consider a cap in direct sun.");
  }

  return lines;
}

function computeMoonData(lat, lon, referenceDate = null) {
  const now = new Date();
  const baseDate = referenceDate || now;
  const moonIll = SunCalc.getMoonIllumination(now);
  const moonTimes = SunCalc.getMoonTimes(baseDate, lat, lon, true);
  const moonPos = SunCalc.getMoonPosition(now, lat, lon);
  const sunTimes = SunCalc.getTimes(baseDate, lat, lon);
  const sunset = sunTimes.sunset;
  const sunrise = sunTimes.sunrise;

  const moonAtSunset = SunCalc.getMoonPosition(sunset, lat, lon);
  const ageHours = moonIll.phase * 29.530588853 * 24;
  const astroNewMoon = moonIll.phase < 0.03 || moonIll.phase > 0.97;
  const defaultProfile = hijriProfiles[hijriRegionSelect.value] || hijriProfiles.global;
  const altitudeDegAtSunset = (moonAtSunset.altitude * 180) / Math.PI;
  const likelySighted =
    ageHours >= defaultProfile.minMoonAgeHours &&
    altitudeDegAtSunset >= defaultProfile.minMoonAltitudeDeg &&
    moonIll.fraction > 0.01;
  const officialStarted = defaultProfile.useAstronomicalForOfficial ? astroNewMoon || likelySighted : likelySighted;

  return {
    now,
    phase: moonIll.phase,
    phaseName: moonPhaseName(moonIll.phase),
    illuminationPct: Math.round(moonIll.fraction * 100),
    rise: moonTimes.rise || null,
    set: moonTimes.set || null,
    sunrise: sunrise || null,
    sunset: sunset || null,
    azimuthDeg: (moonPos.azimuth * 180) / Math.PI + 180,
    altitudeDeg: (moonPos.altitude * 180) / Math.PI,
    astroNewMoon,
    likelySighted,
    officialStarted,
    regionLabel: defaultProfile.label,
    altitudeDegAtSunset,
    ageHours,
  };
}

function renderWeather(weatherData) {
  const c = weatherData.current;
  const d = weatherData.daily;
  const today = {
    precipitation_probability_max: d.precipitation_probability_max[0],
    snowfall_sum: d.snowfall_sum[0],
  };

  const condition = weatherCodeMap[c.weathercode] || "Unknown";
  const conditionIcon = weatherIconForCode(c.weathercode);
  const todayPrecipProb = d.precipitation_probability_max[0];
  const todaySnow = d.snowfall_sum[0];
  const precipType = todaySnow > 0.1 || (c.temperature_2m <= 1 && c.weathercode >= 71 && c.weathercode <= 86) ? "Snow" : "Rain";
  weatherNowContent.classList.remove("placeholder");
  weatherNowContent.innerHTML = `
    <div class="metric-grid">
      <div class="metric"><span class="label">🌤️ Condition</span><span class="value">${conditionIcon} ${condition}</span></div>
      <div class="metric"><span class="label">🌡️ Temperature</span><span class="value">${Math.round(c.temperature_2m)}°C</span></div>
      <div class="metric"><span class="label">💨 Wind</span><span class="value">${Math.round(c.wind_speed_10m)} km/h ${directionFromDegrees(c.wind_direction_10m)}</span></div>
      <div class="metric"><span class="label">🌬️ Gusts</span><span class="value">${Math.round(c.wind_gusts_10m)} km/h</span></div>
      <div class="metric"><span class="label">💧 Humidity</span><span class="value">${c.relative_humidity_2m}%</span></div>
      <div class="metric"><span class="label">🌧️/❄️ ${precipType} amount</span><span class="value">${c.precipitation.toFixed(1)} mm</span></div>
      <div class="metric"><span class="label">🎯 Precip probability</span><span class="value">${todayPrecipProb}% today</span></div>
    </div>
  `;

  const outfit = buildOutfitRecommendation(c, today);
  outfitContent.classList.remove("placeholder");
  outfitContent.innerHTML = `<ul class="outfit-list">${outfit.map((line) => `<li>${line}</li>`).join("")}</ul>`;

  forecastContent.innerHTML = "";
  for (let i = 0; i < d.time.length; i += 1) {
    const dayCard = document.createElement("article");
    dayCard.className = "day-card";
    const icon = weatherIconForCode(d.weathercode[i]);
    dayCard.innerHTML = `
      <div class="day-head">
        <h4>${formatDay(d.time[i])}</h4>
        <span class="weather-icon">${icon}</span>
      </div>
      <p class="day-item">${weatherCodeMap[d.weathercode[i]] || "Weather update"}</p>
      <p class="day-item">Temp: ${Math.round(d.temperature_2m_min[i])}° / ${Math.round(d.temperature_2m_max[i])}°C</p>
      <p class="day-item">Wind max: ${Math.round(d.wind_speed_10m_max[i])} km/h</p>
      <p class="day-item">Gusts: ${Math.round(d.wind_gusts_10m_max[i])} km/h</p>
      <p class="day-item">Rain chance: ${d.precipitation_probability_max[i]}%</p>
      <p class="day-item">Snow: ${d.snowfall_sum[i].toFixed(1)} mm</p>
    `;
    forecastContent.appendChild(dayCard);
  }
}

function renderMoon(moonData) {
  moonPhaseChip.textContent = `🌙 ${moonData.phaseName}`;
  moonContent.classList.remove("placeholder");

  const statusClass = moonData.officialStarted ? "good" : "warn";
  const statusLabel = moonData.officialStarted
    ? "Likely started for selected region profile."
    : "Not likely started yet for selected region profile.";

  const astroLabel = moonData.astroNewMoon
    ? "Astronomical new moon window is active."
    : `Moon age is ${moonData.ageHours.toFixed(1)} hours since last conjunction reference window.`;

  moonContent.innerHTML = `
    <div class="moon-status ${statusClass}">
      <strong>New Moon Indicator</strong>
      <p>${statusLabel}</p>
      <p>${astroLabel}</p>
      <p>Region profile: ${moonData.regionLabel}</p>
      <p>Sunset altitude check: ${moonData.altitudeDegAtSunset.toFixed(1)}°</p>
    </div>
    <div class="metric-grid">
      <div class="metric"><span class="label">🌙 Phase</span><span class="value">${moonData.phaseName}</span></div>
      <div class="metric"><span class="label">✨ Illumination</span><span class="value">${moonData.illuminationPct}%</span></div>
      <div class="metric"><span class="label">🌅 Sunrise</span><span class="value">${moonData.sunrise ? formatTime(moonData.sunrise) : "Unavailable"}</span></div>
      <div class="metric"><span class="label">🌇 Sunset</span><span class="value">${moonData.sunset ? formatTime(moonData.sunset) : "Unavailable"}</span></div>
      <div class="metric"><span class="label">🌄 Moonrise</span><span class="value">${moonData.rise ? formatTime(moonData.rise) : "No rise today"}</span></div>
      <div class="metric"><span class="label">🌇 Moonset</span><span class="value">${moonData.set ? formatTime(moonData.set) : "No set today"}</span></div>
      <div class="metric"><span class="label">🧭 Current azimuth</span><span class="value">${moonData.azimuthDeg.toFixed(0)}°</span></div>
      <div class="metric"><span class="label">📡 Current altitude</span><span class="value">${moonData.altitudeDeg.toFixed(1)}°</span></div>
    </div>
    <p class="dialog-footnote">
      Azimuth is the compass direction (0°=North, 90°=East, 180°=South, 270°=West) and altitude is height above the horizon; for sighting, check shortly after sunset toward the azimuth direction where a low positive altitude (roughly 5°-20°) means the moon sits just above the horizon.
    </p>
    <p class="dialog-footnote">Times shown in local timezone for selected place: ${currentTimeZone}</p>
  `;
}

function renderPhaseGuide() {
  phaseGuideContent.innerHTML = moonPhaseGuide
    .map(
      (phase) => `
      <article class="phase-item">
        <h4>${phase.icon} ${phase.name}</h4>
        <p>${phase.explanation}</p>
      </article>
    `
    )
    .join("");
}

function drawGlobeView(lat, lon, moonData) {
  const ctx = globeCanvas.getContext("2d");
  const w = globeCanvas.width;
  const h = globeCanvas.height;
  const cx = w * 0.52;
  const cy = h * 0.62;
  const r = Math.min(w, h) * 0.36;

  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = "#061126";
  ctx.fillRect(0, 0, w, h);

  ctx.fillStyle = "#96b8ff";
  ctx.font = "600 14px Manrope";
  ctx.fillText("City-centered globe view", 16, 24);

  ctx.beginPath();
  ctx.arc(cx, cy, r, 0, Math.PI * 2);
  ctx.fillStyle = "#123262";
  ctx.fill();
  ctx.strokeStyle = "rgba(142,179,255,0.7)";
  ctx.lineWidth = 2;
  ctx.stroke();

  const cityX = cx;
  const cityY = cy - (lat / 90) * (r * 0.85);

  ctx.fillStyle = "#7bf0d6";
  ctx.beginPath();
  ctx.arc(cityX, cityY, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#e8f1ff";
  ctx.font = "12px Manrope";
  ctx.fillText("Current city", cityX + 8, cityY - 8);

  const azimuthRad = ((moonData.azimuthDeg - 180) * Math.PI) / 180;
  const altitudeLift = Math.max(22, ((moonData.altitudeDeg + 20) / 110) * 120);
  const mX = cityX + Math.sin(azimuthRad) * 70;
  const mY = cityY - altitudeLift;

  ctx.beginPath();
  ctx.moveTo(cityX, cityY);
  ctx.lineTo(mX, mY);
  ctx.strokeStyle = "rgba(123,240,214,0.6)";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(mX, mY, 8, 0, Math.PI * 2);
  ctx.fillStyle = "#f5f7ff";
  ctx.fill();
  ctx.strokeStyle = "#99bfff";
  ctx.stroke();

  ctx.fillStyle = "#d8e4ff";
  ctx.font = "12px Manrope";
  ctx.fillText(`Azimuth ${moonData.azimuthDeg.toFixed(0)}°`, 16, h - 28);
  ctx.fillText(`Altitude ${moonData.altitudeDeg.toFixed(1)}°`, 16, h - 12);
  ctx.fillText("Moon shown above city based on current local sky angle", 220, h - 12);
}

function renderGlobe() {
  if (!currentGeo || !currentMoonData) return;
  drawGlobeView(currentGeo.lat, currentGeo.lon, currentMoonData);
}

function drawSkyPath(lat, lon) {
  const ctx = skyCanvas.getContext("2d");
  const w = skyCanvas.width;
  const h = skyCanvas.height;
  ctx.clearRect(0, 0, w, h);

  ctx.fillStyle = "#0c162b";
  ctx.fillRect(0, 0, w, h);

  ctx.strokeStyle = "rgba(255,255,255,0.1)";
  ctx.lineWidth = 1;
  for (let i = 0; i <= 6; i += 1) {
    const y = 30 + ((h - 60) * i) / 6;
    ctx.beginPath();
    ctx.moveTo(40, y);
    ctx.lineTo(w - 20, y);
    ctx.stroke();
  }
  for (let i = 0; i <= 6; i += 1) {
    const x = 40 + ((w - 60) * i) / 6;
    ctx.beginPath();
    ctx.moveTo(x, 20);
    ctx.lineTo(x, h - 30);
    ctx.stroke();
  }

  ctx.strokeStyle = "#8ad6ff";
  ctx.lineWidth = 2.2;
  ctx.beginPath();

  let firstPoint = true;
  let maxAlt = -90;
  let maxX = 0;
  let maxY = 0;
  const now = new Date();

  for (let hour = 0; hour <= 24; hour += 0.25) {
    const t = new Date(now);
    t.setHours(0, 0, 0, 0);
    t.setMinutes(hour * 60);
    const pos = SunCalc.getMoonPosition(t, lat, lon);
    const altDeg = (pos.altitude * 180) / Math.PI;

    const x = 40 + ((w - 60) * hour) / 24;
    const y = 20 + ((h - 50) * (90 - Math.max(-10, Math.min(90, altDeg)))) / 100;

    if (firstPoint) {
      ctx.moveTo(x, y);
      firstPoint = false;
    } else {
      ctx.lineTo(x, y);
    }

    if (altDeg > maxAlt) {
      maxAlt = altDeg;
      maxX = x;
      maxY = y;
    }
  }
  ctx.stroke();

  ctx.fillStyle = "#82f6d5";
  ctx.beginPath();
  ctx.arc(maxX, maxY, 5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = "#dce8ff";
  ctx.font = "12px Manrope";
  ctx.fillText(`Peak altitude: ${maxAlt.toFixed(1)}°`, Math.max(40, maxX - 65), maxY - 10);
  ctx.fillText("Time (0-24h)", w - 110, h - 8);
  ctx.fillText("Altitude", 5, 15);
}

async function loadAllForLocation(lat, lon, label) {
  currentGeo = { lat, lon };
  currentPlaceName = label;
  locationLabel.textContent = label;
  setStatus("Loading weather and moon data...");

  try {
    const weather = await fetchWeather(lat, lon);
    currentTimeZone = weather.timezone || currentTimeZone;
    renderWeather(weather);
    currentReferenceDate = weather?.daily?.time?.[0] ? dateFromYmdLocal(weather.daily.time[0]) : null;
    const moon = computeMoonData(lat, lon, currentReferenceDate);
    currentMoonData = moon;
    renderMoon(moon);
    drawSkyPath(lat, lon);
    renderGlobe();
    openSkyGraphBtn.disabled = false;
    setStatus("Updated successfully.");
  } catch (error) {
    setStatus(error.message || "Unable to load data.", true);
  }
}

detectLocationBtn.addEventListener("click", async () => {
  if (!navigator.geolocation) {
    setStatus("Geolocation is not supported in this browser.", true);
    return;
  }

  setStatus("Detecting your location...");
  navigator.geolocation.getCurrentPosition(
    async (position) => {
      const lat = position.coords.latitude;
      const lon = position.coords.longitude;
      const label = await reverseGeocode(lat, lon);
      await loadAllForLocation(lat, lon, label);
    },
    () => {
      setStatus("Location permission denied. Use manual search.", true);
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
});

searchLocationBtn.addEventListener("click", async () => {
  const query = locationInput.value.trim();
  if (!query) {
    setStatus("Enter a city or address first.", true);
    return;
  }
  setStatus("Searching location...");
  try {
    const result = await geocodeLocation(query);
    await loadAllForLocation(result.latitude, result.longitude, result.name);
  } catch (error) {
    setStatus(error.message || "Search failed.", true);
  }
});

locationInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    searchLocationBtn.click();
  }
});

openSkyGraphBtn.addEventListener("click", () => {
  if (!currentGeo) {
    return;
  }
  drawSkyPath(currentGeo.lat, currentGeo.lon);
  skyDialog.showModal();
});

closeSkyDialogBtn.addEventListener("click", () => {
  skyDialog.close();
});

moonPhaseChip.addEventListener("click", () => {
  renderPhaseGuide();
  phaseGuideDialog.showModal();
});

moonPhaseChip.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    renderPhaseGuide();
    phaseGuideDialog.showModal();
  }
});

closePhaseGuideBtn.addEventListener("click", () => {
  phaseGuideDialog.close();
});

hijriRegionSelect.addEventListener("change", () => {
  if (!currentGeo) {
    return;
  }
  const moon = computeMoonData(currentGeo.lat, currentGeo.lon, currentReferenceDate);
  currentMoonData = moon;
  renderMoon(moon);
  renderGlobe();
  setStatus(`Hijri profile changed to ${moon.regionLabel}.`);
});

if (window.innerWidth < 760) {
  setStatus("Tap 'Use current location' to begin.");
} else {
  setStatus("Use location detection or search to load your dashboard.");
}
