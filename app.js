// =========================================================
// DATOS DE RUTAS CON DIBUJO VECTORIAL (SVG) PERSONALIZADO
// =========================================================
const ROUTES_DATA = {
  "Gamarra": {
    title: "Gamarra",
    sub: "Bus vecinal + Ciclovía Av. Aviación · 28 min",
    summary: "Bus Vecinal + Bici Pública · Llegas en 28 min",
    time: "28 min",
    eta: "Llegada estimada: 12:57 PM",
    effortNow: "18 min activos",
    effortDetail: "1.2 km bici + 400 m a pie",
    effortWeek: "1 hr 45 min",
    cost: "S/ 2.50",
    costDetail: "Bus S/ 2.00 + Bici pública S/ 0.50",
    // Puntos dibujados sobre el plano urbano SVG (600x260)
    mapPoints: [
      { x: 75,  y: 205, label: "Inicio", sub: "Paradero" },
      { x: 245, y: 175, label: "Bus Vecinal", sub: "Av. México" },
      { x: 405, y: 105, label: "Bici Pública", sub: "Ciclovía Aviación" },
      { x: 525, y: 55,  label: "Gamarra", sub: "Destino" }
    ],
    altPoints: [
      { x: 75,  y: 205, label: "Inicio", sub: "Paradero" },
      { x: 260, y: 75,  label: "Ruta Directa", sub: "Sin demora" },
      { x: 525, y: 55,  label: "Gamarra", sub: "Destino" }
    ],
    avenues: ["Av. Aviación", "Av. México", "Jr. Gamarra"],
    schedules: [
      { mode: "🚌 Bus Vecinal A", next: "3 min", freq: "6 min", status: "A tiempo" },
      { mode: "🚲 Bici Pública #14", next: "Ahora", freq: "9 libres", status: "Activo" },
      { mode: "🚆 Línea 1 Gamarra", next: "5 min", freq: "5 min", status: "Concurrido" }
    ],
    legend: ["📍 Inicio", "🚌 Bus Vecinal (10 min)", "🚲 Ciclovía Aviación (8 min)", "🏁 Gamarra"],
    steps: [
      "Camina 2 cuadras al paradero Linda Vista.",
      "Sube al Bus Vecinal A hasta Av. Aviación (10 min).",
      "Toma una Bici Pública y avanza por la ciclovía (8 min).",
      "Deja la bici y camina 1 cuadra hacia Gamarra."
    ]
  },
  "Miraflores": {
    title: "Miraflores",
    sub: "Corredor Azul 301 + Paseo peatonal · 34 min",
    summary: "Corredor Azul directo · Llegas en 34 min",
    time: "34 min",
    eta: "Llegada estimada: 1:03 PM",
    effortNow: "8 min a pie",
    effortDetail: "600 m caminata plana",
    effortWeek: "1 hr 35 min",
    cost: "S/ 2.20",
    costDetail: "Tarifa integrada Corredor Azul",
    mapPoints: [
      { x: 80,  y: 65,  label: "Inicio", sub: "Paradero" },
      { x: 260, y: 120, label: "Corredor Azul", sub: "Av. Arequipa" },
      { x: 410, y: 185, label: "Óvalo", sub: "Bajada" },
      { x: 520, y: 205, label: "Miraflores", sub: "Parque Kennedy" }
    ],
    altPoints: [
      { x: 80,  y: 65,  label: "Inicio", sub: "Paradero" },
      { x: 310, y: 195, label: "Ciclovía", sub: "Vía rápida" },
      { x: 520, y: 205, label: "Miraflores", sub: "Parque Kennedy" }
    ],
    avenues: ["Av. Arequipa", "Av. Pardo", "Óvalo Miraflores"],
    schedules: [
      { mode: "🚌 Corredor Azul 301", next: "4 min", freq: "5 min", status: "A tiempo" },
      { mode: "🚲 Ciclovía Arequipa", next: "Ahora", freq: "Libre", status: "Despejado" }
    ],
    legend: ["📍 Inicio", "🚌 Corredor Azul (26 min)", "🚶 Caminata (4 min)", "🏁 Miraflores"],
    steps: [
      "Camina 4 min al paradero del Corredor Azul.",
      "Viaja en el bus 301 hasta el Óvalo Miraflores.",
      "Camina 2 cuadras hacia el Parque Kennedy."
    ]
  },
  "San Borja": {
    title: "San Borja",
    sub: "Bici Pública por Ciclovía protegida · 20 min",
    summary: "100% Ciclovía segura · Llegas en 20 min",
    time: "20 min",
    eta: "Llegada estimada: 12:49 PM",
    effortNow: "20 min en bici",
    effortDetail: "3.1 km en ciclovía",
    effortWeek: "1 hr 47 min",
    cost: "S/ 1.00",
    costDetail: "Pase Bici Pública 30 min",
    mapPoints: [
      { x: 85,  y: 195, label: "Inicio", sub: "Estación Bici" },
      { x: 300, y: 135, label: "Ciclovía", sub: "Alameda Sur" },
      { x: 515, y: 75,  label: "San Borja", sub: "Est. La Cultura" }
    ],
    altPoints: [
      { x: 85,  y: 195, label: "Inicio", sub: "Estación Bici" },
      { x: 515, y: 75,  label: "San Borja", sub: "Vía directa" }
    ],
    avenues: ["Av. Aviación", "Av. Javier Prado", "Alameda San Borja"],
    schedules: [
      { mode: "🚲 Bici Pública", next: "Ahora", freq: "12 libres", status: "A tiempo" },
      { mode: "🚌 Corredor Rojo", next: "6 min", freq: "7 min", status: "A tiempo" }
    ],
    legend: ["📍 Inicio", "🚲 Ciclovía Aviación (18 min)", "🏁 Estación La Cultura"],
    steps: [
      "Retira tu bici pública en la estación cercana.",
      "Pedalea recto por la ciclovía de Av. Aviación.",
      "Estaciona frente a Estación La Cultura."
    ]
  }
};

