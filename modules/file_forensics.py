
import hashlib
import json
import mimetypes
from pathlib import Path

from flask import Blueprint, jsonify, request

file_forensics_bp = Blueprint("file_forensics", __name__)

MAX_FILE_SIZE = 10 * 1024 * 1024

SIGNATURES = [
    ("PDF", b"%PDF-", ".pdf", "application/pdf"),
    ("PNG", b"\x89PNG\r\n\x1a\n", ".png", "image/png"),
    ("JPEG", b"\xff\xd8\xff", ".jpg", "image/jpeg"),
    ("GIF", b"GIF87a", ".gif", "image/gif"),
    ("GIF", b"GIF89a", ".gif", "image/gif"),
    ("ZIP", b"PK\x03\x04", ".zip", "application/zip"),
    ("GZIP", b"\x1f\x8b", ".gz", "application/gzip"),
    ("ELF", b"\x7fELF", "", "application/x-elf"),
    (
        "Windows executable",
        b"MZ",
        ".exe",
        "application/vnd.microsoft.portable-executable"
    ),
    (
        "SQLite database",
        b"SQLite format 3\x00",
        ".db",
        "application/vnd.sqlite3"
    ),
]


def identify_file(data):

    # Check known file signatures first.
    for name, signature, extension, mime_type in SIGNATURES:
        if data.startswith(signature):
            return {
                "type": name,
                "expected_extension": extension,
                "mime_type": mime_type
            }

    # RIFF-based formats.
    if data.startswith(b"RIFF") and data[8:12] == b"WEBP":
        return {
            "type": "WEBP image",
            "expected_extension": ".webp",
            "mime_type": "image/webp"
        }

    if data.startswith(b"RIFF") and data[8:12] == b"WAVE":
        return {
            "type": "WAV audio",
            "expected_extension": ".wav",
            "mime_type": "audio/wav"
        }

    # MP3 audio.
    if data.startswith(b"ID3"):
        return {
            "type": "MP3 audio",
            "expected_extension": ".mp3",
            "mime_type": "audio/mpeg"
        }

    # Content-based JSON identification.
    try:
        text = data.decode("utf-8-sig")
        json.loads(text)

        return {
            "type": "JSON document",
            "expected_extension": ".json",
            "mime_type": "application/json"
        }

    except (UnicodeDecodeError, json.JSONDecodeError):
        pass

    return {
        "type": "Unknown / unrecognized",
        "expected_extension": None,
        "mime_type": None
    }


@file_forensics_bp.route("/api/forensics", methods=["POST"])
def analyze_file():

    if "file" not in request.files:
        return jsonify({"error": "No file uploaded."}), 400

    uploaded_file = request.files["file"]

    if not uploaded_file.filename:
        return jsonify({"error": "Please select a file."}), 400

    data = uploaded_file.stream.read(MAX_FILE_SIZE + 1)

    if len(data) > MAX_FILE_SIZE:
        return jsonify({
            "error": "File exceeds the 10 MB limit."
        }), 413

    if not data:
        return jsonify({"error": "File is empty."}), 400

    filename = Path(uploaded_file.filename).name
    extension = Path(filename).suffix.lower()

    detected = identify_file(data)
    guessed_mime, _ = mimetypes.guess_type(filename)

    expected_extension = detected["expected_extension"]

    if expected_extension is None:
        extension_status = "UNVERIFIED"
    elif extension == expected_extension:
        extension_status = "MATCH"
    elif extension == ".jpeg" and expected_extension == ".jpg":
        extension_status = "MATCH"
    else:
        extension_status = "MISMATCH"

    sha256_hash = hashlib.sha256(data).hexdigest()

    return jsonify({
        "status": "COMPLETE",

        "metadata": {
            "filename": filename,
            "extension": extension or "No extension",
            "file_size_bytes": len(data),
            "file_size_kb": round(len(data) / 1024, 2),
            "guessed_mime_type": guessed_mime or "Unknown"
        },

        "identification": {
            "detected_type": detected["type"],
            "signature_mime_type": detected["mime_type"],
            "expected_extension": expected_extension or "Unknown",
            "extension_status": extension_status
        },

        "integrity": {
            "algorithm": "SHA-256",
            "hash": sha256_hash
        },

        "analysis_notes": [
            "File content was analyzed without execution.",
            "File was not permanently stored.",
            "JSON identification checks syntax, not schema or safety.",
            "File signature identification is not a malware scan."
        ]
    })
