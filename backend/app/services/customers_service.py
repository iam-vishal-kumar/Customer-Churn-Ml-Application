
import csv
from pathlib import Path
from math import ceil


PROJECT_ROOT = Path(__file__).resolve().parents[3]

DATASET_PATH = (
    PROJECT_ROOT
    / "data"
    / "raw"
    / "Telco-Customer-Churn.csv"
)


def get_customers(
    search: str = "",
    status: str = "All",
    contract: str = "All",
    internet_service: str = "All",
    page: int = 1,
    page_size: int = 10,
):
    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Customer dataset not found: {DATASET_PATH}"
        )

    customers = []

    with open(DATASET_PATH, "r", encoding="utf-8-sig", newline="") as file:
        reader = csv.DictReader(file)

        for row in reader:
            churn = row["Churn"].strip()

            customer_status = (
                "Churned" if churn == "Yes" else "Active"
            )

            customer = {
                "customer_id": row["customerID"],
                "gender": row["gender"],
                "senior_citizen": int(row["SeniorCitizen"]),
                "partner": row["Partner"],
                "dependents": row["Dependents"],
                "tenure": int(row["tenure"]),
                "phone_service": row["PhoneService"],
                "multiple_lines": row["MultipleLines"],
                "internet_service": row["InternetService"],
                "online_security": row["OnlineSecurity"],
                "online_backup": row["OnlineBackup"],
                "device_protection": row["DeviceProtection"],
                "tech_support": row["TechSupport"],
                "streaming_tv": row["StreamingTV"],
                "streaming_movies": row["StreamingMovies"],
                "contract": row["Contract"],
                "paperless_billing": row["PaperlessBilling"],
                "payment_method": row["PaymentMethod"],
                "monthly_charges": float(row["MonthlyCharges"]),
                "total_charges": float(
                    row["TotalCharges"].strip() or 0
                ),
                "status": customer_status,
            }

            customers.append(customer)

    # Search
    query = search.strip().lower()

    if query:
        customers = [
            customer
            for customer in customers
            if query in customer["customer_id"].lower()
        ]

    # Status filter
    if status != "All":
        customers = [
            customer
            for customer in customers
            if customer["status"] == status
        ]

    # Contract filter
    if contract != "All":
        customers = [
            customer
            for customer in customers
            if customer["contract"] == contract
        ]

    # Internet service filter
    if internet_service != "All":
        customers = [
            customer
            for customer in customers
            if customer["internet_service"] == internet_service
        ]

    total = len(customers)

    # Pagination
    start = (page - 1) * page_size
    end = start + page_size

    paginated_customers = customers[start:end]

    total_pages = ceil(total / page_size) if total else 0

    return {
        "customers": paginated_customers,
        "pagination": {
            "total": total,
            "page": page,
            "page_size": page_size,
            "total_pages": total_pages,
        },
    }
