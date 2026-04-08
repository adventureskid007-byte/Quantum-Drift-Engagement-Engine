from pydantic import BaseModel
from datetime import datetime
from typing import Optional

class Draft(BaseModel):
    id: Optional[str] = None
    patent_id: str
    user_id: str
    abstract: str
    background: str
    summary: str
    detailed_description: str
    claims: str
    created_at: datetime = datetime.utcnow()
    version_name: str # e.g., "v1", "Initial Draft", etc.
