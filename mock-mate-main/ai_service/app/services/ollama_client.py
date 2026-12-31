import requests

BASE_URL = "http://localhost:11434"
MODEL_NAME = "llama3"

# ---------------------------
# TEXT GENERATION
# ---------------------------

def ask_ollama(prompt: str) -> str:
    try:
        response = requests.post(
            f"{BASE_URL}/api/generate",
            json={
                "model": MODEL_NAME,
                "prompt": prompt,
                "stream": False
            },
            timeout=120
        )

        return response.json().get("response", "")

    except Exception as e:
        print("Ollama Generation Error:", e)
        return "Model error"


# ---------------------------
# EMBEDDINGS (for FAISS later)
# ---------------------------

def generate_embedding(text: str) -> list:
    try:
        response = requests.post(
            f"{BASE_URL}/api/embeddings",
            json={
                "model": MODEL_NAME,
                "prompt": text
            },
            timeout=60
        )

        return response.json().get("embedding", [])

    except Exception as e:
        print("Ollama Embedding Error:", e)
        return []
