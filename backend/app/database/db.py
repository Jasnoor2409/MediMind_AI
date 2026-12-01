import logging
import uuid
from datetime import datetime
from typing import Dict, Any, List, Optional
from app.config import settings

logger = logging.getLogger("medimind.db")

class Database:
    """
    Modular Database Service with MongoDB client + In-Memory fallback.
    """
    def __init__(self):
        self.client = None
        self.db = None
        self.is_connected = False
        
        # In-memory storage fallback
        self._memory_reports: List[Dict[str, Any]] = []
        self._memory_predictions: List[Dict[str, Any]] = []
        self._memory_chat_history: List[Dict[str, Any]] = []
        
        self._connect()

    def _connect(self):
        try:
            import pymongo
            self.client = pymongo.MongoClient(settings.MONGODB_URI, serverSelectionTimeoutMS=1500)
            # Ping database
            self.client.admin.command('ping')
            self.db = self.client[settings.MONGODB_DB_NAME]
            self.is_connected = True
            logger.info(f"Connected to MongoDB at {settings.MONGODB_URI}")
        except Exception as e:
            self.is_connected = False
            logger.info(f"MongoDB not connected ({e}). Operating in resilient In-Memory Store mode.")

    def save_report(self, report_data: Dict[str, Any]) -> str:
        report_id = str(uuid.uuid4())
        doc = {
            "id": report_id,
            "created_at": datetime.now().isoformat(),
            **report_data
        }
        if self.is_connected:
            try:
                self.db.reports.insert_one(doc.copy())
            except Exception as e:
                logger.error(f"Error saving report to MongoDB: {e}")
        
        self._memory_reports.append(doc)
        return report_id

    def get_reports(self) -> List[Dict[str, Any]]:
        if self.is_connected:
            try:
                reports = list(self.db.reports.find({}, {"_id": 0}))
                if reports:
                    return reports
            except Exception as e:
                logger.error(f"Error fetching reports from MongoDB: {e}")
        return self._memory_reports

    def save_prediction(self, prediction_data: Dict[str, Any]) -> str:
        pred_id = str(uuid.uuid4())
        doc = {
            "id": pred_id,
            "created_at": datetime.now().isoformat(),
            **prediction_data
        }
        if self.is_connected:
            try:
                self.db.predictions.insert_one(doc.copy())
            except Exception as e:
                logger.error(f"Error saving prediction to MongoDB: {e}")
        
        self._memory_predictions.append(doc)
        return pred_id

    def get_predictions(self) -> List[Dict[str, Any]]:
        if self.is_connected:
            try:
                preds = list(self.db.predictions.find({}, {"_id": 0}))
                if preds:
                    return preds
            except Exception as e:
                logger.error(f"Error fetching predictions from MongoDB: {e}")
        return self._memory_predictions

db = Database()
