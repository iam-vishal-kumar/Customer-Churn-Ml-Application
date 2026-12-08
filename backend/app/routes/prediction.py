
from fastapi import APIRouter, HTTPException

from app.schemas import CustomerData, PredictionResponse
from app.services.predictor import predict_customer


router = APIRouter(
    prefix="/api/v1",
    tags=["Churn Prediction"]
)


@router.post(
    "/predict",
    response_model=PredictionResponse
)
def predict_churn(customer: CustomerData):

    try:
        result = predict_customer(
            customer.model_dump()
        )

        return result

    except FileNotFoundError as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Prediction failed: {str(error)}"
        )
