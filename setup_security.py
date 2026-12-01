
import json
import secrets
from pathlib import Path
from getpass import getpass

from werkzeug.security import generate_password_hash


PROJECT_DIR = Path(__file__).resolve().parent
INSTANCE_DIR = PROJECT_DIR / "instance"
SECURITY_FILE = INSTANCE_DIR / "nexus_security.json"


def main():
    INSTANCE_DIR.mkdir(exist_ok=True)

    if SECURITY_FILE.exists():
        print("Security is already configured.")
        print("NEXUS security setup was not changed.")
        return

    print("\nNEXUS // INTEL SECURITY SETUP")
    print("--------------------------------")

    password = getpass("Create your NEXUS password: ")
    confirmation = getpass("Confirm your password: ")

    if len(password) < 12:
        print("Password must contain at least 12 characters.")
        return

    if password != confirmation:
        print("Passwords do not match.")
        return

    security_data = {
        "secret_key": secrets.token_hex(32),
        "password_hash": generate_password_hash(password)
    }

    SECURITY_FILE.write_text(
        json.dumps(security_data, indent=4),
        encoding="utf-8"
    )

    print("\nNEXUS SECURITY CONFIGURED.")
    print("Security credentials stored locally.")
    print("Never share instance/nexus_security.json.")


if __name__ == "__main__":
    main()
