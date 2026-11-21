from datetime import datetime
from typing import Optional, List
from pydantic import BaseModel, ConfigDict

class WalletResponse(BaseModel):
    id: str
    user_id: str
    balance: float
    currency: str = "INR"

    model_config = ConfigDict(from_attributes=True)

class WalletTransactionResponse(BaseModel):
    id: str
    wallet_id: str
    amount: float
    type: str  # credit, debit
    purpose: str
    reference_id: Optional[str] = None
    created_at: datetime

    model_config = ConfigDict(from_attributes=True)

class PayoutRequest(BaseModel):
    amount: float
    upi_id: str

class PayoutResponse(BaseModel):
    id: str
    amount: float
    upi_id: str
    status: str
    reference_no: str

    model_config = ConfigDict(from_attributes=True)
