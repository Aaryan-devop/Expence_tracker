import { Transaction } from "@/app/components/AddTransactionDialog";
import { Card } from "@/app/components/ui/card";
import { TrendingUp, TrendingDown, DollarSign, Lightbulb } from "lucide-react";
import { startOfMonth, endOfMonth } from "date-fns";

interface InsightsSectionProps {
  transactions: Transaction[];
}

const insightQuotes = [
  "A penny saved is a penny earned.",
  "Don't save what is left after spending, spend what is left after saving.",
  "The art is not in making money, but in keeping it.",
  "Financial peace isn't the acquisition of stuff. It's learning to live on less than you make.",
  "Money is a terrible master but an excellent servant.",
  "An investment in knowledge pays the best interest.",
  "The goal isn't more money. The goal is living life on your terms.",
  "Rich people plan for three generations. Poor people plan for Saturday night."
];

export function InsightsSection({ transactions }: InsightsSectionProps) {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const thisMonthTransactions = transactions.filter(t => {
    const date = t.date;
    return date >= monthStart && date <= monthEnd;
  });

  const thisMonthExpenses = thisMonthTransactions
    .filter(t => t.type === "expense")
    .reduce((sum, t) => sum + t.amount, 0);

  const thisMonthEarnings = thisMonthTransactions
    .filter(t => t.type === "earning")
    .reduce((sum, t) => sum + t.amount, 0);

  const averageExpensePerDay = thisMonthExpenses / new Date().getDate();
  
  const categorySpending = thisMonthTransactions
    .filter(t => t.type === "expense")
    .reduce((acc, t) => {
      acc[t.category] = (acc[t.category] || 0) + t.amount;
      return acc;
    }, {} as Record<string, number>);

  const topCategory = Object.entries(categorySpending)
    .sort((a, b) => b[1] - a[1])[0];

  const randomQuote = insightQuotes[Math.floor(Math.random() * insightQuotes.length)];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <Card className="p-5 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-950 dark:to-purple-900 border-purple-200 dark:border-purple-800">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-purple-500 rounded-lg">
            <DollarSign className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-purple-700 dark:text-purple-300 mb-1">Avg Daily Spend</p>
            <p className="text-xl font-bold text-purple-900 dark:text-purple-100">
              ${averageExpensePerDay.toFixed(2)}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-950 dark:to-blue-900 border-blue-200 dark:border-blue-800">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-blue-500 rounded-lg">
            <TrendingUp className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-blue-700 dark:text-blue-300 mb-1">This Month</p>
            <p className="text-xl font-bold text-blue-900 dark:text-blue-100">
              ${thisMonthExpenses.toFixed(2)}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-to-br from-orange-50 to-orange-100 dark:from-orange-950 dark:to-orange-900 border-orange-200 dark:border-orange-800">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-orange-500 rounded-lg">
            <TrendingDown className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-orange-700 dark:text-orange-300 mb-1">Top Category</p>
            <p className="text-sm font-bold text-orange-900 dark:text-orange-100 truncate">
              {topCategory ? `${topCategory[0]} ($${topCategory[1].toFixed(2)})` : "No data"}
            </p>
          </div>
        </div>
      </Card>

      <Card className="p-5 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-950 dark:to-green-900 border-green-200 dark:border-green-800">
        <div className="flex items-start gap-3">
          <div className="p-2 bg-green-500 rounded-lg">
            <Lightbulb className="w-5 h-5 text-white" />
          </div>
          <div className="flex-1">
            <p className="text-xs text-green-700 dark:text-green-300 mb-1 italic">
              "{randomQuote}"
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
