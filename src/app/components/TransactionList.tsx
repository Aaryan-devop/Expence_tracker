import { Transaction } from "@/app/components/AddTransactionDialog";
import { Card } from "@/app/components/ui/card";
import { ArrowDownCircle, ArrowUpCircle, Trash2, CreditCard } from "lucide-react";
import { Button } from "@/app/components/ui/button";
import { format } from "date-fns";

interface TransactionListProps {
  transactions: Transaction[];
  onDeleteTransaction: (id: string) => void;
}

export function TransactionList({ transactions, onDeleteTransaction }: TransactionListProps) {
  const sortedTransactions = [...transactions].sort((a, b) => b.date.getTime() - a.date.getTime());

  return (
    <div className="space-y-2">
      {sortedTransactions.length === 0 ? (
        <Card className="p-8 text-center text-muted-foreground">
          No transactions yet. Add your first transaction to get started!
        </Card>
      ) : (
        sortedTransactions.map((transaction) => (
          <Card key={transaction.id} className="p-4">
            <div className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 flex-1">
                {transaction.type === "earning" ? (
                  <ArrowUpCircle className="w-5 h-5 text-green-500 flex-shrink-0" />
                ) : (
                  <ArrowDownCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-medium truncate">{transaction.description}</p>
                    <span className="text-xs px-2 py-0.5 bg-secondary rounded-full flex-shrink-0">
                      {transaction.category}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <p>{format(transaction.date, "MMM dd, yyyy 'at' h:mm a")}</p>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <CreditCard className="w-3 h-3" />
                      <span>{transaction.paymentMode}</span>
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <p className={`font-semibold flex-shrink-0 ${
                  transaction.type === "earning" ? "text-green-600" : "text-red-600"
                }`}>
                  {transaction.type === "earning" ? "+" : "-"}${transaction.amount.toFixed(2)}
                </p>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => onDeleteTransaction(transaction.id)}
                  className="flex-shrink-0"
                >
                  <Trash2 className="w-4 h-4 text-muted-foreground hover:text-destructive" />
                </Button>
              </div>
            </div>
          </Card>
        ))
      )}
    </div>
  );
}