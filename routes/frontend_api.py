from fastapi import APIRouter
from backend.services.hr_service import ask_hr
from backend.services.profile_service import get_profiles
from backend.services.insight_service import workforce_insights

router = APIRouter(prefix="/frontend", tags=["Frontend"])

@router.get("/profiles")
def profiles():
    return get_profiles()

@router.get("/insights")
def insights():
    return workforce_insights()

from pydantic import BaseModel

class HRMessage(BaseModel):
    user: str
    message: str

@router.post("/hr")
def hr_chat(data: HRMessage):
    reply = ask_hr(data.user, data.message)
    return {"reply": reply}
