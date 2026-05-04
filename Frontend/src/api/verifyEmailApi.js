const API_URL = "https://localhost:7018/api/auth";

export async function verifyEmail(email) {
  const response = await fetch(`${API_URL}/resend-verification`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email }),
  });
  if (!response.ok) {
    throw new Error("Failed to resend verification email.");
  }
  return response.json();
}