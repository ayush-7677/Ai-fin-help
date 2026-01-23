import { ShoppingBag, Utensils, Car, Zap, Coffee, CreditCard } from "lucide-react";
import { cn } from "@/lib/utils";

interface Transaction {
  id: string;
  name: string;
  category: string;
  amount: number;
  date: string;
  icon: React.ReactNode;
}

const transactions: Transaction[] = [
  {
    id: "1",
    name: "Amazon Purchase",
    category: "Shopping",
    amount: -89.99,
    date: "Today",
    icon: <ShoppingBag className="w-4 h-4" />,
  },
  {
    id: "2",
    name: "Salary Deposit",
    category: "Income",
    amount: 4500.0,
    date: "Yesterday",
    icon: <CreditCard className="w-4 h-4" />,
  },
  {
    id: "3",
    name: "Whole Foods",
    category: "Groceries",
    amount: -156.32,
    date: "Yesterday",
    icon: <Utensils className="w-4 h-4" />,
  },
  {
    id: "4",
    name: "Shell Gas Station",
    category: "Transportation",
    amount: -52.40,
    date: "2 days ago",
    icon: <Car className="w-4 h-4" />,
  },
  {
    id: "5",
    name: "Electric Bill",
    category: "Utilities",
    amount: -124.00,
    date: "3 days ago",
    icon: <Zap className="w-4 h-4" />,
  },
  {
    id: "6",
    name: "Starbucks",
    category: "Food & Drink",
    amount: -6.75,
    date: "3 days ago",
    icon: <Coffee className="w-4 h-4" />,
  },
];

export const TransactionList = () => {
  return (
    <div className="glass-card gradient-border rounded-xl p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold text-lg">Recent Transactions</h3>
        <button className="text-sm text-primary hover:text-primary/80 transition-colors">
          View All
        </button>
      </div>
      <div className="space-y-3">
        {transactions.map((transaction) => (
          <div
            key={transaction.id}
            className="flex items-center justify-between p-3 rounded-lg bg-secondary/30 hover:bg-secondary/50 transition-colors"
          >
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-muted text-muted-foreground">
                {transaction.icon}
              </div>
              <div>
                <p className="font-medium text-sm text-foreground">{transaction.name}</p>
                <p className="text-xs text-muted-foreground">{transaction.category}</p>
              </div>
            </div>
            <div className="text-right">
              <p
                className={cn(
                  "font-semibold text-sm",
                  transaction.amount > 0 ? "text-success-foreground" : "text-foreground"
                )}
              >
                {transaction.amount > 0 ? "+" : ""}
                ${Math.abs(transaction.amount).toFixed(2)}
              </p>
              <p className="text-xs text-muted-foreground">{transaction.date}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
