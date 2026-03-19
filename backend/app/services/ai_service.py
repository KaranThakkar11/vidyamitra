import google.generativeai as genai
from app.core.config import settings

genai.configure(api_key=settings.GOOGLE_API_KEY)

class AIService:
    def __init__(self, model_name="gemini-1.5-flash"):
        self.model = genai.GenerativeModel(model_name)

    async def analyze_resume(self, resume_text: str):
        prompt = f"""
        Analyze the following resume and provide a structured JSON response including:
        1. Name
        2. Contact Info
        3. Skills (Technical and Soft Skills)
        4. Experience Summary
        5. Education
        6. Improvement Suggestions (Skill gaps, formatting, etc.)
        7. Career Path Recommendations
        
        Resume Text:
        {resume_text}
        """
        response = self.model.generate_content(prompt)
        return response.text

ai_service = AIService()
