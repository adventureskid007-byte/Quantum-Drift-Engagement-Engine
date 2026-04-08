from pydantic import BaseModel, EmailStr
from typing import Optional
from bson import ObjectId

class UserCreate(BaseModel):
    email: EmailStr
    username: str
    password: str

class UserInDB(BaseModel):
    id: Optional[str] = None
    email: EmailStr
    username: str
    hashed_password: str
    role: str = "user" # user or admin
    
class UserResponse(BaseModel):
    id: str
    email: EmailStr
    username: str
    role: str
