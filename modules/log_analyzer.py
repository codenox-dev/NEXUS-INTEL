
import re
from collections import Counter

from flask import Blueprint, jsonify, request

log_analyzer_bp = Blueprint("log_analyzer", __name__)

MAX_FILE_SIZE = 10 * 1024 * 1024

LOG_LEVELS = {
    "ERROR": ["ERROR", "ERR", "CRITICAL", "FATAL"],
    "WARNING": ["WARNING", "WARN"],
    "INFO": ["INFO", "INFORMATION"],
    "DEBUG": ["DEBUG"],
}

TIMESTAMP_PATTERN = re.compile(
    r"\b\d{4}-\d{2}-\d{2}[T ]\d{2}:\d{2}:\d{2}"
    r"(?:\.\d+)?(?:Z|[+-]\d{2}:?\d{2})?\b"
)


def detect_level(line):
    upper_line = line.upper()

    for level, keywords in LOG_LEVELS.items():
        for keyword in keywords:
            pattern = rf"\b{re.escape(keyword)}\b"

            if re.search(pattern, upper_line):
                return level

    return "OTHER"


def analyze_logs(content):
    lines = content.splitlines()

    counts = Counter()
    entries = []
    timestamps = []

    for line_number, line in enumerate(lines, start=1):
        stripped = line.strip()

        if not stripped:
            continue

        level = detect_level(stripped)
        counts[level] += 1

        timestamp_match = TIMESTAMP_PATTERN.search(stripped)
        timestamp = (
            timestamp_match.group(0)
            if timestamp_match else None
        )

        if timestamp:
            timestamps.append(timestamp)

        entries.append({
            "line": line_number,
            "level": level,
            "timestamp": timestamp,
            "message": stripped[:2000]
        })

    return {
        "total_lines": len(lines),
        "analyzed_entries": len(entries),
        "counts": {
            "errors": counts["ERROR"],
            "warnings": counts["WARNING"],
            "info": counts["INFO"],
            "debug": counts["DEBUG"],
            "other": counts["OTHER"]
        },
        "timestamps_found": len(timestamps),
        "first_timestamp": timestamps[0] if timestamps else None,
        "last_timestamp": timestamps[-1] if timestamps else None,
        "entries": entries
    }


@log_analyzer_bp.route("/api/logs", methods=["POST"])
def analyze_log_file():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded."}), 400

    uploaded_file = request.files["file"]

    if not uploaded_file.filename:
        return jsonify({"error": "Please select a file."}), 400

    filename = uploaded_file.filename.replace("\\", "/").split("/")[-1]

    extension = (
        filename.rsplit(".", 1)[-1].lower()
        if "." in filename else ""
    )

    if extension not in {"log", "txt"}:
        return jsonify({
            "error": "Only .log and .txt files are supported."
        }), 400

    data = uploaded_file.stream.read(MAX_FILE_SIZE + 1)

    if len(data) > MAX_FILE_SIZE:
        return jsonify({
            "error": "File exceeds the 10 MB limit."
        }), 413

    if not data:
        return jsonify({"error": "File is empty."}), 400

    try:
        content = data.decode("utf-8-sig")
    except UnicodeDecodeError:
        return jsonify({
            "error": "File must use UTF-8 text encoding."
        }), 400

    report = analyze_logs(content)

    return jsonify({
        "status": "COMPLETE",
        "filename": filename,
        "file_size_bytes": len(data),
        "analysis": report,
        "analysis_notes": [
            "Log file was analyzed as plain text.",
            "File content was not executed.",
            "Log level detection uses keyword matching.",
            "Detected entries are not automatically security incidents."
        ]
    })
