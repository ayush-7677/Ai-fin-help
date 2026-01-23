import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from "recharts";

const budgetData = [
  { name: "Housing", value: 1500, color: "hsl(160, 84%, 39%)" },
  { name: "Food", value: 600, color: "hsl(170, 80%, 45%)" },
  { name: "Transportation", value: 400, color: "hsl(38, 92%, 50%)" },
  { name: "Entertainment", value: 300, color: "hsl(200, 70%, 50%)" },
  { name: "Savings", value: 800, color: "hsl(280, 60%, 50%)" },
  { name: "Other", value: 400, color: "hsl(220, 16%, 40%)" },
];

const CustomTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card rounded-lg px-3 py-2 border border-border/50">
        <p className="text-sm font-medium text-foreground">{payload[0].name}</p>
        <p className="text-lg font-display font-bold text-primary">
          ${payload[0].value.toLocaleString()}
        </p>
      </div>
    );
  }
  return null;
};

export const BudgetChart = () => {
  const total = budgetData.reduce((acc, item) => acc + item.value, 0);

  return (
    <div className="glass-card gradient-border rounded-xl p-6">
      <h3 className="font-display font-semibold text-lg mb-4">Monthly Budget</h3>
      <div className="flex items-center gap-6">
        <div className="w-48 h-48">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={budgetData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
                strokeWidth={0}
              >
                {budgetData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="flex-1 space-y-2">
          {budgetData.map((item) => (
            <div key={item.name} className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                <span className="text-sm text-muted-foreground">{item.name}</span>
              </div>
              <span className="text-sm font-medium">${item.value.toLocaleString()}</span>
            </div>
          ))}
          <div className="border-t border-border pt-2 mt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Total</span>
              <span className="text-lg font-display font-bold text-primary">
                ${total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
