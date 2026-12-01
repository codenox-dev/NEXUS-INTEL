
import re
import shutil
import subprocess
import tempfile
import threading
from pathlib import Path

from flask import Blueprint, jsonify, request

handle_check_bp = Blueprint("handle_check", __name__)

scan_lock = threading.Lock()

USERNAME_PATTERN = re.compile(r"^[A-Za-z0-9._-]{1,30}$")


@handle_check_bp.route("/api/handles", methods=["POST"])
def check_handle():
    payload = request.get_json(silent=True) or {}
    username = str(payload.get("username", "")).strip()

    if not USERNAME_PATTERN.fullmatch(username):
        return jsonify({
            "error": "Enter a valid username (1-30 letters, numbers, dots, underscores or hyphens)."
        }), 400

    sherlock_path = shutil.which("sherlock")

    if not sherlock_path:
        return jsonify({
            "error": "Sherlock executable was not found in the active environment."
        }), 500

    if not scan_lock.acquire(blocking=False):
        return jsonify({
            "error": "Another scan is already running. Please wait."
        }), 409

    try:
        with tempfile.TemporaryDirectory(prefix="nexus_handle_") as temp_dir:
            report_path = Path(temp_dir) / "report.txt"

            command = [
                sherlock_path,
                "--print-found",
                "--no-color",
                "--timeout", "10",
                "--output", str(report_path),
                username
            ]

            try:
                completed = subprocess.run(
                    command,
                    capture_output=True,
                    text=True,
                    timeout=120,
                    check=False
                )

            except subprocess.TimeoutExpired:
                return jsonify({
                    "error": "Scan exceeded the 120-second time limit."
                }), 504

            report = ""

            if report_path.exists():
                report = report_path.read_text(
                    encoding="utf-8",
                    errors="replace"
                )

            if not report.strip():
                report = completed.stdout or completed.stderr or "No results returned."

            return jsonify({
                "status": "COMPLETE",
                "username": username,
                "return_code": completed.returncode,
                "results": report[:20000]
            })

    except Exception:
        return jsonify({
            "error": "HandleCheck encountered an unexpected error."
        }), 500

    finally:
        scan_lock.release()
