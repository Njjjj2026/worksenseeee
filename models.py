from sqlalchemy import String, Integer, Float, ForeignKey, Date, Text
from datetime import date
from sqlalchemy.orm import Mapped, mapped_column, relationship
from .database import Base


# ================= EMPLOYEE =================
class Employee(Base):
    __tablename__ = "employees"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    # --- basic info ---
    name: Mapped[str] = mapped_column(String)
    department: Mapped[str] = mapped_column(String)
    role: Mapped[str] = mapped_column(String)
    salary: Mapped[float] = mapped_column(Float)

    # --- professional identity ---
    employee_code: Mapped[str | None] = mapped_column(String, unique=True, nullable=True)
    joining_date: Mapped[date | None] = mapped_column(Date, nullable=True)
    employment_type: Mapped[str | None] = mapped_column(String, nullable=True)
    work_location: Mapped[str | None] = mapped_column(String, nullable=True)
    shift_timing: Mapped[str | None] = mapped_column(String, nullable=True)
    
    # 🔥 FIX 1: Added ondelete="SET NULL". If a manager is deleted, their subordinates won't crash the system.
    manager_id: Mapped[int | None] = mapped_column(
        ForeignKey("employees.id", ondelete="SET NULL"), nullable=True
    )
    profile_photo: Mapped[str | None] = mapped_column(String, nullable=True)

    # --- personal contact ---
    phone: Mapped[str | None] = mapped_column(String, nullable=True)
    email: Mapped[str | None] = mapped_column(String, nullable=True)
    address: Mapped[str | None] = mapped_column(Text, nullable=True)
    emergency_contact: Mapped[str | None] = mapped_column(String, nullable=True)

    # --- career & skills ---
    skills: Mapped[str | None] = mapped_column(Text, nullable=True)  # JSON string list
    certifications: Mapped[str | None] = mapped_column(Text, nullable=True)
    previous_experience: Mapped[str | None] = mapped_column(Text, nullable=True)
    career_goals: Mapped[str | None] = mapped_column(Text, nullable=True)

    # 🔥 FIX 2: Tells the database to automatically delete the User login account when this Employee is deleted.
    user: Mapped["User"] = relationship(
        back_populates="employee", 
        cascade="all, delete-orphan"
    )


# ================= AUTH USER =================
class User(Base):
    __tablename__ = "users"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    name: Mapped[str] = mapped_column(String)
    email: Mapped[str] = mapped_column(String, unique=True, index=True)

    password: Mapped[str] = mapped_column(String)

    role: Mapped[str] = mapped_column(String, default="employee")  
    # "admin" or "employee"

    # 🔥 FIX 3: Added ondelete="CASCADE" to enforce the deletion at the database level.
    employee_id: Mapped[int | None] = mapped_column(
        ForeignKey("employees.id", ondelete="CASCADE"), nullable=True
    )

    # 🔥 FIX 4: Added back_populates so SQLAlchemy knows these two tables are linked bidirectionally.
    employee: Mapped["Employee"] = relationship(back_populates="user")

import datetime
from sqlalchemy import Column, Integer, String, DateTime, ForeignKey, Enum


class Task(Base):
    __tablename__ = "tasks"

    id = Column(Integer, primary_key=True, index=True)
    title = Column(String, nullable=False)
    description = Column(String, nullable=True)
    
    # Status can be: "To Do", "In Progress", "Completed"
    status = Column(String, default="To Do")
    
    # Deadline and creation tracking
    deadline = Column(DateTime, nullable=True)
    created_at = Column(DateTime, default=datetime.datetime.utcnow)

    # 🔗 THE CONNECTION: Link this task to a specific employee
    employee_id = Column(Integer, ForeignKey("employees.id"))
# ================= CHAT MESSAGE =================
class ChatMessage(Base):
    __tablename__ = "chat_messages"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    channel: Mapped[str] = mapped_column(String, index=True)
    sender: Mapped[str] = mapped_column(String)
    message: Mapped[str] = mapped_column(String)
    time: Mapped[str] = mapped_column(String)
    status: Mapped[str] = mapped_column(String, default="sent")

    reactions: Mapped[list["Reaction"]] = relationship(
        back_populates="message",
        cascade="all, delete-orphan"
    )


# ================= REACTION =================
class Reaction(Base):
    __tablename__ = "reactions"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    message_id: Mapped[int] = mapped_column(ForeignKey("chat_messages.id"))
    user: Mapped[str] = mapped_column(String)
    emoji: Mapped[str] = mapped_column(String)

    message: Mapped["ChatMessage"] = relationship(back_populates="reactions")


# ================= NOTIFICATION =================
class Notification(Base):
    __tablename__ = "notifications"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)

    user: Mapped[str] = mapped_column(String, index=True)

    type: Mapped[str] = mapped_column(String)
    title: Mapped[str] = mapped_column(String)
    message: Mapped[str] = mapped_column(String)

    entity_type: Mapped[str | None] = mapped_column(String, nullable=True)
    entity_id: Mapped[int | None] = mapped_column(Integer, nullable=True)

    is_read: Mapped[bool] = mapped_column(default=False)
    created_at: Mapped[str] = mapped_column(String)