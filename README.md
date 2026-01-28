# Cash Coach Spark

A modern financial management and advisory application built with React, TypeScript, and Vite. Get personalized financial advice through our AI-powered chat interface while tracking budgets, spending trends, and financial metrics.

## Features

- 💰 **Budget Tracking** - Visualize and manage your budget with interactive charts
- 📊 **Spending Trends** - Monitor your spending patterns over time
- 💬 **Financial Chat** - Get personalized financial advice from an AI advisor
- 📈 **Financial Metrics** - Track key financial indicators and metrics
- 💳 **Transaction Management** - View and manage your transactions
- 🎨 **Modern UI** - Beautiful interface built with shadcn/ui components

## Tech Stack

- **Frontend Framework**: React 18+ with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Database/Auth**: Supabase
- **Testing**: Vitest
- **Package Manager**: Bun (or npm)

## Prerequisites

Before you begin, ensure you have installed:
- **Node.js 18+** or **Bun 1.0+**
- **Git**

[Install Node.js with nvm](https://github.com/nvm-sh/nvm#installing-and-updating) or [Install Bun](https://bun.sh)

## Installation

### Step 1: Clone the repository
```bash
git clone https://github.com/ayush-7677/cash-coach-spark.git
cd cash-coach-spark
```

### Step 2: Install dependencies
Using Bun (recommended):
```bash
bun install
```

Or using npm:
```bash
npm install
```

### Step 3: Set up environment variables
Create a `.env.local` file in the root directory with your Supabase credentials:
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## Running Locally

Start the development server with hot module replacement:

```bash
bun run dev
# or
npm run dev
```

The application will be available at `http://localhost:5173`

## Building for Production

Create an optimized production build:

```bash
bun run build
# or
npm run build
```

The built files will be in the `dist/` directory.

### Preview Production Build

```bash
bun run preview
# or
npm run preview
```

## Available Scripts

- `bun run dev` - Start development server
- `bun run build` - Build for production
- `bun run preview` - Preview production build
- `bun run lint` - Run ESLint
- `bun run test` - Run tests once
- `bun run test:watch` - Run tests in watch mode

## Project Structure

```
src/
├── components/          # React components
│   ├── ui/             # shadcn/ui components
│   ├── BudgetChart.tsx
│   ├── FinancialChat.tsx
│   ├── MetricCard.tsx
│   ├── SpendingTrend.tsx
│   └── TransactionList.tsx
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── integrations/       # External service integrations (Supabase)
├── lib/                # Utility functions
├── test/               # Test files
├── App.tsx             # Main App component
└── main.tsx            # Entry point
```

## Contributing

Contributions are welcome! To contribute:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions, please open an [issue on GitHub](https://github.com/ayush-7677/cash-coach-spark/issues).

## Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project" and import your GitHub repository
4. Set environment variables in Vercel dashboard
5. Click "Deploy"

### Deploy to Netlify

1. Connect your GitHub repository on [netlify.com](https://netlify.com)
2. Configure build settings:
   - Build command: `npm run build` (or `bun run build`)
   - Publish directory: `dist`
3. Add environment variables in Site settings
4. Deploy
- Edit files directly within the Codespace and commit and push your changes once you're done.

## What technologies are used for this project?

This project is built with:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

## How can I deploy this project?

Simply open [Lovable](https://lovable.dev/projects/REPLACE_WITH_PROJECT_ID) and click on Share -> Publish.

## Can I connect a custom domain to my Lovable project?

Yes, you can!

To connect a domain, navigate to Project > Settings > Domains and click Connect Domain.

Read more here: [Setting up a custom domain](https://docs.lovable.dev/features/custom-domain#custom-domain)
