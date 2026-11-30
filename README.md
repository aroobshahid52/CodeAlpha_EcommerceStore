# CodeAlpha_EcommerceStore - Mini E-Commerce Store

A portfolio-quality, full-stack E-Commerce application engineered for the **CodeAlpha Full Stack Development Internship**.

Built with a **Next.js (React 18 + TypeScript + Tailwind CSS)** frontend, an **Express.js (Node.js)** backend API, and a **MongoDB** database, featuring **JWT Authentication**, role-based access control, a sleek dark theme with emerald & violet accents, and an interactive admin portal.

---

## 🌟 Key Highlights & Features

### 🛒 Customer Storefront
- **Modern Dark Theme Aesthetic**: Charcoal/slate backgrounds (`#090D16`), emerald accents (`#10B981`), high contrast white typography, and Lucide icons.
- **Dynamic Product Catalog**: Fetched dynamically from MongoDB via REST APIs.
- **Filtering & Search**:
  - Live keyword search across product titles, descriptions, and brands.
  - Category pill filter (Audio, Peripherals, Wearables, Displays, Accessories).
  - Sorting options: Price (Low to High, High to Low), Customer Rating, and Newest First.
- **Product Details Page**:
  - High-resolution product images, review score, description, stock status badge.
  - Interactive quantity selector with real-time stock limits.
  - Related product recommendations.
- **Persistent Shopping Cart**:
  - Real-time subtotal, dynamic free shipping calculation (free over $100).
  - Quantity increment, decrement, and item removal.
  - Preserved across browser sessions via `localStorage`.
- **Demo Checkout & Order Processing**:
  - Multi-field customer shipping address form with auto-fill from user profile.
  - Cash on Delivery (COD) demo payment method.
  - Real-time stock decrement upon order confirmation.
  - Unique order number generation (`ORD-XXXX-XXXX`).
  - Order success confirmation page with detailed order breakdown.

### 🔐 Authentication & Role-Based Access
- **Secure Password Hashing**: Utilizes `bcryptjs` with salt rounds.
- **JWT Authentication**: Stateless token-based auth with automatic HTTP header injection.
- **1-Click Demo Login**: Convenient buttons on the login page for recruiters and evaluators to quickly fill Admin and Customer credentials.
- **User Dashboard**:
  - Profile details editor (Name, Phone, Shipping Address).
  - Complete customer order history with status badges and order details modal.

### 🛡️ Protected Admin Portal (`/admin`)
- Accessible strictly by authenticated administrators (`role: 'admin'`).
- **Real-Time Analytics Overview**:
  - Total Revenue, Total Orders, Catalog Products count, Registered Users count.
  - Pipeline breakdown: Pending, Processing, Shipped, Delivered.
  - Low-stock watchlist for inventory below 5 units.
- **Product Management (CRUD)**:
  - Add new products with image URLs, category, price, and stock.
  - Edit existing product details.
  - Delete products with instant catalog synchronization.
- **Order Management**:
  - View all platform orders with customer contact and item count.
  - Change order fulfillment statuses (`Pending` ➔ `Processing` ➔ `Shipped` ➔ `Delivered` ➔ `Cancelled`).
- **Customer Directory**:
  - List of registered users, roles, and registration dates.

---

## 🏗️ Project Architecture & Folder Structure

