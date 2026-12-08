
import { useEffect, useMemo, useState } from "react";

import {
  History as HistoryIcon,
  Search,
  Trash2,
  Eye,
  X,
  Activity,
  AlertTriangle,
  CheckCircle2,
  CalendarDays,
  Clock3,
  RefreshCcw,
  FileText,
  Download,
} from "lucide-react";

const STORAGE_KEY = "churnguard_prediction_history";

type CustomerData = {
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
};

type PredictionRecord = {
  id: string;
  prediction: "Yes" | "No";
  churn_probability: number;
  risk_level: "High" | "Medium" | "Low";
  message: string;
  customerData: CustomerData;
  createdAt: string;
};

function readHistory(): PredictionRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    const parsed = saved ? JSON.parse(saved) : [];

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function History() {
  const [records, setRecords] = useState<PredictionRecord[]>([]);
  const [search, setSearch] = useState("");
  const [riskFilter, setRiskFilter] = useState("All");
  const [resultFilter, setResultFilter] = useState("All");

  const [selectedRecord, setSelectedRecord] =
    useState<PredictionRecord | null>(null);

  useEffect(() => {
    setRecords(readHistory());
  }, []);

  const updateHistory = (updated: PredictionRecord[]) => {
    setRecords(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  };

  const filteredRecords = useMemo(() => {
    const query = search.toLowerCase().trim();

    return records.filter((record) => {
      const customer = record.customerData;

      const searchableText = [
        record.id,
        customer.Contract,
        customer.InternetService,
        customer.PaymentMethod,
        record.risk_level,
        customer.tenure,
      ]
        .join(" ")
        .toLowerCase();

      const matchesSearch = searchableText.includes(query);

      const matchesRisk =
        riskFilter === "All" || record.risk_level === riskFilter;

      const matchesResult =
        resultFilter === "All" || record.prediction === resultFilter;

      return matchesSearch && matchesRisk && matchesResult;
    });
  }, [records, search, riskFilter, resultFilter]);

  const total = records.length;

  const highRisk = records.filter(
    (item) => item.risk_level === "High"
  ).length;

  const churnPredictions = records.filter(
    (item) => item.prediction === "Yes"
  ).length;

  const safePredictions = records.filter(
    (item) => item.prediction === "No"
  ).length;

  const deleteRecord = (id: string) => {
    updateHistory(records.filter((item) => item.id !== id));

    if (selectedRecord?.id === id) {
      setSelectedRecord(null);
    }
  };

  const clearHistory = () => {
    if (!records.length) return;

    const confirmed = window.confirm(
      "Are you sure you want to clear all prediction history?"
    );

    if (confirmed) {
      updateHistory([]);
      setSelectedRecord(null);
    }
  };

  const resetFilters = () => {
    setSearch("");
    setRiskFilter("All");
    setResultFilter("All");
  };

  const formatDate = (date: string) =>
    new Date(date).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const formatTime = (date: string) =>
    new Date(date).toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
    });

  const exportCSV = () => {
    if (!filteredRecords.length) return;

    const headers = [
      "Prediction ID",
      "Date",
      "Prediction",
      "Churn Probability",
      "Risk Level",
      "Contract",
      "Tenure",
      "Monthly Charges",
      "Total Charges",
      "Internet Service",
      "Payment Method",
    ];

    const rows = filteredRecords.map((record) => {
      const customer = record.customerData;

      return [
        record.id,
        record.createdAt,
        record.prediction,
        record.churn_probability,
        record.risk_level,
        customer.Contract,
        customer.tenure,
        customer.MonthlyCharges,
        customer.TotalCharges,
        customer.InternetService,
        customer.PaymentMethod,
      ];
    });

    const csv = [headers, ...rows]
      .map((row) =>
        row
          .map((value) => `"${String(value ?? "").replace(/"/g, '""')}"`)
          .join(",")
      )
      .join("\n");

    const blob = new Blob([csv], {
      type: "text/csv;charset=utf-8;",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "churnguard_prediction_history.csv";
    link.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="history-page">

      {/* HEADER */}
      <div className="history-header">
        <div>
          <div className="history-eyebrow">
            <HistoryIcon size={15} />
            PREDICTION MANAGEMENT
          </div>

          <h1>Prediction History</h1>

          <p>
            Track actual ML predictions, review churn probability
            and monitor customer risk levels.
          </p>
        </div>

        <div className="history-header-actions">
          <button
            className="history-clear-button"
            onClick={exportCSV}
            disabled={!filteredRecords.length}
          >
            <Download size={16} />
            Export CSV
          </button>

          <button
            className="history-clear-button"
            onClick={clearHistory}
            disabled={!records.length}
          >
            <Trash2 size={16} />
            Clear History
          </button>
        </div>
      </div>

      {/* KPI CARDS */}
      <div className="history-stats-grid">
        <div className="history-stat-card">
          <div className="history-stat-top">
            <span className="history-stat-icon purple">
              <HistoryIcon size={21} />
            </span>
            <span className="history-stat-label">TOTAL PREDICTIONS</span>
          </div>

          <h2>{total.toLocaleString()}</h2>
          <p>Actual prediction records</p>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-top">
            <span className="history-stat-icon red">
              <AlertTriangle size={21} />
            </span>
            <span className="history-stat-label">HIGH RISK</span>
          </div>

          <h2>{highRisk}</h2>
          <p>High-risk predictions</p>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-top">
            <span className="history-stat-icon orange">
              <Activity size={21} />
            </span>
            <span className="history-stat-label">CHURN PREDICTED</span>
          </div>

          <h2>{churnPredictions}</h2>
          <p>Predicted churn: Yes</p>
        </div>

        <div className="history-stat-card">
          <div className="history-stat-top">
            <span className="history-stat-icon green">
              <CheckCircle2 size={21} />
            </span>
            <span className="history-stat-label">NOT CHURNING</span>
          </div>

          <h2>{safePredictions}</h2>
          <p>Predicted churn: No</p>
        </div>
      </div>

      {/* HISTORY TABLE */}
      <section className="history-panel">
        <div className="history-panel-heading">
          <div>
            <h2>Prediction Records</h2>
            <p>Review and manage your actual ML prediction activity</p>
          </div>

          <span className="history-record-count">
            {filteredRecords.length} records
          </span>
        </div>

        {/* SEARCH AND FILTERS */}
        <div className="history-toolbar">
          <div className="history-search">
            <Search size={17} />

            <input
              type="text"
              placeholder="Search prediction ID, contract or service..."
              value={search}
              onChange={(event) => setSearch(event.target.value)}
            />
          </div>

          <div className="history-filters">
            <select
              value={riskFilter}
              onChange={(event) => setRiskFilter(event.target.value)}
              aria-label="Filter by risk"
            >
              <option value="All">All Risk Levels</option>
              <option value="High">High Risk</option>
              <option value="Medium">Medium Risk</option>
              <option value="Low">Low Risk</option>
            </select>

            <select
              value={resultFilter}
              onChange={(event) => setResultFilter(event.target.value)}
              aria-label="Filter by prediction"
            >
              <option value="All">All Predictions</option>
              <option value="Yes">Churn: Yes</option>
              <option value="No">Churn: No</option>
            </select>

            <button
              className="history-reset-button"
              onClick={resetFilters}
              title="Reset filters"
            >
              <RefreshCcw size={16} />
            </button>
          </div>
        </div>

        {/* TABLE */}
        <div className="history-table-scroll">
          <table className="history-table">
            <thead>
              <tr>
                <th>Prediction ID</th>
                <th>Customer Details</th>
                <th>Date & Time</th>
                <th>Churn Probability</th>
                <th>Risk Level</th>
                <th>Prediction</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => {
                const customer = record.customerData;

                return (
                  <tr key={record.id}>
                    <td>
                      <span className="history-id">{record.id}</span>
                    </td>

                    <td>
                      <div className="history-customer">
                        <div className="history-avatar">
                          {customer.Contract === "Month-to-month"
                            ? "M"
                            : customer.Contract === "One year"
                              ? "1Y"
                              : "2Y"}
                        </div>

                        <div>
                          <strong>{customer.Contract}</strong>
                          <span>
                            {customer.tenure} months ·{" "}
                            {customer.InternetService} Internet
                          </span>
                        </div>
                      </div>
                    </td>

                    <td>
                      <div className="history-date">
                        <strong>{formatDate(record.createdAt)}</strong>
                        <span>{formatTime(record.createdAt)}</span>
                      </div>
                    </td>

                    <td>
                      <div className="history-probability">
                        <strong>
                          {record.churn_probability.toFixed(2)}%
                        </strong>

                        <div className="history-progress">
                          <div
                            className={`history-progress-fill ${record.risk_level.toLowerCase()}`}
                            style={{
                              width: `${Math.min(
                                100,
                                Math.max(0, record.churn_probability)
                              )}%`,
                            }}
                          />
                        </div>
                      </div>
                    </td>

                    <td>
                      <span
                        className={`history-risk ${record.risk_level.toLowerCase()}`}
                      >
                        <span />
                        {record.risk_level}
                      </span>
                    </td>

                    <td>
                      <span
                        className={`history-result ${
                          record.prediction === "Yes" ? "yes" : "no"
                        }`}
                      >
                        {record.prediction === "Yes" ? "Churn" : "No Churn"}
                      </span>
                    </td>

                    <td>
                      <div className="history-actions">
                        <button
                          className="history-view-button"
                          onClick={() => setSelectedRecord(record)}
                          title="View prediction"
                        >
                          <Eye size={15} />
                        </button>

                        <button
                          className="history-delete-button"
                          onClick={() => deleteRecord(record.id)}
                          title="Delete prediction"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}

              {filteredRecords.length === 0 && (
                <tr>
                  <td colSpan={7}>
                    <div className="history-empty">
                      <FileText size={27} />

                      <strong>
                        {records.length === 0
                          ? "No prediction history yet"
                          : "No prediction records found"}
                      </strong>

                      <span>
                        {records.length === 0
                          ? "Generate your first prediction from the Predict page. Successful predictions will appear here."
                          : "Try changing your search or filters."}
                      </span>

                      {records.length > 0 && (
                        <button onClick={resetFilters}>
                          Reset filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="history-footer">
          <span>
            Showing {filteredRecords.length} of {total} records
          </span>

          <span>Stored locally in this browser</span>
        </div>
      </section>

      {/* PREDICTION DETAIL MODAL */}
      {selectedRecord && (
        <div
          className="history-modal-overlay"
          onClick={() => setSelectedRecord(null)}
        >
          <section
            className="history-detail-modal"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="history-modal-header">
              <div>
                <span className="history-modal-eyebrow">
                  ACTUAL ML PREDICTION
                </span>

                <h2>Prediction Report</h2>
              </div>

              <button
                className="history-close-button"
                onClick={() => setSelectedRecord(null)}
                aria-label="Close prediction details"
              >
                <X size={20} />
              </button>
            </div>

            <div className="history-detail-id">
              <FileText size={18} />

              <div>
                <span>Prediction Reference</span>
                <strong>{selectedRecord.id}</strong>
              </div>
            </div>

            <div className="history-result-card">
              <span>Predicted Churn Probability</span>

              <strong>
                {selectedRecord.churn_probability.toFixed(2)}%
              </strong>

              <span
                className={`history-risk ${selectedRecord.risk_level.toLowerCase()}`}
              >
                <span />
                {selectedRecord.risk_level} Risk
              </span>

              <div className="history-progress large">
                <div
                  className={`history-progress-fill ${selectedRecord.risk_level.toLowerCase()}`}
                  style={{
                    width: `${Math.min(
                      100,
                      Math.max(0, selectedRecord.churn_probability)
                    )}%`,
                  }}
                />
              </div>

              <p>
                Model prediction:{" "}
                <strong>
                  {selectedRecord.prediction === "Yes"
                    ? "Customer likely to churn"
                    : "Customer not predicted to churn"}
                </strong>
              </p>

              <p>{selectedRecord.message}</p>
            </div>

            <h3 className="history-detail-section-title">
              Customer Information
            </h3>

            <div className="history-detail-grid">
              <div>
                <CalendarDays size={16} />
                <span>Prediction Date</span>
                <strong>{formatDate(selectedRecord.createdAt)}</strong>
              </div>

              <div>
                <Clock3 size={16} />
                <span>Prediction Time</span>
                <strong>{formatTime(selectedRecord.createdAt)}</strong>
              </div>

              <div>
                <Activity size={16} />
                <span>Customer Tenure</span>
                <strong>{selectedRecord.customerData.tenure} months</strong>
              </div>

              <div>
                <Activity size={16} />
                <span>Contract Type</span>
                <strong>{selectedRecord.customerData.Contract}</strong>
              </div>

              <div>
                <Activity size={16} />
                <span>Monthly Charges</span>
                <strong>
                  ${selectedRecord.customerData.MonthlyCharges.toFixed(2)}
                </strong>
              </div>

              <div>
                <Activity size={16} />
                <span>Total Charges</span>
                <strong>
                  ${selectedRecord.customerData.TotalCharges.toFixed(2)}
                </strong>
              </div>

              <div>
                <Activity size={16} />
                <span>Internet Service</span>
                <strong>
                  {selectedRecord.customerData.InternetService}
                </strong>
              </div>

              <div>
                <Activity size={16} />
                <span>Payment Method</span>
                <strong>
                  {selectedRecord.customerData.PaymentMethod}
                </strong>
              </div>
            </div>

            <div className="history-modal-bottom">
              <button onClick={() => setSelectedRecord(null)}>
                Close Report
              </button>
            </div>
          </section>
        </div>
      )}

      {/* STORAGE NOTICE */}
      <div className="history-demo-notice">
        <Activity size={17} />

        <span>
          Prediction history is currently stored in your browser.
          PostgreSQL integration will be added in a later phase.
        </span>
      </div>
    </div>
  );
}

export default History;
