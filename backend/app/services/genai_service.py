import os
import logging
from typing import List, Optional, Dict, Any
from app.config import settings
from app.schemas.chat_schema import ChatMessage, ChatContext, ChatResponse

logger = logging.getLogger("medimind.genai")

SYSTEM_PROMPT = """You are MediMind AI, an intelligent, empathetic educational health companion.
Your primary role is to explain medical report parameters, health risk factors, and biometric metrics in simple, easy-to-understand terms.

STRICT MEDICAL SAFETY RULES:
1. You MUST NOT declare a final medical diagnosis or claim certainty about a disease.
2. You MUST NOT prescribe medications or advise stopping/changing doctor-prescribed medications.
3. Always clarify that your insights are for educational & decision-support purposes only.
4. Encourage the user to discuss their reports and results with a licensed healthcare provider.
5. Maintain a supportive, reassuring, professional tone. Avoid alarming language.
"""

class GenAIService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.client = None
        self._initialize_gemini()

    def _initialize_gemini(self):
        if not self.api_key:
            logger.info("GEMINI_API_KEY not found in environment. Using GenAI development fallback mode.")
            return

        try:
            # Try new google-genai SDK first
            from google import genai
            self.client = genai.Client(api_key=self.api_key)
            logger.info("Google GenAI SDK initialized successfully.")
        except Exception as e1:
            try:
                # Try classic google-generativeai SDK
                import google.generativeai as genai
                genai.configure(api_key=self.api_key)
                self.client = genai.GenerativeModel("gemini-1.5-flash")
                logger.info("Google Generative AI (classic SDK) initialized successfully.")
            except Exception as e2:
                logger.warning(f"Could not initialize Gemini SDK: {e1} | {e2}")

    def build_prompt_context(self, context: Optional[ChatContext]) -> str:
        if not context:
            return ""

        context_str = "\n--- ATTACHED HEALTH CONTEXT ---\n"
        if context.extracted_report:
            context_str += "MEDICAL REPORT PARAMETERS:\n"
            params = context.extracted_report.get("extracted_parameters", [])
            for p in params:
                context_str += f"- {p.get('name')}: {p.get('value')} {p.get('unit')} (Status: {p.get('status')})\n"
        
        if context.prediction_result:
            p = context.prediction_result
            context_str += f"\nDISEASE RISK ASSESSMENT:\n"
            context_str += f"- Risk Level: {p.get('risk_level')} ({int(float(p.get('risk_probability', 0))*100)}% risk probability)\n"
            context_str += f"- Calculated BMI: {p.get('calculated_bmi')} ({p.get('bmi_category')})\n"
            factors = p.get("contributing_factors", [])
            if factors:
                context_str += "- Major Contributing Factors: " + ", ".join([f.get("factor_name", "") for f in factors]) + "\n"

        context_str += "--- END HEALTH CONTEXT ---\n\n"
        return context_str

    def generate_chat_response(
        self,
        message: str,
        history: List[ChatMessage],
        context: Optional[ChatContext] = None
    ) -> ChatResponse:
        context_text = self.build_prompt_context(context)
        full_user_prompt = f"{context_text}User Question: {message}"

        # 1. Real Gemini execution if client is available
        if self.client:
            try:
                # Try google-genai syntax
                if hasattr(self.client, 'models'):
                    prompt_text = f"{SYSTEM_PROMPT}\n\n{full_user_prompt}"
                    res = self.client.models.generate_content(
                        model='gemini-2.5-flash',
                        contents=prompt_text
                    )
                    return ChatResponse(
                        reply=res.text,
                        is_fallback=False
                    )
                # Try google-generativeai syntax
                elif hasattr(self.client, 'generate_content'):
                    prompt_text = f"{SYSTEM_PROMPT}\n\n{full_user_prompt}"
                    res = self.client.generate_content(prompt_text)
                    return ChatResponse(
                        reply=res.text,
                        is_fallback=False
                    )
            except Exception as e:
                logger.error(f"Error calling Gemini API: {e}")

        # 2. Development Fallback Response
        fallback_reply = self._generate_fallback_response(message, context)
        return ChatResponse(
            reply=fallback_reply,
            is_fallback=True
        )

    def _generate_fallback_response(self, message: str, context: Optional[ChatContext]) -> str:
        msg_lower = message.lower()
        
        if "glucose" in msg_lower or "sugar" in msg_lower or "diabetes" in msg_lower:
            return (
                "### Understanding Blood Glucose Readings\n\n"
                "**Fasting Blood Glucose** measures the sugar concentration in your bloodstream after fasting for at least 8 hours.\n\n"
                "- **Normal Range:** 70 to 99 mg/dL\n"
                "- **Pre-diabetes Range:** 100 to 125 mg/dL\n"
                "- **Elevated Baseline:** 126 mg/dL or higher\n\n"
                "**Key Recommendations:**\n"
                "1. Focus on complex carbohydrates with a low glycemic index (whole grains, legumes, green vegetables).\n"
                "2. Maintain active physical movement after meals to assist glucose clearance.\n"
                "3. Consult your physician for a follow-up HbA1c test for 3-month average tracking.\n\n"
                "*Note: This is a simulated response in Development Mode. Set GEMINI_API_KEY in your .env file to enable live Gemini AI explanations.*"
            )
        elif "cholesterol" in msg_lower or "lipid" in msg_lower:
            return (
                "### Understanding Cholesterol & Lipid Profiles\n\n"
                "Cholesterol is a lipid substance essential for cell membranes and hormone synthesis, categorized into:\n\n"
                "- **LDL (Low-Density Lipoprotein):** Often called 'bad' cholesterol because elevated levels can form arterial plaque.\n"
                "- **HDL (High-Density Lipoprotein):** Known as 'good' cholesterol because it helps clear LDL from your bloodstream.\n"
                "- **Triglycerides:** A type of fat stored in body cells.\n\n"
                "**Lifestyle Actions:**\n"
                "- Reduce saturated and trans fats.\n"
                "- Increase soluble fiber (oats, seeds, beans).\n"
                "- Engage in regular aerobic exercise.\n\n"
                "*Note: Development fallback response. Connect GEMINI_API_KEY to activate live GenAI assistant.*"
            )
        elif "explain" in msg_lower or "report" in msg_lower or "results" in msg_lower:
            return (
                "### MediMind AI Report Summary & Guidance\n\n"
                "Based on the analysis of your health data, here are the key takeaways:\n\n"
                "1. **Identified Biomarkers:** Your report shows markers related to metabolic function and blood lipids.\n"
                "2. **Risk Indicators:** Elevated blood sugar or blood pressure markers suggest a need for lifestyle adjustments and routine medical checkups.\n"
                "3. **What to Ask Your Doctor:**\n"
                "   - *'Are these lab values consistent with my overall baseline?'*\n"
                "   - *'Would dietary modifications or follow-up blood work be beneficial?'*\n\n"
                "*Educational note: MediMind AI provides information to help you prepare for discussions with healthcare professionals.*"
            )
        else:
            return (
                f"### MediMind Health Insights\n\n"
                f"Thank you for asking about: **'{message}'**.\n\n"
                "Maintaining optimal health involves balancing nutrition, regular exercise, stress management, and routine lab checks.\n\n"
                "**Suggested Next Steps:**\n"
                "- Review your Extracted Parameters in the **Report Analyzer**.\n"
                "- Run the **Disease Risk Assessment** to see how metrics interact.\n"
                "- Take these insights to your next physician visit.\n\n"
                "*Development Mode Active: Configure GEMINI_API_KEY in backend/.env for live Google Gemini conversational AI.*"
            )

genai_service = GenAIService()
