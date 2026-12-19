from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy import func, select
from sqlalchemy.orm import Session

from app.core.database import get_db
from app.models import Indicator, News

router = APIRouter(prefix="/api/v1")


@router.get("/public/quality-summary")
def quality_summary(db: Session = Depends(get_db)):
    total = db.scalar(select(func.count(Indicator.id))) or 0
    mandatory = db.scalar(
        select(func.count(Indicator.id)).where(Indicator.is_mandatory.is_(True))
    ) or 0
    completed = db.scalar(
        select(func.count(Indicator.id)).where(Indicator.status.in_(["completed", "approved"]))
    ) or 0
    in_progress = db.scalar(
        select(func.count(Indicator.id)).where(Indicator.status == "in_progress")
    ) or 0
    return {
        "total_indicators": total,
        "mandatory_indicators": mandatory,
        "completed": completed,
        "in_progress": in_progress,
        "not_started": max(total - completed - in_progress, 0),
        "completion_percent": round(completed * 100 / total, 1) if total else 0,
        "data_status": "live_database",
    }


@router.get("/public/news")
def public_news(limit: int = 6, db: Session = Depends(get_db)):
    if not 1 <= limit <= 50:
        raise HTTPException(status_code=400, detail="limit must be between 1 and 50")
    items = db.scalars(
        select(News)
        .where(News.status == "published")
        .order_by(News.published_at.desc())
        .limit(limit)
    ).all()
    return [
        {
            "id": item.id,
            "slug": item.slug,
            "title": item.title_uz,
            "title_uz": item.title_uz,
            "title_ru": item.title_ru,
            "title_en": item.title_en,
            "content": item.content_uz,
            "content_uz": item.content_uz,
            "content_ru": item.content_ru,
            "content_en": item.content_en,
            "cover_url": item.cover_url,
            "published_at": item.published_at,
            "telegram_url": item.telegram_url,
        }
        for item in items
    ]
