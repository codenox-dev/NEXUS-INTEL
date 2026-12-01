
import re
import ipaddress
import json
import requests
import dns.resolver
import dns.exception

from pathlib import Path
from functools import wraps

from flask import (
    Flask, render_template, jsonify, request,
    redirect, url_for, session
)

from werkzeug.security import check_password_hash

from modules.handle_check import handle_check_bp
from modules.file_forensics import file_forensics_bp
from modules.log_analyzer import log_analyzer_bp


# ==========================================
# APPLICATION CONFIGURATION
# ==========================================

app = Flask(__name__)

PROJECT_DIR = Path(__file__).resolve().parent.parent
SECURITY_FILE = PROJECT_DIR / "instance" / "nexus_security.json"

if not SECURITY_FILE.exists():
    raise RuntimeError(
        "NEXUS security is not configured. Run python setup_security.py first."
    )

with SECURITY_FILE.open("r", encoding="utf-8") as security_file:
    security_data = json.load(security_file)

app.secret_key = security_data["secret_key"]

PASSWORD_HASH = security_data["password_hash"]

app.config["MAX_CONTENT_LENGTH"] = 11 * 1024 * 1024
app.config["SESSION_COOKIE_HTTPONLY"] = True
app.config["SESSION_COOKIE_SAMESITE"] = "Lax"
app.config["SESSION_COOKIE_SECURE"] = False


# ==========================================
# MODULE REGISTRATION
# ==========================================

app.register_blueprint(handle_check_bp)
app.register_blueprint(file_forensics_bp)
app.register_blueprint(log_analyzer_bp)


# ==========================================
# AUTHENTICATION
# ==========================================

@app.before_request
def require_login():

    if request.endpoint == "login":
        return

    if request.endpoint == "static":
        return

    if session.get("authenticated"):
        return

    if request.path.startswith("/api/"):
        return jsonify({
            "error": "Authentication required.",
            "status": "UNAUTHORIZED"
        }), 401

    return redirect(url_for("login"))


@app.route("/login", methods=["GET", "POST"])
def login():

    if session.get("authenticated"):
        return redirect(url_for("home"))

    error = None

    if request.method == "POST":

        password = request.form.get("password", "")

        if check_password_hash(PASSWORD_HASH, password):
            session.clear()
            session["authenticated"] = True
            session.permanent = True

            return redirect(url_for("home"))

        error = "ACCESS DENIED — INVALID PASSWORD"

    return render_template("login.html", error=error)


@app.route("/logout", methods=["POST"])
def logout():

    session.clear()

    return redirect(url_for("login"))


# ==========================================
# HOME
# ==========================================

@app.route("/")
def home():
    return render_template("index.html")


# ==========================================
# DNS RECON
# ==========================================

@app.route("/api/dns")
def dns_lookup():

    domain = request.args.get("domain", "").strip().lower()

    if not domain:
        return jsonify({"error": "Please enter a domain."}), 400

    domain_pattern = (
        r"(?=.{1,253}$)"
        r"(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+"
        r"[a-z]{2,63}"
    )

    if not re.fullmatch(domain_pattern, domain):
        return jsonify({"error": "Invalid domain format."}), 400

    resolver = dns.resolver.Resolver()
    resolver.timeout = 3
    resolver.lifetime = 5

    record_types = ["A", "AAAA", "MX", "NS", "TXT"]
    results = {}

    for record_type in record_types:

        try:
            answers = resolver.resolve(domain, record_type)

            results[record_type] = [
                str(answer).strip('"') for answer in answers
            ]

        except (
            dns.resolver.NoAnswer,
            dns.resolver.NXDOMAIN,
            dns.resolver.NoNameservers,
            dns.exception.Timeout
        ):
            results[record_type] = []

        except Exception:
            results[record_type] = []

    return jsonify({
        "status": "SUCCESS",
        "domain": domain,
        "results": results
    })


# ==========================================
# IP INTELLIGENCE
# ==========================================

@app.route("/api/ip")
def ip_intelligence():

    ip_address_input = request.args.get("ip", "").strip()

    if not ip_address_input:
        return jsonify({"error": "Please enter an IP address."}), 400

    try:
        parsed_ip = ipaddress.ip_address(ip_address_input)

    except ValueError:
        return jsonify({"error": "Invalid IP address."}), 400

    if not parsed_ip.is_global:
        return jsonify({
            "error": "Only globally routable public IP addresses are supported."
        }), 400

    try:
        response = requests.get(
            f"https://ipwho.is/{parsed_ip}",
            timeout=10
        )

        response.raise_for_status()
        data = response.json()

        if not data.get("success", False):
            return jsonify({
                "error": data.get("message", "IP lookup failed.")
            }), 400

        connection = data.get("connection") or {}
        timezone_data = data.get("timezone")

        timezone = (
            timezone_data.get("id", "")
            if isinstance(timezone_data, dict)
            else ""
        )

        latitude = data.get("latitude")
        longitude = data.get("longitude")

        try:
            latitude = float(latitude)
            longitude = float(longitude)

            if not (-90 <= latitude <= 90):
                latitude = None

            if not (-180 <= longitude <= 180):
                longitude = None

        except (TypeError, ValueError):
            latitude = None
            longitude = None

        return jsonify({
            "status": "SUCCESS",
            "ip": data.get("ip", str(parsed_ip)),
            "version": data.get("type", ""),
            "country": data.get("country", ""),
            "region": data.get("region", ""),
            "city": data.get("city", ""),
            "latitude": latitude,
            "longitude": longitude,
            "isp": connection.get("isp", ""),
            "organization": connection.get("org", ""),
            "asn": connection.get("asn", ""),
            "timezone": timezone
        })

    except requests.RequestException:
        return jsonify({
            "error": "Unable to connect to the IP intelligence service."
        }), 502

    except Exception:
        return jsonify({
            "error": "An unexpected IP lookup error occurred."
        }), 500


# ==========================================
# SYSTEM STATUS
# ==========================================

@app.route("/api/status")
def system_status():

    return jsonify({
        "system": "NEXUS // INTEL",
        "status": "ONLINE",
        "modules": {
            "dns_recon": "ONLINE",
            "ip_intelligence": "ONLINE",
            "handle_check": "ONLINE",
            "file_forensics": "ONLINE",
            "log_analyzer": "ONLINE"
        }
    })


# ==========================================
# ERROR HANDLING
# ==========================================

@app.errorhandler(413)
def file_too_large(error):

    return jsonify({
        "error": "Uploaded file exceeds the 10 MB limit."
    }), 413


@app.errorhandler(404)
def page_not_found(error):

    return jsonify({
        "error": "Requested endpoint was not found."
    }), 404


@app.errorhandler(500)
def internal_server_error(error):

    return jsonify({
        "error": "Internal server error."
    }), 500


# ==========================================
# START SERVER
# ==========================================

if __name__ == "__main__":

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
