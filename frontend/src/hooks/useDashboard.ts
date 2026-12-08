
import { useCallback, useEffect, useState } from "react";

import {
  getDashboardStats,
  type DashboardStats,
  type DashboardCharts,
} from "../services/api";

interface UseDashboardReturn {
  stats: DashboardStats | null;
  charts: DashboardCharts | null;
  dataSource: string | null;
  loading: boolean;
  error: string | null;
  refreshDashboard: () => Promise<void>;
}

export function useDashboard(): UseDashboardReturn {
  const [stats, setStats] = useState<DashboardStats | null>(null);
  const [charts, setCharts] = useState<DashboardCharts | null>(null);
  const [dataSource, setDataSource] = useState<string | null>(null);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshDashboard = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);

      const response = await getDashboardStats();

      setStats(response.stats);
      setCharts(response.charts);
      setDataSource(response.data_source);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Unable to load dashboard data."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshDashboard();
  }, [refreshDashboard]);

  return {
    stats,
    charts,
    dataSource,
    loading,
    error,
    refreshDashboard,
  };
}
