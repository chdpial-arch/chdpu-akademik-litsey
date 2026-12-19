from pydantic_settings import BaseSettings, SettingsConfigDict

class Settings(BaseSettings):
    database_url: str = "sqlite:///./chdpu_dev.db"
    secret_key: str = "development-only-change-me"
    frontend_origin: str = "http://localhost:3000"
    admin_email: str = ""
    admin_password: str = ""
    admin_full_name: str = "CHDPU administrator"
    cloudinary_cloud_name: str = ""
    cloudinary_api_key: str = ""
    cloudinary_api_secret: str = ""
    model_config = SettingsConfigDict(env_file=".env", extra="ignore")

settings = Settings()
