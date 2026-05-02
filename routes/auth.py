from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from pydantic import BaseModel

from ..database import get_db
from ..models import User
from passlib.context import CryptContext

from jose import jwt   # ✅ better for FastAPI

router = APIRouter()

pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")

SECRET_KEY = "your_secret_key"
ALGORITHM = "HS256"


# ---------------- SCHEMA ----------------
class LoginRequest(BaseModel):
    email: str
    password: str


# ---------------- LOGIN ----------------
@router.post("/login")
def login(data: LoginRequest, db: Session = Depends(get_db)):

    user = db.query(User).filter(User.email == data.email).first()

    if not user:
        raise HTTPException(status_code=401, detail="User not found")

    if not pwd_context.verify(data.password, user.password):
        raise HTTPException(status_code=401, detail="Wrong password")

    # create JWT
    token = jwt.encode(
        {
            "user_id": user.id,
            "role": user.role,
            "employee_id": user.employee_id
        },
        SECRET_KEY,
        algorithm=ALGORITHM
    )

    return {
        "access_token": token,
        "role": user.role,
        "name": user.name,
        "employee_id": user.employee_id   # ✅ important
    }