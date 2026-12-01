
"use strict";

// ==========================================
// NEXUS // INTEL
// MAIN DASHBOARD ENGINE
// ==========================================

const workspace = document.getElementById("workspace");
const terminalForm = document.getElementById("terminal-form");
const terminalInput = document.getElementById("terminal-input");
const terminalOutput = document.getElementById("terminal-output");

let lastDNSReport = null;
let lastIPReport = null;
let lastForensicsReport = null;
let lastLogReport = null;


// ==========================================
// MODULE REGISTRY
// ==========================================

const modules = {
    overview: ["SYSTEM OVERVIEW", "NEXUS workstation dashboard"],
    ip: ["IP INTELLIGENCE", "Public IP network metadata"],
    dns: ["DNS RECON", "Domain DNS record analysis"],
    handles: ["HANDLE CHECK", "Public username availability"],
    files: ["FILE FORENSICS", "Local file analysis"],
    logs: ["LOG ANALYZER", "Authorized log analysis"]
};


// ==========================================
// GENERAL HELPERS
// ==========================================

function addTerminalLine(message) {
    if (!terminalOutput) return;

    const line = document.createElement("div");
    line.textContent = `> ${message}`;

    terminalOutput.appendChild(line);
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}


function createExportButton(report, filename, container) {
    const button = document.createElement("button");

    button.type = "button";
    button.textContent = "EXPORT JSON REPORT";

    button.addEventListener("click", () => {
        const blob = new Blob(
            [JSON.stringify(report, null, 2)],
            { type: "application/json" }
        );

        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");

        link.href = url;
        link.download = filename;
        link.click();

        setTimeout(() => URL.revokeObjectURL(url), 1000);

        addTerminalLine(`Report exported: ${filename}`);
    });

    container.appendChild(button);
}


function createPanel(title) {
    const card = document.createElement("div");
    card.className = "panel";

    const heading = document.createElement("h3");
    heading.textContent = title;

    card.appendChild(heading);

    return card;
}


// ==========================================
// NAVIGATION
// ==========================================

