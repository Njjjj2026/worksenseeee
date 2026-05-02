from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from datetime import datetime
from statistics import mean, pstdev
import random
import json

from ..database import SessionLocal
from ..models import Employee

router = APIRouter(prefix="/analytics", tags=["Analytics"])


def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
@router.get("/department-risk")
def department_risk(db: Session = Depends(get_db)):

    employees = db.query(Employee).all()

    departments = {}

    # Group by department
    for emp in employees:
        departments.setdefault(emp.department, []).append(emp)

    results = []

    for dept, emps in departments.items():

        salaries = [e.salary for e in emps]
        avg_salary = mean(salaries)
        salary_variance = pstdev(salaries) if len(salaries) > 1 else 0

        # Simulated performance proxy
        avg_performance = min(100, 60 + (avg_salary / 100000) * 10)

        # Promotion pressure (high performers / team size)
        high_earners = len([e for e in emps if e.salary > avg_salary])
        promotion_pressure = (high_earners / len(emps)) * 100

        # Risk score calculation
        risk_score = (
            (100 - avg_performance) * 0.4 +
            promotion_pressure * 0.3 +
            (salary_variance / 10000) * 0.3
        )

        risk_score = round(min(100, risk_score), 1)

        if risk_score > 70:
            risk_label = "High Risk"
        elif risk_score > 50:
            risk_label = "Watch"
        else:
            risk_label = "Healthy"

        results.append({
            "department": dept,
            "avg_performance": round(avg_performance, 1),
            "promotion_pressure": round(promotion_pressure, 1),
            "risk_score": risk_score,
            "risk_label": risk_label
        })

    return results
@router.get("/employee/{emp_id}/performance")
def employee_performance(emp_id: int, db: Session = Depends(get_db)):

    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        return {"error": "Employee not found"}

    # --- Department salary average ---
    dept_emps = db.query(Employee).filter(
        Employee.department == emp.department
    ).all()

    dept_avg_salary = mean([e.salary for e in dept_emps]) if dept_emps else emp.salary

    salary_ratio = emp.salary / dept_avg_salary
    salary_score = min(100, max(50, salary_ratio * 80))

    # --- Tenure ---
    if emp.joining_date:
        years = (datetime.now().date() - emp.joining_date).days / 365
    else:
        years = 1

    tenure_score = min(100, 60 + years * 5)

    # --- Skills count ---
    try:
        skills = json.loads(emp.skills) if emp.skills else []
    except:
        skills = []

    skill_score = min(100, 60 + len(skills) * 5)

    # --- Base performance ---
    performance_base = (salary_score * 0.4) + (tenure_score * 0.3)

    # --- Monthly performance trend ---
    scores = []
    current = performance_base

    for month in ["Jan", "Feb", "Mar", "Apr", "May"]:
        fluctuation = random.uniform(-2, 3)
        current = min(100, max(60, current + fluctuation))
        scores.append({
            "month": month,
            "score": round(current, 1)
        })

    # --- Promotion Readiness ---
    promotion_score = (
        performance_base * 0.4 +
        tenure_score * 0.2 +
        skill_score * 0.2 +
        salary_score * 0.2
    )

    promotion_score = round(min(100, promotion_score), 1)

    # --- Promotion Level ---
    if promotion_score > 85:
        promotion_label = "Strong Promotion Candidate"
    elif promotion_score > 75:
        promotion_label = "Promotion Ready Soon"
    elif promotion_score > 65:
        promotion_label = "Develop Further"
    else:
        promotion_label = "Not Ready"

    # --- Goal completion ---
    completed = int((performance_base / 100) * 10)
    total = 10

    return {
        "scores": scores,
        "goals": {
            "completed": completed,
            "total": total
        },
        "promotion": {
            "score": promotion_score,
            "label": promotion_label
        }
    }

