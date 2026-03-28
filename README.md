# Staxa Demo: SvelteKit + PostgreSQL

A fullstack contact manager application built with SvelteKit and PostgreSQL. This is a demo/starter template designed for deployment on the [Staxa PaaS platform](https://staxa.dev).

## Tech Stack

- **Framework**: SvelteKit (Svelte 5) with adapter-node
- **Runtime**: Node.js 20
- **Database**: PostgreSQL 16
- **Language**: TypeScript

## Features

- Full CRUD for contacts (name, email, phone, notes)
- Server-side rendering with SvelteKit form actions
- Health check endpoint with database connectivity verification
- Auto-migration and seed data on first startup
- Clean, responsive UI

## Local Development

### Prerequisites

- Node.js 20+
- PostgreSQL 16 running locally

### Setup

```bash
# Install dependencies
npm install

# Set environment variables
export DATABASE_URL="postgresql://postgres:postgres@localhost:5432/sveltekit_contacts"

# Create the database
createdb sveltekit_contacts

# Start dev server
npm run dev
```

The app will be available at `http://localhost:3000`.

## Environment Variables

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `DATABASE_URL` | Yes | — | PostgreSQL connection string |
| `PORT` | No | `3000` | Port to listen on |

## Docker

```bash
# Build
docker build -t staxa-demo-sveltekit-postgres .

# Run
docker run -e DATABASE_URL="postgresql://postgres:postgres@host.docker.internal:5432/sveltekit_contacts" -p 3000:3000 staxa-demo-sveltekit-postgres
```

## Health Check

```
GET /healthz → 200 {"status": "ok"}
GET /healthz → 503 {"status": "error", "message": "Database unreachable"}
```

## Deployment on Staxa

This app is designed for deployment on Staxa using the SvelteKit template. Staxa injects `DATABASE_URL` at runtime and routes traffic to port 3000.
