"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatCurrency, formatDate } from "@/lib/utils";
import { motion } from "framer-motion";
import { Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

interface Transaction {
  id: string;
  amount: number;
  type: string;
  category: string;
  note: string | null;
  date: Date;
}

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: () => void;
}

export function TransactionList({
  transactions,
  onDelete,
}: TransactionListProps) {
  const handleDelete = async (id: string) => {
    try {
      const response = await fetch(`/api/transactions/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete");

      toast.success("Transaction deleted");
      onDelete();
    } catch (error) {
      toast.error("Failed to delete transaction");
    }
  };

  return (
    <Card className="lg:col-span-4 border-2 shadow-lg dark:border-slate-700 dark:bg-slate-900/50">
      <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 dark:from-blue-950/50 dark:to-cyan-950/50 dark:border-b dark:border-slate-800">
        <CardTitle className="text-xl">Recent Transactions</CardTitle>
        <p className="text-sm text-muted-foreground">
          Your latest financial activities
        </p>
      </CardHeader>
      <CardContent className="pt-6">
        <div className="space-y-3">
          {transactions.slice(0, 10).map((transaction, index) => (
            <motion.div
              key={transaction.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className="flex flex-col sm:flex-row sm:items-center justify-between p-3 sm:p-4 border-2 rounded-xl hover:shadow-md hover:border-primary/50 transition-all duration-200 bg-card dark:bg-slate-800/50 dark:border-slate-700 gap-3 sm:gap-0"
            >
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1 flex-wrap">
                  <p className="font-semibold text-sm sm:text-base">{transaction.category}</p>
                  <span
                    className={`text-xs px-2 sm:px-3 py-1 rounded-full font-medium whitespace-nowrap ${
                      transaction.type === "income"
                        ? "bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300"
                        : "bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300"
                    }`}
                  >
                    {transaction.type}
                  </span>
                </div>
                {transaction.note && (
                  <p className="text-xs sm:text-sm text-muted-foreground mt-1 line-clamp-1">
                    {transaction.note}
                  </p>
                )}
                <p className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                  <span>📅</span>
                  {formatDate(transaction.date)}
                </p>
              </div>
              <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-3">
                <p
                  className={`font-bold text-base sm:text-lg ${
                    transaction.type === "income"
                      ? "text-green-600 dark:text-green-400"
                      : "text-red-600 dark:text-red-400"
                  }`}
                >
                  {transaction.type === "income" ? "+" : "-"}
                  {formatCurrency(transaction.amount)}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleDelete(transaction.id)}
                  className="hover:bg-destructive/10 flex-shrink-0"
                >
                  <Trash2 className="h-4 w-4 text-destructive" />
                </Button>
              </div>
            </motion.div>
          ))}
          {transactions.length === 0 && (
            <div className="text-center py-12">
              <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
                <span className="text-4xl">💸</span>
              </div>
              <p className="text-lg font-medium text-muted-foreground mb-2">
                No transactions yet
              </p>
              <p className="text-sm text-muted-foreground">
                Click the + button to add your first transaction!
              </p>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