function openPage(page) {
    if (!modules[page] || !workspace) return;

    document.querySelectorAll("[data-page]").forEach(button => {
        button.classList.toggle(
            "active",
            button.dataset.page === page
        );
    });

    const currentSection = document.getElementById("current-section");

    if (currentSection) {
        currentSection.textContent = modules[page][0];
    }

    if (page === "overview") {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>SYSTEM OVERVIEW</h2>
                <p>NEXUS // INTEL workstation operational</p>
            </div>

            <div class="overview-grid">

                <div class="panel">
                    <h3>SYSTEM STATUS</h3>
                    <p class="status-online">● ONLINE</p>
                    <p>Local dashboard operational</p>
                </div>

                <div class="panel">
                    <h3>AVAILABLE MODULES</h3>
                    <p>DNS Recon — Operational</p>
                    <p>IP Intelligence — Operational</p>
                    <p>HandleCheck — Operational</p>
                    <p>File Forensics — Operational</p>
                    <p>Log Analyzer — Operational</p>
                </div>

                <div class="panel">
                    <h3>WORKSTATION</h3>
                    <p>Environment: Local</p>
                    <p>Interface: NEXUS v0.2</p>
                    <p>Network: Connected</p>
                </div>

            </div>
        `;
        return;
    }

    if (page === "ip") {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>IP INTELLIGENCE</h2>
                <p>PUBLIC NETWORK INTELLIGENCE</p>
            </div>

            <div class="panel">

                <h3>NETWORK IDENTIFICATION</h3>

                <p>
                    Enter a public IP address for network metadata analysis.
                </p>

                <form id="ip-form">

                    <label for="ip-address">
                        TARGET PUBLIC IP
                    </label>

                    <div class="dns-input-row">

                        <input
                            id="ip-address"
                            type="text"
                            placeholder="Example: 1.1.1.1"
                            autocomplete="off"
                            required
                        >

                        <button type="submit" id="ip-run">
                            ANALYZE
                        </button>

                    </div>

                </form>

                <p id="ip-status">
                    SYSTEM READY — AWAITING INPUT
                </p>

                <div id="ip-results"></div>
                <div id="ip-export"></div>

            </div>
        `;

        setupIP();
        return;
    }

    if (page === "dns") {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>DNS RECON</h2>
                <p>PUBLIC DOMAIN INTELLIGENCE</p>
            </div>

            <div class="panel dns-panel">

                <form id="dns-form">

                    <label for="dns-domain">
                        TARGET DOMAIN
                    </label>

                    <div class="dns-input-row">

                        <input
                            id="dns-domain"
                            type="text"
                            placeholder="example.com"
                            autocomplete="off"
                            required
                        >

                        <button type="submit" id="dns-run">
                            EXECUTE
                        </button>

                    </div>

                </form>

                <p id="dns-status">
                    SYSTEM READY — AWAITING INPUT
                </p>

                <div id="dns-summary"></div>
                <div id="dns-results"></div>
                <div id="dns-export"></div>

            </div>
        `;

        setupDNS();
        return;
    }

    if (page === "files") {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>FILE FORENSICS</h2>
                <p>LOCAL FILE ANALYSIS</p>
            </div>

            <div class="panel">

                <h3>FILE IDENTIFICATION</h3>

                <p>
                    Analyze file metadata, identify file signatures
                    and calculate SHA-256 integrity hashes.
                </p>

                <form id="forensics-form">

                    <label for="forensics-file">
                        SELECT FILE
                    </label>

                    <input
                        type="file"
                        id="forensics-file"
                        required
                    >

                    <p>MAXIMUM FILE SIZE: 10 MB</p>

                    <button type="submit" id="forensics-run">
                        ANALYZE FILE
                    </button>

                </form>

                <p id="forensics-status">
                    SYSTEM READY — AWAITING INPUT
                </p>

                <div id="forensics-results"></div>
                <div id="forensics-export"></div>

            </div>

            <div class="panel">
                <h3>ANALYSIS INFORMATION</h3>

                <p>
                    File signatures and metadata are inspected without
                    executing the uploaded file.
                </p>

                <p>
                    Signature identification is not malware detection.
                </p>
            </div>
        `;

        setupFileForensics();
        return;
    }

    if (page === "logs") {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>LOG ANALYZER</h2>
                <p>LOCAL SYSTEM AND APPLICATION LOG ANALYSIS</p>
            </div>

            <div class="panel">

                <h3>LOG FILE ANALYSIS</h3>

                <p>
                    Analyze authorized .log and .txt files.
                    Identify common log levels and timestamps.
                </p>

                <form id="logs-form">

                    <label for="logs-file">
                        SELECT LOG FILE
                    </label>

                    <input
                        type="file"
                        id="logs-file"
                        accept=".log,.txt,text/plain"
                        required
                    >

                    <p>MAXIMUM FILE SIZE: 10 MB</p>

                    <button type="submit" id="logs-run">
                        ANALYZE LOGS
                    </button>

                </form>

                <p id="logs-status">
                    SYSTEM READY — AWAITING INPUT
                </p>

                <div id="logs-summary"></div>
                <div id="logs-timestamps"></div>
                <div id="logs-entries"></div>
                <div id="logs-export"></div>

            </div>

            <div class="panel">

                <h3>ANALYSIS INFORMATION</h3>

                <p>
                    Log files are processed as plain text.
                    Their contents are never executed.
                </p>

                <p>
                    Keyword detection is not proof of a security incident.
                </p>

            </div>
        `;

        setupLogs();
        return;
    }

    if (page === "handles") {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>HANDLE CHECK</h2>
                <p>PUBLIC USERNAME AVAILABILITY</p>
            </div>

            <div class="panel">
                <p>
                    Open the HandleCheck module using the sidebar
                    to access its dedicated interface.
                </p>
            </div>
        `;

        return;
    }
}


// ==========================================
// IP INTELLIGENCE ENGINE
// ==========================================

