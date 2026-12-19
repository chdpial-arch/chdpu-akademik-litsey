# CHDPU Academic Lyceum — Digital Platform

Monorepo: Next.js (frontend) + FastAPI (backend) + PostgreSQL.

## Requirements
- Node.js 20.9+
- Python 3.11+
- Docker Desktop (recommended)

## Quick start with Docker
1. Copy `.env.example` to `.env` and change all secrets.
2. Run `docker compose up --build`.
3. Frontend: http://localhost:3000/uz
4. Backend API: http://localhost:8000/docs
5. Health: http://localhost:8000/health

## Local development
### Backend
```bash
cd backend
python -m venv .venv
# Windows: .venv\\Scripts\\activate
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8000
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Current starter scope
- Three locale routes: `/uz`, `/ru`, `/en`
- Public home, news and quality overview pages
- FastAPI health and public quality endpoints
- Initial PostgreSQL models for users, roles, news, criteria, indicators, evidence, translations, and audit events
- Docker Compose for local integration

## Before production
Configure HTTPS, strong secrets, CORS origins, database backups, persistent object storage, email delivery, Telegram webhook secret, and a production migration workflow. Do not commit `.env` or credentials.

The current UI uses clearly identified initial/placeholder statistics. Replace them with approved institutional data before public launch. No demo data is represented as verified institutional facts.


## Implementation status
This repository is an initial development scaffold, not yet a production-ready website. Authentication/RBAC administration, full CMS workflows, Telegram webhook processing, document exports, object storage, automated tests, and database migrations still need implementation and verification. Do not expose administrative operations until authentication and authorization are implemented.
