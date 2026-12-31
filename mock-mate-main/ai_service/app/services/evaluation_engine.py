import json
from app.services.ollama_client import ask_ollama


def evaluate_answer(question, answer):

    cleaned_answer = answer.strip()

    # ---------------------------------------
    # 1️⃣ Hard Rule: Extremely Short Answer
    # ---------------------------------------
    if len(cleaned_answer) < 5:
        return {
            "score": 1,
            "feedback": "Answer is too short and does not demonstrate understanding."
        }

    # ---------------------------------------
    # 2️⃣ Strict Evaluation Prompt
    # ---------------------------------------
    prompt = f"""
    You are a strict technical interviewer.

    Evaluate the candidate's answer objectively.

    Question:
    {question}

    Candidate Answer:
    {answer}

    STRICT SCORING RULES:

    - Completely incorrect, meaningless, or irrelevant answer → score between 0 and 3.
    - Partially correct but incomplete → score between 4 and 6.
    - Mostly correct with reasonable explanation → score between 7 and 8.
    - Fully correct, detailed, and well-structured → score 9 or 10.

    Do NOT be generous.
    Penalize vague, extremely short, or generic answers.

    Return ONLY valid JSON in this exact format:

    {{
        "score": 0,
        "feedback": ""
    }}

    Do not include anything outside JSON.
    """

    response = ask_ollama(prompt)

    try:
        result = json.loads(response)

        score = int(result.get("score", 0))

        # Clamp score safely between 0–10
        score = max(0, min(10, score))

        result["score"] = score

        return result

    except:
        # Safe fallback
        return {
            "score": 3,
            "feedback": response.strip()
        }
