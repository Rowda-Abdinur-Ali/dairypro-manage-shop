
import { PageLayout } from "@/components/layout/PageLayout";
import { StatCard } from "@/components/dashboard/StatCard";
import { SalesChart } from "@/components/dashboard/SalesChart";
import { MilkCollectionChart } from "@/components/dashboard/MilkCollectionChart";
import { RecentActivity } from "@/components/dashboard/RecentActivity";
import { Users, ShoppingCart, Store, Droplet } from "lucide-react";

const Index = () => {
  return (
    <PageLayout>
      <div className="space-y-6 fade-in">
        <div>
          <h1 className="text-3xl font-bold tracking-tight mb-2">Dashboard</h1>
          <p className="text-muted-foreground">
            Welcome back to DairyPro Management System
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Customers"
            value="254"
            description="12 new this month"
            icon={Users}
            trend={{ value: 8, isPositive: true }}
          />
          <StatCard
            title="Sales Today"
            value="$1,256"
            description="32 orders processed"
            icon={ShoppingCart}
            trend={{ value: 12, isPositive: true }}
          />
          <StatCard
            title="Total Retailers"
            value="15"
            description="2 added recently"
            icon={Store}
            trend={{ value: 4, isPositive: true }}
          />
          <StatCard
            title="Milk Collected Today"
            value="126 L"
            description="24 L more than yesterday"
            icon={Droplet}
            trend={{ value: 18, isPositive: true }}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
          <MilkCollectionChart />
          <RecentActivity />
        </div>

        <SalesChart />
      </div>
    </PageLayout>
  );
};

export default Index;
