import faiss
import numpy as np

class QuestionFAISS:

    def __init__(self, dim):
        self.index = faiss.IndexFlatL2(dim)
        self.questions = []

    def add_question(self, question, embedding):
        self.index.add(np.array([embedding]).astype("float32"))
        self.questions.append(question)

    def is_similar(self, embedding, threshold=0.80):
        if self.index.ntotal == 0:
            return False

        D, I = self.index.search(
            np.array([embedding]).astype("float32"),
            1
        )

        similarity = 1 / (1 + D[0][0])
        return similarity > threshold
