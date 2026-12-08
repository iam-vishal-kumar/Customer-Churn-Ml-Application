
import {
  Activity,
  Users,
  UserMinus,
  UserCheck,
  TrendingUp,
  Download,
  CalendarDays,
  Lightbulb,
  Target,
  CreditCard,
  FileBarChart,
  Wifi,
  RefreshCw,
  AlertCircle,
} from "lucide-react";

import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

import { useDashboard } from "../hooks/useDashboard";

const COLORS = {
  churned: "#E879A6",
  retained: "#39BFA0",
  purple: "#7862E9",
  blue: "#45A9E8",
  orange: "#ED9A58",
};

const formatNumber = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

function Analytics() {
  const {
    stats,
    charts,
    dataSource,
    loading,
    error,
    refreshDashboard,
  } = useDashboard();

  // Actual dataset values
  const segmentData = stats
    ? [
        {
          name: "Churned",
          value: stats.churned_customers,
          fill: COLORS.churned,
        },
        {
          name: "Retained",
          value: stats.retained_customers,
          fill: COLORS.retained,
        },
      ]
    : [];

  // Calculate churn percentage from actual contract counts
  const contractData = (charts?.churn_by_contract ?? []).map((item) => {
    const total = item.churned + item.retained;

    return {
      name: item.contract,
      churn: total > 0 ? Number(((item.churned / total) * 100).toFixed(2)) : 0,
      churned: item.churned,
      retained: item.retained,
    };
  });

  const paymentData = (charts?.payment_method_distribution ?? []).map(
    (item) => ({
      name: item.name,
      customers: item.value,
    })
  );

  const internetData = (charts?.internet_service_distribution ?? []).map(
    (item) => ({
      name: item.name === "No" ? "No Internet" : item.name,
      customers: item.value,
    })
  );

  const highestChurnContract = [...contractData].sort(
    (a, b) => b.churn - a.churn
  )[0];

  const highestPaymentMethod = [...paymentData].sort(
    (a, b) => b.customers - a.customers
  )[0];

  const statCards = stats
    ? [
        {
          title: "Total Customers",
          value: formatNumber(stats.total_customers),
          description: "Total dataset records",
          icon: Users,
          color: "purple",
        },
        {
          title: "Churned Customers",
          value: formatNumber(stats.churned_customers),
          description: "Customers who left",
          icon: UserMinus,
          color: "pink",
        },
        {
          title: "Churn Rate",
          value: `${stats.churn_rate.toFixed(2)}%`,
          description: "Overall customer churn",
          icon: Activity,
          color: "orange",
        },
        {
          title: "Retained Customers",
          value: formatNumber(stats.retained_customers),
          description: "Customers retained",
          icon: UserCheck,
          color: "green",
        },
      ]
    : [];

  return (
    <div className="analytics-page">
      {/* Page Header */}
      <div className="analytics-header">
        <div>
          <div className="eyebrow">
            <FileBarChart size={14} />
            BUSINESS INTELLIGENCE
          </div>

          <h1>Analytics & Insights</h1>

          <p>
            Explore actual customer behavior, churn patterns and
            business performance through data-driven insights.
          </p>
        </div>

        <div className="analytics-header-actions">
          <button
            className="analytics-filter"
            onClick={refreshDashboard}
            disabled={loading}
          >
            <RefreshCw size={16} />
            Refresh Data
          </button>

          <button
            className="analytics-export"
            onClick={() => window.print()}
          >
            <Download size={16} />
            Export Report
          </button>
        </div>
      </div>

      {/* Dataset Banner */}
      <div className="analytics-banner">
        <div className="analytics-banner-content">
          <span className="analytics-banner-label">
            CUSTOMER INTELLIGENCE REPORT
          </span>

          <h2>Understand your customers. Reduce churn.</h2>

          <p>
            Monitor customer retention, discover churn patterns
            and identify opportunities to improve customer loyalty.
          </p>

          <span className="analytics-data-source">
            <Activity size={13} />
            Data source: {dataSource || "Telco-Customer-Churn.csv"}
          </span>
        </div>

        <div className="analytics-banner-icon">
          <TrendingUp size={42} />
        </div>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="analytics-panel">
          <p>Loading analytics from your actual dataset...</p>
        </div>
      )}

      {/* Error State */}
      {error && (
        <div className="analytics-panel">
          <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
            <AlertCircle color="#E87979" size={20} />
            <strong>Unable to load analytics</strong>
          </div>

          <p>{error}</p>

          <button className="analytics-export" onClick={refreshDashboard}>
            <RefreshCw size={15} />
            Try Again
          </button>
        </div>
      )}

      {/* Analytics Content */}
      {!loading && !error && stats && charts && (
        <>
          {/* KPI Cards */}
          <div className="analytics-stats-grid">
            {statCards.map((stat) => {
              const Icon = stat.icon;

              return (
                <div
                  className={`analytics-stat-card ${stat.color}`}
                  key={stat.title}
                >
                  <div className="analytics-stat-top">
                    <div className="analytics-stat-icon">
                      <Icon size={21} />
                    </div>

                    <span className="analytics-stat-change">
                      Dataset
                    </span>
                  </div>

                  <div className="analytics-stat-value">
                    {stat.value}
                  </div>

                  <div className="analytics-stat-title">
                    {stat.title}
                  </div>

                  <div className="analytics-stat-description">
                    {stat.description}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Customer Segmentation + Contract Analysis */}
          <div className="analytics-chart-grid">
            {/* Customer Segmentation */}
            <section className="analytics-panel analytics-segment-panel">
              <div className="analytics-panel-heading">
                <div>
                  <h3>Customer Segmentation</h3>
                  <p>Actual churned vs retained customers</p>
                </div>
              </div>

              <div className="analytics-donut">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={segmentData}
                      dataKey="value"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      innerRadius={72}
                      outerRadius={100}
                      paddingAngle={4}
                      stroke="none"
                    >
                      {segmentData.map((entry) => (
                        <Cell key={entry.name} fill={entry.fill} />
                      ))}
                    </Pie>

                    <Tooltip
                      formatter={(value) => [
                        formatNumber(Number(value)),
                        "Customers",
                      ]}
                    />
                  </PieChart>
                </ResponsiveContainer>

                <div className="analytics-donut-center">
                  <strong>{formatNumber(stats.total_customers)}</strong>
                  <span>Total Customers</span>
                </div>
              </div>

              <div className="analytics-segment-legend">
                <div>
                  <span>
                    <i className="segment-pink" /> Churned
                  </span>
                  <strong>{stats.churn_rate.toFixed(2)}%</strong>
                </div>

                <div>
                  <span>
                    <i className="segment-green" /> Retained
                  </span>
                  <strong>{stats.retention_rate.toFixed(2)}%</strong>
                </div>
              </div>
            </section>

            {/* Contract Churn */}
            <section className="analytics-panel analytics-trend-panel">
              <div className="analytics-panel-heading">
                <div>
                  <h3>Churn by Contract Type</h3>
                  <p>Actual churn percentage by contract</p>
                </div>
              </div>

              <div className="analytics-chart-area">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={contractData}
                    layout="vertical"
                    margin={{ left: 15, right: 25 }}
                  >
                    <CartesianGrid
                      stroke="#F0EDF6"
                      strokeDasharray="4 4"
                      horizontal={false}
                    />

                    <XAxis
                      type="number"
                      domain={[0, 100]}
                      unit="%"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9993AA", fontSize: 11 }}
                    />

                    <YAxis
                      type="category"
                      dataKey="name"
                      width={115}
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#716B83", fontSize: 10 }}
                    />

                    <Tooltip
                      formatter={(value) => [
                        `${Number(value).toFixed(2)}%`,
                        "Churn Rate",
                      ]}
                    />

                    <Bar
                      dataKey="churn"
                      name="Churn Rate"
                      fill={COLORS.purple}
                      radius={[0, 7, 7, 0]}
                      barSize={25}
                    />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Payment + Internet Service */}
          <div className="analytics-chart-grid">
            {/* Payment Method */}
            <section className="analytics-panel">
              <div className="analytics-panel-heading">
                <div>
                  <h3>Payment Method Analysis</h3>
                  <p>Customer distribution by payment method</p>
                </div>
              </div>

              <div className="analytics-chart-area compact">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={paymentData}
                    margin={{ bottom: 12 }}
                  >
                    <CartesianGrid
                      stroke="#F0EDF6"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9993AA", fontSize: 9 }}
                      angle={-12}
                      textAnchor="end"
                      interval={0}
                      height={60}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9993AA", fontSize: 10 }}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="customers"
                      name="Customers"
                      radius={[7, 7, 0, 0]}
                      barSize={33}
                    >
                      {paymentData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={[
                            "#7862E9",
                            "#45A9E8",
                            "#36BFA0",
                            "#ED9A58",
                          ][index % 4]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>

            {/* Internet Service */}
            <section className="analytics-panel">
              <div className="analytics-panel-heading">
                <div>
                  <h3>Internet Service Analysis</h3>
                  <p>Customers by internet service type</p>
                </div>
              </div>

              <div className="analytics-chart-area compact">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart
                    data={internetData}
                    margin={{ bottom: 12 }}
                  >
                    <CartesianGrid
                      stroke="#F0EDF6"
                      strokeDasharray="4 4"
                      vertical={false}
                    />

                    <XAxis
                      dataKey="name"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9993AA", fontSize: 10 }}
                    />

                    <YAxis
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: "#9993AA", fontSize: 10 }}
                    />

                    <Tooltip />

                    <Bar
                      dataKey="customers"
                      name="Customers"
                      radius={[7, 7, 0, 0]}
                      barSize={45}
                    >
                      {internetData.map((entry, index) => (
                        <Cell
                          key={entry.name}
                          fill={[
                            "#7862E9",
                            "#45A9E8",
                            "#36BFA0",
                          ][index % 3]}
                        />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </section>
          </div>

          {/* Business Insights */}
          <section className="analytics-insights-panel">
            <div className="analytics-insights-heading">
              <div className="insight-heading-icon">
                <Lightbulb size={20} />
              </div>

              <div>
                <h3>Business Insights & Recommendations</h3>
                <p>
                  Observations calculated from your actual customer dataset
                </p>
              </div>
            </div>

            <div className="analytics-insights-grid">
              <div className="analytics-insight-item pink-insight">
                <div className="insight-item-icon">
                  <TrendingUp size={19} />
                </div>

                <span>HIGHEST CHURN RATE</span>

                <h4>
                  {highestChurnContract?.name || "Not available"}
                </h4>

                <p>
                  {highestChurnContract
                    ? `${highestChurnContract.churn.toFixed(
                        2
                      )}% of customers in this contract segment churned. Consider retention offers and longer-term plans.`
                    : "Contract data is unavailable."}
                </p>
              </div>

              <div className="analytics-insight-item purple-insight">
                <div className="insight-item-icon">
                  <Target size={19} />
                </div>

                <span>RETENTION OPPORTUNITY</span>

                <h4>Improve customer loyalty</h4>

                <p>
                  Overall customer retention is{" "}
                  {stats.retention_rate.toFixed(2)}%. Focus on
                  understanding why customers leave and improving
                  customer engagement.
                </p>
              </div>

              <div className="analytics-insight-item blue-insight">
                <div className="insight-item-icon">
                  <CreditCard size={19} />
                </div>

                <span>LARGEST PAYMENT SEGMENT</span>

                <h4>
                  {highestPaymentMethod?.name || "Not available"}
                </h4>

                <p>
                  {highestPaymentMethod
                    ? `${formatNumber(
                        highestPaymentMethod.customers
                      )} customers use this payment method. Compare its churn rate before making billing decisions.`
                    : "Payment method data is unavailable."}
                </p>
              </div>
            </div>
          </section>

          {/* Data Source Note */}
          <div className="analytics-demo-note">
            <strong>Live dataset analytics:</strong>{" "}
            All KPI cards, charts and insights are loaded from your
            FastAPI dashboard endpoint using Telco-Customer-Churn.csv.
            No illustrative monthly trend data is used.
          </div>
        </>
      )}
    </div>
  );
}

export default Analytics;
