# DesignDock — Backend (Authentication module)

This folder contains the authentication module for the DesignDock MERN app.

## Features
- User registration: `POST /api/auth/register`
- User login: `POST /api/auth/login`
- Protected profile: `GET /api/auth/profile` (requires `Authorization: Bearer <token>` header)
- Passwords stored hashed with bcrypt
- JWT-based authentication
- CORS enabled for frontend communication

## Quick start (local)

1. Install dependencies:
   ```bash
   cd server
   npm install
   ```

2. Create `.env` from `.env.sample` and update values (MongoDB URI, JWT secret).

3. Start server:
   ```bash
   npm run dev
   # or
   npm start
   ```

## API examples

### Register
`POST /api/auth/register`
Body JSON:
```json
{ "email": "you@example.com", "password": "yourpassword" }
```
Response: `{ message, user: { id, email }, token }`

### Login
`POST /api/auth/login`
Body JSON:
```json
{ "email": "you@example.com", "password": "yourpassword" }
```
Response: `{ message, token, user: { id, email } }`

### Profile (protected)
`GET /api/auth/profile`
Header:
```
Authorization: Bearer <token>
```

## Frontend integration notes (minimal changes)

- Recommended: add `REACT_APP_API_URL` to your client's environment or set `"proxy": "http://localhost:5000"` inside `client/package.json`.
- Example `fetch` call to login:
  ```js
  // src/services/auth.js (example)
  const API = process.env.REACT_APP_API_URL || '';

  export async function login(email, password) {
    const res = await fetch(API + '/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    return res.json();
  }
  ```
- Store `token` returned by the API (e.g., localStorage) and include it on protected requests:
  ```js
  const token = localStorage.getItem('token');
  fetch(API + '/api/auth/profile', {
    headers: { 'Authorization': `Bearer ${token}` }
  });
  ```

## Structure
- `routes/` — Express routes
- `controllers/` — Request handlers
- `models/` — Mongoose models
- `middleware/` — Auth middleware
- `config/` — DB connection helper

## Future
- Add refresh tokens, email verification, password reset endpoints.
