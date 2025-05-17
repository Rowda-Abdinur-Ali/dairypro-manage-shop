
import { PageLayout } from "@/components/layout/PageLayout";

const Reports = () => {
  return (
    <PageLayout>
      <div className="space-y-6 fade-in">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Reports</h1>
          <p className="text-muted-foreground">
            View financial and operational reports
          </p>
        </div>
        
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <p>Report generation interface coming soon...</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Reports;
