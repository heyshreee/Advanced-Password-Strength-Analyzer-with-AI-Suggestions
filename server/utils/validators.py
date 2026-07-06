import re


def has_uppercase(password):
    return bool(re.search(r"[A-Z]", password))


def has_lowercase(password):
    return bool(re.search(r"[a-z]", password))


def has_number(password):
    return bool(re.search(r"\d", password))


def has_special_character(password):
    return bool(re.search(r"[!@#$%^&*(),.?\":{}|<>]", password))


def has_minimum_length(password, length=12):
    return len(password) >= length


def has_repeated_characters(password):
    return bool(re.search(r"(.)\1{2,}", password))


def has_sequential_characters(password):
    sequences = [
        "123456",
        "abcdef",
        "qwerty",
        "987654"
    ]

    password = password.lower()

    return any(seq in password for seq in sequences)