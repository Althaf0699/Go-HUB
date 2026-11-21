from typing import List
from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.ride import Ride

router = APIRouter()

@router.get("/me/history")
async def get_user_history(db: AsyncSession = Depends(get_db)):
    """Returns past urban rides and carpools for the passenger."""
    stmt = select(Ride).order_by(Ride.created_at.desc()).limit(10)
    result = await db.execute(stmt)
    rides = result.scalars().all()

    if not rides:
        # Initial mock history
        return [
            {
                "id": "GH-84920",
                "type": "City Ride (Bike)",
                "origin": "Indiranagar 100ft Rd",
                "destination": "Sony World Signal, Koramangala",
                "date": "Today, 10:15 AM",
                "amount": 65,
                "driver": "Vikram S.",
                "status": "Completed",
            },
            {
                "id": "GH-77218",
                "type": "Carpool (Sedan)",
                "origin": "Bengaluru (Silk Board)",
                "destination": "Mysuru (Suburban Bus Stand)",
                "date": "Yesterday, 04:30 PM",
                "amount": 420,
                "driver": "Sanjay H.",
                "status": "Completed",
            },
        ]
    
    return [
        {
            "id": r.ride_code,
            "type": f"City Ride ({r.vehicle_type.capitalize()})",
            "origin": r.pickup_address,
            "destination": r.dropoff_address,
            "date": r.created_at.strftime("%b %d, %I:%M %p"),
            "amount": float(r.final_fare or r.estimated_fare),
            "driver": "Pilot Assigned",
            "status": r.status.capitalize(),
        }
        for r in rides
    ]
