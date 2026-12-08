
from fastapi import APIRouter, HTTPException, Query

from app.services.customers_service import get_customers


router = APIRouter(
    prefix="/api/v1",
    tags=["Customers"]
)


@router.get("/customers")
def customers_list(
    search: str = "",
    status: str = "All",
    contract: str = "All",
    internet_service: str = "All",
    page: int = Query(default=1, ge=1),
    page_size: int = Query(default=10, ge=1, le=100),
):
    try:
        if status not in ["All", "Active", "Churned"]:
            raise HTTPException(
                status_code=400,
                detail="Invalid customer status"
            )

        return get_customers(
            search=search,
            status=status,
            contract=contract,
            internet_service=internet_service,
            page=page,
            page_size=page_size,
        )

    except FileNotFoundError as error:
        raise HTTPException(
            status_code=500,
            detail=str(error)
        )

    except HTTPException:
        raise

    except Exception as error:
        raise HTTPException(
            status_code=500,
            detail=f"Customer retrieval failed: {str(error)}"
        )