let currentDest = "Gamarra";
let isConfirmed = false;
let useAltRoute = false;

// =========================================================
// 1. LOGIN Y PERMISOS DE UBICACIÓN Y VOZ
// =========================================================
document.getElementById("login-form").addEventListener("submit", (e) => {
  e.preventDefault();
  document.getElementById("login-screen").classList.add("hidden");
  document.getElementById("app-shell").classList.remove("hidden");
  document.getElementById("permissions-modal").classList.remove("hidden");
  renderUI();
});

document.getElementById("btn-logout").addEventListener("click", () => {
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("login-screen").classList.remove("hidden");
});

document.getElementById("btn-grant-permissions").addEventListener("click", async () => {
  const msg = document.getElementById("perm-status-msg");
  msg.textContent = "Activando permisos...";

  if ("geolocation" in navigator) {
    navigator.geolocation.getCurrentPosition(() => {}, () => {});
  }
  try {
    if (navigator.mediaDevices?.getUserMedia) {
      const s = await navigator.mediaDevices.getUserMedia({ audio: true });
      s.getTracks().forEach(t => t.stop());
    }
  } catch (e) {}

  msg.textContent = "✔ Ubicación y voz listas";
  setTimeout(() => {
    document.getElementById("permissions-modal").classList.add("hidden");
  }, 500);
});

document.getElementById("btn-skip-permissions").addEventListener("click", () => {
  document.getElementById("permissions-modal").classList.add("hidden");
});

// =========================================================
// 2. CAMBIO DE PANTALLAS
// =========================================================
function switchScreen(screenId) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  document.querySelectorAll(".nav-tab").forEach(t => {
    t.classList.toggle("active", t.dataset.screen === screenId);
  });
  document.getElementById(screenId).classList.add("active");
}

document.querySelectorAll(".nav-tab").forEach(tab => {
  tab.addEventListener("click", () => switchScreen(tab.dataset.screen));
});

