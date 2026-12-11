from contextlib import asynccontextmanager
import inspect
from fastapi import FastAPI, APIRouter
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
import os
import logging
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

client = None
db = None
mongo_url = os.environ.get('MONGO_URL')
db_name = os.environ.get('DB_NAME')
if mongo_url and db_name:
    from motor.motor_asyncio import AsyncIOMotorClient
    client = AsyncIOMotorClient(mongo_url)
    db = client[db_name]

@asynccontextmanager
async def lifespan(_app: FastAPI):
    yield
    if client is not None:
        client.close()


app_kwargs = {"title": "Kamru Ghati Honey API", "lifespan": lifespan}
# FastAPI 0.165 native OTel log hook mismatches opentelemetry-api 1.46+.
if "telemetry" in inspect.signature(FastAPI.__init__).parameters:
    app_kwargs["telemetry"] = {"logs": False}

app = FastAPI(**app_kwargs)
api_router = APIRouter(prefix="/api")


@api_router.get("/")
async def root():
    return {"message": "Kamru Ghati Honey API", "docs": "/docs"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "service": "kamru-ghati-honey"}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)
