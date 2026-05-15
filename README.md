# 🏥 MediDash — Doctor Dashboard & Medical Analytics

A modern, responsive React.js Doctor Dashboard & Medical Analytics frontend module built for an AI Healthcare & Telemedicine Ecosystem.

![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?logo=vite)
![TailwindCSS](https://img.shields.io/badge/Tailwind-4-06B6D4?logo=tailwindcss)
![Recharts](https://img.shields.io/badge/Recharts-3-FF6384)

---

## ✨ Features

### Pages
- **Dashboard** — Analytics cards, charts, AI insights, doctor schedule, recent activity
- **Patients** — Searchable patient table with modal details
- **Appointments** — Appointment list with gradient stat cards
- **Analytics** — KPI cards + all chart types (area, bar, pie, line)
- **Reports** — Report table with view/download actions
- **Settings** — Profile editor + preference cards

### UI Components (Reusable)
| Component | Description |
|-----------|-------------|
| `Card` | Glass-morphism card with hover effects |
| `Button` | Primary, secondary, outline, ghost variants |
| `Badge` | Status badges with color variants |
| `Table` | Responsive table with row click support |
| `Modal` | Overlay modal with backdrop blur + ESC close |
| `Input` | Input field with icon, label, error support |
| `Skeleton` | Shimmer loading skeletons (card, chart, table) |
| `EmptyState` | Empty/not-found state with icon + action |
| `ChartWrapper` | Consistent chart container layout |
| `Breadcrumb` | Auto-generated breadcrumb navigation |

### Design
- 🎨 Glassmorphism + subtle gradients
- 🌙 Dark / Light mode with localStorage persistence
- 📱 Fully responsive (mobile sidebar drawer)
- ✨ Smooth animations (fade-in, slide-up, shimmer, scale-in)
- 📊 4 chart types via Recharts (Area, Bar, Pie, Line)
- 🧠 AI Insights panel with risk levels

---

## 🚀 Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

---

## 📁 Project Structure

```
src/
├── assets/              # Static assets (images, SVGs)
├── components/
│   ├── Dashboard/       # Dashboard-specific components
│   │   ├── AIInsights.jsx
│   │   ├── AnalyticsCard.jsx
│   │   ├── Charts.jsx
│   │   ├── DoctorSchedule.jsx
│   │   └── RecentActivity.jsx
│   └── ui/              # Reusable UI components
│       ├── Badge.jsx
│       ├── Breadcrumb.jsx
│       ├── Button.jsx
│       ├── Card.jsx
│       ├── ChartWrapper.jsx
│       ├── EmptyState.jsx
│       ├── Input.jsx
│       ├── Modal.jsx
│       ├── Skeleton.jsx
│       └── Table.jsx
├── data/
│   └── dummy.json       # All dummy data (patients, doctors, etc.)
├── hooks/
│   ├── useLoading.js    # Simulated loading state hook
│   └── useTheme.js      # Dark/light theme with persistence
├── layouts/
│   ├── DashboardLayout.jsx
│   ├── Header.jsx
│   └── Sidebar.jsx
├── pages/
│   ├── AnalyticsPage.jsx
│   ├── AppointmentsPage.jsx
│   ├── DashboardPage.jsx
│   ├── PatientsPage.jsx
│   ├── ReportsPage.jsx
│   └── SettingsPage.jsx
├── routes/
│   └── index.jsx        # Centralized route config
├── services/
│   └── api.js           # Service layer (backend-ready)
├── styles/
│   └── components.css   # Custom component styles
├── utils/
│   ├── cn.js            # Tailwind class merge utility
│   └── helpers.js       # Formatting utilities
├── App.jsx
├── App.css
├── index.css            # Tailwind config + custom theme
└── main.jsx
```

---

## 🛠 Tech Stack

| Technology | Purpose |
|------------|---------|
| React 19 | UI library |
| Vite 8 | Build tool & dev server |
| Tailwind CSS 4 | Utility-first styling |
| React Router 7 | Client-side routing |
| Recharts 3 | Data visualization |
| Lucide React | Icon library |
| clsx + tailwind-merge | Class name utilities |

---

## 📊 Dummy Data Includes

- **8 Patients** with conditions, departments, and status
- **6 Doctors** with specializations and ratings
- **6 Appointments** with time slots and types
- **5 Reports** with statuses and dates
- **5 Notifications** with read/unread states
- **7 months** of patient growth data
- **7 days** of appointment analytics
- **6 weeks** of consultation trends
- **5 department** distribution data
- **4 AI insights** with risk levels

---

## 🎨 Color Palette

| Color | Hex | Usage |
|-------|-----|-------|
| Deep Blue | `#0B3C5D` | Headers, footers |
| Teal (Brand) | `#14b8a6` | Primary actions, CTA |
| White | `#FFFFFF` | Backgrounds |
| Dark Grey | `#333333` | Body text |

---

## 📝 License

This project is for educational and practice purposes.