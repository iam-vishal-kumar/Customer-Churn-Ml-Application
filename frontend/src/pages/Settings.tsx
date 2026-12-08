
import { useEffect, useState } from "react";

import {
  Settings as SettingsIcon,
  BrainCircuit,
  ShieldCheck,
  Bell,
  SlidersHorizontal,
  Save,
  RotateCcw,
  Database,
  Activity,
  CheckCircle2,
  Server,
  Mail,
  Moon,
  Sun,
  AlertTriangle,
  Info,
} from "lucide-react";

type SettingsState = {
  modelName: string;
  highRisk: number;
  mediumRisk: number;
  notifications: boolean;
  highRiskAlerts: boolean;
  weeklyReport: boolean;
  theme: "Light" | "Dark";
};

const STORAGE_KEY = "churnguard-settings";

const DEFAULT_SETTINGS: SettingsState = {
  modelName: "ChurnGuard ML Pipeline",
  highRisk: 70,
  mediumRisk: 40,
  notifications: true,
  highRiskAlerts: true,
  weeklyReport: false,
  theme: "Light",
};

function loadSettings(): SettingsState {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (!saved) return DEFAULT_SETTINGS;

    const parsed = JSON.parse(saved);

    return {
      ...DEFAULT_SETTINGS,
      ...parsed,
      modelName:
        typeof parsed.modelName === "string"
          ? parsed.modelName
          : DEFAULT_SETTINGS.modelName,
      highRisk:
        Number.isFinite(Number(parsed.highRisk))
          ? Number(parsed.highRisk)
          : DEFAULT_SETTINGS.highRisk,
      mediumRisk:
        Number.isFinite(Number(parsed.mediumRisk))
          ? Number(parsed.mediumRisk)
          : DEFAULT_SETTINGS.mediumRisk,
      notifications:
        typeof parsed.notifications === "boolean"
          ? parsed.notifications
          : DEFAULT_SETTINGS.notifications,
      highRiskAlerts:
        typeof parsed.highRiskAlerts === "boolean"
          ? parsed.highRiskAlerts
          : DEFAULT_SETTINGS.highRiskAlerts,
      weeklyReport:
        typeof parsed.weeklyReport === "boolean"
          ? parsed.weeklyReport
          : DEFAULT_SETTINGS.weeklyReport,
      theme:
        parsed.theme === "Dark" ? "Dark" : "Light",
    };
  } catch {
    return DEFAULT_SETTINGS;
  }
}

