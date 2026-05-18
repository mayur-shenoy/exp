# Idea Harbor Backend

Express API backed by MongoDB.

## Setup

1. Copy `.env.example` to `.env`.
2. Update `MONGODB_URI` if your MongoDB runs somewhere else.
3. Run `npm run dev`.

## API

- `GET /api/health`
- `GET /api/ideas`
- `POST /api/ideas`
- `PATCH /api/ideas/:id`
- `DELETE /api/ideas/:id`
