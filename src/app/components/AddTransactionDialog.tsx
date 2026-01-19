import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/app/components/ui/select";
import { Plus, Sparkles } from "lucide-react";
import { expenseCategories, paymentModes, autoCategorizeName } from "@/app/utils/categorization";

export interface Transaction {
  id: string;
  type: "earning" | "expense";
  amount: number;
  description: string;
  category: string;
  paymentMode: string;
  date: Date;
}

interface AddTransactionDialogProps {
  onAddTransaction: (transaction: Omit<Transaction, "id">) => void;
}

export function AddTransactionDialog({ onAddTransaction }: AddTransactionDialogProps) {
  const [open, setOpen] = useState(false);
  const [type, setType] = useState<"earning" | "expense">("expense");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [paymentMode, setPaymentMode] = useState("");
  const [autoSuggested, setAutoSuggested] = useState(false);

  // Auto-categorize based on description
  useEffect(() => {
    if (type === "expense" && description.length > 2) {
      const suggested = autoCategorizeName(description);
      if (suggested !== "Other" && !autoSuggested) {
        setCategory(suggested);
        setAutoSuggested(true);
      }
    }
  }, [description, type]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!amount || !description || (type === "expense" && !category) || !paymentMode) {
      return;
    }

    onAddTransaction({
      type,
      amount: parseFloat(amount),
      description,
      category: type === "earning" ? "Earning" : category,
      paymentMode,
      date: new Date()
    });

    // Reset form
    setAmount("");
    setDescription("");
    setCategory("");
    setPaymentMode("");
    setAutoSuggested(false);
    setOpen(false);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          Add Transaction
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[425px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Add Transaction</DialogTitle>
          <DialogDescription>
            Add a new earning or expense transaction to track your finances.
          </DialogDescription>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 pt-4">
          <div className="space-y-2">
            <Label>Type</Label>
            <Select value={type} onValueChange={(value: "earning" | "expense") => setType(value)}>
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="earning">Earning</SelectItem>
                <SelectItem value="expense">Expense</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="amount">Amount ($)</Label>
            <Input
              id="amount"
              type="number"
              step="0.01"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="description">Description</Label>
            <Input
              id="description"
              placeholder={type === "earning" ? "e.g., Salary, Freelance work" : "e.g., Uber ride, Starbucks coffee"}
              value={description}
              onChange={(e) => {
                setDescription(e.target.value);
                setAutoSuggested(false);
              }}
              required
            />
          </div>

          {type === "expense" && (
            <div className="space-y-2">
              <Label className="flex items-center gap-2">
                Category 
                {autoSuggested && (
                  <span className="text-xs text-purple-600 dark:text-purple-400 flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Auto-detected
                  </span>
                )}
              </Label>
              <Select value={category} onValueChange={setCategory} required>
                <SelectTrigger>
                  <SelectValue placeholder="Select category" />
                </SelectTrigger>
                <SelectContent>
                  {expenseCategories.map((cat) => (
                    <SelectItem key={cat} value={cat}>
                      {cat}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          <div className="space-y-2">
            <Label>Payment Mode</Label>
            <Select value={paymentMode} onValueChange={setPaymentMode} required>
              <SelectTrigger>
                <SelectValue placeholder="Select payment mode" />
              </SelectTrigger>
              <SelectContent>
                {paymentModes.map((mode) => (
                  <SelectItem key={mode} value={mode}>
                    {mode}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button type="submit" className="flex-1">
              Add
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
