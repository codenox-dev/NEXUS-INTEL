
"use strict";

// ==========================================
// NEXUS // INTEL
// COMPLETE VISUAL THEME ENGINE
// ==========================================

const themes = {
    matrix: {
        name: "Matrix Green",
        accent: "#36e6a0",
        background: "#050e09",
        panel: "rgba(11, 28, 19, 0.91)",
        panel2: "rgba(7, 20, 13, 0.94)",
        border: "rgba(54, 230, 160, 0.30)",
        text: "#d8f5e4",
        muted: "#789b85",
        glow: "rgba(54, 230, 160, 0.22)"
    },

    cyber: {
        name: "Cyber Blue",
        accent: "#35aaff",
        background: "#080d14",
        panel: "rgba(16, 26, 41, 0.91)",
        panel2: "rgba(12, 20, 32, 0.94)",
        border: "rgba(53, 170, 255, 0.30)",
        text: "#dce8f5",
        muted: "#8298b3",
        glow: "rgba(53, 170, 255, 0.22)"
    },

    crimson: {
        name: "Crimson Red",
        accent: "#ff526b",
        background: "#13070b",
        panel: "rgba(37, 16, 24, 0.93)",
        panel2: "rgba(25, 11, 17, 0.95)",
        border: "rgba(255, 82, 107, 0.30)",
        text: "#ffe2e7",
        muted: "#b38a96",
        glow: "rgba(255, 82, 107, 0.22)"
    },

    purple: {
        name: "Neon Purple",
        accent: "#bd75ff",
        background: "#10091a",
        panel: "rgba(29, 18, 48, 0.93)",
        panel2: "rgba(20, 13, 34, 0.95)",
        border: "rgba(189, 117, 255, 0.30)",
        text: "#eee2ff",
        muted: "#a28ab9",
        glow: "rgba(189, 117, 255, 0.22)"
    },

    amber: {
        name: "Amber",
        accent: "#ffb547",
        background: "#130e06",
        panel: "rgba(36, 27, 13, 0.93)",
        panel2: "rgba(25, 19, 6, 0.95)",
        border: "rgba(255, 181, 71, 0.30)",
        text: "#fff0d6",
        muted: "#b5a17e",
        glow: "rgba(255, 181, 71, 0.22)"
    }
};


// ==========================================
// INJECT THEME PANEL STYLES
// ==========================================

const themeStyles = document.createElement("style");

themeStyles.textContent = `
    body {
        transition: color .3s ease;
    }

    #nexus-background {
        position: fixed;
        inset: 0;
        width: 100%;
        height: 100%;
        z-index: -1;
        pointer-events: none;
        opacity: .9;
    }

    .theme-toggle {
        margin-left: 15px;
        padding: 8px 12px;
        color: var(--blue);
        background: var(--panel);
        border: 1px solid var(--border);
        cursor: pointer;
        font-family: Consolas, monospace;
        font-size: 10px;
        letter-spacing: 1px;
    }

    .theme-toggle:hover {
        background: var(--panel2);
        box-shadow: 0 0 12px var(--glow);
    }

    #theme-panel {
        position: fixed;
        top: 75px;
        right: 20px;
        width: 300px;
        max-height: calc(100vh - 95px);
        overflow-y: auto;
        padding: 20px;
        background: var(--panel);
        border: 1px solid var(--blue);
        border-radius: 7px;
        box-shadow: 0 10px 35px #0009;
        z-index: 30;
        display: none;
        color: var(--text);
        backdrop-filter: blur(18px);
    }

    #theme-panel.open {
        display: block;
        animation: nexusPanelIn .2s ease;
    }

    @keyframes nexusPanelIn {
        from { opacity: 0; transform: translateY(-8px); }
        to { opacity: 1; transform: translateY(0); }
    }

    #theme-panel h3 {
        color: var(--blue);
        font-size: 13px;
        letter-spacing: 2px;
        margin: 0 0 18px;
    }

    .theme-section {
        margin-bottom: 19px;
    }

    .theme-section > label {
        display: block;
        color: var(--muted);
        font-size: 10px;
        letter-spacing: 1px;
        margin-bottom: 10px;
    }

    .theme-options {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 8px;
    }

    .theme-option {
        padding: 10px;
        border: 1px solid var(--border);
        background: var(--panel2);
        color: var(--text);
        cursor: pointer;
        font-family: Consolas, monospace;
        font-size: 10px;
        text-align: left;
    }

    .theme-option:hover,
    .theme-option.selected {
        border-color: var(--blue);
        color: var(--blue);
        box-shadow: inset 2px 0 var(--blue);
    }

    .theme-dot {
        display: inline-block;
        width: 9px;
        height: 9px;
        border-radius: 50%;
        margin-right: 7px;
    }

    .theme-color-input {
        width: 100%;
        height: 38px;
        padding: 3px;
        background: var(--panel2);
        border: 1px solid var(--border);
        cursor: pointer;
    }

    .theme-animation-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        color: var(--text);
        font-size: 11px;
        gap: 10px;
    }

    .theme-animation-row input {
        accent-color: var(--blue);
        width: 17px;
        height: 17px;
        cursor: pointer;
    }

    #theme-close {
        width: 100%;
        margin-top: 8px;
        padding: 10px;
        background: var(--panel2);
        border: 1px solid var(--border);
        color: var(--muted);
        cursor: pointer;
        font-family: Consolas, monospace;
        font-size: 10px;
    }

    #theme-close:hover {
        color: var(--blue);
        border-color: var(--blue);
    }

    .theme-note {
        color: var(--muted);
        font-size: 9px;
        line-height: 1.6;
        margin-top: 9px;
    }

    @media (max-width: 500px) {
        #theme-panel {
            right: 10px;
            width: calc(100% - 20px);
        }

        .theme-toggle {
            margin-left: 5px;
        }
    }
`;

