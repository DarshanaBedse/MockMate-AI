from fastapi import APIRouter, HTTPException
from pydantic import BaseModel

from app.services.question_engine import generate_question
from app.services.evaluation_engine import evaluate_answer
from app.services.report_generator import generate_final_report

from app.services.session_manager import (
    create_session,
    get_session,
    add_answer,
    delete_session,
    update_skill_tracker
)

from app.services.adaptive_engine import select_next_skill
from app.services.difficulty_engine import get_next_difficulty
from app.services.embedding_engine import get_embedding


router = APIRouter()

MAX_QUESTIONS = 5



# Request Models


class StartRequest(BaseModel):
    interview_id: str
    resume: str
    job_description: str


class AnswerRequest(BaseModel):
    interview_id: str
    question: str
    answer: str


class EndRequest(BaseModel):
    interview_id: str


# START INTERVIEW

@router.post("/start")
def start_interview(req: StartRequest):

    # Create session (build FAISS + skill tracker)
    create_session(
        req.interview_id,
        req.resume,
        req.job_description
    )

    session = get_session(req.interview_id)

    if not session:
        raise HTTPException(
            status_code=500,
            detail="Failed to create interview session"
        )

    # Start with first skill (least covered)
    skill = session["skills"][0]
    difficulty = "easy"

    first_question = generate_question(
        req.resume,
        req.job_description,
        skill=skill,
        difficulty=difficulty
    )

    # Add first question to question FAISS
    emb = get_embedding(first_question)
    session["question_faiss"].add_question(first_question, emb)

    # Update tracker (first question asked)
    session["skill_tracker"][skill]["asked"] += 1

    return {
        "question_number": 1,
        "question": first_question
    }


# SUBMIT ANSWER (ADAPTIVE)

@router.post("/answer")
def answer_interview(req: AnswerRequest):

    session = get_session(req.interview_id)

    if not session:
        raise HTTPException(
            status_code=404,
            detail="Interview session not found"
        )

    current_count = len(session["history"])

    if current_count >= MAX_QUESTIONS:
        raise HTTPException(
            status_code=400,
            detail="Interview already completed"
        )

    
    # Evaluate Answer
    

    evaluation = evaluate_answer(
        req.question,
        req.answer
    )

    add_answer(
        req.interview_id,
        req.question,
        req.answer,
        evaluation["score"]
    )

    new_count = len(session["history"])

    # If reached max questions
    if new_count >= MAX_QUESTIONS:
        return {
            "evaluation": evaluation,
            "message": "Interview completed. Call /end to get final report."
        }


    # ADAPTIVE ENGINE STARTS HERE


    last_score = evaluation["score"]
    last_question = req.question

    # 1️⃣ Select next skill
    skill = select_next_skill(
        session,
        last_score,
        last_question
    )

    # 2️⃣ Get difficulty level
    skill_data = session["skill_tracker"][skill]
    difficulty = get_next_difficulty(skill_data)

    # 3️⃣ Generate non-repeating question
    while True:

        candidate_question = generate_question(
            session["resume"],
            session["job_description"],
            skill=skill,
            difficulty=difficulty
        )

        emb = get_embedding(candidate_question)

        # Check semantic similarity
        if not session["question_faiss"].is_similar(emb):
            session["question_faiss"].add_question(candidate_question, emb)
            next_question = candidate_question
            break

    # 4️⃣ Update skill tracker
    update_skill_tracker(
        req.interview_id,
        skill,
        last_score
    )

    return {
        "evaluation": evaluation,
        "question_number": new_count + 1,
        "next_question": next_question
    }


# END INTERVIEW

@router.post("/end")
def end_interview(req: EndRequest):

    session = get_session(req.interview_id)

    if not session:
        raise HTTPException(
            status_code=404,
            detail="Interview session not found"
        )

    final_report = generate_final_report(
        session["history"],
        session["skill_tracker"]
    )

    delete_session(req.interview_id)

    return {
        "success": True,
        "final_report": final_report
    }
