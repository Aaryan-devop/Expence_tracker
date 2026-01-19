import { Transaction } from "@/app/components/AddTransactionDialog";
import { Card } from "@/app/components/ui/card";
import { Progress } from "@/app/components/ui/progress";
import { expenseCategories } from "@/app/utils/categorization";
import { startOfMonth, endOfMonth } from "date-fns";

interface CategoriesOverviewProps {
  transactions: Transaction[];
  budgets: Record<string, number>;
}

const categoryIcons: Record<string, string> = {
  "Food & Dining": "🍽️",
  "Transportation": "🚗",
  "Shopping": "🛍️",
  "Entertainment": "🎬",
  "Bills & Utilities": "💡",
  "Healthcare": "🏥",
  "Education": "📚",
  "Travel": "✈️",
  "Groceries": "🛒",
  "Other": "📦"
};

export function CategoriesOverview({ transactions, budgets }: CategoriesOverviewProps) {
  const now = new Date();
  const monthStart = startOfMonth(now);
  const monthEnd = endOfMonth(now);

  const thisMonthExpenses = transactions.filter(t => {
    const date = t.date;
    return t.type === "expense" && date >= monthStart && date <= monthEnd;
  });

  const categorySpending = expenseCategories.map(category => {
    const spent = thisMonthExpenses
      .filter(t => t.category === category)
      .reduce((sum, t) => sum + t.amount, 0);
    
    const budget = budgets[category] || 0;
    const percentage = budget > 0 ? (spent / budget) * 100 : 0;
    
    return {
      name: category,
      icon: categoryIcons[category],
      spent,
      budget,
      percentage: Math.min(percentage, 100),
      isOverBudget: spent > budget && budget > 0
    };
  }).filter(cat => cat.spent > 0 || cat.budget > 0);

  if (categorySpending.length === 0) {
    return (
      <Card className="p-8 text-center text-muted-foreground">
        No category spending data available yet
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {categorySpending.map((category) => (
        <Card key={category.name} className="p-5">
          <div className="flex items-start justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="text-2xl">{category.icon}</span>
              <div>
                <h4 className="font-semibold">{category.name}</h4>
                <p className="text-sm text-muted-foreground">
                  ${category.spent.toFixed(2)} 
                  {category.budget > 0 && ` / $${category.budget.toFixed(2)}`}
                </p>
              </div>
            </div>
            {category.isOverBudget && (
              <span className="text-xs bg-red-100 dark:bg-red-900 text-red-600 dark:text-red-300 px-2 py-1 rounded">
                Over Budget
              </span>
            )}
          </div>
          {category.budget > 0 && (
            <div className="space-y-1">
              <Progress 
                value={category.percentage} 
                className={category.isOverBudget ? "bg-red-100" : ""}
              />
              <p className="text-xs text-muted-foreground text-right">
                {category.percentage.toFixed(0)}% used
              </p>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}
