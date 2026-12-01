import os
import sys
import pickle
import numpy as np
from sklearn.metrics import (
    accuracy_score, precision_score, recall_score, f1_score,
    roc_auc_score, confusion_matrix, classification_report
)

sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from preprocessing.data_pipeline import data_pipeline

def evaluate_model():
    print("--- MediMind AI: Model Evaluation Script ---")
    
    # 1. Prepare test dataset
    X_train, X_test, y_train, y_test, features = data_pipeline.prepare_data()

    # 2. Check saved model path
    saved_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "backend", "app", "ml", "saved_models"))
    pkl_path = os.path.join(saved_dir, "mlp_health_model.pkl")

    if not os.path.exists(pkl_path):
        print(f"Model file not found at {pkl_path}. Run ml/training/train_ann.py first.")
        return

    with open(pkl_path, "rb") as f:
        model = pickle.load(f)

    # 3. Perform prediction
    y_pred = model.predict(X_test)
    y_prob = model.predict_proba(X_test)[:, 1]

    # 4. Calculate metrics
    acc = accuracy_score(y_test, y_pred)
    prec = precision_score(y_test, y_pred)
    rec = recall_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    auc = roc_auc_score(y_test, y_prob)
    cm = confusion_matrix(y_test, y_pred)

    print("\n================ EVALUATION METRICS ================")
    print(f"Accuracy:  {acc:.4f} ({acc*100:.2f}%)")
    print(f"Precision: {prec:.4f} ({prec*100:.2f}%)")
    print(f"Recall:    {rec:.4f} ({rec*100:.2f}%)")
    print(f"F1 Score:  {f1:.4f}")
    print(f"ROC-AUC:   {auc:.4f}")
    print("\nConfusion Matrix:")
    print(cm)
    print("\nDetailed Classification Report:")
    print(classification_report(y_test, y_pred, target_names=["Low Risk", "Elevated Risk"]))
    print("====================================================")

if __name__ == "__main__":
    evaluate_model()
