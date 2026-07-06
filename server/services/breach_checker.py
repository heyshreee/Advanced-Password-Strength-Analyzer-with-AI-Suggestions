import hashlib
import requests

def check_password_breach(password):
    # SHA-1 hash the password
    sha1_password = hashlib.sha1(password.encode("utf-8")).hexdigest().upper()

    prefix = sha1_password[:5]
    suffix = sha1_password[5:]

    url = f"https://api.pwnedpasswords.com/range/{prefix}"

    response = requests.get(url)

    if response.status_code != 200:
        return {
            "breached": False,
            "count": 0,
            "message": "Unable to check breach database."
        }

    hashes = response.text.splitlines()

    for h in hashes:
        hash_suffix, count = h.split(":")
        if hash_suffix == suffix:
            return {
                "breached": True,
                "count": int(count),
                "message": f"This password has appeared {count} times in data breaches."
            }

    return {
        "breached": False,
        "count": 0,
        "message": "Good news! This password was not found in known breaches."
    }