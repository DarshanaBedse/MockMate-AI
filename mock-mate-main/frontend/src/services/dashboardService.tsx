const BASE_URL = "http://localhost:5000/api/interviews";

export async function fetchInterviews(token: string) {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  return data.interviews;
}
