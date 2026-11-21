from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_health_root():
    response = client.get("/")
    assert response.status_code == 200
    assert response.json()["platform"] == "GOHOP Mobility & Carpool Engine"
    assert response.json()["status"] == "online"

def test_otp_flow():
    # 1. Send OTP
    res1 = client.post("/api/v1/auth/otp/send", json={"phone": "+919876543210"})
    assert res1.status_code == 200
    assert res1.json()["status"] == "sent"

    # 2. Verify OTP
    res2 = client.post("/api/v1/auth/otp/verify", json={"phone": "+919876543210", "otp": "4920"})
    assert res2.status_code == 200
    data = res2.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
    assert data["user"]["phone"] == "+919876543210"

def test_demo_login():
    for role in ["passenger", "driver", "admin"]:
        res = client.post("/api/v1/auth/demo-login", json={"role": role})
        assert res.status_code == 200
        assert res.json()["user"]["role"] == role

def test_fare_estimation():
    payload = {
        "pickup": {"address": "Indiranagar", "lat": 12.9784, "lng": 77.6408},
        "dropoff": {"address": "Koramangala", "lat": 12.9352, "lng": 77.6245}
    }
    res = client.post("/api/v1/rides/estimate-fare", json=payload)
    assert res.status_code == 200
    tiers = res.json()
    assert len(tiers) == 4
    tier_ids = [t["id"] for t in tiers]
    assert "bike" in tier_ids
    assert "auto" in tier_ids
    assert "cab_economy" in tier_ids
    assert "cab_premium" in tier_ids
    assert tiers[0]["estimatedFare"] > 0

def test_on_demand_ride_lifecycle():
    # 1. Request a bike ride
    req_payload = {
        "pickup_address": "Indiranagar 100ft Road",
        "pickup_lat": 12.9784,
        "pickup_lng": 77.6408,
        "dropoff_address": "Koramangala 4th Block",
        "dropoff_lat": 12.9352,
        "dropoff_lng": 77.6245,
        "vehicle_type": "bike"
    }
    res = client.post("/api/v1/rides/request", json=req_payload)
    assert res.status_code == 200
    ride = res.json()
    assert "ride_code" in ride
    assert ride["vehicle_type"] == "bike"
    assert ride["status"] in ["searching", "accepted"]
    ride_id = ride["id"]

    # 2. Complete the ride with OTP
    complete_res = client.post(f"/api/v1/rides/{ride_id}/complete", json={"otp": "4920"})
    assert complete_res.status_code == 200
    assert complete_res.json()["status"] == "completed"

def test_carpool_search_and_seat_booking():
    # 1. Search carpools
    res = client.get("/api/v1/carpools/search?from_city=Bengaluru&to_city=Mysuru")
    assert res.status_code == 200
    rides = res.json()
    assert len(rides) >= 1
    selected_carpool = rides[0]
    initial_seats = selected_carpool["available_seats"]

    # 2. Book 1 seat atomically
    book_res = client.post(f"/api/v1/carpools/{selected_carpool['id']}/book", json={"seats_count": 1})
    assert book_res.status_code == 200
    booking = book_res.json()
    assert booking["seats_booked"] == 1
    assert booking["booking_status"] == "confirmed"

def test_driver_duty_and_earnings():
    # 1. Duty update
    duty_res = client.patch("/api/v1/drivers/duty", json={"is_online": True, "lat": 12.93, "lng": 77.62})
    assert duty_res.status_code == 200
    assert duty_res.json()["is_online"] is True

    # 2. Earnings breakdown
    earn_res = client.get("/api/v1/drivers/earnings")
    assert earn_res.status_code == 200
    earnings = earn_res.json()
    assert earnings["available_balance"] > 0
    assert len(earnings["chart_data"]) == 7

def test_wallet_and_payout():
    # 1. Wallet balance
    bal_res = client.get("/api/v1/wallet/balance")
    assert bal_res.status_code == 200
    assert bal_res.json()["currency"] == "INR"

    # 2. UPI Payout
    payout_res = client.post("/api/v1/wallet/payout", json={"amount": 500.0, "upi_id": "vikram@upi"})
    assert payout_res.status_code == 200
    assert payout_res.json()["status"] == "processed"

def test_admin_overview():
    res = client.get("/api/v1/admin/overview")
    assert res.status_code == 200
    data = res.json()
    assert data["active_rides_now"] == 1482
    assert data["completed_today"] == 18450