document.head.appendChild(themeStyles);


// ==========================================
// BACKGROUND CANVAS
// ==========================================

const canvas = document.createElement("canvas");
canvas.id = "nexus-background";

document.body.prepend(canvas);

const ctx = canvas.getContext("2d");

let particles = [];
let animationEnabled = true;
let animationFrame = null;
let currentAccent = themes.cyber.accent;

let globeRotation = 0;

let globeEnabled = true;
let networkEnabled = true;
let gridEnabled = true;

let particleCount = 65;
let animationSpeed = 1;

const TAU = Math.PI * 2;


// ==========================================
// CANVAS RESIZE
// ==========================================

function resizeCanvas() {
    const pixelRatio = Math.min(
        window.devicePixelRatio || 1,
        2
    );

    const width = window.innerWidth;
    const height = window.innerHeight;

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;

    canvas.style.width = width + "px";
    canvas.style.height = height + "px";

    ctx.setTransform(
        pixelRatio,
        0,
        0,
        pixelRatio,
        0,
        0
    );

    particles = [];

    const count = Math.min(
        particleCount,
        Math.floor((width * height) / 15000)
    );

    for (let i = 0; i < count; i++) {
        particles.push({
            x: Math.random() * width,
            y: Math.random() * height,
            vx: (Math.random() - 0.5) * 0.4,
            vy: (Math.random() - 0.5) * 0.4,
            radius: Math.random() * 1.5 + 0.5
        });
    }
}


// ==========================================
// DIGITAL GRID
// ==========================================

function drawGrid(width, height) {
    if (!gridEnabled) return;

    ctx.save();

    ctx.strokeStyle = currentAccent + "13";
    ctx.lineWidth = 1;

    for (let x = 0; x < width; x += 38) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
    }

    for (let y = 0; y < height; y += 38) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
    }

    ctx.restore();
}


// ==========================================
// NETWORK PARTICLES
// ==========================================

function drawNetwork(width, height) {
    if (!networkEnabled) return;

    particles.forEach((particle, index) => {
        particle.x += particle.vx * animationSpeed;
        particle.y += particle.vy * animationSpeed;

        if (particle.x < 0 || particle.x > width) {
            particle.vx *= -1;
        }

        if (particle.y < 0 || particle.y > height) {
            particle.vy *= -1;
        }

        ctx.beginPath();

        ctx.arc(
            particle.x,
            particle.y,
            particle.radius,
            0,
            TAU
        );

        ctx.fillStyle = currentAccent;
        ctx.fill();

        for (let j = index + 1; j < particles.length; j++) {
            const other = particles[j];

            const dx = particle.x - other.x;
            const dy = particle.y - other.y;

            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 125) {
                const opacity = Math.floor(
                    (1 - distance / 125) * 45
                ).toString(16).padStart(2, "0");

                ctx.beginPath();
                ctx.moveTo(particle.x, particle.y);
                ctx.lineTo(other.x, other.y);

                ctx.strokeStyle = currentAccent + opacity;
                ctx.lineWidth = 0.8;
                ctx.stroke();
            }
        }
    });
}


