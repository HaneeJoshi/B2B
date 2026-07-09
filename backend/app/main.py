from fastapi import FastAPI

from app.database.database import Base, engine

from fastapi.middleware.cors import CORSMiddleware


from app.models import *

from app.routes.auth import router as auth_router
from app.routes.test import router as test_router

app = FastAPI(title="B2B Connect")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("startup")
def startup():
    Base.metadata.create_all(bind=engine)


@app.get("/")
def home():
    return {"message": "B2B Connect API Running"}


app.include_router(auth_router)
app.include_router(test_router)