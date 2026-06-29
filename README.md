# 🚚 LogiTrack API v1.0.0-final

LogiTrack is a secure, high-performance backend API built for managing and tracking global shipments. It provides robust user authentication, role-based access control, shipment management, and real-time status tracking.

## 🛠 Tech Stack

| Component | Technology | Version / Details |
|-----------|------------|-------------------|
| Runtime | Node.js | >=14.0.0 |
| Framework | Express | ^4.17.1 |
| Database | MongoDB (via Mongoose) | ^5.10.0 (Mongoose) |
| Authentication | JSON Web Tokens (JWT) | ^8.5.1 (jsonwebtoken) |
| Password Hashing | bcrypt | ^5.1.0 |
| Validation | Joi | ^17.13.0 |

---

## 🏛 Architecture Diagram

```
           +---------------------------------------------+
           |                 HTTP Requests               |
           +----------------------+----------------------+
                                  |
                                  v
           +----------------------+----------------------+
           |                Express Router               |
           +----------------------+----------------------+
                                  |
            [Authentication & Joi Validation Middlewares]
                                  v
           +----------------------+----------------------+
           |                  Controllers                |
           +----------------------+----------------------+
                                  |
                                  v
           +----------------------+----------------------+
           |                   Services                  |
           +----------------------+----------------------+
                                  |
                                  v
           +----------------------+----------------------+
           |                    Models                   |
           +----------------------+----------------------+
                                  |
                                  v
           +----------------------+----------------------+
           |                   MongoDB                   |
           +---------------------------------------------+
```

---

## 🚀 Quick Start

Follow these steps to set up and run the application locally:

### 1. Clone & Install Dependencies
Clone the repository and run:
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.example` to `.env` and fill in the values:
```bash
cp .env.example .env
```

### 3. Start the Application
Run the development server (runs with `nodemon`):
```bash
npm run dev
```
For production environment, run:
```bash
npm start
```

---

## 🔑 Environment Variables

| Variable Name | Example Value | Required | Description |
|---------------|---------------|----------|-------------|
| `PORT` | `3000` | No (Default: 3000) | The port where the application server will listen. |
| `DATABASE_URL`| `mongodb://127.0.0.1:27017/logitrack` | Yes | Connection string for MongoDB database instance. |
| `JWT_SECRET` | `your_jwt_secret_key` | Yes | Cryptographic secret key used to sign and verify JSON Web Tokens. |

---

## 📝 API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint | Auth Required | Description |
|--------|----------|---------------|-------------|
| POST | `/register` | No | Registers a new user account with secure bcrypt password hashing. |
| POST | `/login` | No | Authenticates credentials and returns a signed JWT. |
| GET | `/profile` | Yes | Retrieves profile details of the authenticated user. |
| GET | `/shipments` | Yes | Lists shipments belonging to the authenticated user. |
| GET | `/shipments/:id` | Yes | Retrieves details of a specific shipment (Owner or Admin only). |
| POST | `/shipments` | Yes | Creates a new shipment with validated schema details. |
| PATCH | `/shipments/:id/status` | Yes | Updates the status of a shipment (Status 'delivered' requires Admin role). |
| DELETE | `/shipments/:id` | Yes | Deletes a shipment from the database (Owner or Admin only). |
| GET | `/status` | No | Retrieves diagnostic metrics of the server platform. |
| GET | `/ping` | No | Health check ping endpoint. |
