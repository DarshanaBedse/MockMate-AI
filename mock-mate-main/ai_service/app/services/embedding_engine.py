from sentence_transformers import SentenceTransformer
import numpy as np

# Load model globally (loads only once)
model = SentenceTransformer("all-MiniLM-L6-v2")


def get_embedding(text: str) -> np.ndarray:
    """
    Convert text into vector embedding
    """
    if not text:
        text = "empty"

    embedding = model.encode(text)

    return embedding
