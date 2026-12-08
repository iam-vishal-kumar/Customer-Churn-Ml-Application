
import { useState } from "react";

import {
  BrainCircuit,
  UserRound,
  Wifi,
  ShieldCheck,
  CreditCard,
  Sparkles,
  RotateCcw,
  ArrowRight,
  Activity,
  AlertTriangle,
  CheckCircle2,
  LoaderCircle,
} from "lucide-react";

import {
  predictCustomer,
  type CustomerData,
  type PredictionResponse,
} from "../services/api";

const HISTORY_STORAGE_KEY = "churnguard_prediction_history";

type CustomerForm = CustomerData;

const initialForm: CustomerForm = {
  gender: "Male",
  SeniorCitizen: 0,
  Partner: "Yes",
  Dependents: "No",
  tenure: 12,
  PhoneService: "Yes",
  MultipleLines: "No",
  InternetService: "Fiber optic",
  OnlineSecurity: "No",
  OnlineBackup: "Yes",
  DeviceProtection: "No",
  TechSupport: "No",
  StreamingTV: "Yes",
  StreamingMovies: "No",
  Contract: "Month-to-month",
  PaperlessBilling: "Yes",
  PaymentMethod: "Electronic check",
  MonthlyCharges: 75.5,
  TotalCharges: 906,
};

