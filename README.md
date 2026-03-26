<div align="center">
  <img src="https://img.shields.io/badge/Buyer-ForeSight-0052CC?style=for-the-badge" alt="BuyerForeSight Logo" />
  <h1>🚀 User Management REST API</h1>
  
  <p>
    <b>A highly scalable, production-grade RESTful service architecture.</b>
  </p>

  <!-- Badges -->
  <img src="https://img.shields.io/badge/Node.js-339933?style=flat-square&logo=nodedotjs&logoColor=white" alt="Node JS" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=flat-square&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/SQLite-003B57?style=flat-square&logo=sqlite&logoColor=white" alt="SQLite" />
  <img src="https://img.shields.io/badge/Zod-3068B7?style=flat-square&logo=zod&logoColor=white" alt="Zod" />
</div>

<hr/>

## 🎯 Project Overview
This repository contains a backend assessment submission crafted with enterprise architectural patterns. The source code is specifically organized as a modular API service within the `backend/` directory, anticipating future full-stack integration and UI expansions.

<br/>

## ✨ Key Features
| Feature | Details |
| :--- | :--- |
| 🛡️ **Robust Validation** | Built-in **Zod** schema validations reject malformed payloads instantly. |
| 🗄️ **Database Integration** | Implements **SQLite** via robust async operations instead of plain fragile JSON files. |
| 🚦 **Security & Logging** | Includes **Helmet.js** for HTTP header protection and **Morgan** for detailed traffic logging. |
| 🔍 **Advanced Filtering** | Complete query handling across `?search`, `?sort`, `?order` alongside fully integrated Pagination logic. |

<br/>

## 📂 Local Execution instructions
To run the server, you must navigate into the **`backend`** directory where the API logic is neatly contained:

```bash
cd backend
npm install
npm run dev
```

> **Note**: The API seamlessly boots on `http://localhost:3000`. The database `.sqlite` file will automatically self-generate upon the engine's first initialization, assembling the necessary `users` table schema safely.

<br/>

## 🌐 Complete Endpoints Reference

### 🟢 `GET /users`
Retrieves a paginated timeline of users.
- **Optional Queries:** `?search=john&sort=name&order=asc&page=1&limit=10`

### 🔵 `GET /users/:id`
Fetches a specific user profile by their relational ID.

### 🟡 `POST /users`
Registers a brand new user into the system. Needs strict validation.
- **Payload:** `{ "name": "Johnny", "email": "johnny@example.com" }`

### 🟠 `PUT /users/:id`
Selectively updates user data properties dynamically.

### 🔴 `DELETE /users/:id`
Eradicates a user completely from the target database.

---
<div align="center">
  <i>Developed specifically for the <b>Backend Engineering Assessment</b></i>
</div>
