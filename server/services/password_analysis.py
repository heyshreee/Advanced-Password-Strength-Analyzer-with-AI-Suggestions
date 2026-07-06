import re
from zxcvbn import zxcvbn

from services.breach_checker import check_password_breach
from utils.validators import (
    has_uppercase,
    has_lowercase,
    has_number,
    has_special_character,
    has_minimum_length,
    has_repeated_characters,
    has_sequential_characters,
)

from utils.helpers import (
    calculate_strength,
    format_feedback,
)


COMMON_PASSWORDS = [
    "password",
    "123456",
    "123456789",
    "qwerty",
    "admin",
    "welcome",
    "abc123"
]

def analyze_password(password):

    score = 0
    feedback = []

    # Password Length
    if has_minimum_length(password):
        score += 20
    else:
        feedback.append("Use at least 12 characters.")

    # Uppercase
    if has_uppercase(password):
        score += 10
    else:
        feedback.append("Add uppercase letters.")

    # Lowercase
    if has_lowercase(password):
        score += 10
    else:
        feedback.append("Add lowercase letters.")

    # Numbers
    if has_number(password):
        score += 10
    else:
        feedback.append("Add numbers.")

    # Special Characters
    if has_special_character(password):
        score += 20
    else:
        feedback.append("Add special characters.")

    # Common Password
    if password.lower() in COMMON_PASSWORDS:
        feedback.append("This is a commonly used password.")
    else:
        score += 10

    # Repeated Characters
    if has_repeated_characters(password):
        feedback.append("Avoid repeated characters.")
    else:
        score += 10

    # Sequential Characters
    sequences = [
        "123456",
        "abcdef",
        "qwerty",
        "987654"
    ]

    if has_sequential_characters(password):
        feedback.append("Avoid sequential patterns.")
    else:
        score += 10

    # zxcvbn Analysis
    result = zxcvbn(password)

    breach_result = check_password_breach(password)

    # Password Strength
    strength = calculate_strength(score)

    # Format Feedback
    feedback = format_feedback(feedback)

    return {
    "password": password,
    "strength": strength,
    "score": score,
    "zxcvbn_score": result["score"],
    "entropy": round(result["guesses_log10"], 2),
    "crack_time": result["crack_times_display"]["offline_slow_hashing_1e4_per_second"],
    "feedback": feedback,

    "breach": {
        "breached": breach_result["breached"],
        "count": breach_result["count"],
        "message": breach_result["message"]
    }
}