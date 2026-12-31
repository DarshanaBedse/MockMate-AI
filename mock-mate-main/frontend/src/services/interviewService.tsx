const BASE_URL = "http://localhost:5000/api/interviews";

export async function createInterview(
  formData: FormData,
  token: string
) {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: {
      Authorization: `Bearer ${token}`,
    },
    body: formData,
  });

  return res.json();
}

export async function getAllInterviews(token: string) {
  const res = await fetch(BASE_URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const data = await res.json();
  return data.interviews;
}