// =========================================================
// 3. GENERADOR DE MAPA VECTORIAL DIBUJADO (SVG LIMPIO)
// =========================================================
function buildDrawnMapSVG(route, isLive = false) {
  const pts = useAltRoute ? route.altPoints : route.mapPoints;
  const pathD = pts.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");

  const nodesSVG = pts.map((p, idx) => {
    const isStart = idx === 0;
    const isEnd = idx === pts.length - 1;
    const circleFill = isEnd ? "#111827" : "#155EEF";
    const radius = isStart || isEnd ? 9 : 7;

    return `
      <g>
        ${isStart && isLive ? `<circle cx="${p.x}" cy="${p.y}" r="18" fill="#155EEF" opacity="0.22" />` : ""}
        <circle cx="${p.x}" cy="${p.y}" r="${radius}" fill="${circleFill}" stroke="#FFFFFF" stroke-width="3" />
        <rect x="${p.x - 46}" y="${p.y - 34}" width="92" height="22" rx="6" fill="#FFFFFF" stroke="#C7DAFF" stroke-width="1.2" />
        <text x="${p.x}" y="${p.y - 19}" text-anchor="middle" font-size="10.5" font-weight="700" fill="#111827" font-family="Plus Jakarta Sans, sans-serif">
          ${p.label}
        </text>
      </g>
    `;
  }).join("");

  return `
    <svg viewBox="0 0 600 250" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Mapa ilustrado de la ruta hacia ${route.title}">
      <!-- Fondo azul muy suave -->
      <rect width="600" height="250" fill="#EBF2FF" />

      <!-- Manzanas y calles blancas simuladas -->
      <g stroke="#FFFFFF" stroke-width="12" stroke-linecap="round">
        <line x1="0" y1="65" x2="600" y2="65" />
        <line x1="0" y1="140" x2="600" y2="140" />
        <line x1="0" y1="205" x2="600" y2="205" />
        <line x1="120" y1="0" x2="120" y2="250" />
        <line x1="280" y1="0" x2="280" y2="250" />
        <line x1="450" y1="0" x2="450" y2="250" />
      </g>

      <!-- Nombres de avenidas principales -->
      <text x="18" y="58" font-size="10" font-weight="600" fill="#155EEF" opacity="0.65" font-family="Plus Jakarta Sans, sans-serif">${route.avenues[0]}</text>
      <text x="18" y="133" font-size="10" font-weight="600" fill="#155EEF" opacity="0.65" font-family="Plus Jakarta Sans, sans-serif">${route.avenues[1]}</text>
      <text x="462" y="235" font-size="10" font-weight="600" fill="#155EEF" opacity="0.65" font-family="Plus Jakarta Sans, sans-serif">${route.avenues[2]}</text>

      <!-- Sombra de la ruta -->
      <path d="${pathD}" fill="none" stroke="#FFFFFF" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Línea principal azul de la ruta -->
      <path d="${pathD}" fill="none" stroke="#155EEF" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />

      <!-- Línea punteada blanca interior (indica dirección) -->
      <path d="${pathD}" fill="none" stroke="#FFFFFF" stroke-width="2" stroke-dasharray="6 8" stroke-linecap="round" />

      <!-- Paraderos, inicio y destino -->
      ${nodesSVG}
    </svg>
  `;
}

// =========================================================
// 4. ACTUALIZAR TODA LA INTERFAZ
// =========================================================
function renderUI() {
  const route = ROUTES_DATA[currentDest] || ROUTES_DATA["Gamarra"];

  // Pantalla 2
  document.getElementById("s2-dest-title").textContent = route.title;
  document.getElementById("s2-dest-sub").textContent = route.sub;

  const tbody = document.getElementById("schedule-body");
  tbody.innerHTML = route.schedules.map(s => `
    <tr>
      <td><strong>${s.mode}</strong></td>
      <td>${s.next}</td>
      <td>${s.freq}</td>
      <td><span class="status-dot-pill">${s.status}</span></td>
    </tr>
  `).join("");

  // Pantalla 3
  document.getElementById("s3-dest-name").textContent = route.title;
  document.getElementById("s3-summary").textContent = useAltRoute
    ? "Ruta alterna activa · Evita demora en estación"
    : route.summary;
  document.getElementById("s3-effort-now").textContent = route.effortNow;
  document.getElementById("s3-effort-detail").textContent = route.effortDetail;
  document.getElementById("s3-effort-week").textContent = route.effortWeek;
  document.getElementById("s3-cost").textContent = route.cost;
  document.getElementById("s3-cost-detail").textContent = route.costDetail;
  document.getElementById("s3-map-badge").textContent = route.time;

  // Dibujar mapa en Pantalla 3
  document.getElementById("svg-map-preview").innerHTML = buildDrawnMapSVG(route, false);

  document.getElementById("s3-route-legend").innerHTML = route.legend
    .map(item => `<span class="legend-item">${item}</span>`)
    .join("");

  // Pantalla 1
  document.getElementById("s1-dest-name").textContent = route.title;
  document.getElementById("s1-eta").textContent = route.eta;

  // Dibujar mapa en vivo en Pantalla 1
  document.getElementById("svg-map-live").innerHTML = buildDrawnMapSVG(route, true);

  document.getElementById("s1-steps").innerHTML = route.steps
    .map((st, i) => `<li><span class="step-badge">${i + 1}</span><span>${st}</span></li>`)
    .join("");

  // Barra global
  document.getElementById("global-trip-label").innerHTML = isConfirmed
    ? `✅ Viaje confirmado a <strong>${route.title}</strong>`
    : `Destino: <strong>${route.title}</strong> · Listo para salir`;
}

