from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from backend.database import get_db
from backend.models import Notification

router = APIRouter(prefix="/notifications", tags=["notifications"])


@router.get("/{user}")
def get_notifications(user: str, db: Session = Depends(get_db)):
    return db.query(Notification)\
        .filter(Notification.user == user)\
        .order_by(Notification.id.desc())\
        .limit(50).all()


@router.post("/{id}/read")
def mark_read(id: int, db: Session = Depends(get_db)):
    n = db.query(Notification).filter(Notification.id == id).first()
    if n:
        n.is_read = True
        db.commit()
    return {"status": "ok"}