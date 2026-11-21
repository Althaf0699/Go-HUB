from typing import List
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.driver import Driver
from app.models.ride import Ride
from app.schemas.driver import DriverDutyUpdate, DriverResponse

router = APIRouter()

@router.patch("/duty")
async def update_driver_duty(payload: DriverDutyUpdate, db: AsyncSession = Depends(get_db)):
    """Toggles driver Online/Offline status and updates radar GPS position."""
    stmt = select(Driver).limit(1)
    result = await db.execute(stmt)
    driver = result.scalar_one_or_none()
    if not driver:
        raise HTTPException(status_code=404, detail="Driver record not found")

    driver.is_online = payload.is_online
    if payload.lat is not None and payload.lng is not None:
        driver.current_lat = payload.lat
        driver.current_lng = payload.lng

    await db.commit()
    return {"driver_id": driver.id, "is_online": driver.is_online}

@router.get("/earnings")
async def get_driver_earnings(db: AsyncSession = Depends(get_db)):
    """Returns weekly earnings breakdown, completed trip count, and balance."""
    weekly_breakdown = [
        {"day": "Mon", "earnings": 1420},
        {"day": "Tue", "earnings": 1680},
        {"day": "Wed", "earnings": 1350},
        {"day": "Thu", "earnings": 1890},
        {"day": "Fri", "earnings": 2450},
        {"day": "Sat", "earnings": 2800},
        {"day": "Sun", "earnings": 2100},
    ]
    return {
        "available_balance": 4250.0,
        "week_total": 13690.0,
        "total_trips": 54,
        "fuel_savings": 3400.0,
        "chart_data": weekly_breakdown,
    }
