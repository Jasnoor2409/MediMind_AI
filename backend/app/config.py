import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    PROJECT_NAME: str = "MediMind AI"
    PROJECT_TAGLINE: str = "Understand Your Health. Empower Your Decisions."
    API_V1_STR: str = "/api"
    
    # Environment & Secrets
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    MONGODB_URI: str = os.getenv("MONGODB_URI", "mongodb://localhost:27017")
    MONGODB_DB_NAME: str = os.getenv("MONGODB_DB_NAME", "medimind_db")
    
    # Model Configuration
    MODEL_PATH: str = os.path.join(os.path.dirname(__file__), "ml", "saved_models", "ann_health_model.keras")
    
    # CORS
    ALLOWED_ORIGINS: list[str] = [
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "http://localhost:3000",
        "*"
    ]

settings = Settings()
