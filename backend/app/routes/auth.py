from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from sqlalchemy import or_
from app.auth.security import get_curent_business

from app.database.dependencies import get_db
from app.models.business import Business
from app.schemas.business import (
    BusinessRegister,
    BusinessLogin,
    BusinessResponse,
)
from app.auth.security import (
    hash_password,
    verify_password,
    create_access_token,
)

router = APIRouter(
    prefix="/auth",
    tags=["Authentication"]
)

@router.post("/register", response_model = BusinessResponse, status_code = 201)
def register(business: BusinessRegister, db: Session = Depends(get_db)):
    email = business.email.lower().strip()
    phone = business.phone.strip()
    gst = business.gst_number.upper().strip()
    existing_business = (
    db.query(Business)
    .filter(
        or_(
            Business.email == email,
            Business.phone == phone,
            Business.gst_number == gst
        )
    )
    .first()
    )

    if existing_business:
        raise HTTPException(status_code=400, detail="Business with provided email, phone, or GST number already exists.")

    hashed_password = hash_password(business.password)

    new_business = Business(
        business_name=business.business_name,
        owner_name=business.owner_name,
        gst_number=gst,
        phone=phone,
        email=email,
        password_hash=hashed_password
    )

    db.add(new_business)
    db.commit()
    db.refresh(new_business)

    return new_business

@router.post("/login")
def login(
    business: BusinessLogin,
    db: Session = Depends(get_db)
):
    email = business.email.lower().strip()
  

    existing_business = (
        db.query(Business)
        .filter(Business.email == email)
        .first()
    )

    if not existing_business:
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    if not verify_password(
        business.password,
        existing_business.password_hash
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid email or password"
        )

    access_token = create_access_token(
        data={
            "sub": existing_business.email,
            "business_id": existing_business.id
        }
    )

    return {
        "access_token": access_token,
        "token_type": "bearer"
    }

@router.get("/me")
def get_me(
    current_business: Business = Depends(get_curent_business)
):
    return current_business