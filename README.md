<p align="center">
  <img src=["docs/banner-placeholder.svg](https://images.openai.com/static-rsc-4/ALiw4SKk3XUprOO3xHlHXmYt3j5XBUva8vDSnKkOuY4LfF0OrNTCQvV8g_IdamDArjv8Qzu_JddAQQk30_SX_oR0HtSDJapCpLHRzp88CuHKDY9TFpUEcjtBKB7KaZtM8Oi_o_bACAbA6saRs9r91nAtZVjm-LGU756F7sNjb1U-CjhEI4lYvvv3wmedq3Ei?purpose=fullsize)" alt="ChurnGuard AI project banner" width="100%" />
</p>

# ChurnGuard AI — Customer Churn Prediction

[![Python](https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white)](https://www.python.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com/)
[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white)](https://vite.dev/)
[![scikit-learn](https://img.shields.io/badge/scikit--learn-F7931E?logo=scikit-learn&logoColor=white)](https://scikit-learn.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

ChurnGuard AI is an end-to-end customer churn prediction application built with a scikit-learn model, a FastAPI prediction service, and a React dashboard. It predicts whether a telecom customer is likely to churn and presents customer, analytics, and prediction data through a web interface.

**Repository:** [iam-vishal-kumar/Customer-Churn-Ml-Application](https://github.com/iam-vishal-kumar/Customer-Churn-Ml-Application)

## Table of Contents

- [Project Overview](#project-overview)
- [Problem Statement](#problem-statement)
- [Project Objectives](#project-objectives)
- [Key Features](#key-features)
- [Real-World Use Case](#real-world-use-case)
- [System Architecture](#system-architecture)
- [End-to-End Project Workflow](#end-to-end-project-workflow)
- [Technology Stack](#technology-stack)
- [Dataset Description](#dataset-description)
- [Data Dictionary](#data-dictionary)
- [Data Preprocessing](#data-preprocessing)
- [Exploratory Data Analysis](#exploratory-data-analysis)
- [Feature Engineering](#feature-engineering)
- [Machine Learning Model Development](#machine-learning-model-development)
- [Model Training and Evaluation](#model-training-and-evaluation)
- [Model Performance Metrics](#model-performance-metrics)
- [Model Saving and Loading](#model-saving-and-loading)
- [Backend Architecture](#backend-architecture)
- [FastAPI API Documentation](#fastapi-api-documentation)
- [API Request and Response Examples](#api-request-and-response-examples)
- [Frontend Integration](#frontend-integration)
- [Project Folder Structure](#project-folder-structure)
- [Installation and Setup](#installation-and-setup)
- [How to Run the Project](#how-to-run-the-project)
- [How to Make a Prediction](#how-to-make-a-prediction)
- [Screenshots](#screenshots)
- [Limitations](#limitations)
- [Future Improvements](#future-improvements)
- [Learning Outcomes](#learning-outcomes)
- [Author Information](#author-information)
- [Connect With Me](#connect-with-me)
- [License](#license)

## Project Overview

ChurnGuard AI combines ML model training, REST API deployment, and a browser-based dashboard. The repository contains:

- A Google Colab notebook for data understanding and model development.
- A serialized model artifact: `models/churnguard_model.joblib`.
- A FastAPI service for prediction, dashboard statistics, and customer listing.
- A React + TypeScript interface for overview, prediction, analytics, customers, history, and settings screens.

The dashboard and customer endpoints currently read the raw CSV file directly. PostgreSQL is listed as a dependency in `backend/requirements.txt`, but no PostgreSQL-backed models or database connection are implemented in the inspected application code.

## Problem Statement

Telecom providers lose revenue when customers terminate their service. The goal is to estimate the likelihood that a customer will churn based on account, service, demographic, and billing information.

- **Target variable:** `Churn`
- **Positive class:** `Yes` / `1`
- **Negative class:** `No` / `0`
- **Prediction task:** Binary classification

## Project Objectives

- Clean and analyze telecom customer churn data.
- Build and evaluate a reusable machine learning classifier.
- Serialize the trained model for inference outside the notebook.
- Expose prediction functionality through FastAPI.
- Provide a React interface for prediction and exploratory dashboard views.
- Return probability and risk-level information for decision support.

## Key Features

### Implemented

- FastAPI health check and root status endpoints.
- Customer churn prediction using `churnguard_model.joblib`.
- Churn probability in percentage form.
- High, medium, and low risk classification.
- Dashboard KPIs and chart distributions derived from the CSV dataset.
- Paginated and filterable customer listing endpoint.
- React pages for overview, prediction, analytics, customers, history, and settings.
- CORS support for the local Vite development origin.
- Swagger and ReDoc API documentation generated by FastAPI.

### Not Implemented

- Persistent prediction history storage.
- PostgreSQL-backed application data.
- Authentication and authorization.
- Cloud deployment.
- Automated model retraining.
- Real-time monitoring or drift detection.

## Real-World Use Case

A retention team can submit customer attributes and receive a probability plus an operational risk category. The application can support proactive retention actions, such as prioritizing outreach for high-risk customers or reviewing contract and pricing patterns.

Predictions are decision-support signals; they should not replace human review or determine contract, pricing, or service eligibility decisions without appropriate governance.

## System Architecture

```mermaid
flowchart LR
    A[Raw Dataset\nTelco-Customer-Churn.csv] --> B[Google Colab Notebook]
    B --> C[Preprocessing + Model Training]
    C --> D[Serialized Model\nchurnguard_model.joblib]

    E[React 19 UI] -->|HTTP/JSON| F[FastAPI Backend]
    F --> G[Prediction Service]
    G --> D

    F --> H[Dashboard Service]
    F --> I[Customer Service]
    H --> J[(CSV Dataset)]
    I --> J

    D --> K[Prediction + Probability]
    K --> F
    F --> E
```

## End-to-End Project Workflow

```mermaid
flowchart TD
    A[Raw Dataset] --> B[Data Understanding]
    B --> C[Data Cleaning]
    C --> D[Exploratory Data Analysis]
    D --> E[Feature Engineering]
    E --> F[Preprocessing Pipeline]
    F --> G[Train/Test Split]
    G --> H[Model Training]
    H --> I[Model Evaluation]
    I --> J[Model Serialization]
    J --> K[FastAPI Prediction Service]
    K --> L[React Frontend]
```

1. **Raw dataset:** Load IBM Telco Customer Churn records.
2. **Data understanding:** Inspect dimensions, types, missing values, and categories.
3. **Data cleaning:** Convert suitable fields and handle data-quality issues observed in the dataset.
4. **EDA:** Explore distributions and relationships with churn.
5. **Feature engineering:** Prepare customer attributes for the selected estimator.
6. **Preprocessing:** Encode categorical values and scale or transform features as configured by the training pipeline.
7. **Train/test split:** Measure generalization on unseen records.
8. **Model training:** Fit candidate ML models in the notebook.
9. **Evaluation:** Assess classification performance.
10. **Serialization:** Save the inference-ready model as `churnguard_model.joblib`.
11. **Backend:** Load the model once and generate predictions for API requests.
12. **Frontend:** Submit customer details and display the returned prediction and probability.

## Technology Stack

| Layer | Technology | Evidence |
|---|---|---|
| ML development | Google Colab, Python | Colab notebook metadata and Python notebook |
| Data analysis | pandas, NumPy, Matplotlib, Seaborn | Notebook imports and outputs |
| Machine learning | scikit-learn, joblib | Project dependencies and serialized model |
| Backend | FastAPI, Uvicorn, Pydantic | `backend/requirements.txt` and application code |
| Frontend | React 19, TypeScript, Vite | `frontend/package.json` |
| UI data visualization | Recharts | Frontend dependency |
| HTTP client | Axios / Fetch | Axios dependency and `api.ts` |
| Icons | Lucide React | Frontend dependency |
| Data source | IBM Telco Customer Churn CSV | `data/raw/Telco-Customer-Churn.csv` |
| Database | None currently implemented | CSV is used directly by backend services |

## Dataset Description

- **Dataset:** IBM Telco Customer Churn
- **Format:** CSV
- **Records:** 7,043
- **Columns:** 21
- **Raw file:** `data/raw/Telco-Customer-Churn.csv`
- **Target:** `Churn` with `Yes` or `No` values

The training notebook identifies `TotalCharges` as an object/text field and describes 11 blank values in the statistical summary. The notebook and backend should consistently convert blank `TotalCharges` values to numeric `0` or another documented strategy before training and inference.

## Data Dictionary

| Field | Type | Description |
|---|---|---|
| `customerID` | String | Unique customer identifier |
| `gender` | Category | `Male` or `Female` |
| `SeniorCitizen` | Integer | `1` for senior citizen, otherwise `0` |
| `Partner` | Category | Whether the customer has a partner |
| `Dependents` | Category | Whether the customer has dependents |
| `tenure` | Integer | Number of months as a customer |
| `PhoneService` | Category | Whether phone service is active |
| `MultipleLines` | Category | Single, multiple, or no phone line |
| `InternetService` | Category | DSL, fiber optic, or none |
| `OnlineSecurity` | Category | Online security add-on status |
| `OnlineBackup` | Category | Online backup add-on status |
| `DeviceProtection` | Category | Device protection add-on status |
| `TechSupport` | Category | Technical support add-on status |
| `StreamingTV` | Category | Streaming TV add-on status |
| `StreamingMovies` | Category | Streaming movies add-on status |
| `Contract` | Category | Month-to-month, one year, or two year |
| `PaperlessBilling` | Category | Whether billing is paperless |
| `PaymentMethod` | Category | Customer payment method |
| `MonthlyCharges` | Float | Monthly billing amount |
| `TotalCharges` | Float | Cumulative charges; may contain blank source values |
| `Churn` | Category | Target: `Yes` or `No` |

The prediction API does not require `customerID` or `Churn`; these are excluded from individual model input.

## Data Preprocessing

The notebook contains EDA and model-development code. The exact preprocessing and estimator configuration used to produce the checked-in artifact should be treated as defined by the notebook and serialized pipeline. When revising the README or retraining, record the final pipeline explicitly.

A professional retraining implementation should include:

- Replace blank `TotalCharges` values with a numeric value such as `0` or an imputation strategy.
- Convert `TotalCharges` to numeric type.
- Remove `customerID` because it is an identifier, not a predictive feature.
- Encode categorical variables.
- Scale numeric variables only if required by the selected estimator.
- Split the data before fitting preprocessing transformations.
- Fit transformations only on training data to avoid leakage.
- Serialize preprocessing and classification together as one joblib pipeline.

## Exploratory Data Analysis

The notebook includes:

- Dataset shape and column inspection.
- Descriptive statistics.
- Data type and missing-value review.
- Distribution and relationship plots using Matplotlib and Seaborn.

The repository does not currently state final notebook metrics or selected EDA findings, so no unverified statistics are included here.

## Feature Engineering

The observed model input uses 20 customer attributes and excludes `customerID` and `Churn`. Existing categorical fields are expected to be encoded by the serialized model pipeline. No additional derived feature is confirmed in the backend.

## Machine Learning Model Development

The production artifact is a scikit-learn-compatible object loaded with `joblib`. The backend passes a pandas DataFrame containing the API field names to `model.predict` and `model.predict_proba`.

The notebook is the source of truth for:

- Model algorithm selection.
- Hyperparameters.
- Encoding and scaling steps.
- Train/test split ratio.
- Cross-validation or class balancing, if used.
- Final feature schema.

These notebook details may be documented here after the final training cells are reviewed and stabilized.

## Model Training and Evaluation

Training is performed in `notebooks/Customer_Churn_Prediction.ipynb`, originally developed in Google Colab.

Expected evaluation practice includes accuracy, precision, recall, F1 score, ROC-AUC, and a confusion matrix. Only report final values after they are verified from notebook outputs or a dedicated evaluation report.

## Model Performance Metrics

> **Placeholder:** Verified metrics are not currently documented in the repository README or backend code. Add the final model output here after confirming results from the notebook.

| Metric | Value |
|---|---:|
| Accuracy | `[To be added]` |
| Precision | `[To be added]` |
| Recall | `[To be added]` |
| F1 Score | `[To be added]` |
| ROC-AUC | `[To be added]` |

## Model Saving and Loading

The model is saved at:

```text
models/churnguard_model.joblib
```

`backend/app/services/predictor.py` resolves the repository root and loads the artifact lazily:

```python
MODEL_PATH = PROJECT_ROOT / "models" / "churnguard_model.joblib"
model = joblib.load(MODEL_PATH)
```

The loaded model is cached using `functools.lru_cache` to avoid repeated disk loads.

## Backend Architecture

The FastAPI application is organized as:

```text
backend/app/
├── main.py                  # App initialization and router registration
├── schemas.py               # Pydantic request and response models
├── routes/                  # HTTP route definitions
├── services/                # Model, dashboard, and CSV services
├── api/                     # Reserved package
├── core/                    # Reserved package
└── models/                  # Reserved package
```

The request flow is:

```text
HTTP request -> FastAPI route -> Pydantic validation -> service -> ML model/CSV -> JSON response
```

## FastAPI API Documentation

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | API welcome and status information |
| `/health` | GET | Basic application health response |
| `/api/v1/predict` | POST | Predict customer churn |
| `/api/v1/dashboard/stats` | GET | KPI and chart data from the CSV |
| `/api/v1/customers` | GET | Search, filter, and paginate customer records |

Interactive documentation:

- Swagger UI: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

## API Request and Response Examples

### Health Check

```bash
curl http://127.0.0.1:8000/health
```

```json
{
  "status": "healthy",
  "application": "ChurnGuard AI",
  "model": "Customer Churn Prediction"
}
```

### Prediction

```bash
curl -X POST "http://127.0.0.1:8000/api/v1/predict" \
  -H "Content-Type: application/json" \
  -d '{
    "gender": "Female",
    "SeniorCitizen": 0,
    "Partner": "Yes",
    "Dependents": "No",
    "tenure": 1,
    "PhoneService": "No",
    "MultipleLines": "No phone service",
    "InternetService": "DSL",
    "OnlineSecurity": "No",
    "OnlineBackup": "Yes",
    "DeviceProtection": "No",
    "TechSupport": "No",
    "StreamingTV": "No",
    "StreamingMovies": "No",
    "Contract": "Month-to-month",
    "PaperlessBilling": "Yes",
    "PaymentMethod": "Electronic check",
    "MonthlyCharges": 29.85,
    "TotalCharges": 29.85
  }'
```

The response shape is:

```json
{
  "prediction": "Yes",
  "churn_probability": 72.35,
  "risk_level": "High",
  "message": "This customer has a high risk of churn."
}
```

> The sample values above are illustrative request data. Run the API to generate a prediction with the checked-in model.

### Dashboard

```bash
curl "http://127.0.0.1:8000/api/v1/dashboard/stats"
```

The returned structure contains `stats`, `charts`, and `data_source` fields calculated from `Telco-Customer-Churn.csv`.

### Customers

```bash
curl "http://127.0.0.1:8000/api/v1/customers?search=&status=All&contract=All&internet_service=All&page=1&page_size=10"
```

The response contains `customers` and `pagination` objects.

## Frontend Integration

The frontend is implemented with React, TypeScript, and Vite. `frontend/src/services/api.ts` defines the API base URL as:

```text
http://127.0.0.1:8000
```

Implemented interface areas include:

- Overview dashboard.
- Churn prediction form.
- Analytics charts.
- Customer search and filtering.
- Prediction history interface.
- Settings screen.

Start the backend and frontend separately for local use.

## Project Folder Structure

```text
Customer-Churn-Ml-Application/
├── backend/
│   ├── app/
│   │   ├── main.py
│   │   ├── schemas.py
│   │   ├── api/
│   │   ├── core/
│   │   ├── models/
│   │   ├── routes/
│   │   │   ├── prediction.py
│   │   │   ├── dashboard.py
│   │   │   └── customers.py
│   │   └── services/
│   │       ├── predictor.py
│   │       ├── dashboard_service.py
│   │       └── customers_service.py
│   │   └── schemas/
│   └── requirements.txt
├── data/
│   └── raw/
│       └── Telco-Customer-Churn.csv
├── docs/
│   └── ChurnGuard AI – Project Report.pdf
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   └── vite.config.ts
├── models/
│   └── churnguard_model.joblib
├── notebooks/
│   └── Customer_Churn_Prediction.ipynb
├── LICENSE
└── README.md
```

## Installation and Setup

### Prerequisites

- Python 3.10 or later recommended.
- Node.js 18 or later recommended for Vite.
- npm.
- Git.

### Clone the Repository

```bash
git clone https://github.com/iam-vishal-kumar/Customer-Churn-Ml-Application.git
cd Customer-Churn-Ml-Application
```

### Backend Setup

#### General / macOS / Linux

```bash
cd backend
python3 -m venv venv
source venv/bin/activate
python -m pip install --upgrade pip
pip install -r requirements.txt
```

#### Windows PowerShell

```powershell
cd backend
python -m venv venv
venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
```

#### Windows Command Prompt

```cmd
cd backend
python -m venv venv
venv\Scripts\activate.bat
python -m pip install --upgrade pip
pip install -r requirements.txt
```

### Frontend Setup

Open a new terminal from the repository root:

```bash
cd frontend
npm install
```

## How to Run the Project

### Start FastAPI

From `backend/` with the virtual environment activated:

```bash
python -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

Verify:

- API: `http://127.0.0.1:8000/`
- Health: `http://127.0.0.1:8000/health`
- Swagger: `http://127.0.0.1:8000/docs`
- ReDoc: `http://127.0.0.1:8000/redoc`

### Start React

From `frontend/`:

```bash
npm run dev
```

Open the Vite URL printed in the terminal, normally `http://localhost:5173`.

### Build Frontend for Production

```bash
cd frontend
npm run build
npm run preview
```

## How to Make a Prediction

1. Start the backend on port `8000`.
2. Open Swagger UI at `http://127.0.0.1:8000/docs`.
3. Expand `POST /api/v1/predict`.
4. Select **Try it out**.
5. Enter all required customer fields.
6. Select **Execute**.

The API will:

1. Validate values through Pydantic.
2. Convert the input into a pandas DataFrame.
3. Run `model.predict` and `model.predict_proba`.
4. Identify the churn class.
5. Return `prediction`, `churn_probability`, `risk_level`, and `message`.

## Sample Prediction

```json
{
  "gender": "Female",
  "SeniorCitizen": 0,
  "Partner": "Yes",
  "Dependents": "No",
  "tenure": 1,
  "PhoneService": "No",
  "MultipleLines": "No phone service",
  "InternetService": "DSL",
  "OnlineSecurity": "No",
  "OnlineBackup": "Yes",
  "DeviceProtection": "No",
  "TechSupport": "No",
  "StreamingTV": "No",
  "StreamingMovies": "No",
  "Contract": "Month-to-month",
  "PaperlessBilling": "Yes",
  "PaymentMethod": "Electronic check",
  "MonthlyCharges": 29.85,
  "TotalCharges": 29.85
}
```

Example interpretation:

- `prediction: Yes`: the model assigns the customer to the churn class.
- `churn_probability`: percentage probability assigned to the churn class.
- `risk_level`: `High` at 70% or above, `Medium` from 40% to below 70%, and `Low` below 40%.

## Screenshots

> Screenshots are placeholders until images are captured and committed.

### Project Banner

```text
Place banner image at: docs/banner.png
Suggested size: 1200 x 300 pixels
Update the banner image source in README.md.
```

### Dashboard Overview

```text
docs/screenshots/dashboard-overview.png
```

### Prediction Interface

```text
docs/screenshots/prediction-interface.png
```

### Customer Analytics

```text
docs/screenshots/customer-analytics.png
```

### Swagger API Documentation

```text
docs/screenshots/swagger-api.png
```

To add screenshots:

1. Create `docs/screenshots/`.
2. Save PNG or JPG files there.
3. Replace each placeholder with a Markdown image, for example:

```markdown
![Dashboard overview](docs/screenshots/dashboard-overview.png)
```

## Limitations

- The repository does not include verified model accuracy metrics in the README or application code.
- Dashboard and customer APIs rely directly on the CSV rather than a database.
- No PostgreSQL integration or persistent storage is currently implemented.
- Prediction history in the frontend may be local or placeholder functionality; it is not backed by a verified database.
- Risk thresholds (40% and 70%) are application rules, not established clinical or industry thresholds.
- The model may not generalize to populations, products, or billing practices outside the IBM Telco dataset.
- No automated retraining or model registry is included.
- No authentication, role management, rate limiting, or deployment configuration is implemented.

## Future Improvements

- Add verified training metrics and model cards.
- Record final preprocessing and estimator configuration in the notebook and README.
- Add automated unit and integration tests.
- Add PostgreSQL for persistent customer and prediction history data.
- Add authentication and authorization.
- Add model explainability with SHAP or local feature contributions.
- Implement probability calibration and threshold tuning.
- Add a retraining pipeline and model registry.
- Add CI/CD and containerized deployment.
- Improve cross-origin configuration for production environments.
- Add monitoring for data drift, prediction drift, and model performance.
- Add screenshot and API examples generated from the production environment.

## Learning Outcomes

This project demonstrates:

- Loading and analyzing structured telecom data.
- Performing data cleaning and exploratory analysis.
- Building, serializing, and loading machine learning artifacts.
- Designing Pydantic request and response schemas.
- Implementing prediction services with FastAPI.
- Building a React dashboard that consumes REST APIs.
- Separating routes, services, schemas, and frontend data access.
- Presenting probabilities and operational risk categories.

## Author Information

**Vishal Kumar**  
Machine Learning and Full-Stack Project Developer

GitHub: [@iam-vishal-kumar](https://github.com/iam-vishal-kumar)

## Connect With Me

- GitHub: [iam-vishal-kumar](https://github.com/iam-vishal-kumar)
- LinkedIn: `[Add LinkedIn profile URL]`
- Portfolio: `[Add portfolio URL]`
- Email: `[Add public contact email]`

## License

This project is licensed under the [MIT License](LICENSE).

## Publishing Checklist

Before publishing or sharing the repository:

- [ ] Replace the project banner placeholder.
- [ ] Add verified model performance metrics.
- [ ] Confirm the exact preprocessing and estimator pipeline.
- [ ] Replace the README's illustrative prediction response with a tested response if needed.
- [ ] Add captured screenshots under `docs/screenshots/`.
- [ ] Remove unused virtual environment and cache directories if present.
- [ ] Verify backend startup from a fresh virtual environment.
- [ ] Verify frontend startup and API integration.
- [ ] Run frontend build and lint commands.
- [ ] Add tests for prediction and API validation.
- [ ] Confirm no secrets or private credentials are committed.
- [ ] Update future and limitation sections after database or deployment features are implemented.
