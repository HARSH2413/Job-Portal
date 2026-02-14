from fastapi import FastAPI, UploadFile, File, HTTPException, Form
from fastapi.middleware.cors import CORSMiddleware
from app.services.resume_parser import ResumeParser
from supabase import create_client, Client
import os
from dotenv import load_dotenv
import json

load_dotenv()

app = FastAPI()
parser = ResumeParser()

# --- NEW: Connect to Supabase ---
url: str = os.environ.get("SUPABASE_URL")
key: str = os.environ.get("SUPABASE_KEY")
supabase: Client = create_client(url, key)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.post("/api/parse-resume")
async def parse_resume(
    file: UploadFile = File(...), 
    user_id: str = Form(...) # We need to know WHICH user is uploading
):
    try:
        # 1. Parse PDF with AI
        content = await file.read()
        parsed_data = await parser.parse(content)
        
        # 2. Prepare Data for Database
        # Note: We convert complex lists to fit the DB schema
        profile_data = {
            "id": user_id,
            "full_name": parsed_data.get("name"),
            "email": parsed_data.get("email"),
            "headline": parsed_data.get("headline"),
            "skills": parsed_data.get("skills", []),
            "experience": parsed_data.get("experience", []), # JSONB handles lists automatically
            "education": parsed_data.get("education", [])
        }

        # 3. Save to Supabase (Upsert = Insert or Update)
        response = supabase.table("profiles").upsert(profile_data).execute()
        
        return {
            "status": "success", 
            "message": "Profile updated in database!",
            "data": parsed_data
        }

    except Exception as e:
        print(f"Error: {e}")
        return {"status": "error", "message": str(e)}