// ==========================================
// ROTATING DIGITAL GLOBE
// ==========================================

function drawGlobe(width, height) {
    if (!globeEnabled) return;

    // Keep the globe away from the main content.
    const radius = Math.min(
        125,
        Math.max(65, width * 0.105),
        height * 0.19
    );

    const centerX = width * 0.79;
    const centerY = height * 0.53;

    ctx.save();

    ctx.translate(centerX, centerY);

    // Outer glow.
    const glow = ctx.createRadialGradient(
        0, 0, radius * 0.2,
        0, 0, radius * 1.5
    );

    glow.addColorStop(0, currentAccent + "13");
    glow.addColorStop(1, currentAccent + "00");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.5, 0, TAU);
    ctx.fill();

    // Outer sphere.
    ctx.strokeStyle = currentAccent + "85";
    ctx.lineWidth = 1.3;

    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, TAU);
    ctx.stroke();

    // Latitude lines.
    for (let latitude = -60; latitude <= 60; latitude += 30) {
        const lat = latitude * Math.PI / 180;

        const y = Math.sin(lat) * radius;
        const widthAtLatitude = Math.cos(lat) * radius;

        ctx.beginPath();
        ctx.ellipse(
            0,
            y,
            widthAtLatitude,
            Math.max(2, radius * 0.17),
            0,
            0,
            TAU
        );

        ctx.strokeStyle = currentAccent + "55";
        ctx.lineWidth = 0.8;
        ctx.stroke();
    }

    // Rotating longitude lines.
    for (let longitude = 0; longitude < Math.PI; longitude += Math.PI / 4) {
        const angle = longitude + globeRotation;

        const horizontalRadius = Math.abs(
            Math.cos(angle)
        ) * radius;

        ctx.beginPath();

        ctx.ellipse(
            0,
            0,
            horizontalRadius,
            radius,
            0,
            0,
            TAU
        );

        ctx.strokeStyle = currentAccent + "75";
        ctx.lineWidth = 0.9;
        ctx.stroke();
    }

    // Central vertical meridian.
    ctx.beginPath();
    ctx.ellipse(
        0,
        0,
        Math.max(2, Math.abs(Math.cos(globeRotation)) * radius),
        radius,
        0,
        0,
        TAU
    );

    ctx.strokeStyle = currentAccent + "80";
    ctx.stroke();

    // Equator.
    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius * 0.17, 0, 0, TAU);
    ctx.strokeStyle = currentAccent + "70";
    ctx.stroke();

    // Small orbit markers.
    const markerAngle = globeRotation * 1.5;

    const markerX = Math.cos(markerAngle) * radius;
    const markerY = Math.sin(markerAngle) * radius * 0.45;

    ctx.beginPath();
    ctx.arc(markerX, markerY, 3, 0, TAU);
    ctx.fillStyle = currentAccent;
    ctx.shadowColor = currentAccent;
    ctx.shadowBlur = 12;
    ctx.fill();

    ctx.shadowBlur = 0;

    // Globe label.
    ctx.fillStyle = currentAccent + "AA";
    ctx.font = "10px Consolas";
    ctx.textAlign = "center";
    ctx.fillText("GLOBAL NETWORK", 0, radius + 23);

    ctx.restore();

    globeRotation += 0.003 * animationSpeed;
}


// ==========================================
// MAIN ANIMATION LOOP
// ==========================================

function drawBackground() {
    if (!animationEnabled) return;

    const width = window.innerWidth;
    const height = window.innerHeight;

    ctx.clearRect(0, 0, width, height);

    drawGrid(width, height);
    drawNetwork(width, height);
    drawGlobe(width, height);

    animationFrame = requestAnimationFrame(drawBackground);
}


// ==========================================
// ANIMATION CONTROL
// ==========================================

function setAnimation(enabled) {
    animationEnabled = enabled;

    if (animationFrame !== null) {
        cancelAnimationFrame(animationFrame);
        animationFrame = null;
    }

    if (enabled) {
        canvas.style.display = "block";
        drawBackground();
    } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.style.display = "none";
    }
}


