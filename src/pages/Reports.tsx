
import { useState } from "react";
import { PageLayout } from "@/components/layout/PageLayout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, Download, FileBarChart, FileText, Filter, Printer } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";

// Sample data - would be fetched from API in a real implementation
const salesData = [
  { date: "2025-05-10", revenue: 1200, liters: 480 },
  { date: "2025-05-11", revenue: 1500, liters: 600 },
  { date: "2025-05-12", revenue: 1000, liters: 400 },
  { date: "2025-05-13", revenue: 1800, liters: 720 },
  { date: "2025-05-14", revenue: 1600, liters: 640 },
  { date: "2025-05-15", revenue: 2000, liters: 800 },
  { date: "2025-05-16", revenue: 2200, liters: 880 },
];

const milkCollectionData = [
  { date: "2025-05-10", morning: 250, evening: 230, total: 480 },
  { date: "2025-05-11", morning: 320, evening: 280, total: 600 },
  { date: "2025-05-12", morning: 210, evening: 190, total: 400 },
  { date: "2025-05-13", morning: 380, evening: 340, total: 720 },
  { date: "2025-05-14", morning: 330, evening: 310, total: 640 },
  { date: "2025-05-15", morning: 420, evening: 380, total: 800 },
  { date: "2025-05-16", morning: 450, evening: 430, total: 880 },
];

const expenseData = [
  { date: "2025-05-10", description: "Cattle Feed", amount: 300 },
  { date: "2025-05-11", description: "Equipment Maintenance", amount: 150 },
  { date: "2025-05-12", description: "Utilities", amount: 200 },
  { date: "2025-05-13", description: "Transportation", amount: 250 },
  { date: "2025-05-14", description: "Veterinary Services", amount: 180 },
  { date: "2025-05-15", description: "Packaging Materials", amount: 220 },
  { date: "2025-05-16", description: "Staff Salaries", amount: 800 },
];

const formatDate = (dateString: string) => {
  const date = new Date(dateString);
  return new Intl.DateTimeFormat('en-US', { 
    year: 'numeric', 
    month: 'short', 
    day: 'numeric' 
  }).format(date);
};

const Reports = () => {
  const [reportType, setReportType] = useState("sales");
  const [isGenerating, setIsGenerating] = useState(false);

  const handleDownload = () => {
    setIsGenerating(true);
    
    // Simulate download delay
    setTimeout(() => {
      setIsGenerating(false);
      // In a real app, this would trigger a file download
      alert("Report downloaded as PDF (simulation)");
    }, 1500);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <PageLayout>
      <div className="space-y-6 fade-in">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-bold tracking-tight mb-2">Reports</h1>
            <p className="text-muted-foreground">
              Generate and analyze financial and operational reports
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button 
              variant="outline" 
              onClick={handlePrint}
              className="hidden md:flex"
            >
              <Printer className="mr-2 h-4 w-4" />
              Print Report
            </Button>
            <Button 
              onClick={handleDownload} 
              disabled={isGenerating}
            >
              <Download className="mr-2 h-4 w-4" />
              {isGenerating ? "Generating..." : "Export PDF"}
            </Button>
          </div>
        </div>

        <Tabs defaultValue="sales" onValueChange={setReportType}>
          <TabsList className="grid grid-cols-3 md:w-[400px]">
            <TabsTrigger value="sales">Sales</TabsTrigger>
            <TabsTrigger value="milk">Milk Collection</TabsTrigger>
            <TabsTrigger value="expenses">Expenses</TabsTrigger>
          </TabsList>

          <div className="flex items-center justify-between mt-4 mb-2">
            <h2 className="text-xl font-semibold capitalize">{reportType} Report</h2>
            <Button variant="outline" size="sm">
              <Filter className="h-4 w-4 mr-2" />
              Filter
            </Button>
          </div>

          <TabsContent value="sales" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Sales Overview</CardTitle>
                <CardDescription>
                  Daily revenue and milk sales volume for the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={salesData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={formatDate}
                      />
                      <YAxis yAxisId="left" orientation="left" stroke="#8884d8" />
                      <YAxis yAxisId="right" orientation="right" stroke="#82ca9d" />
                      <Tooltip 
                        labelFormatter={formatDate}
                        formatter={(value, name) => {
                          return name === "revenue" ? 
                            [`$${value}`, "Revenue"] : 
                            [`${value} L`, "Volume"];
                        }}
                      />
                      <Legend />
                      <Bar 
                        yAxisId="left"
                        dataKey="revenue" 
                        name="Revenue ($)" 
                        fill="#8884d8" 
                      />
                      <Bar 
                        yAxisId="right"
                        dataKey="liters" 
                        name="Volume (L)" 
                        fill="#82ca9d" 
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Sales Details</CardTitle>
                <CardDescription>
                  Detailed breakdown of sales transactions
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Revenue ($)</TableHead>
                        <TableHead>Volume (L)</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {salesData.map((row) => (
                        <TableRow key={row.date}>
                          <TableCell>{formatDate(row.date)}</TableCell>
                          <TableCell>${row.revenue.toFixed(2)}</TableCell>
                          <TableCell>{row.liters}</TableCell>
                          <TableCell className="text-right">
                            <Button variant="ghost" size="sm">
                              <FileText className="h-4 w-4" />
                              <span className="sr-only">View details</span>
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="milk" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Milk Collection Overview</CardTitle>
                <CardDescription>
                  Daily milk collection volumes for the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={milkCollectionData}
                      margin={{
                        top: 5,
                        right: 30,
                        left: 20,
                        bottom: 5,
                      }}
                    >
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis 
                        dataKey="date" 
                        tickFormatter={formatDate}
                      />
                      <YAxis />
                      <Tooltip 
                        labelFormatter={formatDate}
                        formatter={(value) => [`${value} L`, ""]}
                      />
                      <Legend />
                      <Bar dataKey="morning" name="Morning (L)" fill="#8884d8" />
                      <Bar dataKey="evening" name="Evening (L)" fill="#82ca9d" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Collection Details</CardTitle>
                <CardDescription>
                  Detailed breakdown of milk collection
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Morning (L)</TableHead>
                        <TableHead>Evening (L)</TableHead>
                        <TableHead>Total (L)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {milkCollectionData.map((row) => (
                        <TableRow key={row.date}>
                          <TableCell>{formatDate(row.date)}</TableCell>
                          <TableCell>{row.morning}</TableCell>
                          <TableCell>{row.evening}</TableCell>
                          <TableCell>{row.total}</TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="expenses" className="space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>Recent Expenses</CardTitle>
                <CardDescription>
                  Expense transactions for the past week
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Date</TableHead>
                        <TableHead>Description</TableHead>
                        <TableHead className="text-right">Amount ($)</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {expenseData.map((row, index) => (
                        <TableRow key={index}>
                          <TableCell>{formatDate(row.date)}</TableCell>
                          <TableCell>{row.description}</TableCell>
                          <TableCell className="text-right">${row.amount.toFixed(2)}</TableCell>
                        </TableRow>
                      ))}
                      <TableRow className="font-medium bg-muted/40">
                        <TableCell colSpan={2} className="text-right">Total</TableCell>
                        <TableCell className="text-right">
                          ${expenseData.reduce((sum, item) => sum + item.amount, 0).toFixed(2)}
                        </TableCell>
                      </TableRow>
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="text-center text-xs text-muted-foreground pt-4 border-t">
          <p className="mb-1">These reports are provisional and for operational use only.</p>
          <p>© 2025 DairyPro Management System</p>
        </div>
      </div>
    </PageLayout>
  );
};

export default Reports;
