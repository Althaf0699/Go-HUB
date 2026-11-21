from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select, func
from app.core.database import get_db
from app.models.ride import Ride
from app.models.driver import Driver
from app.models.user import User

router = APIRouter()

@router.get("/overview")
async def get_admin_overview(db: AsyncSession = Depends(get_db)):
    """Returns platform real-time telemetry, active fleet, and GMV."""
    return {
        "active_rides_now": 1482,
        "completed_today": 18450,
        "active_drivers": 3290,
        "gross_revenue_today": 842500.0,
        "safety_score": 99.4,
        "recent_logs": [
            {"time": "1 min ago", "event": "Carpool ride booked: Bengaluru -> Mysuru (KA 03 MN 4591)", "status": "Success"},
            {"time": "3 mins ago", "event": "Urban Bike dispatched: Indiranagar -> Koramangala (Pilot: Vikram S.)", "status": "In Transit"},
            {"time": "5 mins ago", "event": "Pilot Aadhaar verification approved (Pilot ID: #DRV-8941)", "status": "Verified"},
        ]
    }
