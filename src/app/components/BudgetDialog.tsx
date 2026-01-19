import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/app/components/ui/dialog";
import { Button } from "@/app/components/ui/button";
import { Input } from "@/app/components/ui/input";
import { Label } from "@/app/components/ui/label";
import { Settings } from "lucide-react";
import { expenseCategories } from "@/app/utils/categorization";

interface BudgetDialogProps {
  budgets: Record<string, number>;
  onUpdateBudgets: (budgets: Record<string, number>) => void;
}

export function BudgetDialog({ budgets, onUpdateBudgets }: BudgetDialogProps) {
  const [open, setOpen] = useState(false);
  const [localBudgets, setLocalBudgets] = useState(budgets);

  const handleSave = () => {
    onUpdateBudgets(localBudgets);
    setOpen(false);
  };

  const handleBudgetChange = (category: string, value: string) => {
    setLocalBudgets({
      ...localBudgets,
      [category]: parseFloat(value) || 0
    });
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="outline" className="gap-2">
          <Settings className="w-4 h-4" />
          Set Budgets
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[500px] max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Monthly Budget per Category</DialogTitle>
          <DialogDescription>
            Set your monthly spending limits for each category
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4 pt-4">
          {expenseCategories.map((category) => (
            <div key={category} className="space-y-2">
              <Label htmlFor={category}>{category}</Label>
              <Input
                id={category}
                type="number"
                step="0.01"
                placeholder="0.00"
                value={localBudgets[category] || ""}
                onChange={(e) => handleBudgetChange(category, e.target.value)}
              />
            </div>
          ))}
          <div className="flex gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setOpen(false)} className="flex-1">
              Cancel
            </Button>
            <Button onClick={handleSave} className="flex-1">
              Save Budgets
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
