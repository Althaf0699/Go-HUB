from typing import Optional, List
from datetime import datetime
from pydantic import BaseModel, ConfigDict, field_validator

class CarpoolCreate(BaseModel):
    origin_city: str
    origin_address: str
    origin_lat: Optional[float] = None
    origin_lng: Optional[float] = None
    destination_city: str
    destination_address: str
    destination_lat: Optional[float] = None
    destination_lng: Optional[float] = None
    departure_time: datetime
    total_seats: int = 3
    price_per_seat: float
    instant_booking: bool = True
    amenities: str = "ac,music,luggage"

class CarpoolResponse(BaseModel):
    id: str
    driver_id: str
    driver_name: Optional[str] = "Sanjay Hegde"
    driver_avatar: Optional[str] = "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=250"
    driver_rating: Optional[float] = 4.9
    car_model: Optional[str] = "Honda City (Silver)"
    car_plate_number: Optional[str] = "KA 03 MN 4591"
    origin_city: str
    origin_address: str
    destination_city: str
    destination_address: str
    departure_time: datetime
    estimated_arrival: Optional[datetime] = None
    available_seats: int
    total_seats: int
    price_per_seat: float
    instant_booking: bool
    amenities: List[str] = []
    status: str

    @field_validator("amenities", mode="before")
    def parse_amenities(cls, v):
        if isinstance(v, str):
            return [x.strip() for x in v.split(",") if x.strip()]
        return v or []

    model_config = ConfigDict(from_attributes=True)

class CarpoolBookingCreate(BaseModel):
    seats_count: int = 1

class CarpoolBookingResponse(BaseModel):
    id: str
    carpool_ride_id: str
    passenger_id: str
    seats_booked: int
    total_price: float
    booking_status: str
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)
