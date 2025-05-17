
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Mon", milk: 15, yogurt: 8, ghee: 5 },
  { name: "Tue", milk: 18, yogurt: 12, ghee: 7 },
  { name: "Wed", milk: 25, yogurt: 15, ghee: 9 },
  { name: "Thu", milk: 20, yogurt: 14, ghee: 6 },
  { name: "Fri", milk: 22, yogurt: 18, ghee: 8 },
  { name: "Sat", milk: 30, yogurt: 22, ghee: 10 },
  { name: "Sun", milk: 28, yogurt: 20, ghee: 12 },
];

export function SalesChart() {
  return (
    <Card className="col-span-full">
      <CardHeader>
        <CardTitle className="text-lg">Weekly Sales Overview</CardTitle>
      </CardHeader>
      <CardContent className="pl-2">
        <ResponsiveContainer width="100%" height={300}>
          <LineChart
            data={data}
            margin={{
              top: 5,
              right: 30,
              left: 20,
              bottom: 5,
            }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" />
            <YAxis stroke="hsl(var(--muted-foreground))" />
            <Tooltip
              contentStyle={{
                backgroundColor: "hsl(var(--background))",
                borderColor: "hsl(var(--border))",
                borderRadius: "var(--radius)",
                color: "hsl(var(--foreground))",
              }}
            />
            <Legend />
            <Line
              type="monotone"
              dataKey="milk"
              stroke="hsl(var(--primary))"
              activeDot={{ r: 8 }}
            />
            <Line
              type="monotone"
              dataKey="yogurt"
              stroke="hsl(var(--accent))"
            />
            <Line
              type="monotone"
              dataKey="ghee"
              stroke="hsl(var(--secondary-foreground))"
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}
