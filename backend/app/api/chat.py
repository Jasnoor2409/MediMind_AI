from fastapi import APIRouter, HTTPException
from app.schemas.chat_schema import ChatRequest, ChatResponse
from app.services.genai_service import genai_service

router = APIRouter()

@router.post("/chat", response_model=ChatResponse)
def handle_chat_message(request: ChatRequest):
    try:
        response = genai_service.generate_chat_response(
            message=request.message,
            history=request.history,
            context=request.context
        )
        return response
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"GenAI Assistant error: {str(e)}")
