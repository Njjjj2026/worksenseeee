from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from ..database import get_db
from ..models import Employee
from ..ai_models.profile_ai import build_profile
from ..services.profile_service import get_full_profile

router = APIRouter(prefix="/profile", tags=["profile"])

# =========================================================
# ✅ FIX 1: THE "ME" ROUTE (Must be FIRST)
# =========================================================
@router.get("/me")
def get_my_profile(db: Session = Depends(get_db)):
    # 🚨 Change this ID if your database uses a different number (like 0 or 2)
    emp = db.query(Employee).filter(Employee.id == 1).first() 
    if not emp:
        # This is the line triggering your error!
        return {"detail": "Employee not found"} 
    return emp
    
    emp_dict = {
        "id": emp.id,
        "name": emp.name,
        "department": emp.department,
        "role": emp.role,
        "salary": emp.salary
    }
    return build_profile(emp_dict, None)

# =========================================================
# ✅ FIX 2: THE DYNAMIC ROUTE (Must be SECOND)
# =========================================================
@router.get("/{emp_id}")
def employee_profile(emp_id: int, db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    emp_dict = {
        "id": emp.id,
        "name": emp.name,
        "department": emp.department,
        "role": emp.role,
        "salary": emp.salary
    }
    return build_profile(emp_dict, None)

@router.get("/{employee_id}/full")
def full_profile(employee_id: int, db: Session = Depends(get_db)):
    data = get_full_profile(db, employee_id)
    if not data:
        raise HTTPException(status_code=404, detail="Employee not found")
    return data