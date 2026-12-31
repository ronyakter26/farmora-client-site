# 🌱 Farmora – Agricultural Marketplace

**Farmora** is a full-stack agricultural marketplace platform designed to connect farmers, agricultural operators, and customers in one place. Customers can explore fresh agricultural products, purchase crop batches, place orders, and make online payments.

The platform also provides dedicated dashboards for Users, Operators, and Admins to manage marketplace activities efficiently.

## 🌐 Live Demo

- **Live Website:** https://farmora-client-site.vercel.app
- **Backend API:** https://farmora-server-site.vercel.app
- **GitHub Repository (Client):** https://github.com/ronyakter26/farmora-client-site
- **GitHub Repository (Server):** https://github.com/ronyakter26/farmora-server-site

## ✨ Key Features

### 🔐 Authentication
- Email and password registration and login.
- Google authentication.
- Secure session management with BetterAuth.
- Role-based access control.
- Protected dashboard routes.

### 🛍️ User Features
- Browse available crops and agricultural batches.
- View detailed crop and batch information.
- Search and explore agricultural products.
- Place orders for available crop batches.
- View personal orders and order details.
- Track order and payment status.
- Online payment integration using SSLCommerz Sandbox.
- AI-powered agricultural assistance.

### 👨‍🌾 Operator Features
- Dedicated operator dashboard.
- Create and manage crop batches.
- Update batch information and availability.
- Manage customer orders.
- Monitor available and sold quantities.
- Operator verification status.

### 🛡️ Admin Features
- Dedicated admin dashboard.
- Manage registered users.
- Manage and verify operators.
- Manage agricultural crops.
- Manage crop batches.
- Monitor orders and payments.

### 🤖 AI Assistant
- Gemini AI integration.
- AI-powered agricultural information and assistance.
- Secure server-side AI API integration.

### 💳 Payment System
- SSLCommerz Sandbox integration.
- Online payment processing.
- Payment success, failure, and cancellation handling.
- Transaction and payment status management.

## 🧰 Technology Stack

### Frontend
- Next.js 16
- React
- TypeScript
- Tailwind CSS
- BetterAuth

### Backend
- Node.js
- Express.js
- TypeScript
- MongoDB
- Mongoose
- BetterAuth
- JWT

### Third-Party Services
- Google OAuth
- Google Gemini AI
- SSLCommerz Sandbox
- MongoDB Atlas
- Vercel

## 📦 Important Packages

- `next`
- `react`
- `react-dom`
- `typescript`
- `better-auth`
- `mongodb`
- `@better-auth/mongo-adapter`

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/ronyakter26/farmora-client-site.git
```

### 2. Navigate to the Project Directory

```bash
cd farmora-client-site
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_DB_URL=your_mongodb_connection_string

BETTER_AUTH_GOOGLE_CLIENT_ID=your_google_client_id
BETTER_AUTH_GOOGLE_SECRET=your_google_client_secret

BETTER_AUTH_URL=http://localhost:3000

NEXT_PUBLIC_API_URL=http://localhost:5000
```

Replace the placeholder values with your own credentials. Never expose secret keys or commit environment files to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 6. Build for Production

```bash
npm run build
```

## 🔑 Demo Credentials

**Admin Account**

- Email: [Add admin email]
- Password: [Add admin password]

*For security, use dedicated demo credentials rather than sharing a personal account password.*

## 🗄️ Database Collections

The backend uses MongoDB with five main business collections:

1. `users`
2. `crops`
3. `batches`
4. `orders`
5. `payments`

## 🚀 Deployment

Farmora is deployed using Vercel.

- Frontend: Vercel
- Backend: Vercel
- Database: MongoDB Atlas

## 👨‍💻 Developer

**Rony Akter**

- GitHub: [ronyakter26](https://github.com/ronyakter26)

---

⭐ **Farmora – Connecting Farmers and Customers Through Technology.** 🌱