```
CodeAlpha-ecommerce-store/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js                 # MongoDB Mongoose connection
│   │   ├── controllers/
│   │   │   ├── adminController.js    # Admin metrics and user management
│   │   │   ├── authController.js     # Register, login, profile updates
│   │   │   ├── orderController.js    # Create order, get orders, update status
│   │   │   └── productController.js  # Product listing, search, CRUD
│   │   ├── middleware/
│   │   │   ├── authMiddleware.js     # JWT verification & admin role check
│   │   │   └── errorMiddleware.js    # 404 and global error handlers
│   │   ├── models/
│   │   │   ├── Order.js              # MongoDB Order schema
│   │   │   ├── Product.js            # MongoDB Product schema
│   │   │   └── User.js               # MongoDB User schema with bcrypt
│   │   ├── routes/
│   │   │   ├── adminRoutes.js
│   │   │   ├── authRoutes.js
│   │   │   ├── orderRoutes.js
│   │   │   └── productRoutes.js
│   │   ├── scripts/
│   │   │   ├── seed.js               # Database seeder (products, demo accounts)
│   │   │   └── test-api.js           # Full stack verification test script
│   │   └── server.js                 # Express server entry point
│   ├── .env.example
│   ├── .gitignore
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── admin/page.tsx        # Protected Admin portal
│   │   │   ├── cart/page.tsx         # Shopping cart view
│   │   │   ├── checkout/page.tsx     # Shipping address & order placement
│   │   │   ├── dashboard/page.tsx    # Customer dashboard & order history
│   │   │   ├── login/page.tsx        # Sign-in with 1-click demo buttons
│   │   │   ├── order-success/[id]/page.tsx # Order confirmation
│   │   │   ├── products/
│   │   │   │   ├── page.tsx          # Filterable catalog with search
│   │   │   │   └── [id]/page.tsx     # Individual product details
│   │   │   ├── globals.css           # Tailwind custom classes & scrollbars
│   │   │   ├── layout.tsx            # Main layout with Navbar & Footer
│   │   │   └── page.tsx              # Homepage with hero, featured & categories
│   │   ├── components/
│   │   │   ├── Footer.tsx            # Footer with guarantees and links
│   │   │   ├── Navbar.tsx            # Navigation bar with search & cart counter
│   │   │   └── ProductCard.tsx       # Reusable responsive product card
│   │   ├── context/
│   │   │   ├── AuthContext.tsx       # Authentication state & JWT storage
│   │   │   └── CartContext.tsx       # Cart state & localStorage sync
│   │   └── lib/
│   │       ├── api.ts                # Centralized typed API client
│   │       └── types.ts              # TypeScript interfaces
│   ├── public/
│   ├── .env.example
│   ├── .gitignore
│   ├── next.config.mjs
│   ├── tailwind.config.ts
│   ├── tsconfig.json
│   └── package.json
├── .gitignore                        # Root security gitignore
└── README.md
```

---

## ⚙️ Prerequisites

1. **Node.js**: v18+ or v20+ or v22+
2. **MongoDB**: Local MongoDB instance (`mongodb://127.0.0.1:27017`) or MongoDB Atlas cloud URI.

---

## 🚀 Local Development Setup

### 1. Configure Backend

Navigate to the `backend` directory:
```bash
cd backend
```

Create your `.env` file from `.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/codealpha_ecommerce
JWT_SECRET=supersecretjwtkey_codealpha_2024_secure
JWT_EXPIRE=30d
ADMIN_EMAIL=admin@codealpha.com
ADMIN_PASSWORD=AdminPassword123!
FRONTEND_URL=http://localhost:3000
```

Install backend packages:
```bash
npm install
```

### 2. Seed the Database with Demo Products and Accounts

Run the database seed script:
```bash
npm run seed
```

This creates:
- **10 Curated Products** across Audio, Peripherals, Wearables, Displays, and Accessories.
- **Admin Account**: `admin@codealpha.com` / `AdminPassword123!`
- **Demo Customer Account**: `john@example.com` / `UserPassword123!`
- **Initial Sample Order** with order number `ORD-DEMO-1001`.

### 3. Start the Backend API Server

```bash
npm run dev
# or: npm start
```
The backend will run on `http://localhost:5000`.

---

### 4. Configure & Start Frontend

In a second terminal, navigate to the `frontend` directory:
```bash
cd frontend
```

Create your `.env.local` file from `.env.example`:
```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
```

Install frontend packages (if not already installed):
```bash
npm install
```

Start the Next.js development server:
```bash
npm run dev
```

Open your browser and navigate to:
```
http://localhost:3000
```

---

## 🌐 Vercel Production Deployment Guide (Both Frontend & Backend)

You can deploy **BOTH** the backend and the frontend on **Vercel** as two separate projects linked to the same GitHub repository: `https://github.com/aroobshahid52/CodeAlpha_EcommerceStore`.

---

### Step 1: Deploy the Backend API on Vercel

