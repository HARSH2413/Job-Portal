import google.generativeai as genai
import json
import os
from pypdf import PdfReader
from io import BytesIO
from dotenv import load_dotenv  # <--- 1. Import this

# 2. Load environment variables from .env file
load_dotenv() 

class ResumeParser:
    def __init__(self):
        # 3. Get the key securely
        api_key = os.getenv("GEMINI_API_KEY")
        
        if not api_key:
            raise ValueError("GEMINI_API_KEY not found in .env file")

        # 4. Configure Gemini
        genai.configure(api_key=api_key)
        self.model = genai.GenerativeModel('gemini-3-flash-preview')

    def extract_text(self, file_bytes):
        # Extract text from PDF bytes
        reader = PdfReader(BytesIO(file_bytes))
        text = ""
        for page in reader.pages:
            text += page.extract_text() + "\n"
        return text

    async def parse(self, file_bytes):
        text = self.extract_text(file_bytes)
        
        # SMART ENGINEER PROMPT
        prompt = f"""
        Extract key professional data from this resume for a Job Portal.
        Focus on High-Signal data. Return strictly valid JSON.
        
        JSON Structure:
        {{
          "personal": {{
            "name": "Full Name",
            "email": "Email",
            "phone": "Phone",
            "location": "City",
            "bio": "Short professional summary (max 300 chars)",
            "headline": "A strong 1-line professional headline (e.g. 'Senior React Dev with 5y exp')"
          }},
          "social_links": {{
            "linkedin": "URL or null",
            "github": "URL or null",
            "portfolio": "URL or null"
          }},
          "education": [
            {{ "institution": "College Name", "degree": "Degree", "year": "Grad Year" }}
          ],
          "experience": [
            {{ "company": "Company", "role": "Role", "duration": "Dates", "description": "Key achievements" }}
          ],
          "projects": [
             {{ "title": "Project Name", "tech_stack": "Tools used", "description": "One line summary" }}
          ],
          "skills": ["Skill1", "Skill2"],
          "certifications": [
             {{ "name": "Cert Name", "year": "Year" }}
          ]
        }}
        
        Resume: {text}
        """
        
        try:
            response = self.model.generate_content(prompt)
            clean_json = response.text.replace('```json', '').replace('```', '').strip()
            return json.loads(clean_json)
        except Exception as e:
            return {"error": str(e)}