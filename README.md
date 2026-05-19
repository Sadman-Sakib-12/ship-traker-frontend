# 🚢 Ship Tracker

A full-stack shipment tracking application built with **Next.js** (frontend) and **Express.js + Prisma** (backend). Users can create and track delivery orders, while admins can manage and update order statuses in real time.

---

## 📁 Project Structure

```
ship-traker/
├── ship-traker-backend/    # Express.js REST API
└── ship-traker-frontend/   # Next.js web application
```

---

## ✨ Features

### Customer
- Register & login (email/password or Google via Firebase)
- Create shipment orders with pickup/delivery address, package type, weight, and optional image
- View all personal orders with status tracking
- Cancel orders (only before shipment)

### Admin
- View all orders with pagination
- Search orders by ID
- Update order status: `PENDING → CONFIRMED → SHIPPED → DELIVERED`

---

## 🛠 Tech Stack

### Backend
| Tech | Purpose |
|------|---------|
| Express.js v5 | REST API framework |
| Prisma ORM | Database access layer |
| PostgreSQL | Primary database |
| Firebase Admin | Social login (Google) |
| JWT | Authentication tokens |
| Cloudinary + Multer | Package image uploads |
| Swagger UI | API documentation |
| express-rate-limit | Rate limiting |

### Frontend
| Tech | Purpose |
|------|---------|
| Next.js 16 | React framework (App Router) |
| Tailwind CSS v4 | Styling |
| Firebase | Google OAuth |
| Axios | HTTP client |
| React Hook Form | Form handling |
| Lucide React | Icons |

---

## 🚀 Getting Started

### Prerequisites
- Node.js >= 18
- PostgreSQL database
- Firebase project (for social login)
- Cloudinary account (for image uploads)

---

### Backend Setup

```bash
cd ship-traker-backend
npm install
```

Create a `.env` file:

```env
DATABASE_URL=postgresql://user:password@localhost:5432/shiptracker
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
PORT=5000
```

Place your Firebase service account file as `Service-Account.json` in the root of the backend folder.

Run database migrations:

```bash
npx prisma generate
npx prisma db push
```

Start the development server:

```bash
npm run dev
```

The API will be available at `http://localhost:5000`
API docs (Swagger) at `http://localhost:5000/api-docs`

---

### Frontend Setup

```bash
cd ship-traker-frontend
npm install
```

Create a `.env` file:

```env
NEXT_PUBLIC_API_URL=http://localhost:5000/api
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
```

Start the development server:

```bash
npm run dev
```

The app will be available at `http://localhost:3000`

---

## 📡 API Endpoints

### Auth
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Login with email & password |
| POST | `/api/auth/social-login` | Login with Firebase token |

### Orders
| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| POST | `/api/orders` | Customer | Create a new order |
| GET | `/api/orders/my-orders` | Customer | Get own orders |
| DELETE | `/api/orders/:id/cancel` | Customer | Cancel an order |
| GET | `/api/orders` | Admin | Get all orders (paginated) |
| PATCH | `/api/orders/:id/status` | Admin | Update order status |

---

## 🗄 Database Schema

```
User
  id, name, email, password, role (Admin | Customer), createdAt, updatedAt

Order
  id, user_id, pickupAddress, deliveryAddress, packageType,
  weight, packageImage, status (PENDING | CONFIRMED | SHIPPED | DELIVERED),
  estimatedDeliveryDate, createdAt, updatedAt
```

---

## 🌐 Deployment

Both apps are configured for **Vercel** deployment (`.vercel/` config present in each folder).

- Backend: Deploy as a Node.js serverless function on Vercel
- Frontend: Deploy as a Next.js app on Vercel

---

## 📄 License

ISC
