# 💬 Sara7a — Messaging & User Platform (Node.js)

A RESTful backend API for a messaging and user management platform built with **Node.js**, **Express**, **MongoDB**, and **Redis**. The platform supports user authentication, email notifications, messaging, file uploads, and session caching.

---

## 🚀 Tech Stack

| Technology         | Purpose                         |
| ------------------ | ------------------------------- |
| Node.js            | Runtime environment             |
| Express 5          | Web framework                   |
| MongoDB + Mongoose | Database & ODM                  |
| Redis              | Caching & session management    |
| JWT                | Authentication                  |
| Bcrypt             | Password hashing                |
| Joi                | Request validation              |
| Nodemailer         | Email notifications             |
| Multer             | File uploads (profile images)   |
| Dotenv             | Environment variable management |

---

## 📁 Project Structure

```
sara7a/
├── src/
│   ├── main.js                    # Entry point
│   ├── app.controller.js          # Root app router
│   ├── common/
│   │   ├── Email/
│   │   │   └── sendEmail.js       # Nodemailer email utility
│   │   ├── middleware/
│   │   │   ├── auth.js            # JWT authentication middleware
│   │   │   └── multer.js          # File upload configuration
│   │   └── utilitis/
│   │       └── validation.js      # Shared Joi validation helpers
│   ├── database/
│   │   ├── connection.js          # MongoDB connection
│   │   └── redis.connection.js    # Redis connection
│   ├── models/
│   │   ├── user.model.js          # User schema
│   │   └── message.model.js       # Message schema
│   └── modules/
│       ├── auth/                  # Register, login, logout
│       ├── user/                  # User profile management
│       └── message/               # Messaging between users
└── uploads/                       # Uploaded profile images
```

---

## ⚙️ Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- [MongoDB](https://www.mongodb.com/) (local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas))
- [Redis](https://redis.io/) (local or [Redis Cloud](https://redis.com/redis-enterprise-cloud/overview/))

---

## 🛠️ Installation

**1. Clone the repository**

```bash
git clone https://github.com/your-username/sara7a.git
cd sara7a
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure environment variables**

Create a `.env` file in the root of the project:

```env
PORT=3000

# MongoDB
MONGO_URI=mongodb://localhost:27017/sara7a

# JWT
JWT_SECRET=your_jwt_secret_key
JWT_EXPIRES_IN=7d

# Redis
REDIS_URL=redis://localhost:6379

# Email (Nodemailer)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_email_password
```

**4. Start the development server**

```bash
npm run start:dev
```

The server will start with Node's built-in `--watch` flag and auto-restart on any file changes.

---

## 🔌 API Modules

### 🔐 Auth

| Method | Endpoint             | Description                   |
| ------ | -------------------- | ----------------------------- |
| POST   | `/api/auth/register` | Register a new user           |
| POST   | `/api/auth/login`    | Login and receive JWT token   |
| POST   | `/api/auth/logout`   | Logout and invalidate session |

### 👤 User

| Method | Endpoint            | Description                        |
| ------ | ------------------- | ---------------------------------- |
| GET    | `/api/user/profile` | Get current user profile           |
| PUT    | `/api/user/profile` | Update profile (with image upload) |
| DELETE | `/api/user/:id`     | Delete a user account              |

### 💬 Message

| Method | Endpoint           | Description            |
| ------ | ------------------ | ---------------------- |
| GET    | `/api/message`     | Get all messages       |
| GET    | `/api/message/:id` | Get a specific message |
| POST   | `/api/message`     | Send a new message     |
| DELETE | `/api/message/:id` | Delete a message       |

---

## 🔒 Authentication

This API uses **JWT (JSON Web Tokens)**. After a successful login, include the token in the `Authorization` header for all protected routes:

```
Authorization: Bearer <your_token>
```

---

## 📧 Email Notifications

The platform uses **Nodemailer** to send transactional emails (e.g. welcome emails, password resets). Configure your SMTP credentials in the `.env` file before use.

---

## 🗄️ Caching with Redis

**Redis** is used for caching and session management to improve performance. Make sure your Redis instance is running before starting the server.

---

## 📂 File Uploads

Profile images are uploaded via `multipart/form-data` and stored locally in the `uploads/` folder. Supported formats include `.png` and `.jpg`.

---

## 🗃️ Data Models

| Model     | Description                                   |
| --------- | --------------------------------------------- |
| `User`    | Stores user accounts, roles, and profile info |
| `Message` | Stores messages exchanged between users       |

---

## 📜 Scripts

| Script      | Command             | Description                                     |
| ----------- | ------------------- | ----------------------------------------------- |
| Development | `npm run start:dev` | Start with Node's `--watch` flag (auto-restart) |

---

## 🤝 Contributing

1. Fork the repository
2. Create a new branch: `git checkout -b feature/your-feature`
3. Commit your changes: `git commit -m "Add your feature"`
4. Push to the branch: `git push origin feature/your-feature`
5. Open a Pull Request

---

## 📄 License

This project is licensed under the **ISC License**.
