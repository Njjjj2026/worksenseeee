from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Employee
from ..services.org_chart import build_tree

router = APIRouter(prefix="/org-chart", tags=["Org Chart"])

@router.get("/")
def get_org_chart(db: Session = Depends(get_db)):
    employees = db.query(Employee).all()
    return build_tree(employees)