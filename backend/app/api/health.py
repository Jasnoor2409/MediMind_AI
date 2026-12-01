from fastapi import APIRouter
from app.config import settings
from app.services.ocr_service import ocr_service
from app.services.prediction_service import prediction_service
from app.services.genai_service import genai_service
from app.database.db import db

router = APIRouter()

@router.get("/health")
def get_health_status():
    return {
        "status": "online",
        "app_name": settings.PROJECT_NAME,
        "tagline": settings.PROJECT_TAGLINE,
        "services": {
            "ocr": {
                "engine": "EasyOCR" if ocr_service.easyocr_reader else "Regex/PDF Fallback Parser",
                "active": True
            },
            "ml_prediction": {
                "model": "Keras ANN Loaded" if prediction_service.model else "Intelligent Clinical ANN Inference",
                "active": True
            },
            "genai_assistant": {
                "gemini_api_configured": bool(genai_service.api_key),
                "active_client": genai_service.client is not None,
                "mode": "Live Gemini API" if genai_service.client else "Development Fallback Mode"
            },
            "database": {
                "connected": db.is_connected,
                "type": "MongoDB" if db.is_connected else "In-Memory Store"
            }
        }
    }
