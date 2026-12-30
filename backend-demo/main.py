from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field

app = FastAPI(title="MoveMate Demo API")

# Allow the local React development server to communicate with this API.
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
    ],
    allow_credentials=False,
    allow_methods=["GET", "PUT"],
    allow_headers=["Content-Type"],
)


class PlanUpdate(BaseModel):
    instructions: str = Field(max_length=2000)


# Temporary demo storage. This resets when the backend restarts.
demo_plan = ""


@app.get("/")
def home():
    return {"message": "MoveMate Demo API is running"}


@app.get("/api/demo-plan")
def get_demo_plan():
    return {"instructions": demo_plan}


@app.put("/api/demo-plan")
def update_demo_plan(plan: PlanUpdate):
    global demo_plan

    demo_plan = plan.instructions.strip()

    return {"instructions": demo_plan}