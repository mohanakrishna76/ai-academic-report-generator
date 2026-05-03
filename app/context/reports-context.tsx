import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import type { Report } from '~/types';
import { MOCK_REPORTS } from '~/data/mock-reports';

interface ReportsContextValue {
  reports: Report[];
  addReport: (report: Omit<Report, 'id' | 'createdAt'>) => Report;
  getReport: (id: string) => Report | undefined;
}

const ReportsContext = createContext<ReportsContextValue | null>(null);

export function ReportsProvider({ children }: { children: ReactNode }) {
  const [reports, setReports] = useState<Report[]>(MOCK_REPORTS);

  const addReport = useCallback((data: Omit<Report, 'id' | 'createdAt'>): Report => {
    const report: Report = {
      ...data,
      id: `r${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setReports((prev) => [report, ...prev]);
    return report;
  }, []);

  const getReport = useCallback((id: string) => reports.find((r) => r.id === id), [reports]);

  return <ReportsContext.Provider value={{ reports, addReport, getReport }}>{children}</ReportsContext.Provider>;
}

export function useReports() {
  const ctx = useContext(ReportsContext);
  if (!ctx) throw new Error('useReports must be used within ReportsProvider');
  return ctx;
}
