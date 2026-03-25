# User Management REST API

A highly professional, production-ready REST API for user management. Designed considering industry best practices for a Backend Engineering Assessment.

## Features
- **Express.js Framework**: Built on robust Express logic.
- **SQLite Database**: Actual normalized database usage instead of plain JSON array for reliable concurrent interactions.
- **Input Validation**: `zod` schema validator ensures invalid payloads never hit the database.
- **Advanced Querying**: Search (by name/email), Sort (by any column, asc/desc), and Paginated Results directly built into the queries.
- **Global Error Handling**: Failsafes built-in to prevent API crashes and predictable error JSON responses (`http-status-codes`).
- **Standardized API Responses**: Clear success vs. fail structures (`{ success, message, data }`).

## Architecture & Code Structure
Developed with a scalable MVC (Model-View-Controller) architecture, preventing monolith hell:
- `src/controllers`: Handles requests and forwards data logic.
- `src/models`: Database interaction logic separated from API flow.
- `src/routes`: Express router management.
- `src/middlewares`: Security (`helmet`), logging (`morgan`), validation, exception trapping.

## Setup & Running Locally

1. Install Dependencies
\`\`\`bash
npm install
\`\`\`

2. Environment Variables
Ensure a `.env` exists in the root:
\`\`\`env
PORT=3000
DB_PATH=./database.sqlite
\`\`\`

3. Run Development Server
\`\`\`bash
npm run dev
\`\`\`
Or production:
\`\`\`bash
npm start
\`\`\`
*(The database file `database.sqlite` will be auto-generated with the table structures).*

## Endpoints Summary
- **\`GET /users\`** 
  - Filters: `?search=joe&sort=name&order=asc&page=1&limit=10`
- **\`GET /users/:id\`** - Fetch one user.
- **\`POST /users\`** - Create a user `{ name: "...", email: "..." }`.
- **\`PUT /users/:id\`** - Update a user fully or partially.
- **\`DELETE /users/:id\`** - Perform user deletion.
