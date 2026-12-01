
(() => {
    const workspace = document.getElementById("workspace");

    function renderHandleCheck() {
        workspace.innerHTML = `
            <div class="page-header">
                <h2>HANDLE CHECK</h2>
                <p>PUBLIC PROFILE SELF-AUDIT</p>
            </div>

            <div class="panel">
                <h3>USERNAME ANALYSIS</h3>

                <p>
                    Check a username you own or are authorized to audit
                    against publicly accessible profile listings.
                </p>

                <form id="handle-form">
                    <label for="handle-username">USERNAME</label>

                    <div class="dns-input-row">
                        <input
                            id="handle-username"
                            type="text"
                            maxlength="30"
                            placeholder="Enter username..."
                            autocomplete="off"
                            required
                        >

                        <button type="submit" id="handle-run">
                            SCAN
                        </button>
                    </div>
                </form>

                <p id="handle-status">
                    SYSTEM READY — AWAITING INPUT
                </p>

                <pre id="handle-results"></pre>
                <div id="handle-export"></div>
            </div>
        `;

        setupHandleCheck();
    }

    function setupHandleCheck() {
        const form = document.getElementById("handle-form");
        const input = document.getElementById("handle-username");
        const button = document.getElementById("handle-run");
        const status = document.getElementById("handle-status");
        const results = document.getElementById("handle-results");
        const exportArea = document.getElementById("handle-export");

        form.addEventListener("submit", async event => {
            event.preventDefault();

            const username = input.value.trim();

            if (!username) return;

            button.disabled = true;
            status.textContent = "SCANNING PUBLIC PROFILE LISTINGS...";
            results.textContent = "";
            exportArea.innerHTML = "";

            try {
                const response = await fetch("/api/handles", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({ username })
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || "HandleCheck failed.");
                }

                results.textContent = data.results;

                status.textContent =
                    `SCAN COMPLETE — ${data.username}`;

                const report = {
                    module: "NEXUS HANDLE CHECK",
                    username: data.username,
                    status: data.status,
                    generated_at: new Date().toISOString(),
                    results: data.results
                };

                const exportButton = document.createElement("button");
                exportButton.type = "button";
                exportButton.textContent = "EXPORT JSON REPORT";

                exportButton.addEventListener("click", () => {
                    const blob = new Blob(
                        [JSON.stringify(report, null, 2)],
                        { type: "application/json" }
                    );

                    const url = URL.createObjectURL(blob);
                    const link = document.createElement("a");

                    link.href = url;
                    link.download = "nexus-handle-report.json";
                    link.click();

                    URL.revokeObjectURL(url);
                });

                exportArea.appendChild(exportButton);

            } catch (error) {
                status.textContent = `ERROR: ${error.message}`;
                results.textContent = "";
            } finally {
                button.disabled = false;
            }
        });
    }

    // Existing navigation listener runs first because app.js
    // is loaded before this file.
    document.querySelectorAll('[data-page="handles"]').forEach(button => {
        button.addEventListener("click", renderHandleCheck);
    });
})();
