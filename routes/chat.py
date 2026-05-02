from fastapi import APIRouter
from pydantic import BaseModel
from datetime import datetime

router = APIRouter(prefix="/chat", tags=["Chat"])


# -------- Request schema --------
class ChatRequest(BaseModel):
    channel: str
    sender: str
    message: str


# In-memory channel storage
CHANNELS = {
    "general": [],
    "hr": [],
    "announcements": [],
    "random": []
}


# ---------- GET MESSAGES ----------
@router.get("/messages/{channel}")
def get_messages(channel: str):
    return CHANNELS.get(channel, [])


# ---------- SEND MESSAGE ----------
@router.post("/send")
def send_message(data: ChatRequest):

    if not data.message.strip():
        return {"status": "empty"}

    if data.channel not in CHANNELS:
        CHANNELS[data.channel] = []

    msg = {
        "sender": data.sender,
        "message": data.message,
        "time": datetime.now().strftime("%H:%M")
    }

    CHANNELS[data.channel].append(msg)

    return {"status": "sent"}