1. Log into your [Vercel Dashboard](https://vercel.com).
2. Click **Add New...** ➔ **Project**.
3. Import your GitHub repository: `CodeAlpha_EcommerceStore`.
4. Configure the Backend Project:
   - **Project Name**: `codealpha-ecommerce-backend` (or your choice)
   - **Framework Preset**: Select **Other**
   - **Root Directory**: Click *Edit* and select **`backend`**
   - **Build & Output Settings**: Leave default (no custom build command needed; Vercel compiles serverless functions automatically)
5. Expand **Environment Variables** and add:
   | Variable Name | Value | Purpose |
   |---|---|---|
   | `NODE_ENV` | `production` | Enables production security & logging |
   | `MONGODB_URI` | `mongodb+srv://<username>:<password>@cluster.mongodb.net/codealpha_ecommerce?retryWrites=true&w=majority` | Your MongoDB Atlas connection string |
   | `JWT_SECRET` | `generate_a_random_secure_secret_key_32_characters` | Secret for signing & verifying JWT tokens |
   | `JWT_EXPIRE` | `30d` | Token lifetime |
   | `ADMIN_EMAIL` | `admin@codealpha.com` | Administrator email |
   | `ADMIN_PASSWORD` | `YourSecurePassword!` | Administrator password |
   | `FRONTEND_URL` | `*` *(or your frontend Vercel URL once created)* | Permitted CORS origin |
6. Click **Deploy**.
7. Once deployed, note down your live Backend URL:
   `https://codealpha-ecommerce-backend.vercel.app`
   *(Test by opening `https://codealpha-ecommerce-backend.vercel.app/api/health` in your browser — it should return status: ok).*

---

### Step 2: Deploy the Next.js Frontend on Vercel

1. Return to your [Vercel Dashboard](https://vercel.com).
2. Click **Add New...** ➔ **Project**.
3. Import the **same** GitHub repository: `CodeAlpha_EcommerceStore`.
4. Configure the Frontend Project:
   - **Project Name**: `codealpha-ecommerce-frontend`
   - **Framework Preset**: Select **Next.js**
   - **Root Directory**: Click *Edit* and select **`frontend`**
   - **Build Command**: `next build` (default)
   - **Output Directory**: `.next` (default)
5. Expand **Environment Variables** and add:
   | Variable Name | Value | Purpose |
   |---|---|---|
   | `NEXT_PUBLIC_API_URL` | `https://codealpha-ecommerce-backend.vercel.app/api` | **Must include `/api`** at the end |
6. Click **Deploy**.
7. Vercel will compile the Next.js production build and deploy your storefront globally!
8. *(Optional)* Return to your Backend Project in Vercel ➔ **Settings** ➔ **Environment Variables**, and update `FRONTEND_URL` from `*` to your exact frontend domain (`https://codealpha-ecommerce-frontend.vercel.app`) for strict production CORS protection.

---

### Step 3: MongoDB Atlas Network Access

Ensure your MongoDB Atlas cluster allows incoming connections from Vercel:
1. Log in to [MongoDB Atlas](https://cloud.mongodb.com/).
2. In the left sidebar, navigate to **Security** ➔ **Network Access**.
3. Ensure an entry exists for `0.0.0.0/0` (Allow access from anywhere). This allows Vercel serverless lambda IPs to reach your database.
4. If your Atlas database is empty, seed it with sample products and the initial admin account by running the seed script locally pointing to your Atlas connection string:
   ```bash
   Set-Location backend
   $env:MONGODB_URI="your_mongodb_atlas_connection_string"
   node src/scripts/seed.js
   ```

---

## 🔑 Demo Login Credentials

For quick evaluation, click the **"Fill Admin"** or **"Fill Customer"** buttons on the `/login` page:

| Role | Email | Password |
|---|---|---|
| **Admin** | `admin@codealpha.com` | `AdminPassword123!` |
| **Customer** | `john@example.com` | `UserPassword123!` |

---

## 🧪 Testing Walkthrough

1. **Browse Products**: Navigate to `/products`. Test the category filter tabs (e.g. *Audio*, *Peripherals*), the live search bar, and the sort dropdown (*Price: High to Low*).
2. **Product Details**: Click on any product to view its specs, rating, quantity adjuster, and related products.
3. **Cart Management**: Add items to the cart. Go to `/cart`, modify quantities with `+` and `-`, and verify dynamic subtotal and free shipping updates.
4. **Checkout**: Proceed to `/checkout`. If logged in, shipping info is auto-filled. Select *Cash on Delivery (Demo)* and click **Place Order**.
5. **Order Success**: View your generated order number (`ORD-XXXX-XXXX`) and order breakdown.
6. **User Dashboard**: Go to `/dashboard` to see your past orders and edit profile details.
7. **Admin Portal**: Sign in as `admin@codealpha.com` and go to `/admin`:
   - Inspect live revenue and order metrics.
   - Click **Add New Product** to add a new inventory item with an image URL.
   - Go to **All Orders** and change the status of an order to *Shipped* or *Delivered*.
   - View registered users in the **Customer Users** tab.

---

## 👨‍💻 Author

Developed for the **CodeAlpha Full Stack Development Internship**.
