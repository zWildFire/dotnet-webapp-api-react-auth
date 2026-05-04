const API_URL = "https://localhost:7018/api/auth";

export async function validateResetToken(token) {
  const response = await fetch(
    `${API_URL}/validate-reset-token?token=${token}`
  );
  if (!response.ok) {
    throw new Error("Invalid or expired token.");
  }
  return response.json();
}

export async function resetPassword(
  email,
  token,
  newPassword,
  confirmPassword
) {
  const response = await fetch(`${API_URL}/reset-password`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, token, newPassword, confirmPassword }),
  });
  if (!response.ok) {
    const errorData = await response.json();
    throw new Error(errorData.message || "Failed to reset password.");
  }
  return response.json();
}
