import httpx
from app.core.config import settings


async def send_otp_sms(phone: str, otp: str) -> bool:
    """
    Sends OTP via MSG91 if credentials are configured.
    Returns True if SMS was sent, False if running in dev mode (no credentials).
    """
    if not settings.MSG91_AUTH_KEY or not settings.MSG91_TEMPLATE_ID:
        # Dev mode — OTP is returned in API response instead
        return False

    # MSG91 Send OTP API
    # Docs: https://docs.msg91.com/reference/send-otp
    url = "https://control.msg91.com/api/v5/otp"

    # Strip +91 prefix, MSG91 expects 10-digit number with country code
    mobile = phone.replace("+", "").replace(" ", "")

    payload = {
        "template_id": settings.MSG91_TEMPLATE_ID,
        "mobile": mobile,
        "authkey": settings.MSG91_AUTH_KEY,
        "otp": otp,
        "sender": settings.MSG91_SENDER_ID,
    }

    try:
        async with httpx.AsyncClient(timeout=10) as client:
            response = await client.post(url, json=payload)
            data = response.json()
            return data.get("type") == "success"
    except Exception:
        return False
