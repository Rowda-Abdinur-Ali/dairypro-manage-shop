
import { PageLayout } from "@/components/layout/PageLayout";

const Products = () => {
  return (
    <PageLayout>
      <div className="space-y-6 fade-in">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Products</h1>
          <p className="text-muted-foreground">
            Manage your dairy product inventory
          </p>
        </div>
        
        <div className="rounded-lg border bg-card text-card-foreground shadow-sm p-6">
          <p>Product management interface coming soon...</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Products;
