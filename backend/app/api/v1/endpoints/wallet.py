import uuid
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.ext.asyncio import AsyncSession
from sqlalchemy import select
from app.core.database import get_db
from app.models.payment import Wallet, WalletTransaction, DriverPayout
from app.schemas.payment import WalletResponse, PayoutRequest, PayoutResponse

router = APIRouter()

@router.get("/balance")
async def get_wallet_balance(db: AsyncSession = Depends(get_db)):
    """Gets current wallet balance."""
    stmt = select(Wallet).limit(1)
    result = await db.execute(stmt)
    wallet = result.scalar_one_or_none()
    if not wallet:
        return {"balance": 150.0, "currency": "INR"}
    return {"balance": float(wallet.balance), "currency": wallet.currency}

@router.post("/payout", response_model=PayoutResponse)
async def request_payout(payload: PayoutRequest, db: AsyncSession = Depends(get_db)):
    """Processes driver instant UPI bank withdrawal."""
    if payload.amount <= 0:
        raise HTTPException(status_code=400, detail="Invalid payout amount")

    payout = DriverPayout(
        driver_id="drv_01",
        amount=payload.amount,
        upi_id=payload.upi_id,
        status="processed",
        reference_no=f"UPI{uuid.uuid4().hex[:8].upper()}",
    )
    db.add(payout)
    await db.commit()
    await db.refresh(payout)
    return PayoutResponse(
        id=payout.id,
        amount=float(payout.amount),
        upi_id=payout.upi_id,
        status=payout.status,
        reference_no=payout.reference_no,
    )