// ==========================================
// APPLY COMPLETE THEME
// ==========================================

function applyTheme(theme, save = true) {
    if (!theme) return;

    const root = document.documentElement;

    root.style.setProperty("--bg", theme.background);
    root.style.setProperty("--panel", theme.panel);
    root.style.setProperty("--panel2", theme.panel2);
    root.style.setProperty("--border", theme.border);

    root.style.setProperty("--blue", theme.accent);
    root.style.setProperty("--green", theme.accent);

    root.style.setProperty("--text", theme.text);
    root.style.setProperty("--muted", theme.muted);
    root.style.setProperty("--glow", theme.glow || theme.accent + "33");

    currentAccent = theme.accent;

    document.documentElement.style.backgroundColor =
        theme.background;

    if (save) {
        localStorage.setItem(
            "nexus-theme",
            JSON.stringify(theme)
        );
    }

    updateSelectedTheme();
}


// ==========================================
// CUSTOM COLOURS
// ==========================================

function applyCustomColor(type, color) {
    const savedTheme = getCurrentTheme();

    if (type === "background") {
        savedTheme.background = color;
    }

    if (type === "accent") {
        savedTheme.accent = color;
        savedTheme.glow = color + "33";
    }

    savedTheme.name = "Custom";

    applyTheme(savedTheme);

    if (type === "background") {
        document.getElementById("custom-bg-color").value = color;
    }

    if (type === "accent") {
        document.getElementById("custom-accent-color").value = color;
    }
}


function getCurrentTheme() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("nexus-theme")
        );

        if (saved && saved.background && saved.accent) {
            return { ...themes.cyber, ...saved };
        }
    } catch (error) {
        console.warn("Could not load saved theme.", error);
    }

    return { ...themes.cyber };
}


// ==========================================
// THEME PANEL
// ==========================================

const panel = document.createElement("div");

panel.id = "theme-panel";

panel.innerHTML = `
    <h3>◈ VISUAL CONFIGURATION</h3>

    <div class="theme-section">
        <label>SELECT INTERFACE THEME</label>

        <div class="theme-options">
            <button class="theme-option" data-theme="matrix">
                <span class="theme-dot" style="background:#36e6a0"></span>
                Matrix Green
            </button>

            <button class="theme-option" data-theme="cyber">
                <span class="theme-dot" style="background:#35aaff"></span>
                Cyber Blue
            </button>

            <button class="theme-option" data-theme="crimson">
                <span class="theme-dot" style="background:#ff526b"></span>
                Crimson Red
            </button>

            <button class="theme-option" data-theme="purple">
                <span class="theme-dot" style="background:#bd75ff"></span>
                Neon Purple
            </button>

            <button class="theme-option" data-theme="amber">
                <span class="theme-dot" style="background:#ffb547"></span>
                Amber
            </button>
        </div>
    </div>

    <div class="theme-section">
        <label for="custom-bg-color">BACKGROUND COLOUR</label>
        <input
            type="color"
            id="custom-bg-color"
            class="theme-color-input"
            value="#080d14"
        >
    </div>

    <div class="theme-section">
        <label for="custom-accent-color">NEON / ANIMATION COLOUR</label>
        <input
            type="color"
            id="custom-accent-color"
            class="theme-color-input"
            value="#35aaff"
        >
    </div>

    <div class="theme-section">
        <div class="theme-animation-row">
            <span>LIVE ANIMATION</span>
            <input type="checkbox" id="theme-animation" checked>
        </div>
    </div>

    <div class="theme-section">
        <div class="theme-animation-row">
            <span>ROTATING GLOBE</span>
            <input type="checkbox" id="theme-globe" checked>
        </div>
    </div>

    <div class="theme-section">
        <div class="theme-animation-row">
            <span>NETWORK PARTICLES</span>
            <input type="checkbox" id="theme-network" checked>
        </div>
    </div>

    <div class="theme-section">
        <div class="theme-animation-row">
            <span>DIGITAL GRID</span>
            <input type="checkbox" id="theme-grid" checked>
        </div>
    </div>

    <p class="theme-note">
        Configure the NEXUS interface, live network visualization
        and rotating globe.
    </p>

    <button id="theme-close" type="button">
        CLOSE CONFIGURATION
    </button>
`;

