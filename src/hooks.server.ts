import { initDb } from '$lib/server/db';

// Initialize database schema and seed data on server startup
await initDb();
