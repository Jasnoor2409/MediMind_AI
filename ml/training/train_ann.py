import os
import sys
import pickle
import numpy as np

# Add parent dir to sys.path
sys.path.append(os.path.abspath(os.path.join(os.path.dirname(__file__), "..")))
from preprocessing.data_pipeline import data_pipeline

def train_keras_ann(X_train, y_train, X_test, y_test, save_dir):
    try:
        import tensorflow as tf
        from tensorflow.keras.models import Sequential
        from tensorflow.keras.layers import Dense, Dropout
        from tensorflow.keras.callbacks import EarlyStopping

        print("Building TensorFlow/Keras Artificial Neural Network (ANN)...")
        model = Sequential([
            Dense(64, activation='relu', input_shape=(X_train.shape[1],)),
            Dropout(0.2),
            Dense(32, activation='relu'),
            Dropout(0.2),
            Dense(16, activation='relu'),
            Dense(1, activation='sigmoid')
        ])

        model.compile(
            optimizer='adam',
            loss='binary_crossentropy',
            metrics=['accuracy', tf.keras.metrics.AUC(name='auc')]
        )

        early_stop = EarlyStopping(monitor='val_loss', patience=10, restore_best_weights=True)

        print("Starting Keras ANN Model Training...")
        history = model.fit(
            X_train, y_train,
            epochs=50,
            batch_size=32,
            validation_data=(X_test, y_test),
            callbacks=[early_stop],
            verbose=1
        )

        os.makedirs(save_dir, exist_ok=True)
        model_path = os.path.join(save_dir, "ann_health_model.keras")
        model.save(model_path)
        print(f"Keras ANN model trained and saved to {model_path}")
        return True
    except Exception as e:
        print(f"Keras training not executed ({e}). Falling back to Scikit-Learn MLP Neural Network...")
        return False

def train_sklearn_mlp(X_train, y_train, X_test, y_test, save_dir):
    from sklearn.neural_network import MLPClassifier
    from sklearn.metrics import accuracy_score, roc_auc_score

    print("Building Scikit-Learn Multi-Layer Perceptron (MLP) Neural Network...")
    mlp = MLPClassifier(
        hidden_layer_sizes=(64, 32, 16),
        activation='relu',
        solver='adam',
        max_iter=200,
        random_state=42
    )
    
    print("Training MLP Neural Network...")
    mlp.fit(X_train, y_train)
    
    preds = mlp.predict(X_test)
    probs = mlp.predict_proba(X_test)[:, 1]
    
    acc = accuracy_score(y_test, preds)
    auc = roc_auc_score(y_test, probs)
    print(f"MLP Neural Network trained! Validation Accuracy: {acc:.4f} | ROC-AUC: {auc:.4f}")

    os.makedirs(save_dir, exist_ok=True)
    scaler_path = os.path.join(save_dir, "scaler.pkl")
    model_path = os.path.join(save_dir, "mlp_health_model.pkl")
    
    with open(scaler_path, "wb") as f:
        pickle.dump(data_pipeline.scaler, f)
    with open(model_path, "wb") as f:
        pickle.dump(mlp, f)
        
    print(f"Saved MLP model to {model_path} and Scaler to {scaler_path}")

def main():
    print("--- MediMind AI: Artificial Neural Network (ANN) Training Pipeline ---")
    print("1. Preparing data...")
    X_train, X_test, y_train, y_test, features = data_pipeline.prepare_data()
    print(f"Dataset prepared: {X_train.shape[0]} training samples, {X_test.shape[0]} test samples.")
    print(f"Features ({len(features)}): {features}")

    save_dir = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "backend", "app", "ml", "saved_models"))

    # Try Keras training first; if TF is missing, use MLPClassifier
    success = train_keras_ann(X_train, y_train, X_test, y_test, save_dir)
    if not success:
        train_sklearn_mlp(X_train, y_train, X_test, y_test, save_dir)

if __name__ == "__main__":
    main()
