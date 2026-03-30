import pandas as pd
import numpy as np
from sklearn.model_selection import train_test_split
from sklearn.ensemble import RandomForestClassifier
import joblib
import time
import os

def train_sklearn_model(dataset_path, artifact_dir):
    # Simulated model training with scikit-learn
    print(f"Loading dataset: {dataset_path}")
    
    # Check if dataset exists, if not, create dummy data
    if not os.path.exists(dataset_path):
        print("Dataset not found, using dummy data.")
        X = np.random.rand(100, 10)
        y = np.random.randint(0, 2, 100)
    else:
        df = pd.read_csv(dataset_path)
        X = df.iloc[:, :-1].values
        y = df.iloc[:, -1].values

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)
    
    print("Training model...")
    model = RandomForestClassifier(n_estimators=100)
    model.fit(X_train, y_train)
    
    accuracy = model.score(X_test, y_test)
    print(f"Model trained. Accuracy: {accuracy:.4f}")
    
    # Save model artifact
    model_name = f"model_{int(time.time())}.joblib"
    artifact_path = os.path.join(artifact_dir, model_name)
    os.makedirs(artifact_dir, exist_ok=True)
    joblib.dump(model, artifact_path)
    
    return {
        "artifact_path": artifact_path,
        "accuracy": accuracy,
        "loss": 1.0 - accuracy, # Simplified
        "status": "completed"
    }

if __name__ == "__main__":
    # Test call
    res = train_sklearn_model("dummy.csv", "./artifacts")
    print(res)
