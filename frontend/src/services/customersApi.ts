
const API_BASE_URL = "http://127.0.0.1:8000";

export interface Customer {
  customer_id: string;
  gender: string;
  senior_citizen: number;
  partner: string;
  dependents: string;
  tenure: number;
  phone_service: string;
  multiple_lines: string;
  internet_service: string;
  online_security: string;
  online_backup: string;
  device_protection: string;
  tech_support: string;
  streaming_tv: string;
  streaming_movies: string;
  contract: string;
  paperless_billing: string;
  payment_method: string;
  monthly_charges: number;
  total_charges: number;
  status: "Active" | "Churned";
}

export interface CustomersResponse {
  customers: Customer[];
  pagination: {
    total: number;
    page: number;
    page_size: number;
    total_pages: number;
  };
}

export interface CustomerFilters {
  search: string;
  status: string;
  contract: string;
  internet_service: string;
  page: number;
  page_size: number;
}

export async function getCustomers(
  filters: CustomerFilters
): Promise<CustomersResponse> {
  const params = new URLSearchParams({
    search: filters.search,
    status: filters.status,
    contract: filters.contract,
    internet_service: filters.internet_service,
    page: String(filters.page),
    page_size: String(filters.page_size),
  });

  const response = await fetch(
    `${API_BASE_URL}/api/v1/customers?${params.toString()}`
  );

  if (!response.ok) {
    const error = await response.json().catch(() => null);
    throw new Error(
      error?.detail || `Customer API error: ${response.status}`
    );
  }

  return response.json();
}
