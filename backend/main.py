from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import requests

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

class Message(BaseModel):
    message: str
    mode: str


def system_prompt(mode):

    prompts = {
        "explain": "Explain the topic clearly like a helpful teacher.",
        "summarize": "Give a short summary of the topic.",
        "quiz": "Ask the user a quiz question about the topic."
    }

    return prompts.get(mode, prompts["explain"])


@app.post("/chat")
def chat(msg: Message):

    prompt = system_prompt(msg.mode)

    full_prompt = f"{prompt}\nUser: {msg.message}"

    response = requests.post(
        "http://localhost:11434/api/generate",
        json={
            "model": "llama3",
            "prompt": full_prompt,
            "stream": False
        }
    )

    data = response.json()

    return {"reply": data["response"]}