# UB Smart Campus Navigator

UB Smart Campus Navigator is a full-stack campus timetable and venue navigation system for University of Buea students, lecturers, and administrators.

## Local Environment Setup

Do not commit real environment files or secret keys to GitHub.

Create these files locally after cloning:

```text
backend/.env
frontend/.env
```

Use the example files as templates:

```powershell
Copy-Item backend/.env.example backend/.env
Copy-Item frontend/.env.example frontend/.env
```

Fill `backend/.env` with your own Supabase URL, Supabase service role key, JWT secret, and local settings. The Supabase service role key must only exist in the backend environment file.

Fill `frontend/.env` with:

```text
VITE_API_BASE_URL=http://localhost:4000/api
```

Never place Supabase service role keys, JWT secrets, database URLs, or private API keys in frontend code.
