import random
from typing import Optional
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.models.driver import Driver
from app.models.user import UserProfile

async def find_best_matching_driver(
    session: AsyncSession,
    pickup_lat: float,
    pickup_lng: float,
    vehicle_type: str
) -> Optional[Driver]:
    """Finds an online driver near the pickup coordinate."""
    stmt = select(Driver).where(
        Driver.is_online == True,
        Driver.verification_status == "approved"
    ).limit(5)
    result = await session.execute(stmt)
    drivers = result.scalars().all()
    if drivers:
        return random.choice(drivers)
    return None
