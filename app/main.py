from contextlib import asynccontextmanager

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware  #antisipasi supaya tidak CORS
from fastapi.responses import JSONResponse

from app.api.v1.root import router as root_router
from app.api.v1.router import router as api_v1_router
from app.core.redis import redis_client
from app.errors.base import AppError
from app.scheduler.scheduler import start_scheduler


@asynccontextmanager
async def lifespan(app: FastAPI):
    
    await redis_client.ping()

    print(">>> REDIS CONNECTED")

    await start_scheduler()

    print(">>> SCHEDULER STARTED")

    yield

app = FastAPI(
    title="StockGuard API",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://localhost:5174", "http://localhost:5175"], #daftarkan alamatnya di sini
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(root_router)
app.include_router(api_v1_router, prefix="/api/v1")


@app.exception_handler(AppError)
async def app_error_handler(request, exc: AppError):
    return JSONResponse(
        status_code=exc.status_code,
        content={
            "detail": exc.detail,
            "error_code": exc.error_code,
        },
    )