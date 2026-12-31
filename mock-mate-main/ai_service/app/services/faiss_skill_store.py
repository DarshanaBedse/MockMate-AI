import faiss
import numpy as np


class SkillFAISS:

    def __init__(self):
        self.index = None
        self.skills = []

    def build_index(self, skills, embeddings):
        """
        Build FAISS index from skill embeddings
        """
        if not skills or not embeddings:
            return

        dim = len(embeddings[0])

        self.index = faiss.IndexFlatL2(dim)

        self.skills = skills

        vectors = np.array(embeddings).astype("float32")

        self.index.add(vectors)

    def search(self, query_embedding, k=1):
        """
        Search most similar skill
        """
        if self.index is None or self.index.ntotal == 0:
            return []

        query = np.array([query_embedding]).astype("float32")

        D, I = self.index.search(query, k)

        results = []

        for idx in I[0]:
            if idx < len(self.skills):
                results.append(self.skills[idx])

        return results
