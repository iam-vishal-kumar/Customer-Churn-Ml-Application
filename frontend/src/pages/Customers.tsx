
import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Users,
  UserCheck,
  UserMinus,
  Search,
  SlidersHorizontal,
  Eye,
  X,
  CalendarDays,
  CreditCard,
  ShieldCheck,
  RefreshCcw,
  ChevronLeft,
  ChevronRight,
  Download,
  Wifi,
  AlertCircle,
  LoaderCircle,
} from "lucide-react";

import {
  getCustomers,
  type Customer,
} from "../services/customersApi";

import { useDashboard } from "../hooks/useDashboard";

const PAGE_SIZE = 10;

function Customers() {
  const {
    stats,
    loading: statsLoading,
    error: statsError,
  } = useDashboard();

  const [customers, setCustomers] = useState<Customer[]>([]);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [contractFilter, setContractFilter] = useState("All");
  const [internetFilter, setInternetFilter] = useState("All");

  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const [reloadKey, setReloadKey] = useState(0);

  const formatCurrency = (amount: number) =>
    `$${amount.toFixed(2)}`;

  const loadCustomers = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const response = await getCustomers({
        search,
        status: statusFilter,
        contract: contractFilter,
        internet_service: internetFilter,
        page,
        page_size: PAGE_SIZE,
      });

      setCustomers(response.customers);
      setTotal(response.pagination.total);
      setTotalPages(response.pagination.total_pages);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load customer records."
      );
      setCustomers([]);
    } finally {
      setLoading(false);
    }
  }, [
    search,
    statusFilter,
    contractFilter,
    internetFilter,
    page,
    reloadKey,
  ]);

  useEffect(() => {
    loadCustomers();
  }, [loadCustomers]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("All");
    setContractFilter("All");
    setInternetFilter("All");
    setPage(1);
  };

  const updateSearch = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const updateStatus = (value: string) => {
    setStatusFilter(value);
    setPage(1);
  };

  const updateContract = (value: string) => {
    setContractFilter(value);
    setPage(1);
  };

  const updateInternet = (value: string) => {
    setInternetFilter(value);
    setPage(1);
  };

  const exportCurrentPage = () => {
    if (!customers.length) return;

    const columns: (keyof Customer)[] = [
      "customer_id",
      "gender",
      "tenure",
      "contract",
      "internet_service",
      "payment_method",
      "monthly_charges",
      "total_charges",
      "status",
    ];

    const escapeCSV = (value: unknown) =>
      `"${String(value ?? "").replace(/"/g, '""')}"`;

    const rows = [
      columns.join(","),
      ...customers.map((customer) =>
        columns.map((column) => escapeCSV(customer[column])).join(",")
      ),
    ];

    const blob = new Blob([rows.join("\n")], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `churnguard-customers-page-${page}.csv`;
    link.click();

    URL.revokeObjectURL(url);
  };

  const pageStart = total === 0 ? 0 : (page - 1) * PAGE_SIZE + 1;
  const pageEnd = Math.min(page * PAGE_SIZE, total);

  const customerInitials = (customer: Customer) =>
    customer.customer_id.slice(0, 2).toUpperCase();

  const summaryCards = useMemo(
    () => [
      {
        title: "Total Customers",
        value: stats?.total_customers.toLocaleString("en-IN") ?? "—",
        description: "Total customer records",
        icon: Users,
        color: "purple",
      },
      {
        title: "Active Customers",
        value: stats?.retained_customers.toLocaleString("en-IN") ?? "—",
        description: stats
          ? `${stats.retention_rate.toFixed(2)}% retention`
          : "Retained customers",
        icon: UserCheck,
        color: "green",
      },
      {
        title: "Churned Customers",
        value: stats?.churned_customers.toLocaleString("en-IN") ?? "—",
        description: stats
          ? `${stats.churn_rate.toFixed(2)}% churn rate`
          : "Customers who left",
        icon: UserMinus,
        color: "orange",
      },
      {
        title: "Customer Records",
        value: total.toLocaleString("en-IN"),
        description: "Matching current filters",
        icon: ShieldCheck,
        color: "red",
      },
    ],
    [stats, total]
  );

  return (
    <div className="customers-page">
      {/* Page Header */}
      <div className="customers-header">
        <div>
          <div className="customers-eyebrow">
            <Users size={15} />
            CUSTOMER MANAGEMENT
          </div>

          <h1>Customers</h1>

          <p>
            Explore actual customer records, subscription details
            and churn status from your Telco dataset.
          </p>
        </div>

        <div className="customers-header-tag">
          <ShieldCheck size={16} />
          Live Customer Directory
        </div>
      </div>

      {/* Summary Cards */}
      <div className="customers-stats-grid">
        {summaryCards.map((stat) => {
          const Icon = stat.icon;

          return (
            <div className="customers-stat-card" key={stat.title}>
              <div className="customers-stat-top">
                <span className={`customers-stat-icon ${stat.color}`}>
                  <Icon size={21} />
                </span>

                <span className="customers-stat-label">
                  {stat.title.toUpperCase()}
                </span>
              </div>

              <h2>
                {statsLoading && stat.title !== "Customer Records"
                  ? "..."
                  : stat.value}
              </h2>

              <p>{stat.description}</p>
            </div>
          );
        })}
      </div>

      {statsError && (
        <div className="customers-error">
          <AlertCircle size={17} />
          <span>Dashboard summary unavailable: {statsError}</span>
        </div>
      )}

      {/* Customer Directory */}
      <section className="customers-table-panel">
        <div className="customers-table-heading">
          <div>
            <h2>Customer Directory</h2>
            <p>Browse and filter actual customer records</p>
          </div>

          <span className="customers-record-count">
            {total.toLocaleString("en-IN")} records
          </span>
        </div>

        {/* Search and Filters */}
        <div className="customers-toolbar">
          <div className="customers-search">
            <Search size={18} />

            <input
              type="text"
              placeholder="Search by customer ID..."
              value={search}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </div>

          <div className="customers-filters">
            <div className="customers-filter">
              <SlidersHorizontal size={15} />

              <select
                value={statusFilter}
                onChange={(event) => updateStatus(event.target.value)}
              >
                <option value="All">All Status</option>
                <option value="Active">Active</option>
                <option value="Churned">Churned</option>
              </select>
            </div>

            <div className="customers-filter">
              <select
                value={contractFilter}
                onChange={(event) => updateContract(event.target.value)}
              >
                <option value="All">All Contracts</option>
                <option value="Month-to-month">Month-to-month</option>
                <option value="One year">One year</option>
                <option value="Two year">Two year</option>
              </select>
            </div>

            <div className="customers-filter">
              <select
                value={internetFilter}
                onChange={(event) => updateInternet(event.target.value)}
              >
                <option value="All">All Internet Services</option>
                <option value="DSL">DSL</option>
                <option value="Fiber optic">Fiber optic</option>
                <option value="No">No Internet</option>
              </select>
            </div>

            <button
              className="customers-reset"
              onClick={resetFilters}
              title="Reset filters"
            >
              <RefreshCcw size={16} />
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="customers-loading">
            <LoaderCircle size={25} className="customers-spinner" />
            <span>Loading actual customer records...</span>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="customers-error">
            <AlertCircle size={19} />
            <div>
              <strong>Unable to load customers</strong>
              <p>{error}</p>
              <button onClick={() => setReloadKey((key) => key + 1)}>
                Retry
              </button>
            </div>
          </div>
        )}

        {/* Table */}
        {!loading && !error && (
          <>
            <div className="customers-table-scroll">
              <table className="customers-table">
                <thead>
                  <tr>
                    <th>Customer ID</th>
                    <th>Gender</th>
                    <th>Contract</th>
                    <th>Tenure</th>
                    <th>Monthly Charges</th>
                    <th>Internet Service</th>
                    <th>Status</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {customers.map((customer) => (
                    <tr key={customer.customer_id}>
                      <td>
                        <div className="customers-person">
                          <div className="customers-avatar">
                            {customerInitials(customer)}
                          </div>

                          <div>
                            <strong>{customer.customer_id}</strong>
                            <span>Customer record</span>
                          </div>
                        </div>
                      </td>

                      <td>{customer.gender}</td>

                      <td>
                        <span className="customers-contract">
                          {customer.contract}
                        </span>
                      </td>

                      <td>{customer.tenure} months</td>

                      <td className="customers-charge">
                        {formatCurrency(customer.monthly_charges)}
                      </td>

                      <td>{customer.internet_service}</td>

                      <td>
                        <span
                          className={`customers-status ${customer.status.toLowerCase()}`}
                        >
                          {customer.status}
                        </span>
                      </td>

                      <td>
                        <button
                          className="customers-view-button"
                          onClick={() => setSelectedCustomer(customer)}
                          title="View customer details"
                        >
                          <Eye size={16} />
                          View
                        </button>
                      </td>
                    </tr>
                  ))}

                  {customers.length === 0 && (
                    <tr>
                      <td colSpan={8}>
                        <div className="customers-empty">
                          <Search size={25} />
                          <strong>No customers found</strong>
                          <span>
                            Try changing your search or filters.
                          </span>
                          <button onClick={resetFilters}>
                            Clear filters
                          </button>
                        </div>
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Pagination */}
            <div className="customers-table-footer">
              <span>
                Showing {pageStart}–{pageEnd} of{" "}
                {total.toLocaleString("en-IN")} customers
              </span>

              <div className="customers-pagination">
                <button
                  onClick={() => setPage((current) => Math.max(1, current - 1))}
                  disabled={page <= 1}
                  aria-label="Previous page"
                >
                  <ChevronLeft size={17} />
                </button>

                <span>
                  Page <strong>{page}</strong> of {totalPages}
                </span>

                <button
                  onClick={() =>
                    setPage((current) => Math.min(totalPages, current + 1))
                  }
                  disabled={page >= totalPages}
                  aria-label="Next page"
                >
                  <ChevronRight size={17} />
                </button>
              </div>

              <button
                className="customers-export-button"
                onClick={exportCurrentPage}
                disabled={customers.length === 0}
              >
                <Download size={15} />
                Export Page
              </button>
            </div>
          </>
        )}
      </section>

      {/* Customer Details Modal */}
      {selectedCustomer && (
        <div
          className="customers-modal-overlay"
          onClick={() => setSelectedCustomer(null)}
        >
          <section
            className="customers-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="customers-modal-header">
              <div>
                <span className="customers-modal-eyebrow">
                  CUSTOMER PROFILE
                </span>
                <h2>Customer Details</h2>
              </div>

              <button
                className="customers-close"
                onClick={() => setSelectedCustomer(null)}
                aria-label="Close customer details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="customers-profile">
              <div className="customers-profile-avatar">
                {customerInitials(selectedCustomer)}
              </div>

              <div>
                <h3>{selectedCustomer.customer_id}</h3>
                <p>Actual Telco dataset record</p>

                <span
                  className={`customers-status ${selectedCustomer.status.toLowerCase()}`}
                >
                  {selectedCustomer.status}
                </span>
              </div>
            </div>

            <div className="customers-detail-grid">
              <div className="customers-detail-item">
                <Users size={17} />
                <div>
                  <span>Gender</span>
                  <strong>{selectedCustomer.gender}</strong>
                </div>
              </div>

              <div className="customers-detail-item">
                <CalendarDays size={17} />
                <div>
                  <span>Customer Tenure</span>
                  <strong>{selectedCustomer.tenure} months</strong>
                </div>
              </div>

              <div className="customers-detail-item">
                <CreditCard size={17} />
                <div>
                  <span>Contract</span>
                  <strong>{selectedCustomer.contract}</strong>
                </div>
              </div>

              <div className="customers-detail-item">
                <Wifi size={17} />
                <div>
                  <span>Internet Service</span>
                  <strong>{selectedCustomer.internet_service}</strong>
                </div>
              </div>
            </div>

            <div className="customers-extra-details">
              <div>
                <span>Monthly Charges</span>
                <strong>
                  {formatCurrency(selectedCustomer.monthly_charges)}
                </strong>
              </div>

              <div>
                <span>Total Charges</span>
                <strong>
                  {formatCurrency(selectedCustomer.total_charges)}
                </strong>
              </div>

              <div>
                <span>Payment Method</span>
                <strong>{selectedCustomer.payment_method}</strong>
              </div>

              <div>
                <span>Senior Citizen</span>
                <strong>
                  {selectedCustomer.senior_citizen === 1 ? "Yes" : "No"}
                </strong>
              </div>

              <div>
                <span>Partner</span>
                <strong>{selectedCustomer.partner}</strong>
              </div>

              <div>
                <span>Dependents</span>
                <strong>{selectedCustomer.dependents}</strong>
              </div>

              <div>
                <span>Phone Service</span>
                <strong>{selectedCustomer.phone_service}</strong>
              </div>

              <div>
                <span>Multiple Lines</span>
                <strong>{selectedCustomer.multiple_lines}</strong>
              </div>

              <div>
                <span>Online Security</span>
                <strong>{selectedCustomer.online_security}</strong>
              </div>

              <div>
                <span>Online Backup</span>
                <strong>{selectedCustomer.online_backup}</strong>
              </div>

              <div>
                <span>Device Protection</span>
                <strong>{selectedCustomer.device_protection}</strong>
              </div>

              <div>
                <span>Tech Support</span>
                <strong>{selectedCustomer.tech_support}</strong>
              </div>

              <div>
                <span>Streaming TV</span>
                <strong>{selectedCustomer.streaming_tv}</strong>
              </div>

              <div>
                <span>Streaming Movies</span>
                <strong>{selectedCustomer.streaming_movies}</strong>
              </div>

              <div>
                <span>Paperless Billing</span>
                <strong>{selectedCustomer.paperless_billing}</strong>
              </div>
            </div>

            <button
              className="customers-modal-done"
              onClick={() => setSelectedCustomer(null)}
            >
              Close Profile
            </button>
          </section>
        </div>
      )}

      <div className="customers-demo-notice">
        <ShieldCheck size={17} />
        <span>
          Live customer records loaded from Telco-Customer-Churn.csv
          through your FastAPI backend. Churn risk scores are not
          displayed because they are not part of this customer-list API.
        </span>
      </div>
    </div>
  );
}

export default Customers;
