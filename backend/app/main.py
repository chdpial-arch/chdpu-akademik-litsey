from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import Base, engine
from app import models  # noqa: F401 - register SQLAlchemy models
from app.api.routes import router

app = FastAPI(title="CHDPU Academic Lyceum API", version="0.1.0",
              description="Official website, quality assurance and accreditation API")
app.add_middleware(CORSMiddleware, allow_origins=[settings.frontend_origin], allow_credentials=True,
                   allow_methods=["GET", "POST", "PUT", "PATCH", "DELETE"], allow_headers=["Authorization", "Content-Type"])
Base.metadata.create_all(bind=engine)
app.include_router(router)

@app.get("/health")
def health():
    return {"status": "ok", "service": "chdpu-api"}
