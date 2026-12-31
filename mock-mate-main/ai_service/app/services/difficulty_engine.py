def get_next_difficulty(skill_data):
    """
    Dynamic difficulty adjustment
    without changing existing function signature.
    """

    asked = skill_data.get("asked", 0)
    correct = skill_data.get("correct", 0)
    current_difficulty = skill_data.get("difficulty", "easy")

    # -------------------------
    # If no question asked yet
    # -------------------------
    if asked == 0:
        return "easy"

    # -------------------------
    # If performance very strong
    # -------------------------
    if correct >= 2:
        return "hard"

    # -------------------------
    # If no correct answers so far
    # -------------------------
    if correct == 0 and asked >= 2:
        return "easy"

    # -------------------------
    # Default → medium
    # -------------------------
    return "medium"
