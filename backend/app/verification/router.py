"""Identity verification API — fail-closed without providers."""

from fastapi import APIRouter, Depends
from sqlalchemy.ext.asyncio import AsyncSession

from auth.dependencies import get_current_user
from database import get_db
from models import User
from verification import service
from verification.schemas import BiometricAttemptResponse, VerificationStatusResponse

router = APIRouter(prefix="/verification", tags=["verification"])


@router.get("/me", response_model=VerificationStatusResponse)
async def get_my_verification(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> VerificationStatusResponse:
    payload = await service.get_status_payload(db, user.id)
    return VerificationStatusResponse(**payload)


@router.post("/start", response_model=VerificationStatusResponse)
async def start_verification(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> VerificationStatusResponse:
    payload = await service.start_verification(db, user.id)
    await db.commit()
    return VerificationStatusResponse(**payload)


@router.post("/biometric", response_model=BiometricAttemptResponse)
async def attempt_biometric(
    user: User = Depends(get_current_user),
    db: AsyncSession = Depends(get_db),
) -> BiometricAttemptResponse:
    result = await service.attempt_biometric(db, user.id)
    return BiometricAttemptResponse(**result)
