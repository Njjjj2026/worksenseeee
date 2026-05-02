from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models import Employee
from ..ai_models.hr_engine import HRDecisionEngine
from fastapi.responses import StreamingResponse
import time

router = APIRouter(prefix="/ai", tags=["AI"])

# ✅ 1. ADD THIS BACK - It's the "engine" that handles database connections
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# ✅ 2. Static route FIRST (The "me" helper)
@router.get("/employee/me")
def get_my_ai_report(db: Session = Depends(get_db)):
    # Points to Aman Verma (ID 1)
    emp_id = 1 
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        return {"insight": "Employee not found"}
    
    engine = HRDecisionEngine(db.query(Employee).all())
    return {"insight": engine.employee_report(emp)}

# ✅ 3. Dynamic route SECOND (The {emp_id} route)
@router.get("/employee/{emp_id}")
def employee_ai(emp_id: int, db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        return {"insight": "Employee not found"}

    engine = HRDecisionEngine(db.query(Employee).all())
    return {"insight": engine.employee_report(emp)}

# ✅ 4. Streaming route
@router.get("/employee/{emp_id}/stream")
def employee_ai_stream(emp_id: int, db: Session = Depends(get_db)):
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        def err():
            yield "Employee not found"
        return StreamingResponse(err(), media_type="text/plain")

    engine = HRDecisionEngine(db.query(Employee).all())
    full_text = engine.employee_report(emp)

    def generate():
        words = full_text.split(" ")
        for w in words:
            yield w + " "
            time.sleep(0.025) 
    return StreamingResponse(generate(), media_type="text/plain")