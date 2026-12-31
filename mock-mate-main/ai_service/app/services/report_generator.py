import json
from app.services.ollama_client import ask_ollama


def generate_final_report(history, skill_tracker=None):
    """
    Generate AI-based final report.
    Adds skill mastery % without disturbing existing LLM flow.
    Only includes skills that were actually asked.
    """

    prompt = f"""
    You are a professional interview evaluator.

    Based on the following interview history:

    {history}

    Evaluation Guidelines:
    - Provide overall score out of 10
    - Identify clear strengths
    - Identify clear weaknesses
    - Provide actionable improvement suggestions
    - Keep language simple and professional

    Return ONLY valid JSON in this exact format:

    {{
        "overall_score": 0,
        "strengths": ["", ""],
        "weaknesses": ["", ""],
        "suggestions": ["", ""]
    }}

    Do not include any explanation outside JSON.
    """

    response = ask_ollama(prompt)

    try:
        result = json.loads(response)

        # Safety clamp
        result["overall_score"] = max(
            0, min(10, int(result.get("overall_score", 5)))
        )

    except:
        result = {
            "overall_score": 5,
            "strengths": [],
            "weaknesses": [],
            "suggestions": [response.strip()]
        }

    # -------------------------------------------------
    # ADD SKILL MASTERY % (ONLY ASKED SKILLS)
    # -------------------------------------------------

    skill_mastery = {}

    if skill_tracker:
        for skill, data in skill_tracker.items():
            asked = data.get("asked", 0)
            correct = data.get("correct", 0)

            # 🔥 Only include skills that were actually asked
            if asked > 0:
                mastery = round((correct / asked) * 100, 2)
                skill_mastery[skill] = mastery

    result["skill_mastery"] = skill_mastery

    return result
