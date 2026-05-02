from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import Employee
from ..ai_models.hr_engine import HRDecisionEngine

router = APIRouter(prefix="/ai", tags=["AI"])

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@router.post("/company/")
def company_ai(_: dict, db: Session = Depends(get_db)):
    employees = db.query(Employee).all()
    engine = HRDecisionEngine(employees)
    return {"answer": engine.company_report()}