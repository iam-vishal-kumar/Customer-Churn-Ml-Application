
from fastapi import APIRouter, HTTPException

from app.services.dashboard_service import get_dashboard_stats


router = APIRouter(
    prefix="/api/v1/dashboard",
    tags=["Dashboard"]
)


@router.get("/stats")
def dashboard_stats():
    try:
        return get_dashboard_stats()

    except FileNotFoundError as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Dashboard data error: {str(error)}"
        )
