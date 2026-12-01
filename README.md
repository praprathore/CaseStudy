# File Manager API

A REST API for managing personal file uploads, built with Express, SQLite and JWT authentication. It has a simple HTML/CSS/JS frontend. Each user can only see and modify their own files.

## Features

- Register, login and logout (logout revokes the token on the server)
- Upload, list, download, update and delete files
- Search, filter and sort the file list using query parameters
- Per-user file isolation
- Basic frontend with login, register and dashboard pages

## Tech Stack

- Node.js, Express 5
- SQLite (`better-sqlite3`)
- `jsonwebtoken`, `bcryptjs`, `express-rate-limit`
- `multer` for file uploads
- Jest and Supertest for testing
- Vanilla HTML, CSS and JavaScript

## Project Structure

    CaseStudy/
    ├── config/
    │   └── db.js                  # SQLite connection and table setup
    ├── controllers/
    │   ├── authController.js
    │   ├── fileController.js
    │   └── viewController.js
    ├── middleware/
    │   └── authMiddleware.js      # JWT verification and revoked token check
    ├── models/
    │   ├── user.js
    │   ├── file.js
    │   └── revokedToken.js
    ├── routes/
    │   ├── authRoutes.js
    │   ├── fileRoutes.js
    │   └── viewRoutes.js
    ├── utils/
    │   ├── authHelpers.js         # Token generation, credential validation
    │   └── fileHelpers.js         # Allowed types, filename and path helpers
    ├── views/                     # login, register, dashboard (HTML)
    ├── public/
    │   ├── css/
    │   └── js/
    ├── tests/
    │   └── auth.test.js
    ├── data/                      # SQLite database (app.db)
    ├── uploads/                   # Uploaded files
    ├── .env
    ├── .gitignore
    ├── package.json
    └── server.js

## Getting Started

**Requirements:** Node.js 20 or higher

1. Install dependencies: `npm install`
2. Create a `.env` file in the project root:

        PORT=5000
        DB_PATH=./data/app.db
        JWT_SECRET=your_secret_here
        JWT_EXPIRES_IN=30m
        MAX_FILE_SIZE_MB=5

3. Start the server: `npm start` (or `npm run dev` for auto-reload)
4. Open `http://localhost:5000`

## API Endpoints

### Auth

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Create an account |
| POST | `/api/auth/login` | Log in and get a token (limited to 10 requests per 15 min) |
| POST | `/api/auth/logout` | Revoke the current token |

### Files

All file routes need the header `Authorization: Bearer <token>`.

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/files` | Upload a file (`multipart/form-data`, field name `file`) |
| GET | `/api/files` | List your files |
| GET | `/api/files/:id/download` | Download a file |
| PUT | `/api/files/:id` | Rename a file or replace its content |
| DELETE | `/api/files/:id` | Delete a file |

**Query params for `GET /api/files`:** `search`, `type`, `sort` (`name`, `size`, `type`, `uploaded`) and `order` (`asc`, `desc`)

**Upload rules:** Maximum size is 5 MB. Allowed types are png, jpg, gif, webp, pdf, txt, csv, docx and xlsx.

### Pages

`/` redirects to `/login`. The other pages are `/login`, `/register` and `/dashboard`.

## Security Notes

- Passwords are hashed with bcrypt.
- JWTs use HS256 and are checked against a revoked-token table on every request.
- Queries use prepared statements, and every file query checks the owner.
- Files are saved under random UUID names, and only whitelisted MIME types are accepted.
- Auth runs before Multer, so unauthenticated requests never write to disk.

## Testing

Run `npm test`.

The tests in `tests/auth.test.js` cover the upload endpoint. They check auth failures, valid uploads, file type and size limits, and bad field names. Test files and users are removed afterwards.
