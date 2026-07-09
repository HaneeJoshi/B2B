from pydantic import BaseModel, EmailStr, Field

class BusinessRegister(BaseModel):
    
    business_name: str = Field(..., min_length=2, max_length=100)
    owner_name: str = Field(..., min_length=2, max_length=100)
    gst_number: str = Field(..., min_length=15, max_length=15)
    phone: str = Field(..., min_length=10, max_length=10)
    email: EmailStr
    password: str = Field(..., min_length=6)


class BusinessLogin(BaseModel):
    email: EmailStr
    password: str


class BusinessResponse(BaseModel):
    id: int
    business_name: str
    owner_name: str
    gst_number: str
    phone: str
    email: EmailStr
    is_verified: bool

    class Config:
        from_attributes = True