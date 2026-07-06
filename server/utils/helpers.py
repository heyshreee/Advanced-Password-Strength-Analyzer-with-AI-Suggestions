import random
import string


def calculate_strength(score):

    if score < 30:
        return "Very Weak"

    elif score < 50:
        return "Weak"

    elif score < 70:
        return "Medium"

    elif score < 90:
        return "Strong"

    return "Very Strong"


def generate_random_string(length=8):

    characters = string.ascii_letters + string.digits

    return "".join(random.choice(characters) for _ in range(length))


def format_feedback(feedback):

    if len(feedback) == 0:
        return ["Excellent! Your password looks secure."]

    return feedback