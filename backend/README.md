# UB Smart Campus Navigator Backend

## Setup

```bash
npm install
copy .env.example .env
```

Fill `.env` with your Supabase project URL, service role key, and JWT secret.

## Run API

```bash
npm run dev
```

API base URL:

```text
http://localhost:4000/api
```

## Seed Users

```bash
npm run seed:users
```

Seed accounts:

- admin@ubnavigator.com / Admin@123
- lecturer@ubnavigator.com / Lecturer@123

## Import CSV Data

Place these files in `../data/`:

- schedules_clean.csv
- venues.csv
- courses.csv

The script also checks the project root as a fallback.

```bash
npm run import:csv
```

From the project root, you can also run:

```bash
npm run seed:users --prefix backend
npm run import:csv --prefix backend
```
