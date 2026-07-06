from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routes.analyzer import router as analyzer_router
from routes.generator import router as generator_router
from routes.gemini import router as gemini_router

app = FastAPI(
    title="AI Password Strength Analyzer",
    version="1.0"
)

# Allow React frontend to access the backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Register Routes
app.include_router(analyzer_router)
app.include_router(generator_router)
app.include_router(gemini_router)

@app.get("/")
def home():
    return {
        "message": "AI Password Strength Analyzer API is Running"
    }