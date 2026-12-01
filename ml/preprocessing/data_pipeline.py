import os
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split
from sklearn.preprocessing import StandardScaler

class DataPipeline:
    """
    Preprocessing & Normalization Pipeline for Healthcare Datasets.
    Supports feature scaling, missing value imputation, and train/test splits.
    """
    def __init__(self):
        self.scaler = StandardScaler()

    def generate_synthetic_dataset(self, num_samples: int = 1000) -> pd.DataFrame:
        """
        Generates realistic synthetic cardiometabolic health dataset for ANN training workflow.
        Columns: age, gender, bmi, systolic_bp, diastolic_bp, fasting_glucose, total_cholesterol, smoking, family_history, target_risk
        """
        np.random.seed(42)
        age = np.random.randint(20, 80, num_samples)
        gender = np.random.choice([0, 1], num_samples) # 0: female, 1: male
        bmi = np.round(np.random.normal(26.5, 5.0, num_samples), 1)
        systolic_bp = np.random.randint(95, 170, num_samples)
        diastolic_bp = np.random.randint(60, 105, num_samples)
        fasting_glucose = np.random.randint(70, 220, num_samples)
        total_cholesterol = np.random.randint(140, 310, num_samples)
        smoking = np.random.choice([0, 0.5, 1.0], num_samples, p=[0.6, 0.25, 0.15])
        family_history = np.random.choice([0, 1], num_samples, p=[0.7, 0.3])

        # Clinical ground truth risk formula to create target label
        score = (
            (fasting_glucose >= 126) * 0.35 +
            (systolic_bp >= 140) * 0.25 +
            (total_cholesterol >= 240) * 0.20 +
            (bmi >= 30) * 0.15 +
            (age > 50) * 0.10 +
            smoking * 0.15 +
            family_history * 0.12
        )
        target_risk = (score > 0.40).astype(int)

        df = pd.DataFrame({
            "age": age,
            "gender": gender,
            "bmi": bmi,
            "systolic_bp": systolic_bp,
            "diastolic_bp": diastolic_bp,
            "fasting_glucose": fasting_glucose,
            "total_cholesterol": total_cholesterol,
            "smoking": smoking,
            "family_history": family_history,
            "target_risk": target_risk
        })
        return df

    def prepare_data(self, df: pd.DataFrame = None, target_col: str = "target_risk", test_size: float = 0.2):
        if df is None:
            df = self.generate_synthetic_dataset()

        X = df.drop(columns=[target_col])
        y = df[target_col].values

        X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=test_size, random_state=42, stratify=y)
        
        # Fit scaler on train set, transform both
        X_train_scaled = self.scaler.fit_transform(X_train)
        X_test_scaled = self.scaler.transform(X_test)

        return X_train_scaled, X_test_scaled, y_train, y_test, list(X.columns)

data_pipeline = DataPipeline()
