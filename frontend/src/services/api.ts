
const API_BASE_URL = "http://127.0.0.1:8000";

// HEALTH
export interface HealthResponse {
  status: string;
  application: string;
  model: string;
}

// DASHBOARD
export interface DashboardStats {
  total_customers: number;
  churned_customers: number;
  retained_customers: number;
  churn_rate: number;
  retention_rate: number;
}

export interface DistributionItem {
  name: string;
  value: number;
}

export interface ContractChurnItem {
  contract: string;
  churned: number;
  retained: number;
}

export interface DashboardCharts {
  contract_distribution: DistributionItem[];
  churn_by_contract: ContractChurnItem[];
  payment_method_distribution: DistributionItem[];
  internet_service_distribution: DistributionItem[];
}

export interface DashboardResponse {
  stats: DashboardStats;
  charts: DashboardCharts;
  data_source: string;
}

// CUSTOMER PREDICTION INPUT
export interface CustomerData {
  gender: string;
  SeniorCitizen: number;
  Partner: string;
  Dependents: string;
  tenure: number;
  PhoneService: string;
  MultipleLines: string;
  InternetService: string;
  OnlineSecurity: string;
  OnlineBackup: string;
  DeviceProtection: string;
  TechSupport: string;
  StreamingTV: string;
  StreamingMovies: string;
  Contract: string;
  PaperlessBilling: string;
  PaymentMethod: string;
  MonthlyCharges: number;
  TotalCharges: number;
}

// ACTUAL ML PREDICTION OUTPUT
export interface PredictionResponse {
  prediction: string;
  churn_probability: number;
  risk_level: string;
  message: string;
}

// COMMON API REQUEST
async function apiRequest<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${endpoint}`, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      ...options.headers,
    },
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => null);

    throw new Error(
      errorData?.detail ||
      `API Error: ${response.status} ${response.statusText}`
    );
  }

  return response.json() as Promise<T>;
}

// HEALTH CHECK
export const checkBackendHealth = () =>
  apiRequest<HealthResponse>("/health");

// DASHBOARD API
export const getDashboardStats = () =>
  apiRequest<DashboardResponse>("/api/v1/dashboard/stats");

// CUSTOMER CHURN PREDICTION API
export const predictCustomer = (customer: CustomerData) =>
  apiRequest<PredictionResponse>("/api/v1/predict", {
    method: "POST",
    body: JSON.stringify(customer),
  });
