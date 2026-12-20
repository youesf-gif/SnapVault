# SnapVault Backend API

A secure, production-hardened RESTful backend for photo and album management built with **Express 5**, **MongoDB/Mongoose**, **Zod**, **JWT**, **Multer**, and **ImageKit**. SnapVault follows a clean layered ESM architecture with magic-byte file verification, orphan-file rollback, and full cloud/database cascade deletion.

---

## Key Features

- **Layered ESM Architecture:** Clean `Route → DTO → Controller → Service → Repository` separation across `auth`, `user`, `album`, and `photo` modules.
- **Authentication & OTP Verification:** Registration with `bcrypt` password hashing (cost `12`), 6-digit email OTP verification via `nodemailer` with a MongoDB `Date`-based TTL index, and `JWT` authentication (`30m` expiration).
- **Secure Media Upload Pipeline:** `multer` (`memoryStorage`, `5 MB` limit, `1` file per request, `image/jpeg`, `image/png`, `image/webp` allowlist) paired with `file-type` magic-byte buffer validation and **ImageKit** cloud storage.
- **Data Consistency & Cloud Lifecycle:**
  - **Orphan-file rollback:** Automatically deletes the uploaded ImageKit file if `Photo.create(...)` fails.
  - **Cascade deletion:** Deleting an album (`DELETE /api/album/:albumId`) or a user account (`DELETE /api/user/me`) deletes all associated ImageKit files (`Promise.all`) before removing MongoDB `Photo`, `Album`, and `User` records.
- **Strict Zod Validation (Express 5 Safe):** Validates `body`, `params`, and `query` via `safeParse`, storing sanitized query parameters on `req.validatedQuery` without mutating Express 5's read-only `req.query` getter, and escapes regex metacharacters on search queries.
- **Production Hardening:** `helmet` security headers, origin-restricted `cors` (`FRONTEND_URL`, `credentials: true`), `express-rate-limit` (`globalLimiter` and `authLimiter`), `app.set("trust proxy", 1)` for reverse proxies/Nginx, `MulterError` → `400` mapping, and masked `500` error messages in production.

---

## Tech Stack

- **Runtime & Framework:** Node.js (ESM), Express `^5.3.0`
- **Database:** MongoDB, Mongoose `^9.13.4`
- **Validation:** Zod `^4.6.7`
- **Auth & Security:** `jsonwebtoken`, `bcrypt`, `helmet`, `cors`, `express-rate-limit`
- **Media & Email:** `multer`, `file-type`, `@imagekit/nodejs`, `nodemailer`
- **Config & Tooling:** `dotenv`, `cross-env`

---

## Project Structure

```text
SnapVault/
├── .env.example
├── package.json
└── src/
    ├── server.js
    ├── app/
    │   ├── auth/          # auth.route.js, auth.dto.js, auth.controller.js, auth.service.js, auth.repository.js
    │   ├── user/          # user.route.js, user.dto.js, user.controller.js, user.service.js, user.repository.js
    │   ├── album/         # album.route.js, album.dto.js, album.controller.js, album.service.js, album.repository.js
    │   └── photo/         # photo.route.js, photo.dto.js, photo.controller.js, photo.service.js, photo.repository.js
    ├── common/
    │   ├── config/
    │   │   └── config.js
    │   ├── db/
    │   │   ├── connection.js
    │   │   └── models/    # User.js, OTP.js, Album.js, Photo.js
    │   └── utils/
    │       ├── error/     # error.js, globalErrorHandler.js
    │       ├── imageKit/  # imageKit.js
    │       ├── multer/    # multer.js
    │       ├── nodemailer/# nodemailer.js
    │       ├── password/  # hashPassword.js
    │       ├── token/     # generateToken.js, verifyToken.js
    │       └── generateOTP.js
    └── middleware/
        ├── auth.middleware.js
        ├── fileValidation.middleware.js
        ├── rateLimiter.middleware.js
        └── validation.middleware.js
```

---

## Getting Started

### Prerequisites

- **Node.js** (v18+ or v20+ LTS)
- **MongoDB** (local instance or MongoDB Atlas)
- **ImageKit** account (Public Key, Private Key, URL Endpoint)
- **SMTP credentials** (e.g., Gmail address and App Password for Nodemailer)

### Installation & Running

```bash
# 1. Install dependencies
npm install

# 2. Configure environment variables (copy .env.example to .env.development or .env)
cp .env.example .env.development

# 3. Run in development mode (with file watching)
npm run dev

# 4. Run in production mode
npm start
```

