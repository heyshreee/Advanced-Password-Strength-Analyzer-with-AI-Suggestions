from fastapi import APIRouter

from services.password_generator import generate_password

router = APIRouter(
    prefix="/generate",
    tags=["Password Generator"]
)

@router.get("/")
def generate(
    length: int = 16,
    uppercase: bool = True,
    lowercase: bool = True,
    numbers: bool = True,
    symbols: bool = True
):

    return generate_password(
        length,
        uppercase,
        lowercase,
        numbers,
        symbols
    )