from fastapi import APIRouter
from pydantic import BaseModel

from services.password_analysis import analyze_password

router = APIRouter(
    prefix="/analyze",
    tags=["Password Analyzer"]
)

class PasswordRequest(BaseModel):
    password: str


@router.post("/")
def analyze(request: PasswordRequest):

    result = analyze_password(request.password)

    return result