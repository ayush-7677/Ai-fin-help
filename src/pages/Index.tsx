import { Wallet, TrendingUp, PiggyBank, CreditCard, ArrowRight, Brain } from "lucide-react";
import { MetricCard } from "@/components/MetricCard";
import { BudgetChart } from "@/components/BudgetChart";
import { TransactionList } from "@/components/TransactionList";
import { FinancialChat } from "@/components/FinancialChat";
import { SpendingTrend } from "@/components/SpendingTrend";

const Index = () => {
  return (
    <div className="min-h-screen hero-gradient">
      {/* Background glow effects */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/3 rounded-full blur-3xl" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-border/50 backdrop-blur-sm">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 rounded-lg bg-primary/10 glow-effect">
                <Brain className="w-6 h-6 text-primary" />
              </div>
              <div>
                <h1 className="font-display font-bold text-xl">FinanceAI</h1>
                <p className="text-xs text-muted-foreground">Intelligent Financial Advisor</p>
              </div>
            </div>
            <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary/90 transition-colors">
              Get Started
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </header>

        {/* Hero Section */}
        <section className="container mx-auto px-4 py-12">
          <div className="text-center mb-12 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-sm mb-4">
              <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
              AI-Powered Financial Intelligence
            </div>
            <h2 className="font-display font-bold text-4xl md:text-5xl mb-4 leading-tight">
              Make <span className="text-gradient">Smarter</span> Financial
              <br />
              Decisions with AI
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Your personal AI advisor that analyzes spending, optimizes budgets, 
              and provides actionable insights to grow your wealth.
            </p>
          </div>

          {/* Metrics Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}>
              <MetricCard
                title="Total Balance"
                value="$24,580.00"
                change={12.5}
                icon={<Wallet className="w-5 h-5" />}
                subtitle="All accounts"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "0.2s" }}>
              <MetricCard
                title="Monthly Savings"
                value="$1,240.00"
                change={8.3}
                icon={<PiggyBank className="w-5 h-5" />}
                subtitle="Goal: $1,500"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "0.3s" }}>
              <MetricCard
                title="Investments"
                value="$15,320.00"
                change={15.2}
                icon={<TrendingUp className="w-5 h-5" />}
                subtitle="Portfolio value"
              />
            </div>
            <div className="animate-slide-up" style={{ animationDelay: "0.4s" }}>
              <MetricCard
                title="Credit Score"
                value="742"
                change={2.1}
                icon={<CreditCard className="w-5 h-5" />}
                subtitle="Excellent"
              />
            </div>
          </div>

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Charts */}
            <div className="lg:col-span-2 space-y-6">
              <div className="animate-slide-up" style={{ animationDelay: "0.5s" }}>
                <SpendingTrend />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="animate-slide-up" style={{ animationDelay: "0.6s" }}>
                  <BudgetChart />
                </div>
                <div className="animate-slide-up" style={{ animationDelay: "0.7s" }}>
                  <TransactionList />
                </div>
              </div>
            </div>

            {/* Right Column - AI Chat */}
            <div className="animate-slide-up" style={{ animationDelay: "0.8s" }}>
              <FinancialChat />
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-border/50 mt-12">
          <div className="container mx-auto px-4 py-6 text-center">
            <p className="text-sm text-muted-foreground">
              FinanceAI provides educational guidance, not licensed financial advice.
              Always consult a professional for major financial decisions.
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Index;
