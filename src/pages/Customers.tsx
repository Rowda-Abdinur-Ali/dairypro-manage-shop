
import { PageLayout } from "@/components/layout/PageLayout";

const Customers = () => {
  return (
    <PageLayout>
      <div className="space-y-6 fade-in">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Customers</h1>
          <p className="text-muted-foreground">
            Manage customer accounts and orders
          </p>
        </div>
        
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <p>Customer management interface coming soon...</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Customers;
