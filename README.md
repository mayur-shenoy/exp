# Idea Harbor

A full-stack React, Express, and MongoDB website for collecting and tracking launch ideas.

## Project Structure

- `frontend` - React app created with Vite.
- `backend` - Express API using Mongoose and MongoDB.

## Run Locally

Start MongoDB first, then run both apps in separate terminals.

```bash
cd backend
copy .env.example .env
npm run dev
```

```bash
cd frontend
copy .env.example .env
npm run dev
```

The frontend runs on `http://localhost:5173` and the backend runs on `http://localhost:5000`.
