from fastapi import APIRouter
from app.config import settings

router = APIRouter()

@router.get("/user/profile")
def get_user_profile():
    return {
        "user_id": "usr_9981",
        "name": "Guest User",
        "email": "user@medimind.ai",
        "app_version": "1.0.0-semester-release",
        "disclaimer_acknowledged": True,
        "preferences": {
            "units": "metric",
            "theme": "light_health",
            "notifications": False
        }
    }
