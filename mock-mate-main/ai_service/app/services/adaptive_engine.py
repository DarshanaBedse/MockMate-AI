from app.services.embedding_engine import get_embedding


def select_next_skill(session, last_score, last_question):
    """
    Adaptive skill selection logic.

    - If weak answer (score < 6) → search related skill using FAISS
    - Otherwise → pick least covered skill
    """

    # -----------------------------
    # 1️⃣ Weak answer → similar skill
    # -----------------------------
    if last_score < 6:

        emb = get_embedding(last_question)

        results = session["skill_faiss"].search(emb)

        # Safety check (avoid index error)
        if results and len(results) > 0:
            return results[0]

    # -----------------------------
    # 2️⃣ Strong answer → least covered skill
    # -----------------------------
    skills = session["skills"]
    coverage = session["skill_tracker"]

    return min(
        skills,
        key=lambda s: coverage[s]["asked"]
    )
