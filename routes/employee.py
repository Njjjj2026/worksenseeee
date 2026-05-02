from fastapi import APIRouter, Depends, HTTPException, Header
from sqlalchemy.orm import Session
from pydantic import BaseModel
from typing import List, Optional
import jwt

from ..database import SessionLocal
from ..models import Employee, User
from passlib.context import CryptContext

router = APIRouter(prefix="/employees", tags=["Employees"])

# Make sure ALGORITHM and SECRET_KEY match your login file exactly!
SECRET_KEY = "your_secret_key"
ALGORITHM = "HS256"



# Initialize the password hashing context
pwd_context = CryptContext(schemes=["bcrypt"], deprecated="auto")


# ---------------- DATABASE ----------------
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()


# ---------------- SCHEMAS ----------------
class EmployeeCreate(BaseModel):
    name: str
    department: str
    role: str
    salary: float
    email: str
    password: str

class EmployeeUpdate(BaseModel):
    name: Optional[str] = None
    department: Optional[str] = None
    role: Optional[str] = None
    salary: Optional[float] = None

class EmployeeOut(BaseModel):
    id: int
    name: str
    department: str
    role: str
    salary: float

    class Config:
        from_attributes = True

# 🆕 Schema for /profile/me to ensure employee_id is sent to frontend
class UserOut(BaseModel):
    id: int
    name: str
    email: str
    role: str
    employee_id: Optional[int] = None

    class Config:
        from_attributes = True


# ---------------- AUTH HELPERS ----------------

def get_current_user(token: str = Header(...)):
    """
    Decodes the token and returns the payload.
    """
    try:
        # Clean the token string
        clean_token = token.replace('"', '').replace("'", "")
        # ✅ Use the specific ALGORITHM you defined in auth
        decoded = jwt.decode(clean_token, SECRET_KEY, algorithms=[ALGORITHM])
        return decoded
    except Exception as e:
        print(f"JWT Decode Error: {e}")
        raise HTTPException(status_code=401, detail="Invalid or expired token")

def admin_only(user):
    # Payload is a dict, so .get() is safe
    if user.get("role") != "admin":
        raise HTTPException(status_code=403, detail="Admin access required")


# ---------------- ROUTES ----------------

@router.get("/profile/me", response_model=UserOut)
def get_me(db: Session = Depends(get_db), payload=Depends(get_current_user)):
    """
    Fetches the full user record based on the ID stored in the JWT.
    """
    # ✅ FIX: Change 'id' to 'user_id' to match your Login function!
    uid = payload.get("user_id") 
    
    if not uid:
        print("❌ Payload decoded but 'user_id' key is missing!")
        raise HTTPException(status_code=400, detail="Token payload is missing user_id")

    # Fetch from database
    user_record = db.query(User).filter(User.id == uid).first()
    
    if not user_record:
        print(f"❌ User with ID {uid} not found in database.")
        raise HTTPException(status_code=404, detail="User not found")
        
    return user_record


@router.post("/", response_model=EmployeeOut)
def create_employee(
    emp: EmployeeCreate, 
    db: Session = Depends(get_db), 
    payload=Depends(get_current_user)
):
    admin_only(payload)

    # 1. Create Employee
    new_emp = Employee(
        name=emp.name, 
        department=emp.department, 
        role=emp.role, 
        salary=emp.salary
    )
    db.add(new_emp)
    db.commit()
    db.refresh(new_emp)

    # 2. Create User Login
    new_user = User(
        name=emp.name,
        email=emp.email,
        password=pwd_context.hash(emp.password), # Ensure pwd_context is defined!
        role="employee",
        employee_id=new_emp.id
    )
    db.add(new_user)
    db.commit()

    return new_emp

@router.get("/", response_model=List[EmployeeOut])
def get_employees(
    db: Session = Depends(get_db),
    payload=Depends(get_current_user)
):
    admin_only(payload)
    return db.query(Employee).all()


@router.get("/{emp_id}", response_model=EmployeeOut)
def get_employee(
    emp_id: int,
    db: Session = Depends(get_db),
    payload=Depends(get_current_user)
):
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    # Security: Employees can only view themselves
    if payload["role"] == "employee" and payload.get("employee_id") != emp_id:
        raise HTTPException(status_code=403, detail="Access denied")

    return emp


@router.put("/{emp_id}", response_model=EmployeeOut)
def update_employee(
    emp_id: int,
    data: EmployeeUpdate,
    db: Session = Depends(get_db),
    payload=Depends(get_current_user)
):
    admin_only(payload)
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    if data.name: emp.name = data.name
    if data.department: emp.department = data.department
    if data.role: emp.role = data.role
    if data.salary: emp.salary = data.salary

    db.commit()
    db.refresh(emp)
    return emp









@router.delete("/{emp_id}")
def delete_employee(
    emp_id: int, 
    db: Session = Depends(get_db), 
    payload=Depends(get_current_user)
):
    admin_only(payload)
    
    # 1. Find the employee
    emp = db.query(Employee).filter(Employee.id == emp_id).first()
    if not emp:
        raise HTTPException(status_code=404, detail="Employee not found")

    # 2. Delete the linked User account first (to avoid Foreign Key errors)
    db.query(User).filter(User.employee_id == emp_id).delete()
    
    # 3. Delete the Employee
    db.delete(emp)
    db.commit()
    
    return {"message": "Employee and linked user account deleted"}