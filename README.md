# 💰 Finance Dashboard

A clean and interactive finance dashboard built with **React**, **Tailwind CSS**, and **Recharts**. This project allows users to track and understand their financial activity with an intuitive interface.

---

## 🚀 Live Demo

[View Live →](https://your-vercel-link.vercel.app)

---

## ✨ Features

- 📊 **Dashboard Overview** — Summary cards for Total Balance, Income, and Expenses
- 📈 **Balance Trend Chart** — Line chart showing balance over last 6 months
- 🥧 **Spending Breakdown** — Pie chart showing spending by category
- 💳 **Transactions Page** — Full list of transactions with search, filter, and sort
- 🔐 **Role Based UI** — Switch between Admin and Viewer roles
  - **Admin** — Can add, edit, and delete transactions
  - **Viewer** — Read-only access, no action buttons visible
- 💡 **Insights Section** — Highest spending category, monthly income, savings
- 🌙 **Dark Mode** — Toggle between light and dark theme
- 💾 **Local Storage** — Data persists between sessions
- 📱 **Fully Responsive** — Works on mobile, tablet, and desktop

---

## 🛠️ Tech Stack

| Technology | Usage |
|---|---|
| React (Vite) | Frontend framework |
| Tailwind CSS | Styling |
| Recharts | Charts and visualizations |
| Lucide React | Icons |
| localStorage | Data persistence |
| React Context | State management |

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Dashboard.jsx       # Main dashboard with charts and summary
│   ├── Header.jsx          # Navigation and role switcher
│   ├── Transactions.jsx    # Transactions table with filters
│   └── TransactionModal.jsx # Add/Edit transaction form
├── context/
│   └── AppContext.jsx      # Global state management
├── utils/
│   ├── calculations.js     # Helper functions for data calculations
│   └── mockData.js         # Mock transaction data
├── App.jsx                 # Root component
└── main.jsx                # Entry point
```

---

## ⚙️ Setup Instructions

### Prerequisites
- Node.js installed
- npm installed

### Steps

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/finance-dashboard.git
```

2. **Go to project folder**
```bash
cd finance-dashboard
```

3. **Install dependencies**
```bash
npm install
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open in browser**
```
http://localhost:5173
```

---

## 🔐 Role Based UI

You can switch roles using the dropdown in the header:

| Role | Permissions |
|---|---|
| **Admin** | View, Add, Edit, Delete transactions |
| **Viewer** | View only — no add/edit/delete buttons |

---

## 📊 State Management

Global state is managed using **React Context API**:
- `transactions` — list of all transactions
- `role` — current user role (admin/viewer)
- `darkMode` — theme preference

All data is saved to **localStorage** so it persists between sessions.

---

## 👨‍💻 Developer

**Vimal Kumar**
Bhagwant Institute of Technology, Muzaffarnagar

---

## 📄 Note

This project was built as part of a frontend internship assignment. All data used is mock/static — no backend or real financial data is involved.
