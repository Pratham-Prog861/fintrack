"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from "recharts";
import { motion } from "framer-motion";

interface Transaction {
  category: string;
  amount: number;
  type: string;
}

interface SpendingChartProps {
  transactions: Transaction[];
}

// Green shades for income
const INCOME_COLORS = ["#10b981", "#059669", "#047857", "#065f46", "#064e3b", "#022c22"];
// Blue shades for expenses
const EXPENSE_COLORS = ["#3b82f6", "#2563eb", "#1d4ed8", "#1e40af", "#1e3a8a", "#172554"];

export function SpendingChart({ transactions }: SpendingChartProps) {
  // Combine income and expense data with type indicator
  const incomeData = transactions
    .filter((t) => t.type === "income")
    .reduce((acc, t) => {
      const existing = acc.find((item) => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: `${t.category} (Income)`, value: t.amount, type: "income" });
      }
      return acc;
    }, [] as { name: string; value: number; type: string }[]);

  const expenseData = transactions
    .filter((t) => t.type === "expense")
    .reduce((acc, t) => {
      const existing = acc.find((item) => item.name === t.category);
      if (existing) {
        existing.value += t.amount;
      } else {
        acc.push({ name: `${t.category} (Expense)`, value: t.amount, type: "expense" });
      }
      return acc;
    }, [] as { name: string; value: number; type: string }[]);

  // Combine both arrays
  const combinedData = [...incomeData, ...expenseData];

  const totalIncome = incomeData.reduce((sum, item) => sum + item.value, 0);
  const totalExpenses = expenseData.reduce((sum, item) => sum + item.value, 0);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 0.3 }}
      className="lg:col-span-3"
    >
      <Card className="border-2 shadow-lg dark:border-slate-700 dark:bg-slate-900/50">
        <CardHeader className="bg-gradient-to-r from-blue-50 via-purple-50 to-green-50 dark:from-blue-950/50 dark:via-purple-950/50 dark:to-green-950/50 dark:border-b dark:border-slate-800">
          <CardTitle className="text-xl">Income & Expenses by Category</CardTitle>
          <p className="text-sm text-muted-foreground">
            Visual breakdown of your financial activity
          </p>
        </CardHeader>
        <CardContent className="pt-6">
          {combinedData.length > 0 ? (
            <>
              <ResponsiveContainer width="100%" height={350}>
                <PieChart>
                  <Pie
                    data={combinedData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ percent }) => {
                      const percentage = (percent * 100).toFixed(0);
                      return percentage > 5 ? `${percentage}%` : "";
                    }}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                    animationBegin={0}
                    animationDuration={800}
                  >
                    {combinedData.map((entry, index) => {
                      const colors = entry.type === "income" ? INCOME_COLORS : EXPENSE_COLORS;
                      const colorIndex = entry.type === "income" 
                        ? incomeData.findIndex(item => item.name === entry.name)
                        : expenseData.findIndex(item => item.name === entry.name);
                      return (
                        <Cell
                          key={`cell-${index}`}
                          fill={colors[colorIndex % colors.length]}
                        />
                      );
                    })}
                  </Pie>
                  <Tooltip
                    formatter={(value: number) =>
                      new Intl.NumberFormat("en-US", {
                        style: "currency",
                        currency: "USD",
                      }).format(value)
                    }
                  />
                  <Legend
                    verticalAlign="bottom"
                    height={36}
                    iconType="circle"
                    formatter={(value) => value}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="mt-4 grid grid-cols-2 gap-4">
                <div className="p-4 bg-green-50 dark:bg-green-950 rounded-lg border-2 border-green-200 dark:border-green-800">
                  <p className="text-sm text-muted-foreground mb-1">💰 Total Income</p>
                  <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(totalIncome)}
                  </p>
                </div>
                <div className="p-4 bg-blue-50 dark:bg-blue-950 rounded-lg border-2 border-blue-200 dark:border-blue-800">
                  <p className="text-sm text-muted-foreground mb-1">💸 Total Expenses</p>
                  <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                    {new Intl.NumberFormat("en-US", {
                      style: "currency",
                      currency: "USD",
                    }).format(totalExpenses)}
                  </p>
                </div>
              </div>
            </>
          ) : (
            <div className="h-[350px] flex flex-col items-center justify-center text-muted-foreground">
              <div className="w-24 h-24 mb-4 rounded-full bg-muted flex items-center justify-center">
                <span className="text-4xl">📊</span>
              </div>
              <p className="text-lg font-medium">No transaction data yet</p>
              <p className="text-sm">Add income or expenses to see your financial breakdown</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