// Buscador y chips
document.getElementById("btn-search").addEventListener("click", () => {
  const val = document.getElementById("search-input").value.trim();
  if (!val) return;
  const match = Object.keys(ROUTES_DATA).find(k => k.toLowerCase().includes(val.toLowerCase()));
  if (match) {
    currentDest = match;
  } else {
    ROUTES_DATA[val] = {
      ...ROUTES_DATA["Gamarra"],
      title: val,
      mapPoints: [
        { x: 75,  y: 205, label: "Inicio", sub: "Paradero" },
        { x: 290, y: 130, label: "Corredor", sub: "Tramo directo" },
        { x: 525, y: 55,  label: val, sub: "Destino" }
      ],
      legend: ["📍 Inicio", "🚌 Bus Directo", `🏁 ${val}`]
    };
    currentDest = val;
  }
  renderUI();
});

document.querySelectorAll(".chip").forEach(chip => {
  chip.addEventListener("click", () => {
    document.querySelectorAll(".chip").forEach(c => c.classList.remove("active"));
    chip.classList.add("active");
    currentDest = chip.dataset.dest;
    document.getElementById("search-input").value = currentDest;
    renderUI();
  });
});

// =========================================================
// 5. CONFIRMAR, CANCELAR, SOLUCIÓN AUTOMÁTICA Y VOZ
// =========================================================
function confirmTrip() {
  isConfirmed = true;
  renderUI();
  switchScreen("screen-1");
  speak(`Viaje confirmado hacia ${currentDest}. Sigue la línea azul en tu ruta.`);
}

function cancelTrip() {
  isConfirmed = false;
  useAltRoute = false;
  renderUI();
  switchScreen("screen-2");
  speak("Viaje cancelado.");
}

document.getElementById("btn-ir").addEventListener("click", confirmTrip);
document.getElementById("btn-cancelar").addEventListener("click", cancelTrip);
document.getElementById("global-confirm").addEventListener("click", confirmTrip);
document.getElementById("global-cancel").addEventListener("click", cancelTrip);
document.getElementById("btn-s1-cancel").addEventListener("click", cancelTrip);

// Solución automática ante fallo en estación
document.getElementById("btn-accept-fix").addEventListener("click", () => {
  useAltRoute = true;
  document.getElementById("station-alert").innerHTML = `
    <div class="alert-text">
      <span class="pill-black">Listo</span>
      <span>Ruta redibujada automáticamente sin demoras.</span>
    </div>
  `;
  renderUI();
  speak("Ruta actualizada para evitar la estación con demora.");
});

document.getElementById("btn-close-alert").addEventListener("click", () => {
  document.getElementById("station-alert").classList.add("hidden");
});

// Voz (Real con Web Speech API + simulación rápida)
function speak(text) {
  document.getElementById("voice-status").textContent = `🔊 ${text}`;
  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = "es-PE";
    window.speechSynthesis.speak(u);
  }
}

document.getElementById("btn-voice").addEventListener("click", () => {
  const route = ROUTES_DATA[currentDest];
  speak(`Vas hacia ${route.title}. Primer paso: ${route.steps[0]}`);
});

document.querySelectorAll(".v-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    const route = ROUTES_DATA[currentDest];
    if (btn.dataset.q === "fallo") {
      speak("Hay una demora en Estación Central, puedes aceptar la ruta alterna arriba.");
    } else {
      speak(`Siguiente paso hacia ${route.title}: ${route.steps[0]}`);
    }
  });
});