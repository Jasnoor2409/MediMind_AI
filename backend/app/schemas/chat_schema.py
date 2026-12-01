from pydantic import BaseModel, Field
from typing import List, Optional, Dict, Any

class ChatContext(BaseModel):
    extracted_report: Optional[Dict[str, Any]] = None
    prediction_result: Optional[Dict[str, Any]] = None
    user_profile: Optional[Dict[str, Any]] = None

class ChatMessage(BaseModel):
    role: str = Field(..., description="user or assistant")
    content: str

class ChatRequest(BaseModel):
    message: str = Field(..., description="User question or prompt")
    history: List[ChatMessage] = Field(default_factory=list)
    context: Optional[ChatContext] = None

class ChatResponse(BaseModel):
    reply: str
    is_fallback: bool = False
    disclaimer: str = (
        "MediMind AI provides educational information and analysis support. "
        "It does not provide medical diagnoses or treatment prescriptions."
    )
