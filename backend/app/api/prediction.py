from fastapi import APIRouter, HTTPException
from app.schemas.prediction_schema import HealthMetricsInput, PredictionResponse
from app.services.prediction_service import prediction_service
from app.database.db import db

router = APIRouter()

@router.post("/prediction/predict", response_model=PredictionResponse)
def run_disease_prediction(metrics: HealthMetricsInput):
    try:
        prediction = prediction_service.predict(metrics)
        # Save prediction result to DB
        db.save_prediction({
            "input_metrics": metrics.model_dump(),
            "prediction_result": prediction.model_dump()
        })
        return prediction
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Prediction service failure: {str(e)}")

@router.get("/prediction/history")
def get_prediction_history():
    predictions = db.get_predictions()
    return {"predictions": predictions, "count": len(predictions)}
