from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from datetime import datetime
from ..database import get_db
from ..models import Task, Employee

from typing import Optional

router = APIRouter(prefix="/tasks", tags=["tasks"])

# ---------------------------------------------------------
# ADMIN: Assign a new task to an employee
# ---------------------------------------------------------
@router.post("/assign")
def assign_task(title: str, emp_id: int,deadline: Optional[str] = None, db: Session = Depends(get_db)):
    # Verify the employee exists first
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Convert deadline string to datetime object if provided
    dt_deadline = datetime.fromisoformat(deadline) if deadline else None

    new_task = Task(
        title=title,
        employee_id=emp_id,
        deadline=dt_deadline,
        status="To Do"
    )
    
    db.add(new_task)
    db.commit()
    db.refresh(new_task)
    return {"message": "Task assigned", "task_id": new_task.id}

# ---------------------------------------------------------
# EMPLOYEE: Get list of tasks for a specific employee
# ---------------------------------------------------------
@router.get("/my-tasks/{emp_id}")
def get_my_tasks(emp_id: int, db: Session = Depends(get_db)):
    tasks = db.query(Task).filter(Task.employee_id == emp_id).all()
    return tasks

# ---------------------------------------------------------
# EMPLOYEE: Update the status of a task
# ---------------------------------------------------------
@router.patch("/{task_id}/status")
def update_task_status(task_id: int, new_status: str, db: Session = Depends(get_db)):
    task = db.query(Task).filter(Task.id == task_id).first()
    if not task:
        raise HTTPException(status_code=404, detail="Task not found")
    
    # ✅ FIX: Explicitly cast to stop the "cannot assign str to Column" error
    setattr(task, "status", new_status) 
    
    db.commit()
    return {"message": f"Task status updated to {new_status}"}