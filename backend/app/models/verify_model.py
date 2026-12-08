
from pathlib import Path

import joblib
import pandas as pd
import sklearn

# Project root se model ka absolute path
PROJECT_ROOT = Path(__file__).resolve().parents[3]
MODEL_PATH = PROJECT_ROOT / "models" / "churnguard_model.joblib"

print("Scikit-learn version:", sklearn.__version__)
print("Model path:", MODEL_PATH)
print("\nLoading ChurnGuard AI model...")

model = joblib.load(MODEL_PATH)

print("Model loaded successfully!")
print("Pipeline steps:", model.named_steps.keys())

customer = {
    "gender": "Female",
    "SeniorCitizen": 0,
    "Partner": "Yes",
    "Dependents": "No",
    "tenure": 2,
    "PhoneService": "Yes",
    "MultipleLines": "No",
    "InternetService": "Fiber optic",
    "OnlineSecurity": "No",
    "OnlineBackup": "No",
    "DeviceProtection": "No",
    "TechSupport": "No",
    "StreamingTV": "Yes",
    "StreamingMovies": "Yes",
    "Contract": "Month-to-month",
    "PaperlessBilling": "Yes",
    "PaymentMethod": "Electronic check",
    "MonthlyCharges": 85.25,
    "TotalCharges": 170.50
}

input_df = pd.DataFrame([customer])

prediction = model.predict(input_df)[0]
probability = model.predict_proba(input_df)[0][1]

print("\n========== PREDICTION RESULT ==========")
print("Customer Churn:", "Yes" if prediction == 1 else "No")
print(f"Churn Probability: {probability * 100:.2f}%")
print("=======================================")