### Environment Variables

All variables below are validated at startup in `src/common/config/config.js` (loaded from `.env.${NODE_ENV}` with a `.env` fallback):

| Variable | Description | Example |
|---|---|---|
| `PORT` | HTTP server port | `3000` |
| `DB_URL` | MongoDB connection URI | `mongodb://localhost:27017` |
| `DB_NAME` | MongoDB database name | `snapvault` |
| `EMAIL_USER` | SMTP / Gmail sender address | `you@example.com` |
| `EMAIL_PASS` | SMTP / Gmail app password | `your-app-password` |
| `JWT_SECRET` | Secret key used to sign and verify JWTs | `your-strong-jwt-secret` |
| `IMAGEKIT_PUBLIC_KEY` | ImageKit public API key | `public_xxx` |
| `IMAGEKIT_PRIVATE_KEY` | ImageKit private API key | `private_xxx` |
| `IMAGEKIT_URL_ENDPOINT` | ImageKit delivery URL endpoint | `https://ik.imagekit.io/your_id` |
| `FRONTEND_URL` | Allowed CORS origin for frontend app | `http://localhost:5173` |

---

## API Endpoints Reference

- **Authentication:** Protected routes require `Authorization: Bearer <token>`.
- **Rate Limits:** All `/api/*` routes are protected by `globalLimiter` (`100` requests / `15` min). All `/api/auth/*` routes additionally enforce `authLimiter` (`5` requests / `15` min).
- **Photo Uploads:** `POST /api/album/:albumId/photos/` expects `multipart/form-data` with the image in the `file` field (`jpeg`, `png`, or `webp`, max `5 MB`).
- **Error Format:** Validation errors return `400` with `{ "message": "Validation failed", "error": [...] }`. Application errors return `{ "message": "..." }` (masked as `"Internal server error"` for `500` in production).

| Method | Path | Auth | Rate Limit | Description |
|---|---|---|---|---|
| `GET` | `/` | No | None | Health check |
| `POST` | `/api/auth/` | No | `globalLimiter` + `authLimiter` | Register a new user and send verification OTP |
| `POST` | `/api/auth/verify-account` | No | `globalLimiter` + `authLimiter` | Verify user account with email and 6-digit OTP |
| `POST` | `/api/auth/resend-otp` | No | `globalLimiter` + `authLimiter` | Resend verification OTP to user email |
| `POST` | `/api/auth/login` | No | `globalLimiter` + `authLimiter` | Authenticate verified user and return JWT |
| `GET` | `/api/user/me` | Yes | `globalLimiter` | Get authenticated user's profile |
| `PATCH` | `/api/user/me` | Yes | `globalLimiter` | Update authenticated user's `userName` or `email` |
| `PATCH` | `/api/user/password` | Yes | `globalLimiter` | Change authenticated user's password |
| `DELETE` | `/api/user/me` | Yes | `globalLimiter` | Soft-delete user and cascade-delete albums & photos |
| `POST` | `/api/album/` | Yes | `globalLimiter` | Create a new album |
| `GET` | `/api/album/` | Yes | `globalLimiter` | List user's albums (supports `page`, `limit`, `search`) |
| `GET` | `/api/album/:albumId` | Yes | `globalLimiter` | Get a single owned album by ID |
| `PATCH` | `/api/album/:albumId` | Yes | `globalLimiter` | Update an owned album (`title`, `description`) |
| `DELETE` | `/api/album/:albumId` | Yes | `globalLimiter` | Delete an owned album and cascade-delete its photos |
| `POST` | `/api/album/:albumId/photos/` | Yes | `globalLimiter` | Upload a photo (`file`) into an owned album |
| `GET` | `/api/album/:albumId/photos/` | Yes | `globalLimiter` | List photos in an owned album (`page`, `limit`, `search`) |
| `GET` | `/api/photo/:photoId` | Yes | `globalLimiter` | Get a single owned photo by ID |
| `PATCH` | `/api/photo/:photoId` | Yes | `globalLimiter` | Update an owned photo's metadata (`title`, `description`) |
| `DELETE` | `/api/photo/:photoId` | Yes | `globalLimiter` | Delete an owned photo from ImageKit and MongoDB |

---

## Roadmap

- Frontend client integration (React/Vite via `FRONTEND_URL`)
- Safe photo file replacement endpoint (`PUT /api/photo/:photoId/file`)
- Refresh token rotation & automated integration test suite
- Docker + Nginx production deployment configuration