function Settings() {
  const [settings, setSettings] =
    useState<SettingsState>(loadSettings);

  const [savedSettings, setSavedSettings] =
    useState<SettingsState>(loadSettings);

  const [saved, setSaved] = useState(false);

  const [saveError, setSaveError] = useState<string | null>(null);

  const invalidThresholds =
    settings.mediumRisk >= settings.highRisk;

  const invalidModelName = !settings.modelName.trim();

  const hasChanges =
    JSON.stringify(settings) !== JSON.stringify(savedSettings);

  useEffect(() => {
    if (!saved) return;

    const timer = window.setTimeout(() => {
      setSaved(false);
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [saved]);

  const updateSetting = <K extends keyof SettingsState>(
    key: K,
    value: SettingsState[K]
  ) => {
    setSettings((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSaved(false);
    setSaveError(null);
  };

  // SAVE SETTINGS
  const saveSettings = () => {
    if (invalidThresholds || invalidModelName) return;

    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(settings)
      );

      setSavedSettings({ ...settings });
      setSaved(true);
      setSaveError(null);
    } catch {
      setSaved(false);
      setSaveError(
        "Unable to save settings. Please check your browser storage."
      );
    }
  };

  // RESET SETTINGS
  const resetSettings = () => {
    const confirmed = window.confirm(
      "Are you sure you want to restore all default settings?"
    );

    if (!confirmed) return;

    try {
      localStorage.removeItem(STORAGE_KEY);

      setSettings({ ...DEFAULT_SETTINGS });
      setSavedSettings({ ...DEFAULT_SETTINGS });
      setSaved(false);
      setSaveError(null);
    } catch {
      setSaveError("Unable to reset settings.");
    }
  };

  return (
    <div className="settings-page">

      {/* PAGE HEADER */}
      <div className="settings-header">
        <div>
          <div className="settings-eyebrow">
            <SettingsIcon size={15} />
            CONFIGURATION
          </div>

          <h1>Settings</h1>

          <p>
            Manage your ML model, prediction preferences,
            notifications and application configuration.
          </p>
        </div>

        <div className="settings-header-actions">
          <button
            className="settings-reset-btn"
            onClick={resetSettings}
          >
            <RotateCcw size={16} />
            Reset Defaults
          </button>

          <button
            className="settings-save-btn"
            onClick={saveSettings}
            disabled={
              invalidThresholds ||
              invalidModelName ||
              !hasChanges
            }
          >
            <Save size={16} />
            Save Changes
          </button>
        </div>
      </div>

      {/* SAVE STATUS */}
      {saved && (
        <div className="settings-success">
          <CheckCircle2 size={18} />
          Settings saved successfully in this browser.
        </div>
      )}

      {saveError && (
        <div className="settings-validation">
          <AlertTriangle size={17} />
          {saveError}
        </div>
      )}

      {!saved && hasChanges && (
        <div className="settings-note">
          <Info size={16} />
          You have unsaved changes. Click Save Changes to store them.
        </div>
      )}

      {/* SETTINGS OVERVIEW */}
      <div className="settings-overview">

        <div className="settings-overview-card purple">
          <div className="settings-overview-icon">
            <BrainCircuit size={22} />
          </div>

          <div>
            <span>ML MODEL</span>
            <h3>ChurnGuard Pipeline</h3>
            <small>Scikit-learn model</small>
          </div>
        </div>

        <div className="settings-overview-card green">
          <div className="settings-overview-icon">
            <ShieldCheck size={22} />
          </div>

          <div>
            <span>RISK DETECTION</span>
            <h3>3 Risk Levels</h3>
            <small>Low, Medium, High</small>
          </div>
        </div>

        <div className="settings-overview-card blue">
          <div className="settings-overview-icon">
            <Database size={22} />
          </div>

          <div>
            <span>MODEL ARTIFACT</span>
            <h3>churnguard_model.joblib</h3>
            <small>Local model file</small>
          </div>
        </div>
      </div>

      <div className="settings-layout">

        <div className="settings-main">

          {/* MODEL CONFIGURATION */}
          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon purple-bg">
                <BrainCircuit size={20} />
              </div>

              <div>
                <h2>ML Model Configuration</h2>
                <p>
                  Configure your customer churn prediction model.
                </p>
              </div>
            </div>

            <div className="settings-form-group">
              <label>Model Display Name</label>

              <input
                type="text"
                value={settings.modelName}
                maxLength={60}
                onChange={(e) =>
                  updateSetting("modelName", e.target.value)
                }
                placeholder="Enter model name"
              />

              {invalidModelName && (
                <small className="settings-error-text">
                  Model name cannot be empty.
                </small>
              )}
            </div>

            <div className="settings-info-grid">
              <div className="settings-info-item">
                <span>Model Type</span>
                <strong>Classification</strong>
              </div>

              <div className="settings-info-item">
                <span>Prediction Target</span>
                <strong>Customer Churn</strong>
              </div>

              <div className="settings-info-item">
                <span>Framework</span>
                <strong>Scikit-learn 1.6.1</strong>
              </div>

              <div className="settings-info-item">
                <span>Model File</span>
                <strong>churnguard_model.joblib</strong>
              </div>
            </div>
          </section>

          {/* RISK THRESHOLDS */}
          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon orange-bg">
                <SlidersHorizontal size={20} />
              </div>

              <div>
                <h2>Churn Risk Thresholds</h2>
                <p>
                  Define the probability limits for customer risk.
                </p>
              </div>
            </div>

            {/* HIGH RISK */}
            <div className="threshold-item">
              <div className="threshold-label">
                <div>
                  <span className="risk-dot high-dot" />
                  <strong>High Risk Threshold</strong>
                </div>

                <strong className="threshold-value high-text">
                  {settings.highRisk}%
                </strong>
              </div>

              <input
                className="threshold-slider high-slider"
                type="range"
                min="50"
                max="95"
                value={settings.highRisk}
                onChange={(e) =>
                  updateSetting(
                    "highRisk",
                    Number(e.target.value)
                  )
                }
              />

              <div className="threshold-description">
                Customers at or above this probability are
                classified as High Risk.
              </div>
            </div>

            {/* MEDIUM RISK */}
            <div className="threshold-item">
              <div className="threshold-label">
                <div>
                  <span className="risk-dot medium-dot" />
                  <strong>Medium Risk Threshold</strong>
                </div>

                <strong className="threshold-value medium-text">
                  {settings.mediumRisk}%
                </strong>
              </div>

              <input
                className="threshold-slider medium-slider"
                type="range"
                min="10"
                max="65"
                value={settings.mediumRisk}
                onChange={(e) =>
                  updateSetting(
                    "mediumRisk",
                    Number(e.target.value)
                  )
                }
              />

              <div className="threshold-description">
                Customers at or above this probability and below
                the High Risk threshold are Medium Risk.
              </div>
            </div>

            {invalidThresholds && (
              <div className="settings-validation">
                <AlertTriangle size={17} />
                Medium Risk threshold must be lower than High Risk.
              </div>
            )}

            {/* RISK PREVIEW */}
            <div className="risk-preview">
              <h4>Risk Classification Preview</h4>

              <div className="risk-preview-row">
                <span className="risk-dot low-dot" />
                <span>Low Risk</span>
                <strong>Below {settings.mediumRisk}%</strong>
              </div>

              <div className="risk-preview-row">
                <span className="risk-dot medium-dot" />
                <span>Medium Risk</span>
                <strong>
                  {settings.mediumRisk}% – Below {settings.highRisk}%
                </strong>
              </div>

              <div className="risk-preview-row">
                <span className="risk-dot high-dot" />
                <span>High Risk</span>
                <strong>{settings.highRisk}% and above</strong>
              </div>
            </div>

            <div className="settings-note">
              <Info size={16} />
              These thresholds are stored as browser preferences.
              They do not change the risk classification returned by
              the current FastAPI model.
            </div>
          </section>

          {/* NOTIFICATIONS */}
          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon blue-bg">
                <Bell size={20} />
              </div>

              <div>
                <h2>Notifications</h2>
                <p>
                  Manage your application notification preferences.
                </p>
              </div>
            </div>

            {/* MASTER NOTIFICATIONS */}
            <div className="settings-toggle-row">
              <div className="settings-toggle-info">
                <div className="toggle-icon">
                  <Bell size={18} />
                </div>

                <div>
                  <strong>Enable Notifications</strong>
                  <p>Master notification preference.</p>
                </div>
              </div>

              <button
                className={`settings-toggle ${
                  settings.notifications ? "active" : ""
                }`}
                onClick={() =>
                  updateSetting(
                    "notifications",
                    !settings.notifications
                  )
                }
                aria-label="Toggle notifications"
                aria-pressed={settings.notifications}
              >
                <span />
              </button>
            </div>

            {/* HIGH RISK ALERTS */}
            <div className="settings-toggle-row">
              <div className="settings-toggle-info">
                <div className="toggle-icon red-icon">
                  <AlertTriangle size={18} />
                </div>

                <div>
                  <strong>High Risk Customer Alerts</strong>
                  <p>Preference for high-risk customer alerts.</p>
                </div>
              </div>

              <button
                className={`settings-toggle ${
                  settings.highRiskAlerts ? "active" : ""
                }`}
                onClick={() =>
                  updateSetting(
                    "highRiskAlerts",
                    !settings.highRiskAlerts
                  )
                }
                disabled={!settings.notifications}
                aria-label="Toggle high risk alerts"
                aria-pressed={settings.highRiskAlerts}
              >
                <span />
              </button>
            </div>

            {/* WEEKLY REPORT */}
            <div className="settings-toggle-row">
              <div className="settings-toggle-info">
                <div className="toggle-icon green-icon">
                  <Mail size={18} />
                </div>

                <div>
                  <strong>Weekly Performance Report</strong>
                  <p>Preference for weekly report notifications.</p>
                </div>
              </div>

              <button
                className={`settings-toggle ${
                  settings.weeklyReport ? "active" : ""
                }`}
                onClick={() =>
                  updateSetting(
                    "weeklyReport",
                    !settings.weeklyReport
                  )
                }
                disabled={!settings.notifications}
                aria-label="Toggle weekly report"
                aria-pressed={settings.weeklyReport}
              >
                <span />
              </button>
            </div>

            <div className="settings-note">
              <Info size={16} />
              These are saved preferences only. Email and
              push-notification delivery is not configured yet.
            </div>
          </section>

          {/* APPEARANCE */}
          <section className="settings-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon purple-bg">
                <Sun size={20} />
              </div>

              <div>
                <h2>Appearance</h2>
                <p>
                  Choose your preferred dashboard theme.
                </p>
              </div>
            </div>

            <div className="theme-options">
              <button
                className={`theme-option ${
                  settings.theme === "Light" ? "selected" : ""
                }`}
                onClick={() => updateSetting("theme", "Light")}
                aria-pressed={settings.theme === "Light"}
              >
                <Sun size={21} />
                <span>Light Mode</span>

                {settings.theme === "Light" && (
                  <CheckCircle2 size={17} />
                )}
              </button>

              <button
                className={`theme-option ${
                  settings.theme === "Dark" ? "selected" : ""
                }`}
                onClick={() => updateSetting("theme", "Dark")}
                aria-pressed={settings.theme === "Dark"}
              >
                <Moon size={21} />
                <span>Dark Mode</span>

                {settings.theme === "Dark" && (
                  <CheckCircle2 size={17} />
                )}
              </button>
            </div>

            <div className="settings-note">
              <Info size={16} />
              Theme selection is currently a saved preference.
              Global dark-mode styling will be connected separately.
            </div>
          </section>
        </div>

        {/* RIGHT SIDEBAR */}
        <aside className="settings-sidebar">

          {/* SYSTEM INFORMATION */}
          <div className="settings-card system-card">
            <div className="settings-section-heading">
              <div className="settings-section-icon green-bg">
                <Activity size={20} />
              </div>

              <div>
                <h2>System Information</h2>
                <p>Application configuration details.</p>
              </div>
            </div>

            <div className="system-status">
              <span className="system-status-dot" />

              <div>
                <strong>Frontend</strong>
                <small>React + TypeScript</small>
              </div>

              <span className="status-label">Active</span>
            </div>

            <div className="system-status">
              <Server size={19} />

              <div>
                <strong>FastAPI Backend</strong>
                <small>Prediction API configured</small>
              </div>

              <span className="status-label pending">
                Not checked
              </span>
            </div>

            <div className="system-status">
              <Database size={19} />

              <div>
                <strong>PostgreSQL</strong>
                <small>Database integration pending</small>
              </div>

              <span className="status-label pending">
                Pending
              </span>
            </div>
          </div>

          {/* ABOUT */}
          <div className="settings-card about-card">
            <div className="about-logo">
              <BrainCircuit size={25} />
            </div>

            <h3>ChurnGuard AI</h3>

            <p>
              Intelligent customer churn prediction and risk
              analysis platform.
            </p>

            <div className="about-divider" />

            <div className="about-detail">
              <span>Application</span>
              <strong>ChurnGuard AI</strong>
            </div>

            <div className="about-detail">
              <span>Version</span>
              <strong>1.0.0</strong>
            </div>

            <div className="about-detail">
              <span>Environment</span>
              <strong>Development</strong>
            </div>
          </div>
        </aside>
      </div>

      {/* FOOTER */}
      <div className="settings-footer">
        <ShieldCheck size={16} />
        Your preferences are stored locally in this browser.
      </div>
    </div>
  );
}

export default Settings;
