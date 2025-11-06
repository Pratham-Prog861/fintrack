"use client";

import { useEffect, useState } from "react";
import { StatsCard } from "@/components/dashboard/stats-card";
import { TransactionList } from "@/components/dashboard/transaction-list";
import { SpendingChart } from "@/components/dashboard/spending-chart";
import { AddTransactionModal } from "@/components/dashboard/add-transaction-modal";
import { DollarSign, TrendingUp, TrendingDown, Wallet } from "lucide-react";
import { motion } from "framer-motion";

interface Transaction {
  id: string;
  amount: number;
  type: string;
  category: string;
  note: string | null;
  date: Date;
}

interface Category {
  id: string;
  name: string;
  color: string | null;
  icon: string | null;
}

export default function DashboardPage() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [transactionsRes, categoriesRes] = await Promise.all([
        fetch("/api/transactions"),
        fetch("/api/categories"),
      ]);

      if (transactionsRes.ok && categoriesRes.ok) {
        const transactionsData = await transactionsRes.json();
        const categoriesData = await categoriesRes.json();

        setTransactions(Array.isArray(transactionsData) ? transactionsData : []);
        setCategories(Array.isArray(categoriesData) ? categoriesData : []);
      } else {
        console.error("API error:", {
          transactions: transactionsRes.status,
          categories: categoriesRes.status,
        });
        setTransactions([]);
        setCategories([]);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
      setTransactions([]);
      setCategories([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const totalIncome = transactions
    .filter((t) => t.type === "income")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter((t) => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalIncome - totalExpenses;

  if (loading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-primary"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8 pb-20">
      {/* Header with gradient */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600 p-8 text-white shadow-xl"
      >
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-2">
            <Wallet className="h-8 w-8" />
            <h2 className="text-3xl font-bold">Financial Dashboard</h2>
          </div>
          <p className="text-green-50 text-lg">
            Track your income, expenses, and savings at a glance
          </p>
        </div>
        <div className="absolute top-0 right-0 w-48 h-48 sm:w-64 sm:h-64 bg-white/10 rounded-full -mr-24 sm:-mr-32 -mt-24 sm:-mt-32" />
        <div className="absolute bottom-0 left-0 w-32 h-32 sm:w-48 sm:h-48 bg-white/10 rounded-full -ml-16 sm:-ml-24 -mb-16 sm:-mb-24" />
      </motion.div>

      {/* Stats Cards */}
      <div className="grid gap-6 md:grid-cols-3">
        <StatsCard
          title="Total Balance"
          value={balance}
          icon={DollarSign}
          index={0}
        />
        <StatsCard
          title="Total Income"
          value={totalIncome}
          icon={TrendingUp}
          index={1}
        />
        <StatsCard
          title="Total Expenses"
          value={totalExpenses}
          icon={TrendingDown}
          index={2}
        />
      </div>

      {/* Chart and Transactions */}
      <div className="grid gap-6 lg:grid-cols-7">
        <SpendingChart transactions={transactions} />
        <TransactionList transactions={transactions} onDelete={fetchData} />
      </div>

      <AddTransactionModal categories={categories} onSuccess={fetchData} />
    </div>
  );
}
