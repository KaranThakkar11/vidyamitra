from app.services.ai_service import AIService
from app.core.config import settings

class InterviewService(AIService):
    def __init__(self, model_name="gemini-1.5-flash"):
        super().__init__(model_name)

    async def start_interview(self, job_title: str, level: str):
        prompt = f"Act as an expert interviewer for a {level} level {job_title} position. Start the interview by introducing yourself and asking the first question."
        response = self.model.generate_content(prompt)
        return response.text

    async def get_feedback(self, transcript: list):
        prompt = f"""
        Evaluate the following interview transcript and provide a detailed feedback report in JSON format:
        1. Accuracy of answers
        2. Tone and Professionalism
        3. Confidence level (based on language)
        4. Areas of improvement
        5. Overall score (out of 10)
        
        Transcript:
        {transcript}
        """
        response = self.model.generate_content(prompt)
        return response.text

interview_service = InterviewService()
