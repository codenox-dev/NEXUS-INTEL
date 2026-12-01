# NEXUS // INTEL

### Cybersecurity Intelligence Workstation

NEXUS // INTEL is a lightweight, Kali-inspired cybersecurity intelligence workstation built with Python and Flask.

It combines multiple reconnaissance, analysis, and intelligence utilities into one unified local web dashboard.

---

## ⚡ Features

| Module | Description |
|---|---|
| 🌐 IP Intelligence | IP address lookup, geolocation estimates, ISP and ASN information |
| 🔎 DNS Recon | DNS record analysis including A, AAAA, MX, NS and TXT |
| 👤 HandleCheck | Public username availability checks using Sherlock |
| 📁 File Forensics | File metadata, signature detection and SHA-256 hashing |
| 📊 Log Analyzer | Log parsing, event classification and timestamp detection |
| 🔐 Authentication | Password-protected local dashboard |
| 🎨 Dashboard | Dark, futuristic cybersecurity interface |

---

## 🛠️ Tech Stack

- Python 3
- Flask
- HTML5
- CSS3
- JavaScript
- Requests
- dnspython
- Rich
- Sherlock Project

---

## 💻 Requirements

- Windows 10/11
- Python 3.10 or newer
- Internet connection for online intelligence modules
- Git (optional)

---

## 🚀 Installation

### 1. Download the project

Clone the repository:

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

Or download the ZIP from GitHub and extract it.

### 2. Enter the project directory

```powershell
cd NEXUS-INTEL
```

### 3. Create a virtual environment

```powershell
python -m venv .venv
```

### 4. Activate the virtual environment

```powershell
.\.venv\Scripts\Activate.ps1
```

If PowerShell blocks activation, run:

```powershell
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass
```

Then activate again:

```powershell
.\.venv\Scripts\Activate.ps1
```

### 5. Install dependencies

```powershell
pip install -r requirements.txt
```

---

## 🔐 Security Setup

Before launching NEXUS for the first time, configure local authentication:

```powershell
python setup_security.py
```

You will be prompted to:

1. Create a password.
2. Confirm your password.
3. Generate your local security configuration.

Your password is stored as a password hash, not as plaintext.

**Important:** Never upload or share:

- `instance/nexus_security.json`
- `.env` files containing credentials
- Private API keys or secrets

Each installation should have its own security configuration.

---

## ▶️ Launch NEXUS

Start the dashboard:

```powershell
python main.py dashboard
```

Open your browser and visit:

```text
http://127.0.0.1:5000
```

Log in using the password configured during security setup.

To stop the server, press:

```text
CTRL + C
```

---

## 📂 Project Structure

```text
NEXUS-INTEL/
│
├── core/
│
├── dashboard/
│   ├── __init__.py
│   ├── app.py
│   │
│   ├── templates/
│   │   ├── index.html
│   │   └── login.html
│   │
│   └── static/
│       ├── style.css
│       ├── app.js
│       ├── handle_check.js
│       └── theme.js
│
├── data/
│
├── modules/
│   ├── __init__.py
│   ├── handle_check.py
│   ├── file_forensics.py
│   └── log_analyzer.py
│
├── instance/
│   └── nexus_security.json
│
├── setup_security.py
├── main.py
├── requirements.txt
├── .gitignore
└── README.md
```

---

## 🔄 Updating Dependencies

If you install additional Python packages, update the dependency list:

```powershell
pip freeze > requirements.txt
```

---

## 🔒 Security & Usage

- NEXUS is designed as a local workstation.
- The dashboard binds to `127.0.0.1` by default.
- IP geolocation results are approximate and do not identify an exact person or address.
- HandleCheck should only be used for accounts you own or are authorized to audit.
- File analysis does not execute uploaded files.
- File signature detection is not a complete malware scan.
- Use reconnaissance features responsibly and only on authorized targets.

---

## 📌 Project Status

**Current Version:** 0.1  
**Status:** Operational / Active Development  
**Platform:** Windows  
**Interface:** Local Web Dashboard

---

## 👨‍💻 Credits

Designed and developed as an independent cybersecurity workstation project.

**NEXUS // INTEL**

*One workstation. Multiple intelligence capabilities.*
