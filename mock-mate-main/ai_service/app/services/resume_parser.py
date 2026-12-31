import re
from app.services.ollama_client import ask_ollama


# ---------------------------------------------------
# STRUCTURED RESUME PARSER (YOUR ORIGINAL LOGIC)
# ---------------------------------------------------

def parse_resume_text(resume_text: str):

    sections = {
        "personal_information": "",
        "summary": "",
        "skills": "",
        "education": "",
        "projects": "",
        "experience": ""
    }

    current_section = None
    lines = resume_text.split("\n")

    for line in lines:
        line = line.strip()

        if "PERSONAL INFORMATION" in line.upper():
            current_section = "personal_information"
            continue
        elif "SUMMARY" in line.upper():
            current_section = "summary"
            continue
        elif "SKILLS" in line.upper():
            current_section = "skills"
            continue
        elif "EDUCATION" in line.upper():
            current_section = "education"
            continue
        elif "PROJECTS" in line.upper():
            current_section = "projects"
            continue
        elif "EXPERIENCE" in line.upper():
            current_section = "experience"
            continue

        if current_section:
            sections[current_section] += line + "\n"

    # Extract personal details
    name = ""
    email = ""
    phone = ""

    pi = sections["personal_information"]

    email_match = re.search(r'[\w\.-]+@[\w\.-]+', pi)
    phone_match = re.search(r'\+?\d[\d\- ]{8,}', pi)

    if email_match:
        email = email_match.group()

    if phone_match:
        phone = phone_match.group()

    for line in pi.split("\n"):
        if line and "Name:" in line:
            name = line.replace("Name:", "").strip()
            break

    return {
        "name": name,
        "email": email,
        "phone": phone,
        "summary": sections["summary"].strip(),
        "skills": sections["skills"].strip(),
        "education": sections["education"].strip(),
        "projects": sections["projects"].strip(),
        "experience": sections["experience"].strip()
    }


# ---------------------------------------------------
# SKILL EXTRACTION FOR ADAPTIVE ENGINE
# ---------------------------------------------------

def extract_skills(resume_text: str):
    """
    Extract technical skills for FAISS adaptive engine.
    Uses structured parsing first.
    Falls back to LLM if needed.
    """

    parsed_data = parse_resume_text(resume_text)

    skills_text = parsed_data.get("skills", "")

    # 1️⃣ If SKILLS section exists → use structured parsing
    if skills_text:
        skills = [
            skill.strip()
            for skill in skills_text.split(",")
            if skill.strip()
        ]

        # Remove duplicates
        return list(set(skills))

    # 2️⃣ Fallback to LLM extraction (if no SKILLS section found)
    prompt = f"""
    Extract only technical skills from this resume.
    Return comma-separated list.
    Do not include explanations.

    Resume:
    {resume_text}
    """

    response = ask_ollama(prompt)

    if not response:
        return []

    skills = [
        skill.strip()
        for skill in response.split(",")
        if skill.strip()
    ]

    return list(set(skills))
