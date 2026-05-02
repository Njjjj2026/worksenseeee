from .llm import ask_llm

def generate_minutes(messages: list):

    chat = "\n".join([f"{m['sender']}: {m['message']}" for m in messages])

    prompt = f"""
Create professional meeting minutes:

Include:
- Meeting Summary
- Decisions Taken
- Action Items
- Responsible Persons

Conversation:
{chat}
"""
    return ask_llm(prompt)
