
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routes.prediction import router as prediction_router
from app.routes.dashboard import router as dashboard_router
from app.routes.customers import router as customers_router

# Initialize FastAPI application
app = FastAPI(
    title="ChurnGuard AI",
    description=(
        "Customer Churn Prediction API powered by "
        "Machine Learning."
    ),
    version="1.0.0"
)


# CORS configuration for React frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Register API routers
app.include_router(prediction_router)
app.include_router(dashboard_router)
app.include_router(customers_router)


# Root endpoint
@app.get("/")
def home():
    return {
        "message": "Welcome to ChurnGuard AI API",
        "status": "running",
        "version": "1.0.0",
        "docs": "/docs"
    }


# Health check endpoint
@app.get("/health")
def health_check():
    return {
        "status": "healthy",
        "application": "ChurnGuard AI",
        "model": "Customer Churn Prediction"
    }