document.body.appendChild(panel);


// ==========================================
// PANEL EVENTS
// ==========================================

const toggleButton = document.getElementById("theme-toggle");

if (toggleButton) {
    toggleButton.addEventListener("click", () => {
        panel.classList.toggle("open");
    });
} else {
    console.warn("NEXUS: theme-toggle button was not found.");
}

document.getElementById("theme-close").addEventListener("click", () => {
    panel.classList.remove("open");
});


// ==========================================
// THEME PRESETS
// ==========================================

document.querySelectorAll("#theme-panel [data-theme]").forEach(button => {
    button.addEventListener("click", () => {
        const theme = themes[button.dataset.theme];

        if (!theme) return;

        applyTheme(theme);

        document.getElementById("custom-bg-color").value =
            theme.background;

        document.getElementById("custom-accent-color").value =
            theme.accent;
    });
});


// ==========================================
// CUSTOM BACKGROUND COLOUR
// ==========================================

document.getElementById("custom-bg-color").addEventListener(
    "input",
    event => {
        applyCustomColor("background", event.target.value);
    }
);


// ==========================================
// CUSTOM ACCENT COLOUR
// ==========================================

document.getElementById("custom-accent-color").addEventListener(
    "input",
    event => {
        applyCustomColor("accent", event.target.value);
    }
);


// ==========================================
// ANIMATION CONTROLS
// ==========================================

document.getElementById("theme-animation").addEventListener(
    "change",
    event => {
        setAnimation(event.target.checked);

        localStorage.setItem(
            "nexus-animation",
            String(event.target.checked)
        );
    }
);


document.getElementById("theme-globe").addEventListener(
    "change",
    event => {
        globeEnabled = event.target.checked;
        localStorage.setItem("nexus-globe", String(globeEnabled));
    }
);


document.getElementById("theme-network").addEventListener(
    "change",
    event => {
        networkEnabled = event.target.checked;
        localStorage.setItem("nexus-network", String(networkEnabled));
    }
);


document.getElementById("theme-grid").addEventListener(
    "change",
    event => {
        gridEnabled = event.target.checked;
        localStorage.setItem("nexus-grid", String(gridEnabled));
    }
);


// ==========================================
// SELECTED THEME
// ==========================================

function updateSelectedTheme() {
    const saved = getCurrentTheme();

    document.querySelectorAll("#theme-panel [data-theme]").forEach(button => {
        button.classList.toggle(
            "selected",
            themes[button.dataset.theme]?.name === saved.name
        );
    });
}


// ==========================================
// RESTORE SETTINGS
// ==========================================

function restoreSettings() {
    let savedTheme = null;

    try {
        savedTheme = JSON.parse(
            localStorage.getItem("nexus-theme")
        );
    } catch {
        savedTheme = null;
    }

    if (
        savedTheme &&
        savedTheme.background &&
        savedTheme.accent
    ) {
        applyTheme(
            { ...themes.cyber, ...savedTheme },
            false
        );
    } else {
        applyTheme(themes.cyber, false);
    }

    const savedAnimation = localStorage.getItem("nexus-animation");
    const savedGlobe = localStorage.getItem("nexus-globe");
    const savedNetwork = localStorage.getItem("nexus-network");
    const savedGrid = localStorage.getItem("nexus-grid");

    animationEnabled =
        savedAnimation === null ? true : savedAnimation === "true";

    globeEnabled =
        savedGlobe === null ? true : savedGlobe === "true";

    networkEnabled =
        savedNetwork === null ? true : savedNetwork === "true";

    gridEnabled =
        savedGrid === null ? true : savedGrid === "true";

    document.getElementById("theme-animation").checked =
        animationEnabled;

    document.getElementById("theme-globe").checked =
        globeEnabled;

    document.getElementById("theme-network").checked =
        networkEnabled;

    document.getElementById("theme-grid").checked =
        gridEnabled;

    const current = getCurrentTheme();

    document.getElementById("custom-bg-color").value =
        current.background;

    document.getElementById("custom-accent-color").value =
        current.accent;

    setAnimation(animationEnabled);
}


// ==========================================
// INITIALIZATION
// ==========================================

window.addEventListener("resize", resizeCanvas);

resizeCanvas();
restoreSettings();

console.log("NEXUS // INTEL visual engine initialized.");
