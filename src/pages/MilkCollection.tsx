
import { PageLayout } from "@/components/layout/PageLayout";

const MilkCollection = () => {
  return (
    <PageLayout>
      <div className="space-y-6 fade-in">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Milk Collection</h1>
          <p className="text-muted-foreground">
            Record and track milk collection data
          </p>
        </div>
        
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <p>Milk collection form coming soon...</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default MilkCollection;
