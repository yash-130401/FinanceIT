# Finance Dashboard UI

A modern, interactive finance dashboard built with React + Tailwind CSS. Track your financial activity, manage transactions, and gain insights into your spending patterns.

## Features

### ✨ Core Features

1. **Dashboard Overview**
   - Summary cards showing Total Balance, Income, Expenses, and Savings Rate
   - Balance trend line chart showing monthly running balance
   - Spending breakdown pie chart by category
   - Real-time calculations based on transactions

2. **Transactions Management**
   - Complete transaction history with sorting and filtering
   - Search by description or category
   - Filter by transaction type (income/expense)
   - Filter by spending category
   - Admin role: Add, edit, and delete transactions
   - Viewer role: Read-only access

3. **Role-Based UI (RBAC)**
   - **Viewer Role**: Can view all data but cannot modify transactions
   - **Admin Role**: Full CRUD operations on transactions
   - Role selector in header for easy switching

4. **Insights Section**
   - Top spending category analysis
   - Month-over-month expense comparison
   - Largest transaction tracking
   - Income vs expense charts (last 6 months)
   - Category-wise spending breakdown with percentages
   - Budget health indicators

5. **Dark Mode**
   - Full dark mode support with Tailwind CSS
   - Toggle button in header
   - Theme preference persisted to localStorage

6. **Responsive Design**
   - Mobile-first design approach
   - Collapsible sidebar navigation on mobile
   - Touch-friendly interface
   - Optimized for tablets and desktops

7. **Data Persistence**
   - All transactions saved to browser localStorage
   - Theme preference saved
   - Role preference saved
   - Automatic sync on every change

## Tech Stack

- **Frontend Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Charting**: Recharts
- **Routing**: React Router v6
- **Icons**: Lucide React
- **Date Handling**: date-fns
- **State Management**: React Context API

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup

```bash
# Navigate to the project directory
cd finance-dashboard

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview
```

The app will open at `http://localhost:5173`

## Project Structure

```
finance-dashboard/
├── src/
│   ├── components/
│   │   ├── Layout/              # Header, Sidebar, Layout wrapper
│   │   ├── Dashboard/           # Summary cards, charts
│   │   ├── Transactions/        # Transaction list, filters, modals
│   │   ├── Insights/            # Insights cards and charts
│   │   └── common/              # Reusable components
│   ├── context/
│   │   └── AppContext.jsx       # Global state management
│   ├── data/
│   │   └── mockData.js          # 50+ sample transactions
│   ├── pages/
│   │   ├── Dashboard.jsx
│   │   ├── Transactions.jsx
│   │   └── Insights.jsx
│   ├── utils/
│   │   └── helpers.js           # Utility functions
│   ├── App.jsx                  # Main app with routing
│   ├── main.jsx
│   └── index.css
├── public/
├── package.json
├── vite.config.js
├── tailwind.config.js
└── README.md
```

## Key Components

### AppContext
Manages global application state including:
- Transactions data
- Filters (search, type, category)
- Current role (viewer/admin)
- Theme (light/dark)
- All CRUD operations for transactions

### Dashboard Page
Displays:
- 4 summary cards with key metrics
- Line chart showing balance trend over time
- Pie chart showing spending breakdown by category

### Transactions Page
Features:
- Filterable transaction table with sorting
- Search functionality
- Add/Edit/Delete operations (admin only)
- Date, description, amount, category, and type columns
- Category badges with color coding

### Insights Page
Shows:
- Key metrics cards (top spending category, largest expense)
- Income vs expense bar chart (6-month comparison)
- Category spending breakdown with progress bars
- Month-over-month change analysis
- Budget health ratio indicator

## Usage Guide

### Switching Roles
1. Click the role dropdown in the top right (currently showing "Viewer" or "Admin")
2. Select the desired role
3. UI will automatically update to show/hide admin features

### Adding a Transaction (Admin Only)
1. Switch to Admin role
2. Click the "Add Transaction" button
3. Fill in the transaction details:
   - Date
   - Description
   - Amount
   - Type (Income/Expense)
   - Category
4. Click "Add" to save

### Filtering Transactions
1. Use the search box to filter by description or category
2. Select type (All, Income, or Expense)
3. Check category boxes to filter by multiple categories
4. Click "Reset Filters" to clear all filters

### Toggling Dark Mode
1. Click the theme toggle button (sun/moon icon) in the header
2. Theme will persist across sessions

## Mock Data

The app comes with 50+ pre-generated transactions spanning 6 months:
- **Income Categories**: Salary, Freelance
- **Expense Categories**: Food, Transport, Shopping, Bills, Entertainment, Healthcare
- **Realistic amounts** for each category
- **Varied dates** throughout the period

All transactions are stored in localStorage, so you can add more using the Admin role.

## State Management

The app uses React Context API for state management. Key context methods:

```javascript
const {
  // Data
  transactions,        // Array of all transactions
  filters,            // Current filter state
  role,               // 'viewer' or 'admin'
  theme,              // 'light' or 'dark'
  
  // Actions
  addTransaction,     // Add a new transaction
  editTransaction,    // Edit an existing transaction
  deleteTransaction,  // Delete a transaction
  updateFilters,      // Update filter state
  updateRole,         // Switch between roles
  toggleTheme,        // Toggle dark mode
} = useApp();
```

## Utility Functions

### helpers.js
- `formatCurrency()` - Format numbers as USD currency
- `formatDate()` - Format dates as "MMM dd, yyyy"
- `formatMonthYear()` - Format dates as "MMM yyyy"
- `groupByMonth()` - Group transactions by month
- `calculateBalance()` - Calculate balance up to a specific date
- `getMonthlyBalances()` - Get running monthly balances for chart
- `computeInsights()` - Calculate key metrics and insights
- `filterTransactions()` - Apply filters to transaction list

## localStorage Keys

- `finance-dashboard-theme` - Stores theme preference (light/dark)
- `finance-dashboard-role` - Stores current role (viewer/admin)
- `finance-dashboard-transactions` - Stores all transactions

## Responsive Breakpoints

- **Mobile**: < 768px - Single column, collapsed sidebar
- **Tablet**: 768px - 1024px - Two columns, sidebar visible
- **Desktop**: > 1024px - Full layout with sidebar

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Design Decisions

### 1. State Management
Used React Context API instead of Redux for simplicity, as the app's state is relatively flat and doesn't require complex middleware or time-travel debugging.

### 2. Component Structure
Components are organized by feature (Dashboard, Transactions, Insights) to improve maintainability and make it easy to find related code.

### 3. Styling
Tailwind CSS was chosen for utility-first styling, enabling rapid development and consistent design patterns. Custom component classes are defined in the global CSS for reusability.

### 4. Charting
Recharts was selected for its React-first approach and ease of customization with Tailwind dark mode.

### 5. Mock Data
Data is generated with realistic amounts and categories to provide a meaningful demo experience.

## Testing the Application

1. Start the dev server: `npm run dev`
2. Open browser at `http://localhost:5173`
3. Test the role switcher in the top right
4. Toggle dark mode with the theme button
5. Try filtering and searching transactions
6. Add, edit, or delete transactions (admin mode)
7. Check the insights page for analytics
8. Refresh the page to verify data persistence

## Performance

- Vite provides fast HMR (Hot Module Replacement) during development
- Recharts is optimized for performance
- localStorage is used for instant data updates
- CSS is minified by Tailwind in production

---

**Built with ❤️ using React, Tailwind CSS, and modern web technologies.**
