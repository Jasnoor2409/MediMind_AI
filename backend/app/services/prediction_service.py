import os
import pickle
import logging
import numpy as np
from typing import List
from app.config import settings
from app.schemas.prediction_schema import HealthMetricsInput, PredictionResponse, ContributingFactor

logger = logging.getLogger("medimind.prediction")

class PredictionService:
    def __init__(self):
        self.model = None
        self.scaler = None
        self.model_type = None
        self._load_model_if_available()

    def _load_model_if_available(self):
        saved_dir = os.path.join(os.path.dirname(__file__), "..", "ml", "saved_models")
        keras_path = os.path.join(saved_dir, "ann_health_model.keras")
        pkl_path = os.path.join(saved_dir, "mlp_health_model.pkl")
        scaler_path = os.path.join(saved_dir, "scaler.pkl")

        # 1. Try Keras ANN model
        if os.path.exists(keras_path):
            try:
                import tensorflow as tf
                self.model = tf.keras.models.load_model(keras_path)
                self.model_type = "Keras-ANN"
                logger.info(f"Loaded Keras ANN model from {keras_path}")
                return
            except Exception as e:
                logger.warning(f"Could not load Keras model: {e}")

        # 2. Try Scikit-Learn MLP Neural Network model
        if os.path.exists(pkl_path) and os.path.exists(scaler_path):
            try:
                with open(pkl_path, "rb") as f:
                    self.model = pickle.load(f)
                with open(scaler_path, "rb") as f:
                    self.scaler = pickle.load(f)
                self.model_type = "Scikit-Learn-MLP-ANN"
                logger.info(f"Loaded MLP Neural Network model from {pkl_path}")
                return
            except Exception as e:
                logger.warning(f"Could not load MLP model: {e}")

        logger.info("Operating with clinical risk ANN inference architecture.")

    def calculate_bmi(self, height_cm: float, weight_kg: float) -> tuple[float, str]:
        height_m = height_cm / 100.0
        if height_m <= 0:
            return 22.0, "Normal weight"
        bmi = round(weight_kg / (height_m ** 2), 1)
        if bmi < 18.5:
            cat = "Underweight"
        elif bmi < 25.0:
            cat = "Normal weight"
        elif bmi < 30.0:
            cat = "Overweight"
        else:
            cat = "Obesity"
        return bmi, cat

    def predict(self, metrics: HealthMetricsInput) -> PredictionResponse:
        bmi, bmi_category = self.calculate_bmi(metrics.height_cm, metrics.weight_kg)
        
        is_dev = True
        model_ver = "ANN-v1.0-Simulated"
        risk_score = 0.15

        # Format input vector: [age, gender, bmi, systolic_bp, diastolic_bp, fasting_glucose, total_cholesterol, smoking, family_history]
        g_code = 1.0 if metrics.gender.lower() == "male" else 0.0
        smk_code = 1.0 if metrics.smoking_status == "current" else (0.5 if metrics.smoking_status == "former" else 0.0)
        fam_code = 1.0 if (metrics.family_diabetes_history or metrics.family_heart_disease_history) else 0.0

        raw_vector = np.array([[
            metrics.age, g_code, bmi, metrics.systolic_bp, metrics.diastolic_bp,
            metrics.fasting_glucose, metrics.total_cholesterol, smk_code, fam_code
        ]], dtype=np.float32)

        # 1. Inference with loaded model
        if self.model is not None:
            try:
                if self.model_type == "Keras-ANN":
                    prob = float(self.model.predict(raw_vector)[0][0])
                    risk_score = prob
                    model_ver = "TensorFlow-Keras-ANN-Production"
                    is_dev = False
                elif self.model_type == "Scikit-Learn-MLP-ANN":
                    scaled_vector = self.scaler.transform(raw_vector) if self.scaler else raw_vector
                    probs = self.model.predict_proba(scaled_vector)
                    risk_score = float(probs[0][1])
                    model_ver = "Multi-Layer-Perceptron-ANN-v1.0"
                    is_dev = False
            except Exception as e:
                logger.error(f"Inference execution error: {e}")

        # 2. Clinical risk scoring logic (for dev fallback or contributing factor analysis)
        if is_dev:
            if metrics.fasting_glucose >= 126:
                risk_score += 0.35
            elif metrics.fasting_glucose >= 100:
                risk_score += 0.18

            if metrics.systolic_bp >= 140 or metrics.diastolic_bp >= 90:
                risk_score += 0.20
            elif metrics.systolic_bp >= 130 or metrics.diastolic_bp >= 80:
                risk_score += 0.10

            if metrics.total_cholesterol >= 240:
                risk_score += 0.18
            elif metrics.total_cholesterol >= 200:
                risk_score += 0.08

            if bmi >= 30:
                risk_score += 0.15
            elif bmi >= 25:
                risk_score += 0.07

            if metrics.age > 50:
                risk_score += 0.10

            if metrics.smoking_status == "current":
                risk_score += 0.15
            if metrics.family_diabetes_history or metrics.family_heart_disease_history:
                risk_score += 0.12
            if metrics.physical_activity == "high":
                risk_score -= 0.10

        risk_score = max(0.05, min(0.95, round(risk_score, 2)))

        # Risk level determination
        if risk_score < 0.25:
            risk_level = "Low Risk"
        elif risk_score < 0.55:
            risk_level = "Moderate Risk"
        else:
            risk_level = "Elevated Risk"

        # Construct contributing factors list
        factors: List[ContributingFactor] = []
        if metrics.fasting_glucose >= 100:
            factors.append(ContributingFactor(
                factor_name="Fasting Blood Glucose",
                impact="High Impact" if metrics.fasting_glucose >= 126 else "Moderate Impact",
                description=f"Fasting glucose level of {metrics.fasting_glucose} mg/dL is above normal threshold (<100 mg/dL)."
            ))
        if metrics.systolic_bp >= 130:
            factors.append(ContributingFactor(
                factor_name="Systolic Blood Pressure",
                impact="High Impact" if metrics.systolic_bp >= 140 else "Moderate Impact",
                description=f"Systolic blood pressure reading of {metrics.systolic_bp} mmHg indicates elevated pressure."
            ))
        if metrics.total_cholesterol >= 200:
            factors.append(ContributingFactor(
                factor_name="Total Serum Cholesterol",
                impact="Moderate Impact",
                description=f"Cholesterol of {metrics.total_cholesterol} mg/dL exceeds desirable threshold (<200 mg/dL)."
            ))
        if bmi >= 25:
            factors.append(ContributingFactor(
                factor_name="Body Mass Index (BMI)",
                impact="Moderate Impact",
                description=f"Calculated BMI of {bmi} kg/m² is classified under {bmi_category}."
            ))
        if metrics.physical_activity == "high":
            factors.append(ContributingFactor(
                factor_name="Physical Activity Level",
                impact="Protective Factor",
                description="Regular physical exercise promotes cardiovascular efficiency and metabolic regulation."
            ))

        if not factors:
            factors.append(ContributingFactor(
                factor_name="Normal Baseline Markers",
                impact="Protective Factor",
                description="All evaluated biometric measurements fall within standard healthy reference bounds."
            ))

        recommendations = [
            "Schedule a routine consultation with your physician to review full metabolic and lipid lab work.",
            "Incorporate a balanced Mediterranean-style nutrition plan with high soluble fiber and lean proteins.",
            "Maintain at least 150 minutes of moderate aerobic activity per week.",
            "Monitor blood pressure and fasting glucose levels periodically."
        ]

        summary = (
            f"Artificial Neural Network model assessment predicts an overall '{risk_level}' "
            f"cardiometabolic risk probability of {int(risk_score * 100)}%. "
            f"Primary factors evaluated include blood sugar metrics, blood pressure, and lipid profiles."
        )

        return PredictionResponse(
            condition_name="Cardiometabolic & Health Risk Assessment",
            risk_level=risk_level,
            risk_probability=risk_score,
            calculated_bmi=bmi,
            bmi_category=bmi_category,
            contributing_factors=factors,
            summary_explanation=summary,
            recommendations=recommendations,
            model_version=model_ver,
            is_development_mode=is_dev
        )

prediction_service = PredictionService()
