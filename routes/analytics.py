from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import Employee
from ..services.company_analytics import generate_company_analytics

router = APIRouter(prefix="/analytics", tags=["Analytics"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


@router.get("/company")
def company_analytics(db: Session = Depends(get_db)):
    employees = db.query(Employee).all()
    return generate_company_analytics(employees)