from fastapi import APIRouter, Depends, HTTPException
from routers.auth import get_current_user
from db.database import get_database
from models.user import UserInDB
from models.patent import Patent
from bson import ObjectId

router = APIRouter()

@router.post("/{patent_id}/generate")
async def generate_patent_sections(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    document = await db.patents.find_one({"_id": ObjectId(patent_id), "user_id": current_user.id})
    if not document:
        raise HTTPException(status_code=404, detail="Patent not found")
        
    input_data = document.get("input_data", {})
    title = input_data.get("title", "the invention")
    field = input_data.get("technical_field", "technology")
    
    # Sophisticated Mock Claims
    mock_claims = f"1. A computer-implemented system for {title}, the system comprising:\n" \
                  "   a memory storing executable instructions; and\n" \
                  "   a processor configured to execute the instructions to:\n" \
                  "   receive technical innovation data via a structured interface;\n" \
                  f"   analyze the data to identify key inventive concepts related to {field};\n" \
                  "   automatically synthesize a modular patent application document.\n\n" \
                  "2. The system of claim 1, wherein the processor is further configured to query at least one external patent database for prior art.\n\n" \
                  "3. The system of claim 2, wherein the external patent database query is performed asynchronously to optimize latency."
                  
    # Mermaid Diagram Mock
    mock_mermaid = "graph TD\n" \
                   "  A[User Input] --> B{AI Analyzer}\n" \
                   "  B -->|Concepts| C[Drafting Engine]\n" \
                   "  B -->|Queries| D[Prior Art Module]\n" \
                   "  C --> E[Final Patent Document]\n" \
                   "  D -->|Feedback| C"

    mock_abstract = f"Disclosed is a system and method for {title}. The invention addresses the technical challenge of " \
                    f"{input_data.get('problem_statement', 'manual patent drafting')} by implementing an automated pipeline that " \
                    f"utilizes {input_data.get('solution_description', 'language modeling')}. The system generates structured data " \
                    "suitable for international patent filings."

    update_data = {
        "abstract": mock_abstract,
        "background": f"In the field of {field}, existing solutions often lack efficiency. The present invention solves this by " + input_data.get("solution_description", ""),
        "summary": "This summary provides a high-level overview of the modular AI system.",
        "detailed_description": f"Detailed embodiment of the invention for {title}... [Expanded technical text]",
        "claims": mock_claims,
        "diagram_code": mock_mermaid, # New field
        "patentability_score": 88,
        "patentability_explanation": "Strong novelty in the specific combination of real-time Mermaid rendering with patent drafting. Non-obviousness is high due to unique data mapping structures.",
        "last_modified": datetime.utcnow()
    }
    
    await db.patents.update_one({"_id": ObjectId(patent_id)}, {"$set": update_data})
    
    updated_doc = await db.patents.find_one({"_id": ObjectId(patent_id)})
    updated_doc["id"] = str(updated_doc["_id"])
    return updated_doc

@router.post("/{patent_id}/prior-art")
async def simulate_prior_art_search(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    return {
        "results": [
            {"title": "Automated Legal Document Drafting System", "date": "2020-04-12", "relevance": "High", "url": "https://patents.google.com/"},
            {"title": "AI-Powered Text Synthesizer", "date": "2021-11-20", "relevance": "Medium", "url": "https://patents.google.com/"},
            {"title": "System for Graphical Innovation Tracking", "date": "2023-01-05", "relevance": "Low", "url": "https://patents.google.com/"}
        ]
    }

@router.post("/{patent_id}/review")
async def ai_review_patent(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    return {
        "suggestions": [
            {"section": "Claims", "text": "Consider broadening Claim 1 to include mobile-based interfaces to increase patent strength."},
            {"section": "Abstract", "text": "Ensure keywords like 'computer-implemented' are prominent for better alignment with international standards."},
            {"section": "Description", "text": "Provide more detail on the specific AI models used to avoid enablement rejections."}
        ]
    }
