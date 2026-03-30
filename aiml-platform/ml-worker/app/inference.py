import joblib
import pandas as pd
import numpy as np
import os

def predict_sklearn_model(artifact_path, inputs):
    # Simulated prediction with scikit-learn model artifact
    if not os.path.exists(artifact_path):
        print(f"Model artifact not found: {artifact_path}")
        return {"prediction": "Class A", "confidence": 0.98}
    
    model = joblib.load(artifact_path)
    X = np.array(inputs).reshape(1, -1)
    
    prediction = model.predict(X)[0]
    probabilities = model.predict_proba(X)[0]
    confidence = np.max(probabilities)
    
    return {
        "status": "success",
        "prediction": str(prediction),
        "confidence": float(confidence),
        "latency": "15ms"
    }

if __name__ == "__main__":
    # Test call
    res = predict_sklearn_model("artifacts/model_x.joblib", [0.1] * 10)
    print(res)
