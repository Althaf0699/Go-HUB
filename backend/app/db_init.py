from datetime import datetime, timedelta, timezone
from app.core.database import sync_engine, SessionLocal, Base
import app.models
from app.models.user import User, UserProfile
from app.models.driver import Driver
from app.models.vehicle import Vehicle
from app.models.carpool import CarpoolRide
from app.models.payment import Wallet
from app.models.ride import Ride

def seed_demo_data():
    """Seeds rich initial mobility data so all frontend views show realistic content immediately."""
    print("Creating all database tables...")
    Base.metadata.create_all(bind=sync_engine)

    with SessionLocal() as session:
        from sqlalchemy import select
        res = session.execute(select(User).limit(1))
        if res.scalar_one_or_none():
            print("Database already initialized and seeded.")
            return

        print("Seeding initial GOHOP mobility users, drivers, carpools...")
        # 1. Passenger
        pass_user = User(id="usr_pass_01", phone="+919876543210", email="aarav.sharma@example.com", role="passenger", is_verified=True)
        pass_profile = UserProfile(user_id="usr_pass_01", full_name="Aarav Sharma", rating=4.9, total_rides=42)
        pass_wallet = Wallet(user_id="usr_pass_01", balance=500.0)
        session.add_all([pass_user, pass_profile, pass_wallet])

        # 2. Driver Partner
        drv_user = User(id="usr_drv_01", phone="+919811122334", email="vikram.rides@example.com", role="driver", is_verified=True)
        drv_profile = UserProfile(user_id="usr_drv_01", full_name="Vikram Singh", rating=4.88, total_rides=850)
        driver = Driver(id="drv_01", user_id="usr_drv_01", license_number="DL-KA03-20210049", verification_status="approved", is_online=True, current_lat=12.9352, current_lng=77.6245)
        veh = Vehicle(driver_id="drv_01", category="bike", make_model="Bajaj Pulsar 150", plate_number="KA 05 EQ 4192", color="Ebony Black", capacity=1)
        drv_wallet = Wallet(user_id="usr_drv_01", balance=4250.0)
        session.add_all([drv_user, drv_profile, driver, veh, drv_wallet])

        # 3. Intercity Carpools (BlaBlaCar Style)
        now = datetime.now(timezone.utc)
        cp1 = CarpoolRide(
            driver_id="drv_01",
            origin_city="Bengaluru",
            origin_address="Silk Board Junction",
            destination_city="Mysuru",
            destination_address="Suburban Bus Stand",
            departure_time=now + timedelta(hours=3),
            total_seats=4,
            available_seats=3,
            price_per_seat=420.0,
            instant_booking=True,
            amenities="ac,music,luggage",
            status="published",
        )
        cp2 = CarpoolRide(
            driver_id="drv_01",
            origin_city="Bengaluru",
            origin_address="Hebbal Flyover",
            destination_city="Chennai",
            destination_address="Airport Circle",
            departure_time=now + timedelta(days=1, hours=2),
            total_seats=3,
            available_seats=2,
            price_per_seat=780.0,
            instant_booking=True,
            amenities="ac,music,luggage,no_smoking",
            status="published",
        )
        session.add_all([cp1, cp2])

        # 4. Completed urban ride
        past_ride = Ride(
            ride_code="GH-84920",
            passenger_id="usr_pass_01",
            driver_id="drv_01",
            vehicle_type="bike",
            status="completed",
            pickup_address="Indiranagar 100ft Rd",
            pickup_lat=12.9784,
            pickup_lng=77.6408,
            dropoff_address="Sony World Signal, Koramangala",
            dropoff_lat=12.9352,
            dropoff_lng=77.6245,
            distance_km=6.4,
            duration_mins=18,
            estimated_fare=65.0,
            final_fare=65.0,
            otp_code="4920",
            payment_status="paid",
        )
        session.add(past_ride)

        session.commit()
        print("Initial demo database seeded successfully.")

if __name__ == "__main__":
    seed_demo_data()
