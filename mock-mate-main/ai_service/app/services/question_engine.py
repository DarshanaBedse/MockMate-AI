from app.services.ollama_client import ask_ollama


def generate_question(
    resume,
    job_description,
    skill=None,
    difficulty=None,
    previous_questions=None
):

    context = ""
    if previous_questions:
        context = f"Previously asked questions: {previous_questions}"

    skill_focus = ""
    if skill:
        skill_focus = f"Focus specifically on the skill: {skill}"

    difficulty_instruction = ""
    if difficulty:
        difficulty_instruction = f"""
        Difficulty level: {difficulty}

        Guidelines:
        - Easy → Basic concepts, definitions, fundamentals
        - Medium → Practical understanding, real-world usage
        - Hard → Deep internals, optimization, edge cases, architecture
        """

    prompt = f"""
    You are a senior technical interviewer conducting a real interview.

    Candidate Resume:
    {resume}

    Job Description:
    {job_description}

    {skill_focus}

    {difficulty_instruction}

    {context}

    Ask ONE technical interview question.
    Rules:
    - Do NOT repeat previous questions
    - Keep it clear and concise
    - Do NOT provide the answer
    - Make it realistic and professional
    """

    return ask_ollama(prompt)
