from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routers import auth, patents, generation, export, drafts
from db.database import connect_to_mongo, close_mongo_connection
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address
from slowapi.errors import RateLimitExceeded
from core.config import settings

app = FastAPI(title=settings.PROJECT_NAME)
limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(RateLimitExceeded, _rate_limit_exceeded_handler)

# CORS mapping
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # For dev only, should be restricted in prod
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Connect/disconnect MongoDB on startup/shutdown
@app.on_event("startup")
async def startup_db_client():
    await connect_to_mongo()

@app.on_event("shutdown")
async def shutdown_db_client():
    await close_mongo_connection()

app.include_router(auth.router, prefix="/api/auth", tags=["auth"])
app.include_router(patents.router, prefix="/api/patents", tags=["patents"])
app.include_router(generation.router, prefix="/api/generation", tags=["generation"])
app.include_router(export.router, prefix="/api/export", tags=["export"])
app.include_router(drafts.router, prefix="/api/drafts", tags=["drafts"])

if __name__ == "__main__":
    import uvicorn
    uvicorn.run("main:app", host="0.0.0.0", port=8000, reload=True)