function Predict() {
  const [form, setForm] = useState<CustomerForm>(initialForm);

  const [result, setResult] =
    useState<PredictionResponse | null>(null);

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // UPDATE FORM
  const update = (
    key: keyof CustomerForm,
    value: string | number
  ) => {
    setForm((previous) => ({
      ...previous,
      [key]: value,
    }));

    setResult(null);
    setError(null);
  };

  // RESET FORM
  const handleReset = () => {
    setForm(initialForm);
    setResult(null);
    setError(null);
    setLoading(false);
  };

  // REAL ML PREDICTION + SAVE HISTORY
  const handlePredict = async () => {
    if (loading) return;

    try {
      setLoading(true);
      setResult(null);
      setError(null);

      // Call actual FastAPI ML prediction endpoint
      const response = await predictCustomer(form);

      // Display actual prediction
      setResult(response);

      // Create history record from actual API response
      const historyRecord = {
        id: `PRED-${Date.now()}`,
        prediction: response.prediction,
        churn_probability: response.churn_probability,
        risk_level: response.risk_level,
        message: response.message,
        customerData: { ...form },
        createdAt: new Date().toISOString(),
      };

      // Save prediction in browser localStorage
      try {
        const savedHistory = localStorage.getItem(
          HISTORY_STORAGE_KEY
        );

        const existingHistory = savedHistory
          ? JSON.parse(savedHistory)
          : [];

        const validHistory = Array.isArray(existingHistory)
          ? existingHistory
          : [];

        localStorage.setItem(
          HISTORY_STORAGE_KEY,
          JSON.stringify([historyRecord, ...validHistory])
        );
      } catch (storageError) {
        console.error(
          "Prediction succeeded, but history could not be saved:",
          storageError
        );
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to generate prediction. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // SELECT FIELD
  const Field = ({
    label,
    field,
    options,
  }: {
    label: string;
    field: keyof CustomerForm;
    options: string[];
  }) => (
    <label className="predict-field">
      <span>{label}</span>

      <select
        value={String(form[field])}
        disabled={loading}
        onChange={(event) =>
          update(
            field,
            field === "SeniorCitizen"
              ? Number(event.target.value)
              : event.target.value
          )
        }
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );

  // NUMBER FIELD
  const NumberField = ({
    label,
    field,
    min = 0,
    max,
    step = 1,
  }: {
    label: string;
    field: keyof CustomerForm;
    min?: number;
    max?: number;
    step?: number;
  }) => (
    <label className="predict-field">
      <span>{label}</span>

      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={Number(form[field])}
        disabled={loading}
        onChange={(event) =>
          update(field, Number(event.target.value))
        }
      />
    </label>
  );

  const risk = result?.risk_level?.toLowerCase();

  return (
    <div className="predict-page">

      {/* PAGE HEADER */}
      <div className="page-header">
        <div>
          <div className="eyebrow">
            <BrainCircuit size={14} />
            MACHINE LEARNING PREDICTION
          </div>

          <h1>Predict Customer Churn</h1>

          <p>
            Analyze customer information and estimate their
            probability of leaving your service.
          </p>
        </div>
      </div>

      {/* PREDICTION BANNER */}
      <div className="predict-banner">
        <div className="predict-banner-icon">
          <Sparkles size={26} />
        </div>

        <div>
          <h2>AI-Powered Churn Intelligence</h2>

          <p>
            Enter customer details to generate an actual
            ML-powered churn prediction.
          </p>
        </div>

        <div className="model-status">
          <span />
          ML Model Ready
        </div>
      </div>

      <div className="predict-layout">

        {/* FORM COLUMN */}
        <div className="predict-form-column">

          {/* CUSTOMER INFORMATION */}
          <div className="predict-section">
            <div className="predict-section-heading">
              <div className="section-icon purple">
                <UserRound size={19} />
              </div>

              <div>
                <h3>Customer Information</h3>
                <p>Basic customer profile and account details</p>
              </div>
            </div>

            <div className="predict-fields">
              <Field label="Gender" field="gender" options={["Male", "Female"]} />

              <Field
                label="Senior Citizen"
                field="SeniorCitizen"
                options={["0", "1"]}
              />

              <Field label="Partner" field="Partner" options={["Yes", "No"]} />

              <Field
                label="Dependents"
                field="Dependents"
                options={["Yes", "No"]}
              />

              <NumberField
                label="Tenure (Months)"
                field="tenure"
                min={0}
                max={72}
              />
            </div>
          </div>

          {/* SERVICES */}
          <div className="predict-section">
            <div className="predict-section-heading">
              <div className="section-icon blue">
                <Wifi size={19} />
              </div>

              <div>
                <h3>Services & Protection</h3>
                <p>Internet, phone and additional services</p>
              </div>
            </div>

            <div className="predict-fields">
              <Field
                label="Phone Service"
                field="PhoneService"
                options={["Yes", "No"]}
              />

              <Field
                label="Multiple Lines"
                field="MultipleLines"
                options={["Yes", "No", "No phone service"]}
              />

              <Field
                label="Internet Service"
                field="InternetService"
                options={["DSL", "Fiber optic", "No"]}
              />

              <Field
                label="Online Security"
                field="OnlineSecurity"
                options={["Yes", "No", "No internet service"]}
              />

              <Field
                label="Online Backup"
                field="OnlineBackup"
                options={["Yes", "No", "No internet service"]}
              />

              <Field
                label="Device Protection"
                field="DeviceProtection"
                options={["Yes", "No", "No internet service"]}
              />

              <Field
                label="Tech Support"
                field="TechSupport"
                options={["Yes", "No", "No internet service"]}
              />

              <Field
                label="Streaming TV"
                field="StreamingTV"
                options={["Yes", "No", "No internet service"]}
              />

              <Field
                label="Streaming Movies"
                field="StreamingMovies"
                options={["Yes", "No", "No internet service"]}
              />
            </div>
          </div>

          {/* BILLING */}
          <div className="predict-section">
            <div className="predict-section-heading">
              <div className="section-icon orange">
                <CreditCard size={19} />
              </div>

              <div>
                <h3>Billing & Contract</h3>
                <p>Payment method and financial information</p>
              </div>
            </div>

            <div className="predict-fields">
              <Field
                label="Contract Type"
                field="Contract"
                options={["Month-to-month", "One year", "Two year"]}
              />

              <Field
                label="Paperless Billing"
                field="PaperlessBilling"
                options={["Yes", "No"]}
              />

              <Field
                label="Payment Method"
                field="PaymentMethod"
                options={[
                  "Electronic check",
                  "Mailed check",
                  "Bank transfer (automatic)",
                  "Credit card (automatic)",
                ]}
              />

              <NumberField
                label="Monthly Charges (currency units)"
                field="MonthlyCharges"
                min={0}
                step={0.01}
              />

              <NumberField
                label="Total Charges (currency units)"
                field="TotalCharges"
                min={0}
                step={0.01}
              />
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="predict-actions">
            <button
              className="predict-reset"
              onClick={handleReset}
              disabled={loading}
            >
              <RotateCcw size={16} />
              Reset Form
            </button>

            <button
              className="predict-submit"
              onClick={handlePredict}
              disabled={loading}
            >
              {loading ? (
                <>
                  <LoaderCircle size={18} className="spin" />
                  Analyzing Customer...
                </>
              ) : (
                <>
                  <BrainCircuit size={18} />
                  Predict Customer Churn
                  <ArrowRight size={17} />
                </>
              )}
            </button>
          </div>

          {/* API ERROR */}
          {error && (
            <div
              className="result-message"
              role="alert"
              style={{
                marginTop: 16,
                border: "1px solid #E45B65",
                color: "#C43D4B",
              }}
            >
              <AlertTriangle size={17} />
              {error}
            </div>
          )}
        </div>

        {/* RESULT COLUMN */}
        <aside className="predict-result-column">

          <div className="result-card">
            <div className="result-card-header">
              <div className="result-heading-icon">
                <Activity size={19} />
              </div>

              <div>
                <h3>Prediction Result</h3>
                <p>Actual ML model assessment</p>
              </div>
            </div>

            {loading ? (
              <div className="result-empty">
                <div className="empty-brain">
                  <LoaderCircle size={34} className="spin" />
                </div>

                <h3>Analyzing Customer</h3>

                <p>
                  Your customer information is being processed
                  by the trained machine learning model.
                </p>
              </div>
            ) : result ? (
              <>
                <div className={`result-status ${risk}`}>
                  {risk === "high" ? (
                    <AlertTriangle size={19} />
                  ) : (
                    <CheckCircle2 size={19} />
                  )}

                  {result.risk_level} Risk
                </div>

                <div className="result-probability">
                  <span>Churn Probability</span>

                  <strong>
                    {result.churn_probability.toFixed(2)}%
                  </strong>
                </div>

                <div className="probability-track">
                  <div
                    className={`probability-fill ${risk}`}
                    style={{
                      width: `${Math.min(
                        100,
                        Math.max(0, result.churn_probability)
                      )}%`,
                    }}
                  />
                </div>

                <div className="result-prediction">
                  <span>Predicted Churn</span>
                  <strong>{result.prediction}</strong>
                </div>

                <div className="result-message">
                  {result.message}
                </div>
              </>
            ) : (
              <div className="result-empty">
                <div className="empty-brain">
                  <BrainCircuit size={34} />
                </div>

                <h3>Awaiting Prediction</h3>

                <p>
                  Complete the customer information form and
                  click the prediction button to receive the
                  actual model result.
                </p>

                <div className="empty-check">
                  <ShieldCheck size={15} />
                  Customer data ready for analysis
                </div>
              </div>
            )}
          </div>

          {/* MODEL INFORMATION */}
          <div className="model-info-card">
            <div className="model-info-title">
              <Sparkles size={17} />
              <strong>Model Information</strong>
            </div>

            <div className="model-info-row">
              <span>Algorithm</span>
              <strong>ML Pipeline</strong>
            </div>

            <div className="model-info-row">
              <span>Dataset</span>
              <strong>IBM Telco Churn</strong>
            </div>

            <div className="model-info-row">
              <span>Target Variable</span>
              <strong>Churn</strong>
            </div>

            <div className="model-info-row">
              <span>Input Features</span>
              <strong>19 Features</strong>
            </div>

            <div className="model-info-row">
              <span>Output</span>
              <strong>Yes / No</strong>
            </div>
          </div>

          {/* RETENTION TIP */}
          <div className="predict-tip">
            <ShieldCheck size={19} />

            <div>
              <strong>Retention Insight</strong>

              <p>
                Early identification of high-risk customers
                can help businesses take preventive action.
              </p>
            </div>
          </div>

        </aside>
      </div>

      {/* DATA SOURCE NOTE */}
      <p className="predict-demo-note">
        <strong>Live ML mode:</strong> Predictions are generated
        through your FastAPI backend using the trained
        churnguard_model.joblib pipeline.
      </p>
    </div>
  );
}

export default Predict;
