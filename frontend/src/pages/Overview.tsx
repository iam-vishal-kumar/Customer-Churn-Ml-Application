
import {
  Activity,
  Users,
  UserMinus,
  UserCheck,
  TrendingDown,
  Plus,
  RefreshCw,
  AlertTriangle,
  Database,
} from "lucide-react";

import {
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts";

import StatCard from "../components/StatCard";
import type { Page } from "../components/Sidebar";
import { useDashboard } from "../hooks/useDashboard";

interface OverviewProps {
  setPage: (page: Page) => void;
}

const CHART_COLORS = [
  "#5146E5",
  "#A78BFA",
  "#16A36A",
  "#F2A93B",
  "#E45B65",
];

const numberFormat = (value: number) =>
  new Intl.NumberFormat("en-IN").format(value);

export default function Overview({ setPage }: OverviewProps) {
  const {
    stats,
    charts,
    dataSource,
    loading,
    error,
    refreshDashboard,
  } = useDashboard();

  return (
    <>
      {/* PAGE HEADER */}
      <div className="page-header">
        <div>
          <div className="eyebrow">DASHBOARD OVERVIEW</div>

          <h1>Welcome back, Vishal 👋</h1>

          <p>
            Monitor customer retention and understand real churn patterns.
          </p>
        </div>

        <button
          className="button-primary"
          onClick={() => setPage("Predict Churn")}
        >
          <Plus size={17} />
          New Prediction
        </button>
      </div>

      {/* OVERVIEW BANNER */}
      <div className="overview-banner">
        <div className="banner-symbol">
          <Activity size={23} />
        </div>

        <div className="banner-copy">
          <strong>
            Your customer intelligence workspace is connected
          </strong>

          <span>
            Explore real customer statistics from the Telco Churn dataset.
          </span>
        </div>

        <button onClick={() => setPage("Analytics")}>
          Explore insights →
        </button>
      </div>

      {/* SECTION HEADING */}
      <div className="section-heading">
        <div>
          <h3>Customer performance overview</h3>
          <p>Actual dataset statistics</p>
        </div>

        <button
          className="button-outline"
          onClick={() => void refreshDashboard()}
          disabled={loading}
        >
          <RefreshCw
            size={16}
            className={loading ? "spin" : ""}
          />
          {loading ? "Refreshing..." : "Refresh Data"}
        </button>
      </div>

      {/* LOADING STATE */}
      {loading && !stats && (
        <div className="panel" style={{ padding: 32, textAlign: "center" }}>
          <RefreshCw
            size={28}
            className="spin"
            style={{ margin: "0 auto 12px" }}
          />

          <h3>Loading dashboard data...</h3>

          <p>Connecting to ChurnGuard AI backend.</p>
        </div>
      )}

      {/* ERROR STATE */}
      {error && (
        <div
          className="panel"
          style={{
            padding: 22,
            marginBottom: 20,
            border: "1px solid #E45B65",
          }}
        >
          <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
            <AlertTriangle color="#E45B65" size={24} />

            <div style={{ flex: 1 }}>
              <h3>Unable to load dashboard data</h3>
              <p>{error}</p>
            </div>

            <button
              className="button-primary"
              onClick={() => void refreshDashboard()}
            >
              Retry
            </button>
          </div>
        </div>
      )}

      {/* DASHBOARD DATA */}
      {stats && (
        <>
          {/* KPI CARDS */}
          <div className="stats-grid">
            <StatCard
              title="Total Customers"
              value={numberFormat(stats.total_customers)}
              change="Dataset"
              note="Total customer records"
              icon={Users}
              tone="purple"
            />

            <StatCard
              title="Churned Customers"
              value={numberFormat(stats.churned_customers)}
              change={`${stats.churn_rate}%`}
              note="Customer churn rate"
              icon={UserMinus}
              tone="orange"
            />

            <StatCard
              title="Retained Customers"
              value={numberFormat(stats.retained_customers)}
              change={`${stats.retention_rate}%`}
              note="Customer retention rate"
              icon={UserCheck}
              tone="green"
            />

            <StatCard
              title="Churn Rate"
              value={`${stats.churn_rate}%`}
              change="Dataset"
              note="Overall churn percentage"
              icon={TrendingDown}
              tone="blue"
            />
          </div>

          {/* CONTRACT CHARTS */}
          {charts && (
            <>
              <div className="dashboard-grid">

                {/* CONTRACT DISTRIBUTION */}
                <section className="panel trend-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Contract Distribution</h3>
                      <p>
                        Customer count by contract type
                      </p>
                    </div>
                  </div>

                  <div className="donut-wrap">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={charts.contract_distribution}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={65}
                          outerRadius={95}
                          paddingAngle={4}
                          stroke="none"
                        >
                          {charts.contract_distribution.map(
                            (item, index) => (
                              <Cell
                                key={item.name}
                                fill={
                                  CHART_COLORS[
                                    index % CHART_COLORS.length
                                  ]
                                }
                              />
                            )
                          )}
                        </Pie>

                        <Tooltip
                          formatter={(value) => [
                            numberFormat(Number(value)),
                            "Customers",
                          ]}
                        />
                      </PieChart>
                    </ResponsiveContainer>

                    <div className="donut-center">
                      <strong>
                        {numberFormat(stats.total_customers)}
                      </strong>
                      <span>Customers</span>
                    </div>
                  </div>

                  <div className="risk-legend">
                    {charts.contract_distribution.map(
                      (item, index) => (
                        <div key={item.name}>
                          <span>
                            <i
                              style={{
                                background:
                                  CHART_COLORS[
                                    index % CHART_COLORS.length
                                  ],
                              }}
                            />
                            {item.name}
                          </span>

                          <strong>
                            {numberFormat(item.value)}
                          </strong>
                        </div>
                      )
                    )}
                  </div>
                </section>

                {/* CHURN BY CONTRACT */}
                <section className="panel trend-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Churn by Contract</h3>
                      <p>
                        Churned vs retained customers
                      </p>
                    </div>
                  </div>

                  <div className="chart-legend">
                    <span>
                      <i className="legend-orange" />
                      Churned
                    </span>

                    <span>
                      <i className="legend-blue" />
                      Retained
                    </span>
                  </div>

                  <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={charts.churn_by_contract}
                        margin={{
                          top: 10,
                          right: 10,
                          left: 0,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          stroke="#EEF0F5"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="contract"
                          axisLine={false}
                          tickLine={false}
                          tick={{ fontSize: 11 }}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                        />

                        <Tooltip />

                        <Legend />

                        <Bar
                          dataKey="churned"
                          name="Churned"
                          fill="#F2A93B"
                          radius={[5, 5, 0, 0]}
                        />

                        <Bar
                          dataKey="retained"
                          name="Retained"
                          fill="#5146E5"
                          radius={[5, 5, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>
              </div>

              {/* PAYMENT AND INTERNET CHARTS */}
              <div className="dashboard-grid">

                <section className="panel trend-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Payment Method Distribution</h3>
                      <p>Customers by payment method</p>
                    </div>
                  </div>

                  <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={charts.payment_method_distribution}
                        layout="vertical"
                        margin={{
                          top: 5,
                          right: 20,
                          left: 25,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          stroke="#EEF0F5"
                          horizontal={false}
                        />

                        <XAxis type="number" />

                        <YAxis
                          dataKey="name"
                          type="category"
                          width={125}
                          tick={{ fontSize: 10 }}
                        />

                        <Tooltip />

                        <Bar
                          dataKey="value"
                          name="Customers"
                          fill="#5146E5"
                          radius={[0, 6, 6, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>

                <section className="panel trend-panel">
                  <div className="panel-heading">
                    <div>
                      <h3>Internet Service Distribution</h3>
                      <p>Customer internet service categories</p>
                    </div>
                  </div>

                  <div className="chart-wrap">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={charts.internet_service_distribution}
                        margin={{
                          top: 10,
                          right: 10,
                          left: 0,
                          bottom: 5,
                        }}
                      >
                        <CartesianGrid
                          stroke="#EEF0F5"
                          vertical={false}
                        />

                        <XAxis
                          dataKey="name"
                          axisLine={false}
                          tickLine={false}
                        />

                        <YAxis
                          axisLine={false}
                          tickLine={false}
                        />

                        <Tooltip />

                        <Bar
                          dataKey="value"
                          name="Customers"
                          fill="#16A36A"
                          radius={[6, 6, 0, 0]}
                        >
                          {charts.internet_service_distribution.map(
                            (item, index) => (
                              <Cell
                                key={item.name}
                                fill={
                                  CHART_COLORS[
                                    index % CHART_COLORS.length
                                  ]
                                }
                              />
                            )
                          )}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </section>
              </div>

              {/* CONTRACT DATA TABLE */}
              <section className="panel table-panel">
                <div className="panel-heading">
                  <div>
                    <h3>Contract Performance</h3>
                    <p>
                      Actual customer churn and retention breakdown
                    </p>
                  </div>
                </div>

                <div className="table-scroll">
                  <table>
                    <thead>
                      <tr>
                        <th>Contract</th>
                        <th>Churned</th>
                        <th>Retained</th>
                        <th>Total Customers</th>
                        <th>Churn Rate</th>
                      </tr>
                    </thead>

                    <tbody>
                      {charts.churn_by_contract.map((item) => {
                        const total = item.churned + item.retained;

                        const churnRate =
                          total > 0
                            ? (item.churned / total) * 100
                            : 0;

                        return (
                          <tr key={item.contract}>
                            <td>
                              <strong>{item.contract}</strong>
                            </td>

                            <td>{numberFormat(item.churned)}</td>

                            <td>{numberFormat(item.retained)}</td>

                            <td>{numberFormat(total)}</td>

                            <td>
                              <span
                                className={`risk-badge ${
                                  churnRate >= 40
                                    ? "high"
                                    : churnRate >= 15
                                    ? "medium"
                                    : "low"
                                }`}
                              >
                                {churnRate.toFixed(2)}%
                              </span>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {/* DATA SOURCE */}
          <div className="demo-note">
            <Database size={16} />

            Live API data source: {dataSource || "Telco-Customer-Churn.csv"}
          </div>
        </>
      )}
    </>
  );
}
