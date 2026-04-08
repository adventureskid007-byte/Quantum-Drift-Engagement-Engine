from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import FileResponse
from routers.auth import get_current_user
from db.database import get_database
from models.user import UserInDB
from bson import ObjectId
import os
import tempfile
from docx import Document
from reportlab.lib.pagesizes import LETTER
from reportlab.pdfgen import canvas
from reportlab.lib.units import inch
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer

router = APIRouter()

@router.get("/{patent_id}/docx")
async def export_patent_docx(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    document = await db.patents.find_one({"_id": ObjectId(patent_id), "user_id": current_user.id})
    if not document:
        raise HTTPException(status_code=404, detail="Patent not found")
        
    doc = Document()
    doc.add_heading(document.get("title", "Untitled Patent"), 0)
    
    sections = [
        ("Abstract", "abstract"),
        ("Background", "background"),
        ("Summary", "summary"),
        ("Detailed Description", "detailed_description"),
        ("Claims", "claims")
    ]
    
    for title, key in sections:
        doc.add_heading(title, level=1)
        doc.add_paragraph(document.get(key, ""))
    
    fd, path = tempfile.mkstemp(suffix=".docx")
    os.close(fd)
    doc.save(path)
    return FileResponse(path, media_type='application/vnd.openxmlformats-officedocument.wordprocessingml.document', filename=f"{document.get('title', 'export')}.docx")

@router.get("/{patent_id}/pdf")
async def export_patent_pdf(patent_id: str, current_user: UserInDB = Depends(get_current_user)):
    db = get_database()
    document = await db.patents.find_one({"_id": ObjectId(patent_id), "user_id": current_user.id})
    if not document:
        raise HTTPException(status_code=404, detail="Patent not found")
    
    fd, path = tempfile.mkstemp(suffix=".pdf")
    os.close(fd)
    
    doc = SimpleDocTemplate(path, pagesize=LETTER)
    styles = getSampleStyleSheet()
    story = []
    
    story.append(Paragraph(document.get("title", "Patent Draft"), styles['Title']))
    story.append(Spacer(1, 0.2*inch))
    
    sections = [
        ("Abstract", "abstract"),
        ("Background", "background"),
        ("Summary", "summary"),
        ("Detailed Description", "detailed_description"),
        ("Claims", "claims")
    ]
    
    for title, key in sections:
        story.append(Paragraph(title, styles['Heading1']))
        text = document.get(key, "").replace("\n", "<br/>")
        story.append(Paragraph(text, styles['Normal']))
        story.append(Spacer(1, 0.2*inch))
        
    doc.build(story)
    return FileResponse(path, media_type='application/pdf', filename=f"{document.get('title', 'export')}.pdf")

