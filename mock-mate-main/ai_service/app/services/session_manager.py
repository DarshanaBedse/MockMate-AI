# app/services/session_manager.py

from typing import Dict, Any
from app.services.embedding_engine import get_embedding
from app.services.faiss_skill_store import SkillFAISS
from app.services.faiss_question_store import QuestionFAISS
from app.services.resume_parser import extract_skills


# In-memory session storage
interview_sessions: Dict[str, Dict[str, Any]] = {}


# ---------------------------------------------------
# CREATE SESSION
# ---------------------------------------------------

def create_session(interview_id: str, resume: str, job_description: str):

    skills = extract_skills(resume)

    if not skills:
        skills = ["General Programming"]

    skill_embeddings = [get_embedding(skill) for skill in skills]

    skill_faiss = SkillFAISS()
    skill_faiss.build_index(skills, skill_embeddings)

    dim = len(skill_embeddings[0])
    question_faiss = QuestionFAISS(dim=dim)

    skill_tracker = {
        skill: {
            "asked": 0,
            "correct": 0,
            "difficulty": "easy"
        }
        for skill in skills
    }

    interview_sessions[interview_id] = {
        "resume": resume,
        "job_description": job_description,
        "skills": skills,
        "skill_tracker": skill_tracker,
        "skill_faiss": skill_faiss,
        "question_faiss": question_faiss,
        "history": [],
        "scores": []
    }

    return True


# ---------------------------------------------------
# GET SESSION
# ---------------------------------------------------

def get_session(interview_id: str):
    return interview_sessions.get(interview_id)


# ---------------------------------------------------
# DELETE SESSION
# ---------------------------------------------------

def delete_session(interview_id: str):
    if interview_id in interview_sessions:
        del interview_sessions[interview_id]
        return True
    return False


# ---------------------------------------------------
# ADD Q&A TO HISTORY (ORIGINAL)
# ---------------------------------------------------

def add_to_history(interview_id: str, question: str, answer: str, score: int):

    session = get_session(interview_id)

    if not session:
        return False

    session["history"].append({
        "question": question,
        "answer": answer,
        "score": score
    })

    session["scores"].append(score)

    return True


# ---------------------------------------------------
# ADD ANSWER (COMPATIBILITY WRAPPER)
# ---------------------------------------------------

def add_answer(interview_id: str, question: str, answer: str, score: int):
    """
    Wrapper to maintain compatibility with router
    """
    return add_to_history(interview_id, question, answer, score)


# ---------------------------------------------------
# UPDATE SKILL TRACKER
# ---------------------------------------------------

def update_skill_tracker(interview_id: str, skill: str, score: int):

    session = get_session(interview_id)

    if not session:
        return

    tracker = session["skill_tracker"]

    if skill not in tracker:
        return

    tracker[skill]["asked"] += 1

    if score >= 6:
        tracker[skill]["correct"] += 1


# ---------------------------------------------------
# GET SESSION SUMMARY
# ---------------------------------------------------

def get_session_summary(interview_id: str):

    session = get_session(interview_id)

    if not session:
        return None

    return {
        "skills": session["skills"],
        "skill_tracker": session["skill_tracker"],
        "total_questions": len(session["history"]),
        "average_score": (
            sum(session["scores"]) / len(session["scores"])
            if session["scores"] else 0
        )
    }
