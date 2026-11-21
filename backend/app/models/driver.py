import uuid
from typing import Optional, List
from sqlalchemy import String, Boolean, Numeric, Integer, ForeignKey, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.core.database import Base
from app.models.base import TimestampMixin

class Driver(Base, TimestampMixin):
    __tablename__ = "drivers"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    user_id: Mapped[str] = mapped_column(String(36), ForeignKey("users.id", ondelete="CASCADE"), unique=True, nullable=False)
    license_number: Mapped[str] = mapped_column(String(50), unique=True, index=True, nullable=False)
    aadhaar_number: Mapped[Optional[str]] = mapped_column(String(20), unique=True, nullable=True)
    verification_status: Mapped[str] = mapped_column(String(20), default="pending", nullable=False)  # pending, approved, rejected
    is_online: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    current_lat: Mapped[Optional[float]] = mapped_column(Numeric(10, 7), nullable=True)
    current_lng: Mapped[Optional[float]] = mapped_column(Numeric(10, 7), nullable=True)
    rating: Mapped[float] = mapped_column(Numeric(3, 2), default=5.00, nullable=False)
    total_trips: Mapped[int] = mapped_column(Integer, default=0, nullable=False)
    active_vehicle_id: Mapped[Optional[str]] = mapped_column(String(36), nullable=True)

    # Relationships
    user: Mapped["User"] = relationship("User", back_populates="driver")
    vehicles: Mapped[List["Vehicle"]] = relationship("Vehicle", back_populates="driver", cascade="all, delete-orphan")
    documents: Mapped[List["DriverDocument"]] = relationship("DriverDocument", back_populates="driver", cascade="all, delete-orphan")

class DriverDocument(Base, TimestampMixin):
    __tablename__ = "driver_documents"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    driver_id: Mapped[str] = mapped_column(String(36), ForeignKey("drivers.id", ondelete="CASCADE"), nullable=False)
    doc_type: Mapped[str] = mapped_column(String(50), nullable=False)  # license, aadhaar, vehicle_rc, insurance
    doc_url: Mapped[str] = mapped_column(String(255), nullable=False)
    status: Mapped[str] = mapped_column(String(20), default="pending", nullable=False)
    rejection_reason: Mapped[Optional[str]] = mapped_column(Text, nullable=True)

    driver: Mapped["Driver"] = relationship("Driver", back_populates="documents")
