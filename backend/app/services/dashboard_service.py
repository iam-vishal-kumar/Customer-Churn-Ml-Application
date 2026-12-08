
import csv
from collections import Counter, defaultdict
from pathlib import Path


# Project root: ChurnGuard-AI
PROJECT_ROOT = Path(__file__).resolve().parents[3]

DATASET_PATH = (
    PROJECT_ROOT
    / "data"
    / "raw"
    / "Telco-Customer-Churn.csv"
)


def load_customer_data():
    """Load the original Telco Customer Churn CSV dataset."""

    if not DATASET_PATH.exists():
        raise FileNotFoundError(
            f"Dataset not found at: {DATASET_PATH}"
        )

    with open(
        DATASET_PATH,
        mode="r",
        encoding="utf-8-sig",
        newline=""
    ) as file:
        reader = csv.DictReader(file)
        customers = list(reader)

    if not customers:
        raise ValueError("The customer dataset is empty.")

    return customers


def get_dashboard_stats():
    """Calculate real dashboard KPIs from the CSV dataset."""

    customers = load_customer_data()

    total_customers = len(customers)

    churned_customers = sum(
        1 for row in customers
        if row.get("Churn", "").strip().lower() == "yes"
    )

    retained_customers = total_customers - churned_customers

    churn_rate = (
        round((churned_customers / total_customers) * 100, 2)
        if total_customers else 0
    )

    retention_rate = (
        round((retained_customers / total_customers) * 100, 2)
        if total_customers else 0
    )

    # Contract distribution
    contract_counts = Counter(
        row.get("Contract", "Unknown").strip()
        for row in customers
    )

    contract_distribution = [
        {"name": name, "value": count}
        for name, count in contract_counts.items()
    ]

    # Churn grouped by contract
    contract_churn = defaultdict(
        lambda: {"churned": 0, "retained": 0}
    )

    for row in customers:
        contract = row.get("Contract", "Unknown").strip()
        churn = row.get("Churn", "").strip().lower()

        if churn == "yes":
            contract_churn[contract]["churned"] += 1
        else:
            contract_churn[contract]["retained"] += 1

    churn_by_contract = [
        {
            "contract": contract,
            "churned": values["churned"],
            "retained": values["retained"]
        }
        for contract, values in contract_churn.items()
    ]

    # Payment method distribution
    payment_counts = Counter(
        row.get("PaymentMethod", "Unknown").strip()
        for row in customers
    )

    payment_method_distribution = [
        {"name": name, "value": count}
        for name, count in payment_counts.items()
    ]

    # Internet service distribution
    internet_counts = Counter(
        row.get("InternetService", "Unknown").strip()
        for row in customers
    )

    internet_service_distribution = [
        {"name": name, "value": count}
        for name, count in internet_counts.items()
    ]

    return {
        "stats": {
            "total_customers": total_customers,
            "churned_customers": churned_customers,
            "retained_customers": retained_customers,
            "churn_rate": churn_rate,
            "retention_rate": retention_rate
        },
        "charts": {
            "contract_distribution": contract_distribution,
            "churn_by_contract": churn_by_contract,
            "payment_method_distribution": payment_method_distribution,
            "internet_service_distribution": internet_service_distribution
        },
        "data_source": "Telco-Customer-Churn.csv"
    }
