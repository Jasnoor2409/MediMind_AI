# MediMind AI Datasets Guide

To connect your target healthcare dataset before final model training, follow these instructions:

## Supported Datasets
- **Kaggle Diabetes Dataset (PIMA)**: Fasting Glucose, Blood Pressure, Insulin, BMI, Age.
- **UCI Heart Disease Dataset**: Age, Sex, Chest Pain, RestBP, Cholesterol, FBS, RestECG, MaxHR.
- **CDC BRFSS Survey Dataset**: Large-scale metabolic survey.

## Integration Steps
1. Download target CSV dataset to `ml/datasets/healthcare_data.csv`.
2. Update feature mapping in `ml/preprocessing/data_pipeline.py` if column names differ.
3. Run training: `python ml/training/train_ann.py`.
4. Run evaluation: `python ml/evaluation/evaluate_model.py`.
