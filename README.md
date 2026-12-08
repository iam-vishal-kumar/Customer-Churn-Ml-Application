 <p align="center">
  <img src="docs/banner.png" alt="ChurnGuard AI - Customer Churn Prediction" width="100%" />
</p>

<h1 align="center">ChurnGuard AI — Customer Churn Prediction</h1>

<p align="center">
  <strong>Predict. Prevent. Retain.</strong>
  <br />
  An End-to-End Machine Learning Application for Telecom Customer Churn Prediction.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Python-3776AB?logo=python&logoColor=white" />
  <img src="https://img.shields.io/badge/FastAPI-009688?logo=fastapi&logoColor=white" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white" />
  <img src="https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white" />
  <img src="https://img.shields.io/badge/Vite-646CFF?logo=vite&logoColor=white" />
  <img src="https://img.shields.io/badge/scikit--learn-F7931E?logo=scikit-learn&logoColor=white" />
  <img src="https://img.shields.io/badge/License-MIT-yellow.svg" />
</p>

---

## Project Overview

ChurnGuard AI is an end-to-end Machine Learning application designed to predict whether a telecom customer is likely to leave a company.

It combines a trained Machine Learning model, FastAPI backend, and React + TypeScript frontend to provide customer churn predictions, analytics, and customer information through a web interface.

