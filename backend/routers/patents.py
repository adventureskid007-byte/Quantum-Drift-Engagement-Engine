from fastapi import APIRouter, Depends, HTTPException
from routers.auth import get_current_user
from db.database import get_database
from models.user import UserInDB
from models.patent import Patent, InnovationInput
from bson import ObjectId
from typing import List

router = APIRouter()

@router.post("/", response_model=Patent)
async def create_patent_draft(
    innovation_input: InnovationInput,
    current_user: UserInDB = Depends(get_current_user)
):
    db = get_database()
    patent = Patent(
        user_id=current_user.id,
        input_data=innovation_input,
        title=innovation_input.title
    )
    # Convert Enum/Dates to readable dict
    patent_dict = patent.dict()
    # Ensure id is missing for insertion
    del patent_dict['id']
    
    result = await db.patents.insert_one(patent_dict)
    patent.id = str(result.inserted_id)
    return patent

@router.get("/", response_model=List[Patent])
async def list_patents(current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    cursor = db.patents.find({"user_id": current_user.id})
    patents = []
    async for document in cursor:
        document["id"] = str(document["_id"])
        patents.append(Patent(**document))
    return patents

@router.get("/{patent_id}", response_model=Patent)
async def get_patent(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    document = await db.patents.find_one({"_id": ObjectId(patent_id), "user_id": current_user.id})
    if not document:
        raise HTTPException(status_code=404, detail="Patent not found")
    document["id"] = str(document["_id"])
    return Patent(**document)
