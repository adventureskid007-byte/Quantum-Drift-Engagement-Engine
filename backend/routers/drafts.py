from fastapi import APIRouter, Depends, HTTPException
from routers.auth import get_current_user
from db.database import get_database
from models.user import UserInDB
from models.draft import Draft
from bson import ObjectId
from typing import List
from datetime import datetime

router = APIRouter()

@router.post("/{patent_id}/save", response_model=Draft)
async def save_draft_snapshot(
    patent_id: str, 
    version_name: str,
    current_user: UserInDB = Depends(get_current_user)
):
    db = get_database()
    patent = await db.patents.find_one({"_id": ObjectId(patent_id), "user_id": current_user.id})
    if not patent:
        raise HTTPException(status_code=404, detail="Patent not found")
        
    draft_dict = {
        "patent_id": patent_id,
        "user_id": current_user.id,
        "abstract": patent.get("abstract", ""),
        "background": patent.get("background", ""),
        "summary": patent.get("summary", ""),
        "detailed_description": patent.get("detailed_description", ""),
        "claims": patent.get("claims", ""),
        "created_at": datetime.utcnow(),
        "version_name": version_name
    }
    
    result = await db.drafts.insert_one(draft_dict)
    draft_dict["id"] = str(result.inserted_id)
    return draft_dict

@router.get("/{patent_id}/history", response_model=List[Draft])
async def get_draft_history(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    cursor = db.drafts.find({"patent_id": patent_id, "user_id": current_user.id}).sort("created_at", -1)
    history = []
    async for doc in cursor:
        doc["id"] = str(doc["_id"])
        history.append(Draft(**doc))
    return history

@router.post("/{patent_id}/revert/{draft_id}")
async def revert_to_draft(patent_id: str, draft_id: str, current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    draft = await db.drafts.find_one({"_id": ObjectId(draft_id), "patent_id": patent_id, "user_id": current_user.id})
    if not draft:
        raise HTTPException(status_code=404, detail="Draft version not found")
        
    update_data = {
        "abstract": draft["abstract"],
        "background": draft["background"],
        "summary": draft["summary"],
        "detailed_description": draft["detailed_description"],
        "claims": draft["claims"],
        "last_modified": datetime.utcnow()
    }
    
    await db.patents.update_one({"_id": ObjectId(patent_id)}, {"$set": update_data})
    
    updated_patent = await db.patents.find_one({"_id": ObjectId(patent_id)})
    updated_patent["id"] = str(updated_patent["_id"])
    return updated_patent
