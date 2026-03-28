import pg from 'pg';

function getPool(): pg.Pool {
	const url = process.env.DATABASE_URL;
	if (!url) {
		throw new Error('DATABASE_URL environment variable is required');
	}
	return new pg.Pool({ connectionString: url, max: 10 });
}

let _pool: pg.Pool | undefined;

export function getDb(): pg.Pool {
	if (!_pool) {
		_pool = getPool();
	}
	return _pool;
}

const SCHEMA_SQL = `
CREATE TABLE IF NOT EXISTS contacts (
    id          SERIAL PRIMARY KEY,
    name        VARCHAR(255) NOT NULL,
    email       VARCHAR(255) NOT NULL,
    phone       VARCHAR(50),
    notes       TEXT,
    created_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at  TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
`;

const SEED_SQL = `
INSERT INTO contacts (name, email, phone, notes) VALUES
    ('Alice Johnson', 'alice@example.com', '555-0101', 'Met at the SvelteKit conference'),
    ('Bob Smith', 'bob@example.com', '555-0102', 'Frontend developer at Acme Corp'),
    ('Carol Williams', 'carol@example.com', '555-0103', 'Interested in our open source projects');
`;

let initialized = false;

export async function initDb(): Promise<void> {
	if (initialized) return;

	const pool = getDb();
	await pool.query(SCHEMA_SQL);

	const result = await pool.query('SELECT COUNT(*) FROM contacts');
	if (parseInt(result.rows[0].count, 10) === 0) {
		await pool.query(SEED_SQL);
	}

	initialized = true;
}

export interface Contact {
	id: number;
	name: string;
	email: string;
	phone: string | null;
	notes: string | null;
	created_at: Date;
	updated_at: Date;
}
