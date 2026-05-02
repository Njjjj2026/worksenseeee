from fastapi import APIRouter, Request
from ..ai_models.llm import ask_llm

router = APIRouter(tags=["AI Tools"])


@router.post("/ask")
async def ask_company_policy(request: Request):
    data = await request.json()
    question = data.get("question")

    if not question:
        return {"response": "No question provided."}

    prompt = f"""
You are the HR assistant of a company.
Answer the employee professionally and clearly.

Question:
{question}
"""

    reply = ask_llm(prompt)

    return {"response": reply}

