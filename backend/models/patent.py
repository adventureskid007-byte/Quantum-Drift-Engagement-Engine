from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime

class InnovationInput(BaseModel):
    title: str
    problem_statement: str
    solution_description: str
    technical_field: str
    keywords: List[str]

class Patent(BaseModel):
    id: Optional[str] = None
    user_id: str
    input_data: InnovationInput
    title: str
    abstract: Optional[str] = ""
    background: Optional[str] = ""
    summary: Optional[str] = ""
    detailed_description: Optional[str] = ""
    claims: Optional[str] = ""
    patentability_score: Optional[int] = 0
    patentability_explanation: Optional[str] = ""
    created_at: datetime = datetime.utcnow()
    last_modified: datetime = datetime.utcnow()
