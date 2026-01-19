import { useState, useEffect } from "react";
import { AddTransactionDialog, Transaction } from "@/app/components/AddTransactionDialog";
import { TransactionList } from "@/app/components/TransactionList";
import { BalanceCard } from "@/app/components/BalanceCard";
import { Analytics } from "@/app/components/Analytics";
import { InsightsSection } from "@/app/components/InsightsSection";
import { CategoriesOverview } from "@/app/components/CategoriesOverview";
import { BudgetDialog } from "@/app/components/BudgetDialog";
import { ExportData } from "@/app/components/ExportData";
import { ThemeToggle } from "@/app/components/ThemeToggle";
import { AuthGuard } from "@/app/components/AuthGuard";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/app/components/ui/tabs";
import { Wallet } from "lucide-react";

function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => {
    const saved = localStorage.getItem("expense-tracker-transactions");
    if (saved) {
      const parsed = JSON.parse(saved);
      return parsed.map((t: any) => ({
        ...t,
        date: new Date(t.date)
      }));
    }
    return [];
  });

  const [budgets, setBudgets] = useState<Record<string, number>>(() => {
    const saved = localStorage.getItem("expense-tracker-budgets");
    return saved ? JSON.parse(saved) : {};
  });

  useEffect(() => {
    localStorage.setItem("expense-tracker-transactions", JSON.stringify(transactions));
  }, [transactions]);

  useEffect(() => {
    localStorage.setItem("expense-tracker-budgets", JSON.stringify(budgets));
  }, [budgets]);

  const handleAddTransaction = (transaction: Omit<Transaction, "id">) => {
    const newTransaction: Transaction = {
      ...transaction,
      id: crypto.randomUUID()
    };
    setTransactions([newTransaction, ...transactions]);
  };

  const handleDeleteTransaction = (id: string) => {
    setTransactions(transactions.filter(t => t.id !== id));
  };

  const handleUpdateBudgets = (newBudgets: Record<string, number>) => {
    setBudgets(newBudgets);
  };

  return (
    <AuthGuard>
      <div className="min-h-screen bg-background">
        <div className="max-w-7xl mx-auto p-4 md:p-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-3">
              <Wallet className="w-8 h-8 text-primary" />
              <h1 className="text-3xl font-bold">Expense Tracker</h1>
            </div>
            <div className="flex gap-2 flex-wrap">
              <ThemeToggle />
              <ExportData transactions={transactions} />
              <BudgetDialog budgets={budgets} onUpdateBudgets={handleUpdateBudgets} />
              <AddTransactionDialog onAddTransaction={handleAddTransaction} />
            </div>
          </div>

          {/* Insights Section */}
          <div className="mb-8">
            <InsightsSection transactions={transactions} />
          </div>

          {/* Balance Cards */}
          <div className="mb-8">
            <BalanceCard transactions={transactions} />
          </div>

          {/* Main Content */}
          <Tabs defaultValue="transactions" className="space-y-6">
            <TabsList className="grid w-full max-w-2xl grid-cols-3">
              <TabsTrigger value="transactions">Transactions</TabsTrigger>
              <TabsTrigger value="categories">Categories</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="transactions" className="space-y-4">
              <h2 className="text-2xl font-bold">Recent Transactions</h2>
              <TransactionList 
                transactions={transactions}
                onDeleteTransaction={handleDeleteTransaction}
              />
            </TabsContent>

            <TabsContent value="categories" className="space-y-4">
              <h2 className="text-2xl font-bold">Category Spending</h2>
              <CategoriesOverview transactions={transactions} budgets={budgets} />
            </TabsContent>

            <TabsContent value="analytics">
              <Analytics transactions={transactions} />
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </AuthGuard>
  );
}

export default App;