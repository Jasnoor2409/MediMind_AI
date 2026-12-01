from pydantic import BaseModel, Field
from typing import List, Optional

class HealthMetricsInput(BaseModel):
    age: int = Field(..., ge=1, le=120, description="Age in years")
    gender: str = Field("male", description="Gender: male, female, other")
    height_cm: float = Field(170.0, ge=50.0, le=250.0, description="Height in cm")
    weight_kg: float = Field(70.0, ge=20.0, le=300.0, description="Weight in kg")
    systolic_bp: float = Field(120.0, ge=60.0, le=250.0, description="Systolic Blood Pressure (mmHg)")
    diastolic_bp: float = Field(80.0, ge=40.0, le=150.0, description="Diastolic Blood Pressure (mmHg)")
    fasting_glucose: float = Field(95.0, ge=40.0, le=400.0, description="Fasting Glucose (mg/dL)")
    total_cholesterol: float = Field(180.0, ge=80.0, le=500.0, description="Total Cholesterol (mg/dL)")
    hdl_cholesterol: Optional[float] = Field(50.0, ge=10.0, le=150.0, description="HDL Cholesterol (mg/dL)")
    ldl_cholesterol: Optional[float] = Field(100.0, ge=10.0, le=300.0, description="LDL Cholesterol (mg/dL)")
    heart_rate: Optional[float] = Field(72.0, ge=40.0, le=200.0, description="Heart Rate (bpm)")
    smoking_status: str = Field("never", description="never, former, current")
    physical_activity: str = Field("moderate", description="low, moderate, high")
    family_diabetes_history: bool = Field(False, description="Family history of diabetes")
    family_heart_disease_history: bool = Field(False, description="Family history of heart disease")

class ContributingFactor(BaseModel):
    factor_name: str
    impact: str  # "High Impact", "Moderate Impact", "Protective Factor"
    description: str

class PredictionResponse(BaseModel):
    condition_name: str = "Metabolic & Health Risk Assessment"
    risk_level: str  # "Low", "Moderate", "Elevated"
    risk_probability: float  # e.g. 0.28 (28%)
    calculated_bmi: float
    bmi_category: str
    contributing_factors: List[ContributingFactor]
    summary_explanation: str
    recommendations: List[str]
    model_version: str = "ANN-v1.0-Keras"
    is_development_mode: bool = False
    disclaimer: str = (
        "Educational and decision-support tool only. "
        "This is an AI model prediction and NOT a medical diagnosis. "
        "Please consult a qualified healthcare professional."
    )
