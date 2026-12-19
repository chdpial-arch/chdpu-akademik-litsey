import re
from datetime import datetime
from typing import Annotated
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Header
from pydantic import BaseModel, Field
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.core.config import settings
from app.core.database import get_db
from app.core.security import verify_password, create_access_token, decode_access_token
from app.models import User, News, Role

router = APIRouter(prefix="/api/v1")

class LoginInput(BaseModel):
    email: str
    password: str

class NewsInput(BaseModel):
    title_uz: str = Field(min_length=3, max_length=300)
    title_ru: str | None = None
    title_en: str | None = None
    content_uz: str = ""
    content_ru: str | None = None
    content_en: str | None = None
    cover_url: str | None = None
    status: str = "published"

def current_admin(authorization: Annotated[str | None, Header()] = None,
                  db: Session = Depends(get_db)) -> User:
    if not authorization or not authorization.startswith("Bearer "):
        raise HTTPException(status_code=401, detail="Tizimga kiring")
    subject = decode_access_token(authorization[7:])
    if not subject:
        raise HTTPException(status_code=401, detail="Sessiya tugagan. Qayta kiring")
    user = db.scalar(select(User).where(User.email == subject, User.is_active.is_(True)))
    if not user:
        raise HTTPException(status_code=401, detail="Foydalanuvchi topilmadi")
    role = db.get(Role, user.role_id) if user.role_id else None
    if not role or role.name not in ("super_admin", "director", "editor"):
        raise HTTPException(status_code=403, detail="Yangiliklarni boshqarish huquqi yo‘q")
    return user

@router.post("/auth/login")
def login(data: LoginInput, db: Session = Depends(get_db)):
    user = db.scalar(select(User).where(User.email == data.email.lower(), User.is_active.is_(True)))
    if not user or not verify_password(data.password, user.password_hash):
        raise HTTPException(status_code=401, detail="Login yoki parol noto‘g‘ri")
    return {"access_token": create_access_token(user.email), "token_type": "bearer",
            "full_name": user.full_name, "email": user.email}

@router.get("/admin/me")
def admin_me(user: User = Depends(current_admin)):
    return {"full_name": user.full_name, "email": user.email}

@router.get("/admin/news")
def admin_news(_: User = Depends(current_admin), db: Session = Depends(get_db)):
    items = db.scalars(select(News).order_by(News.created_at.desc())).all()
    return [news_dict(item) for item in items]

def news_dict(item: News):
    return {"id": item.id, "slug": item.slug, "title_uz": item.title_uz,
            "title_ru": item.title_ru, "title_en": item.title_en,
            "content_uz": item.content_uz, "content_ru": item.content_ru,
            "content_en": item.content_en, "cover_url": item.cover_url,
            "status": item.status, "published_at": item.published_at}

def make_slug(title: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", title.lower()).strip("-")[:180]
    return slug or f"yangilik-{int(datetime.utcnow().timestamp())}"

@router.post("/admin/news")
def create_news(data: NewsInput, user: User = Depends(current_admin), db: Session = Depends(get_db)):
    if data.status not in ("draft", "published"):
        raise HTTPException(status_code=400, detail="Status noto‘g‘ri")
    slug = make_slug(data.title_uz)
    base, suffix = slug, 2
    while db.scalar(select(News.id).where(News.slug == slug)):
        slug, suffix = f"{base}-{suffix}", suffix + 1
    item = News(**data.model_dump(), slug=slug,
                published_at=datetime.utcnow() if data.status == "published" else None)
    db.add(item)
    db.commit()
    db.refresh(item)
    return news_dict(item)

@router.patch("/admin/news/{news_id}")
def update_news(news_id: int, data: NewsInput, _: User = Depends(current_admin), db: Session = Depends(get_db)):
    item = db.get(News, news_id)
    if not item:
        raise HTTPException(status_code=404, detail="Yangilik topilmadi")
    if data.status not in ("draft", "published"):
        raise HTTPException(status_code=400, detail="Status noto‘g‘ri")
    for key, value in data.model_dump().items():
        setattr(item, key, value)
    if data.status == "published" and item.published_at is None:
        item.published_at = datetime.utcnow()
    if data.status == "draft":
        item.published_at = None
    db.commit()
    db.refresh(item)
    return news_dict(item)

@router.delete("/admin/news/{news_id}")
def delete_news(news_id: int, _: User = Depends(current_admin), db: Session = Depends(get_db)):
    item = db.get(News, news_id)
    if not item:
        raise HTTPException(status_code=404, detail="Yangilik topilmadi")
    db.delete(item)
    db.commit()
    return {"success": True}

@router.post("/admin/uploads")
def upload_image(file: UploadFile = File(...), _: User = Depends(current_admin)):
    if not file.content_type or not file.content_type.startswith("image/"):
        raise HTTPException(status_code=400, detail="Faqat rasm fayllari yuklanadi")
    if settings.cloudinary_cloud_name and settings.cloudinary_api_key and settings.cloudinary_api_secret:
        import cloudinary
        import cloudinary.uploader
        cloudinary.config(cloud_name=settings.cloudinary_cloud_name,
                          api_key=settings.cloudinary_api_key,
                          api_secret=settings.cloudinary_api_secret, secure=True)
        result = cloudinary.uploader.upload(file.file, folder="chdpu/news",
                                            resource_type="image")
        return {"url": result["secure_url"]}
    raise HTTPException(status_code=503, detail="Rasm yuklash uchun backendda Cloudinary sozlamalarini kiriting")