**Repository:** [Customer-Churn-Ml-Application](https://github.com/iam-vishal-kumar/Customer-Churn-Ml-Application)

## Problem Statement

Customer churn is a major challenge for telecommunications companies. When customers discontinue their services, companies lose revenue and potential long-term business relationships.

ChurnGuard AI uses customer information, service subscriptions, contract details, and billing attributes to predict the likelihood of customer churn.

- **Target Variable:** `Churn`
- **Positive Class:** Yes
- **Negative Class:** No
- **Problem Type:** Binary Classification
- **Dataset:** IBM Telco Customer Churn Dataset

## Project Objectives

- Analyze telecom customer data.
- Perform data cleaning and preprocessing.
- Conduct Exploratory Data Analysis.
- Develop a Machine Learning classification model.
- Evaluate model performance.
- Save the trained model using Joblib.
- Develop a REST API using FastAPI.
- Integrate the prediction API with a React frontend.
- Present customer churn predictions and analytics.

## Key Features

### Implemented Features

- Machine Learning-based customer churn prediction.
- Trained model loading using Joblib.
- FastAPI REST API.
- Churn probability calculation.
- High, Medium, and Low risk classification.
- Dashboard statistics and analytics from CSV data.
- Customer listing, search, filtering, and pagination.
- React + TypeScript user interface.
- Swagger API documentation.
- ReDoc API documentation.
- CORS support for local frontend development.

### Future Features

- PostgreSQL database integration.
- User authentication and authorization.
- Persistent prediction history.
- Automated model retraining.
- Cloud deployment.
- Model monitoring and drift detection.

## Real-World Use Case

A telecom company can use ChurnGuard AI to identify customers who are more likely to discontinue their services.

For example:

1. A customer submits their service and billing information.
2. The Machine Learning model analyzes the information.
3. The API returns a churn prediction and probability.
4. The application assigns a risk category.
5. The retention team can prioritize customer engagement.

The prediction is a decision-support signal and should be reviewed before taking business action.

## System Architecture

```mermaid
flowchart LR
    A[Telco Churn Dataset] --> B[Google Colab]
    B --> C[Data Preprocessing]
    C --> D[Model Training]
    D --> E[churnguard_model.joblib]

    F[React Frontend] -->|HTTP JSON| G[FastAPI Backend]
    G --> H[Prediction Service]
    H --> E

    G --> I[Dashboard Service]
    G --> J[Customer Service]

    I --> K[CSV Dataset]
    J --> K

    H --> L[Prediction and Probability]
    L --> G
    G --> F
```

## End-to-End Project Workflow

```mermaid
flowchart TD
    A[Raw Dataset] --> B[Data Understanding]
    B --> C[Data Cleaning]
    C --> D[Exploratory Data Analysis]
    D --> E[Feature Engineering]
    E --> F[Data Preprocessing]
    F --> G[Train Test Split]
    G --> H[Model Training]
    H --> I[Model Evaluation]
    I --> J[Model Serialization]
    J --> K[FastAPI Backend]
    K --> L[React Frontend]
    L --> M[Customer Churn Prediction]
```

### Workflow Explanation

1. **Data Collection:** Load the IBM Telco Customer Churn dataset.
2. **Data Understanding:** Examine dataset structure, data types, and missing values.
3. **Data Cleaning:** Handle missing values and data inconsistencies.
4. **EDA:** Explore customer characteristics and churn patterns.
5. **Feature Engineering:** Prepare relevant customer attributes.
6. **Preprocessing:** Encode categorical variables and transform features as required.
7. **Train/Test Split:** Divide the dataset for model development and evaluation.
8. **Model Training:** Train the selected Machine Learning classifier.
9. **Model Evaluation:** Evaluate the trained model using classification metrics.
10. **Model Serialization:** Save the trained model as a Joblib artifact.
11. **Backend Development:** Create prediction endpoints using FastAPI.
12. **Frontend Integration:** Connect the React dashboard to the backend API.

## Technology Stack

| Layer | Technology |
|---|---|
| Programming Language | Python |
| ML Development | Google Colab |
| Data Analysis | Pandas, NumPy |
| Data Visualization | Matplotlib, Seaborn |
| Machine Learning | Scikit-learn |
| Model Serialization | Joblib |
| Backend | FastAPI |
| API Server | Uvicorn |
| Data Validation | Pydantic |
| Frontend | React 19 |
| Frontend Language | TypeScript |
| Build Tool | Vite |
| Data Visualization | Recharts |
| HTTP Client | Axios / Fetch |
| Dataset | IBM Telco Customer Churn |
| Version Control | Git & GitHub |

**Database status:** The current backend uses CSV data directly. PostgreSQL is not yet implemented as the application's persistent database.

## Dataset Description

- **Dataset Name:** IBM Telco Customer Churn
- **File Format:** CSV
- **Total Records:** 7,043
- **Total Columns:** 21
- **Target Column:** `Churn`
- **File Location:** `data/raw/Telco-Customer-Churn.csv`

The dataset contains information about telecom customers, including demographics, services, contracts, payment methods, and billing details.

## Data Dictionary

| Column | Description |
|---|---|
| customerID | Unique customer identifier |
| gender | Customer gender |
| SeniorCitizen | Senior citizen indicator |
| Partner | Partner status |
| Dependents | Dependents status |
| tenure | Number of months with the company |
| PhoneService | Phone service status |
| MultipleLines | Multiple phone lines status |
| InternetService | Internet service type |
| OnlineSecurity | Online security subscription |
| OnlineBackup | Online backup subscription |
| DeviceProtection | Device protection subscription |
| TechSupport | Technical support subscription |
| StreamingTV | Streaming TV subscription |
| StreamingMovies | Streaming movies subscription |
| Contract | Contract type |
| PaperlessBilling | Paperless billing status |
| PaymentMethod | Payment method |
| MonthlyCharges | Monthly customer charges |
| TotalCharges | Total customer charges |
| Churn | Customer churn status |

## Data Preprocessing

The preprocessing workflow includes:

- Checking missing values.
- Checking duplicate records.
- Converting numerical columns to appropriate data types.
- Handling blank values in `TotalCharges`.
- Removing irrelevant identifiers from model features.
- Encoding categorical variables.
- Preparing numerical and categorical features for model training.
- Separating features and target variables.

The exact transformations used for inference should match the saved model pipeline.

## Exploratory Data Analysis

Exploratory Data Analysis helps understand customer characteristics and churn behavior.

The analysis includes:

- Dataset dimensions and information.
- Descriptive statistics.
- Missing value analysis.
- Customer churn distribution.
- Contract type analysis.
- Internet service analysis.
- Monthly charges distribution.
- Customer tenure analysis.
- Correlation and feature relationships.

Libraries used:

- Pandas
- NumPy
- Matplotlib
- Seaborn

## Feature Engineering

The model uses customer demographic, account, service, and billing information.

The prediction input excludes:

- `customerID`
- `Churn`

Categorical encoding and other transformations are handled according to the trained model pipeline.

## Machine Learning Model Development

The project uses Scikit-learn for model development.

The model development process includes:

1. Dataset preparation.
2. Feature selection.
3. Data preprocessing.
4. Model training.
5. Model evaluation.
6. Model serialization.
7. Model loading for API inference.

**Trained Model Artifact:**

```text
models/churnguard_model.joblib
```

The exact estimator and hyperparameters should be documented from the final training notebook.

## Model Training and Evaluation

Model training is performed using Google Colab.

The evaluation process can include:

- Accuracy
- Precision
- Recall
- F1 Score
- Confusion Matrix
- ROC-AUC Score

## Model Performance Metrics

Add your verified model evaluation results below.

| Metric | Score |
|---|---:|
| Accuracy | To be updated |
| Precision | To be updated |
| Recall | To be updated |
| F1 Score | To be updated |
| ROC-AUC | To be updated |

*Only add actual values from your final model evaluation.*

## Model Saving and Loading

The trained model is saved using Joblib.

```python
import joblib

joblib.dump(model, "models/churnguard_model.joblib")
```

The FastAPI backend loads the saved model for prediction.

```python
import joblib

model = joblib.load("models/churnguard_model.joblib")
```

The production backend uses a cached model-loading approach to avoid unnecessary repeated disk reads.

## Backend Architecture

The backend is developed using FastAPI.

Responsibilities include:

- Handling HTTP requests.
- Validating customer input.
- Loading the trained ML model.
- Generating churn predictions.
- Calculating churn probabilities.
- Returning JSON responses.
- Providing dashboard and customer data endpoints.

### API Endpoints

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | API status |
| `/health` | GET | Health check |
| `/api/v1/predict` | POST | Customer churn prediction |
| `/api/v1/dashboard/stats` | GET | Dashboard statistics |
| `/api/v1/customers` |
