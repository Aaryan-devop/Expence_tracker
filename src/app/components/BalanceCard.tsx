import { Transaction } from "@/app/components/AddTransactionDialog";
import { Card } from "@/app/components/ui/card";
import { Wallet, TrendingUp, TrendingDown } from "lucide-react";

interface BalanceCardProps {
  transactions: Transaction[];
}

export function BalanceCard({ transactions }: BalanceCardProps) {
  const totalEarnings = transactions
    .filter(t => t.type === "earning")
    .reduce((sum, t) => sum + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const balance = totalEarnings - totalExpenses;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Balance</p>
            <p className={`text-3xl font-bold mt-2 ${
              balance >= 0 ? "text-green-600" : "text-red-600"
            }`}>
              ${balance.toFixed(2)}
            </p>
          </div>
          <Wallet className="w-10 h-10 text-muted-foreground" />
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Earnings</p>
            <p className="text-3xl font-bold mt-2 text-green-600">
              ${totalEarnings.toFixed(2)}
            </p>
          </div>
          <TrendingUp className="w-10 h-10 text-green-500" />
        </div>
      </Card>

      <Card className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm text-muted-foreground">Total Expenses</p>
            <p className="text-3xl font-bold mt-2 text-red-600">
              ${totalExpenses.toFixed(2)}
            </p>
          </div>
          <TrendingDown className="w-10 h-10 text-red-500" />
        </div>
      </Card>
    </div>
  );
}
