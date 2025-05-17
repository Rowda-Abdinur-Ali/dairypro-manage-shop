
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface ActivityItem {
  id: number;
  action: string;
  entity: string;
  user: string;
  time: string;
}

export function RecentActivity() {
  const activities: ActivityItem[] = [
    {
      id: 1,
      action: "Updated",
      entity: "Milk Collection",
      user: "Shamsa Ali",
      time: "5 min ago"
    },
    {
      id: 2,
      action: "Created",
      entity: "New Product",
      user: "Rowda Abdinur",
      time: "1 hour ago"
    },
    {
      id: 3,
      action: "Delivered",
      entity: "Order #1234",
      user: "Khaali Ali",
      time: "2 hours ago"
    },
    {
      id: 4,
      action: "Recorded",
      entity: "Expense",
      user: "Fuad Ali",
      time: "3 hours ago"
    },
    {
      id: 5,
      action: "Registered",
      entity: "New Customer",
      user: "Fahad Ahmed",
      time: "5 hours ago"
    }
  ];

  return (
    <Card className="col-span-full xl:col-span-1">
      <CardHeader>
        <CardTitle className="text-lg">Recent Activity</CardTitle>
      </CardHeader>
      <CardContent className="px-0">
        <div className="space-y-4">
          {activities.map(activity => (
            <div key={activity.id} className="px-6 flex items-center gap-4">
              <div className="w-2 h-2 rounded-full bg-primary"></div>
              <div className="flex-1">
                <p className="text-sm">
                  <span className="font-medium">{activity.action}</span>{" "}
                  {activity.entity}
                </p>
                <p className="text-xs text-muted-foreground">
                  {activity.user} • {activity.time}
                </p>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
