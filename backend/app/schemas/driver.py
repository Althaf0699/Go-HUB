from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class VehicleCreate(BaseModel):
    category: str
    make_model: str
    plate_number: str
    color: str
    capacity: int = 1

class VehicleResponse(VehicleCreate):
    id: str
    driver_id: str
    is_verified: bool

    model_config = ConfigDict(from_attributes=True)

class DriverDutyUpdate(BaseModel):
    is_online: bool
    lat: Optional[float] = None
    lng: Optional[float] = None

class DriverResponse(BaseModel):
    id: str
    user_id: str
    license_number: str
    verification_status: str
    is_online: bool
    rating: float
    total_trips: int
    current_lat: Optional[float] = None
    current_lng: Optional[float] = None
    vehicles: List[VehicleResponse] = []

    model_config = ConfigDict(from_attributes=True)
