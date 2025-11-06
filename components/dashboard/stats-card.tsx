"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency } from "@/lib/utils";
import { motion } from "framer-motion";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  title: string;
  value: number;
  icon: LucideIcon;
  index: number;
}

export function StatsCard({ title, value, icon: Icon, index }: StatsCardProps) {
  const isBalance = title === "Total Balance";
  const isIncome = title === "Total Income";
  const isExpense = title === "Total Expenses";

  const gradientClass = isBalance
    ? "from-blue-500 to-cyan-500"
    : isIncome
    ? "from-green-500 to-emerald-500"
    : "from-red-500 to-pink-500";

  const bgClass = isBalance
    ? "bg-blue-50 dark:bg-blue-950"
    : isIncome
    ? "bg-green-50 dark:bg-green-950"
    : "bg-red-50 dark:bg-red-950";

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      whileHover={{ scale: 1.02 }}
    >
      <Card className="border-2 shadow-lg overflow-hidden dark:border-slate-700 dark:bg-slate-900/50">
        <div className={`h-2 bg-gradient-to-r ${gradientClass}`} />
        <CardHeader className={`flex flex-row items-center justify-between space-y-0 pb-2 ${bgClass} dark:bg-slate-900/80`}>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>
          <div className={`p-2 rounded-full bg-gradient-to-br ${gradientClass}`}>
            <Icon className="h-5 w-5 text-white" />
          </div>
        </CardHeader>
        <CardContent className="pt-4">
          <div
            className={`text-3xl font-bold ${
              isBalance
                ? value >= 0
                  ? "text-green-600 dark:text-green-400"
                  : "text-red-600 dark:text-red-400"
                : isIncome
                ? "text-green-600 dark:text-green-400"
                : "text-red-600 dark:text-red-400"
            }`}
          >
            {formatCurrency(value)}
          </div>
          <p className="text-xs text-muted-foreground mt-2">
            {isBalance && (value >= 0 ? "You're in the green! 🎉" : "Time to save more 💪")}
            {isIncome && "Keep it coming! 💰"}
            {isExpense && "Track your spending 📊"}
          </p>
        </CardContent>
      </Card>
    </motion.div>
  );
}
