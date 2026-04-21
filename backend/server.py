from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import json
import logging
import uuid
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone

from emergentintegrations.llm.chat import LlmChat, UserMessage


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / ".env")

# MongoDB connection
mongo_url = os.environ["MONGO_URL"]
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ["DB_NAME"]]

EMERGENT_LLM_KEY = os.environ.get("EMERGENT_LLM_KEY")

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)

app = FastAPI()
api_router = APIRouter(prefix="/api")


# ---------- Models ----------
class StatusCheck(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    client_name: str
    timestamp: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class StatusCheckCreate(BaseModel):
    client_name: str


class SizeRecommendationRequest(BaseModel):
    height_cm: float = Field(..., ge=120, le=230)
    weight_kg: float = Field(..., ge=30, le=200)
    fit_preference: str = Field(..., description="slim | regular | relaxed")
    gender: Optional[str] = Field(default="unisex")
    garment_type: Optional[str] = Field(default="t-shirt")


class SizeRecommendationResponse(BaseModel):
    recommended_size: str
    confidence: int
    explanation: str


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "ValarFit API online"}


@api_router.post("/status", response_model=StatusCheck)
async def create_status_check(input: StatusCheckCreate):
    status_obj = StatusCheck(**input.model_dump())
    doc = status_obj.model_dump()
    doc["timestamp"] = doc["timestamp"].isoformat()
    await db.status_checks.insert_one(doc)
    return status_obj


@api_router.get("/status", response_model=List[StatusCheck])
async def get_status_checks():
    status_checks = await db.status_checks.find({}, {"_id": 0}).to_list(1000)
    for check in status_checks:
        if isinstance(check["timestamp"], str):
            check["timestamp"] = datetime.fromisoformat(check["timestamp"])
    return status_checks


@api_router.post("/size-recommendation", response_model=SizeRecommendationResponse)
async def size_recommendation(payload: SizeRecommendationRequest):
    if not EMERGENT_LLM_KEY:
        raise HTTPException(status_code=500, detail="LLM key not configured")

    system_message = (
        "You are ValarFit's fit intelligence engine, a precise AI sizing assistant for fashion brands. "
        "Given a user's body metrics and fit preference, respond with ONLY a compact JSON object "
        "(no markdown, no prose outside JSON) with keys: "
        "'recommended_size' (one of XS, S, M, L, XL, XXL), "
        "'confidence' (integer 0-100, reflecting certainty), "
        "'explanation' (2-3 concise sentences explaining the recommendation, referencing the provided metrics and fit preference). "
        "Be confident, data-driven, and specific. Never include any text outside the JSON."
    )

    try:
        chat = LlmChat(
            api_key=EMERGENT_LLM_KEY,
            session_id=f"valarfit-{uuid.uuid4()}",
            system_message=system_message,
        ).with_model("anthropic", "claude-sonnet-4-5-20250929")

        user_text = (
            f"Height: {payload.height_cm} cm\n"
            f"Weight: {payload.weight_kg} kg\n"
            f"Fit preference: {payload.fit_preference}\n"
            f"Gender: {payload.gender}\n"
            f"Garment type: {payload.garment_type}\n\n"
            "Return the JSON object now."
        )

        response_text = await chat.send_message(UserMessage(text=user_text))
        raw = (response_text or "").strip()

        # Strip potential fences
        if raw.startswith("```"):
            raw = raw.strip("`")
            if raw.lower().startswith("json"):
                raw = raw[4:]
            raw = raw.strip()

        # Extract outermost JSON object if additional text slipped through
        start = raw.find("{")
        end = raw.rfind("}")
        if start != -1 and end != -1 and end > start:
            raw = raw[start : end + 1]

        data = json.loads(raw)
        size = str(data.get("recommended_size", "M")).upper().strip()
        if size not in {"XS", "S", "M", "L", "XL", "XXL"}:
            size = "M"
        confidence = int(data.get("confidence", 80))
        confidence = max(0, min(100, confidence))
        explanation = str(data.get("explanation", "")).strip() or (
            "Recommendation based on your provided metrics and preferred fit profile."
        )

        return SizeRecommendationResponse(
            recommended_size=size,
            confidence=confidence,
            explanation=explanation,
        )
    except json.JSONDecodeError:
        logger.exception("Failed to parse LLM JSON output")
        raise HTTPException(status_code=502, detail="Invalid AI response format")
    except Exception:
        logger.exception("LLM size-recommendation error")
        raise HTTPException(status_code=500, detail="AI sizing temporarily unavailable")


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get("CORS_ORIGINS", "*").split(","),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format="%(asctime)s - %(name)s - %(levelname)s - %(message)s",
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
