# 💰 Expense Tracker

A full-stack expense tracking application that helps users manage their expenses, create groups, split bills, and track spending activities with friends and family.

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Prerequisites](#prerequisites)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Configuration](#configuration)
- [Running the Project](#running-the-project)
- [Database Setup](#database-setup)
- [API Endpoints](#api-endpoints)
- [Contributing](#contributing)

## ✨ Features

- 🔐 User authentication (Register/Login)
- 👥 Create and manage expense groups
- 💸 Track individual and group expenses
- 📊 Split expenses among group members
- 💬 Comment on expenses
- 📱 Activity tracking and notifications
- 📎 File upload support for expense receipts
- 👤 User profile management
- 📧 Email invitations for group members

## 🛠️ Tech Stack

### Frontend

- **React 19** - UI library
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **React Router DOM** - Routing
- **TailwindCSS** - Styling
- **DaisyUI** - UI components
- **Axios** - HTTP client
- **React Hook Form** - Form management
- **Zod** - Schema validation
- **Day.js** - Date manipulation
- **Radix UI** - Accessible components

### Backend

- **Node.js** - Runtime environment
- **Express** - Web framework
- **TypeScript** - Type safety
- **Prisma** - ORM
- **MongoDB** - Database
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Multer** - File uploads
- **Nodemailer** - Email service

## 📦 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (v18 or higher) - [Download](https://nodejs.org/)
- **npm** or **yarn** - Comes with Node.js
- **MongoDB Atlas Account** - [Sign up](https://www.mongodb.com/cloud/atlas) (or local MongoDB instance)
- **Git** - [Download](https://git-scm.com/)

## 📁 Project Structure

```
expense-tracker/
├── backend/                 # Backend application
│   ├── prisma/             # Prisma schema and migrations
│   │   └── schema.prisma   # Database schema
│   ├── src/                # Source code
│   ├── uploads/            # Uploaded files
│   ├── .env                # Environment variables (create this)
│   ├── .env.example        # Environment variables template
│   ├── package.json        # Backend dependencies
│   └── tsconfig.json       # TypeScript configuration
│
├── frontend/               # Frontend application
│   ├── public/            # Static assets
│   ├── src/               # Source code
│   ├── package.json       # Frontend dependencies
│   ├── vite.config.ts     # Vite configuration
│   └── tsconfig.json      # TypeScript configuration
│
└── README.md              # This file
```

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd expense-tracker
```

### 2. Install Backend Dependencies

```bash
cd backend
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## ⚙️ Configuration

### Backend Configuration

1. Navigate to the `backend` directory:

   ```bash
   cd backend
   ```

2. Create a `.env` file by copying the example:

   ```bash
   copy .env.example .env
   ```

3. Update the `.env` file with your configuration:

   ```env
   # Database
   DATABASE_URL="mongodb+srv://<username>:<password>@<cluster>.mongodb.net/expense_tracker?retryWrites=true&w=majority"

   # JWT Secret (use a strong random string)
   JWT_SECRET="your_super_secret_jwt_key_here"

   # Server Port
   PORT=4000
   ```

   **Important Notes:**

   - Replace `<username>`, `<password>`, and `<cluster>` with your MongoDB Atlas credentials
   - Generate a strong JWT secret (you can use: `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`)

### Frontend Configuration

The frontend is configured to connect to the backend API. If you need to change the API URL:

1. Navigate to `frontend/src` and locate the API configuration file
2. Update the base URL to match your backend server (default: `http://localhost:4000`)

## 🗄️ Database Setup

### 1. Generate Prisma Client

```bash
cd backend
npm run prisma:generate
```

### 2. Push Schema to Database

```bash
npx prisma db push
```

This will create all the necessary collections in your MongoDB database.

### 3. (Optional) View Database with Prisma Studio

```bash
npx prisma studio
```

This opens a GUI at `http://localhost:5555` to view and edit your database.

## 🏃 Running the Project

You need to run both the backend and frontend servers simultaneously.

### Option 1: Run in Separate Terminals

**Terminal 1 - Backend:**

```bash
cd backend
npm run dev
```

The backend server will start at `http://localhost:4000`

**Terminal 2 - Frontend:**

```bash
cd frontend
npm run dev
```

The frontend will start at `http://localhost:5173` (or another port if 5173 is busy)

### Option 2: Production Build

**Backend:**

```bash
cd backend
npm run build
npm start
```

**Frontend:**

```bash
cd frontend
npm run build
npm run preview
```

## 📝 Available Scripts

### Backend Scripts

| Script                    | Description                              |
| ------------------------- | ---------------------------------------- |
| `npm run dev`             | Start development server with hot reload |
| `npm run build`           | Build TypeScript to JavaScript           |
| `npm start`               | Run production server                    |
| `npm run prisma:generate` | Generate Prisma Client                   |

### Frontend Scripts

| Script            | Description                   |
| ----------------- | ----------------------------- |
| `npm run dev`     | Start Vite development server |
| `npm run build`   | Build for production          |
| `npm run preview` | Preview production build      |
| `npm run lint`    | Run ESLint                    |

## 🔌 API Endpoints

The backend provides RESTful API endpoints for:

- **Authentication**: `/api/auth/*`
  - Register, Login, JWT verification
- **Users**: `/api/users/*`
  - User profile management
- **Groups**: `/api/groups/*`
  - Create, read, update, delete groups
  - Manage group members
- **Expenses**: `/api/expenses/*`
  - Create, read, update, delete expenses
  - File upload for receipts
- **Activities**: `/api/activities/*`
  - Track user and group activities
- **Invites**: `/api/invites/*`
  - Send and manage group invitations

## 🔧 Troubleshooting

### Common Issues

1. **Port already in use**

   - Change the `PORT` in backend `.env` file
   - Or kill the process using the port

2. **Database connection error**

   - Verify your MongoDB connection string
   - Ensure your IP is whitelisted in MongoDB Atlas
   - Check if database user has proper permissions

3. **Prisma Client not generated**

   - Run `npm run prisma:generate` in the backend directory

4. **Module not found errors**
   - Delete `node_modules` and `package-lock.json`
   - Run `npm install` again

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the ISC License.

## 👨‍💻 Author

**Paras Devaliya**

---

## 🎯 Quick Start Summary

```bash
# 1. Clone and install
git clone <repo-url>
cd expense-tracker

# 2. Setup backend
cd backend
npm install
copy .env.example .env
# Edit .env with your MongoDB credentials
npm run prisma:generate
npx prisma db push
npm run dev

# 3. Setup frontend (in new terminal)
cd frontend
npm install
npm run dev

# 4. Open browser
# Frontend: http://localhost:5173
# Backend: http://localhost:4000
```

**Happy Expense Tracking! 💰✨**
