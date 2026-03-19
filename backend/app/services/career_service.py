from app.services.ai_service import AIService

class CareerService(AIService):
    def __init__(self, model_name="gemini-1.5-flash"):
        super().__init__(model_name)

    async def get_career_roadmap(self, resume_text: str, target_role: str):
        prompt = f"""
        Analyze the following resume and create a personalized upskilling roadmap for the target role: {target_role}.
        Highlight:
        1. Transferable skills from current experience.
        2. Skill gaps for the target role.
        3. Recommended certifications and courses.
        4. A 6-month step-by-step roadmap.
        
        Resume Text:
        {resume_text}
        
        Provide the response in a structured format suitable for direct display.
        """
        response = self.model.generate_content(prompt)
        return response.text

career_service = CareerService()
