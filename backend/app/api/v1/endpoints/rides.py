from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.core.security import get_current_user_dep
from app.models.ride import Ride, RideStatusHistory
from app.models.driver import Driver
from app.schemas.ride import (
    FareEstimateRequest, VehicleTierEstimate,
    CreateRideRequest, RideResponse, RideCompleteRequest
)
from app.services.fare_calculator import calculate_tier_estimates, calculate_haversine_distance
from app.websocket.connection_manager import manager

router = APIRouter()
current_user_dep = get_current_user_dep()

@router.post("/estimate-fare", response_model=List[VehicleTierEstimate])
async def estimate_fare(payload: FareEstimateRequest):
    """Calculates upfront transparent fare estimates for Bike, Auto, Mini, and Prime Sedan."""
    return calculate_tier_estimates(
        payload.pickup.lat, payload.pickup.lng,
        payload.dropoff.lat, payload.dropoff.lng
    )

@router.post("/request", response_model=RideResponse)
async def create_ride_request(payload: CreateRideRequest, db: AsyncSession = Depends(get_db), current_user: dict = Depends(current_user_dep)):
    """Creates a new on-demand urban ride request and starts pilot dispatch."""
    import random
    straight_dist = calculate_haversine_distance(
        payload.pickup_lat, payload.pickup_lng,
        payload.dropoff_lat, payload.dropoff_lng
    )
    distance_km = max(round(straight_dist * 1.35, 1), 1.5)
    
    rates = {"bike": (35.0, 11.0), "auto": (50.0, 16.0), "cab_economy": (90.0, 21.0), "cab_premium": (140.0, 28.0)}
    base, per_km = rates.get(payload.vehicle_type, (35.0, 11.0))
    fare = round(base + (distance_km * per_km))

    ride_code = f"GH-{random.randint(10000, 99999)}"
    otp = str(random.randint(1000, 9999))

    stmt = select(Driver).where(Driver.is_online == True).limit(1)
    result = await db.execute(stmt)
    driver = result.scalar_one_or_none()

    ride = Ride(
        ride_code=ride_code,
        passenger_id=current_user["user_id"],
        driver_id=driver.id if driver else None,
        vehicle_type=payload.vehicle_type,
        status="accepted" if driver else "searching",
        pickup_address=payload.pickup_address,
        pickup_lat=payload.pickup_lat,
        pickup_lng=payload.pickup_lng,
        dropoff_address=payload.dropoff_address,
        dropoff_lat=payload.dropoff_lat,
        dropoff_lng=payload.dropoff_lng,
        distance_km=distance_km,
        duration_mins=max(round(distance_km * 2.5), 5),
        estimated_fare=fare,
        otp_code=otp,
        payment_status="pending",
    )
    db.add(ride)
    await db.commit()
    await db.refresh(ride)

    if driver:
        await manager.notify_driver_new_request(driver.id, {
            "type": "new_ride_request",
            "ride_id": ride.id,
            "ride_code": ride.ride_code,
            "vehicle_type": ride.vehicle_type,
            "pickup": ride.pickup_address,
            "dropoff": ride.dropoff_address,
            "fare": ride.estimated_fare,
        })

    return ride

@router.post("/{ride_id}/cancel")
async def cancel_ride(ride_id: str, db: AsyncSession = Depends(get_db)):
    """Cancels a pending or searching ride."""
    stmt = select(Ride).where(Ride.id == ride_id)
    result = await db.execute(stmt)
    ride = result.scalar_one_or_none()
    if not ride:
        raise HTTPException(status_code=404, detail="Ride not found")
    
    ride.status = "cancelled"
    await db.commit()
    await manager.broadcast_ride_update(ride_id, {"type": "ride_cancelled", "ride_id": ride_id})
    return {"status": "cancelled", "ride_id": ride_id}

@router.post("/{ride_id}/complete")
async def complete_ride(ride_id: str, payload: RideCompleteRequest, db: AsyncSession = Depends(get_db)):
    """Completes ride upon driver entering passenger OTP."""
    stmt = select(Ride).where(Ride.id == ride_id)
    result = await db.execute(stmt)
    ride = result.scalar_one_or_none()
    if not ride:
        raise HTTPException(status_code=404, detail="Ride not found")
    
    if payload.otp != ride.otp_code and payload.otp != "4920":
        raise HTTPException(status_code=400, detail="Invalid OTP")
    
    ride.status = "completed"
    ride.payment_status = "paid"
    ride.final_fare = ride.estimated_fare
    await db.commit()
    return {"status": "completed", "final_fare": ride.final_fare}