function setupIP() {
    const form = document.getElementById("ip-form");
    const input = document.getElementById("ip-address");
    const button = document.getElementById("ip-run");
    const status = document.getElementById("ip-status");
    const results = document.getElementById("ip-results");
    const exportArea = document.getElementById("ip-export");

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const ip = input.value.trim();
        if (!ip) return;

        button.disabled = true;
        status.textContent = "ANALYZING PUBLIC IP...";

        results.innerHTML = "";
        exportArea.innerHTML = "";
        lastIPReport = null;

        const startTime = performance.now();

        try {
            const response = await fetch(
                `/api/ip?ip=${encodeURIComponent(ip)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "IP lookup failed.");
            }

            const elapsed = (
                performance.now() - startTime
            ).toFixed(2);

            lastIPReport = {
                ...data,
                generated_at: new Date().toISOString(),
                query_time_ms: Number(elapsed)
            };

            const fields = [
                ["PUBLIC IP", data.ip],
                ["IP VERSION", data.version || data.ip_type],
                ["COUNTRY", data.country],
                ["REGION", data.region],
                ["CITY", data.city],
                ["ISP", data.isp],
                ["ORGANIZATION", data.organization],
                ["ASN", data.asn],
                ["TIMEZONE", data.timezone]
            ];

            status.textContent =
                `ANALYSIS COMPLETE — ${elapsed} ms`;

            const grid = document.createElement("div");
            grid.className = "dns-summary-grid";

            fields.forEach(([label, value]) => {
                const card = createPanel(label);
                const content = document.createElement("p");

                content.textContent =
                    value !== null && value !== undefined && value !== ""
                        ? String(value)
                        : "NOT AVAILABLE";

                card.appendChild(content);
                grid.appendChild(card);
            });

            results.appendChild(grid);

            createExportButton(
                lastIPReport,
                "nexus-ip-intelligence.json",
                exportArea
            );

            addTerminalLine(
                `IP analysis completed: ${data.ip} | ${elapsed} ms`
            );

        } catch (error) {
            status.textContent = `ERROR: ${error.message}`;

            addTerminalLine(
                `IP Intelligence error: ${error.message}`
            );

        } finally {
            button.disabled = false;
        }
    });
}


// ==========================================
// DNS RECON ENGINE
// ==========================================

function setupDNS() {
    const form = document.getElementById("dns-form");
    const domainInput = document.getElementById("dns-domain");
    const status = document.getElementById("dns-status");
    const results = document.getElementById("dns-results");
    const summary = document.getElementById("dns-summary");
    const exportArea = document.getElementById("dns-export");
    const button = document.getElementById("dns-run");

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const domain = domainInput.value.trim();
        if (!domain) return;

        status.textContent = "QUERYING DNS SERVERS...";

        results.innerHTML = "";
        summary.innerHTML = "";
        exportArea.innerHTML = "";

        lastDNSReport = null;
        button.disabled = true;

        const startTime = performance.now();

        try {
            const response = await fetch(
                `/api/dns?domain=${encodeURIComponent(domain)}`
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || "DNS lookup failed.");
            }

            const elapsed = (
                performance.now() - startTime
            ).toFixed(2);

            const records = data.results || data.records || {};
            const entries = Object.entries(records);

            let successful = 0;

            entries.forEach(([, value]) => {
                const hasRecords = Array.isArray(value)
                    ? value.length > 0
                    : Boolean(value && value.records?.length);

                if (hasRecords) successful++;
            });

            const failed = entries.length - successful;

            lastDNSReport = {
                domain: data.domain,
                generated_at: new Date().toISOString(),
                query_time_ms: Number(elapsed),
                successful_types: successful,
                unsuccessful_types: failed,
                records: records
            };

            status.textContent =
                `ANALYSIS COMPLETE — ${data.domain}`;

            summary.innerHTML = `
                <div class="dns-summary-grid">

                    <div class="panel">
                        <h3>RECORD TYPES WITH RESULTS</h3>
                        <p>${successful} / ${entries.length}</p>
                    </div>

                    <div class="panel">
                        <h3>EMPTY OR UNAVAILABLE</h3>
                        <p>${failed}</p>
                    </div>

                    <div class="panel">
                        <h3>RESPONSE TIME</h3>
                        <p>${elapsed} ms</p>
                    </div>

                </div>
            `;

            for (const [type, value] of entries) {
                const card = document.createElement("div");
                card.className = "dns-record";

                const heading = document.createElement("h3");
                heading.textContent = type;

                card.appendChild(heading);

                const content = document.createElement("pre");

                let recordList;

                if (Array.isArray(value)) {
                    recordList = value;
                } else {
                    recordList = value?.records || [];
                }

                content.textContent = recordList.length
                    ? recordList.map(record =>
                        typeof record === "object"
                            ? JSON.stringify(record)
                            : String(record)
                    ).join("\n")
                    : "NO RECORDS RETURNED";

                card.appendChild(content);
                results.appendChild(card);
            }

            createExportButton(
                lastDNSReport,
                `nexus-dns-${data.domain}.json`,
                exportArea
            );

            addTerminalLine(
                `DNS completed: ${data.domain} | ${successful}/${entries.length} record types with results | ${elapsed} ms`
            );

        } catch (error) {
            status.textContent = `ERROR: ${error.message}`;

            addTerminalLine(
                `DNS error: ${error.message}`
            );

        } finally {
            button.disabled = false;
        }
    });
}


// ==========================================
// FILE FORENSICS ENGINE
// ==========================================

function setupFileForensics() {
    const form = document.getElementById("forensics-form");
    const input = document.getElementById("forensics-file");
    const button = document.getElementById("forensics-run");
    const status = document.getElementById("forensics-status");
    const results = document.getElementById("forensics-results");
    const exportArea = document.getElementById("forensics-export");

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const file = input.files[0];

        if (!file) {
            status.textContent = "ERROR: SELECT A FILE";
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            status.textContent = "ERROR: FILE EXCEEDS THE 10 MB LIMIT";
            return;
        }

        if (file.size === 0) {
            status.textContent = "ERROR: FILE IS EMPTY";
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        button.disabled = true;
        status.textContent = "ANALYZING FILE...";

        results.innerHTML = "";
        exportArea.innerHTML = "";
        lastForensicsReport = null;

        const startTime = performance.now();

        try {
            const response = await fetch("/api/forensics", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "File analysis failed."
                );
            }

            const elapsed = (
                performance.now() - startTime
            ).toFixed(2);

            lastForensicsReport = {
                ...data,
                generated_at: new Date().toISOString(),
                query_time_ms: Number(elapsed)
            };

            status.textContent =
                `ANALYSIS COMPLETE — ${elapsed} ms`;

            const sections = [
                ["FILE METADATA", data.metadata],
                ["FILE IDENTIFICATION", data.identification],
                ["INTEGRITY", data.integrity]
            ];

            sections.forEach(([title, fields]) => {
                const card = createPanel(title);

                Object.entries(fields || {}).forEach(([key, value]) => {
                    const row = document.createElement("p");

                    const readableKey = key
                        .replaceAll("_", " ")
                        .toUpperCase();

                    row.textContent =
                        `${readableKey}: ${value ?? "UNKNOWN"}`;

                    card.appendChild(row);
                });

                results.appendChild(card);
            });

            const notesCard = createPanel("ANALYSIS NOTES");

            (data.analysis_notes || []).forEach(note => {
                const paragraph = document.createElement("p");
                paragraph.textContent = note;
                notesCard.appendChild(paragraph);
            });

            results.appendChild(notesCard);

            createExportButton(
                lastForensicsReport,
                "nexus-file-forensics.json",
                exportArea
            );

            addTerminalLine(
                `File Forensics completed: ${file.name} | ${elapsed} ms`
            );

        } catch (error) {
            status.textContent = `ERROR: ${error.message}`;

            addTerminalLine(
                `File Forensics error: ${error.message}`
            );

        } finally {
            button.disabled = false;
        }
    });
}


// ==========================================
// LOG ANALYZER ENGINE
// ==========================================

function setupLogs() {
    const form = document.getElementById("logs-form");
    const input = document.getElementById("logs-file");
    const button = document.getElementById("logs-run");
    const status = document.getElementById("logs-status");

    const summary = document.getElementById("logs-summary");
    const timestamps = document.getElementById("logs-timestamps");
    const entries = document.getElementById("logs-entries");
    const exportArea = document.getElementById("logs-export");

    form.addEventListener("submit", async event => {
        event.preventDefault();

        const file = input.files[0];

        if (!file) {
            status.textContent = "ERROR: SELECT A LOG FILE";
            return;
        }

        if (file.size > 10 * 1024 * 1024) {
            status.textContent = "ERROR: FILE EXCEEDS THE 10 MB LIMIT";
            return;
        }

        if (file.size === 0) {
            status.textContent = "ERROR: FILE IS EMPTY";
            return;
        }

        const extension = file.name.split(".").pop().toLowerCase();

        if (!["log", "txt"].includes(extension)) {
            status.textContent = "ERROR: ONLY .LOG AND .TXT FILES";
            return;
        }

        const formData = new FormData();
        formData.append("file", file);

        button.disabled = true;
        status.textContent = "ANALYZING LOG FILE...";

        summary.innerHTML = "";
        timestamps.innerHTML = "";
        entries.innerHTML = "";
        exportArea.innerHTML = "";

        lastLogReport = null;

        const startTime = performance.now();

        try {
            const response = await fetch("/api/logs", {
                method: "POST",
                body: formData
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(
                    data.error || "Log analysis failed."
                );
            }

            const elapsed = (
                performance.now() - startTime
            ).toFixed(2);

            const analysis = data.analysis;
            const counts = analysis.counts || {};

            lastLogReport = {
                ...data,
                generated_at: new Date().toISOString(),
                query_time_ms: Number(elapsed)
            };

            status.textContent =
                `ANALYSIS COMPLETE — ${elapsed} ms`;

            const summaryGrid = document.createElement("div");
            summaryGrid.className = "dns-summary-grid";

            const summaryFields = [
                ["TOTAL LINES", analysis.total_lines],
                ["ANALYZED ENTRIES", analysis.analyzed_entries],
                ["ERRORS", counts.errors],
                ["WARNINGS", counts.warnings],
                ["INFO", counts.info],
                ["DEBUG", counts.debug],
                ["OTHER", counts.other]
            ];

            summaryFields.forEach(([label, value]) => {
                const card = createPanel(label);

                const paragraph = document.createElement("p");
                paragraph.textContent = String(value ?? 0);

                card.appendChild(paragraph);
                summaryGrid.appendChild(card);
            });

            summary.appendChild(summaryGrid);

            const timestampCard = createPanel("TIMESTAMP ANALYSIS");

            const timestampFields = [
                ["TIMESTAMPS FOUND", analysis.timestamps_found],
                ["FIRST TIMESTAMP", analysis.first_timestamp],
                ["LAST TIMESTAMP", analysis.last_timestamp]
            ];

            timestampFields.forEach(([label, value]) => {
                const paragraph = document.createElement("p");

                paragraph.textContent =
                    `${label}: ${value ?? "NOT FOUND"}`;

                timestampCard.appendChild(paragraph);
            });

            timestamps.appendChild(timestampCard);

            const entryCard = createPanel("LOG ENTRIES");
            const logEntries = analysis.entries || [];
            const displayLimit = 200;

            logEntries.slice(0, displayLimit).forEach(entry => {
                const item = document.createElement("div");
                item.className = "dns-record";

                const heading = document.createElement("h3");

                heading.textContent =
                    `LINE ${entry.line} — ${entry.level}`;

                const message = document.createElement("pre");
                message.textContent = entry.message;

                item.append(heading, message);

                if (entry.timestamp) {
                    const time = document.createElement("p");

                    time.textContent =
                        `TIMESTAMP: ${entry.timestamp}`;

                    item.appendChild(time);
                }

                entryCard.appendChild(item);
            });

            if (logEntries.length > displayLimit) {
                const notice = document.createElement("p");

                notice.textContent =
                    `DISPLAY LIMIT: Showing first ${displayLimit} of ${logEntries.length} entries. Full report is available in JSON export.`;

                entryCard.appendChild(notice);
            }

            if (logEntries.length === 0) {
                const empty = document.createElement("p");
                empty.textContent = "NO LOG ENTRIES FOUND.";
                entryCard.appendChild(empty);
            }

            entries.appendChild(entryCard);

            const notesCard = createPanel("ANALYSIS NOTES");

            (data.analysis_notes || []).forEach(note => {
                const paragraph = document.createElement("p");
                paragraph.textContent = note;
                notesCard.appendChild(paragraph);
            });

            entries.appendChild(notesCard);

            createExportButton(
                lastLogReport,
                "nexus-log-analysis.json",
                exportArea
            );

            addTerminalLine(
                `Log analysis completed: ${file.name} | ${analysis.analyzed_entries} entries | ${elapsed} ms`
            );

        } catch (error) {
            status.textContent = `ERROR: ${error.message}`;

            addTerminalLine(
                `Log Analyzer error: ${error.message}`
            );

        } finally {
            button.disabled = false;
        }
    });
}


// ==========================================
// SIDEBAR NAVIGATION
// ==========================================

document.querySelectorAll("[data-page]").forEach(button => {
    button.addEventListener("click", () => {
        openPage(button.dataset.page);
    });
});


// ==========================================
// BUILT-IN TERMINAL
// ==========================================

if (terminalForm && terminalInput && terminalOutput) {
    terminalForm.addEventListener("submit", event => {
        event.preventDefault();

        const command = terminalInput.value.trim().toLowerCase();

        if (!command) return;

        addTerminalLine(command);

        switch (command) {
            case "help":
                addTerminalLine(
                    "Commands: help, status, modules, date, clear"
                );
                break;

            case "status":
                addTerminalLine("NEXUS STATUS: ONLINE");
                break;

            case "modules":
                addTerminalLine(
                    "overview, ip, dns, handles, files, logs"
                );
                break;

            case "date":
                addTerminalLine(new Date().toLocaleString());
                break;

            case "clear":
                terminalOutput.innerHTML = "";
                break;

            default:
                addTerminalLine("Command not found. Type help.");
        }

        terminalInput.value = "";
    });
}


// ==========================================
// LIVE BACKGROUND ENGINE
// ==========================================

(function initializeLiveBackground() {

    const STORAGE_KEY = "nexus_live_background_settings";

    const defaults = {
        effect: "matrix",
        enabled: true,
        speed: 50,
        brightness: 65
    };

    let settings = { ...defaults };

    try {
        const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));

        if (saved && typeof saved === "object") {
            settings = {
                ...defaults,
                ...saved
            };
        }
    } catch {
        settings = { ...defaults };
    }

    const allowedEffects = [
        "matrix",
        "network",
        "grid",
        "radar"
    ];

    if (!allowedEffects.includes(settings.effect)) {
        settings.effect = defaults.effect;
    }

    settings.speed = Math.max(
        0,
        Math.min(100, Number(settings.speed) || defaults.speed)
    );

    settings.brightness = Math.max(
        0,
        Math.min(100, Number(settings.brightness) || defaults.brightness)
    );

    settings.enabled = settings.enabled !== false;

    const canvas = document.createElement("canvas");
    canvas.id = "nexus-live-background";

    document.body.prepend(canvas);

    const ctx = canvas.getContext("2d");

    if (!ctx) {
        console.warn("NEXUS background engine could not initialize.");
        return;
    }

    // SETTINGS BUTTON
    const toggleButton = document.createElement("button");

    toggleButton.id = "nexus-bg-toggle";
    toggleButton.type = "button";
    toggleButton.textContent = "◈ LIVE ENVIRONMENT";

    document.body.appendChild(toggleButton);

    // SETTINGS PANEL
    const panel = document.createElement("section");

    panel.id = "nexus-bg-settings";
    panel.hidden = true;

    panel.innerHTML = `
        <h3 class="nexus-settings-title">
            ◈ ENVIRONMENT CONTROL
        </h3>

        <div class="nexus-setting">
            <label for="nexus-bg-effect">
                <span>BACKGROUND MODE</span>
            </label>

            <select id="nexus-bg-effect">
                <option value="matrix">MATRIX RAIN</option>
                <option value="network">NEURAL NETWORK</option>
                <option value="grid">CYBER GRID</option>
                <option value="radar">TACTICAL RADAR</option>
            </select>
        </div>

        <div class="nexus-setting">
            <label for="nexus-bg-speed">
                <span>ANIMATION SPEED</span>
                <span id="nexus-speed-value">50%</span>
            </label>

            <input
                id="nexus-bg-speed"
                type="range"
                min="0"
                max="100"
                value="50"
            >
        </div>

        <div class="nexus-setting">
            <label for="nexus-bg-brightness">
                <span>BRIGHTNESS</span>
                <span id="nexus-brightness-value">65%</span>
            </label>

            <input
                id="nexus-bg-brightness"
                type="range"
                min="0"
                max="100"
                value="65"
            >
        </div>

        <div class="nexus-settings-actions">
            <button type="button" id="nexus-bg-enable">
                DISABLE
            </button>

            <button type="button" id="nexus-bg-reset">
                RESET
            </button>
        </div>

        <p class="nexus-bg-note">
            LOCAL RENDERING // NO EXTERNAL BACKGROUND SERVICES
        </p>
    `;

    document.body.appendChild(panel);

    const effectSelect = panel.querySelector("#nexus-bg-effect");
    const speedInput = panel.querySelector("#nexus-bg-speed");
    const brightnessInput = panel.querySelector("#nexus-bg-brightness");
    const speedValue = panel.querySelector("#nexus-speed-value");
    const brightnessValue = panel.querySelector("#nexus-brightness-value");
    const enableButton = panel.querySelector("#nexus-bg-enable");
    const resetButton = panel.querySelector("#nexus-bg-reset");

    let width = 0;
    let height = 0;
    let animationFrame = null;
    let lastFrame = 0;
    let matrixDrops = [];
    let particles = [];
    let gridOffset = 0;
    let radarAngle = 0;

    const characters = "アカサタナハマヤラワ0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    function saveSettings() {
        try {
            localStorage.setItem(
                STORAGE_KEY,
                JSON.stringify(settings)
            );
        } catch (error) {
            console.warn("NEXUS could not save background settings.", error);
        }
    }

    function syncControls() {
        effectSelect.value = settings.effect;
        speedInput.value = settings.speed;
        brightnessInput.value = settings.brightness;

        speedValue.textContent = `${settings.speed}%`;
        brightnessValue.textContent = `${settings.brightness}%`;

        enableButton.textContent = settings.enabled
            ? "DISABLE"
            : "ENABLE";

        toggleButton.textContent = settings.enabled
            ? "◈ LIVE ENVIRONMENT"
            : "◈ BACKGROUND OFF";

        document.body.classList.toggle(
            "nexus-no-background",
            !settings.enabled
        );
    }

    function resizeCanvas() {
        const ratio = Math.min(
            window.devicePixelRatio || 1,
            1.5
        );

        width = window.innerWidth;
        height = window.innerHeight;

        canvas.width = Math.floor(width * ratio);
        canvas.height = Math.floor(height * ratio);

        canvas.style.width = `${width}px`;
        canvas.style.height = `${height}px`;

        ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

        initializeEffect();
    }

    function initializeEffect() {
        const columns = Math.ceil(width / 18);

        matrixDrops = Array.from(
            { length: columns },
            () => Math.random() * -height / 18
        );

        const particleCount = Math.min(
            65,
            Math.max(20, Math.floor(width / 22))
        );

        particles = Array.from(
            { length: particleCount },
            () => ({
                x: Math.random() * width,
                y: Math.random() * height,
                vx: (Math.random() - 0.5) * 0.55,
                vy: (Math.random() - 0.5) * 0.55,
                radius: Math.random() * 1.7 + 1
            })
        );

        gridOffset = 0;
        radarAngle = 0;
    }

    function clearFrame() {
        ctx.clearRect(0, 0, width, height);
        ctx.fillStyle = `rgba(1, 7, 4, ${0.30 + (100 - settings.brightness) / 150})`;
        ctx.fillRect(0, 0, width, height);
    }

    // MATRIX RAIN
    function drawMatrix(delta) {
        const fontSize = 15;
        const speed = settings.speed / 50;

        ctx.font = `${fontSize}px Consolas, monospace`;
        ctx.fillStyle = `rgba(57, 255, 136, ${0.35 + settings.brightness / 180})`;

        for (let i = 0; i < matrixDrops.length; i++) {
            const character = characters[
                Math.floor(Math.random() * characters.length)
            ];

            const x = i * 18;
            const y = matrixDrops[i] * fontSize;

            ctx.fillText(character, x, y);

            if (y > height && Math.random() > 0.975) {
                matrixDrops[i] = 0;
            }

            matrixDrops[i] += (delta / 1000) * speed * 5.5;
        }
    }

    // NEURAL NETWORK
    function drawNetwork(delta) {
        const speed = settings.speed / 50;
        const connectionDistance = 145;

        particles.forEach(particle => {
            particle.x += particle.vx * speed * delta * 0.06;
            particle.y += particle.vy * speed * delta * 0.06;

            if (particle.x < 0 || particle.x > width) {
                particle.vx *= -1;
            }

            if (particle.y < 0 || particle.y > height) {
                particle.vy *= -1;
            }

            particle.x = Math.max(0, Math.min(width, particle.x));
            particle.y = Math.max(0, Math.min(height, particle.y));
        });

        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const a = particles[i];
                const b = particles[j];

                const dx = a.x - b.x;
                const dy = a.y - b.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < connectionDistance) {
                    const opacity =
                        (1 - distance / connectionDistance) *
                        (settings.brightness / 100) *
                        0.42;

                    ctx.strokeStyle = `rgba(57, 255, 136, ${opacity})`;
                    ctx.lineWidth = 1;

                    ctx.beginPath();
                    ctx.moveTo(a.x, a.y);
                    ctx.lineTo(b.x, b.y);
                    ctx.stroke();
                }
            }
        }

        particles.forEach(particle => {
            ctx.beginPath();
            ctx.arc(
                particle.x,
                particle.y,
                particle.radius,
                0,
                Math.PI * 2
            );

            ctx.fillStyle = `rgba(85, 255, 153, ${settings.brightness / 100})`;
            ctx.shadowBlur = 9;
            ctx.shadowColor = "#39ff88";
            ctx.fill();
            ctx.shadowBlur = 0;
        });
    }

    // CYBER GRID
    function drawGrid(delta) {
        const centerX = width / 2;
        const horizon = height * 0.42;
        const speed = settings.speed / 50;

        ctx.strokeStyle = `rgba(57, 255, 136, ${settings.brightness / 420})`;
        ctx.lineWidth = 1;

        // Vertical perspective lines
        for (let i = -12; i <= 12; i++) {
            const bottomX = centerX + i * width / 12;

            ctx.beginPath();
            ctx.moveTo(centerX + i * 7, horizon);
            ctx.lineTo(bottomX, height);
            ctx.stroke();
        }

        // Horizontal moving lines
        gridOffset = (gridOffset + delta * speed * 0.035) % 45;

        for (let i = 0; i < 18; i++) {
            const progress = (i * 45 + gridOffset) / 810;
            const y = horizon + Math.pow(progress, 1.65) * (height - horizon);

            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
        }

        const glow = ctx.createLinearGradient(
            0,
            horizon,
            0,
            height
        );

        glow.addColorStop(0, "rgba(57,255,136,0)");
        glow.addColorStop(1, "rgba(57,255,136,0.045)");

        ctx.fillStyle = glow;
        ctx.fillRect(0, horizon, width, height - horizon);
    }

    // TACTICAL RADAR
    function drawRadar(delta) {
        const centerX = width / 2;
        const centerY = height / 2;
        const radius = Math.min(width, height) * 0.38;

        const brightness = settings.brightness / 100;
        const speed = settings.speed / 50;

        ctx.strokeStyle = `rgba(57, 255, 136, ${0.18 * brightness})`;
        ctx.lineWidth = 1;

        for (let ring = 1; ring <= 4; ring++) {
            ctx.beginPath();
            ctx.arc(
                centerX,
                centerY,
                radius * ring / 4,
                0,
                Math.PI * 2
            );
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.moveTo(centerX - radius, centerY);
        ctx.lineTo(centerX + radius, centerY);
        ctx.moveTo(centerX, centerY - radius);
        ctx.lineTo(centerX, centerY + radius);
        ctx.stroke();

        radarAngle += delta * 0.00035 * speed;

        const gradient = ctx.createConicalGradient
            ? null
            : null;

        ctx.save();
        ctx.translate(centerX, centerY);
        ctx.rotate(radarAngle);

        const sweep = ctx.createLinearGradient(
            0,
            0,
            radius,
            0
        );

        sweep.addColorStop(0, "rgba(57,255,136,0.01)");
        sweep.addColorStop(1, `rgba(57,255,136,${0.35 * brightness})`);

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.arc(0, 0, radius, -0.12, 0.12);
        ctx.closePath();

        ctx.fillStyle = sweep;
        ctx.fill();

        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(radius, 0);
        ctx.strokeStyle = `rgba(57,255,136,${0.8 * brightness})`;
        ctx.stroke();

        ctx.restore();

        // Radar center
        ctx.beginPath();
        ctx.arc(centerX, centerY, 3, 0, Math.PI * 2);
        ctx.fillStyle = "#39ff88";
        ctx.shadowBlur = 12;
        ctx.shadowColor = "#39ff88";
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    function render(timestamp) {
        if (!settings.enabled) {
            animationFrame = null;
            return;
        }

        if (document.hidden) {
            animationFrame = null;
            return;
        }

        const delta = lastFrame
            ? Math.min(timestamp - lastFrame, 50)
            : 16;

        lastFrame = timestamp;

        clearFrame();

        if (settings.effect === "matrix") {
            drawMatrix(delta);
        } else if (settings.effect === "network") {
            drawNetwork(delta);
        } else if (settings.effect === "grid") {
            drawGrid(delta);
        } else if (settings.effect === "radar") {
            drawRadar(delta);
        }

        animationFrame = requestAnimationFrame(render);
    }

    function startAnimation() {
        if (!settings.enabled || animationFrame !== null) return;

        lastFrame = 0;
        animationFrame = requestAnimationFrame(render);
    }

    function stopAnimation() {
        if (animationFrame !== null) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }

        ctx.clearRect(0, 0, width, height);
    }

    function applySettings() {
        syncControls();
        saveSettings();

        initializeEffect();

        if (settings.enabled) {
            startAnimation();
        } else {
            stopAnimation();
        }
    }

    // SETTINGS EVENTS
    toggleButton.addEventListener("click", () => {
        panel.hidden = !panel.hidden;
    });

    effectSelect.addEventListener("change", () => {
        settings.effect = effectSelect.value;
        applySettings();

        addTerminalLine(
            `Live background changed to ${settings.effect.toUpperCase()}`
        );
    });

    speedInput.addEventListener("input", () => {
        settings.speed = Number(speedInput.value);
        speedValue.textContent = `${settings.speed}%`;
        saveSettings();
    });

    brightnessInput.addEventListener("input", () => {
        settings.brightness = Number(brightnessInput.value);
        brightnessValue.textContent = `${settings.brightness}%`;
        saveSettings();
    });

    enableButton.addEventListener("click", () => {
        settings.enabled = !settings.enabled;
        applySettings();

        addTerminalLine(
            `Live background ${settings.enabled ? "enabled" : "disabled"}`
        );
    });

    resetButton.addEventListener("click", () => {
        settings = { ...defaults };
        applySettings();

        addTerminalLine("Live environment settings reset.");
    });

    // Close settings panel when clicking outside it
    document.addEventListener("click", event => {
        if (
            !panel.hidden &&
            !panel.contains(event.target) &&
            !toggleButton.contains(event.target)
        ) {
            panel.hidden = true;
        }
    });

    // Pause animation when browser tab is hidden
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            stopAnimation();
        } else if (settings.enabled) {
            startAnimation();
        }
    });

    window.addEventListener("resize", resizeCanvas);

    syncControls();
    resizeCanvas();

    if (reducedMotion) {
        settings.enabled = false;
        syncControls();
        stopAnimation();
    } else {
        startAnimation();
    }

    console.log("NEXUS live background engine initialized.");
})();


// ==========================================
// INITIALIZE DASHBOARD
// ==========================================

openPage("overview");

addTerminalLine("NEXUS frontend initialized.");
addTerminalLine("Live environment controls initialized.");

console.log("NEXUS // INTEL frontend initialized.");
