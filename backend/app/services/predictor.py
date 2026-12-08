
from pathlib import Path
from functools import lru_cache

import joblib
import pandas as pd


# Project root: ChurnGuard-AI
PROJECT_ROOT = Path(__file__).resolve().parents[3]

MODEL_PATH = PROJECT_ROOT / "models" / "churnguard_model.joblib"


@lru_cache(maxsize=1)
def load_model():
    if not MODEL_PATH.exists():
        raise FileNotFoundError(
            f"Trained model not found at: {MODEL_PATH}"
        )

    return joblib.load(MODEL_PATH)


def predict_customer(customer_data: dict):

    model = load_model()

    # Convert customer input into DataFrame
    input_df = pd.DataFrame([customer_data])

    # Generate prediction
    prediction = model.predict(input_df)[0]

    # Find probability belonging to the churn class
    probabilities = model.predict_proba(input_df)[0]
    classes = list(model.classes_)

    churn_class_index = next(
        (
            index
            for index, value in enumerate(classes)
            if str(value).strip().lower() in ("1", "yes", "true")
        ),
        None
    )

    if churn_class_index is None:
        raise ValueError("Churn class (1/Yes) not found in model.")

    churn_probability = float(
        probabilities[churn_class_index]
    ) * 100

    # Convert prediction to readable label
    prediction_label = (
        "Yes"
        if str(prediction).strip().lower() in ("1", "yes", "true")
        else "No"
    )

    # Determine customer risk level
    if churn_probability >= 70:
        risk_level = "High"
        message = "This customer has a high risk of churn."

    elif churn_probability >= 40:
        risk_level = "Medium"
        message = "This customer has a moderate risk of churn."

    else:
        risk_level = "Low"
        message = "This customer has a low risk of churn."

    return {
        "prediction": prediction_label,
        "churn_probability": round(churn_probability, 2),
        "risk_level": risk_level,
        "message": message
    }
