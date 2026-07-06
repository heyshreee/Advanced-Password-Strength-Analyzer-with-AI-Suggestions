from fastapi import APIRouter
from pydantic import BaseModel

from services.password_analysis import analyze_password
from services.gemini_service import get_ai_suggestion

router = APIRouter(
    prefix="/gemini",
    tags=["Google Gemini"]
)

class PasswordRequest(BaseModel):
    password: str


@router.post("/")
def gemini(request: PasswordRequest):

    analysis = analyze_password(request.password)

    suggestion = get_ai_suggestion(analysis)

    return suggestion