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


## Yangiliklar admin paneli

Yangiliklarni Telegramdan import qilish o‘rniga administrator sayt ichidagi paneldan boshqaradi.

- Admin sahifa: `/uz/admin`
- Kirish: `ADMIN_EMAIL` va `ADMIN_PASSWORD` muhit o‘zgaruvchilari orqali yaratiladigan super administrator.
- Yangilik yaratish: sarlavha, matn, rasm, qoralama yoki e’lon qilish.
- Rasmni kompyuterdan yuklash uchun Cloudinary sozlamalari talab qilinadi. Cloudinary sozlanmaguncha rasm URL manzilini kiritish mumkin.
- Ommaviy yangiliklar faqat `published` holatidagi yozuvlardan olinadi.

### Render sozlamalari

1. Shu GitHub repozitoriysidan alohida **Web Service** yarating. Root Directory: `backend`; Runtime: Docker; Dockerfile: `./Dockerfile`.
2. Render PostgreSQL yarating va backend xizmatiga uning **Internal Database URL** manzilini `DATABASE_URL` sifatida ulang.
3. Backend Environment qiymatlari:
   - `SECRET_KEY`: uzun, tasodifiy va maxfiy kalit.
   - `FRONTEND_ORIGIN`: frontend Render URL manzili, masalan `https://chdpu-akademik-litsey-frontend.onrender.com`.
   - `ADMIN_EMAIL`: administrator email manzili.
   - `ADMIN_PASSWORD`: kamida 12 belgili, noyob parol.
   - `ADMIN_FULL_NAME`: administrator ismi.
   - `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`: Cloudinary hisobidan olinadi; rasm yuklash uchun kerak.
4. Backend deploy bo‘lgach, uning URL manzilini frontend xizmatining Environment bo‘limida `NEXT_PUBLIC_API_URL` sifatida kiriting (masalan, `https://chdpu-api.onrender.com`) va frontendni qayta deploy qiling. Bu qiymat build vaqtida ishlatiladi.
5. Frontend ochilgach `/uz/admin` sahifasiga kiring.

**Xavfsizlik:** admin paroli va `SECRET_KEY` ni GitHub kodiga yozmang. Ularni faqat Render Environment ichida saqlang. Cloudinary kalitlarini ham ommaga oshkor qilmang.
