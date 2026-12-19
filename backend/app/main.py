from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from sqlalchemy import select
from app.core.config import settings
from app.core.database import Base, engine, SessionLocal
from app.core.security import hash_password
from app import models  # noqa: F401
from app.api.routes import router as public_router
from app.api.admin import router as admin_router
from app.models import User, Role

app = FastAPI(title="CHDPU Academic Lyceum API", version="0.2.0",
              description="Official website, quality assurance and accreditation API")
app.add_middleware(CORSMiddleware, allow_origins=[settings.frontend_origin],
                   allow_credentials=True, allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"],
                   allow_headers=["Authorization", "Content-Type"])
Base.metadata.create_all(bind=engine)

def ensure_initial_admin():
    if not settings.admin_email or not settings.admin_password:
        return
    db = SessionLocal()
    try:
        role = db.scalar(select(Role).where(Role.name == "super_admin"))
        if not role:
            role = Role(name="super_admin")
            db.add(role)
            db.flush()
        email = settings.admin_email.lower().strip()
        user = db.scalar(select(User).where(User.email == email))
        if not user:
            db.add(User(full_name=settings.admin_full_name, email=email,
                        password_hash=hash_password(settings.admin_password),
                        role_id=role.id, is_active=True))
            db.commit()
    finally:
        db.close()

ensure_initial_admin()
app.include_router(public_router)
app.include_router(admin_router)

@app.get("/health")
def health():
    return {"status": "ok", "service": "chdpu-api"}
