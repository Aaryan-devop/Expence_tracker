import { useState } from "react";
import { Transaction } from "@/app/components/AddTransactionDialog";
import { Card } from "@/app/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { startOfDay, startOfWeek, startOfMonth, endOfDay, endOfWeek, endOfMonth, format, subDays, subWeeks, subMonths, eachDayOfInterval, eachWeekOfInterval, eachMonthOfInterval } from "date-fns";

interface AnalyticsProps {
  transactions: Transaction[];
}

const COLORS = [
  "#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8",
  "#82CA9D", "#FFC658", "#FF6B9D", "#C084FC", "#FB923C"
];

export function Analytics({ transactions }: AnalyticsProps) {
  const [timeframe, setTimeframe] = useState<"daily" | "weekly" | "monthly">("daily");

  const getFilteredData = () => {
    const now = new Date();
    let intervals: Date[] = [];
    
    if (timeframe === "daily") {
      const startDate = subDays(now, 6);
      intervals = eachDayOfInterval({ start: startDate, end: now });
    } else if (timeframe === "weekly") {
      const startDate = subWeeks(now, 3);
      intervals = eachWeekOfInterval({ start: startDate, end: now });
    } else {
      const startDate = subMonths(now, 5);
      intervals = eachMonthOfInterval({ start: startDate, end: now });
    }

    return intervals.map(interval => {
      let start, end, label;
      
      if (timeframe === "daily") {
        start = startOfDay(interval);
        end = endOfDay(interval);
        label = format(interval, "MMM dd");
      } else if (timeframe === "weekly") {
        start = startOfWeek(interval);
        end = endOfWeek(interval);
        label = format(start, "MMM dd");
      } else {
        start = startOfMonth(interval);
        end = endOfMonth(interval);
        label = format(interval, "MMM yyyy");
      }

      const periodTransactions = transactions.filter(t => {
        const transactionDate = t.date;
        return transactionDate >= start && transactionDate <= end;
      });

      const earnings = periodTransactions
        .filter(t => t.type === "earning")
        .reduce((sum, t) => sum + t.amount, 0);

      const expenses = periodTransactions
        .filter(t => t.type === "expense")
        .reduce((sum, t) => sum + t.amount, 0);

      return {
        label,
        earnings: parseFloat(earnings.toFixed(2)),
        expenses: parseFloat(expenses.toFixed(2)),
        balance: parseFloat((earnings - expenses).toFixed(2))
      };
    });
  };

  const getCategoryData = () => {
    const categoryMap = new Map<string, number>();
    
    transactions
      .filter(t => t.type === "expense")
      .forEach(t => {
        const current = categoryMap.get(t.category) || 0;
        categoryMap.set(t.category, current + t.amount);
      });

    return Array.from(categoryMap.entries())
      .map(([name, value]) => ({
        name,
        value: parseFloat(value.toFixed(2))
      }))
      .sort((a, b) => b.value - a.value);
  };

  const timeSeriesData = getFilteredData();
  const categoryData = getCategoryData();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Analytics</h2>
        <Tabs value={timeframe} onValueChange={(value) => setTimeframe(value as any)}>
          <TabsList>
            <TabsTrigger value="daily">Daily</TabsTrigger>
            <TabsTrigger value="weekly">Weekly</TabsTrigger>
            <TabsTrigger value="monthly">Monthly</TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Earnings vs Expenses Bar Chart */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Earnings vs Expenses</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="earnings" fill="#10b981" name="Earnings" />
              <Bar dataKey="expenses" fill="#ef4444" name="Expenses" />
            </BarChart>
          </ResponsiveContainer>
        </Card>

        {/* Balance Trend Line Chart */}
        <Card className="p-6">
          <h3 className="font-semibold mb-4">Balance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeSeriesData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="label" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Line 
                type="monotone" 
                dataKey="balance" 
                stroke="#8b5cf6" 
                strokeWidth={2}
                name="Balance"
              />
            </LineChart>
          </ResponsiveContainer>
        </Card>

        {/* Category Breakdown Pie Chart */}
        <Card className="p-6 lg:col-span-2">
          <h3 className="font-semibold mb-4">Expense Breakdown by Category</h3>
          {categoryData.length > 0 ? (
            <div className="flex flex-col lg:flex-row items-center gap-8">
              <ResponsiveContainer width="100%" height={300} className="lg:w-1/2">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="flex-1 w-full">
                <div className="space-y-3">
                  {categoryData.map((category, index) => (
                    <div key={category.name} className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div 
                          className="w-4 h-4 rounded" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        />
                        <span>{category.name}</span>
                      </div>
                      <span className="font-semibold">${category.value.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="text-center text-muted-foreground py-12">
              No expense data available yet
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
