# CinemaForAll

CinemaForAll is a React + Vite frontend with an Express + MongoDB backend. The working features in this package are movie browsing (demo catalogue), account registration/login, protected group creation/joining, group listing/details, and saving group preferences. Movie voting in the current Movies screen is browser-local; ticket booking, payments, live showtimes, notifications, and persistent server-side voting are not implemented.

## Requirements

- Node.js 20.19+ or 22.12+ (Node 22.16+ recommended)
- npm 10+
- MongoDB Atlas or a local MongoDB instance

## 1. Configure the backend

```bash
cd server
cp .env.example .env
```

Edit `server/.env` and set:

- `MONGO_URI`: your MongoDB connection string, including a database name
- `JWT_SECRET`: a unique random secret with at least 32 characters
- `CLIENT_URL`: the frontend origin. Multiple origins can be comma-separated.
- `PORT`: optional; defaults to `5001`

Install and start:

```bash
npm install
npm run dev
```

The API health check is `http://localhost:5001/api/health`. Ensure your Atlas Network Access rules permit the machine/server IP and that the database user has read/write access. If your OS DNS resolver cannot resolve Atlas SRV records, optionally set `DNS_SERVERS=8.8.8.8,8.8.4.4`; do not set it unless needed.

## 2. Configure the frontend

In another terminal:

```bash
cd client
cp .env.example .env
npm install
npm run dev
```

Open the Vite URL shown in the terminal (normally `http://localhost:5173`). `VITE_API_URL` must point to the backend API base, normally `http://localhost:5001/api`. For production, set it to your deployed backend URL ending in `/api`, and set backend `CLIENT_URL` to the deployed frontend origin. Rebuild/redeploy the frontend after changing Vite environment variables.

## API endpoints

| Method | Endpoint | Auth | Purpose |
|---|---|---:|---|
| GET | `/api/health` | No | Health check |
| POST | `/api/auth/register` | No | Register account |
| POST | `/api/auth/login` | No | Login |
| GET | `/api/auth/me` | Yes | Current user |
| GET | `/api/users/me` | Yes | User profile |
| GET | `/api/movies` | No | Demo movie catalogue |
| GET | `/api/movies/:movieId` | No | Movie details |
| POST | `/api/groups` | Yes | Create group |
| GET | `/api/groups/my-groups` | Yes | List groups for current user |
| POST | `/api/groups/join` | Yes | Join by invitation code |
| GET | `/api/groups/:groupId` | Yes | Group details |
| POST | `/api/preferences` | Yes | Save group preferences |
| GET | `/api/preferences/:groupId` | Yes | Get current user's group preferences |
| POST | `/api/matching/recommendations` | Yes | Generate demo recommendations |

## Security notes

- Never commit or share `.env` files. Only `.env.example` files are included.
- If a real MongoDB password or JWT secret was previously included in a shared archive, rotate it in MongoDB Atlas and replace the JWT secret before deploying.
- Configure CORS with the exact frontend origin(s); do not use `*` with credentialed requests.
- Use HTTPS in production.

## Validation

Run `npm run build` in `client` and `npm run` in `server` after installing dependencies. The frontend requires a fresh install because the uploaded archive did not include `node_modules`.
