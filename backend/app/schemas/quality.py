from pydantic import BaseModel, ConfigDict

class IndicatorCreate(BaseModel):
    code: str
    title_uz: str
    description_uz: str = ""
    is_mandatory: bool = False
    status: str = "not_started"
    responsible_department: str | None = None

class IndicatorOut(IndicatorCreate):
    id: int
    model_config = ConfigDict(from_attributes=True)
