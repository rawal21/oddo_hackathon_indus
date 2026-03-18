# Full-Stack Inventory Management System

A robust, enterprise-grade Inventory Management System (IMS) built with a modern full-stack architecture. This system manages product lifecycles, warehouse operations, and real-time stock tracking across multiple locations.

## 🚀 Tech Stack

### Frontend
- **Framework**: [React 19](https://react.dev/) with [Vite](https://vitejs.dev/)
- **State Management**: [Redux Toolkit](https://redux-toolkit.js.org/) & [RTK Query](https://redux-toolkit.js.org/rtk-query/overview)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Forms & Validation**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)
- **Icons & Charts**: [Lucide React](https://lucide.dev/) & [Recharts](https://recharts.org/)
- **Notifications**: [React Hot Toast](https://react-hot-toast.com/)

### Backend
- **Runtime**: [Node.js](https://nodejs.org/) & [TypeScript](https://www.typescriptlang.org/)
- **Framework**: [Express.js](https://expressjs.com/)
- **ORM**: [Prisma](https://www.prisma.io/) (PostgreSQL)
- **Authentication**: [Passport.js](https://www.passportjs.org/) with JWT Strategy
- **Task Queue**: [BullMQ](https://docs.bullmq.io/) (Redis-backed)
- **Logging**: [Winston](https://github.com/winstonjs/winston) & [Morgan](https://github.com/expressjs/morgan)

---

## 📦 Project Modules

### 1. Dashboard
- Real-time KPI tracking (Total Products, Low Stock, Out of Stock, Pending Receipts).
- Interactive stock movement trends using Recharts.
- Quick action shortcuts for common operations.

### 2. Product Management
- Full CRUD for products with SKU unique validation.
- Categorization and unit of measure management.
- Dynamic stock level indicators (In Stock, Low Stock, Out of Stock).

### 3. Inventory Operations
- **Receipts**: Manage incoming stock from suppliers into specific warehouse locations.
- **Deliveries**: Handle outbound shipments to customers, including source location tracking.
- **Internal Transfers**: Record stock movements between different warehouses or internal zones.
- **Adjustments**: Manual stock corrections for breakage, loss, or cycle count discrepancies.

### 4. Configuration (Master Data)
- **Warehouses & Locations**: Hierarchical storage management (Warehouse -> Locations).
- **Suppliers**: Comprehensive supplier directory.
- **Categories**: Logical grouping for products.

### 5. User & Security
- **Authentication**: Secure JWT-based login and session management.
- **Profile Management**: Update user details and secure password modification.
- **Authorization**: Role-based access control (RBAC) ready.

---

## 🛠️ Getting Started

### Prerequisites
- Node.js (v18+)
- PostgreSQL Database
- Redis (for BullMQ queues)

### Backend Setup
1. Navigate to `/backend`
2. Install dependencies: `npm install`
3. Configure `.env` file (Database URL, JWT Secret, Redis config)
4. Run migrations: `npx prisma migrate dev`
5. Seed initial data: `npm run seed`
6. Start dev server: `npm run dev`

### Frontend Setup
1. Navigate to `/frontend`
2. Install dependencies: `npm install`
3. Configure `.env` (API Base URL)
4. Start dev server: `npm run dev`

---

## 💅 Key Features (Recently Polished)
b- **Zod & Express-Validator**: Unified schema-based validation across frontend and backend, ensuring strict typing for prices, quantities, and SKU formats.
- **UX Excellence**: Skeleton loaders for all data-fetching states and refined empty states.
- **Safety First**: Proactive handling of `null`/`undefined` data and global error interception for API failures.
- **Visual Feedback**: Mandatory fields marked clearly and real-time toast notifications for all operations.
