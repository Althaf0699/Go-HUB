import math
from typing import List, Dict, Any
from app.schemas.ride import VehicleTierEstimate

def calculate_haversine_distance(lat1: float, lon1: float, lat2: float, lon2: float) -> float:
    """Calculates spherical distance between two coordinates in kilometers."""
    R = 6371.0  # Earth radius in kilometers
    dLat = math.radians(lat2 - lat1)
    dLon = math.radians(lon2 - lon1)
    a = (math.sin(dLat / 2) * math.sin(dLat / 2) +
         math.cos(math.radians(lat1)) * math.cos(math.radians(lat2)) *
         math.sin(dLon / 2) * math.sin(dLon / 2))
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))
    return round(R * c, 2)

CITY_RIDE_CONFIGS = [
    {
        "id": "bike",
        "title": "GOHOP Bike",
        "description": "Fastest through city traffic. Sanitized helmet provided.",
        "icon": "bike",
        "capacity": 1,
        "basePrice": 35.0,
        "perKmRate": 11.0,
        "minFare": 35.0,
        "avgSpeedKmh": 28.0,
        "tag": "Quickest & Budget",
    },
    {
        "id": "auto",
        "title": "GOHOP Auto",
        "description": "Direct doorstep pickup, no meters or haggling.",
        "icon": "auto",
        "capacity": 3,
        "basePrice": 50.0,
        "perKmRate": 16.0,
        "minFare": 50.0,
        "avgSpeedKmh": 22.0,
        "tag": "Most Popular",
    },
    {
        "id": "cab_economy",
        "title": "GOHOP Mini Cab",
        "description": "Affordable compact AC cars for daily commute.",
        "icon": "car",
        "capacity": 4,
        "basePrice": 90.0,
        "perKmRate": 21.0,
        "minFare": 90.0,
        "avgSpeedKmh": 25.0,
        "tag": None,
    },
    {
        "id": "cab_premium",
        "title": "GOHOP Prime Sedan",
        "description": "Top-rated drivers, premium sedans with extra legroom.",
        "icon": "car-front",
        "capacity": 4,
        "basePrice": 140.0,
        "perKmRate": 28.0,
        "minFare": 140.0,
        "avgSpeedKmh": 26.0,
        "tag": "Extra Comfort",
    },
]

def calculate_tier_estimates(lat1: float, lon1: float, lat2: float, lon2: float) -> List[VehicleTierEstimate]:
    straight_dist = calculate_haversine_distance(lat1, lon1, lat2, lon2)
    # City driving road factor roughly 1.35x of straight line
    road_distance_km = max(round(straight_dist * 1.35, 1), 1.5)

    estimates = []
    for cfg in CITY_RIDE_CONFIGS:
        fare = round(cfg["basePrice"] + (road_distance_km * cfg["perKmRate"]))
        mins = max(round((road_distance_km / cfg["avgSpeedKmh"]) * 60), 3)

        estimates.append(
            VehicleTierEstimate(
                id=cfg["id"],
                title=cfg["title"],
                description=cfg["description"],
                icon=cfg["icon"],
                capacity=cfg["capacity"],
                estimatedTimeMin=mins,
                basePrice=cfg["basePrice"],
                perKmRate=cfg["perKmRate"],
                estimatedFare=float(fare),
                distanceKm=road_distance_km,
                tag=cfg["tag"],
            )
        )
    return estimates
